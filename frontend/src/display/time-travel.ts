// Zeitreise: am Zeitstrahl zurückziehen – wer war da, was stand offen, wie warm war es. Uhr und Kacheln laufen mit, soweit der Verlauf reicht
import { css, html, nothing, svg, type ReactiveController } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import type { AfDisplay } from "./display";
import type { DisplayContext } from "../data";
import { locale, t } from "../i18n";
import { iconSvg } from "../icons";
import type { Hass, HassEntity, WidgetConfig } from "../types";
import { areaOf, dayDiff, fmt, fmtTime, nameOf } from "../util";

const STEP = 5 * 60e3;
/** So lange ohne Berührung, dann ist wieder jetzt */
const IDLE = 60e3;

/** Kacheln, die allein aus Zuständen oder der Uhrzeit entstehen – nur sie reisen mit, alle anderen stehen blass im Jetzt */
export const TRAVELS = new Set(["clock", "date", "dayclock", "analog", "wordclock", "value", "gauge", "rooms", "status", "persons", "covers", "power", "energyflow", "list", "hometiles"]);
/** Bei diesen steckt der Messwert in einem Attribut: dafür kommt der Verlauf mit Attributen */
const RICH = /^(climate|weather|humidifier|water_heater)\./;
/** Was sich über die Zeit nicht ändert, darf vom heutigen Zustand stammen – alles andere (Helligkeit, Ort …) wäre erfunden */
const FIXED = ["friendly_name", "unit_of_measurement", "device_class", "state_class", "icon", "entity_picture", "supported_features", "options", "min", "max", "step", "entity_id"];
const OPENINGS = new Set(["window", "door", "garage_door", "opening"]);

export interface HistoryRow {
  s: string;
  a?: Record<string, unknown>;
  /** zuletzt aktualisiert/geändert in Sekunden; lc fehlt, wenn beides gleich ist */
  lu?: number;
  lc?: number;
}

/** Ein Augenblick für die Seite: Zustände von damals, dazu der passende Rahmen je Kachel */
export interface Moment {
  at: number;
  hass: Hass;
  ctx: Map<DisplayContext | undefined, DisplayContext | undefined>;
}

/** Rahmen der Kachel im Damals: ihre Uhr steht auf dem Augenblick, nichts zählt hoch oder pulsiert */
export const tripCtx = (m: Moment, ctx: DisplayContext | undefined): DisplayContext | undefined => {
  if (!m.ctx.has(ctx)) m.ctx.set(ctx, ctx && { ...ctx, at: m.at, still: true });
  return m.ctx.get(ctx);
};

/** Verlauf als Zustände: was galt um t? Gleicher Zustand = gleiches Objekt, damit nur neu zeichnet, was sich ändert */
export class Past {
  private seen = new Map<string, Map<number, HassEntity>>();
  constructor(private readonly live: Hass, private readonly rows: Record<string, HistoryRow[]>) {}

  /** Stellen, an denen sich etwas änderte (ms) */
  times(id: string): number[] {
    return (this.rows[id] ?? []).map((r) => (r.lu ?? r.lc ?? 0) * 1000);
  }

  state(id: string, at: number): HassEntity | undefined {
    const now = this.live.states[id];
    const rows = this.rows[id];
    if (!now || !rows) return undefined;
    let lo = 0;
    let hi = rows.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if ((rows[mid].lu ?? rows[mid].lc ?? 0) * 1000 <= at) lo = mid + 1;
      else hi = mid;
    }
    const cache = this.seen.get(id) ?? new Map<number, HassEntity>();
    this.seen.set(id, cache);
    const known = cache.get(lo);
    if (known) return known;
    const r = rows[lo - 1];
    const iso = (sec?: number) => new Date((sec ?? 0) * 1000).toISOString();
    const own = r?.a && Object.keys(r.a).length ? r.a : {};
    const fixed = Object.fromEntries(FIXED.filter((k) => k in now.attributes).map((k) => [k, now.attributes[k]]));
    const out: HassEntity = { ...now, state: r?.s ?? "unknown", attributes: { ...fixed, ...own }, last_changed: iso(r?.lc ?? r?.lu), last_updated: iso(r?.lu) };
    cache.set(lo, out);
    return out;
  }

  /** Home Assistant, wie es damals war – schalten lässt sich darin nichts */
  hass(at: number, live: Hass): Hass {
    const states = { ...live.states };
    for (const id of Object.keys(this.rows)) {
      const s = this.state(id, at);
      if (s) states[id] = s;
    }
    return { ...live, states, callService: async () => undefined };
  }

  /** Zeiträume, in denen mindestens eine der Entitäten den Zustand hatte */
  spans(ids: string[], state: string, from: number, to: number): [number, number][] {
    const stops = [...new Set([from, ...ids.flatMap((id) => this.times(id)).filter((x) => x > from && x < to)])].sort((a, b) => a - b);
    const out: [number, number][] = [];
    stops.forEach((x, i) => {
      if (!ids.some((id) => this.state(id, x)?.state === state)) return;
      const end = stops[i + 1] ?? to;
      const last = out.at(-1);
      if (last && last[1] === x) last[1] = end;
      else out.push([x, end]);
    });
    return out;
  }
}

