// Schnellmenü (lange drücken): Seite wählen, Licht & Räume, anhalten, stumm, „Warum diese Seite?“ – dazu die Pfeile zum Blättern
import { css, html, nothing, type ReactiveController, svg } from "lit";
import type { AfDisplay } from "./display";
import { anyIcon, icon } from "../icons";
import { roomName } from "../rooms";
import { type Choice, PAGE_TOPICS, type TopicId, fitting, topicOf } from "../page-topics";
import { keyed } from "lit/directives/keyed.js";
import { markReload } from "./health";
import { cssUrl, readLocal, writeLocal } from "../util";
import { errText, t } from "../i18n";

/** Merker im Gerät: Die Einführung in die Gesten ist gesehen */
const INTRO_SEEN = "ambiframe-intro";
/** Kleine Bilder der Gesten: was der Finger tut und was daraufhin erscheint */
const screen = svg`<rect x="3" y="3" width="114" height="74" rx="9" class="s"/>`;
const finger = (x: number, y: number, kind = "tap") => svg`<g class=${kind}><circle cx=${x} cy=${y} r="13" class="ring"/><circle cx=${x} cy=${y} r="6.5" class="dot"/></g>`;
const GESTURES = {
  tile: svg`${screen}<rect x="13" y="14" width="42" height="52" rx="5" class="f"/><rect x="63" y="14" width="44" height="22" rx="5" class="f"/><rect x="63" y="44" width="44" height="22" rx="5" class="f"/>${finger(34, 42)}`,
  free: svg`${screen}<rect x="13" y="50" width="34" height="16" rx="5" class="f"/><rect x="53" y="50" width="34" height="16" rx="5" class="f"/>${finger(74, 27)}`,
  hold: svg`${screen}<rect x="21" y="48" width="78" height="20" rx="8" class="f"/><path d="M33 58h.01M47 58h.01M60 58h.01M73 58h.01M87 58h.01" class="p"/>${finger(60, 26, "hold")}`,
  swipe: svg`${screen}<g class="away"><rect x="42" y="16" width="52" height="24" rx="6" class="f"/>${finger(56, 28, "")}</g><path d="M50 58h36m-9-7 9 7-9 7" class="l"/>`,
};

interface FullyScreen {
  turnScreenOff?: (keepAlive?: boolean) => void;
  getScreenBrightness?: () => number;
  setScreenBrightness?: (level: number) => void;
}

export class QuickMenu implements ReactiveController {
  private timer?: number;
  /** Fotos, die beim Öffnen zu sehen waren – dahinter läuft der Rahmen weiter, gemeint ist aber dieses */
  private photos: { id: string; url: string }[] = [];

  constructor(private readonly d: AfDisplay) {
    d.addController(this);
  }

  hostDisconnected(): void {
    clearTimeout(this.timer);
  }

  open(): void {
    this.d.menu = true;
    this.photos = this.d.shownPhotos;
    this.touch();
  }

  /** Erste Berührung an diesem Gerät: einmal zeigen, was man hier tun kann. Lässt es sich nicht merken, lieber nie als immer. */
  offerIntro(): boolean {
    const { d } = this;
    if (d.display?.intro === false || !d.touchable || d.viewOnly || d.eink || d.guest || d.night || readLocal(INTRO_SEEN)) return false;
    writeLocal(INTRO_SEEN, "1");
    if (!readLocal(INTRO_SEEN)) return false;
    d.menu = true;
    this.intro();
    return true;
  }

  private hide(id: string): void {
    this.close();
    void this.d.hidePhoto(id);
  }

