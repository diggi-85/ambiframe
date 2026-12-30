// Laufbänder am unteren Rand des Displays: Laufband für Zuhause und Nachrichten-Band in einem Behälter (Dock).
// Ein Controller des Displays – das DOM bleibt im Shadow-Root des Displays, die Form kommt über :host([ticker=…]).
import { css, html, nothing, type ReactiveController, type ReactiveControllerHost, type TemplateResult } from "lit";
import type { DisplayContext } from "../data";
import { keyed } from "lit/directives/keyed.js";
import { TickerLane, tickerAllowed, tickerLineTpl } from "../ticker-lane";
import type { AmbiframeConfig, Hass } from "../types";
import { loadTiles } from "../widgets/registry";
import { checkCondition, nextTickerLine, tickerKey, tickerLines, type TickerDetail, type TickerLine, type TickerMemory } from "../util";

/** Was das Dock vom Display wissen muss – bei jedem Zeichnen frisch gelesen */
export interface DockEnv {
  hass?: Hass;
  config?: AmbiframeConfig;
  ctx?: DisplayContext;
  displayId?: string;
  /** Laufband für Zuhause auf diesem Display an (display.home_ticker) */
  homeOn: boolean;
  night: boolean;
  /** Laufbänder, die die gerade sichtbare Seite zulässt (page.tickers) */
  tickers: { news: boolean; home: boolean };
  /** Was ein Laufband auf diesem Gerät kann */
  motion: "scroll" | "fade" | "none";
  /** Antippen zeigt Einzelheiten */
  detailOn: boolean;
  openDetail: (e: Event, detail?: TickerDetail) => void;
  /** Schlagzeile angetippt: Leseansicht */
  openNews: (e: Event, options: Record<string, unknown>) => void;
}

export class TickerDock implements ReactiveController {
  /** Aktuelle Zeilen (aus dem letzten Zeichnen) und die laufende Spur – neue Meldungen kommen hinter die laufende */
  private now: TickerLine[] = [];
  private seen = new Set<string>();
  /** Zuletzt gezeigte Zeilen – Ereignisse bleiben nach ihrem Ende noch `hold` Minuten stehen */
  private memory: TickerMemory = new Map();
  /** Passt das Laufband für Zuhause nicht ins Band? (undefined = noch nicht gemessen) */
  private runs?: boolean;
  private bandKey = "";
  private bandOptions: Record<string, unknown> = {};
  private lane = new TickerLane({
    find: () => {
      const band = this.host.shadowRoot?.querySelector<HTMLElement>(".hticker.run");
      const lane = band?.querySelector<HTMLElement>(".lane");
      return band && lane ? { band, lane } : undefined;
    },
    next: () => (this.now.length ? this.item(nextTickerLine(this.now, this.seen)) : undefined),
    speed: () => Number(this.env().config?.design.home_ticker_speed) || 45,
    hold: () => (this.fades ? Number(this.env().config?.design.home_ticker_interval) || 8 : 0),
    reset: () => this.seen.clear(),
  });

  /** Warnungen, die links fest stehen (home_ticker[].pin); mehrere wechseln sich dort ab */
  private pins: TickerLine[] = [];
  private pinSeen = new Set<string>();
  private pinLane = new TickerLane({
    find: () => {
      const band = this.host.shadowRoot?.querySelector<HTMLElement>(".pin");
      const lane = band?.querySelector<HTMLElement>(".lane");
      return band && lane ? { band, lane } : undefined;
    },
    next: () => (this.pins.length ? this.item(nextTickerLine(this.pins, this.pinSeen)) : undefined),
    speed: () => 45,
    hold: () => 8,
    reset: () => this.pinSeen.clear(),
  });
  /** Um so viel sind die Bänder höher als in normaler Größe (px) */
  lift = 0;

  constructor(
    private readonly host: ReactiveControllerHost & HTMLElement,
    private readonly env: () => DockEnv,
  ) {
    host.addController(this);
  }

  hostDisconnected(): void {
    this.lane.stop();
    this.pinLane.stop();
  }