/** Verlauf ab `from`; rich = mit Attributen */
export const askHistory = (hass: Hass, from: number, ids: string[], rich: boolean): Promise<Record<string, HistoryRow[]>> =>
  ids.length
    ? hass.callWS<Record<string, HistoryRow[]>>({
        type: "history/history_during_period",
        start_time: new Date(from).toISOString(),
        entity_ids: ids,
        minimal_response: !rich,
        no_attributes: !rich,
        significant_changes_only: false,
      })
    : Promise.resolve({});

/** Entitäten, die in den Optionen der mitreisenden Kacheln stehen */
export const entitiesOf = (widgets: WidgetConfig[], hass: Hass): string[] => {
  const mine = widgets.filter((w) => TRAVELS.has(w.type));
  const ids = [...JSON.stringify(mine.map((w) => w.options ?? {})).matchAll(/[a-z_]+\.[a-z0-9_]+/g)].map((m) => m[0]);
  // auch Gruppen, damit nichts von heute im Damals steht
  if (mine.some((w) => w.type === "status" && w.options?.windows === "auto")) ids.push(...Object.keys(hass.states).filter((id) => id.startsWith("binary_sensor.") && OPENINGS.has(hass.states[id].attributes.device_class)));
  if (mine.some((w) => w.type === "status" && w.options?.lights === "auto")) ids.push(...Object.keys(hass.states).filter((id) => id.startsWith("light.")));
  return [...new Set(ids)].filter((id) => hass.states[id]);
};

export class TimeTravel implements ReactiveController {
  on = false;
  /** Gerade zurück: die Seite wächst noch auf ihre volle Größe */
  private backAt = 0;
  /** Gewählter Augenblick; fehlt = jetzt */
  private at?: number;
  private from = 0;
  private to = 0;
  private past?: Past;
  private failed = false;
  private page?: string;
  private timer?: number;
  private memo?: Moment;
  private people: string[] = [];
  private openings: string[] = [];
  private weather?: string;
  private strip: { curve?: string; home: [number, number][]; open: [number, number][]; low?: number; high?: number } = { home: [], open: [] };
  /** Losgelassen: der Klick danach gehört noch zum Ziehen */
  releasedAt = 0;

  constructor(private readonly d: AfDisplay) {
    d.addController(this);
  }

  hostDisconnected(): void {
    clearTimeout(this.timer);
    this.on = false;
  }

  /** Es klingelt, die Seite wechselt, die Nacht beginnt: dann zählt wieder das Jetzt */
  hostUpdate(): void {
    const d = this.d;
    if (this.on && (d.alarm || d.notice || d.pip || d.takeover || !this.allowed || d.currentPageId !== this.page)) this.close();
  }

  private get hours(): number {
    return this.d.display?.travel_hours ?? 24;
  }

  /** Nicht für Gäste und Kinder: Der Verlauf verrät, wer wann zu Hause war */
  get allowed(): boolean {
    const d = this.d;
    return this.hours > 0 && !d.locked && !d.viewOnly && !d.guest && !d.kids && !d.night;
  }

  open(): void {
    const hass = this.d.hass;
    if (!hass || !this.allowed) return;
    this.on = true;
    this.page = this.d.currentPageId;
    this.to = Date.now();
    this.from = this.to - this.hours * 3600e3;
    this.at = this.past = this.memo = undefined;
    this.failed = false;
    this.stay();
    this.d.requestUpdate();
    void this.load(hass);
  }