  private intro(): void {
    this.d.menuIntro = true;
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.close(), 60e3);
  }

  private touch(): void {
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.close(), 20e3);
  }

  close(): void {
    clearTimeout(this.timer);
    this.d.menu = false;
    this.d.menuMore = false;
    this.d.menuTopic = undefined;
    this.d.menuWhy = false;
    this.d.menuIntro = false;
    this.d.menuPhotos = false;
  }

  private fully(): FullyScreen | undefined {
    return (window as unknown as { fully?: FullyScreen }).fully;
  }

  /** Gäste- oder Kinder-Modus schalten; der Weg hinaus braucht die PIN, wenn eine gesetzt ist */
  private async setMode(mode: "guest" | "kids", on: boolean, yes: string, no: string): Promise<void> {
    let pin: string | undefined;
    if (!on && this.d.pin.leaving) {
      this.close();
      if (!(pin = await this.d.pin.request(no))) return;
    }
    try {
      await this.d.hass?.callWS({ type: `ambiframe/${mode}`, on, ...(pin ? { pin } : {}) });
      this.d.showToast(on ? yes : no);
    } catch (err) {
      this.d.showToast(t("Fehlgeschlagen: {error}", { error: errText(err) }), true);
    }
  }

  private async run(id: string): Promise<void> {
    this.touch();
    const f = this.fully();
    switch (id) {
      case "pause":
        await this.d.togglePause();
        break;
      case "rooms":
        this.close();
        this.d.openRoom();
        break;
      case "voice":
        this.close();
        this.d.openVoice();
        break;
      case "travel":
        this.close();
        this.d.time.open();
        break;
      case "more":
        this.d.menuMore = true;
        break;
      case "why":
        this.d.menuWhy = true;
        // zum Lesen länger offen als das Schnellmenü
        clearTimeout(this.timer);
        this.timer = window.setTimeout(() => this.close(), 45e3);
        break;
      case "intro":
        this.intro();
        break;
      case "photo":
        if (this.photos.length > 1) this.d.menuPhotos = true;
        else this.hide(this.photos[0].id);
        break;
      case "guest":
        await this.setMode("guest", !this.d.guest, t("Gäste-Modus an – private Seiten sind ausgeblendet"), t("Gäste-Modus aus"));
        break;
      case "kids":
        await this.setMode("kids", !this.d.kids, t("Kinder-Modus an"), t("Kinder-Modus aus"));
        break;
      case "next":
        this.d.browse(1);
        break;
      case "mute": {
        const on = Date.now() < this.d.muteUntil;
        this.d.muteUntil = on ? 0 : Date.now() + 3600e3;
        writeLocal("ambiframe-mute-until", String(this.d.muteUntil));
        this.d.showToast(on ? t("Töne wieder an") : t("Eine Stunde stumm"));
        this.d.requestUpdate();
        break;
      }
      case "brighter":
      case "darker": {
        const now = Number(f?.getScreenBrightness?.() ?? 150);
        const next = Math.max(5, Math.min(255, Math.round(now + (id === "brighter" ? 40 : -40))));
        f?.setScreenBrightness?.(next);
        this.d.showToast(t("Helligkeit {n} %", { n: Math.round((next / 255) * 100) }));
        break;
      }
      case "screen":
        this.close();
        f?.turnScreenOff?.(true);
        break;
      case "dashboard":
        this.close();
        this.d.openControl();
        break;
      case "history":
        this.close();
        this.d.openHistory(true);
        break;
      case "reload":
        markReload(t("Am Gerät neu geladen"));
        location.reload();
        break;
      case "edit":
        // HA öffnet ein Dashboard mit ?edit=1 im Bearbeiten-Modus; die Karte zeigt dort nur einen Platzhalter
        this.close();
        this.d.pin.leave(() => location.assign(`${location.pathname}?edit=1`));
        break;
    }
  }

  render() {
    if (!this.d.menu) return nothing;
    if (this.d.menuWhy) return this.renderWhy();
    if (this.d.menuIntro) return this.renderIntro();
    if (this.d.menuPhotos) return this.renderPhotos();
    const choices = this.pageChoices();
    // Ohne Auswahl (Nacht, feste Seite, nur eine Seite) steht gleich das Menü mit allen Befehlen da
    const picks = choices.length > 1;
    if (picks && !this.d.menuMore) return this.renderPages(choices);
    const f = this.fully();
    const items: [string, string, string, boolean][] = [
      ...(picks ? [] : this.quickItems()),
      ["next", "forward", t("Nächste Seite"), true],
      ["why", "info", t("Warum diese Seite?"), true],
      ["intro", "touch", t("Gesten"), true],
      ["guest", "person", this.d.guest ? t("Gäste-Modus aus") : t("Gäste-Modus"), !this.d.locked && !!this.d.config?.pages.some((p) => p.private)],
      ["kids", "person", this.d.kids ? t("Kinder-Modus aus") : t("Kinder-Modus"), !this.d.locked && !!this.d.config?.pages.some((p) => p.kids)],
      ["darker", "moon", t("Dunkler"), !!f?.setScreenBrightness],
      ["brighter", "sun", t("Heller"), !!f?.setScreenBrightness],
      ["screen", "moon", t("Bildschirm aus"), !!f?.turnScreenOff],
      ["dashboard", "home", t("Dashboard"), !this.d.locked && this.d.display?.control?.enabled !== false],
      ["history", "bell", this.d.notices.load().length ? t("Mitteilungen ({n})", { n: this.d.notices.load().length }) : t("Mitteilungen"), this.d.display?.history !== false],
      ["reload", "reload", t("Neu laden"), true],
      // Als Karte verdeckt Ambiframe die Leiste von HA – so kommt man trotzdem ins Bearbeiten
      ["edit", "grid", t("Karte bearbeiten"), this.d.hasAttribute("in-card") && !!this.d.hass?.user?.is_admin],
    ];
    return html`<div class="qmenu" role="dialog" aria-label=${t("Schnellmenü")}>
      <div class="qhead">
        ${picks ? html`<button class="qclose" aria-label=${t("Zurück")} @click=${(e: Event) => (e.stopPropagation(), this.touch(), (this.d.menuMore = false))}>${icon("back")}</button>` : nothing}
        <span>${this.d.display?.name ?? "Ambiframe"}</span>
        <button class="qclose" aria-label=${t("Schließen")} @click=${(e: Event) => (e.stopPropagation(), this.close())}>${icon("close")}</button>
      </div>
      <div class="qgrid">
        ${items
          .filter(([, , , show]) => show)
          .map(
            ([id, ic, label]) => html`<button class=${this.isOn(id) ? "on" : ""} @click=${(e: Event) => (e.stopPropagation(), void this.run(id))}>
              ${icon(ic)}<span>${label}</span>
            </button>`,
          )}
      </div>
    </div>`;
  }

  /** „Warum diese Seite?“ – die Erklärung des Displays in ganzen Sätzen */
  private renderWhy() {
    const [first, ...rest] = this.d.explain();
    return html`<div class="qmenu" role="dialog" aria-label=${t("Warum diese Seite?")}>
      <div class="qhead">
        <button class="qclose" aria-label=${t("Zurück")} @click=${(e: Event) => (e.stopPropagation(), this.touch(), (this.d.menuWhy = false))}>${icon("back")}</button>
        <span>${t("Warum diese Seite?")}</span>
        <button class="qclose" aria-label=${t("Schließen")} @click=${(e: Event) => (e.stopPropagation(), this.close())}>${icon("close")}</button>
      </div>
      <div class="qwhy">
        <p class="lead">${first}</p>
        ${rest.length ? html`<ul>${rest.map((l) => html`<li>${l}</li>`)}</ul>` : nothing}
      </div>
    </div>`;
  }

  /** Mehrere Fotos zu sehen: Welches ist gemeint? */
  private renderPhotos() {
    return html`<div class="qmenu qpick" role="dialog" aria-label=${t("Welches Foto nie wieder zeigen?")}>
      <div class="qline">
        <span>${t("Welches Foto nie wieder zeigen?")}</span>
        <button class="qclose" aria-label=${t("Schließen")} @click=${(e: Event) => (e.stopPropagation(), this.close())}>${icon("close")}</button>
      </div>
      <div class="qphotos">
        ${this.photos.map((p, i) => html`<button aria-label=${t("Foto {n}", { n: i + 1 })} style="background-image:${cssUrl(p.url)}" @click=${(e: Event) => (e.stopPropagation(), this.hide(p.id))}></button>`)}
      </div>
    </div>`;
  }

  /** Einführung: nur, was an diesem Display wirklich geht */
  private renderIntro() {
    const d = this.d;
    const room = d.touchLevel === "control" ? d.rooms.find((r) => r.id === d.display?.room) : undefined;
    const rows: [keyof typeof GESTURES, string, string, unknown][] = [
      ["tile", t("Kachel antippen"), t(d.touchLevel === "control" ? "Kameras, Musik, Nachrichten und Rollläden öffnen sich groß" : "Kameras, Musik und Nachrichten öffnen sich groß"), d.touchLevel !== "view"],
      ["free", t("Freie Stelle antippen"), room ? t("Öffnet {room}: Licht, Rollläden und mehr", { room: roomName(d.hass, room) }) : t("Öffnet dein Dashboard"), room || (!d.locked && !d.kids)],
      ["hold", t("Lange drücken"), t("Seite wählen, anhalten und mehr"), true],
      ["swipe", t("Zur Seite wischen"), t("Schiebt Hinweise, Kamera und Musik weg"), true],
    ];
    return html`<div class="qmenu qintro" role="dialog" aria-label=${t("So bedienst du dieses Display")}>
      <div class="qline"><span>${t("So bedienst du dieses Display")}</span></div>
      <div class="qgest">
        ${rows
          .filter(([, , , show]) => show)
          .map(([pic, title, text]) => html`<div><svg viewBox="0 0 120 80" aria-hidden="true">${GESTURES[pic]}</svg><b>${title}</b><small>${text}</small></div>`)}
      </div>
      <button class="qok" @click=${(e: Event) => (e.stopPropagation(), this.close())}>${t("Alles klar")}</button>
    </div>`;
  }

  /** Befehle, die auch unter der Seitenauswahl stehen: [Befehl, Symbol, Beschriftung, sichtbar] */
  private quickItems(): [string, string, string, boolean][] {
    const muted = this.isOn("mute");
    return [
      ["voice", "mic", t("Sprechen"), !!this.d.voice],
      ["rooms", "bulb", t("Licht & Räume"), this.d.rooms.length > 0],
      ["pause", this.d.paused ? "play" : "pause", this.d.paused ? t("Weiter abspielen") : t("Anhalten"), true],
      ["photo", "eye_off", t(this.photos.length > 1 ? "Foto nie wieder zeigen …" : "Foto nie wieder zeigen"), this.photos.length > 0 && this.d.touchLevel !== "view" && !this.d.guest && !this.d.kids],
      ["travel", "rewind", t("Zeitreise"), this.d.time.allowed],
      ["mute", muted ? "speaker" : "mute", muted ? t("Töne an") : t("1 Stunde stumm"), true],
    ];
  }

  private isOn(id: string): boolean {
    return (id === "mute" && Date.now() < this.d.muteUntil) || (id === "pause" && this.d.paused);
  }

  /** Seiten der Wiedergabeliste zum direkten Hinspringen (im Gäste- und Kinder-Modus nur die erlaubten) */
  private pageChoices(): Choice[] {
    if (this.d.fixedPage || this.d.night) return [];
    const found = new Map<string, Choice>();
    for (const item of this.d.display?.playlist ?? []) {
      const page = this.d.pageById(item.page);
      if (!page || !this.d.pageAllowed(page)) continue;
      const c = found.get(page.id) ?? { page, when: [] };
      c.when.push([...(item.show_if ?? []), ...(page.show_if ?? [])]);
      found.set(page.id, c);
    }
    return [...found.values()];
  }

  private get recentPages(): string[] {
    return (readLocal(`ambiframe-pages-${this.d.display?.id ?? ""}`) ?? "").split(",").filter(Boolean);
  }

  private pickPage(id: string): void {
    writeLocal(`ambiframe-pages-${this.d.display?.id ?? ""}`, [id, ...this.recentPages.filter((p) => p !== id)].slice(0, 5).join(","));
    this.close();
    this.d.showPage(id);
  }

  /** Seitenauswahl: was gerade passt, darunter die Themen; ein Tipp auf ein Thema zeigt seine Seiten. Wenige Seiten stehen gleich da. */
  private renderPages(choices: Choice[]) {
    const current = this.d.currentPageId;
    const tap = (run: () => void) => (e: Event) => (e.stopPropagation(), this.touch(), run());
    const items = choices.map(({ page }) => ({ page, ...topicOf(this.d.hass, page) }));
    const topics = (Object.keys(PAGE_TOPICS) as TopicId[]).filter((id) => items.some((i) => i.topic === id));
    const flat = items.length <= 8 || topics.length < 2;
    const open = flat ? undefined : topics.find((id) => id === this.d.menuTopic);
    const here = items.find((i) => i.page.id === current)?.topic;
    const fits = flat || open ? [] : fitting(this.d.hass, choices, this.recentPages, current, { display: this.d.display?.id, orientation: this.d.orient });
    const tiles = (list: typeof items) =>
      html`<div class="qpages" @scroll=${() => this.touch()}>
        ${list.map((i) => html`<button class=${i.page.id === current ? "on" : ""} aria-current=${i.page.id === current ? "page" : nothing} @click=${tap(() => this.pickPage(i.page.id))}>${anyIcon(i.icon)}<span>${i.page.name}</span></button>`)}
      </div>`;
    const head = (text: string, close = false) =>
      html`<div class="qline"><span>${text}</span>${close ? html`<button class="qclose" aria-label=${t("Schließen")} @click=${tap(() => this.close())}>${icon("close")}</button>` : nothing}</div>`;
    return html`<div class="qmenu qpick" role="dialog" aria-label=${t("Seite wählen")}>
      ${flat ? html`${head(t("Seite wählen"), true)}${tiles(items)}` : nothing}
      ${open ? html`${head(t(PAGE_TOPICS[open][0]), true)}${keyed(open, tiles(items.filter((i) => i.topic === open)))}` : nothing}
      ${fits.length
        ? html`${head(t("Jetzt passend"), true)}
            <div class="qnow">
              ${fits.map((f) => html`<button @click=${tap(() => this.pickPage(f.page.id))}>${anyIcon(topicOf(this.d.hass, f.page).icon)}<span><b>${f.page.name}</b><small>${f.text ?? t(f.why)}</small></span></button>`)}
            </div>`
        : nothing}
      ${flat
        ? nothing
        : html`${open ? nothing : head(t("Alle Seiten"), !fits.length)}
            <div class="qtopics ${open ? "open" : ""}" style="--n:${topics.length}">
              ${topics.map((id) => {
                const own = items.filter((i) => i.topic === id);
                const go = () => (own.length === 1 ? this.pickPage(own[0].page.id) : void (this.d.menuTopic = id === open ? undefined : id));
                return html`<button class="${id === open ? "on" : ""} ${id === here ? "here" : ""}" aria-expanded=${own.length === 1 ? nothing : String(id === open)} @click=${tap(go)}><i>${icon(PAGE_TOPICS[id][1])}</i>${t(PAGE_TOPICS[id][0])}</button>`;
              })}
            </div>`}
      <div class="qfoot">
        ${this.quickItems()
          .filter(([, , , show]) => show)
          .concat([["more", "dots", t("Mehr"), true]])
          .map(([id, ic, label]) => html`<button class=${this.isOn(id) ? "on" : ""} @click=${tap(() => void this.run(id))}>${icon(ic)}<span>${label}</span></button>`)}
      </div>
    </div>`;
  }

  /** Liegt gerade nichts Wichtiges über der Seite? */
  private get clear(): boolean {
    const d = this.d;
    return !(d.streamMode || d.preview || d.night || d.takeover || d.time.on || d.alarm || d.controlOpen || d.popup || d.detail || d.tickerDetail || d.ask || d.talking || d.media?.style === "fullscreen");
  }

  /** Knopf zum Sprechen am rechten Rand, über dem Pfeil */
  renderTalk() {
    const v = this.d.voice;
    if (!v || v.button === false || !this.clear) return nothing;
    return html`<button class="nav talk" aria-label=${t("Sprechen")} @click=${(e: Event) => (e.stopPropagation(), this.d.openVoice())}>${icon("mic")}</button>`;
  }

  /** Pfeile zum Blättern – nur wenn das Display bedient wird und nichts Wichtiges darüber liegt */
  renderNav() {
    const d = this.d.display;
    const on = d?.nav ?? d?.control?.enabled !== false;
    if (!on || this.d.fixedPage || !this.clear) return nothing;
    const go = (e: Event, dir: 1 | -1) => {
      e.stopPropagation();
      this.d.browse(dir);
    };
    return html`<button class="nav prev" aria-label=${t("Vorherige Seite")} @click=${(e: Event) => go(e, -1)}>${icon("back")}</button>
      <button class="nav next" aria-label=${t("Nächste Seite")} @click=${(e: Event) => go(e, 1)}>${icon("forward")}</button>`;
  }
}