  /** Nach dem Zeichnen: Form und Größe am Host, Höhe der Bänder (Bildunterschriften rücken darüber), laufen oder stehen */
  afterUpdate(look: string, size: number): void {
    if (this.host.getAttribute("ticker") !== look) this.host.setAttribute("ticker", look);
    const bands = this.host.shadowRoot?.querySelectorAll(".newsband, .hticker").length ?? 0;
    this.lift = Math.round(bands * 38 * (size - 1));
    this.host.style.setProperty("--af-tick", `${size}`);
    this.host.style.setProperty("--af-dock", `${bands * 38 + this.lift + (bands && look === "float" ? 14 : 0)}px`);
    if (this.pins.length) this.pinLane.start();
    this.measure();
  }

  private item(l: TickerLine): TemplateResult {
    const e = this.env();
    return html`${tickerLineTpl(l, !!l.detail && e.detailOn, (ev) => e.openDetail(ev, l.detail))}<i>•</i>`;
  }

  /** Beide Laufbänder in einem Behälter: eine Fläche, ein Rand, eine Form – passend zum Stil (ticker="bar|float|line") */
  render(): TemplateResult | typeof nothing {
    const lines = this.homeLines();
    const mixed = this.newsOn && !!this.env().config?.design.news_band?.mix;
    // Warnungen stehen fest, wenn daneben etwas wechselt – sonst sind sie ganz normale Zeilen
    const rest = lines.filter((l) => !l.pin);
    this.pins = this.env().motion !== "none" && (mixed || rest.length) ? lines.filter((l) => l.pin) : [];
    const free = this.pins.length ? rest : lines;
    // gemischt laufen die Zeilen im Nachrichten-Band
    const home = mixed ? nothing : this.renderHome(free);
    const news = this.renderNews(mixed ? free : []);
    if (home === nothing && news === nothing) return nothing;
    const row = (band: unknown, pin: boolean) => (band === nothing ? nothing : html`<div class="row">${pin ? this.renderPins() : nothing}${band}</div>`);
    return html`<div class="dock">${row(home, true)}${row(news, mixed)}</div>`;
  }

  /** Feste Warnungen: so breit wie die längste (unsichtbar mitgesetzt), höchstens das halbe Band; andere Warnungen = neue Spur, ohne Wartezeit */
  private renderPins() {
    if (!this.pins.length) return nothing;
    return keyed(this.pins.map(tickerKey).join("|"), html`<div class="pin"><div class="ghost" aria-hidden="true">${this.pins.map((l) => this.item(l))}</div><div class="track lane fade"></div></div>`);
  }

  /**
   * Laufband für Zuhause: unten über allen Seiten, nur solange eine Zeile zutrifft; nachts aus. Es läuft nur, wenn der
   * Text nicht ins Band passt, und nur, wo ein Laufband flüssig ist (nicht im Videostream, auf E-Ink, am Fernseher).
   * Nacheinander (design.home_ticker_flow): ab zwei Zeilen immer nur eine, auch wenn alle nebeneinander passen würden.
   */
  private renderHome(lines: TickerLine[]) {
    this.now = lines;
    if (!lines.length) return nothing;
    const e = this.env();
    const run = lines.map((l) => this.item(l));
    // läuft, wenn der Text nicht ins Band passt (gemessen nach dem Zeichnen); ohne Messung ab drei Zeilen
    const moves = e.motion === "scroll" && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fades = this.fades;
    const move = fades ? lines.length > 1 || !!this.runs : moves && (this.runs ?? lines.length > 2);
    // läuft es, füllt die Spur Zeile für Zeile – neue Meldungen kommen hinten an, nichts Sichtbares springt
    return html`<div class="hticker ${move ? "run" : ""} ${this.newsOn ? "up" : ""}"><div class="tick"><div class="track measure" aria-hidden="true">${run}</div>${fades && move ? html`<div class="track lane fade"></div>` : html`<div class="track lane">${move ? nothing : run}</div>`}</div></div>`;
  }

  /** Zeilen nacheinander einblenden statt durchlaufen – am Fernseher von selbst, wenn sie nicht nebeneinander passen */
  private get fades(): boolean {
    const e = this.env();
    return e.motion !== "none" && (e.config?.design.home_ticker_flow === "fade" || (e.motion === "fade" && !!this.runs));
  }

  /** Zeilen des Laufbands für Zuhause für dieses Display (nachts, abgeschaltet oder auf der Seite aus: keine) */
  private homeLines(): TickerLine[] {
    const e = this.env();
    if (e.night || !e.homeOn || !e.tickers.home) return [];
    return tickerLines(e.hass, e.config?.design.home_ticker, Date.now(), e.displayId, this.memory);
  }

