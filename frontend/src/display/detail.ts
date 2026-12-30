/**
 * Großansicht: Antippen einer Kachel öffnet sie bildschirmfüllend, ohne dass man dafür etwas einrichten muss.
 * Wie viel dabei erlaubt ist, legt das Display fest (touch): fehlt/view = keine Großansicht · details = Großansicht ·
 * control = Großansicht mit Knöpfen, dazu Rollläden, Heizung, Sauger und ganze Räume (display/controls). Kameras bringen alles selbst mit; Nachrichten, tagesschau und Musik geben ihren
 * Inhalt beim Antippen über bigView() mit (widgets/base).
 */
import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { anyIcon, iconSvg } from "../icons";
import { t } from "../i18n";
import type { DisplayContext } from "../data";
import { qrSvg } from "../qr";
import { ago, cssUrl, editionTime, fmt, nameOf, videoRatio } from "../util";
import { brightnessOf, groupsCover, isDay, litOf, moving, openOf, PLAYER, roomState } from "../rooms";
import { stillStyles } from "../styles";
import { artStyles, lampArt, shutterArt } from "./control-art";
import type { NewsItem, NewsVideo } from "../widgets/news";
import type { AfYoutube, ScreenVideo } from "../widgets/youtube";
import { loadTiles } from "../widgets/registry";
import type { DisplayConfig, Hass, PageConfig, TapAction, WidgetConfig } from "../types";
import "../widgets/media";
import "./controls";

export type TouchLevel = "view" | "details" | "control";

/** Sekunden ohne Berührung, bis sich die Großansicht schließt */
export const DETAIL_IDLE = 30;
/** Zum Lesen und Blättern braucht es länger */
const NEWS_IDLE = 90;
/** Blätter zum Lesen und Eintragen: ganze Fläche statt Bild mit Leiste */
const SHEETS = new Set(["calendar", "timetable", "meals", "chores"]);
/** Ab so vielen Pixeln waagerecht gilt es als Wischen */
const SWIPE = 60;
/** Ein Doppeltipp soll die Ansicht nicht gleich wieder schließen */
const GUARD_MS = 600;

export const touchLevel = (d: DisplayConfig | undefined): TouchLevel => (d?.touch === "details" || d?.touch === "control" ? d.touch : "view");

export const detailIdle = (d: DisplayConfig | undefined, type?: string): number => d?.touch_idle ?? (type === "news" || SHEETS.has(type ?? "") ? NEWS_IDLE : DETAIL_IDLE);

/** Kachelarten mit Großansicht und was dafür eingestellt sein muss (still = E-Ink: kein Video) */
const BIG: Record<string, (o: Record<string, any>, still?: boolean) => boolean> = {
  camera: (o) => !!(o.url || o.entity),
  news: () => true,
  newsvideo: (_, still) => !still,
  media: (o) => !!o.entities?.length,
  agenda: (o) => !!o.calendars?.length,
  timetable: (o) => !!o.children?.length && o.view !== "week",
  meals: (o) => !o.calendar,
  chores: (o) => !!o.kids?.length && o.stars !== false,
};

/** Kacheln, deren Großansicht nur aus Tasten besteht – erst beim Bedienen sinnvoll */
const CONTROLS: Record<string, (o: Record<string, any>) => boolean> = {
  covers: (o) => !!o.covers?.length,
  vacuum: (o) => !!o.vacuums?.length,
  rooms: (o) => ((o.rooms ?? []) as Record<string, any>[]).some((r) => r.climate || String(r.temperature ?? "").startsWith("climate.")),
};

/** Hat diese Kachel eine Großansicht? Eine eigene Aktion beim Antippen geht immer vor. */
export const hasDetail = (w: WidgetConfig, still?: boolean, level: TouchLevel = "details"): boolean =>
  level !== "view" && !w.tap_action && w.options?.big_view !== false && !!(BIG[w.type]?.(w.options ?? {}, still) || (level === "control" && CONTROLS[w.type]?.(w.options ?? {})));

/**
 * Video mit Ton, von vorn. Muss direkt im Antippen aufgerufen werden: nur dann erlauben iPad und Android den Ton.
 * Verweigert das Gerät ihn trotzdem, läuft es stumm – der Knopf „Ton an“ ist dann ein neues Antippen.
 */
export const soundVideo = (v: NewsVideo): ScreenVideo => {
  if (v.ids?.length) return Object.assign(document.createElement("af-youtube") as AfYoutube, { ids: v.ids, controls: true, sound: true });
  const el = document.createElement("video");
  el.playsInline = true;
  el.disablePictureInPicture = true;
  if (v.poster) el.poster = v.poster;
  el.addEventListener("loadedmetadata", videoRatio);
  el.src = v.url;
  void el.play()?.catch?.((err: { name?: string }) => {
    if (err?.name !== "NotAllowedError") return; // Abbruch durch schnelles Schließen
    el.muted = true;
    void el.play()?.catch?.(() => undefined);
  });
  return el;
};

/** Funktionen eines Players (supported_features von media_player) */
const { pause: PAUSE, volume_set: VOLUME_SET, prev: PREVIOUS, next: NEXT, volume_step: VOLUME_STEP, stop: STOP, play: PLAY, grouping: GROUPING } = PLAYER;
const VOLUME_BY = 0.03;
/** So lange gilt die gerade gewählte Lautstärke, auch wenn HA noch die alte meldet – sonst gehen schnelle Tipper verloren */
const VOLUME_TRUST_MS = 2000;

