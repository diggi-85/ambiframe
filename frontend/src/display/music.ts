// Musik über den Seiten: kurz beim Liedwechsel (Karte oder Vollbild) und als Mini-Karte, solange etwas läuft
import { css, html, nothing, type ReactiveController } from "lit";
import type { AfDisplay } from "./display";
import type { Overlay } from "./moment-views";
import { icon } from "../icons";
import { triggersOf } from "../events";
import type { EventConfig, HassEntity } from "../types";
import { checkConditions, cssUrl } from "../util";
import { keyed } from "lit/directives/keyed.js";
import { preload } from "../data";
import { t } from "../i18n";
import { loadTiles } from "../widgets/registry";

export interface MediaOverlay extends Overlay {
  entity: string;
  style: "card" | "fullscreen";
  key: string;
  /** Beispieldaten für „Testen“, wenn gerade nichts läuft */
  demo?: HassEntity;
}

/** Kennung des laufenden Titels – leer, wenn nichts mit Titel spielt. */
export const mediaKey = (s?: HassEntity): string => {
  const title = s?.state === "playing" ? s.attributes.media_title : undefined;
  return title ? `${title}|${s!.attributes.media_artist ?? ""}` : "";
};

const DEMO_TRACK = (entity: string): HassEntity => ({
  entity_id: entity,
  state: "playing",
  attributes: {
    friendly_name: "Küche",
    media_title: "Harvest Moon",
    media_artist: "Neil Young",
    media_album_name: "Harvest Moon",
    media_duration: 303,
    media_position: 74,
    media_position_updated_at: new Date().toISOString(),
  },
  last_changed: new Date().toISOString(),
  last_updated: new Date().toISOString(),
});

const clock = (secs: number): string => `${Math.floor(secs / 60)}:${String(Math.floor(secs % 60)).padStart(2, "0")}`;

/** Optik des Musik-Banners (Karte und Mini-Karte): Ecke, Größe, Hintergrund, Form */
export const bannerLook = (ev: EventConfig): string =>
  [`pos-${ev.mini_position ?? "bottom-right"}`, ev.mini_size ? `size-${ev.mini_size}` : "", ev.mini_background === "none" ? "bare" : "", ev.mini_layout && ev.mini_layout !== "card" ? `lay-${ev.mini_layout}` : ""].join(" ");

export class MusicOverlay implements ReactiveController {
  /** Mini-Karte: aktueller Titel (Ereignis|Titel) und seit wann er gezeigt wird; ob sie gerade zu sehen ist */
  private miniKey = "";
  private miniSince = 0;
  miniShown = false;
  private timer?: number;
  private waiting?: number;
  private ticker?: number;
  private lastKey = "";
  private lastAt = 0;
  private shownAt = new Map<string, number>();

  constructor(private readonly d: AfDisplay) {
    d.addController(this);
  }

  hostDisconnected(): void {
    clearTimeout(this.timer);
    clearTimeout(this.waiting);
    clearInterval(this.ticker);
  }

  /** Kurz warten: Gruppen melden denselben Titel mehrfach, Cover und Titel wechseln nicht gleichzeitig. */
  queue(ev: EventConfig, entity: string): void {
    clearTimeout(this.waiting);
    this.waiting = window.setTimeout(() => void this.open(ev, entity), 1500);
  }