  /** Läuft nur, wenn der Text nicht ins Band passt – dann mit gleichmäßigem Tempo (design.home_ticker_speed, px/s) */
  private measure(): void {
    const band = this.host.shadowRoot?.querySelector<HTMLElement>(".hticker");
    const measure = band?.querySelector<HTMLElement>(".measure");
    if (!band || !measure || !band.clientWidth) return;
    const runs = measure.scrollWidth > band.clientWidth - 24;
    if (runs !== this.runs) {
      this.runs = runs;
      this.host.requestUpdate();
      return;
    }
    if (band.classList.contains("run")) this.lane.start();
  }

  /** Nachrichten-Band jetzt zu sehen? Eingeschaltet, hier möglich, auf dieser Seite erlaubt und zu dieser Uhrzeit gewünscht */
  private get newsOn(): boolean {
    const e = this.env();
    const band = e.config?.design.news_band;
    return !!band?.enabled && !e.night && e.tickers.news && tickerAllowed(e.ctx, band.flow) && (!band.times?.length || band.times.some((w) => checkCondition(undefined, { condition: "time", ...w })));
  }

  /**
   * Nachrichten-Laufband über allen Seiten (design.news_band) – dasselbe Widget wie auf einer Seite, nur am unteren
   * Rand. lead: Zeilen von Zuhause im selben Band.
   */
  private renderNews(lead: TickerLine[]) {
    const e = this.env();
    const band = e.config?.design.news_band;
    if (!band || !this.newsOn) return nothing;
    void loadTiles(["news"]);
    // Optionen nur bei Änderung neu – sonst lädt das Widget bei jedem Neuzeichnen die Meldungen neu
    const key = JSON.stringify(band);
    if (key !== this.bandKey) {
      this.bandKey = key;
      this.bandOptions = { ...band, variant: "ticker" };
    }
    return html`<af-news class="newsband" .hass=${e.hass} .ctx=${e.ctx} .options=${this.bandOptions} .lead=${lead} @click=${(ev: Event) => e.openNews(ev, this.bandOptions)} @af-ticker=${(ev: CustomEvent<TickerDetail>) => e.openDetail(ev, ev.detail)}></af-news>`;
  }
}