/** Alle Kameras zum Durchwischen: die angetippte und die auf den übergebenen (erlaubten) Seiten, jede nur einmal */
export const detailItems = (opened: WidgetConfig, pages: Pick<PageConfig, "widgets">[], visible: (w: WidgetConfig) => boolean = () => true): WidgetConfig[] => {
  const key = (w: WidgetConfig) => String(w.options.url || w.options.entity);
  const items = new Map<string, WidgetConfig>();
  for (const w of pages.flatMap((p) => p.widgets ?? [])) {
    if (w.type === opened.type && hasDetail(w) && visible(w) && !items.has(key(w))) items.set(key(w), w);
  }
  items.set(key(opened), opened);
  return [...items.values()];
};

const GUARDED = new Set(["lock", "alarm_control_panel"]);
const GUARDED_COVERS = new Set(["garage", "gate", "door"]);

/** Schloss, Alarmanlage, Garage und Tor: in der Großansicht immer erst nachfragen */
export const mustConfirm = (a: TapAction, hass?: Hass): boolean => {
  const ids = [a.entity, a.data?.entity_id].flat().filter((id): id is string => typeof id === "string");
  return (
    GUARDED.has((a.perform ?? "").split(".")[0]) ||
    ids.some((id) => GUARDED.has(id.split(".")[0]) || (id.startsWith("cover.") && GUARDED_COVERS.has(String(hass?.states[id]?.attributes.device_class))))
  );
};

export class AfDetail extends LitElement {
  static properties = {
    hass: { attribute: false },
    items: { attribute: false },
    index: { type: Number },
    level: {},
    parents: { type: Boolean },
    idle: { type: Number },
    ctx: { attribute: false },
    video: { attribute: false },
    player: { state: true },
    list: { type: Boolean },
    dashboard: { type: Boolean },
    night: { type: Boolean },
  };

  hass?: Hass;
  items: WidgetConfig[] = [];
  index = 0;
  level: TouchLevel = "details";
  /** Familienseiten: Eltern dürfen Sterne einlösen – Bedienen ist erlaubt, oder eine PIN fragt vorher */
  parents = false;
  idle = DETAIL_IDLE;
  ctx?: DisplayContext;
  /** tagesschau: das Video, schon im Antippen gestartet */
  video?: ScreenVideo;
  /** Musik: der gezeigte Player */
  private player?: string;
  /** Räume: erst die Liste zeigen */
  list = false;
  /** Räume: Weg zum Dashboard anbieten */
  dashboard = false;
  /** Nachts dunkel und nur das Nötigste */
  night = false;
  /** Wo der Fokus vor dem Öffnen war */
  private cameFrom?: HTMLElement | null;
  private touchedAt = Date.now();
  private volumes = new Map<string, { v: number; at: number }>();
  private timer?: number;
  private openedAt = 0;
  private from?: { x: number; y: number };
  private swiped = false;