  async open(ev: EventConfig, entity: string, opts: { force?: boolean; demo?: boolean } = {}): Promise<void> {
    if (!opts.force && (this.d.alarm || this.d.notice || this.d.controlOpen || this.d.detail)) return;
    // Mini-Karte im Editor-Test: als normale Karte zeigen
    // Mini mit „zusätzlich Vollbild“: beim Liedwechsel kurz das Cover groß, danach wieder die Mini-Ansicht
    const style = ev.style === "fullscreen" || (ev.style === "mini" && ev.mini_full) ? "fullscreen" : "card";
    if (style === "card" && this.d.pip && !opts.force) return; // Kamera hat Vorrang auf demselben Platz
    const demo = opts.demo ? DEMO_TRACK(entity) : undefined;
    // In einer Gruppe den ersten eingetragenen Player nehmen, der dasselbe spielt (dessen Name erscheint)
    const own = mediaKey(this.d.hass?.states[entity]);
    if (!demo && own) entity = triggersOf(ev).find((id) => mediaKey(this.d.hass?.states[id]) === own) ?? entity;
    const s = demo ?? this.d.hass?.states[entity];
    const key = mediaKey(s);
    if (!key) return;
    // Derselbe Titel gerade erst gezeigt (z. B. von einem anderen Player der Gruppe)
    if (!opts.force && key === this.lastKey && Date.now() - this.lastAt < 45e3) return;
    this.lastKey = key;
    this.lastAt = Date.now();
    this.shownAt.set(ev.id, Date.now());
    const pic = s!.attributes.entity_picture as string | undefined;
    if (pic) await Promise.race([preload(pic), new Promise((r) => setTimeout(r, 4000))]);
    if (!opts.force && mediaKey(this.d.hass?.states[entity]) !== key) return; // inzwischen schon weiter
    const secs = this.d.secs(ev.duration ?? (style === "fullscreen" ? 15 : 12));
    this.d.media = { ev, at: new Date(), secs, seq: ++this.d.seq, entity, style, key, demo };
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.close(), secs * 1000);
    // Liedfortschritt jede Sekunde nachführen
    clearInterval(this.ticker);
    this.ticker = window.setInterval(() => this.d.requestUpdate(), 1000);
  }

  close(): void {
    clearTimeout(this.timer);
    clearInterval(this.ticker);
    this.d.media = undefined;
  }

  /** „Zwischendurch“: während der Wiedergabe alle `interval` Minuten erneut zeigen. */
  tick(): void {
    if (!this.d.started || this.d.fixedPage) return;
    for (const ev of this.d.eventsForDisplay()) {
      if (ev.kind !== "media" || !ev.interval || (ev.style === "mini" && !ev.mini_full)) continue;
      const s = triggersOf(ev)
        .map((id) => this.d.hass?.states[id])
        .find((x) => mediaKey(x));
      if (s && Date.now() - (this.shownAt.get(ev.id) ?? 0) >= ev.interval * 60e3 * this.d.speed) {
        this.lastKey = ""; // derselbe Titel darf hier wieder erscheinen
        this.d.fire(ev, undefined, s);
      }
    }
  }

  render() {
    const m = this.d.media;
    if (!m) return nothing;
    // Die Musik-Seite zeigt dasselbe schon groß – keine Einblendung obendrauf (wie bei der Mini-Karte)
    if (this.d.pageById(this.d.currentPageId)?.widgets.some((w) => w.type === "media")) return nothing;
    const s = m.demo ?? this.d.hass?.states[m.entity];
    const a = s?.attributes ?? {};
    const pic = a.entity_picture as string | undefined;
    const where = m.ev.where || a.friendly_name || "";
    // Liedfortschritt: HA meldet Position + Zeitpunkt, den Rest rechnen wir hoch
    const dur = Number(a.media_duration);
    let pos = Number(a.media_position);
    if (s?.state === "playing" && a.media_position_updated_at) pos += (Date.now() - new Date(a.media_position_updated_at).getTime()) / 1000;
    const prog =
      m.ev.mini_progress !== false && dur > 0 && Number.isFinite(pos)
        ? html`<div class="prog">
            <div class="bar"><i style="transform:scaleX(${Math.min(1, Math.max(0, pos / dur))})"></i></div>
            <div class="times num tick"><span>${clock(Math.min(pos, dur))}</span><span>${clock(dur)}</span></div>
          </div>`
        : nothing;
    const art = keyed(
      pic ?? m.key,
      html`<div class="art" style=${pic ? `background-image:${cssUrl(pic)}` : ""}>${pic ? nothing : icon("music")}</div>`,
    );
    const text = keyed(
      m.key,
      html`<div class="mtext">
        <div class="mlabel">${icon("music")}<span>${s?.state === "paused" ? t("Pausiert") : t("Läuft gerade")}${where ? ` · ${where}` : ""}</span></div>
        <div class="mtitle display">${a.media_title ?? ""}</div>
        ${a.media_artist ? html`<div class="martist">${a.media_artist}</div>` : nothing}
        ${prog}
      </div>`,
    );
    const ml = this.d.moments.entrance(m.ev);
    if (m.style === "fullscreen") {
      // dieselbe Ansicht wie auf der Musik-Seite; der Raum aus dem Moment ersetzt den Namen des Players
      const shown = s && { ...s, attributes: { ...a, friendly_name: where } };
      const hass = this.d.hass && shown && { ...this.d.hass, states: { ...this.d.hass.states, [m.entity]: shown } };
      void loadTiles(["media"]);
      const options = { entities: [m.entity], variant: m.ev.cover_style ?? "side", next: m.ev.cover_next, progress: m.ev.mini_progress, show_paused: true };
      return html`<div class="ov mfull${ml.cls}" style=${ml.style}>
        <div class="mbg ${pic ? "" : "none"}" style=${pic ? `background-image:${cssUrl(pic)}` : ""}></div>
        <div class="mveil"></div>
        <af-media .hass=${hass} .ctx=${this.d.ctx} .options=${options}></af-media>
      </div>`;
    }
    return html`<div class="mcard ${bannerLook(m.ev)}${ml.cls}" style=${ml.style}>${m.ev.mini_cover === false ? nothing : art}${text}</div>`;
  }

  /**
   * Mini-Karte: was gerade läuft. Pro Ereignis einstellbar: Bedingungen (show_if), Ruhezeit („nicht zeigen“),
   * nachts, je Titel nach mini_duration s ausblenden (fehlt = dauerhaft), nach Pause noch mini_paused s (Standard 120).
   */
  nowPlaying(): { ev: EventConfig; s: HassEntity } | undefined {
    const found = this.findPlaying();
    this.miniShown = !!found;
    return found;
  }

  private findPlaying(): { ev: EventConfig; s: HassEntity } | undefined {
    if (this.d.fixedPage && !this.d.preview) return undefined;
    for (const ev of this.d.eventsForDisplay()) {
      if (ev.kind !== "media" || ev.style !== "mini") continue;
      if (this.d.night && !ev.at_night) continue;
      if (this.d.inQuiet(ev) && ev.quiet_action === "skip") continue;
      if (!checkConditions(this.d.hass, ev.show_if, { display: this.d.display?.id, orientation: this.d.orient })) continue;
      const states = triggersOf(ev)
        .map((id) => this.d.hass?.states[id])
        .filter((x): x is HassEntity => !!x?.attributes.media_title);
      const pausedFor = (ev.mini_paused ?? 120) * 1000;
      const playing = states.find((x) => x.state === "playing");
      const paused = states.find((x) => x.state === "paused" && Date.now() - new Date(x.last_changed).getTime() < pausedFor);
      const s = playing ?? paused;
      if (!s) continue;
      // Je Titel nur eine Weile zeigen: Startzeit des aktuellen Titels merken
      const key = `${ev.id}|${mediaKey(s)}`;
      if (key !== this.miniKey) {
        this.miniKey = key;
        this.miniSince = Date.now();
      }
      if (ev.mini_duration && Date.now() - this.miniSince > ev.mini_duration * 1000 * this.d.speed) continue;
      return { ev, s };
    }
    return undefined;
  }

  renderMini() {
    // Größere Einblendungen haben Vorrang; die Kamera nutzt denselben Platz
    if (this.d.media || this.d.alarm || (this.d.notice && this.d.moments.lookFor(this.d.notice.ev) === "edge") || this.d.pip?.full || this.d.takeover || this.d.controlOpen) return nothing;
    // Die Seite „Läuft gerade“ zeigt dasselbe groß – dann kein Pop-up obendrauf
    if (this.d.pageById(this.d.currentPageId)?.widgets.some((w) => w.type === "media")) return nothing;
    const np = this.nowPlaying();
    if (!np) return nothing;
    const { ev, s } = np;
    const a = s.attributes;
    const pic = a.entity_picture as string | undefined;
    const where = ev.where || a.friendly_name || "";
    const dur = Number(a.media_duration);
    let pos = Number(a.media_position);
    if (s.state === "playing" && a.media_position_updated_at) pos += (Date.now() - new Date(a.media_position_updated_at).getTime()) / 1000;
    const key = `${a.media_title}|${a.media_artist ?? ""}`;
    // Kamera in derselben Ecke: die Musik weicht als Pille an den anderen Rand aus und kommt danach zurück
    const corner = ev.mini_position ?? "bottom-right";
    const dodge = !!this.d.pip && (this.d.pip.ev.pip_position ?? "bottom-right") === corner;
    const look = dodge ? bannerLook({ ...ev, mini_position: (corner.startsWith("bottom") ? corner.replace("bottom", "top") : corner.replace("top", "bottom")) as EventConfig["mini_position"], mini_layout: "pill" }) : bannerLook(ev);
    const ml = this.d.moments.entrance(ev);
    return keyed(dodge, html`<div class="mmini ${s.state} ${look}${ml.cls}" style=${ml.style} data-entity=${s.entity_id}>
      ${ev.mini_cover === false
        ? nothing
        : keyed(key, html`<div class="art" style=${pic ? `background-image:${cssUrl(pic)}` : ""}>${pic ? nothing : icon("music")}</div>`)}
      ${keyed(
        key,
        html`<div class="mtext">
          <div class="mlabel">${icon("music")}<span>${s.state === "paused" ? t("Pausiert") : t("Läuft gerade")}${where ? ` · ${where}` : ""}</span></div>
          <div class="mtitle display">${a.media_title ?? ""}</div>
          ${a.media_artist ? html`<div class="martist">${a.media_artist}</div>` : nothing}
          ${ev.mini_progress !== false && dur > 0 && Number.isFinite(pos)
            ? html`<div class="bar"><i style="transform:scaleX(${Math.min(1, Math.max(0, pos / dur))})"></i></div>`
            : nothing}
        </div>`,
      )}
    </div>`);
  }
}