  close(): void {
    clearTimeout(this.timer);
    // Beim Seitenwechsel gehört die Bewegung dem Übergang
    if (this.on && this.d.currentPageId === this.page) {
      this.backAt = Date.now();
      this.timer = window.setTimeout(() => this.d.requestUpdate(), 750);
    }
    this.on = false;
    this.at = this.past = this.memo = undefined;
    this.d.requestUpdate();
  }

  /** Klasse der Bühne */
  get stage(): string {
    return this.on ? "travel" : Date.now() - this.backAt < 740 ? "untravel" : "";
  }

  private stay(): void {
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.close(), IDLE);
    this.d.hold(IDLE + 2000);
  }

  private async load(hass: Hass): Promise<void> {
    const { from, to } = this;
    const all = Object.values(hass.states);
    this.people = all.filter((s) => s.entity_id.startsWith("person.")).map((s) => s.entity_id);
    this.openings = all.filter((s) => s.entity_id.startsWith("binary_sensor.") && OPENINGS.has(s.attributes.device_class) && !Array.isArray(s.attributes.entity_id)).map((s) => s.entity_id);
    const page = this.d.pageById(this.page);
    const used = JSON.stringify(this.d.config?.pages ?? []).match(/weather\.[a-z0-9_]+/g)?.find((id) => hass.states[id]);
    this.weather = used ?? all.find((s) => s.entity_id.startsWith("weather."))?.entity_id;
    const ids = [...new Set([...this.people, ...this.openings, ...(this.weather ? [this.weather] : []), ...entitiesOf(page?.widgets ?? [], hass)])];
    try {
      const got = await Promise.all([askHistory(hass, from, ids.filter((id) => !RICH.test(id)), false), askHistory(hass, from, ids.filter((id) => RICH.test(id)), true)]);
      if (!this.on || this.from !== from) return;
      // Ohne Aufzeichnung steht dort „unbekannt“ statt des heutigen Werts
      const rows = Object.assign(Object.fromEntries(ids.map((id) => [id, [] as HistoryRow[]])), ...got) as Record<string, HistoryRow[]>;
      this.past = new Past(hass, rows);
      this.strip = { ...this.curve(from, to), home: this.past.spans(this.people, "home", from, to), open: this.past.spans(this.openings, "on", from, to) };
    } catch {
      if (this.from === from) this.failed = true;
    }
    this.d.requestUpdate();
  }

  private temp(at: number): number | undefined {
    const n = this.weather ? Number(this.past?.state(this.weather, at)?.attributes.temperature ?? NaN) : NaN;
    return Number.isFinite(n) ? n : undefined;
  }

  /** Temperatur draußen als Linie über dem Zeitstrahl (0–1000 breit, 0–100 hoch) */
  private curve(from: number, to: number): { curve?: string; low?: number; high?: number } {
    const N = 120;
    const pts = Array.from({ length: N + 1 }, (_, i) => [i, this.temp(from + ((to - from) * i) / N)] as const).filter((p): p is readonly [number, number] => p[1] != null);
    if (pts.length < 3) return {};
    const low = Math.min(...pts.map((p) => p[1]));
    const high = Math.max(...pts.map((p) => p[1]));
    const y = (v: number) => 88 - ((v - low) / Math.max(4, high - low)) * 72;
    // geglättet: Wetterdienste melden nur ganze Stufen
    const soft = pts.map(([i], k) => [i, pts.slice(Math.max(0, k - 3), k + 4).reduce((sum, p, _, a) => sum + p[1] / a.length, 0)] as const);
    return { curve: soft.map(([i, v], k) => `${k ? "L" : "M"}${((i / N) * 1000).toFixed(1)} ${y(v).toFixed(1)}`).join(""), low, high };
  }

  /** Das Damals für die Seite – fehlt im Jetzt */
  get moment(): Moment | undefined {
    if (!this.on || this.at == null || !this.past || !this.d.hass) return undefined;
    return (this.memo ??= { at: this.at, hass: this.past.hass(this.at, this.d.hass), ctx: new Map() });
  }

  private go(at: number): void {
    const next = at >= this.to - STEP / 2 ? undefined : Math.max(this.from, Math.round(at / STEP) * STEP);
    this.stay();
    if (next === this.at || !this.past) return;
    this.at = next;
    this.memo = undefined;
    this.d.requestUpdate();
  }

  private drag = (e: PointerEvent): void => {
    const el = e.currentTarget as HTMLElement;
    if (e.type === "pointerdown") el.setPointerCapture?.(e.pointerId);
    else if (!el.hasPointerCapture?.(e.pointerId)) return;
    const r = el.getBoundingClientRect();
    this.go(this.from + Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * (this.to - this.from));
  };

  /** Wer da war, was offen stand, wie warm es draußen war */
  private facts(): { icon: string; text: string; lit?: boolean }[] {
    const hass = this.moment?.hass ?? this.d.hass;
    if (!hass) return [];
    const few = (names: string[]) => (names.length > 3 ? `${names.slice(0, 2).join(", ")} +${names.length - 2}` : names.join(", "));
    // ohne Aufzeichnung wird nichts behauptet: „Niemand da“ und „Alles zu“ nur, wenn der Verlauf es weiß
    const known = (ids: string[]) => ids.filter((id) => !["unknown", "unavailable", undefined].includes(hass.states[id]?.state));
    const home = this.people.filter((id) => hass.states[id]?.state === "home").map((id) => nameOf(hass, id));
    const open = [...new Set(this.openings.filter((id) => hass.states[id]?.state === "on").map((id) => areaOf(hass, id) ?? nameOf(hass, id)))];
    const temp = Number((this.weather && hass.states[this.weather]?.attributes.temperature) ?? NaN);
    return [
      ...(known(this.people).length ? [{ icon: "person", text: home.length ? t("{names} da", { names: few(home) }) : t("Niemand da"), lit: home.length > 0 }] : []),
      ...(known(this.openings).length ? [{ icon: "window", text: open.length ? t("{names} offen", { names: few(open) }) : t("Alles zu"), lit: open.length > 0 }] : []),
      ...(Number.isFinite(temp) ? [{ icon: "thermo", text: t("{n}° draußen", { n: fmt(temp, 0) }) }] : []),
    ];
  }

  /** Beschriftung unter dem Strahl: volle Stunden, um Mitternacht der Wochentag */
  private ticks(): { x: number; text: string; day: boolean }[] {
    const every = this.hours > 48 ? 12 : this.hours > 24 ? 6 : this.d.orient === "portrait" ? 6 : 3;
    const d = new Date(this.from);
    d.setMinutes(0, 0, 0);
    const out = [];
    for (d.setHours(d.getHours() + 1); d.getTime() < this.to; d.setHours(d.getHours() + 1)) {
      const x = (d.getTime() - this.from) / (this.to - this.from);
      if (d.getHours() % every || x < 0.02 || x > 0.94) continue;
      const day = d.getHours() === 0;
      out.push({ x, day, text: day ? d.toLocaleDateString(locale(), { weekday: "short" }) : String(d.getHours()) });
    }
    return out;
  }

  render() {
    if (!this.on) return nothing;
    const { from, to } = this;
    const at = this.at ?? to;
    const x = (at - from) / (to - from);
    const when = new Date(at);
    const day = [t("Heute"), t("Gestern")][-dayDiff(when)] ?? when.toLocaleDateString(locale(), { weekday: "long" });
    const w = (v: number) => (((v - from) / (to - from)) * 1000).toFixed(1);
    const band = (list: [number, number][], y: number, cls: string) => list.map(([a, b]) => svg`<rect class=${cls} x=${w(a)} y=${y} width=${Math.max(2, Number(w(b)) - Number(w(a)))} height="5" />`);
    const stop = (e: Event) => e.stopPropagation();
    const note = this.failed ? t("Der Verlauf lässt sich gerade nicht laden.") : !this.past ? t("Verlauf wird geladen …") : this.at == null ? t("Zieh nach links – die Zeit läuft zurück") : t("Blasse Kacheln bleiben im Jetzt");
    return html`<div class="qtime ${this.past ? "ready" : ""}" role="dialog" aria-label=${t("Zeitreise")} @pointerdown=${stop} @click=${stop}>
      <div class="ttop">
        <div class="twhen"><b class="display num">${this.at == null ? t("Jetzt") : fmtTime(when)}</b><span>${this.at == null ? fmtTime(when) : day}</span></div>
        <div class="tfacts" aria-live="polite">${this.facts().map((f) => html`<span class=${f.lit ? "lit" : ""}>${iconSvg(f.icon)}${f.text}</span>`)}</div>
        <button class="tnow" @click=${() => this.close()}>${iconSvg("close")}<span>${this.at == null ? t("Schließen") : t("Zurück ins Jetzt")}</span></button>
      </div>
      <div
        class="ttrack"
        style=${styleMap({ "--x": String(x) })}
        @pointerdown=${this.drag}
        @pointermove=${this.drag}
        @pointerup=${() => (this.releasedAt = Date.now())}
      >
        <svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">
          ${this.ticks().map((k) => svg`<line class=${k.day ? "mid" : ""} x1=${k.x * 1000} x2=${k.x * 1000} y1="0" y2="98" />`)}
          ${this.strip.curve && this.past ? svg`<path class="fill" d="${this.strip.curve}V98H0Z" /><path class="curve" d=${this.strip.curve} />` : nothing}
          ${this.past ? [band(this.strip.home, 104, "home"), band(this.strip.open, 113, "open")] : nothing}
        </svg>
        <i class="ahead"></i><i class="hand"></i>
        <input
          type="range"
          min="0"
          max=${Math.round((to - from) / STEP)}
          aria-label=${t("Zeitpunkt")}
          aria-valuetext=${this.at == null ? t("Jetzt") : `${day}, ${fmtTime(when)}`}
          .value=${String(Math.round((at - from) / STEP))}
          @input=${(e: Event) => this.go(from + Number((e.target as HTMLInputElement).value) * STEP)}
        />
      </div>
      <div class="taxis num">${this.ticks().map((k) => html`<span class=${k.day ? "mid" : ""} style="left:${k.x * 100}%">${k.text}</span>`)}<span class="end">${t("Jetzt")}</span></div>
      <div class="tnote">
        <span role="status">${note}</span>
        ${this.past && this.people.length ? html`<span class="key home">${t("jemand da")}</span>` : nothing}
        ${this.past && this.openings.length ? html`<span class="key open">${t("etwas offen")}</span>` : nothing}
        ${this.past && this.strip.curve ? html`<span class="key curve">${t("draußen {low}° bis {high}°", { low: fmt(this.strip.low!, 0), high: fmt(this.strip.high!, 0) })}</span>` : nothing}
      </div>
    </div>`;
  }
}