/** Schnellmenü, Seitenauswahl und Pfeile zum Blättern */
export const menuStyles = css`
  /* Schnellmenü: ruhige Glaskarte unten in der Mitte, große Ziele für Finger */
  .qmenu {
    position: absolute;
    left: 50%;
    bottom: 40px;
    transform: translateX(-50%);
    z-index: 58;
    width: min(860px, calc(100% - 80px));
    box-sizing: border-box;
    padding: 18px 20px 20px;
    border-radius: 30px;
    background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
    border: 1px solid var(--af-line);
    box-shadow: var(--af-shadow);
    backdrop-filter: blur(28px) saturate(1.2);
    -webkit-backdrop-filter: blur(28px) saturate(1.2);
    animation: pip-in 0.5s var(--af-ease) backwards;
  }
  .qhead {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 4px 12px;
    font-size: calc(15px * var(--af-fs, 1));
    letter-spacing: var(--af-label-track, 0.14em);
    text-transform: var(--af-label-case, uppercase);
    color: var(--af-ink-3);
  }
  .qgrid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
  }
  .qmenu button {
    font: inherit;
    color: var(--af-ink);
    background: var(--af-surface, transparent);
    border: 1px solid var(--af-line);
    border-radius: 18px;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .qgrid button {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 18px 8px 16px;
    font-size: calc(17px * var(--af-fs, 1));
    transition: transform 0.15s var(--af-ease);
  }
  .qgrid button .ic {
    font-size: 30px;
    color: var(--af-ink-2);
  }
  .qgrid button.on .ic {
    color: var(--af-accent);
  }
  .qgrid button:active,
  .qpages button:active {
    transform: scale(0.96);
  }
  .qwhy {
    max-width: 620px;
    max-height: min(560px, 62vh);
    overflow-y: auto;
    overscroll-behavior: contain;
    font-size: calc(17px * var(--af-fs, 1));
    line-height: 1.45;
  }
  .qwhy .lead {
    margin: 0 0 12px;
    font-size: 1.15em;
    color: var(--af-ink);
  }
  .qwhy ul {
    margin: 0;
    padding: 0;
    list-style: none;
    display: grid;
    gap: 8px;
    color: var(--af-ink-2);
  }
  .qwhy li {
    padding-left: 14px;
    border-left: 2px solid var(--af-line);
  }
  .qphotos {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 12px;
    max-height: min(440px, 50vh);
    overflow-y: auto;
  }
  .qmenu .qphotos button {
    height: 150px;
    background: center / cover;
  }
  /* Einführung in die Gesten */
  .qintro {
    width: min(1040px, calc(100% - 60px));
    padding: 22px 28px 24px;
  }
  .qintro .qline {
    justify-content: center;
    margin-bottom: 18px;
    font-size: calc(19px * var(--af-fs, 1));
    color: var(--af-ink);
  }
  .qgest {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
    gap: 24px;
    text-align: center;
  }
  .qgest > div {
    display: grid;
    justify-items: center;
    align-content: start;
    gap: 6px;
  }
  .qgest svg {
    width: min(168px, 100%);
    margin-bottom: 10px;
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .qgest b {
    font-weight: 500;
    font-size: calc(18px * var(--af-fs, 1));
  }
  .qgest small {
    font-size: calc(15px * var(--af-fs, 1));
    line-height: 1.35;
    color: var(--af-ink-2);
    text-wrap: balance;
  }
  .qgest .s {
    stroke: var(--af-ink-3);
    stroke-width: 1.5;
  }
  .qgest .f {
    fill: color-mix(in srgb, var(--af-ink) 14%, transparent);
  }
  .qgest .p {
    stroke: var(--af-ink-2);
    stroke-width: 6;
  }
  .qgest .l {
    stroke: var(--af-ink-3);
    stroke-width: 2;
  }
  .qgest .dot {
    fill: var(--af-accent);
  }
  .qgest .ring {
    stroke: var(--af-accent);
    stroke-width: 1.5;
    transform-box: fill-box;
    transform-origin: center;
  }
  .qgest .tap .ring {
    animation: q-tap 2.8s var(--af-ease) infinite;
  }
  .qgest .hold .ring {
    stroke-width: 2.5;
    stroke-dasharray: 82;
    rotate: -90deg;
    animation: q-hold 3.2s linear infinite;
  }
  .qgest .away {
    animation: q-away 3.2s var(--af-ease) infinite;
  }
  @keyframes q-tap {
    0%,
    30% {
      scale: 0.5;
      opacity: 0;
    }
    45% {
      opacity: 1;
    }
    100% {
      scale: 1.35;
      opacity: 0;
    }
  }
  @keyframes q-hold {
    0% {
      stroke-dashoffset: 82;
    }
    50%,
    88% {
      stroke-dashoffset: 0;
      opacity: 1;
    }
    100% {
      stroke-dashoffset: 0;
      opacity: 0;
    }
  }
  @keyframes q-away {
    0%,
    35% {
      translate: 0;
      opacity: 1;
    }
    75%,
    90% {
      translate: 20px;
      opacity: 0.15;
    }
  }
  .qmenu .qok {
    display: block;
    min-height: 50px;
    margin: 22px auto 0;
    padding: 0 34px;
    border-radius: 99px;
    border-color: transparent;
    background: var(--af-fill, var(--af-accent));
    color: var(--af-fill-ink, var(--af-bg));
    font-weight: 600;
    font-size: calc(17px * var(--af-fs, 1));
  }
  @media (prefers-reduced-motion: reduce) {
    .qgest :is(.ring, .away) {
      animation: none !important;
    }
  }
  /* Seitenauswahl: Piktogramm vor Text, jede Seite mit höchstens zwei Tipps */
  .qpick {
    width: min(1040px, calc(100% - 60px));
    padding: 20px 24px;
  }
  .qline {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 40px;
    padding: 0 4px;
    margin-bottom: 10px;
    font-size: calc(16px * var(--af-fs, 1));
    color: var(--af-ink-3);
  }
  .qnow,
  .qpages {
    display: grid;
    gap: 12px;
    margin-bottom: 20px;
    animation: qin 0.35s var(--af-ease) backwards;
  }
  @keyframes qin {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
  }
  .qnow {
    grid-template-columns: repeat(4, 1fr);
  }
  .qnow button {
    display: flex;
    align-items: center;
    gap: 14px;
    min-width: 0;
    padding: 14px 16px;
    text-align: left;
  }
  .qnow .ic {
    flex: none;
    font-size: 32px;
    color: var(--af-accent-text);
  }
  .qnow span {
    min-width: 0;
  }
  .qnow b,
  .qnow small {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .qnow b {
    font-weight: 500;
    font-size: calc(18px * var(--af-fs, 1));
  }
  .qnow small {
    margin-top: 2px;
    font-size: calc(15px * var(--af-fs, 1));
    color: var(--af-ink-3);
  }
  .qpages {
    grid-template-columns: repeat(6, 1fr);
    max-height: min(420px, 46vh);
    overflow-y: auto;
    overscroll-behavior: contain;
  }
  .qpages button {
    display: grid;
    justify-items: center;
    align-content: center;
    gap: 12px;
    min-width: 0;
    min-height: 128px;
    padding: 12px 8px;
    font-size: calc(16px * var(--af-fs, 1));
    line-height: 1.2;
    text-align: center;
  }
  .qpages .ic {
    font-size: 42px;
  }
  .qpages span {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    max-width: 100%;
    overflow: hidden;
    overflow-wrap: anywhere;
    hyphens: auto;
  }
  .qpages button.on {
    border-color: var(--af-accent);
    color: var(--af-accent-text);
  }
  .qtopics {
    display: grid;
    grid-template-columns: repeat(var(--n, 9), 1fr);
    gap: 4px;
  }
  .qmenu .qtopics button {
    display: grid;
    justify-items: center;
    gap: 10px;
    min-width: 0;
    padding: 4px 0;
    border: 0;
    background: none;
    font-size: calc(15px * var(--af-fs, 1));
    line-height: 1.2;
    text-align: center;
    color: var(--af-ink-2);
    transition: opacity 0.25s var(--af-ease);
  }
  .qtopics i {
    width: 76px;
    height: 76px;
    display: grid;
    place-items: center;
    box-sizing: border-box;
    border-radius: 50%;
    border: 1px solid var(--af-line);
    background: var(--af-surface, transparent);
    color: var(--af-ink);
    font-size: 36px;
    font-style: normal;
    transition: background-color 0.25s var(--af-ease), transform 0.15s var(--af-ease);
  }
  .qtopics .here i {
    border-color: var(--af-accent);
  }
  .qtopics.open button:not(.on) {
    opacity: 0.6;
  }
  .qmenu .qtopics .on {
    color: var(--af-ink);
  }
  .qtopics .on i {
    background: var(--af-accent);
    border-color: transparent;
    color: var(--af-bg);
  }
  .qtopics button:active i,
  .qnow button:active,
  .qfoot button:active {
    transform: scale(0.96);
  }
  .qfoot {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 4px 12px;
    margin-top: 18px;
    padding-top: 14px;
    border-top: 1px solid var(--af-line);
  }
  /* ab sechs Befehlen enger, damit „Mehr“ nicht allein in die zweite Zeile rutscht */
  .qfoot:has(:nth-child(6)) {
    column-gap: 0;
  }
  .qpages + .qfoot {
    margin-top: 0;
  }
  .qmenu .qfoot button {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 48px;
    padding: 0 18px;
    border: 0;
    border-radius: 99px;
    background: none;
    font-size: calc(16px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .qfoot .ic {
    font-size: 22px;
  }
  .qmenu .qfoot .on {
    color: var(--af-accent-text);
  }
  .qclose {
    width: 40px;
    height: 40px;
    display: grid;
    place-items: center;
    padding: 0;
    font-size: 20px;
  }
  :host([orient="portrait"]) {
    --af-side-pad: 0px;
  }
  :host([orient="portrait"]) .qgrid {
    grid-template-columns: repeat(3, 1fr);
  }
  :host([orient="portrait"]) .qgest {
    grid-template-columns: repeat(2, 1fr);
  }
  :host([orient="portrait"]) .qnow {
    grid-template-columns: repeat(2, 1fr);
  }
  :host([orient="portrait"]) .qpages {
    grid-template-columns: repeat(4, 1fr);
  }
  :host([orient="portrait"]) .qtopics {
    grid-template-columns: repeat(min(5, var(--n, 9)), 1fr);
    row-gap: 14px;
  }
  /* Pfeile zum Blättern: klein, halb durchsichtig, im freien Rand der unteren Ecken */
  .nav {
    position: absolute;
    bottom: 6px;
    z-index: 24;
    width: 40px;
    height: 40px;
    padding: 0;
    display: grid;
    place-items: center;
    border-radius: 50%;
    border: 1px solid var(--af-line);
    background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
    color: var(--af-ink);
    font-size: 20px;
    /* in Ruhe kaum da, nach jeder Berührung einige Sekunden deutlich */
    opacity: 0.12;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    transition: opacity 0.4s var(--af-ease), transform 0.2s var(--af-ease);
  }
  /* HA-App (Kiosk-Modus auf iPad/iPhone): in einer Ecke liegt das Zahnrad der App – Pfeile mittig an die Seiten */
  :host([app]) .nav {
    bottom: auto;
    top: calc(50% - 20px);
  }
  .nav.prev {
    left: 6px;
  }
  .nav.next {
    right: 6px;
  }
  .stage.touched .nav {
    opacity: 0.6;
  }
  /* Sprechen: im Rand rechts neben den Kacheln, dort läuft auch kein Laufband */
  .stage .nav.talk {
    top: calc(50% - 74px);
    right: 5px;
    bottom: auto;
    width: 46px;
    height: 46px;
    font-size: 24px;
    opacity: 0.45;
  }
  .stage.touched .nav.talk {
    opacity: 0.9;
  }
  /* Hochkant ist der Rand schmaler: kleiner gezeichnet, die Tippfläche bleibt groß */
  :host([orient="portrait"]) .stage .nav.talk {
    right: 3px;
    width: 34px;
    height: 34px;
    font-size: 19px;
  }
  :host([orient="portrait"]) .nav.talk::after {
    content: "";
    position: absolute;
    inset: -14px -3px -14px -14px;
  }
  .nav:active {
    opacity: 0.9;
    transform: scale(0.94);
  }
`;