/** Musik beim Liedwechsel und als Mini-Karte */
export const musicStyles = css`
  /* Musik-Cover: Karte unten rechts (wie das Kamera-Bild-im-Bild) oder Vollbild */
  .mcard {
    position: absolute;
    right: 40px;
    bottom: 40px;
    width: 620px;
    box-sizing: border-box;
    z-index: 27;
    display: flex;
    align-items: center;
    gap: 26px;
    padding: 22px var(--af-moment-pad) 22px 22px;
    border-radius: var(--af-moment-radius);
    background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
    border: var(--af-panel-border, 1px solid var(--af-line));
    box-shadow: var(--af-moment-shadow);
    backdrop-filter: blur(24px) saturate(1.2);
    -webkit-backdrop-filter: blur(24px) saturate(1.2);
    animation: pip-in 0.75s var(--af-ease) backwards;
    cursor: pointer;
  }
  .art {
    flex: none;
    width: 176px;
    height: 176px;
    border-radius: calc(var(--af-moment-radius) * 0.6);
    background-color: var(--af-surface);
    background-image: radial-gradient(circle at 30% 25%, var(--af-accent-soft), transparent 70%);
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
    border: 1px solid var(--af-line);
    display: grid;
    place-items: center;
    color: var(--af-accent-text);
    font-size: 64px;
    animation: art-in 0.6s var(--af-ease) backwards;
  }
  @keyframes art-in {
    from {
      opacity: 0;
      transform: scale(0.96);
    }
  }
  /* Mini-Karte: klein, ruhig, bleibt während der Wiedergabe */
  .mmini {
    position: absolute;
    right: 32px;
    bottom: 32px;
    width: 440px;
    box-sizing: border-box;
    z-index: 26;
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 14px 22px 14px 14px;
    border-radius: calc(var(--af-moment-radius) * 0.75);
    background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
    border: var(--af-panel-border, 1px solid var(--af-line));
    box-shadow: var(--af-moment-shadow);
    backdrop-filter: blur(24px) saturate(1.2);
    -webkit-backdrop-filter: blur(24px) saturate(1.2);
    animation: pip-in 0.75s var(--af-ease) backwards;
    cursor: pointer;
    transition: opacity 0.6s var(--af-ease);
  }
  .mmini.paused {
    opacity: 0.7;
  }
  /* Optik pro Ereignis (Musik-Banner und Kamera-Bild-im-Bild): Ecke, Größe, ohne Hintergrund, Form */
  .mmini {
    --edge: 32px;
  }
  .mcard,
  .pip {
    --edge: 40px;
  }
  :is(.mmini, .mcard, .pip).pos-bottom-left {
    right: auto;
    left: var(--edge);
  }
  :is(.mmini, .mcard, .pip).pos-top-right,
  :is(.mmini, .mcard, .pip).pos-top-left {
    bottom: auto;
    top: var(--edge);
  }
  :is(.mmini, .mcard, .pip).pos-top-left {
    right: auto;
    left: var(--edge);
  }
  :is(.mmini, .mcard, .pip):is(.pos-bottom-left, .pos-top-left) {
    animation-name: pip-in-left;
  }
  /* Raum und Großansicht: Die Musik verdeckte den Weg zu den anderen Räumen. Nur unsichtbar – die Seite dahinter behält ihren Platz. */
  .sheet :is(.mmini, .mcard) {
    visibility: hidden;
  }
  /* Die Kamera bleibt, aber unter der Kopfzeile */
  .sheet .pip:is(.pos-top-right, .pos-top-left) {
    top: 124px;
  }
  @keyframes pip-in-left {
    from {
      transform: translateX(calc(-100% - 64px));
    }
  }
  :is(.mmini, .mcard, .pip).size-small {
    zoom: 0.8;
  }
  :is(.mmini, .mcard, .pip).size-large {
    zoom: 1.3;
  }
  :is(.mmini, .mcard).bare {
    background: none;
    border-color: transparent;
    box-shadow: none;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    text-shadow: 0 1px 12px rgba(0, 0, 0, 0.45);
  }
  /* Leiste über die ganze Breite */
  :is(.mmini, .mcard).lay-bar {
    left: var(--edge);
    right: var(--edge);
    width: auto;
    padding: 10px 26px 10px 10px;
    border-radius: calc(var(--af-moment-radius) * 0.65);
    animation-name: ov-in;
  }
  :is(.mmini, .mcard).lay-bar .art {
    width: 64px;
    height: 64px;
    border-radius: calc(var(--af-moment-radius) * 0.4);
    font-size: 28px;
  }
  :is(.mmini, .mcard).lay-bar .mtitle {
    font-size: 24px;
    margin-top: 4px;
    -webkit-line-clamp: 1;
  }
  :is(.mmini, .mcard).lay-bar .martist {
    margin-top: 2px;
  }
  :is(.mmini, .mcard).lay-bar .prog .times {
    display: none;
  }
  /* Pille: klein, eine Zeile – rundes Cover, Titel · Künstler */
  .mmini.lay-pill,
  .mcard.lay-pill {
    width: auto;
    /* wächst mit Titel und Künstler – höchstens bis an den anderen Rand */
    max-width: calc(100% - 2 * var(--edge));
    box-sizing: border-box;
    gap: 12px;
    padding: 6px 22px 6px 6px;
    border-radius: 999px;
    /* leicht durchscheinend wie Milchglas – das Bild dahinter bleibt zu ahnen */
    background: color-mix(in srgb, var(--af-panel-base, var(--af-panel)) 58%, transparent);
    -webkit-backdrop-filter: blur(20px) saturate(1.4);
    backdrop-filter: blur(20px) saturate(1.4);
  }
  :is(.mmini, .mcard).lay-pill .art {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    font-size: 22px;
  }
  :is(.mmini, .mcard).lay-pill .mtext {
    display: flex;
    align-items: baseline;
    gap: 10px;
    min-width: 0;
    white-space: nowrap;
  }
  :is(.mmini, .mcard).lay-pill :is(.mlabel, .bar, .prog) {
    display: none;
  }
  :is(.mmini, .mcard).lay-pill .mtitle {
    font-size: 19px;
    margin: 0;
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    -webkit-line-clamp: 1;
  }
  :is(.mmini, .mcard).lay-pill .martist {
    font-size: calc(15px * var(--af-fs, 1));
    margin: 0;
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  :host([orient="portrait"]) :is(.mmini, .mcard).lay-pill {
    width: auto;
    max-width: calc(100% - 64px);
  }
  :host([orient="portrait"]) :is(.mmini, .mcard).lay-pill:is(.pos-bottom-right, .pos-top-right) {
    left: auto;
  }
  :host([orient="portrait"]) :is(.mmini, .mcard).lay-pill:is(.pos-bottom-left, .pos-top-left) {
    right: auto;
  }
  /* Großes Cover, Text darunter */
  :is(.mmini, .mcard).lay-cover {
    flex-direction: column;
    align-items: stretch;
    gap: 14px;
    width: 300px;
    padding: 14px 14px 18px;
  }
  .mcard.lay-cover {
    width: 380px;
  }
  :is(.mmini, .mcard).lay-cover .art {
    width: 100%;
    height: auto;
    aspect-ratio: 1;
  }
  .mmini .art {
    width: 84px;
    height: 84px;
    border-radius: calc(var(--af-moment-radius) * 0.45);
    font-size: 34px;
  }
  .mmini .mlabel {
    font-size: calc(12px * var(--af-fs, 1));
  }
  .mmini .mtitle {
    font-size: 22px;
    margin-top: 6px;
    -webkit-line-clamp: 1;
  }
  .mmini .martist {
    font-size: calc(15px * var(--af-fs, 1));
    margin-top: 3px;
  }
  .mmini .bar {
    margin-top: 10px;
    height: 3px;
  }
  .mtext {
    flex: 1;
    min-width: 0;
    animation: ov-in 0.5s var(--af-ease) backwards;
  }
  .mlabel {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: var(--af-moment-label);
    letter-spacing: var(--af-label-track, 0.14em);
    text-transform: var(--af-label-case, uppercase);
    font-weight: 500;
    color: var(--af-ink-3);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mlabel .ic {
    font-size: calc(17px * var(--af-fs, 1));
    color: var(--af-accent);
  }
  .mtitle {
    font-size: 32px;
    line-height: 1.12;
    margin-top: 10px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    /* Platz für Unterlängen: sonst schneidet overflow das „g“ ab */
    padding-bottom: 0.14em;
    margin-bottom: -0.14em;
  }
  .martist {
    font-size: calc(19px * var(--af-fs, 1));
    color: var(--af-ink-2);
    margin-top: 6px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .prog {
    margin-top: 18px;
  }
  .bar {
    height: 4px;
    border-radius: 2px;
    background: var(--af-line);
    overflow: hidden;
  }
  .bar i {
    display: block;
    height: 100%;
    background: var(--af-ink);
    border-radius: 2px;
    transform-origin: left center;
    transition: transform 1s linear;
  }
  .times {
    display: flex;
    justify-content: space-between;
    font-size: calc(15px * var(--af-fs, 1));
    color: var(--af-ink-3);
    margin-top: 8px;
  }
  .mfull {
    z-index: 25;
    background: #000;
    overflow: hidden;
    cursor: pointer;
    /* Über dem unscharfen Cover ist Schrift immer hell */
    --af-ink: #fff;
    --af-ink-2: rgba(255, 255, 255, 0.78);
    --af-ink-3: rgba(255, 255, 255, 0.55);
    --af-line: rgba(255, 255, 255, 0.2);
    color: var(--af-ink);
  }
  .mbg {
    position: absolute;
    inset: -80px;
    background: center / cover no-repeat;
    filter: blur(70px) saturate(1.5) brightness(0.62);
    transform: scale(1.1);
    animation: kb-slow 40s linear both;
  }
  .mbg.none {
    background: radial-gradient(ellipse 60% 70% at 30% 40%, var(--af-accent), transparent 70%), #111;
    filter: blur(40px) brightness(0.5);
  }
  @keyframes kb-slow {
    to {
      transform: scale(1.25) rotate(2deg);
    }
  }
  .mveil {
    position: absolute;
    inset: 0;
    background: linear-gradient(to right, rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0.38));
  }
  .mfull af-media {
    position: absolute;
    left: 6%;
    top: 5.5%;
    width: 88%;
    height: 89%;
    --af-cover-radius: var(--af-moment-radius);
  }
`;