export const travelStyles = css`
  /* Die Seite tritt zurück wie ein Bild im Regal, dahinter zwei ältere */
  .stage:is(.travel, .untravel) af-page.layer {
    transform-origin: 50% 50%;
    transition: scale 0.7s var(--af-ease), translate 0.7s var(--af-ease), border-radius 0.7s;
  }
  .stage.travel af-page.layer {
    scale: 0.62;
    translate: 0 -14.8%;
    border-radius: 34px;
    overflow: hidden;
    box-shadow:
      0 0 0 1.5px var(--af-line),
      0 -26px 0 -24px var(--af-line),
      0 -50px 0 -48px var(--af-line);
  }
  :host([orient="portrait"]) .stage.travel af-page.layer {
    scale: 0.74;
    translate: 0 -9.5%;
  }
  /* Laufbänder und Musik gehören zum Jetzt und lägen sonst halb unter der Zeitleiste */
  .stage:is(.travel, .untravel) :is(.newsband, .hticker, .pin, .mmini) {
    transition: opacity 0.4s var(--af-ease);
  }
  .stage.travel :is(.newsband, .hticker, .pin, .mmini) {
    opacity: 0 !important; /* auch gegen den Auftritt der Pille */
    pointer-events: none;
  }
  .qtime {
    position: absolute;
    left: 28px;
    right: 28px;
    bottom: 24px;
    z-index: 58;
    box-sizing: border-box;
    padding: 16px 26px 14px;
    border-radius: min(var(--af-card-radius, 28px), 30px);
    background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
    border: 1px solid var(--af-line);
    box-shadow: var(--af-shadow);
    backdrop-filter: blur(28px) saturate(1.2);
    -webkit-backdrop-filter: blur(28px) saturate(1.2);
    animation: pip-in 0.5s var(--af-ease) backwards;
    user-select: none;
    -webkit-user-select: none;
  }
  .ttop {
    display: flex;
    align-items: center;
    gap: 14px 30px;
  }
  .twhen {
    display: flex;
    align-items: baseline;
    gap: 14px;
    min-width: 250px;
  }
  .twhen b {
    font-size: 46px;
    line-height: 1.05;
    font-weight: var(--af-clock-weight);
  }
  .twhen span {
    font-size: calc(19px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .tfacts {
    flex: 1;
    display: flex;
    flex-wrap: wrap;
    gap: 6px 26px;
    font-size: calc(18px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .tfacts span {
    display: flex;
    align-items: center;
    gap: 9px;
  }
  .tfacts .ic {
    font-size: 24px;
  }
  .tfacts .lit {
    color: var(--af-ink);
  }
  .tfacts .lit .ic {
    color: var(--af-accent-text);
  }
  .tnow {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 48px;
    padding: 0 20px;
    border: 1px solid var(--af-line);
    border-radius: 99px;
    background: var(--af-surface, transparent);
    color: var(--af-ink);
    font: inherit;
    font-size: calc(16px * var(--af-fs, 1));
    white-space: nowrap;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .tnow .ic {
    font-size: 20px;
  }
  .ttrack {
    position: relative;
    height: 92px;
    margin-top: 12px;
    cursor: ew-resize;
    touch-action: none;
    opacity: 0.4;
    transition: opacity 0.5s;
  }
  /* auch knapp daneben greifen */
  .ttrack::before {
    content: "";
    position: absolute;
    inset: -14px -26px -34px;
  }
  .ready .ttrack {
    opacity: 1;
  }
  .ttrack svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .ttrack line {
    stroke: var(--af-line);
    vector-effect: non-scaling-stroke;
  }
  .ttrack .mid {
    stroke: var(--af-ink-3);
  }
  .ttrack .curve {
    fill: none;
    stroke: var(--af-accent);
    stroke-width: 2.5;
    stroke-linejoin: round;
    vector-effect: non-scaling-stroke;
  }
  .ttrack .fill {
    fill: var(--af-accent);
    opacity: 0.12;
  }
  .ttrack rect.home {
    fill: var(--af-good, var(--af-accent));
  }
  .ttrack rect.open {
    fill: var(--af-ink-2);
  }
  /* Rechts vom Griff liegt, was damals noch kam: blasser */
  .ttrack .ahead {
    position: absolute;
    inset: 0 0 0 calc(var(--x) * 100%);
    background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
    opacity: 0.62;
  }
  .ttrack .hand {
    position: absolute;
    left: calc(var(--x) * 100%);
    top: -6px;
    bottom: -4px;
    width: 3px;
    margin-left: -1.5px;
    border-radius: 2px;
    background: var(--af-ink);
  }
  .ttrack .hand::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 34%;
    width: 26px;
    height: 26px;
    translate: -50% -50%;
    border-radius: 50%;
    box-sizing: border-box;
    border: 3px solid var(--af-ink);
    background: var(--af-accent);
  }
  /* Nur für Tastatur und Vorlesen – der Finger zieht am ganzen Strahl */
  .ttrack input {
    position: absolute;
    inset: 0;
    width: 100%;
    margin: 0;
    opacity: 0;
    pointer-events: none;
  }
  .ttrack:has(input:focus-visible) {
    outline: 3px solid var(--af-accent);
    outline-offset: 6px;
    border-radius: 6px;
  }
  .taxis {
    position: relative;
    height: 26px;
    margin-top: 6px;
    font-size: calc(15px * var(--af-fs, 1));
    color: var(--af-ink-3);
  }
  .taxis span {
    position: absolute;
    translate: -50% 0;
  }
  .taxis .mid {
    color: var(--af-ink);
  }
  .taxis .end {
    right: 0;
    translate: none;
  }
  .tnote {
    display: flex;
    flex-wrap: wrap;
    gap: 2px 24px;
    font-size: calc(15px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .tnote > :first-child {
    margin-right: auto;
  }
  .key::before {
    content: "";
    display: inline-block;
    width: 18px;
    height: 5px;
    margin-right: 8px;
    vertical-align: middle;
    background: var(--af-ink-2);
  }
  .key.home::before {
    background: var(--af-good, var(--af-accent));
  }
  .key.curve::before {
    height: 2.5px;
    background: var(--af-accent);
  }
  :host([orient="portrait"]) .ttop {
    flex-wrap: wrap;
    justify-content: space-between;
  }
  :host([orient="portrait"]) .tnote {
    column-gap: 16px;
  }
  :host([orient="portrait"]) .tfacts {
    order: 1;
    flex-basis: 100%;
  }
  @media (prefers-reduced-motion: reduce) {
    .qtime {
      animation: none;
    }
    .stage:is(.travel, .untravel) af-page.layer {
      transition: none;
    }
  }
`;