/** Aussehen der Laufbänder – gehört in die Stile des Displays (die Form hängt an :host([ticker=…])) */
export const dockStyles = css`
  /* Behälter der Laufbänder am unteren Rand: trägt Fläche, Rand und Form; die Bänder selbst sind durchsichtig */
  .dock {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 19;
    display: flex;
    flex-direction: column;
    background: var(--af-chip);
    border-top: 1px solid var(--af-line);
  }
  /* zwei Bänder: dazwischen nur eine feine Linie */
  .dock > * + * {
    border-top: 1px solid color-mix(in srgb, var(--af-line) 45%, transparent);
  }
  .row {
    display: flex;
    height: calc(38px * var(--af-tick, 1));
    box-sizing: border-box;
  }
  /* Schrift genau wie das Nachrichten-Laufband: 21 px × 0,82, normales Gewicht, Zweittext-Farbe */
  .hticker,
  .pin {
    white-space: nowrap;
    color: var(--af-ink-2);
    font: 400 calc(21px * 0.82 * var(--af-tick, 1)) / 1 var(--af-sans);
  }
  .hticker {
    position: relative;
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  /* feste Warnungen links: alle liegen in derselben Zelle, die längste bestimmt die Breite */
  .pin {
    flex: none;
    max-width: 48%;
    box-sizing: border-box;
    display: grid;
    grid-template-columns: minmax(0, max-content);
    align-items: center;
    overflow: hidden;
    background: color-mix(in srgb, var(--af-alert) 11%, transparent);
    border-right: 1px solid color-mix(in srgb, var(--af-alert) 34%, transparent);
  }
  .pin > *,
  .pin .ghost > *,
  .pin .q {
    grid-area: 1 / 1;
    min-width: 0;
  }
  .pin > * {
    display: grid;
    grid-template-columns: 100%;
  }
  .pin .ghost {
    grid-template-columns: max-content;
    visibility: hidden;
    pointer-events: none;
  }
  .pin .ghost > *,
  .pin .q {
    padding: 0 20px;
  }
  .pin .q {
    display: flex;
    align-items: center;
    justify-self: center;
  }
  /* weiche Kante für lange Warnungen; kurze liegen ganz innerhalb */
  .pin .lane {
    -webkit-mask-image: linear-gradient(to right, transparent, #000 16px, #000 calc(100% - 16px), transparent);
    mask-image: linear-gradient(to right, transparent, #000 16px, #000 calc(100% - 16px), transparent);
  }
  .pin i {
    display: none;
  }
  /* Nachrichten-Laufband: im selben Behälter unter dem Laufband für Zuhause */
  .newsband {
    position: relative;
    flex: 1;
    min-width: 0;
    height: 100%;
    box-sizing: border-box;
    --af-fs: calc(0.82 * var(--af-tick, 1));
  }
  /* Schwebend: abgerundete Karte mit Abstand zum Rand – Material, Rahmen und Schatten aus dem Stil */
  :host([ticker="float"]) .dock {
    left: 18px;
    right: 18px;
    bottom: 14px;
    border: var(--af-card-border, 1px solid var(--af-line));
    border-radius: min(var(--af-card-radius, 18px), calc(19px * var(--af-tick, 1)));
    -webkit-backdrop-filter: blur(18px) saturate(1.3);
    backdrop-filter: blur(18px) saturate(1.3);
    box-shadow: var(--af-card-shadow, 0 10px 30px rgba(0, 0, 0, 0.18));
    overflow: hidden;
  }
  /* Nur Linie: keine Fläche, nur ein sanfter Verlauf für die Lesbarkeit und eine feine Linie */
  :host([ticker="line"]) .dock {
    background: linear-gradient(to top, var(--af-veil) 45%, transparent);
  }
  .hticker .track {
    display: flex;
    align-items: center;
    gap: 22px;
    padding: 0 22px;
  }
  :is(.hticker, .pin) span {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  :is(.hticker, .pin) span.tap {
    cursor: pointer;
  }
  /* Logo der Quelle (DWD, NINA) vor dem Text – fehlt das Bild, verschwindet es einfach */
  .tk-logo {
    height: 1.25em;
    width: auto;
    max-width: 2.6em;
    object-fit: contain;
    border-radius: 0.2em;
    flex: none;
  }
  .tk-art {
    width: 1.5em;
    height: 1.5em;
    border-radius: 0.3em;
    background: var(--af-surface) center / cover no-repeat;
    flex: none;
  }
  :is(.hticker, .pin) :is(svg, ha-icon) {
    width: 1.1em;
    height: 1.1em;
    color: var(--af-accent);
  }
  /* Warnungen (DWD, NINA): in Warnfarbe */
  :is(.hticker, .pin) :is(span.warn, span.bad) {
    color: var(--af-alert);
  }
  :is(.hticker, .pin) span.bad {
    font-weight: 700;
  }
  :is(.hticker, .pin) :is(span.warn, span.bad) :is(svg, ha-icon) {
    color: inherit;
  }
  .hticker i {
    font-style: normal;
    color: var(--af-ink-3);
  }
  .hticker:not(.run) i:last-child {
    display: none;
  }
  .hticker .tick {
    display: flex;
    align-items: center;
    height: 100%;
    overflow: hidden;
  }
  .hticker.run {
    justify-content: flex-start;
  }
  /* läuft es, blendet nur der Text an den Rändern weich aus – der Hintergrund bleibt durchgehend wie beim Nachrichten-Laufband */
  .hticker.run .tick {
    flex: 1;
    min-width: 0;
    -webkit-mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
    mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
  }
  /* unsichtbare Messspur: wie breit wären alle Zeilen? */
  .hticker .measure {
    position: absolute;
    left: 0;
    visibility: hidden;
    pointer-events: none;
  }
  .hticker .measure i:last-child {
    display: none;
  }
  .hticker .lane {
    flex: none;
    will-change: transform;
  }
  .hticker .q {
    display: flex;
    align-items: center;
    gap: 22px;
  }
  /* nacheinander: alte und neue Zeile liegen in derselben Zelle; der Rand hält den Text aus der weichen Kante heraus */
  .hticker .lane.fade {
    flex: 1;
    min-width: 0;
    display: grid;
    grid-template-columns: 100%;
    padding: 0;
  }
  .hticker .fade .q {
    grid-area: 1 / 1;
    justify-self: center;
    padding: 0 5%;
  }
  .hticker .fade i {
    display: none;
  }
`;