  connectedCallback(): void {
    super.connectedCallback();
    this.openedAt = Date.now();
    this.addEventListener("pointerdown", this.onDown);
    this.addEventListener("pointerup", this.onUp);
    this.addEventListener("pointercancel", this.onCancel);
    this.addEventListener("click", this.onClick);
    this.addEventListener("dragstart", this.noDrag);
    this.addEventListener("input", this.onInput);
    this.addEventListener("keydown", this.onKey);
    this.cameFrom = (this.getRootNode() as ShadowRoot).activeElement as HTMLElement | null;
    this.tabIndex = -1;
    this.setAttribute("role", "dialog");
    this.setAttribute("aria-modal", "true");
    this.arm();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this.timer);
    this.removeEventListener("pointerdown", this.onDown);
    this.removeEventListener("pointerup", this.onUp);
    this.removeEventListener("pointercancel", this.onCancel);
    this.removeEventListener("click", this.onClick);
    this.removeEventListener("dragstart", this.noDrag);
    this.removeEventListener("input", this.onInput);
    this.removeEventListener("keydown", this.onKey);
    if (this.cameFrom?.isConnected) this.cameFrom.focus({ preventScroll: true });
  }

  /** Tastatur und Screenreader: Der Fokus geht mit hinein – auch wenn die gedrückte Taste mit der Liste verschwindet */
  protected updated(changed: PropertyValues): void {
    this.setAttribute("aria-label", this.shadowRoot?.querySelector(".top h2")?.textContent || t("Großansicht"));
    if ((changed.has("items") || changed.has("list") || changed.has("index")) && !this.shadowRoot?.activeElement) this.focus({ preventScroll: true });
    // viele Räume: der gewählte steht im Blick
    if (changed.has("index") || changed.has("list")) {
      const tab = this.renderRoot.querySelector<HTMLElement>(".tabs h2");
      if (tab) tab.parentElement!.scrollLeft = tab.offsetLeft - 60;
    }
  }

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has("items")) this.player = this.items[this.index]?.options.player;
  }

  protected firstUpdated(): void {
    const v = this.video;
    if (!v) return;
    for (const e of ["play", "pause", "volumechange", "timeupdate"]) v.addEventListener(e, () => this.requestUpdate());
    v.addEventListener("ended", () => this.dispatchEvent(new CustomEvent("af-detail-end")));
    v.addEventListener("error", this.close);
  }

  /** Jede Berührung lässt die Zeit von vorn beginnen */
  private arm(): void {
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => ((this.video && !this.video.paused) || this.running ? this.stay() : this.close()), this.idle * 1000);
  }

  /** Solange ein Rollladen fährt, bleibt „Stopp“ erreichbar, und ein halb getippter Termin bleibt stehen – höchstens drei Minuten */
  private get running(): boolean {
    const w = this.items[this.index];
    if (Date.now() - this.touchedAt > 180e3) return false;
    if (SHEETS.has(w?.type)) return !!this.renderRoot.querySelector<HTMLElement & { busy?: boolean }>(".body > *")?.busy;
    return w?.type === "controls" && moving(this.hass, w.options.entities);
  }

  /** Schieberegler ziehen gilt als Berührung */
  private onInput = (): void => this.stay();

  private onKey = (e: KeyboardEvent): void => {
    if (e.key !== "Escape") return this.stay();
    e.stopPropagation();
    this.close();
  };

  private stay(): void {
    this.arm();
    this.dispatchEvent(new CustomEvent("af-detail-stay"));
  }

  private close = (): void => {
    this.dispatchEvent(new CustomEvent("af-detail-close"));
  };

  /** Mit der Maus zöge der Browser sonst das Kamerabild weg und bräche das Wischen ab */
  private noDrag = (e: Event): void => e.preventDefault();

  private onDown = (e: PointerEvent): void => {
    this.from = { x: e.clientX, y: e.clientY };
    this.swiped = false;
    this.touchedAt = Date.now();
    this.stay();
  };

  /** Der Browser scrollt den Text – kein Wischen */
  private onCancel = (): void => {
    this.from = undefined;
  };

  private onUp = (e: PointerEvent): void => {
    const f = this.from;
    this.from = undefined;
    // Räume wechselt man nur über die Liste – sonst schaltet man nach einem Wischer im falschen Raum
    if (!f || this.items[this.index]?.type === "controls") return;
    const dx = e.clientX - f.x;
    if (Math.abs(dx) < SWIPE || Math.abs(dx) < Math.abs(e.clientY - f.y)) return;
    this.swiped = true; // der Klick danach soll nichts mehr auslösen
    this.go(dx < 0 ? 1 : -1);
  };

  private onClick = (e: Event): void => {
    if (this.swiped) {
      this.swiped = false;
      return;
    }
    const path = e.composedPath() as HTMLElement[];
    if (path.some((el) => el.dataset?.close !== undefined)) return this.close();
    if (path.some((el) => el.tagName === "BUTTON")) return;
    if (Date.now() - this.openedAt <= GUARD_MS) return;
    if (this.video) this.togglePlay();
    else if (this.items[this.index]?.type === "camera") this.close();
  };

  private go(step: 1 | -1): void {
    const n = this.items.length;
    if (n > 1) this.index = (this.index + step + n) % n;
  }

  private act(a: TapAction, name: string): void {
    if (this.swiped) return;
    const action = !a.confirm && mustConfirm(a, this.hass) ? { ...a, confirm: t("{name} – wirklich?", { name }) } : a;
    this.dispatchEvent(new CustomEvent("af-action", { detail: { action }, bubbles: true, composed: true }));
  }

  private togglePlay = (): void => {
    const v = this.video!;
    if (v.paused) void Promise.resolve(v.play()).catch(() => undefined);
    else v.pause();
  };

  private toggleSound = (): void => {
    const v = this.video as HTMLVideoElement;
    v.muted = !v.muted;
  };

  /* ───────── Musik ───────── */

  private can(id: string | undefined, feature: number): boolean {
    return !!id && !!(Number(this.hass?.states[id]?.attributes.supported_features ?? 0) & feature);
  }

  /** Alle Räume, die gerade dasselbe spielen – der erste führt die Gruppe an */
  private get group(): string[] {
    const members = this.player ? (this.hass?.states[this.player]?.attributes.group_members as string[] | undefined) : undefined;
    return members?.length ? members : this.player ? [this.player] : [];
  }

  /** Über das Display ausführen: dort greifen Vorschau-Schutz und Fehlermeldung (quiet = Erfolg ohne Meldung) */
  private call(service: string, entity: string, data: Record<string, unknown> = {}): void {
    if (this.swiped) return;
    this.dispatchEvent(new CustomEvent("af-action", { detail: { action: { action: "perform", perform: `media_player.${service}`, entity, data }, quiet: true }, bubbles: true, composed: true }));
  }

  private volumeOf(id: string): number | undefined {
    const own = this.volumes.get(id);
    if (own && Date.now() - own.at < VOLUME_TRUST_MS) return own.v;
    const v = this.hass?.states[id]?.attributes.volume_level;
    return typeof v === "number" ? v : undefined;
  }

  /** Alle Räume der Gruppe um denselben Schritt – so bleibt ihr Verhältnis zueinander */
  private louder(dir: 1 | -1): void {
    if (this.swiped) return;
    for (const id of this.group) {
      const now = this.volumeOf(id);
      if (this.can(id, VOLUME_SET) && now !== undefined) {
        const v = Math.round(Math.min(1, Math.max(0, now + dir * VOLUME_BY)) * 100) / 100;
        this.volumes.set(id, { v, at: Date.now() });
        this.call("volume_set", id, { volume_level: v });
      } else if (this.can(id, VOLUME_STEP)) this.call(dir > 0 ? "volume_up" : "volume_down", id);
    }
    this.requestUpdate();
  }

  private room(id: string): void {
    if (this.swiped || id === this.player) return;
    const group = this.group;
    if (!this.can(id, GROUPING) || !this.can(this.player, GROUPING)) this.player = id;
    else if (group.includes(id)) this.call("unjoin", id);
    else this.call("join", group[0], { group_members: [id] });
  }

  private renderMusic(w: WidgetConfig) {
    const id = this.player;
    const s = id ? this.hass?.states[id] : undefined;
    if (this.level !== "control" || !id || !s) return nothing;
    const btn = (icon: string, label: string, go: () => void, cls = "") => html`<button class=${cls} aria-label=${label} @click=${go}>${iconSvg(icon)}</button>`;
    const playing = s.state === "playing";
    const pausable = this.can(id, PAUSE);
    const group = this.group;
    const levels = group.map((g) => this.volumeOf(g)).filter((v): v is number => v !== undefined);
    const rooms = ((w.options.rooms ?? []) as string[]).filter((r) => this.hass?.states[r] && this.hass.states[r].state !== "unavailable");
    return html`<div class="acts">
        ${this.can(id, PREVIOUS) ? btn("prev_track", t("Vorheriges Lied"), () => this.call("media_previous_track", id)) : nothing}
        ${pausable || this.can(id, PLAY | STOP)
          ? btn(playing ? "pause" : "play", playing ? t("Pause") : t("Abspielen"), () => this.call(playing ? (pausable ? "media_pause" : "media_stop") : "media_play", id), "main")
          : nothing}
        ${this.can(id, NEXT) ? btn("next_track", t("Nächstes Lied"), () => this.call("media_next_track", id)) : nothing}
        ${group.some((g) => this.can(g, VOLUME_SET | VOLUME_STEP))
          ? html`<span class="vol">${btn("minus", t("Leiser"), () => this.louder(-1))}
              <span class="num">${iconSvg("speaker")}${levels.length ? `${Math.round((levels.reduce((a, b) => a + b, 0) / levels.length) * 100)} %` : ""}</span>
              ${btn("plus", t("Lauter"), () => this.louder(1))}</span>`
          : nothing}
      </div>
      ${rooms.length > 1
        ? html`<div class="acts rooms">
            ${rooms.map((r) => html`<button class=${group.includes(r) ? "on" : ""} aria-pressed=${group.includes(r) ? "true" : "false"} @click=${() => this.room(r)}><span>${nameOf(this.hass, r)}</span></button>`)}
          </div>`
        : nothing}`;
  }

  private renderVideoBar() {
    const v = this.video;
    // YouTube bringt seine eigene Leiste mit
    if (!(v instanceof HTMLVideoElement)) return nothing;
    const share = v.duration > 0 ? v.currentTime / v.duration : 0;
    return html`<div class="acts">
        <button class="main" aria-label=${v.paused ? t("Abspielen") : t("Pause")} @click=${() => !this.swiped && this.togglePlay()}>${iconSvg(v.paused ? "play" : "pause")}</button>
        <button class=${v.muted ? "on wide" : "wide"} @click=${() => !this.swiped && this.toggleSound()}>${iconSvg(v.muted ? "mute" : "speaker")}<span>${v.muted ? t("Ton an") : t("Ton aus")}</span></button>
      </div>
      <div class="line"><i style="transform:scaleX(${share})"></i></div>`;
  }

  private renderNews(i: NewsItem) {
    const text = i.text ?? i.summary;
    return keyed(
      i.title,
      html`<article class=${i.image ? "" : "plain"}>
        ${i.image ? html`<div class="img" style="background-image:${cssUrl(i.image)}"></div>` : nothing}
        <div class="read">
          <div class="meta"><b>${i.source}</b>${i.published ? ` · ${ago(i.published)}` : ""}${this.items.length > 1 ? html`<span class="num">${this.index + 1} / ${this.items.length}</span>` : nothing}</div>
          <h1 class="display">${i.title}</h1>
          <div class="text">${text}</div>
          ${/^https?:\/\//.test(i.link) ? html`<div class="qr"><div class="code">${qrSvg(i.link)}</div><span>${t("Ganzen Artikel auf dem Handy lesen: Kamera auf den Code halten")}</span></div>` : nothing}
        </div>
      </article>`,
    );
  }

  private renderActions(w: WidgetConfig) {
    const list = this.level === "control" ? ((w.options.actions ?? []) as (TapAction & { name?: string; icon?: string })[]) : [];
    return list.length
      ? html`<div class="acts">
          ${list.map((a) => {
            const on = a.action === "toggle" && !!a.entity && this.hass?.states[a.entity]?.state === "on";
            const name = a.name || a.title || (a.entity && (this.hass?.states[a.entity]?.attributes.friendly_name as string)) || t("Aktion");
            return html`<button class=${on ? "on" : ""} @click=${() => this.act(a, name)}>${a.icon ? anyIcon(a.icon) : nothing}<span>${name}</span></button>`;
          })}
        </div>`
      : nothing;
  }

  private renderRooms() {
    const lit = litOf(this.hass, this.items.flatMap((r) => r.options.entities as string[]));
    const say = lit.length === 1 ? t("1 Lampe an") : t("{n} Lampen an", { n: lit.length });
    const off = () => this.dispatchEvent(new CustomEvent("af-action", { detail: { action: { action: "perform", perform: "light.turn_off", data: { entity_id: lit }, confirm: `${say} – ${t("überall ausschalten?")}` }, quiet: true }, bubbles: true, composed: true }));
    const n = this.items.length;
    return html`<div class="rlist" style="--n:${n === 4 ? 2 : Math.min(3, n)}">
      ${lit.length ? html`<div class="house"><span>${iconSvg("bulb")}${say}</span><button @click=${off}>${t("Alles aus")}</button></div>` : nothing}
      ${this.items.map(
        (r, i) => {
          const ids = r.options.entities as string[];
          const lamps = ids.filter((id) => id.startsWith("light.") && this.hass?.states[id]).map((id) => ({ on: this.hass!.states[id].state === "on", rgb: this.hass!.states[id].attributes.rgb_color as number[] | undefined }));
          const blinds = ids.filter((id) => id.startsWith("cover.") && groupsCover(this.hass?.states[id]));
          // brennende zuerst: Es ist nur Platz für drei
          lamps.sort((a, b) => Number(b.on) - Number(a.on));
          const temp = this.hass?.states[ids.find((id) => id.startsWith("climate.")) ?? ""]?.attributes.current_temperature;
          return html`<button class=${i === this.index ? "here" : ""} aria-current=${i === this.index ? "true" : nothing} style="--v:${(brightnessOf(this.hass, ids) ?? 100) / 100}" @click=${() => ((this.index = i), (this.list = false))}>
            ${lamps.length ? lampArt(lamps.slice(0, 3)) : blinds.length ? shutterArt(openOf(this.hass, blinds), moving(this.hass, blinds), isDay(this.hass)) : nothing}<b>${r.options.title}</b><small>${roomState(this.hass, ids)}</small>${typeof temp === "number" ? html`<span class="deg num">${fmt(temp, 1)}°</span>` : nothing}</button>`;
        },
      )}
    </div>`;
  }

  private renderBody(w: WidgetConfig) {
    const o = w.options;
    if (w.type === "controls")
      return this.list ? this.renderRooms() : keyed(o.title, html`<af-controls .hass=${this.hass} .ctx=${this.ctx} .entities=${o.entities} .room=${o.title} .night=${this.night} .portrait=${this.getAttribute("orient") === "portrait"}></af-controls>`);
    if (w.type === "news") return this.renderNews(o.item as NewsItem);
    if (w.type === "newsvideo") return this.video;
    const portrait = this.getAttribute("orient") === "portrait";
    if (w.type === "calendar") return html`<af-calendar-big .hass=${this.hass} .ctx=${this.ctx} .options=${o} .control=${this.level === "control"} .portrait=${portrait}></af-calendar-big>`;
    if (w.type === "meals") return html`<af-meals-big .hass=${this.hass} .ctx=${this.ctx} .options=${o} .control=${this.level === "control"} .portrait=${portrait}></af-meals-big>`;
    if (w.type === "chores") return html`<af-chores-big .hass=${this.hass} .ctx=${this.ctx} .options=${o} .parents=${this.parents} .portrait=${portrait}></af-chores-big>`;
    if (w.type === "timetable") return html`<af-timetable .hass=${this.hass} .ctx=${this.ctx} .options=${{ ...o, label: undefined }}></af-timetable>`;
    if (w.type === "media") {
      void loadTiles(["media"]);
      const options = { entities: [this.player], variant: o.variant ?? "side", next: o.next, show_paused: true, label: false, animate: o.animate };
      return html`<af-media .hass=${this.hass} .ctx=${this.ctx} .options=${options}></af-media>`;
    }
    const entity = o.url ? undefined : o.camera_hd || o.entity;
    // image.*-Entitäten haben kein Livebild
    const mode = String(entity ?? "").startsWith("image.") ? "snapshot" : "live";
    const refresh = o.url || mode === "snapshot" ? Number(o.refresh ?? 0) : 0;
    // Je Kamera ein eigenes Element: sonst stünde beim Wischen kurz das alte Bild unter dem neuen Namen
    return keyed(o.url || entity, html`<af-camera-view contain .hass=${this.hass} .entity=${entity} .url=${o.url} .mode=${mode} .refresh=${refresh} .osd=${""}></af-camera-view>`);
  }

  render() {
    const w = this.items[this.index];
    if (!w) return nothing;
    const o = w.options;
    const kind = w.type;
    const title =
      kind === "news" ? "" // steht im Text
      : kind === "controls" ? (this.list ? t("Räume") : o.title)
      : SHEETS.has(kind) ? o.label || ({ calendar: t("Kalender"), timetable: t("Stundenplan"), meals: t("Essensplan"), chores: t("Sterne") } as Record<string, string>)[kind]
      : kind === "media" ? this.group.map((id) => nameOf(this.hass, id)).join(" + ")
      : kind === "newsvideo" ? [o.label || o.name, editionTime((o.video as NewsVideo).edition)].filter(Boolean).join(" · ")
      : o.title || (this.hass?.states[o.entity]?.attributes.friendly_name as string) || (o.url ? t("Webcam") : t("Kamera"));
    const rooms = kind === "controls" && this.items.length > 1 && !this.list;
    const many = this.items.length > 1 && kind !== "controls";
    const [before, after] = kind === "news" ? [t("Vorherige Meldung"), t("Nächste Meldung")] : [t("Vorherige Kamera"), t("Nächste Kamera")];
    const sheet = SHEETS.has(kind) ? "sheet" : "";
    return html`<div class="body ${kind} ${sheet} ${kind === "media" && this.level === "control" ? "room" : ""}">${this.renderBody(w)}</div>
      <div class="top ${kind} ${sheet}">
        ${rooms
          ? html`<nav class="tabs" aria-label=${t("Raum wechseln")}>${this.items.map((r, i) =>
              i === this.index ? html`<h2 class="display" aria-current="true">${title}</h2>` : html`<button @click=${() => (this.index = i)}>${r.options.title}</button>`,
            )}</nav><button class="pick" aria-label=${t("Räume")} @click=${() => (this.list = true)}>${iconSvg("grid")}</button>`
          : html`<h2 class="display">${title}</h2>`}
        ${this.dashboard ? html`<button class="dash" @click=${() => this.act({ action: "dashboard" }, "")}>${iconSvg("home")}<span>${t("Dashboard")}</span></button>` : nothing}
        <button data-close aria-label=${t("Schließen")}>${iconSvg("close")}</button></div>
      ${many
        ? html`<button class="side prev ${kind}" aria-label=${before} @click=${() => !this.swiped && this.go(-1)}>${iconSvg("back")}</button>
            <button class="side next ${kind}" aria-label=${after} @click=${() => !this.swiped && this.go(1)}>${iconSvg("forward")}</button>`
        : nothing}
      ${sheet ? nothing : html`<div class="bottom ${kind}">
        ${kind === "camera" ? this.renderActions(w) : kind === "media" ? this.renderMusic(w) : kind === "controls" ? nothing : this.renderVideoBar()}
        ${many && kind === "camera" ? html`<div class="dots" aria-hidden="true">${this.items.map((_, i) => html`<i class=${i === this.index ? "on" : ""}></i>`)}</div>` : nothing}
      </div>`}`;
  }

  static styles = [stillStyles, artStyles, css`
    :host {
      position: absolute;
      inset: 0;
      z-index: 25;
      display: block;
      overflow: hidden;
      background-color: var(--af-bg);
      background-image: var(--af-bg-art, none);
      background-size: var(--af-bg-size, auto);
      color: var(--af-ink);
      font-family: var(--af-sans);
      cursor: pointer;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      -webkit-tap-highlight-color: transparent;
      outline: none;
      animation: open 0.45s var(--af-ease, ease) backwards;
    }
    /* Räume: Der Hintergrund der Seite bleibt stehen, das Blatt legt nur einen Schleier darüber */
    :host(.over) {
      background: none;
    }
    :host(.over)::before {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(color-mix(in srgb, var(--af-bg) var(--veil-1, 0%), transparent), color-mix(in srgb, var(--af-bg) var(--veil-2, 0%), transparent) 60%);
    }
    :host(.onphoto) {
      --veil-1: 42%;
      --veil-2: 66%;
      --af-under: color-mix(in srgb, var(--af-bg) 64%, transparent);
    }
    :host(.leaving) {
      animation: shut 0.35s var(--af-ease, ease) both;
      pointer-events: none;
    }
    @keyframes open {
      from {
        opacity: 0;
        transform: scale(0.97);
      }
    }
    @keyframes shut {
      to {
        opacity: 0;
        transform: scale(0.98);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      :host,
      :host(.leaving),
      article {
        animation: none;
      }
    }
    .body {
      position: absolute;
      inset: 0;
    }
    /* tagesschau: ganzes Bild, nichts abgeschnitten */
    .body video {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    /* YouTube: nichts von uns liegt über dem Player */
    .body af-youtube {
      position: absolute;
      inset: 104px 36px 36px;
      border-radius: var(--af-card-radius, 24px);
    }
    /* Räume und Geräte: scrollt nur, wenn viele einzelne Geräte aufgeklappt sind */
    .body.controls {
      /* unten bleibt das Laufband frei: Es läuft hinter dem Blatt weiter */
      inset: 104px 0 var(--af-dock, 0px);
      padding: 0 36px 24px;
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      touch-action: pan-y;
      overscroll-behavior: contain;
      scrollbar-width: none;
      /* läuft unten weich aus, wenn noch mehr kommt */
      -webkit-mask-image: linear-gradient(#000 calc(100% - 26px), transparent);
      mask-image: linear-gradient(#000 calc(100% - 26px), transparent);
    }
    /* Zum Lesen und Tippen tritt das Bild des Stils dahinter zurück */
    .body.sheet {
      padding: 104px 36px calc(24px + var(--af-dock, 0px));
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      background: color-mix(in srgb, var(--af-bg) 82%, transparent);
    }
    .top.sheet {
      background: none;
    }
    /* Haus auf einen Blick: je Raum eine Karte, in der seine Lampen brennen */
    .rlist {
      --shade: color-mix(in srgb, var(--af-ink) 7%, var(--af-bg));
      --go: var(--af-accent-text, var(--af-accent));
      width: min(1320px, 100%);
      flex: 1;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(var(--n), minmax(0, 1fr));
      grid-template-rows: auto;
      grid-auto-rows: minmax(190px, 1fr);
      gap: 18px;
    }
    .house {
      grid-column: 1 / -1;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      padding: 4px 0 10px;
      font-size: calc(23px * var(--af-fs, 1));
    }
    .house span {
      display: inline-flex;
      align-items: center;
      gap: 14px;
      white-space: nowrap;
    }
    .house svg {
      width: 28px;
      height: 28px;
      flex: none;
      color: var(--af-accent-text, var(--af-accent));
    }
    .rlist .house button {
      min-height: 60px;
      padding: 0 28px;
    }
    .rlist > button {
      position: relative;
      overflow: hidden;
      flex-direction: column;
      align-items: flex-start;
      justify-content: flex-start;
      gap: 4px;
      padding: 22px 24px;
      text-align: left;
      overflow-wrap: anywhere;
      background: var(--af-card-art, none), linear-gradient(var(--af-card, var(--af-surface)), var(--af-card, var(--af-surface))), var(--af-under, transparent);
      border-top: var(--af-card-rule, var(--af-card-border, 1px solid var(--af-line)));
      border-radius: min(var(--af-card-radius, 24px), 34px);
      box-shadow: var(--af-card-shadow, none);
      clip-path: var(--af-card-clip, none);
    }
    :host([orient="portrait"]) .rlist {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .rlist .lamps {
      right: 20px;
      width: 48%;
    }
    .rlist .window {
      inset: 24px 24px 24px auto;
      width: 34%;
    }
    .rlist :is(b, small, .deg) {
      position: relative;
      z-index: 1;
    }
    .rlist b {
      font-size: calc(27px * var(--af-fs, 1));
      font-weight: 600;
    }
    .rlist .here b {
      color: var(--go);
    }
    .rlist small {
      font-size: calc(18px * var(--af-fs, 1));
      color: var(--af-ink-2);
    }
    .deg {
      margin-top: auto;
      font-family: var(--af-display, var(--af-sans));
      font-variation-settings: var(--af-display-axes, normal);
      font-weight: var(--af-clock-weight, 300);
      font-size: calc(46px * var(--af-fs, 1));
      line-height: 1;
      color: var(--af-lead, inherit);
    }
    /* Räume nebeneinander: der gewählte groß, die anderen leise daneben */
    .tabs {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: baseline;
      gap: 6px;
      overflow-x: auto;
      scrollbar-width: none;
      touch-action: pan-x;
      -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 40px), transparent);
      mask-image: linear-gradient(90deg, #000 calc(100% - 40px), transparent);
    }
    .tabs h2 {
      flex: none;
      margin: 0 14px 0 0;
      font-size: calc(42px * var(--af-fs, 1));
      line-height: 1.25;
    }
    .top.controls .tabs button {
      flex: none;
      padding: 0 14px;
      border: 0;
      background: none;
      box-shadow: none;
      color: var(--af-ink-2);
      font-size: calc(20px * var(--af-fs, 1));
    }
    .tabs h2 ~ button:first-of-type {
      margin-left: 0;
    }
    .top .dash {
      padding: 0 24px;
    }
    :host([orient="portrait"]) .top.controls .dash {
      padding: 0;
    }
    :host([orient="portrait"]) .top.controls .dash span {
      display: none;
    }
    :host([orient="portrait"]) .tabs h2 {
      font-size: calc(38px * var(--af-fs, 1));
    }
    .body.media {
      inset: 96px 48px 40px;
    }
    .body.media.room {
      bottom: 200px;
    }
    /* container: hochkant stellt die Kachel Cover und Text danach untereinander */
    af-media {
      display: block;
      height: 100%;
      container-type: size;
    }
    :is(.top, .bottom):is(.news, .media, .controls) {
      background: none;
    }
    /* Meldung: Bild und Text nebeneinander, hochkant untereinander */
    article {
      height: 100%;
      display: grid;
      grid-template-columns: 9fr 11fr;
      animation: turn 0.5s var(--af-ease, ease) backwards;
    }
    @keyframes turn {
      from {
        opacity: 0;
      }
    }
    article.plain {
      grid-template-columns: 1fr;
    }
    .img {
      background: var(--af-surface) 50% 22% / cover no-repeat;
    }
    .read {
      min-width: 0;
      min-height: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 104px 116px 44px 52px;
      box-sizing: border-box;
    }
    .plain .read {
      padding-left: 116px;
    }
    .meta {
      display: flex;
      gap: 0.4em;
      font-size: calc(18px * var(--af-fs, 1));
      color: var(--af-ink-2);
    }
    .meta b {
      color: var(--af-accent-text);
      font-weight: 600;
    }
    .meta .num {
      margin-left: auto;
    }
    h1 {
      flex: none;
      margin: 14px 0 0;
      font-family: var(--af-display, var(--af-sans));
      font-size: calc(42px * var(--af-fs, 1));
      font-weight: var(--af-display-weight, 400);
      line-height: 1.12;
      text-wrap: balance;
      overflow-wrap: break-word;
    }
    .text {
      margin-top: 22px;
      min-height: 3em;
      /* langer Text läuft unten weich aus; kurzer endet vor dem Verlauf */
      padding-bottom: 1.4em;
      -webkit-mask-image: linear-gradient(#000 calc(100% - 1.4em), transparent);
      mask-image: linear-gradient(#000 calc(100% - 1.4em), transparent);
      overflow-y: auto;
      touch-action: pan-y;
      overscroll-behavior: contain;
      scrollbar-width: none;
      font-size: calc(23px * var(--af-fs, 1));
      line-height: 1.5;
      color: var(--af-ink-2);
    }
    .qr {
      flex: none;
      display: flex;
      align-items: center;
      gap: 22px;
      margin-top: 8px;
      font-size: calc(18px * var(--af-fs, 1));
      line-height: 1.4;
      color: var(--af-ink-2);
    }
    .code {
      flex: none;
      width: 148px;
      padding: 12px;
      box-sizing: border-box;
      border-radius: 14px;
      background: #fff;
    }
    .code svg {
      display: block;
      width: 100%;
    }
    :host([orient="portrait"]) article:not(.plain) {
      grid-template: 38% 1fr / 1fr;
    }
    :host([orient="portrait"]) .read {
      padding: 40px 52px 48px;
      justify-content: flex-start;
    }
    :host([orient="portrait"]) .plain .read {
      padding-top: 130px;
    }
    /* hochkant liegen die Pfeile auf dem Bild statt im Text */
    :host([orient="portrait"]) .side.news {
      top: calc(19% - 32px);
    }
    .main {
      min-width: 92px;
      background: color-mix(in srgb, var(--af-accent) 32%, var(--af-bg));
    }
    .vol {
      display: inline-flex;
      align-items: center;
      gap: 14px;
      margin-left: 26px;
    }
    .vol .num {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      min-width: 5em;
      font-size: calc(22px * var(--af-fs, 1));
    }
    .vol .num svg {
      width: 26px;
      height: 26px;
    }
    .line {
      align-self: stretch;
      height: 4px;
      border-radius: 2px;
      overflow: hidden;
      background: color-mix(in srgb, var(--af-ink) 25%, transparent);
    }
    .line i {
      display: block;
      height: 100%;
      background: var(--af-accent);
      transform-origin: left;
    }
    .top,
    .bottom {
      position: absolute;
      left: 0;
      right: 0;
      display: flex;
      gap: 18px;
      padding: 28px 36px;
      pointer-events: none;
    }
    .top {
      top: 0;
      align-items: center;
      padding-bottom: 60px;
      background: linear-gradient(color-mix(in srgb, var(--af-bg) 75%, transparent), transparent);
    }
    .bottom {
      bottom: 0;
      flex-direction: column;
      align-items: center;
      padding-top: 70px;
      background: linear-gradient(transparent, color-mix(in srgb, var(--af-bg) 80%, transparent));
    }
    h2 {
      flex: 1;
      min-width: 0;
      margin: 0;
      font-family: var(--af-display, var(--af-sans));
      font-size: calc(34px * var(--af-fs, 1));
      font-weight: var(--af-display-weight, 400);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    button {
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      min-width: 64px;
      min-height: 64px;
      padding: 0;
      border-radius: min(var(--af-btn-radius, 32px), 32px);
      border: 1px solid color-mix(in srgb, var(--af-accent) 55%, transparent);
      background: color-mix(in srgb, var(--af-bg) 72%, transparent);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: var(--af-ink);
      font: inherit;
      font-size: calc(21px * var(--af-fs, 1));
      cursor: pointer;
      transition: transform 0.2s var(--af-ease, ease);
    }
    /* Räume: Tasten und Karten in der Form des Stils (wie af-controls) */
    :where(.top.controls, .rlist) button {
      border: var(--af-card-border, 1px solid var(--af-line));
      background: color-mix(in srgb, var(--af-ink) 7%, var(--af-bg));
      box-shadow: 4px 4px 9px var(--af-well-dark, transparent), -4px -4px 9px var(--af-well-light, transparent);
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }
    button:active {
      transform: scale(0.96);
    }
    button:focus-visible {
      outline: 3px solid var(--af-accent);
      outline-offset: 3px;
    }
    button :is(svg, ha-icon) {
      width: 26px;
      height: 26px;
      --mdc-icon-size: 26px;
      flex: none;
    }
    .side {
      position: absolute;
      top: calc(50% - 32px);
    }
    .prev {
      left: 28px;
    }
    .next {
      right: 28px;
    }
    .acts {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 14px;
    }
    .acts button {
      padding: 0 28px;
    }
    .acts button.on {
      border-color: var(--af-accent);
      background: color-mix(in srgb, var(--af-accent) 32%, var(--af-bg));
    }
    .dots {
      display: flex;
      gap: 10px;
    }
    .dots i {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: var(--af-ink);
      opacity: 0.35;
    }
    .dots i.on {
      background: var(--af-accent);
      opacity: 1;
    }
  `];
}

if (!customElements.get("af-detail")) customElements.define("af-detail", AfDetail);
