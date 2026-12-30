// Die Anzeige: Wiedergabeliste, Ereignisse (Vollbild, Bild-im-Bild, Hinweis), Nacht und Bedienmodus
import { errText, resolveLang, setLang, t } from "../i18n";
import { LitElement, html, nothing, type PropertyValues } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { repeat } from "lit/directives/repeat.js";
import { ForecastStore, PhotoProvider, mixCount, mixFrame, type PhotoLook, preload, tallPhoto, type DisplayContext } from "../data";
import { icon } from "../icons";
import { THEME_DEFS, normalizeTheme, seasonTheme, stillStyles, themeTokens, airOf, withAir, tickerLookOf, photoTokens, themeTransition, nightTokens } from "../styles";
import type { ScreenVideo } from "../widgets/youtube";
import type { Condition, DisplayConfig, EventConfig, FixedTile, Hass, HassEntity, PageConfig, Photo, PlaylistItem, TapAction, TransitionConfig, AmbiframeConfig, RoomConfig, VoiceConfig, WidgetConfig } from "../types";
import { endsRun, triggered, triggersOf } from "../events";
import { playSound, stopSound } from "../sound";
import { checkCondition, checkConditions, nameOf, effectiveConfig, fmtTime, readLocal, writeLocal, type TickerDetail } from "../util";
import { define } from "../widgets/base";
import "../widgets/media";
import { BASE, gridFor, type Grid, type Orientation } from "./grid";
import "./ambient";
import { appAssist, voiceWay } from "./voice";
import { groundOf, photoStrip, type AfPage, type Box } from "./page";
import { fixedFor, fixedPos, standing } from "./fixed";
import type { Busy } from "./photo-layout";
import type { AfPhotoQuiz } from "./photo-quiz";
import { NIGHT_PAGE, WEEKDAYS, weekdayNames } from "./day";
import { NEEDS, isScene, layoutFor, photosFor, type Scene } from "./photo-scenes";
import { holidayPageIdle, usePlace, watchHolidays } from "../holidays";
import { tickerAllowed } from "../ticker-lane";
import { TickerDock, dockStyles } from "./dock";
import { NoticeCenter, noticeStyles } from "./notices";
import { renderZones, zoneStyles } from "./zones";
import { baseStyles, lastStyles, popupStyles } from "./display-styles";
import { Connection } from "./connection";
import { HostLook } from "./host-look";
import { PinPad, pinStyles } from "./pin";
import { QuickMenu, menuStyles } from "./menu";
import { TimeTravel, travelStyles } from "./time-travel";
import { effectStyles, enterStyles, hintStyles, momentStyles } from "./moment-styles";
import { MomentViews, type Chip, type NoticeOverlay, type Overlay, type PipOverlay } from "./moment-views";
import { MusicOverlay, bannerLook, mediaKey, musicStyles, type MediaOverlay } from "./music";
import { DEFAULT_TRANSITION, RANDOM_TRANSITIONS, staying, transitionBackStyles, transitionStyles } from "./page-transitions";
import { ScreenState } from "./screen";
import { Smooth } from "./smooth";
import type { AfWidget } from "../widgets/base";
import { loadTiles, tilesReady } from "../widgets/registry";
import type { FamilyAct } from "../widgets/family";
import { detailIdle, detailItems, hasDetail, mustConfirm, soundVideo, touchLevel, type TouchLevel } from "./detail";
import { relight, roomName } from "../rooms";
import { leaveToDashboard } from "./leave";
import { farMain } from "../statement";
import { type TopicId } from "../page-topics";
import { loadLuma, registerCoverProperties } from "./cover";
import { spreadDelay } from "./presence";
import { explainLines, type Why } from "./why";
import { fitStage, stageSecs, stageStyles } from "./moment-stage";
import { stillOpen, subjectsOf } from "../moment-art";

interface Layer {
  key: number;
  page: PageConfig;
  photo: Photo | null;
  leaving: boolean;
  /** Übergang: beim Erscheinen der eigene, beim Verschwinden der der nachfolgenden Seite */
  trans: TransitionConfig;
  /** Sekunden bis Zahlen und Diagramme loslaufen (Großteil des Seitenwechsels); 0, sobald alles steht */
  delay: number;
  /** performance.now() dazu – für das Hochzählen */
  at: number;
  /** zurückgeblättert: Schieben, Würfel, Umklappen und Blättern laufen gespiegelt */
  back?: boolean;
  /** Widgets, die beim Wechsel stehen bleiben (auf alter und neuer Seite gleich) – nur beim Überblenden */
  keep?: Set<string>;
  /** Verwandeln: alte Plätze der bleibenden Kacheln */
  from?: Map<string, Box>;
  /** Der Hintergrund steht darunter (af-ground) – die Seite bewegt nur ihren Inhalt */
  bare?: boolean;
  /** Geht, und die nächste Seite ist durchsichtig: beim Aufdecken im Gleichschritt verschwinden */
  reveal?: boolean;
}

/** Ein Ereignis zeigt eine Seite anstelle der Wiedergabeliste. */
interface Takeover {
  ev: EventConfig;
  firstAt: number;
  lastAt: number;
  test: boolean;
}

const NIGHT_FALLBACK: PageConfig = {
  id: NIGHT_PAGE,
  name: "Nacht",
  duration: 60,
  background: { type: "none" },
  palette: "night",
  widgets: [
    { id: "uhr", type: "clock", x: 3, y: 3, w: 6, h: 2, options: { align: "center", valign: "end" } },
    { id: "datum", type: "date", x: 3, y: 5, w: 6, h: 1, options: { align: "center" } },
  ],
};

/** So lange bleibt eine von Hand gewählte Seite (Pfeile), bevor die Wiedergabe weiterläuft */
const MANUAL_HOLD_S = 30;

/** Fully Kiosk: Bildschirm wecken, falls die JavaScript-Schnittstelle aktiv ist. */
const fully = () => (window as unknown as { fully?: { turnScreenOn?: () => void; stopScreensaver?: () => void } }).fully;

/** Dauer der Hell/Dunkel-Überblendung (View Transition) – die Regeln gelten nur im Dokument, nicht im Shadow DOM */
const fadeStyle = (): void => {
  if (document.getElementById("af-fade")) return;
  const st = document.createElement("style");
  st.id = "af-fade";
  st.textContent = "::view-transition-old(root),::view-transition-new(root){animation-duration:1.6s;animation-timing-function:ease}";
  document.head.append(st);
};

/** Bild-im-Bild mit zwei Kameras: eine weitere Kamera kommt dazu, bei einer dritten macht die älteste Platz */
export const pipCameras = (cur: { ev: EventConfig; also?: EventConfig }, ev: EventConfig): { ev: EventConfig; also?: EventConfig } =>
  !cur.also ? { ev: cur.ev, also: ev } : cur.also.id === ev.id ? { ev: cur.ev, also: cur.also } : { ev: cur.also, also: ev };

/** Schwaches Gerät? Wenig Speicher (Chrome/Android) – oder ohne diese Angabe wenige Kerne (Safari, Firefox) */
const lowEnd = (): boolean => {
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  return mem !== undefined ? mem <= 2 : (navigator.hardwareConcurrency || 8) <= 4;
};

/** Einblendungen, die beim Schließen hinausgleiten statt zu verschwinden (Bedienfeld mit Dashboard nicht – es würde neu laden) */
const EXITS = ".effect, .ov:not(.control), .medge, .camfull, .pip, .mcard, .mmini, af-detail, .chips > .chip:not(.clear), .toast";

/** So lange lässt sich „Licht aus“ zurücknehmen */
const UNDO_MS = 8000;
/** Merker im Gerät: Der Hinweis „Antippen öffnet den Raum“ ist gesehen */
const ROOM_HINT = "ambiframe-room-hint";
/** So lange nach einem Seitenwechsel gilt ein Tipp noch der alten Seite */
const JUST_CHANGED_MS = 500;
/** Einblendungen, die sich wegwischen lassen, und ab welcher Strecke (px) */
const SWIPEABLE = ["pip", "mcard", "medge", "notice", "alarm", "chip"];
const SWIPE_AWAY = 90;

/** So lange zeigt ein Antippen die Kacheln hinter der Fernansicht */
const NEAR_MS = 45e3;
/** So lange wartet der erste Start auf das erste Foto */
const FIRST_PHOTO_MS = 800;
/** So lange wartet eine Seite höchstens auf ihre Kachelpakete; danach füllen sich die Kacheln von selbst */
const FIRST_TILES_MS = 1500;
/** Ruhe nach der ersten Seite, bevor die Kacheln der übrigen Seiten kommen */
const REST_TILES_MS = 3000;
/** Länger wartet eine Inszenierung nicht auf ihre Fotos (ms) */
const SCENE_PHOTOS_MS = 5000;

export class AfDisplay extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false, noAccessor: true },
    displayId: { attribute: "display-id" },
    /** Gerendert für den Videostream (Puppet): ohne Bedienelemente */
    streamMode: { type: Boolean, attribute: "stream-mode" },
    shift: { state: true },
    occupied: { state: true },
    preview: { type: Boolean },
    zones: { type: Boolean },
    still: { type: Boolean },
    eink: { type: Boolean, reflect: true },
    fixedPage: { attribute: false },
    speed: { type: Number },
    theme: { reflect: true },
    mode: { reflect: true },
    modeOverride: { attribute: false },
    orient: { reflect: true },
    forceOrientation: { attribute: false },
    grid: { state: true },
    evening: { type: Boolean, reflect: true },
    dimming: { state: true },
    resting: { state: true },
    level: { state: true },
    offlineShown: { state: true },
    layers: { state: true },
    near: { state: true },
    alarm: { state: true },
    pip: { state: true },
    notice: { state: true },
    media: { state: true },
    chips: { state: true },
    chipsOpen: { state: true },
    controlOpen: { state: true },
    controlLeft: { state: true },
    popup: { state: true },
    detail: { state: true },
    tickerDetail: { state: true },
    ask: { state: true },
    menu: { state: true },
    menuMore: { state: true },
    menuTopic: { state: true },
    menuWhy: { state: true },
    menuIntro: { state: true },
    menuPhotos: { state: true },
    talking: { state: true },
    toast: { state: true },
    scale: { state: true },
    night: { state: true },
    saver: { state: true },
  };

  hass?: Hass;
  displayId?: string;
  streamMode = false;
  /** OLED-Schutz: aktueller Versatz in Bühnen-Pixeln */
  private shift: [number, number] = [0, 0];
  private shiftTimer?: number;
  private shiftStep = 0;
  /** Wie übergeben – `config` ist dieselbe Konfiguration mit den Vorgaben des Displays (Design, Fotos) */
  private rawConfig?: AmbiframeConfig;
  private effConfig?: AmbiframeConfig;
  /** Für welches Display effConfig berechnet ist */
  private effFor = "";

  get config(): AmbiframeConfig | undefined {
    return this.effConfig;
  }

  set config(value: AmbiframeConfig | undefined) {
    // Lit setzt Objekte bei jedem Neuzeichnen erneut – dieselbe Konfiguration ist keine Änderung
    if (value === this.rawConfig) return;
    const old = this.effConfig;
    this.rawConfig = value;
    this.effConfig = effectiveConfig(value, this.displayId);
    this.effFor = `${this.displayId}`;
    this.requestUpdate("config", old);
  }
  preview = false;
  /** Seiteneditor: verdeckte Bereiche kenntlich machen */
  zones = false;
  /** Kleine Vorschau (Stil-Karten, Übersicht): ohne Hintergrund-Animation – viele davon gleichzeitig legen sonst den Browser lahm */
  still = false;
  /** Stil für E-Ink: keine Animationen, Übergänge, Effekte, Farbverläufe */
  eink = false;
  fixedPage: string | null = null;
  speed = 1;
  theme = "ruhig";
  /** Aufgelöst: hell oder dunkel */
  mode: "light" | "dark" = "dark";
  /** Editor-Vorschau: hell/dunkel erzwingen */
  modeOverride?: "light" | "dark";
  /** Aufgelöst: quer oder hoch (als Attribut für Overlay-Stile) */
  orient: Orientation = "landscape";
  /** Editor-Vorschau: Ausrichtung erzwingen */
  forceOrientation?: Orientation;
  private grid: Grid = BASE.landscape;
  evening = false;
  private dimming = false;
  private modeTimer?: number;
  resting = false;
  /** Helligkeit nach Raumlicht 0–1 (display.brightness); Fully-Helligkeit vor dem ersten Stellen (zum Zurücksetzen) */
  level = 1;
  offlineShown = false;
  private presenceTicker?: number;
  /** Über HA pausiert: die Wiedergabeliste bleibt stehen */
  paused = false;
  /** Antippen: Pop-up mit Karte, Rückfrage und kurze Rückmeldung */
  popup?: { action: TapAction; seq: number };
  private popupTimer?: number;
  /** Großansicht einer Kachel */
  detail?: { items: WidgetConfig[]; index: number; seq: number; /** Räume: Liste zuerst, Weg zum Dashboard */ list?: boolean; dashboard?: boolean; video?: ScreenVideo; /** stummes Video der Kachel, ruht so lange */ tile?: ScreenVideo | null };
  ask?: { text: string; answer: (yes: boolean) => void; /** Tastenfeld statt Ja/Nein */ pin?: boolean };
  private toast?: { text: string; seq: number; bad?: boolean; undo?: () => void };
  private toastTimer?: number;
  private ringTimer?: number;
  /** Ereignis, dessen Ton gerade (wiederholt) spielt */
  private ringFor = "";
  private pausedPage?: string;

  layers: Layer[] = [];
  /** Hintergrund, der beim Seitenwechsel stehen bleibt; wechselt immer zusammen mit `layers` */
  private ground?: PageConfig;
  alarm?: Overlay;
  pip?: PipOverlay;
  notice?: NoticeOverlay;
  media?: MediaOverlay;
  chips: Chip[] = [];
  chipsOpen = false;
  private chipsTimer?: number;
  controlOpen = false;
  /** Schnellmenü (lang auf eine freie Stelle drücken) */
  menu = false;
  /** „Mehr“ in der Seitenauswahl: alle übrigen Befehle */
  menuMore = false;
  /** Aufgeklapptes Thema der Seitenauswahl */
  menuTopic?: TopicId;
  menuWhy = false;
  menuIntro = false;
  menuPhotos = false;
  /** Sprechen ist offen */
  talking = false;
  /** Gäste-Modus (aus HA, für alle Displays): private Seiten werden übersprungen */
  guest = false;
  kids = false;
  private pressTimer?: number;
  private pressAt?: { x: number; y: number };
  /** Einblendung, die gerade mit dem Finger zur Seite geschoben wird */
  private swipe?: { el: HTMLElement; kind: string; x: number; y: number; dx: number };
  private swallowTap = false;
  /** Töne von Hand stumm bis zu diesem Zeitpunkt (ms) */
  muteUntil = Number(readLocal("ambiframe-mute-until") ?? 0);
  private controlLeft = 0;
  private scale = 1;
  night = false;

  started = false;
  private idx = -1;
  seq = 0;
  private layerSeq = 0;
  private rotationTimer?: number;
  /** Wann die Wiedergabeliste von selbst weiterblättert (0 = gerade nicht) – für „Warum diese Seite?“ */
  private nextAt = 0;
  /** Warum die sichtbare Seite gerade dran ist */
  private why: Why = { kind: "start" };
  private alarmTimer?: number;
  private pipTimer?: number;
  private noticeTimer?: number;
  private controlTimer?: number;
  takeover?: Takeover;
  private takeoverTimer?: number;
  /** Laufender Anlass-Effekt (Ereignis-Art „effect“) */
  effect?: { ev: EventConfig; at: Date; seq: number };
  private effectTimer?: number;
  /** Zuletzt kam eine wichtige Seite (boost_if) – jetzt wieder die normale Reihenfolge */
  private boosted = false;
  /** „Nur jede N-te Runde“: wie oft jeder Eintrag schon an der Reihe war */
  private passes = new Map<number, number>();
  /** „Zu festen Zeiten“: schon gezeigte Termine (Eintrag@Datum Uhrzeit), damit jeder nur einmal kommt */
  private slotsDone = new Set<string>();
  /** Zur selben Uhrzeit fällig und noch nicht gezeigt */
  private slotQueue: { item: PlaylistItem; i: number; hm: string }[] = [];
  private slotTicker?: number;
  /** Wann jeder Eintrag zuletzt von selbst kam – für Abstand, Tageslimit und „nur wenn neu“ */
  private shown = new Map<string, { last: number; day: string; count: number; seen?: string }>();
  /** Gerade von selbst gezeigte Seite: ein Eintrag mit „direkt nach …“ kommt als Nächstes */
  private chainFrom?: string;
  private mediaPoll?: number;
  private miniTicker?: number;
  private lastFired = new Map<string, number>();
  private resize?: ResizeObserver;
  private forecasts = new ForecastStore();
  /** Vorlagen der Momente – eigenes Modul */
  readonly moments = new MomentViews(this);
  /** Bildschirm (aus, ruhend, Helligkeit) und Verbindung – eigene Module */
  readonly screen = new ScreenState(this);
  readonly link = new Connection(this);
  /** Gemessen: das Gerät zeichnet ruckelig – Hintergrund und Pulse stehen still */
  saver = false;
  readonly smooth = new Smooth(this);
  /** Schnellmenü und Musik – eigene Module */
  readonly quickMenu = new QuickMenu(this);
  readonly time = new TimeTravel(this);
  readonly pin = new PinPad(this);
  readonly music = new MusicOverlay(this);
  /** Farben und Schriften am Display – eigenes Modul */
  readonly hostLook = new HostLook(this);
  private photos = new PhotoProvider(
    () => this.hass,
    () => this.config?.photos,
    () => !!this.config?.pages.some((p) => p.background?.type === "photo" && (p.background.place_date || p.background.quiz || !["", "mat"].includes(p.background.layout ?? ""))),
  );
  ctx?: DisplayContext;
  /** Diese Seite (Ebene) zeigt gerade ihre Kacheln statt der Fernansicht – angetippt, für eine Weile */
  private near?: number;
  private nearTimer?: number;

  get display(): DisplayConfig | undefined {
    return this.config?.displays.find((d) => d.id === this.displayId) ?? this.config?.displays[0];
  }

  pageById(id?: string): PageConfig | undefined {
    return this.config?.pages.find((p) => p.id === id) ?? (id === NIGHT_FALLBACK.id ? NIGHT_FALLBACK : undefined);
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener("click", this.tapGuard, true);
    registerCoverProperties();
    // In der HA-App (iPad/iPhone) liegt in einer Ecke das Zahnrad für die Kiosk-Einstellungen
    if (/Home ?Assistant\//.test(navigator.userAgent)) this.setAttribute("app", "");
    this.unwatchHolidays = watchHolidays(() => this.requestUpdate());
    this.resize = new ResizeObserver(() => this.measure());
    this.resize.observe(this);
    this.mediaPoll = window.setInterval(() => this.music.tick(), 15e3);
    this.slotTicker = window.setInterval(() => (this.checkSlots(), this.checkLater()), 10e3);
    // Anwesenheit und Verbindung hängen auch an der Zeit (niemand mehr da seit …, Hinweis erst nach … s)
    this.presenceTicker = window.setInterval(() => {
      this.screen.updatePresence();
      this.screen.updateOff();
      this.link.check();
    }, 10e3);
    // Mini-Karte: Fortschritt nachführen und nach der Pause wieder ausblenden
    this.miniTicker = window.setInterval(() => {
      // Laufband für Zuhause: „seit 40 min“ und „erst nach …“ laufen mit der Zeit weiter; Nachrichten nur zu bestimmten Zeiten
      if (this.music.nowPlaying() || this.music.miniShown || this.config?.design.home_ticker?.length || this.config?.design.news_band?.times?.length) this.requestUpdate();
      this.pruneChips();
    }, 5e3);
    if (this.started) this.restart();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener("click", this.tapGuard, true);
    this.unwatchHolidays?.();
    this.resize?.disconnect();
    this.forecasts.dispose();
    for (const t of [this.pressTimer, this.rotationTimer, this.alarmTimer, this.pipTimer, this.noticeTimer, this.takeoverTimer, this.popupTimer, this.tickerDetailTimer, this.toastTimer, this.touchedTimer, this.nearTimer]) clearTimeout(t);
    for (const t of [this.shiftTimer, this.controlTimer, this.mediaPoll, this.miniTicker, this.ringTimer, this.slotTicker, this.presenceTicker]) clearInterval(t);
  }

  private unwatchHolidays?: () => void;

  /** Ausrichtung und Bühnengröße aus dem Platz, den das Display hat – auch nach dem Drehen des Geräts */
  /** Die Tastatur des Geräts verkleinert auf manchen Tablets das Fenster – das Display schrumpft deshalb nicht mit */
  private get typing(): boolean {
    let el: Element | null | undefined = this.shadowRoot?.activeElement;
    while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
    return el instanceof HTMLInputElement && el.inputMode !== "none" && el.type === "text";
  }

  private measure(): void {
    const width = this.offsetWidth;
    const height = this.offsetHeight;
    if (!width || !height || this.typing) return;
    const aspect = width / height;
    const wanted = this.forceOrientation ?? this.display?.orientation;
    const orient: Orientation = wanted === "portrait" || wanted === "landscape" ? wanted : aspect < 1 ? "portrait" : "landscape";
    const base = gridFor(orient, aspect);
    // Luft des Stils: breitere oder schmalere Ränder (Lobby großzügig, Leitsystem nutzt die Fläche)
    const grid = withAir(base, airOf(this.theme));
    const scale = Math.min(width / grid.w, height / grid.h);
    if (orient !== this.orient) this.orient = orient;
    if (grid.w !== this.grid.w || grid.h !== this.grid.h || grid.padX !== this.grid.padX) this.grid = grid;
    if (scale > 0 && Math.abs(scale - this.scale) > 0.0005) this.scale = scale;
  }

  /* ───────── Lebenszyklus ───────── */

  /**
   * Geschlossene Einblendungen gleiten hinaus: Lit hat sie schon entfernt – wir hängen das alte Element kurz wieder ein
   * (vorn im selben Elternteil, außerhalb der Bereiche, die Lit verwaltet) und entfernen es nach der Animation.
   */
  protected update(changed: PropertyValues): void {
    const root = this.shadowRoot;
    const before = root && this.started && !this.preview ? [...root.querySelectorAll<HTMLElement>(EXITS)].filter((el) => !el.classList.contains("leaving")).map((el) => [el, el.parentElement] as const) : [];
    super.update(changed);
    for (const [el, parent] of before) {
      if (el.isConnected || !parent?.isConnected) continue;
      // Kamera nicht neu verbinden (manche schaffen nur zwei Verbindungen) – die Karte gleitet ohne Bild hinaus
      for (const r of [el, el.shadowRoot]) r?.querySelectorAll("af-camera-view").forEach((c) => c.remove());
      el.classList.add("leaving");
      const shrink = this.shrinking && el.classList.contains("dm") && el.classList.contains("notice");
      if (shrink) this.shrinkInto(el, parent);
      parent.prepend(el);
      // Eigene Ausblende-Dauer des Moments abwarten, sonst wie bisher
      const out = parseFloat(el.style.getPropertyValue("--m-out"));
      // ohne eigene Dauer: Anlass-Effekt klingt 1,4 s aus, alles andere 0,4 s
      window.setTimeout(() => el.remove(), out ? out * 1000 + 100 : el.classList.contains("effect") ? 1500 : shrink ? 850 : 500);
    }
    this.shrinking = false;
  }

  /** Zeit um: der Hinweis zieht sich dorthin zusammen, wo seine Erinnerung jetzt steht */
  private shrinking = false;
  private shrinkInto(el: HTMLElement, stageEl: HTMLElement): void {
    el.classList.add("shrink");
    const chips = stageEl.querySelectorAll<HTMLElement>(".chips .chip:not(.clear)");
    const s = stageEl.getBoundingClientRect();
    const c = (stageEl.querySelector(".chips.stack, .chips.open") ? chips[0] : chips[chips.length - 1])?.getBoundingClientRect();
    if (!c?.width || !s.width) return;
    const pct = (v: number, of: number) => `${Math.max(0, (v / of) * 100).toFixed(2)}%`;
    el.style.setProperty("--st", pct(c.top - s.top, s.height));
    el.style.setProperty("--sb", pct(s.bottom - c.bottom, s.height));
    el.style.setProperty("--sl", pct(c.left - s.left, s.width));
    el.style.setProperty("--sr", pct(s.right - c.right, s.width));
  }

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has("displayId") && this.effFor !== `${this.displayId}`) {
      // Display-ID kam nach der Konfiguration: dessen Vorgaben (Design, Fotos) jetzt einrechnen
      if (!changed.has("config")) changed.set("config", this.effConfig);
      this.effConfig = effectiveConfig(this.rawConfig, this.displayId);
      this.effFor = `${this.displayId}`;
    }
    // Sprache vor allem anderen – die Widgets zeichnen danach
    setLang(resolveLang(this.config?.design.language, this.hass?.language));
    if (changed.has("config")) usePlace(this.config?.holidays);
    if (changed.has("config") || changed.has("forceOrientation") || changed.has("displayId")) this.measure();
    if (changed.has("hass")) {
      this.forecasts.setHass(this.hass);
      const old = changed.get("hass") as Hass | undefined;
      if (old && this.hass && this.started) this.processChanges(old, this.hass);
      if (old && this.hass) this.checkClosed();
      this.link.stale.remember(this.hass, old);
    }
    const d = this.display;
    const design = this.config?.design;
    const resolved = normalizeTheme(d?.theme ?? design?.theme);
    // „Jahreszeiten“: heute gültige Jahreszeit bzw. Anlass
    if (resolved.theme === "saisonal") resolved.theme = seasonTheme(new Date());
    const themeChanged = this.theme !== resolved.theme;
    this.theme = resolved.theme;
    // Ränder hängen am Stil
    if (themeChanged) this.measure();
    // E-Ink: das ganze Display ohne Bewegung (Stil mit „still“)
    this.eink = !!THEME_DEFS.find((t) => t.id === resolved.theme)?.still;
    if (changed.has("config") || changed.has("preview") || changed.has("still") || changed.has("displayId") || changed.has("streamMode") || changed.has("eink") || changed.has("saver")) {
      const a = design?.ambient;
      const ambient = { type: this.still || this.eink ? "none" : (a?.type ?? "signature"), strength: a?.strength ?? 1, speed: a?.speed ?? "slow", color: a?.color };
      const ticker = this.bandMotion === "scroll" && d?.ticker !== false;
      const tickerFade = this.bandMotion !== "none" && d?.ticker !== false;
      const def = THEME_DEFS.find((t) => t.id === resolved.theme);
      this.ctx = this.config
        ? { forecasts: this.forecasts, config: this.config, preview: this.preview, ambient, displayId: d?.id, ticker, tickerFade, tiles: !!def?.tiles, flap: !!def?.flap, still: this.still || this.eink, lite: lowEnd() || this.streamMode, saver: d?.lite ?? this.saver, gap: this.config.design?.gap, theme: this.theme, discreet: this.guest || this.kids }
        : undefined;
      if (changed.has("config")) this.photos.reload(true);
    }
    this.applyMode(resolved.light);
    if (changed.has("hass") || changed.has("config")) this.hostLook.watchCover();
    this.hostLook.watchPhoto();
    this.updateShift();
    const nightEntity = d?.night?.entity;
    const night = !!nightEntity && this.hass?.states[nightEntity]?.state === "on";

    if (!this.started && this.hass && this.config && d) {
      this.started = true;
      this.night = night;
      this.restart();
    } else if (this.started && this.fixedPage && changed.has("config") && !changed.has("fixedPage") && night === this.night) {
      const page = this.pageById(this.fixedPage);
      const look = (p?: PageConfig) => [p?.background?.layout, ...(p?.background?.mix ?? [])].join();
      const before = look(this.layers.find((l) => !l.leaving)?.page);
      if (page) {
        // der Hintergrund liegt als eigene Ebene darunter und muss der Änderung folgen
        const ground = groundOf(page);
        if (this.layers.some((l) => !l.leaving && l.bare)) this.ground = ground;
        this.layers = this.layers.map((l) => (l.leaving ? l : { ...l, page, bare: l.bare && !!ground }));
      }
      // Studio-Vorschau: andere Anordnung braucht andere Fotos
      if (page && this.preview && before !== look(page)) this.replay();
    } else if (this.started && (night !== this.night || changed.has("config") || changed.has("fixedPage") || changed.has("displayId"))) {
      this.night = night;
      this.restart();
    }
  }

  /** Hell oder dunkel: fest, nach Sonne oder im Editor erzwungen. Wechsel im Betrieb werden weich überblendet. */
  private applyMode(legacyLight: boolean): void {
    const design = this.config?.design;
    const sunDown = this.hass?.states["sun.sun"]?.state === "below_horizon";
    const wanted = this.display?.mode ?? design?.mode ?? (legacyLight ? "light" : "auto");
    const next = this.modeOverride ?? (wanted === "auto" ? (sunDown ? "dark" : "light") : wanted);
    const evening = (design?.evening ?? "sun") === "sun" && sunDown && next === "dark";
    if (next === this.mode) {
      if (!this.modeTimer) this.evening = evening;
      return;
    }
    if (!this.started || this.preview) {
      clearTimeout(this.modeTimer);
      this.modeTimer = undefined;
      this.dimming = false;
      this.mode = next;
      this.evening = evening;
      return;
    }
    if (this.modeTimer) return; // Wechsel läuft schon
    // Wo der Browser es kann: alte und neue Farben weich ineinander überblenden statt über Schwarz
    const doc = document as Document & { startViewTransition?: (cb: () => Promise<unknown>) => unknown };
    if (doc.startViewTransition && !this.eink && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fadeStyle();
      this.modeTimer = -1;
      doc.startViewTransition(async () => {
        this.mode = next;
        this.evening = evening;
        await this.updateComplete;
      });
      window.setTimeout(() => (this.modeTimer = undefined), 2000);
      return;
    }
    this.dimming = true;
    this.modeTimer = window.setTimeout(() => {
      this.modeTimer = undefined;
      this.dimming = false;
      this.requestUpdate(); // in willUpdate erneut auflösen – dann sofort
      this.mode = next;
      this.evening = evening;
    }, 1600);
  }

  /** Benachrichtigung (notify.ambiframe_*, ambiframe.notify) als Hinweis-Moment – mit den Vorgaben aus „Benachrichtigungen“ */
  showMessage(m: { id: string; message?: string; title?: string; image?: string; icon?: string; duration?: number; sound?: string; layout?: EventConfig["info_layout"]; target?: EventConfig["target"]; at_night?: boolean; displays?: string[] }): void {
    const n = this.config?.notify ?? {};
    const ev: EventConfig = {
      id: m.id,
      kind: "info",
      enabled: true,
      where: "",
      title: m.title || m.message || "",
      message: m.title ? m.message : undefined,
      image: m.image,
      icon: m.icon ?? n.icon ?? "mdi:message-text-outline",
      duration: m.duration ?? n.duration ?? 30,
      sound: m.sound ?? n.sound,
      reminder: n.reminder,
      info_layout: m.layout ?? n.layout,
      later: n.later,
      at_night: m.at_night ?? n.at_night,
      target: m.target ?? n.target,
      displays: m.displays,
    };
    this.fire(ev);
  }

  /**
   * Wo steht die Musik (Karte, Leiste, Cover, Pille)? Nur Breite und Höhe werden gemessen, der Platz kommt aus der Ecke –
   * beim Hereinfahren ist sie noch unterwegs. Kommt kurz etwas Größeres (Kamera, Klingel, Titelbild), bleibt alles, wo es ist.
   */
  private measureBusy(): void {
    if (this.pip || this.media || this.alarm || this.takeover || this.controlOpen) return;
    const stage = this.renderRoot.querySelector<HTMLElement>(".stage");
    const k = (stage?.getBoundingClientRect().width ?? 0) / (stage?.offsetWidth || 1);
    if (!stage || !k) return;
    const el = stage.querySelector<HTMLElement>(".mmini:not(.leaving)");
    const dock = parseFloat(this.style.getPropertyValue("--af-dock")) || 0;
    const { lift } = this.dock;
    let next: Busy = { w: 0, h: 0, top: false, left: false, dock, lift };
    if (el) {
      const zoom = el.classList.contains("size-small") ? 0.8 : el.classList.contains("size-large") ? 1.3 : 1;
      // ältere Browser geben das Maß ohne den eigenen zoom an
      const f = ("currentCSSZoom" in el ? 1 : zoom) / k;
      const r = el.getBoundingClientRect();
      const up = (v: number) => Math.ceil((v * f + 32 * zoom) / 8) * 8;
      next = { w: up(r.width), h: up(r.height), top: /pos-top/.test(el.className), left: /pos-\w+-left/.test(el.className), dock, lift };
    }
    if (JSON.stringify(next) !== JSON.stringify(this.occupied)) this.occupied = next;
  }

  protected updated(): void {
    this.renderRoot.querySelectorAll<HTMLElement>(".dm:not(.leaving)").forEach((el) => {
      // Nur bei neuem Inhalt oder neuer Größe messen
      const sig = `${el.querySelector("h2")?.textContent}|${el.querySelector(".dacts")?.childElementCount}|${el.offsetWidth}x${el.offsetHeight}|${document.fonts?.status}`;
      if (el.dataset.fit === sig) return;
      el.dataset.fit = sig;
      fitStage(el);
    });
    this.screen.updateOff();
    this.screen.updatePresence();
    this.screen.updateLevel();
    this.link.watch();
    this.notices.subscribe();
    // Höhe der Laufbänder unten – Bildunterschriften der Seite rücken darüber
    const look = this.eink ? "bar" : tickerLookOf(this.theme, this.display?.design?.ticker_look ?? this.config?.design.ticker_look);
    this.dock.afterUpdate(look, { large: 1.35, xlarge: 1.7 }[(this.display?.design?.ticker_size ?? this.config?.design.ticker_size) as string] ?? 1);
    this.measureBusy();
    this.hostLook.apply();
  }

  /** Abend fließend (design.evening = flow): Wärme 0…1 nach Sonnenhöhe – ab 8° fängt es an, bei −6° ist es ganz warm */
  private get dusk(): number {
    if (this.config?.design?.evening !== "flow" || this.eink) return 0;
    // Seite mit „Originalfarben“: kein warmer Schleier über dem Foto
    const page = this.currentPageId ? this.pageById(this.currentPageId) : undefined;
    if (page?.background?.type === "photo" && page.background.original) return 0;
    const el = Number(this.hass?.states["sun.sun"]?.attributes.elevation);
    return Number.isFinite(el) ? Math.max(0, Math.min(1, (8 - el) / 14)) : 0;
  }

  /** Übergang einer Seite: Seite > Display > Design > Standard */
  private transitionFor(page: PageConfig): TransitionConfig {
    // Stil vor Standard: jeder Stil hat seinen eigenen Wechsel, solange nichts anderes eingestellt ist
    const t = { ...DEFAULT_TRANSITION, ...themeTransition(this.theme), ...this.config?.design.transition, ...this.display?.transition, ...page.transition };
    const duration = Math.max(0.2, Math.min(10, Number(t.duration) || DEFAULT_TRANSITION.duration));
    // E-Ink: Seitenwechsel ohne Übergang – jedes Zwischenbild wäre ein eigenes Neuzeichnen des Bildschirms
    if (this.eink) return { type: "fade", duration: 0 };
    // Unschärfe über die ganze Seite ist teuer – schwache Geräte und Videostream blenden stattdessen über
    if (t.type === "random") t.type = RANDOM_TRANSITIONS[Math.floor(Math.random() * RANDOM_TRANSITIONS.length)];
    if (t.type === "blur" && (lowEnd() || this.streamMode || this.ctx?.saver)) t.type = "fade";
    return { type: t.type ?? "fade", duration: this.preview ? Math.min(0.5, duration) : duration };
  }

  /* ───────── Wiedergabeliste ───────── */

  restart(): void {
    this.closeDetail();
    // Nacht, neue Konfiguration oder anderes Display: eine Ereignis-Seite endet hier
    clearTimeout(this.takeoverTimer);
    this.takeover = undefined;
    this.idx = -1;
    this.next();
  }

  /** Wartet die Seite auf das Ende ihres Videos? (Video-Nachrichten mit „Weiter erst nach dem Video“, nicht auf E-Ink) */
  private waitsForVideo(page?: PageConfig): boolean {
    return !!page && !this.ctx?.still && page.widgets.some((w) => w.type === "newsvideo" && w.options?.until_end);
  }

  /** Höchstens so lange auf ein Video warten – falls es hängt oder nie endet */
  private static readonly VIDEO_MAX_MS = 5 * 60e3;

  /** Dauer einer Seite in ms: ihre Dauer – oder bis zum Ende ihres Videos (mit Obergrenze) */
  private pageMs(page: PageConfig, seconds?: number): number {
    return this.waitsForVideo(page) ? AfDisplay.VIDEO_MAX_MS * this.speed : (seconds ?? page.duration ?? 30) * 1000 * this.speed;
  }

  /** Das Video der sichtbaren Seite ist zu Ende: weiter zur nächsten Seite */
  private onVideoEnd = (e: Event): void => {
    const page = (e.composedPath() as HTMLElement[]).find((el) => el.tagName === "AF-PAGE") as (HTMLElement & { page?: PageConfig }) | undefined;
    if (this.paused || this.takeover || this.fixedPage || page?.page?.id !== this.currentPageId || !this.waitsForVideo(page?.page)) return;
    this.videoOver();
  };

  /** Das Video läuft noch: eine ganze Sendung darf länger als VIDEO_MAX_MS dauern – bleibt sie hängen, geht es nach einer halben Minute weiter */
  private onVideoAlive = (e: Event): void => {
    const page = (e.composedPath() as HTMLElement[]).find((el) => el.tagName === "AF-PAGE") as (HTMLElement & { page?: PageConfig }) | undefined;
    if (!this.paused && page?.page?.id === this.currentPageId) this.hold(30e3);
  };

  private videoOver(): void {
    clearTimeout(this.rotationTimer);
    this.next();
  }

  /** Aktuelle Seite noch einmal erscheinen lassen – Studio-Knopf „Bewegung abspielen“ */
  replay(): void {
    const page = this.layers.filter((l) => !l.leaving).at(-1)?.page;
    if (!page) return;
    const next = this.nextAt; // nur neu abspielen – der Takt der Liste läuft weiter
    void this.show(page, this.why);
    this.nextAt = next;
  }

  /** Weiterblättern in `ms` – merkt sich den Zeitpunkt für „Warum diese Seite?“ */
  private scheduleNext(ms: number): void {
    clearTimeout(this.rotationTimer);
    this.nextAt = Date.now() + ms;
    this.rotationTimer = window.setTimeout(() => {
      this.nextAt = 0;
      this.next();
    }, ms);
  }

  /** Warum ein Eintrag der Wiedergabeliste gerade nicht drankommt (null = er kommt) */
  private skipReason(item: PlaylistItem, i: number, now = new Date()): string | null {
    const d = this.display!;
    const page = this.pageById(item.page);
    if (!page) return t("die Seite gibt es nicht mehr");
    if (item.at?.length) return t("kommt nur um {times}", { times: item.at.join(", ") });
    if (item.follows) return t("kommt nur direkt nach „{page}“", { page: this.pageById(item.follows)?.name ?? item.follows });
    if (this.isHidden(page)) return t("privat");
    if (!this.pageAllowed(page)) return t("nicht „Für Kinder“");
    const where = { display: d.id, orientation: this.orient };
    const failed = [...(item.show_if ?? []), ...(page.show_if ?? [])].filter((c) => !checkCondition(this.hass, c, where));
    if (failed.length) {
      const names = failed.map((c: Condition) => ("entity" in c && c.entity ? nameOf(this.hass, c.entity) : c.condition === "time" ? t("Uhrzeit") : "")).filter(Boolean);
      return names.length ? t("Bedingung nicht erfüllt ({names})", { names: [...new Set(names)].join(", ") }) : t("Bedingung nicht erfüllt");
    }
    const rule = this.ruleReason(item, i, true, now);
    if (rule) return rule;
    return (this.passes.get(i) ?? 0) % (item.every ?? 1) ? t("nur jede {n}. Runde", { n: item.every! }) : null;
  }

  /** „Warum zeigt das Display das?“ – für das Schnellmenü und die Zustand-Seite im Studio */
  explain(now = Date.now()): string[] {
    const d = this.display;
    if (!d) return [];
    const cur = this.currentPageId;
    const tk = this.takeover;
    const resting = this.resting && !!d.presence?.entities?.length;
    const b = d.brightness;
    const lux = b?.entity ? parseFloat(this.hass?.states[b.entity]?.state ?? "") : NaN;
    const skipped =
      this.night || this.fixedPage || tk
        ? []
        : d.playlist.flatMap((item, i) => {
            if (item.page === cur) return [];
            const reason = this.skipReason(item, i, new Date(now));
            return reason ? [{ page: this.pageById(item.page)?.name ?? item.page, reason }] : [];
          });
    return explainLines({
      page: this.pageById(cur)?.name,
      why: this.why.page === cur ? this.why : { kind: "start" },
      moment: tk && tk.ev.id !== "__wake" ? { title: tk.ev.title || tk.ev.name || tk.ev.id, trigger: tk.ev.entity ? nameOf(this.hass, tk.ev.entity) : undefined } : undefined,
      paused: this.paused,
      guest: this.guest,
      kids: this.kids,
      night: this.night && d.night?.entity ? nameOf(this.hass, d.night.entity) : undefined,
      nextAt: this.nextAt,
      now,
      shade: this.screen.shade(),
      restingMin: resting ? Math.round((now - this.screen.lastPresent) / 60e3) : undefined,
      lux: Number.isFinite(lux) ? lux : undefined,
      offlineSince: this.link.since || undefined,
      skipped,
    });
  }

  /** Nächste sichtbare Seite der Wiedergabeliste – Seiten mit unerfüllter Bedingung werden übersprungen. */
  next(): void {
    this.step(1);
  }

  /** Vorherige sichtbare Seite (Pfeil links) */
  prev(): void {
    this.step(-1);
  }

  /** Mit den Pfeilen geblättert: die gewählte Seite bleibt so lange stehen, dann geht es automatisch weiter */
  browse(dir: 1 | -1): void {
    this.step(dir, MANUAL_HOLD_S);
  }

  private step(dir: 1 | -1, hold?: number): void {
    clearTimeout(this.rotationTimer);
    const d = this.display;
    if (!d || this.takeover) return;
    if (this.fixedPage) {
      const page = this.pageById(this.fixedPage);
      if (page) void this.show(page, { kind: "fixed" });
      return;
    }
    if (this.night) {
      const page = this.pageById(d.night?.page);
      void this.show(page && !this.isHidden(page) ? page : NIGHT_FALLBACK, { kind: "night" });
      return;
    }
    const rest = this.resting && d.presence?.idle === "page" ? this.pageById(d.presence.idle_page) : undefined;
    if (rest && !this.isHidden(rest)) {
      void this.show(rest, { kind: "rest" });
      return;
    }
    const list = d.playlist;
    const where = { display: d.id, orientation: this.orient };
    const fits = (item: (typeof list)[number], page?: PageConfig): page is PageConfig =>
      !!page && this.pageAllowed(page) && checkConditions(this.hass, item.show_if, where) && checkConditions(this.hass, page.show_if, where);
    const auto = dir > 0 && hold === undefined;
    if (auto && !this.paused && this.showSlot()) return;
    // Bilderrahmen: erst noch ein Foto auf derselben Seite
    const same = auto && !this.paused && this.photosLeft > 0 ? this.pageById(this.currentPageId) : undefined;
    if (same && this.pageAllowed(same) && checkConditions(this.hass, same.show_if, where)) {
      this.photosLeft--;
      void this.show(same, this.why);
      this.scheduleNext(this.pageMs(same, list[this.idx]?.page === same.id ? list[this.idx].duration : undefined));
      return;
    }
    // Paare: kam gerade Seite A, folgt jetzt der Eintrag „direkt nach A“ – die Runde läuft danach dort weiter, wo sie war
    const from = this.chainFrom;
    this.chainFrom = undefined;
    if (auto && from) {
      const j = list.findIndex((it, j) => it.follows === from && fits(it, this.pageById(it.page)) && !this.ruleReason(it, j, true));
      if (j >= 0) {
        const page = this.pageById(list[j].page)!;
        void this.show(page, { kind: "chain", detail: this.pageById(from)?.name ?? from });
        this.markShown(list[j], j);
        if (this.paused) this.pausedPage = page.id;
        else this.scheduleNext(this.pageMs(page, list[j].duration));
        return;
      }
    }
    // Relevanz (boost_if): eine gerade wichtige Seite kommt nach jeder anderen wieder – die Reihenfolge läuft dahinter weiter
    if (auto && !this.boosted) {
      const cur = this.currentPageId;
      const hit = list
        .map((item) => [item, this.pageById(item.page)] as const)
        .find(([item, page]) => page?.boost_if?.length && page.id !== cur && fits(item, page) && checkConditions(this.hass, page.boost_if, where));
      if (hit) {
        this.boosted = true;
        void this.show(hit[1]!, { kind: "boost" });
        if (this.paused) this.pausedPage = hit[1]!.id;
        else this.scheduleNext(this.pageMs(hit[1]!, hit[0].duration));
        return;
      }
    }
    this.boosted = false;
    for (let i = 0; i < list.length; i++) {
      this.idx = (((this.idx < 0 && dir < 0 ? 0 : this.idx) + dir) % list.length + list.length) % list.length;
      const item = list[this.idx];
      const page = this.pageById(item.page);
      // Feste Uhrzeiten kommen nur zu ihren Zeiten (checkSlots), Paare nur hinter ihrer Seite – nicht in der Runde
      if (item.at?.length || (auto && item.follows)) continue;
      // Wochentage gelten immer; Abstand, Tageslimit, „nur wenn neu“ und „jede N-te Runde“ nur von selbst (Blättern zeigt alles)
      if (fits(item, page) && !this.ruleReason(item, this.idx, auto)) {
        if (auto && (item.every ?? 1) > 1) {
          const n = this.passes.get(this.idx) ?? 0;
          this.passes.set(this.idx, n + 1);
          if (n % item.every! !== 0) continue;
        }
        if (auto) this.markShown(item, this.idx);
        void this.show(page, auto ? { kind: "list", detail: `${this.idx + 1}/${list.length}` } : { kind: "browse" }, dir < 0);
        if (this.paused) this.pausedPage = page.id;
        else this.scheduleNext(hold !== undefined ? hold * 1000 * this.speed : this.pageMs(page, item.duration));
        return;
      }
    }
    // Keine Seite erfüllt ihre Bedingung: in einer Minute erneut versuchen
    this.scheduleNext(60e3);
  }

  /** Welche Regel einen Eintrag aufhält (null = keine): Wochentag immer; Abstand, Tageslimit und „nur wenn neu“ nur, wenn er von selbst kommt */
  private ruleReason(item: PlaylistItem, i: number, auto: boolean, now = new Date()): string | null {
    if (item.weekdays?.length && !item.weekdays.includes(WEEKDAYS[now.getDay()]))
      return t("nur {days}", { days: weekdayNames(item.weekdays) });
    const page = auto ? this.pageById(item.page) : undefined;
    if (page && holidayPageIdle(this.hass, page)) return t("heute kein besonderer Tag");
    const s = auto ? this.shown.get(`${i}:${item.page}`) : undefined;
    if (!s) return null;
    if (item.gap && now.getTime() - s.last < item.gap * 60e3) return t("frühestens wieder um {time}", { time: fmtTime(new Date(s.last + item.gap * 60e3)) });
    if (item.per_day && s.day === now.toDateString() && s.count >= item.per_day) return t("heute schon {n}× gezeigt", { n: s.count });
    // fehlt die Entität, bremst die Regel nicht
    if (item.new_if && this.hass?.states[item.new_if] && s.seen === this.newSig(item.new_if)) return t("nichts Neues bei {entity}", { entity: nameOf(this.hass, item.new_if) });
    return null;
  }

  private newSig(id: string): string {
    const e = this.hass?.states[id];
    return e ? `${e.state}|${e.last_changed}` : "";
  }

  private markShown(item: PlaylistItem, i: number, now = new Date()): void {
    const key = `${i}:${item.page}`;
    const day = now.toDateString();
    const s = this.shown.get(key);
    this.shown.set(key, { last: now.getTime(), day, count: s?.day === day ? s.count + 1 : 1, seen: item.new_if ? this.newSig(item.new_if) : undefined });
    this.chainFrom = item.page;
  }

  /** Seiten zu festen Uhrzeiten: zur Minute schiebt sich die Seite dazwischen, danach läuft die Liste dort weiter */
  checkSlots(now = new Date()): void {
    const d = this.display;
    if (!d || this.preview || this.fixedPage || this.night || this.paused || this.takeover) return;
    const hm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const any = `*:${hm.slice(3)}`;
    const where = { display: d.id, orientation: this.orient };
    const due: typeof this.slotQueue = [];
    d.playlist.forEach((item, i) => {
      if (!item.at?.includes(hm) && !item.at?.includes(any)) return;
      const key = `${i}@${now.toDateString()} ${hm}`;
      const page = this.pageById(item.page);
      if (this.slotsDone.has(key) || !page || !this.pageAllowed(page) || this.ruleReason(item, i, true, now)) return;
      if (!checkConditions(this.hass, item.show_if, where) || !checkConditions(this.hass, page.show_if, where)) return;
      this.slotsDone.add(key);
      if (this.slotsDone.size > 200) this.slotsDone = new Set([...this.slotsDone].slice(-50));
      due.push({ item, i, hm });
    });
    // mehrere zur selben Zeit: nacheinander, jede mit ihrer eigenen Dauer
    if (!due.length) return;
    const waiting = this.slotQueue.length > 0;
    this.slotQueue.push(...due);
    if (!waiting) this.showSlot();
  }

  /** Nächste fällige Seite zu fester Uhrzeit zeigen (false = keine wartet mehr) */
  private showSlot(): boolean {
    for (let s = this.slotQueue.shift(); s; s = this.slotQueue.shift()) {
      const page = this.pageById(s.item.page);
      if (!page || !this.pageAllowed(page)) continue;
      this.markShown(s.item, s.i);
      void this.show(page, { kind: "slot", detail: s.hm });
      this.scheduleNext(this.pageMs(page, s.item.duration));
      return true;
    }
    return false;
  }

  /* ───────── Steuerung aus Home Assistant ───────── */

  /** Seite der gerade sichtbaren Ebene */
  /** Foto der gerade sichtbaren Seite (für „Look zum Foto“ im Studio) */
  get currentPhotoUrl(): string | undefined {
    return this.layers.filter((l) => !l.leaving).at(-1)?.photo?.url;
  }

  get currentPageId(): string | undefined {
    return this.layers.filter((l) => !l.leaving).at(-1)?.page.id;
  }

  /** Läuft gerade etwas, das ein Neuladen stören würde? */
  get busy(): boolean {
    return !!(this.alarm || this.pip || this.notice || this.takeover || this.media || this.controlOpen || this.popup || this.detail || this.tickerDetail || this.ask || this.talking);
  }

  /** Seite zeigen – für ihre normale Dauer, danach geht die Wiedergabeliste dort weiter (außer pausiert). voice: jemand hat danach gefragt */
  showPage(id: string, voice = false): void {
    const page = this.pageById(id);
    if (!page || !this.pageAllowed(page)) return;
    if (voice) {
      this.endVoice();
      this.wakeScreen();
    }
    this.closeDetail();
    clearTimeout(this.rotationTimer);
    clearTimeout(this.takeoverTimer);
    this.takeover = undefined;
    this.chainFrom = undefined;
    const list = this.display?.playlist ?? [];
    const i = list.findIndex((p) => p.page === id);
    if (i >= 0) this.idx = i;
    this.boosted = false;
    void this.show(page, { kind: "jump" });
    if (this.paused) this.pausedPage = id;
    else this.scheduleNext(this.pageMs(page, i >= 0 ? list[i].duration : undefined));
  }

  /** Gäste- und Kinder-Modus: private Seiten nie; im Kinder-Modus nur Seiten „Für Kinder“, falls es welche gibt */
  pageAllowed(page: PageConfig): boolean {
    if (this.isHidden(page)) return false;
    return !this.kids || page.kids === true || !this.config?.pages.some((p) => p.kids);
  }

  /** Privat und gerade Gäste oder Kinder da – gilt auch für Nacht- und Ruheseite, die sonst jeder sehen darf */
  private isHidden(page: PageConfig): boolean {
    return (this.guest || this.kids) && !!page.private;
  }

  /** Steht gerade eine Seite, die nicht mehr zu sehen sein darf (auch aus einem Moment), geht es gleich weiter */
  private leaveHidden(): void {
    const cur = this.pageById(this.currentPageId);
    if (!cur || this.fixedPage || this.pageAllowed(cur)) return;
    if (this.takeover) this.closeTakeover();
    else this.next();
  }

  /** Kinder-Modus an/aus (Befehl aus HA) */
  setKids(on: boolean): void {
    if (on === this.kids) return;
    this.kids = on;
    this.endVoice();
    this.pin.forget();
    this.closeDetail();
    if (this.ctx) this.ctx = { ...this.ctx, discreet: this.guest || this.kids };
    this.requestUpdate();
    this.leaveHidden();
  }

  /** Gäste-Modus an/aus (Befehl aus HA). Steht gerade eine private Seite, geht es gleich weiter. */
  setGuest(on: boolean): void {
    if (on === this.guest) return;
    this.guest = on;
    this.endVoice();
    this.pin.forget();
    this.closeDetail();
    if (this.ctx) this.ctx = { ...this.ctx, discreet: this.guest || this.kids };
    this.requestUpdate();
    this.leaveHidden();
  }

  /** Bleibt aus, solange alle weg sind: sonst leuchtete nach einem Hinweis eine schwarze Fläche weiter */
  private wakeScreen(): void {
    if (this.screen.wantsOff()) return;
    try {
      fully()?.turnScreenOn?.();
    } catch {
      /* kein Fully */
    }
  }

  /** Taste (Ereignisart „control“): blättern, anhalten oder zu einer Seite springen */
  private control(ev: EventConfig): void {
    const a = ev.action ?? "next";
    if (a === "next" || a === "prev") this.browse(a === "next" ? 1 : -1);
    else if (a === "pause") void this.togglePause();
    else if (a === "page" && ev.page) this.jumpTo(ev.page);
    this.wakeScreen();
  }

  /** Vom Display aus zu einer Seite (Kachel, Taste): darf sie gerade niemand sehen, sagt es ein Hinweis */
  private jumpTo(id: string): void {
    const page = this.pageById(id);
    if (page && !this.pageAllowed(page)) this.showToast(t("Diese Seite ist gerade ausgeblendet"));
    else this.showPage(id);
  }

  async togglePause(): Promise<void> {
    if (!this.hass || !this.display) return;
    await this.hass.callWS({ type: "ambiframe/display/pause", display_id: this.display.id, paused: !this.paused }).catch(() => undefined);
    this.showToast(this.paused ? t("Weiter geht's") : t("Angehalten"));
  }

  /** Pause: aktuelle Seite bleibt. Beim Fortsetzen läuft sie noch einmal ihre Dauer, dann geht es weiter. */
  setPaused(paused: boolean): void {
    if (paused === this.paused) return;
    this.paused = paused;
    this.requestUpdate(); // Schnellmenü zeigt „Anhalten“ bzw. „Weiter abspielen“
    clearTimeout(this.rotationTimer);
    if (paused) {
      this.pausedPage = this.currentPageId;
      return;
    }
    this.pausedPage = undefined;
    if (this.takeover || this.night || this.fixedPage) return;
    const page = this.pageById(this.currentPageId);
    const item = this.display?.playlist[this.idx];
    if (page) this.scheduleNext(this.pageMs(page, item?.page === page.id ? item.duration : undefined));
  }

  private pendingPhoto?: { photo: Photo; size: { w: number; h: number }; at: number };

  /** Fotos, die gerade zu sehen sind – für „nie wieder zeigen“ */
  get shownPhotos(): { id: string; url: string }[] {
    const photo = this.layers.filter((l) => !l.leaving).at(-1)?.photo;
    if (!photo || this.config?.photos?.hide === false) return [];
    const all = [photo, ...(photo.more ?? []), ...(photo.pair ? [{ id: photo.pairId, url: photo.pair }] : [])];
    return all.flatMap(({ id, url }) => (id ? [{ id, url }] : []));
  }

  async hidePhoto(id: string, on = true): Promise<void> {
    try {
      await this.hass?.callWS({ type: "ambiframe/photos/hide", photo: id, on });
      if (on) this.showToast(t("Dieses Foto kommt nicht mehr"), false, () => void this.hidePhoto(id, false));
      else this.showToast(t("Das Foto kommt wieder"));
    } catch (err) {
      this.showToast(t("Fehlgeschlagen: {error}", { error: errText(err) }), true);
    }
  }

  /** Von Home Assistant an alle Displays: ausgeblendet oder wieder erlaubt. Ist es gerade zu sehen, kommt sofort das nächste. */
  photoHidden(id: string, hidden: boolean): void {
    const top = this.layers.filter((l) => !l.leaving).at(-1);
    const seen = hidden && [top?.photo, ...(top?.photo?.more ?? [])].some((p) => p?.id === id || p?.pairId === id);
    this.photos.hide(id, hidden);
    if (hidden && this.pendingPhoto?.photo.id === id) this.pendingPhoto = undefined;
    if (!seen || !top) return;
    const until = this.nextAt; // der Takt der Liste läuft weiter, das neue Foto bekommt aber etwas Zeit
    void this.show(top.page, this.why);
    if (until) this.scheduleNext(Math.max(until - Date.now(), 10e3));
  }

  /** Nächstes Foto samt Größe; abgelaufene Adressen (z. B. iCloud) → Liste neu holen und einmal neu versuchen */
  private async loadPhoto(): Promise<{ photo: Photo; size: { w: number; h: number } } | null> {
    let photo = await this.photos.next();
    let size = photo ? await preload(photo.url) : null;
    if (photo && !size) {
      this.photos.reload();
      photo = await this.photos.next();
      size = photo ? await preload(photo.url) : null;
    }
    return photo && size ? { photo, size } : null;
  }

  private groupTurn = 0;
  /** Anzahl der zuletzt gezeigten Fotos bei „gemischt“ */
  private lastMix?: number;
  /** Zuletzt gewürfelter Rahmen (background.frame „mix“) */
  private lastLook?: PhotoLook;
  /** Zuletzt gewürfelte Anordnung (background.layout „mix“) */
  private lastLayout?: PageConfig["background"]["layout"];
  /** So viele Fotos zeigt die laufende Seite noch, bevor es weitergeht (background.photo_count) */
  private photosLeft = 0;

  /** Fotos einer Collage oder Dreierreihe, alle vorgeladen; lädt eines nicht, lieber ein einzelnes Foto */
  private async loadGroup(kind: "collage" | "row", n?: number): Promise<{ photo: Photo; size: { w: number; h: number } } | null> {
    const photos = await this.photos.group(kind, this.orient === "portrait", n);
    if (!photos) return null;
    const sizes = await Promise.all(photos.map((p) => preload(p.url)));
    if (sizes.some((s) => !s)) {
      this.photos.reload(); // Adressen abgelaufen (iCloud)
      return null;
    }
    const [first, ...more] = photos.map((p, i) => ({ ...p, ...sizes[i]! }));
    return { photo: { ...first, more, credit: photos.map((p) => p.credit).filter(Boolean).join(" · ") }, size: sizes[0]! };
  }

  /** Fotos einer Inszenierung: was nach 5 s nicht da ist oder nicht lädt, fällt weg – sind es zu wenige, schweben sie einzeln */
  private async loadScene(scene: Scene, page: PageConfig): Promise<{ photo: Photo; size: { w: number; h: number } } | null> {
    if (NEEDS[scene] === 1) return this.loadPhoto();
    const secs = this.nextAt ? (this.nextAt - Date.now()) / 1000 : page.duration;
    const photos = await this.photos.group(scene === "story" ? "day" : "collage", this.orient === "portrait", photosFor(scene, secs, page.background.pace, this.ctx?.lite));
    if (!photos) return this.loadPhoto(); // nur ein Foto im Album
    const late = new Promise<null>((r) => setTimeout(() => r(null), SCENE_PHOTOS_MS));
    const sizes = await Promise.all(photos.map((p) => Promise.race([preload(p.url), late])));
    const [first, ...more] = photos.flatMap((p, i) => (sizes[i] ? [{ ...p, ...sizes[i]! }] : []));
    if (!first) {
      this.photos.reload(); // Adressen abgelaufen (iCloud)
      return this.loadPhoto();
    }
    return { photo: { ...first, ...(more.length && { more }) }, size: { w: first.w, h: first.h } };
  }

  private quizTurn = 0;
  /** Foto-Rätsel: erstmals beim zweiten Foto, dann jedes n-te; in der Vorschau immer, nachts und beim Start nie */
  private async loadQuiz(page: PageConfig): Promise<{ photo: Photo; size: { w: number; h: number } } | null> {
    const { quiz, quiz_every } = page.background;
    if (!quiz || page.palette === "night" || (!this.preview && !this.layers.length)) return null;
    const every = Math.max(1, Number(quiz_every ?? 4));
    if (!this.preview && this.quizTurn++ % every !== 1 % every) return null;
    const secs = this.nextAt ? (this.nextAt - Date.now()) / 1000 : page.duration;
    const photo = await this.photos.quiz(quiz, Math.round(Math.min(25, Math.max(8, secs * 0.55))));
    if (!photo && this.preview) this.showToast(t("Foto-Rätsel: Dafür braucht es Fotos mit Datum oder Ort aus mindestens drei Jahren oder Orten"));
    const size = photo ? await preload(photo.url) : null;
    if (!photo || !size) return null;
    if (this.nextAt && secs < 18) this.scheduleNext(18e3); // Zeit zum Raten und zum Ansehen der Auflösung
    return { photo, size };
  }

  private async show(page: PageConfig, why: Why, back = false): Promise<void> {
    let layout = page.background?.type === "photo" ? layoutFor(page.background, this.lastLayout) : undefined;
    let scene = isScene(layout) ? layout : undefined;
    if (page.id !== this.currentPageId) this.photosLeft = page.background?.type === "photo" && !scene ? (page.background.photo_count ?? 1) - 1 : 0;
    this.why = { ...why, page: page.id, at: Date.now() };
    this.nextAt = 0;
    const key = ++this.layerSeq;
    const tiles = [...(page.widgets ?? []), ...this.fixedTiles].map((w) => w.type);
    if (this.farView && this.farMainOf(page)) tiles.push("important");
    void loadTiles(tiles); // schon während das Foto lädt
    let photo: Photo | null = null;
    if (page.background?.type === "photo") {
      const quiz = await this.loadQuiz(page);
      if (key !== this.layerSeq) return;
      if (quiz) layout = scene = undefined;
      // Collage und Dreierreihe: jedes dritte Mal, dazwischen einzelne Fotos – sonst ist ein kleines Album schnell durch
      // (group_every 0 = gemischt: mal eines, mal zwei, mal mehr)
      const many = layout === "collage" || layout === "row";
      const every = page.background.layout === "mix" ? 1 : (page.background.group_every ?? 3);
      const n = many && !every && !this.preview && this.layers.length ? (this.lastMix = mixCount(this.lastMix)) : undefined;
      const first3 = many && (this.preview || (!!this.layers.length && (n ? n > 1 : this.groupTurn++ % every === 0)));
      // zurückgelegtes Foto nur kurz gültig (iCloud-Adressen laufen ab)
      // Inszenierung: nicht beim ersten Start (dort zählt das erste Bild), in der Vorschau immer
      const group = scene && (this.preview || this.layers.length) ? await this.loadScene(scene, page) : first3 ? await this.loadGroup(layout as "collage" | "row", n) : null;
      if (key !== this.layerSeq) return;
      const pending = this.pendingPhoto && Date.now() - this.pendingPhoto.at < 5 * 60e3 ? this.pendingPhoto : undefined;
      const load = quiz || group ? Promise.resolve(quiz ?? group) : pending ? Promise.resolve(pending) : this.loadPhoto();
      // Erster Start: nicht schwarz auf ein langsames Foto warten – erst Uhr und Kacheln, das Foto blendet danach ein
      const wait = this.layers.length ? undefined : new Promise<"late">((r) => setTimeout(() => r("late"), FIRST_PHOTO_MS));
      const first = await (wait ? Promise.race([load, wait]) : load);
      if (first === "late")
        void load.then((late) => {
          if (!late || key !== this.layerSeq) return;
          this.pendingPhoto = { ...late, at: Date.now() };
          const next = this.nextAt; // der Takt der Liste läuft weiter
          void this.show(page, why);
          this.nextAt = next;
        });
      const got = first === "late" ? null : first;
      if (!group && !quiz) this.pendingPhoto = undefined;
      const look = got && layout && !scene && page.background.frame === "mix" ? (this.lastLook = mixFrame(layout, this.lastLook)) : undefined;
      if (got) this.lastLayout = layout;
      photo = got && { ...got.photo, ...got.size, look, layout };
      if (photo && scene) photo.scene = (photo.more?.length ?? 0) + 1 >= NEEDS[scene] ? scene : "float";
      const mode = this.config?.photos?.portrait ?? "pair";
      const r = this.getBoundingClientRect();
      if (got && photo && !group && !scene && layout !== "mat" && (!look || look === "full") && mode !== "fill" && tallPhoto(got.size) && r.width > r.height) {
        const second = mode === "pair" && !quiz ? await this.loadPhoto() : null;
        if (second && tallPhoto(second.size) && second.photo.url !== photo.url) {
          photo = { ...photo, pair: second.photo.url, pairId: second.photo.id, credit: [photo.credit, second.photo.credit].filter(Boolean).join(" · ") };
        } else {
          // Querformat-Foto kommt beim nächsten Mal dran, statt verloren zu gehen
          if (!quiz) this.pendingPhoto = second && second.photo.url !== photo.url ? { ...second, at: Date.now() } : undefined;
          photo = { ...photo, fit: true };
        }
      }
    }
    // Kacheln dieser Seite erst holen, sonst stünde sie kurz halb leer da – aber nie lange darauf warten
    if (!tilesReady(tiles)) await Promise.race([loadTiles(tiles), new Promise((r) => setTimeout(r, FIRST_TILES_MS))]);
    // „Infos dort, wo das Foto ruhig ist“: Foto vorher ausmessen, damit die Kacheln gleich richtig stehen statt zu springen
    // höchstens 1,2 s warten (fremde Fotos lädt das Messen mit CORS neu) – sonst rückt der Block erst danach
    if (photo && page.background?.smart_place) await Promise.race([loadLuma(photo.url), new Promise((r) => setTimeout(r, 1200))]);
    if (key !== this.layerSeq) return; // inzwischen überholt
    // mehrere Bilder brauchen mehr Zeit zum Anschauen (Inszenierungen teilen sich die Zeit selbst ein)
    if (photo?.more && !scene && this.nextAt) this.scheduleNext((this.nextAt - Date.now()) * 1.5);
    const trans = this.transitionFor(page);
    const prev = this.layers.filter((l) => !l.leaving).at(-1);
    // aus oder in eine Fernansicht bleibt nichts stehen – dort gibt es die Kacheln nicht
    const far = (p: PageConfig, key?: number) => this.farView && this.near !== key && !!this.farMainOf(p);
    const same = prev && !far(prev.page, prev.key) && !far(page) && ["fade", "blur", "morph"].includes(trans.type) && trans.duration ? staying(prev.page, page, this.orient, trans.type === "morph") : undefined;
    const from = trans.type === "morph" && same && prev ? this.boxesOf(prev.key, same.pairs) : undefined;
    // Gleicher Hintergrund, oder vorher ein Bild: Er steht schon, nur der Inhalt wechselt. Ein anderer kommt mit der Seite und bleibt danach stehen
    const ground = groundOf(page);
    const bare = !!ground && (!prev?.bare || JSON.stringify(ground) === JSON.stringify(this.ground));
    if (bare) this.ground = ground;
    // Bewegung erst, wenn die neue Seite weitgehend zu sehen ist – sonst ist sie vorbei, bevor man sie sieht
    // die neue Seite blendet von 38 % bis 100 % des Wechsels ein – bei 62 % ist sie etwa zur Hälfte da
    // aufgedeckte Seiten (Vorhang, Lichtkante, Kreis) zeigen ihre Karten sofort – sonst deckt der Wechsel eine leere Fläche auf
    const share = ["curtain", "light", "circle"].includes(trans.type) ? 0 : bare || ["depth", "morph", "cascade"].includes(trans.type) ? 0.24 : 0.62;
    const delay = Math.round(trans.duration * share * 100) / 100;
    if (photo?.scene) photo.secs = Math.max(8, (this.nextAt ? (this.nextAt - Date.now()) / 1000 : page.duration) - delay);
    const layer: Layer = { key, page, photo, leaving: false, trans, delay, at: performance.now() + delay * 1000, back, keep: same?.next, from, bare };
    if (prev) this.changedAt = Date.now();
    this.smooth.watch();
    this.layers = [...this.layers.filter((l) => !l.leaving).map((l) => ({ ...l, leaving: true, trans, back, keep: l === prev ? same?.prev : undefined, reveal: bare })), layer];
    window.setTimeout(() => {
      // >=: wurde inzwischen weitergeblättert, geht diese Seite selbst gerade – sie bleibt liegen, bis die nächste sie verdeckt
      const rest = this.layers.filter((l) => !l.leaving || l.key >= key);
      // aus der Ebene gelesen: Die Seite kann sich während des Wechsels geändert haben (Studio-Vorschau)
      const settled = rest.length === 1 && rest[0].key === key ? groundOf(rest[0].page) : undefined;
      if (settled) this.ground = settled;
      this.layers = settled ? [{ ...rest[0], bare: true }] : rest;
    }, trans.duration * 1000 + 150);
    // Wenn alles steht: später erscheinende Balken (Daten kommen nach) warten nicht mehr auf den Seitenwechsel
    window.setTimeout(() => {
      this.layers = this.layers.map((l) => (l.key === key ? { ...l, delay: 0 } : l));
    }, delay * 1000 + 8000);
    if (!this.preview && this.tilesFor !== this.config) {
      this.tilesFor = this.config;
      window.setTimeout(() => void this.loadRest(), REST_TILES_MS);
    }
    // Für HA (Entität „Seite“) und den Herzschlag
    this.dispatchEvent(new CustomEvent("af-page", { detail: page.id, bubbles: true, composed: true }));
  }

  private tilesFor?: AmbiframeConfig;
  /** Wenn die erste Seite steht: Kacheln der übrigen Seiten nacheinander holen – dann wartet kein Wechsel, auch ohne Verbindung */
  private async loadRest(): Promise<void> {
    const c = this.config;
    const types = new Set((c?.pages ?? []).flatMap((p) => (p.widgets ?? []).map((w) => w.type)));
    if (c?.design.news_band?.enabled) types.add("news");
    if (this.eventsForDisplay().some((ev) => ev.kind === "media")) types.add("media");
    if (this.farView) types.add("important");
    for (const type of types) await loadTiles([type]);
  }

  /** Wo die Kacheln der gezeigten Seite gerade stehen: neue Kachel → Platz ihrer Vorgängerin */
  private boxesOf(key: number, pairs: Map<string, string>): Map<string, Box> {
    const old = [...this.renderRoot.querySelectorAll<AfPage>("af-page")].find((p) => Number(p.dataset.key) === key);
    const boxes = new Map<string, Box>();
    for (const [next, prev] of pairs) {
      const el = old?.renderRoot.querySelector<HTMLElement>(`.cell[data-widget="${CSS.escape(prev)}"]`);
      if (el) boxes.set(next, { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
    }
    return boxes;
  }

  /* ───────── Ereignisse ───────── */

  eventsForDisplay(): EventConfig[] {
    const d = this.display;
    if (!d || !this.config) return [];
    return this.config.events.filter(
      (ev) => ev.enabled !== false && (d.events === "all" || d.events.includes(ev.id)) && (!ev.displays || ev.displays.includes(d.id)),
    );
  }

  private processChanges(old: Hass, nu: Hass): void {
    // Vorschauen mit fester Seite (Stil-Kacheln, Seiten-Editor) reagieren nicht auf echte Ereignisse
    if (this.fixedPage) return;
    for (const ev of this.eventsForDisplay()) {
      for (const id of triggersOf(ev)) {
        const o = old.states[id];
        const n = nu.states[id];
        if (ev.kind === "media") {
          // Neuer Titel oder Wiedergabe gestartet
          const key = mediaKey(n);
          if (key && key !== mediaKey(o)) this.fire(ev, o, n);
          continue;
        }
        if (!o || !n || o.state === n.state) continue;
        // HA startet gerade neu: „nicht verfügbar → an“ ist kein neues Ereignis
        if (this.link.holdUntil > Date.now() && (o.state === "unavailable" || o.state === "unknown")) continue;
        if (triggered(ev, o, n)) {
          this.fire(ev, o, n);
          continue;
        }
        // „Jede Änderung“ ist ein Moment, kein Zustand – Ende nur über Dauer oder Antippen
        if (ev.to === "*") continue;
        // Gerät läuft wieder → Erinnerung erledigt (abschaltbar)
        if (ev.kind === "info" && ev.from && n.state === ev.from && ev.reminder_clear !== false) this.removeChip(ev.id);
        // Klingel vorbei → noch kurz stehen lassen
        // Dringendes wartet auf eine Antwort, auch wenn der Melder schon wieder ruhig ist
        if (this.alarm?.ev.id === ev.id && n.state !== ev.to && !this.alarm.closed && (ev.hold_after !== undefined || this.moments.lookFor(ev) !== "urgent")) this.holdAlarm();
        // Melder wieder aus → Ende der Ereignis-Seite neu berechnen
        if (this.takeover?.ev.id === ev.id && n.state !== ev.to) this.checkTakeover();
      }
    }
    const textId = this.pip?.ev.text;
    if (this.pip && textId && nu.states[textId] !== old.states[textId]) {
      const text = this.eventText(this.pip.ev, nu);
      if (text) this.pip = { ...this.pip, text };
    }
  }

  /** Ereignis auslösen. Im Editor über testEvent() mit Beispieldaten. */
  fire(ev: EventConfig, o?: HassEntity, n?: HassEntity): void {
    // Bedingungen zum Zeitpunkt des Auslösens
    if (ev.only_home && !Object.values(this.hass?.states ?? {}).some((s) => s.entity_id.startsWith("person.") && s.state === "home")) return;
    if (!checkConditions(this.hass, ev.show_if, { display: this.display?.id, orientation: this.orient })) return;
    if (ev.kind === "control") return this.control(ev);
    // Mehrere Displays: nur wo jemand ist, oder nacheinander durchs Haus
    const delay = this.preview ? 0 : spreadDelay(this.config, this.display?.id, ev, this.hass);
    if (delay === null) return;
    if (delay > 0) {
      const from = Date.now();
      // inzwischen anderswo erledigt: hier gar nicht erst zeigen
      window.setTimeout(() => (this.doneAt.get(ev.id) ?? 0) < from && this.fire({ ...ev, target: "all" }, o, n), delay * 1000 * this.speed);
      return;
    }
    // Gäste-Modus: auch Momente holen keine private Seite
    if (ev.kind === "page" && ev.page && this.pageById(ev.page) && !this.pageAllowed(this.pageById(ev.page)!)) return;
    // Kinder-Modus: Kamera-Momente nur, wenn so eingestellt – die Klingel (alarm) bleibt
    if (this.kids && (ev.kids ?? ev.kind !== "live") === false) return;
    const quiet = this.inQuiet(ev);
    if (quiet && ev.quiet_action === "skip") return;
    const allowedAtNight = ev.at_night ?? ev.kind === "alarm";
    if (this.night && !allowedAtNight) {
      if (ev.kind === "info") {
        this.addChip(ev, new Date());
        this.notices.remember(ev);
      }
      return;
    }
    // Kamera auf diesem Gerät für eine Weile ausgeblendet: kein Bild, kein Ton, kein Wecken
    if (ev.kind === "live" && this.snoozed(ev.id)) return;
    if (ev.kind !== "media") this.notices.remember(ev);
    if (ev.sound && ev.kind !== "media" && !quiet && !this.displayMuted()) this.ring(ev);
    if (ev.kind === "media") {
      // Liedwechsel weckt den Bildschirm nicht; die Mini-Karte steht ohnehin, solange etwas läuft
      if (n && (ev.style !== "mini" || ev.mini_full)) this.music.queue(ev, n.entity_id);
      return;
    }
    this.screen.wakeUp();
    if ((ev.kind === "alarm" || ev.kind === "live") && ev.camera && !(this.pip?.ev.id === ev.id || this.alarm?.ev.id === ev.id)) this.fetchPoster(ev);
    if (ev.kind === "alarm") {
      this.openAlarm(ev);
    } else if (ev.kind === "live") {
      const running = this.pip?.ev.id === ev.id;
      const last = this.lastFired.get(ev.id) ?? 0;
      if (!running && ev.cooldown && Date.now() - last < ev.cooldown * 1000) return;
      this.lastFired.set(ev.id, Date.now());
      this.openPip(ev);
    } else if (ev.kind === "page") {
      if (!this.openTakeover(ev)) return;
    } else if (ev.kind === "effect") {
      this.openEffect(ev);
    } else {
      const at = n ? new Date(n.last_changed) : new Date();
      const dur = o && n && endsRun(ev) ? at.getTime() - new Date(o.last_changed).getTime() : undefined;
      const cost = ev.cost ? parseFloat(this.hass?.states[ev.cost]?.state ?? "") : NaN;
      this.openNotice(ev, at, dur, Number.isFinite(cost) && cost > 0 ? cost : null);
    }
    this.wakeScreen();
  }

  /** Zusatztext eines Ereignisses: Zustand oder Attribut einer Entität (z. B. KI-Beschreibung, NINA-Überschrift). */
  eventText(ev: EventConfig, hass = this.hass): string {
    if (ev.message) return ev.message;
    if (!ev.text) return "";
    const s = hass?.states[ev.text];
    const v = ev.text_attribute ? s?.attributes[ev.text_attribute] : s?.state;
    return v == null || v === "unknown" || v === "unavailable" ? "" : String(v);
  }

  /** Liegt jetzt in der Ruhezeit des Ereignisses? */
  inQuiet(ev: EventConfig): boolean {
    return !!(ev.quiet?.after || ev.quiet?.before) && checkCondition(this.hass, { condition: "time", after: ev.quiet.after, before: ev.quiet.before });
  }

  /** Display stumm oder in seiner Ruhezeit? */
  private displayMuted(): boolean {
    if (Date.now() < this.muteUntil) return true;
    const s = this.display?.sound;
    if (!s) return false;
    if (s.mute) return true;
    return !!(s.quiet?.after || s.quiet?.before) && checkCondition(this.hass, { condition: "time", after: s.quiet.after, before: s.quiet.before });
  }

  /** Lautstärke: die des Ereignisses, skaliert mit der des Displays */
  private volumeFor(ev: Pick<EventConfig, "volume">): number {
    return ((ev.volume ?? 70) * (this.display?.sound?.volume ?? 100)) / 100;
  }

  /** Ist die Einblendung dieses Ereignisses noch zu sehen? (Wiederholen „bis angetippt“) */
  private showing(ev: EventConfig): boolean {
    return [this.alarm?.ev, this.pip?.ev, this.notice?.ev, this.takeover?.ev].some((x) => x?.id === ev.id);
  }

  /**
   * Ton zum Ereignis. Wiederholen (sound_repeat): einmal, n-mal oder „loop“ – solange die Einblendung offen ist,
   * höchstens 2 min; Abstand sound_interval (4 s). Ohne Angabe wiederholt sich nur der Ton „alarm“ beim Vollbild-Alarm.
   */
  private ring(ev: EventConfig): void {
    clearInterval(this.ringTimer);
    this.ringFor = ev.id;
    const play = (): void => void playSound(ev.sound!, this.volumeFor(ev), { hass: this.hass, library: this.config?.sounds });
    play();
    const repeat = ev.sound_repeat ?? (ev.sound === "alarm" && ev.kind === "alarm" ? "loop" : "once");
    if (repeat === "once") return;
    let left = repeat === "loop" ? Infinity : Number(repeat) - 1;
    const until = Date.now() + 120e3;
    this.ringTimer = window.setInterval(
      () => {
        if (left <= 0 || Date.now() > until || (repeat === "loop" && !this.showing(ev))) {
          clearInterval(this.ringTimer);
          return;
        }
        left -= 1;
        play();
      },
      (ev.sound_interval ?? 4) * 1000,
    );
  }

  /** Moment sofort zeigen, ohne Bedingungen, Nacht oder Ruhezeit: per ID (Vorschau) oder als Entwurf aus dem Studio */
  testEvent(event: string | EventConfig): void {
    const ev = typeof event === "string" ? this.config?.events.find((e) => e.id === event) : event;
    if (!ev) return;
    if (ev.kind === "control") return this.control(ev);
    if (ev.sound && ev.kind !== "media") this.ring(ev);
    if (ev.kind === "info") {
      this.closePip(); // Ausprobieren zeigt sofort etwas
      this.openNotice(ev, new Date(), endsRun(ev) ? 102 * 60e3 : undefined, ev.cost ? 0.63 : null);
    }
    else if (ev.kind === "live") this.openPip(ev);
    else if (ev.kind === "page") this.openTakeover(ev, true);
    else if (ev.kind === "effect") this.openEffect(ev);
    else if (ev.kind === "media") {
      const playing = triggersOf(ev).find((id) => mediaKey(this.hass?.states[id]));
      void this.music.open(ev, playing ?? triggersOf(ev)[0] ?? "media_player.demo", { force: true, demo: !playing });
    } else this.openAlarm(ev);
  }

  /** Anlass: Konfetti, Feuerwerk, Herzen … für eine Weile über allem, auf Wunsch mit großem Titel */
  private openEffect(ev: EventConfig): void {
    if (this.eink && (!ev.title || this.moments.lookFor(ev) === "classic")) return; // Konfetti & Co. nur als Bewegung sinnvoll
    clearTimeout(this.effectTimer);
    this.effect = { ev, at: new Date(), seq: ++this.seq };
    this.effectTimer = window.setTimeout(() => {
      this.effect = undefined;
      this.requestUpdate();
    }, this.secs(ev.duration ?? 30) * 1000);
    this.requestUpdate();
  }

  /* ───────── Echter Zustand: Tor zu, Fenster zu, Licht aus ───────── */

  /** Was gerade offen ist und um das es im Moment geht */
  private openThings(ev: EventConfig): string[] {
    return subjectsOf(ev, this.moments.motif(ev), this.hass).filter((id) => stillOpen([id], this.hass));
  }

  private checkClosed(): void {
    const shut = (x?: { subj?: string[]; closed?: boolean }) => !!x?.subj?.length && !x.closed && !stillOpen(x.subj, this.hass);
    if (this.chips.some(shut)) this.chips = this.chips.filter((c) => !shut(c));
    const n = this.notice;
    if (n && shut(n)) {
      clearTimeout(this.waitTimer);
      clearTimeout(this.noticeTimer);
      this.notice = { ...n, closed: true, wait: undefined, failed: false, later: false };
      this.noticeTimer = window.setTimeout(() => this.nextNotice(), 4000);
    }
    const a = this.alarm;
    if (a && shut(a)) {
      this.alarm = { ...a, closed: true };
      clearTimeout(this.alarmTimer);
      this.alarmTimer = window.setTimeout(() => this.closeAlarm(), 4000);
    }
  }

  /** Dieser Hinweis ist erledigt – was darunter noch offen war, kommt nach vorn */
  private nextNotice(): void {
    const rest = this.notice?.earlier ?? [];
    this.closeNotice();
    for (const x of [...rest].reverse()) this.openNotice(x.ev, x.at);
  }

  /** Gedrückt: Tore und Rollläden brauchen eine Weile. Rührt sich nichts, kommt der Knopf mit einem ehrlichen Satz zurück */
  private waitForDevice(): void {
    clearTimeout(this.waitTimer);
    this.waitTimer = window.setTimeout(() => {
      const n = this.notice;
      if (!n?.wait || n.closed) return;
      const moving = n.subj?.some((id) => /^(clos|open|lock|unlock)ing$/.test(this.hass?.states[id]?.state ?? ""));
      if (moving && Date.now() - n.wait < 90e3) return this.waitForDevice();
      this.notice = { ...n, wait: undefined, failed: true };
      this.extendNotice(30);
    }, 12e3);
  }
  private waitTimer?: number;

  /** Der Hinweis wird gerade benutzt: mindestens noch so lange stehen lassen */
  private extendNotice(secs: number): void {
    clearTimeout(this.noticeTimer);
    this.noticeTimer = window.setTimeout(() => this.leaveNotice(), Math.max(3, secs) * 1000);
  }

  secs(base: number): number {
    return Math.max(3, base * this.speed);
  }

  /** Vorschaubild je Moment: das eine Standbild, das HA für „Wer war an der Tür?“ holt – alle Displays zeigen dasselbe */
  camPoster = new Map<string, string>();

  /** Kamera nicht von jedem Display aus wecken: auf das Standbild von HA warten (entsteht kurz nach dem Auslösen) */
  private fetchPoster(ev: EventConfig): void {
    if (!ev.camera || !this.hass?.callWS) return;
    this.camPoster.delete(ev.id);
    const since = Date.now() - 70e3; // HA nimmt höchstens ein Bild je Minute – ein eben gemachtes gilt noch
    // Bis das eigene Bild da ist, gilt ein ganz frisches eines anderen Moments derselben Kamera (Bewegung kurz vor dem Klingeln)
    const fresh = Date.now() - 30e3;
    const look = async (left: number) => {
      let own = false;
      try {
        const list = await this.hass!.callWS<{ event: string; camera?: string; at: string; url: string }[]>({ type: "ambiframe/doorlog" });
        const mine = list.find((e) => e.event === ev.id && Date.parse(e.at) >= since);
        const hit = mine ?? list.find((e) => e.camera === ev.camera && Date.parse(e.at) >= fresh);
        own = !!mine;
        if (hit && (mine || !this.camPoster.has(ev.id))) {
          this.camPoster.set(ev.id, hit.url);
          this.requestUpdate();
        }
      } catch {
        // kurz keine Verbindung: gleich noch einmal; ohne Verlauf kommt der Stream trotzdem
      }
      // Akku-Kameras brauchen zum Aufwachen auch mal 10 s – gefragt wird nur HA, nicht die Kamera
      if (!own && left > 0) window.setTimeout(() => void look(left - 1), 1000);
    };
    window.setTimeout(() => void look(19), 500);
  }

  /** Dringendes, das noch niemand gesehen hat, während die Klingel darüber liegt – kommt danach wieder */
  private below: { ev: EventConfig; at: Date }[] = [];

  private openAlarm(ev: EventConfig, at = new Date()): void {
    // Dringend bleibt, bis jemand reagiert: höchstens 10 min, danach als Erinnerung; Fernseher ohne Bedienung 2 min
    const secs = this.secs(ev.max ?? (this.moments.lookFor(ev) === "urgent" && !this.viewOnly ? 600 : 120));
    const old = this.alarm;
    this.below = this.below.filter((x) => x.ev.id !== ev.id);
    if (old && old.ev.id !== ev.id && !old.closed && this.moments.lookFor(old.ev) === "urgent") this.below = [...this.below, { ev: old.ev, at: old.at }].slice(-5);
    this.closeDetail(); // die Klingel geht vor, und die Kamera hat dann nur eine Verbindung
    this.changedAt = Date.now();
    this.alarm = { ev, at, secs, seq: ++this.seq, subj: this.openThings(ev) };
    this.closePip();
    this.music.close();
    // Nichts darf über der Klingel liegen oder ihr Antippen abfangen
    this.quickMenu.close();
    this.closePopup();
    this.closeTickerDetail();
    if (this.notices.open) this.openHistory(false);
    this.ask?.answer(false);
    this.parkNotice();
    clearTimeout(this.alarmTimer);
    this.alarmTimer = window.setTimeout(() => this.missAlarm(), secs * 1000);
  }

  private holdAlarm(): void {
    if (!this.alarm) return;
    const secs = this.secs(this.alarm.ev.hold_after ?? 30);
    this.alarm = { ...this.alarm, secs, seq: ++this.seq };
    clearTimeout(this.alarmTimer);
    this.alarmTimer = window.setTimeout(() => this.closeAlarm(), secs * 1000);
  }

  /** Niemand hat reagiert: Dringendes bleibt als Erinnerung stehen */
  private missAlarm(): void {
    if (this.alarm && this.moments.lookFor(this.alarm.ev) === "urgent") this.addChip(this.alarm.ev, this.alarm.at);
    this.closeAlarm();
  }

  private closeAlarm(): void {
    clearTimeout(this.alarmTimer);
    // Wiederholter Ton gehört zu diesem Alarm: mit dem Antippen/Schließen verstummen
    if (this.alarm && this.ringFor === this.alarm.ev.id && (this.alarm.ev.sound_repeat ?? (this.alarm.ev.sound === "alarm" ? "loop" : "once")) !== "once") {
      clearInterval(this.ringTimer);
      stopSound();
    }
    this.alarm = undefined;
    const next = this.below.pop();
    if (next) return this.openAlarm(next.ev, next.at);
    this.showParked();
  }

  private openPip(ev: EventConfig): void {
    if (this.alarm || (this.notice && !this.notice.closed && this.moments.lookFor(this.notice.ev) === "urgent")) return; // Vollbild und Dringendes haben Vorrang
    if (this.media?.style === "card") this.music.close(); // gleicher Platz – die Kamera gewinnt
    this.parkNotice(); // immer nur ein Moment: der Hinweis kommt nach der Kamera
    const secs = this.secs(ev.duration ?? 30);
    const keepText = this.pip?.ev.id === ev.id ? this.pip.text : (ev.text_attribute && this.eventText(ev)) || t("Bewegung erkannt");
    // Läuft dieselbe Kamera schon im Vollbild, bleibt sie dort (mit ihrer eigenen Dauer)
    // Andere Kamera läuft schon: nicht umspringen – beide Streams nebeneinander, Zeit neu ab der letzten Meldung
    if (this.pip && this.pip.ev.id !== ev.id && this.pip.ev.kind === "live") {
      this.pip = { ...this.pip, ...pipCameras(this.pip, ev) };
      if (!this.pip.full && (ev.both_full || this.pip.ev.both_full)) return this.fullPip(ev.duration ?? 30);
      if (!this.pip.full) {
        clearTimeout(this.pipTimer);
        this.pipTimer = window.setTimeout(() => this.closePip(), secs * 1000);
      }
      return;
    }
    if (this.pip?.full && this.pip.ev.id === ev.id) {
      this.pip = { ...this.pip, text: keepText };
      return;
    }
    this.pip = { ev, at: new Date(), secs, seq: ++this.seq, text: keepText, also: this.pip?.ev.id === ev.id ? this.pip.also : undefined };
    clearTimeout(this.pipTimer);
    if (ev.open_full) return this.fullPip();
    this.pipTimer = window.setTimeout(() => this.closePip(), secs * 1000);
  }

  /** Kamera im Vollbild – bis full_duration abläuft oder man sie schließt; danach zurück zu Ambiframe */
  private fullPip(fallback = 0): void {
    const p = this.pip;
    if (!p) return;
    // Von selbst geöffnet (zwei Kameras): ohne eigene Vollbild-Dauer nach der normalen Dauer zurück, nicht endlos
    const limit = Number(p.ev.full_duration) || fallback;
    const secs = limit > 0 ? this.secs(limit) : 0;
    this.pip = { ...p, full: true, secs, seq: ++this.seq };
    clearTimeout(this.pipTimer);
    if (secs) this.pipTimer = window.setTimeout(() => this.closePip(), secs * 1000);
  }

  private closePip(): void {
    clearTimeout(this.pipTimer);
    this.pip = undefined;
    this.showParked();
  }

  /** Hinweise, die warten, bis Klingel oder Kamera weg sind – ihre Zeit läuft erst, wenn man sie sieht */
  private parked: Parameters<typeof this.openNotice>[] = [];

  private park(...args: Parameters<typeof this.openNotice>): void {
    this.parked = [...this.parked.filter(([ev]) => ev.id !== args[0].id), args];
  }

  private parkNotice(): void {
    const n = this.notice;
    if (!n) return;
    for (const x of [...(n.earlier ?? [])].reverse()) this.park(x.ev, x.at);
    this.park(n.ev, n.at, n.duration, n.cost);
    this.closeNotice();
  }

  private showParked(): void {
    if (this.alarm || this.pip || !this.parked.length) return;
    const list = this.parked;
    this.parked = [];
    // ohne Stapeln wäre nur der letzte zu sehen – die anderen bleiben als Erinnerung
    const all = this.config?.design.moments?.stack !== false;
    list.forEach((args, i) => (all || i === list.length - 1 ? this.openNotice(...args) : this.addChip(args[0], args[1])));
  }

  private openNotice(ev: EventConfig, at: Date, dur?: number, cost?: number | null): void {
    if (this.alarm || this.pip) return this.park(ev, at, dur, cost);
    const look = this.moments.lookFor(ev);
    // Bleibt danach eine Erinnerung stehen, genügt ein kurzer großer Auftritt
    const stays = ev.reminder !== "off" && this.display?.reminders !== false;
    const base = look === "stage" ? (stays ? stageSecs(this.eventText(ev)) : 60) : look === "edge" ? 20 : look === "urgent" ? (this.viewOnly ? 120 : 600) : 60;
    const secs = this.secs(ev.duration ?? base);
    // Stapeln: ein noch offener Hinweis wird nicht verdrängt, sondern rutscht als Zeile unter den neuen
    const prev = this.notice;
    const earlier =
      prev && this.config?.design.moments?.stack !== false
        ? [{ ev: prev.ev, at: prev.at }, ...(prev.earlier ?? [])].filter((x) => x.ev.id !== ev.id).slice(0, 5)
        : [];
    // Dringendes bleibt vorn, bis jemand reagiert – Neues reiht sich darunter ein
    if (prev && prev.ev.id !== ev.id && !prev.closed && look !== "urgent" && this.moments.lookFor(prev.ev) === "urgent") {
      this.notice = { ...prev, earlier: [{ ev, at }, ...(prev.earlier ?? []).filter((x) => x.ev.id !== ev.id)].slice(0, 5) };
      return;
    }
    if (look === "edge" && this.media?.style === "card") this.music.close(); // gleicher Platz
    clearTimeout(this.waitTimer);
    this.changedAt = Date.now();
    this.notice = { ev, at, secs, seq: ++this.seq, duration: dur, cost, earlier: prev?.closed ? prev.earlier : earlier, subj: this.openThings(ev) };
    clearTimeout(this.noticeTimer);
    this.noticeTimer = window.setTimeout(() => this.leaveNotice(), secs * 1000);
  }

  /** Wann ein Moment zuletzt auf einem anderen Gerät erledigt wurde */
  private doneAt = new Map<string, number>();

  /** Erledigt: zählt nicht mehr als neu und verschwindet auch auf den anderen Displays (design.moments.done_everywhere) */
  private finish(...events: { id: string }[]): void {
    this.notices.ack(...events);
    this.tellOthers(events.map((e) => e.id).filter((id) => !this.isBell(id)));
  }

  /** Klingel & Co.: anderswo erst weg, wenn jemand geantwortet hat – schließen oder wegwischen gilt nur hier */
  private isBell(id: string): boolean {
    const ev = this.config?.events.find((e) => e.id === id);
    return ev?.kind === "alarm" && this.moments.lookFor(ev) !== "urgent";
  }

  private tellOthers(ids: string[]): void {
    if (this.preview || !ids.length || this.config?.design.moments?.done_everywhere === false) return;
    this.dispatchEvent(new CustomEvent("af-done", { detail: [...new Set(ids)], bubbles: true, composed: true }));
  }

  /** Auf einem anderen Gerät erledigt → hier auch weg: offen, gestapelt, wartend, als Erinnerung und „später“ */
  doneElsewhere(ids: string[]): void {
    const open = (x: { ev: { id: string } }) => !ids.includes(x.ev.id);
    this.notices.ack(...ids.map((id) => ({ id })));
    for (const id of ids) this.doneAt.set(id, Date.now());
    // Erst alles Wartende, dann schließen – sonst holt das Schließen Erledigtes wieder hervor
    this.parked = this.parked.filter(([ev]) => open({ ev }));
    this.below = this.below.filter(open);
    this.chips = this.chips.filter((c) => !ids.includes(c.id));
    if (this.chipsOpen && !this.chips.length) this.toggleChips(false);
    const later = this.laterList();
    if (!later.every(open)) writeLocal(this.laterKey, JSON.stringify(later.filter(open)));
    if (this.notice) {
      this.notice = { ...this.notice, earlier: this.notice.earlier?.filter(open) };
      if (!open(this.notice)) {
        if (this.ringFor === this.notice.ev.id) clearInterval(this.ringTimer);
        this.nextNotice();
      }
    }
    if (this.alarm && !open(this.alarm)) this.closeAlarm();
  }

  /** Nicht erledigt (Zeit um oder danebengetippt): nichts geht verloren, alle bleiben als Erinnerung oben rechts */
  private leaveNotice(): void {
    const n = this.notice;
    if (!n) return;
    for (const x of [...(n.earlier ?? [])].reverse()) this.addChip(x.ev, x.at);
    const had = this.chips;
    this.addChip(n.ev, n.at);
    this.shrinking = this.chips !== had;
    this.closeNotice();
  }

  private closeNotice(): void {
    clearTimeout(this.noticeTimer);
    clearTimeout(this.waitTimer);
    this.notice = undefined;
  }

  /* ───────── Ereignis zeigt Seite ───────── */

  /**
   * Seite statt Wiedergabeliste zeigen. Sie bleibt mindestens `duration` s ab dem letzten Auslösen,
   * solange ein Auslöser aktiv ist, danach noch `hold_after` s – höchstens `max` s insgesamt.
   * Liefert false, wenn die Abklingzeit das Ereignis unterdrückt.
   */
  openTakeover(ev: EventConfig, test = false): boolean {
    const page = this.pageById(ev.page);
    if (!page) return false;
    const now = Date.now();
    const running = this.takeover?.ev.id === ev.id;
    if (!running && !test && ev.cooldown && now - (this.lastFired.get(ev.id) ?? 0) < ev.cooldown * 1000 * this.speed) return false;
    clearTimeout(this.rotationTimer);
    this.takeover = { ev, firstAt: running ? this.takeover!.firstAt : now, lastAt: now, test };
    // Läuft die Seite schon (aus der Wiedergabe oder einem anderen Ereignis), nur die Zeit verlängern
    if (this.layers.find((l) => !l.leaving)?.page.id !== page.id) void this.show(page, { kind: ev.id === "__wake" ? "wake" : "moment", detail: ev.title || ev.name || ev.id, entity: ev.entity });
    this.checkTakeover();
    return true;
  }

  private checkTakeover(): void {
    const t = this.takeover;
    clearTimeout(this.takeoverTimer);
    if (!t) return;
    const { ev } = t;
    const now = Date.now();
    const ms = (s: number) => s * 1000 * this.speed;
    const maxEnd = t.firstAt + ms(ev.max ?? 600);
    const states = t.test ? [] : triggersOf(ev).map((id) => this.hass?.states[id]).filter((s): s is HassEntity => !!s);
    let end: number;
    if (states.some((s) => s.state === ev.to)) {
      // Melder noch aktiv: bis zur Obergrenze warten – das Abschalten meldet processChanges
      end = maxEnd;
    } else {
      const since = Math.max(t.lastAt, ...states.map((s) => new Date(s.last_changed).getTime()));
      end = Math.min(maxEnd, Math.max(t.lastAt + ms(ev.duration ?? 60), since + ms(ev.hold_after ?? 0)));
    }
    if (end - now < 50) this.closeTakeover();
    else this.takeoverTimer = window.setTimeout(() => this.checkTakeover(), end - now);
  }

  private closeTakeover(): void {
    const t = this.takeover;
    if (!t) return;
    clearTimeout(this.takeoverTimer);
    this.lastFired.set(t.ev.id, Date.now()); // Abklingzeit zählt ab dem Ende
    this.takeover = undefined;
    // Pausiert: zurück zur angehaltenen Seite statt weiterzublättern
    const paused = this.paused ? this.pageById(this.pausedPage) : undefined;
    if (paused && this.pageAllowed(paused)) void this.show(paused, { kind: "jump" });
    else this.next();
  }

  /** Erinnerung oben rechts – abschaltbar pro Ereignis (reminder: „off“) und pro Display (reminders: false) */
  private addChip(ev: EventConfig, at: Date): void {
    if (ev.reminder === "off" || this.display?.reminders === false) return;
    const until = typeof ev.reminder === "number" ? Date.now() + ev.reminder * 60e3 * this.speed : undefined;
    this.chips = [...this.chips.filter((c) => c.id !== ev.id), { id: ev.id, icon: ev.icon, text: ev.chip ?? ev.title, at, until, ...(ev.reminder_clear !== false && { subj: this.openThings(ev) }) }];
  }

  /** Mitteilungszentrale und Glocke – eigenes Modul */
  notices = new NoticeCenter(this, () => ({
    hass: this.hass,
    display: this.display,
    preview: !!this.preview,
    covered: !!this.alarm || this.night,
  }));

  openHistory(open: boolean): void {
    if (open && this.alarm) return;
    this.notices.toggle(open);
    this.toggleChips(false);
  }

  /** Laufbänder unten (Zuhause und Nachrichten) – eigenes Modul, hier nur, was es vom Display wissen muss */
  private dock = new TickerDock(this, () => ({
    hass: this.hass,
    config: this.config,
    ctx: this.ctx,
    displayId: this.display?.id,
    homeOn: this.display?.home_ticker !== false,
    night: this.night,
    tickers: this.pageTickers,
    motion: this.bandMotion,
    detailOn: this.detailOn,
    openDetail: (e, d) => this.openTickerDetail(e, d),
    openNews: (e, options) => {
      const [el, path] = [e.currentTarget as unknown as AfWidget, e.composedPath()];
      const widget = { id: "news_band", type: "news", options } as unknown as WidgetConfig;
      if (this.touchLevel === "view" || !hasDetail(widget) || !el.bigView?.(path)) return;
      e.stopPropagation(); // sonst öffnet derselbe Tipp das Dashboard
      this.openDetail(new CustomEvent("af-detail", { detail: { widget, el, path } }));
    },
  }));

  /** Was ein Laufband auf diesem Gerät kann: durchlaufen, nur nacheinander einblenden (am Fernseher ruckelt Durchlaufen) oder nur stehen (Videostream: Einzelbilder; E-Ink) */
  private get bandMotion(): "scroll" | "fade" | "none" {
    if (this.streamMode || this.eink) return "none";
    return this.display?.profile === "tv" && this.display.ticker !== true ? "fade" : "scroll";
  }

  /** Laufbänder, die die gerade sichtbare Seite ausblendet (page.tickers) */
  private get pageTickers(): { news: boolean; home: boolean } {
    const off = this.pageById(this.currentPageId)?.tickers;
    return { news: off !== "no_news" && off !== "none", home: off !== "no_home" && off !== "none" };
  }
  tickerDetail?: TickerDetail;
  private tickerDetailTimer?: number;

  private get detailOn(): boolean {
    return this.config?.design.ticker_detail !== false && !this.preview && !this.locked;
  }

  /** Antippen einer Zeile: Einzelheiten zeigen (statt das Dashboard zu öffnen) */
  private openTickerDetail(e: Event, detail?: TickerDetail): void {
    if (!detail || !this.detailOn) return;
    e.stopPropagation();
    clearTimeout(this.tickerDetailTimer);
    this.tickerDetail = detail;
    this.requestUpdate();
    this.tickerDetailTimer = window.setTimeout(() => this.closeTickerDetail(), 60e3);
  }

  private closeTickerDetail(): void {
    clearTimeout(this.tickerDetailTimer);
    this.tickerDetail = undefined;
    this.requestUpdate();
  }

  private renderTickerDetail() {
    const d = this.tickerDetail;
    if (!d) return nothing;
    return html`<div class="ov popup">
      <div class="pbox tdetail">
        <div class="ptitle display">${d.title}</div>
        ${d.body ? html`<p class="tbody">${d.body}</p>` : nothing}
        ${d.rows?.length ? html`<div class="trows">${d.rows.map((r) => html`<span>${r.name}</span><b class="num">${r.value}</b>`)}</div>` : nothing}
      </div>
    </div>`;
  }

  private toggleChips(open: boolean): void {
    clearTimeout(this.chipsTimer);
    this.chipsOpen = open;
    if (open) this.chipsTimer = window.setTimeout(() => (this.chipsOpen = false), 20e3);
  }

  /* ───────── Mitteilungszentrale ───────── */

  /** „Später wieder zeigen“: bis wann ein Kamera-Moment auf diesem Gerät ruht */
  private snoozed(id: string): boolean {
    try {
      return (JSON.parse(readLocal(`ambiframe-snooze-${this.display?.id ?? ""}`) ?? "{}")[id] ?? 0) > Date.now();
    } catch {
      return false;
    }
  }

  private snooze(evs: EventConfig[], minutes: number): void {
    const key = `ambiframe-snooze-${this.display?.id ?? ""}`;
    let all: Record<string, number> = {};
    try {
      all = JSON.parse(readLocal(key) ?? "{}");
    } catch {
      /* kaputter Eintrag – neu anfangen */
    }
    // Abgelaufene gleich aufräumen
    all = Object.fromEntries(Object.entries(all).filter(([, until]) => until > Date.now()));
    for (const ev of evs) all[ev.id] = Date.now() + minutes * 60e3;
    writeLocal(key, JSON.stringify(all));
    this.closePip();
    this.showToast(t("{name} bis {time} ausgeblendet", { name: evs.map((e) => e.title).join(" · "), time: fmtTime(new Date(all[evs[0].id])) }));
  }

  /* ───────── Später erinnern ───────── */

  /** Gespeichert im Gerät, damit Erinnerungen ein Neuladen überstehen; nur dieses Display erinnert */
  private get laterKey(): string {
    return `ambiframe-later-${this.display?.id ?? ""}`;
  }

  private laterList(): { due: number; at: number; ev: EventConfig }[] {
    try {
      const v = JSON.parse(readLocal(this.laterKey) ?? "[]");
      return Array.isArray(v) ? v : [];
    } catch {
      return [];
    }
  }

  /** „Heute Abend“ – oder „morgen früh“, wenn der Abend schon da ist; Zeiten aus design.moments */
  laterChoices(now = new Date()): [string, string, number][] {
    const m = this.config?.design.moments;
    const at = (hm: string, addDay: boolean) => {
      const [h, min] = hm.split(":").map(Number);
      const d = new Date(now);
      d.setHours(h, min, 0, 0);
      if (addDay) d.setDate(d.getDate() + 1);
      return d.getTime();
    };
    const evening = at(m?.evening ?? "18:00", false);
    const last: [string, string, number] =
      evening - now.getTime() > 60 * 60e3 ? ["evening", t("Heute Abend"), evening] : ["morning", t("Morgen früh"), at(m?.morning ?? "07:00", true)];
    return [["10", t("In 10 min"), now.getTime() + 10 * 60e3], ["60", t("In 1 Std."), now.getTime() + 60 * 60e3], last];
  }

  private remindLater(ev: EventConfig, at: Date, choice: string): void {
    const hit = this.laterChoices().find(([id]) => id === choice);
    if (!hit) return;
    // Nachrichten gibt es nur hier – ganz merken; Momente aus der Konfiguration nur mit ID (Änderungen gelten dann schon)
    const keep = ev.id.startsWith("notify-") ? ev : ({ id: ev.id } as EventConfig);
    const list = [...this.laterList().filter((x) => x.ev.id !== ev.id), { due: hit[2], at: at.getTime(), ev: keep }];
    writeLocal(this.laterKey, JSON.stringify(list));
    this.closeNotice();
    this.showToast(t("Kommt wieder um {time}", { time: fmtTime(new Date(hit[2])) }));
  }

  /** Fällige Erinnerungen zeigen (läuft mit dem 10-s-Takt) */
  checkLater(now = Date.now()): void {
    const list = this.laterList();
    const due = list.filter((x) => x.due <= now);
    if (!due.length || !this.display) return;
    writeLocal(this.laterKey, JSON.stringify(list.filter((x) => x.due > now)));
    for (const x of due) {
      const ev = x.ev.id.startsWith("notify-") ? x.ev : this.config?.events.find((e) => e.id === x.ev.id && e.enabled !== false);
      // gelöscht oder abgeschaltet: still verwerfen
      if (!ev) continue;
      if (this.night && !(ev.at_night ?? false)) {
        this.addChip(ev, new Date(x.at));
        continue;
      }
      if (ev.sound && !this.inQuiet(ev) && !this.displayMuted()) this.ring(ev);
      this.screen.wakeUp();
      this.openNotice(ev, new Date(x.at));
      this.wakeScreen();
    }
  }

  /** Abgelaufene Erinnerungen entfernen */
  private pruneChips(): void {
    const now = Date.now();
    if (this.chips.some((c) => c.until && c.until <= now)) this.chips = this.chips.filter((c) => !c.until || c.until > now);
  }

  private removeChip(id: string): void {
    this.chips = this.chips.filter((c) => c.id !== id);
  }

  /* ───────── Antippen ───────── */

  showToast(text: string, bad = false, undo?: () => void): void {
    clearTimeout(this.toastTimer);
    this.toast = { text, seq: ++this.seq, bad, undo };
    this.toastTimer = window.setTimeout(() => (this.toast = undefined), undo ? UNDO_MS : 2600);
  }

  private confirmFirst(text: string): Promise<boolean> {
    return new Promise((resolve) => {
      const timer = window.setTimeout(() => answer(false), 15e3);
      const answer = (yes: boolean) => {
        clearTimeout(timer);
        this.ask = undefined;
        resolve(yes);
      };
      this.ask = { text, answer };
    });
  }

  private closePopup(): void {
    clearTimeout(this.popupTimer);
    this.popup = undefined;
  }

  /** Wie viel darf man an diesem Display? Fernseher und Videostream: nur anschauen */
  get touchLevel(): TouchLevel {
    const level = this.viewOnly ? "view" : touchLevel(this.display);
    // Gäste und Kinder dürfen ansehen, aber nicht steuern
    return level === "control" && (this.guest || this.kids) ? "details" : level;
  }

  /** „Nur ansehen“: Auf diesem Display schaltet und öffnet sich nichts – Blättern und Hinweise wegtippen geht */
  get locked(): boolean {
    return this.display?.touch === "view";
  }

  /** Sprechen ist an und gerade erlaubt – nicht für Gäste und Kinder */
  get voice(): VoiceConfig | undefined {
    return this.display?.voice?.enabled && this.touchLevel === "control" ? this.display.voice : undefined;
  }
  openVoice(): void {
    if (!this.voice || !this.hass) return;
    if (this.preview) return this.showToast(t("Nur Vorschau – hier wird nichts geschaltet"));
    if (voiceWay(this.hass) === "app") {
      this.listening();
      return appAssist(this.hass, this.voice.pipeline);
    }
    this.talking = true;
  }
  /** Home Assistant sagen, dass „zeig mir …“ gleich dieses Display meint */
  private listening = (): void => {
    if (this.config?.voice_pages) void this.hass?.callWS({ type: "ambiframe/display/listening", display_id: this.displayId }).catch(() => undefined);
  };
  /** Schließen – was gerade vorgelesen wird, verstummt; geht das Fenster von selbst zu, liest es zu Ende */
  private endVoice = (e?: Event): void => {
    if (this.talking && this.display?.voice?.speak && (e as CustomEvent)?.detail !== "idle") stopSound();
    this.talking = false;
  };
  private renderVoice() {
    if (!this.talking || !this.voice) return nothing;
    return html`<af-voice
      .hass=${this.hass}
      .voice=${this.voice}
      .portrait=${this.orient === "portrait"}
      @af-voice-run=${this.listening}
      @af-voice-close=${this.endVoice}
      @af-voice-speak=${(e: CustomEvent<string>) => !this.displayMuted() && void playSound(e.detail, this.volumeFor({}))}
    ></af-voice>`;
  }

  /** Räume zum Bedienen – nur, was im Studio bestätigt ist */
  get rooms(): RoomConfig[] {
    return this.touchLevel === "control" ? (this.config?.rooms ?? []).filter((r) => r.entities.length) : [];
  }

  /** Raum öffnen; ohne Angabe den eigenen, sonst die Liste */
  openRoom(id = this.display?.room): void {
    const rooms = this.rooms;
    if (!rooms.length) return;
    const own = rooms.findIndex((r) => r.id === id);
    const items = rooms.map((r) => ({ id: r.id, type: "controls", options: { title: roomName(this.hass, r), entities: r.entities } }) as unknown as WidgetConfig);
    this.music.close();
    this.detail = { items, index: Math.max(0, own), seq: ++this.seq, list: own < 0 && rooms.length > 1, dashboard: this.display?.control?.enabled !== false };
    this.holdForDetail();
  }

  private get detailIdle(): number {
    return detailIdle(this.display, this.detail?.items[0]?.type);
  }

  /** Großansicht öffnen – mit den Kameras der Seiten dieses Displays, die gerade erlaubt sind (Gäste- und Kinder-Modus) */
  private openDetail = (e: Event): void => {
    // Langes Drücken hat das Schnellmenü geöffnet – das Loslassen ist kein Tippen; daneben tippen schließt das Menü
    if (this.swallowTap) {
      this.swallowTap = false;
      return;
    }
    if (this.menu) return this.quickMenu.close();
    const { widget, el, path } = (e as CustomEvent<{ widget: WidgetConfig; el?: AfWidget | null; path?: EventTarget[] }>).detail;
    if (this.touchLevel === "view") return;
    if (widget.type !== "camera") {
      const big = el?.bigView?.(path ?? []);
      if (!big) return;
      const type = big.type ?? widget.type;
      if (type === "controls" && this.touchLevel !== "control") return;
      const room = widget.type === "rooms" && big.items.length === 1 && this.rooms.find((r) => (big.items[0].entities as string[]).some((id) => r.entities.includes(id)));
      if (room) return this.openRoom(room.id);
      const items = big.items.map((o) => ({ ...widget, type, options: { ...widget.options, ...o } }) as WidgetConfig);
      // Noch im Antippen starten: später verweigern iPad und Android den Ton
      const video = type === "newsvideo" ? soundVideo(items[0].options.video) : undefined;
      const tile = video && el?.shadowRoot?.querySelector<ScreenVideo>("video, af-youtube");
      tile?.pause();
      this.music.close();
      this.detail = { items, index: Math.min(big.index, items.length - 1), seq: ++this.seq, video, tile };
      this.holdForDetail();
      return;
    }
    const where = { display: this.display?.id, orientation: this.orient };
    const pages = (this.display?.playlist ?? [])
      .map((p) => this.pageById(p.page))
      .filter((p): p is PageConfig => !!p && this.pageAllowed(p) && checkConditions(this.hass, p.show_if, where));
    const items = detailItems(widget, [...pages, { widgets: this.fixedTiles }], (w) => checkConditions(this.hass, w.show_if, where));
    this.music.close();
    this.detail = { items, index: items.indexOf(widget), seq: ++this.seq };
    this.holdForDetail();
  };

  private closeDetail = (): void => {
    const d = this.detail;
    if (!d) return;
    this.detail = undefined;
    d.video?.pause(); // sofort still – das Element blendet noch aus
    if (d.tile?.isConnected) void Promise.resolve(d.tile.play()).catch(() => undefined);
  };

  /** Mit Ton zu Ende gesehen: „Weiter erst nach dem Video“ blättert jetzt weiter, sonst kommt die Seite zurück */
  private onDetailEnd = (): void => {
    this.closeDetail();
    if (!this.paused && !this.takeover && !this.fixedPage && this.waitsForVideo(this.pageById(this.currentPageId))) this.videoOver();
  };

  /** Solange die Großansicht offen ist, blättert die Seite dahinter nicht weiter */
  private holdForDetail = (): void => this.hold(this.detailIdle * 1000 + 2000);

  /** Die Seite bleibt noch mindestens so lange stehen */
  hold(ms: number): void {
    if (this.nextAt && this.nextAt - Date.now() < ms) this.scheduleNext(ms);
  }

  /** Räume liegen auf dem Hintergrund der Seite: ihrem Foto oder der Fläche mit Animation. Kamera, Musik und Nacht: eigener, ruhiger Grund */
  private get roomGround(): "photo" | "plain" | undefined {
    if (this.detail?.items[0].type !== "controls" || this.night || this.display?.touch_ground === "plain") return undefined;
    const top = this.layers.filter((l) => !l.leaving).at(-1);
    const bg = top?.page.background;
    if (bg?.type === "photo") return top!.photo ? "photo" : undefined;
    return !bg || ["none", "color"].includes(bg.type) ? "plain" : undefined;
  }

  private renderDetail() {
    const d = this.detail;
    if (!d) return nothing;
    const photo = ["camera", "newsvideo"].includes(d.items[0].type);
    const over = this.roomGround;
    const lit = photo || over === "photo";
    return keyed(
      d.seq,
      html`<af-detail
        class="${lit ? "onphoto" : ""} ${over ? "over" : ""} ${!photo && this.night ? "night" : ""}"
        .night=${this.night}
        style=${lit ? this.moments.onCamera(nothing) : nothing}
        .hass=${this.hass}
        .ctx=${this.ctx}
        .video=${d.video}
        orient=${this.orient}
        .items=${d.items}
        .index=${d.index}
        .list=${!!d.list}
        .dashboard=${!!d.dashboard}
        .level=${this.touchLevel}
        .parents=${this.touchLevel === "control" || (this.touchLevel === "details" && this.pin.length > 0)}
        .idle=${this.detailIdle}
        @af-detail-close=${this.closeDetail}
        @af-detail-stay=${this.holdForDetail}
        @af-detail-end=${this.onDetailEnd}
        @af-say=${(e: CustomEvent<{ text: string; bad: boolean }>) => this.showToast(e.detail.text, e.detail.bad)}
      ></af-detail>`,
    );
  }

  /** Musik starten: nie für Kinder, für Gäste nur auf Wunsch – und nicht, wenn der Tipp eigentlich dem Schnellmenü galt */
  private mayStart(guests: boolean): boolean {
    if (this.swallowTap || this.menu) {
      if (!this.swallowTap) this.quickMenu.close();
      this.swallowTap = false;
      return false;
    }
    if (this.viewOnly || this.locked) return false;
    if (this.kids) this.showToast(t("Kinder-Modus – lange drücken öffnet das Menü"));
    else if (this.guest && !guests) this.showToast(t("Im Gäste-Modus ausgeschaltet"));
    else return true;
    return false;
  }

  /** Häkchen, Sterne und Essensplan: Kinder haken selbst ab, Eltern-Sachen fragen nach der PIN (falls es eine gibt) */
  private onFamily = async (e: Event): Promise<void> => {
    const { text, parent, run, done } = (e as CustomEvent<FamilyAct>).detail;
    if (this.locked || !this.hass) return;
    if (this.preview) return this.showToast(t("Nur Vorschau – hier wird nichts geschaltet"));
    let pin: string | undefined;
    if (parent && this.pin.length) {
      pin = await this.pin.request(text);
      if (!pin) return;
    }
    try {
      await run(this.hass, pin);
      if (done) this.showToast(done);
    } catch (err) {
      this.showToast(t("Fehlgeschlagen: {error}", { error: errText(err) }), true);
    }
  };

  /** Der eine Weg, auf dem Antippen etwas auslöst. Liefert true, wenn es ausgeführt wurde. */
  private onAction = async (e: Event): Promise<boolean | void> => {
    const { action: a, quiet, guard } = (e as CustomEvent<{ action: TapAction; quiet?: boolean; guard?: { guests: boolean } }>).detail;
    if (guard && !this.mayStart(guard.guests)) return e.preventDefault();
    if (this.locked) return;
    const hass = this.hass;
    const name = (id?: string) => (id ? (hass?.states[id]?.attributes.friendly_name as string) ?? id : "");
    if (this.preview) {
      if (a.action === "toggle" || a.action === "perform") return this.showToast(t("Nur Vorschau – hier wird nichts geschaltet"));
      this.showToast(`${t("Vorschau")}: ${a.action}${a.entity ? ` · ${name(a.entity)}` : a.page ? ` · ${a.page}` : ""}`);
      return;
    }
    const question = typeof a.confirm === "string" ? a.confirm : t("{name} – wirklich?", { name: name(a.entity) || a.title || t("Aktion") });
    // Die PIN ist zugleich die Rückfrage
    if (this.pin.guards(a) ? !(await this.pin.request(question)) : a.confirm && !(await this.confirmFirst(question))) return;
    try {
      switch (a.action) {
        case "toggle":
          if (!a.entity || !hass) return;
          await hass.callService("homeassistant", "toggle", { entity_id: a.entity });
          if (!quiet) this.showToast(t("{name} umgeschaltet", { name: name(a.entity) }));
          break;
        case "perform": {
          const [domain, service] = (a.perform ?? "").split(".");
          if (!domain || !service || !hass) return;
          const data = { ...(a.data ?? {}), ...(a.entity ? { entity_id: a.entity } : {}) } as Record<string, unknown>;
          // Vor dem Ausschalten merken, was wie hell brannte
          const back = a.perform === "light.turn_off" ? relight(hass, [data.entity_id ?? []].flat() as string[]) : [];
          await hass.callService(domain, service, data);
          if (back.length) this.showToast(t("Licht aus"), false, () => void this.bringBack(back));
          else if (!quiet) this.showToast(a.title ?? (name(a.entity) || t("Erledigt")));
          break;
        }
        case "more_info":
          if (a.entity) this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: a.entity }, bubbles: true, composed: true }));
          break;
        case "page":
          if (a.page) this.jumpTo(a.page);
          break;
        case "popup":
          clearTimeout(this.popupTimer);
          this.popup = { action: a, seq: ++this.seq };
          this.popupTimer = window.setTimeout(() => this.closePopup(), (a.timeout ?? 30) * 1000);
          break;
        case "pause":
          if (!hass || !this.display) return;
          await hass.callWS({ type: "ambiframe/display/pause", display_id: this.display.id, paused: !this.paused });
          this.showToast(this.paused ? t("Weiter geht's") : t("Angehalten"));
          break;
        case "dashboard":
          if (this.kids) this.showToast(t("Kinder-Modus – lange drücken öffnet das Menü"));
          else this.openControl();
          break;
      }
      return true;
    } catch (err) {
      this.showToast(t("Fehlgeschlagen: {error}", { error: errText(err) }), true);
    }
  };

  private async bringBack(actions: TapAction[]): Promise<void> {
    this.toast = undefined;
    try {
      await Promise.all(actions.map((a) => this.hass?.callService("light", "turn_on", a.data ?? {})));
    } catch (err) {
      this.showToast(t("Fehlgeschlagen: {error}", { error: errText(err) }), true);
    }
  }

  private renderPopup() {
    const p = this.popup;
    if (!p) return nothing;
    return html`<div class="ov popup">
      <div class="pbox">
        ${p.action.title ? html`<div class="ptitle display">${p.action.title}</div>` : nothing}
        <af-card .hass=${this.hass} .options=${{ card: p.action.card }}></af-card>
      </div>
    </div>`;
  }

  private renderAsk() {
    const a = this.ask;
    if (!a) return nothing;
    if (a.pin) return this.pin.render();
    return html`<div class="ov notice ask">
      <div class="box">
        <h2 class="display">${a.text}</h2>
        <div class="choices">
          <button class="no" @click=${(e: Event) => (e.stopPropagation(), a.answer(false))}>${t("Abbrechen")}</button>
          <button class="yes" @click=${(e: Event) => (e.stopPropagation(), a.answer(true))}>${t("Ja")}</button>
        </div>
      </div>
    </div>`;
  }

  /** Einmal je Gerät: woran soll man sonst merken, dass hinter der Seite der Raum liegt? Bleibt bis zur ersten Berührung. */
  private renderRoomHint() {
    const room = this.display?.room && this.rooms.find((r) => r.id === this.display!.room);
    const busy = this.detail || this.menu || this.talking || this.alarm || this.notice || this.pip || this.media || this.popup || this.ask || this.toast || this.takeover || this.notices.open || this.controlOpen;
    if (!room || busy || this.preview || this.streamMode || this.still || this.fixedPage || this.night || readLocal(ROOM_HINT)) return nothing;
    return html`<div class="toast hint" style=${this.occupied?.h && !this.occupied.top ? `bottom:${this.occupied.h + 12}px` : nothing}>${icon("bulb")}<span>${t("Antippen öffnet {room}: Licht, Rollläden und mehr", { room: roomName(this.hass, room) })}</span></div>`;
  }

  private renderToast() {
    const toast = this.toast;
    if (!toast) return nothing;
    return keyed(toast.seq, html`<div class="toast ${toast.bad ? "bad" : ""} ${toast.undo ? "undo" : ""} ${this.alarm || (this.detail && this.orient === "landscape") ? "head" : ""} ${this.night ? "night" : ""}" role="status">${icon(toast.bad ? "warning" : "check")}<span>${toast.text}</span>${toast.undo ? html`<button @click=${(e: Event) => (e.stopPropagation(), toast.undo!())}>${icon("undo")}${t("Rückgängig")}</button>` : nothing}</div>`);
  }

  /* ───────── Bedienmodus ───────── */

  openControl(): void {
    const control = this.display?.control;
    if (this.preview || this.locked || !control?.enabled) return;
    this.pin.leave(() => this.enterControl(control));
  }

  private enterControl(control: DisplayConfig["control"]): void {
    // HA-App: eingebettete Dashboards meldet die App nicht an – dort zum Dashboard wechseln und zurückkehren
    if (this.hasAttribute("app")) {
      leaveToDashboard(control.dashboard || "/", control.idle ?? 60);
      return;
    }
    this.music.close();
    this.closeDetail();
    this.controlOpen = true;
    this.touchControl();
  }

  private touchControl = (): void => {
    this.screen.onTouchWake();
    if (!this.controlOpen) return;
    this.controlLeft = this.display?.control.idle ?? 60;
    clearInterval(this.controlTimer);
    this.controlTimer = window.setInterval(() => {
      this.controlLeft -= 1;
      if (this.controlLeft <= 0) this.closeControl();
    }, 1000);
  };

  private closeControl(): void {
    clearInterval(this.controlTimer);
    this.controlOpen = false;
  }

  private onFrameLoad(e: Event): void {
    try {
      const win = (e.target as HTMLIFrameElement).contentWindow;
      for (const type of ["pointerdown", "touchstart", "wheel", "keydown"]) win?.addEventListener(type, this.touchControl, { passive: true });
    } catch {
      /* fremde Herkunft */
    }
  }

  private onTap(e: Event): void {
    if (!this.preview && this.rooms.length && !readLocal(ROOM_HINT)) {
      writeLocal(ROOM_HINT, "1");
      this.requestUpdate();
    }
    if (this.swallowTap) {
      this.swallowTap = false;
      return;
    }
    const path = e.composedPath() as HTMLElement[];
    if (this.menu) {
      if (!path.some((el) => el.classList?.contains("qmenu"))) this.quickMenu.close();
      return;
    }
    const hit = (cls: string) => path.some((el) => el.classList?.contains(cls));
    // Zeitreise: daneben tippen führt zurück ins Jetzt, geschaltet wird darin nichts
    if (this.time.on) {
      if (!hit("qtime") && Date.now() - this.time.releasedAt > 400) this.time.close();
      return;
    }
    // Foto-Rätsel: raten schaltet nichts – das dürfen auch Kinder und Gäste
    const guess = path.find((el) => el.dataset?.guess)?.dataset.guess;
    if (guess && !this.locked) {
      const quiz = path.find((el) => el.tagName === "AF-PHOTO-QUIZ") as AfPhotoQuiz | undefined;
      if (quiz?.solve(guess) && this.nextAt && this.nextAt - Date.now() < 9e3) this.scheduleNext(9e3);
      return;
    }
    // Mitteilungszentrale: schließen, leeren; Antippen daneben schließt
    if (this.notices.open) {
      if (!this.notices.tap(path)) this.openHistory(false);
      return;
    }
    if (path.some((el) => el.dataset?.history)) return this.openHistory(true);
    // Gestapelte Erinnerungen: erst aufklappen, dann einzeln oder alle entfernen
    if (path.some((el) => el.dataset?.open)) return this.toggleChips(true);
    if (path.some((el) => el.dataset?.clear)) {
      this.finish(...this.chips);
      this.chips = [];
      return this.toggleChips(false);
    }
    const chip = path.find((el) => el.classList?.contains("chip"));
    if (chip) {
      this.finish({ id: chip.dataset.id ?? "" });
      this.removeChip(chip.dataset.id ?? "");
      if (this.chipsOpen) this.toggleChips(this.chips.length > 0);
      return;
    }
    if (this.ask) return;
    if (path.some((el) => el.tagName === "AF-DETAIL")) return; // kümmert sich selbst um Tippen und Wischen
    if (this.popup) {
      if (!hit("pbox")) this.closePopup();
      return;
    }
    if (this.tickerDetail) return this.closeTickerDetail(); // Antippen irgendwo schließt
    if (this.alarm) {
      const btn = path.find((el) => el.dataset?.reply !== undefined || el.dataset?.answer !== undefined);
      if (btn) return void this.answer(btn);
      if (hit("ahd") || path.some((el) => el.dataset?.ahd)) {
        this.alarm = { ...this.alarm, hd: !this.alarm.hd };
        return this.holdAlarm();
      }
      // Ein versehentlicher Tipp im ersten Moment nimmt den Besuch nicht weg – der Knopf wirkt sofort
      if (!hit("aclose") && !path.some((el) => el.dataset?.aclose) && Date.now() - this.alarm.at.getTime() < 3000) return;
      this.finish(this.alarm.ev);
      return this.closeAlarm();
    }
    const own = path.find((el) => el.dataset?.do);
    if (this.notice && own) return void this.doNotice(own);
    const later = path.find((el) => el.dataset?.later)?.dataset.later;
    if (this.notice && later) return this.remindLater(this.notice.ev, this.notice.at, later);
    if (this.notice && path.some((el) => el.dataset?.more)) {
      this.notice = { ...this.notice, later: true };
      return this.extendNotice(30);
    }
    // Leise Karte: die Seite daneben bleibt bedienbar
    if (this.notice && (hit("medge") || this.moments.lookFor(this.notice.ev) !== "edge")) {
      // Schon zu: ein Tipp räumt nur auf, nichts bleibt zurück
      if (this.notice.closed) return this.nextNotice();
      const all = [this.notice.ev, ...(this.notice.earlier ?? []).map((x) => x.ev)];
      // nur „Erledigt“ erledigt – danebengetippt bleibt die Erinnerung
      if (!path.some((el) => el.dataset?.done)) {
        this.notices.ack(...all);
        return this.leaveNotice();
      }
      this.finish(...all);
      return this.closeNotice();
    }
    if (this.media && (this.media.style === "fullscreen" || hit("mcard"))) return this.music.close();
    const snz = path.find((el) => el.dataset?.snooze);
    if (snz && this.pip) return this.snooze(this.pip.also ? [this.pip.ev, this.pip.also] : [this.pip.ev], Number(snz.dataset.snooze));
    if (this.pip && (hit("camfull") || hit("pip"))) this.notices.ack(this.pip.ev, ...(this.pip.also ? [this.pip.also] : []));
    if (hit("camfull")) return this.closePip();
    if (hit("pip")) return this.pip?.ev.pip_tap === "close" ? this.closePip() : this.fullPip();
    // Vorschau im Studio: Antippen öffnet nur Großansichten – ist es am Display aus, sagt sie, wo man es einschaltet
    if (this.preview) {
      if (this.toggleNear()) return;
      if (this.display?.room && this.rooms.length) return this.openRoom();
      if (this.locked) this.showToast(t("Nur ansehen – hier schaltet und öffnet sich nichts"));
      else if (!this.viewOnly && this.touchLevel === "view") this.showToast(t("Großansicht ist hier aus: Gerät → Was darf man hier?"));
      return;
    }
    if (this.locked) return void this.toggleNear();
    // Kinder kommen nicht zum Dashboard – Erwachsene über das Schnellmenü
    if (this.kids) {
      if (!this.toggleNear() && this.touchable) this.showToast(t("Kinder-Modus – lange drücken öffnet das Menü"));
      return;
    }
    const mini = path.find((el) => el.classList?.contains("mmini"));
    if (mini?.dataset.entity) {
      void this.onAction(new CustomEvent("af-action", { detail: { action: { action: "more_info", entity: mini.dataset.entity } } }));
      return;
    }
    // Bildschirmschoner-Modus: Antippen beendet den Bildschirmschoner, dahinter liegt das Dashboard
    if (this.display?.control?.mode === "screensaver" && fully()?.stopScreensaver) return this.pin.leave(() => fully()?.stopScreensaver?.());
    if (!this.controlOpen && this.quickMenu.offerIntro()) return;
    if (this.toggleNear()) return;
    if (this.controlOpen) return;
    // Beim Bedienen: freie Stelle antippen öffnet den Raum, in dem das Display hängt
    if (this.display?.room && this.rooms.some((r) => r.id === this.display!.room)) this.openRoom();
    else this.openControl();
  }

  private changedAt = 0;
  /**
   * Gerade gewechselt: Der Tipp galt noch der alten Seite oder kam, bevor der Hinweis da war – er soll nicht das
   * Nächstbeste schalten. Blättern, Schnellmenü und Großansicht bleiben sofort bedienbar.
   */
  private tapGuard = (e: Event): void => {
    if (Date.now() < this.screen.blindUntil) {
      e.stopPropagation();
      return e.preventDefault();
    }
    if (this.swallowTap || Date.now() - this.changedAt > JUST_CHANGED_MS) return;
    const path = e.composedPath() as HTMLElement[];
    if (path.some((el) => ["AF-DETAIL", "AF-VOICE"].includes(el.tagName) || ["nav", "qmenu", "qtime", "ask", "hcenter", "popup"].some((c) => el.classList?.contains(c)))) return;
    e.stopPropagation();
    e.preventDefault();
  };

  /** Fernansicht der Seiten: an, solange sie dieses Display nicht abschaltet */
  private get farView(): boolean {
    return this.display?.far_view !== false;
  }

  private farMainOf(page?: PageConfig) {
    return farMain(this.link.hass, page, { display: this.display?.id, orientation: this.orient });
  }

  /**
   * Antippen einer Fernansicht zeigt für NEAR_MS die Kacheln, erst das nächste Antippen öffnet das Dashboard
   * (ohne Bedienmodus: zurück zur Fernansicht). true = dieser Tipp ist damit erledigt.
   */
  private toggleNear(): boolean {
    const top = this.layers.filter((l) => !l.leaving).at(-1);
    if (!top || this.viewOnly || !this.farView || !this.farMainOf(top.page)) return false;
    clearTimeout(this.nearTimer);
    if (this.near === top.key) {
      if (this.display?.control?.enabled) return false;
      this.near = undefined;
      return true;
    }
    this.near = top.key;
    this.nearTimer = window.setTimeout(() => (this.near = undefined), NEAR_MS);
    // Zeit zum Lesen: die Seite blättert so lange nicht weiter
    if (this.nextAt && this.nextAt - Date.now() < NEAR_MS) this.scheduleNext(NEAR_MS);
    return true;
  }

  /* ───────── Darstellung ───────── */

  /** Knöpfe am Hinweis („Markise einfahren“) – höchstens zwei, sie gehören fest zu diesem Hinweis */
  noticeActions(ev: EventConfig) {
    const allowed = !this.viewOnly && !this.locked && !this.kids && (!this.guest || !!ev.guest_answers);
    return ev.kind === "info" && allowed ? (ev.answers ?? []).slice(0, 2) : [];
  }

  private async doNotice(el: HTMLElement): Promise<void> {
    const ev = this.notice?.ev;
    if (!ev || ev.id !== el.dataset.ev) return;
    const a = this.noticeActions(ev)[Number(el.dataset.do)];
    if (!a) return;
    const name = a.name || a.title || t("Aktion");
    const action = { ...a, title: a.title ?? a.name, ...(!a.confirm && mustConfirm(a, this.hass) ? { confirm: t("{name} – wirklich?", { name }) } : {}) };
    const seq = this.notice!.seq;
    // Während der Rückfrage läuft die Zeit nicht ab
    clearTimeout(this.noticeTimer);
    const look = this.moments.lookFor(ev);
    const mine = [a.entity, a.data?.entity_id].flat();
    // Schaltet der Knopf genau das, was offen steht: stehen bleiben, bis es wirklich zu ist
    const watch = look !== "card" && look !== "headline" && !!this.notice!.subj?.some((id) => mine.includes(id));
    const done = await this.onAction(new CustomEvent("af-action", { detail: { action, quiet: watch } }));
    if (!done && this.notice?.seq === seq && !this.notice.closed) this.extendNotice(20);
    // erledigt – außer es ging schief, wurde abgebrochen oder inzwischen steht ein anderer Hinweis da
    if (!done || this.notice?.ev.id !== ev.id) return;
    this.notices.ack(ev);
    const n = this.notice;
    if (n.closed) return;
    if (watch) {
      this.notice = { ...n, wait: Date.now(), failed: false, later: false };
      return this.waitForDevice();
    }
    this.finish(ev);
    this.closeNotice();
  }

  private async answer(el: HTMLElement): Promise<void> {
    const ev = this.alarm?.ev;
    if (!ev) return;
    this.holdAlarm();
    if (el.dataset.reply !== undefined && ev.reply_select) {
      if (this.preview) return this.showToast(`${t("Vorschau")}: ${el.dataset.reply}`);
      try {
        await this.hass?.callService(ev.reply_select.split(".")[0], "select_option", { entity_id: ev.reply_select, option: el.dataset.reply });
        this.showToast(t("Antwort wird abgespielt: {text}", { text: el.dataset.reply }));
        this.tellOthers([ev.id]);
      } catch {
        this.showToast(t("Antwort ging nicht"));
      }
      return;
    }
    const a = ev.answers?.[Number(el.dataset.answer)];
    // Beantwortet: auf den anderen Displays braucht die Klingel niemanden mehr
    if (a && (await this.onAction(new CustomEvent("af-action", { detail: { action: a } })))) this.tellOthers([ev.id]);
  }


  private occupied?: Busy;

  /** Fernseher (Videostream oder Ort „Fernseher“): Knöpfe und „Tippen …“-Hinweise weglassen – auch in der Vorschau */
  get viewOnly(): boolean {
    return this.streamMode || this.display?.profile === "tv";
  }

  /** Wird dieses Display von Hand bedient (Tablet) – oder nur angeschaut (Fernseher)? */
  get touchable(): boolean {
    return !this.preview && !this.streamMode && this.display?.control?.enabled !== false;
  }

  /** OLED-Schutz: alle 3 Minuten ein Stück weiter auf einem kleinen Kreis (Radius 6 px), weich über 30 s */
  private updateShift(): void {
    const on = !!this.display?.oled && !this.preview;
    if (!on) {
      clearInterval(this.shiftTimer);
      this.shiftTimer = undefined;
      if (this.shift[0] || this.shift[1]) this.shift = [0, 0];
      return;
    }
    if (this.shiftTimer) return;
    const move = () => {
      this.shiftStep = (this.shiftStep + 1) % 8;
      const a = (this.shiftStep / 8) * 2 * Math.PI;
      this.shift = [Math.round(Math.cos(a) * 6), Math.round(Math.sin(a) * 6)];
    };
    move();
    this.shiftTimer = window.setInterval(move, 180e3);
  }

  private touched = false;
  private touchedTimer?: number;

  private onPress = (e: PointerEvent): void => {
    clearTimeout(this.pressTimer);
    clearTimeout(this.touchedTimer);
    this.touched = true;
    this.touchedTimer = window.setTimeout(() => ((this.touched = false), this.requestUpdate()), 8000);
    this.requestUpdate();
    // Einblendungen lassen sich zur Seite wegwischen (Kamera, Musik, Hinweis, Klingel, Erinnerung)
    // Rückfragen („ask“) warten auf eine Antwort – die lassen sich nicht wegwischen
    const card = (e.composedPath() as HTMLElement[]).find((el) => el.classList && !el.classList.contains("ask") && SWIPEABLE.some((c) => el.classList.contains(c)));
    if (card && !this.preview) {
      const kind = SWIPEABLE.find((c) => card.classList.contains(c))!;
      this.swipe = { el: kind === "notice" ? ((card.querySelector(".box") as HTMLElement | null) ?? card) : card, kind, x: e.clientX, y: e.clientY, dx: 0 };
    }
    if (!this.touchable || this.menu || this.time.on || this.alarm || this.controlOpen || this.popup || this.detail || this.tickerDetail || this.ask || this.talking) return;
    const path = e.composedPath() as HTMLElement[];
    // Widgets mit eigener Aktion, Pfeile, Karten und Einblendungen behalten ihr Verhalten
    if (path.some((el) => el.classList && ["act", "nav", "mmini", "mcard", "pip", "camfull", "medge", "chip", "ov"].some((c) => el.classList.contains(c)))) return;
    this.pressAt = { x: e.clientX, y: e.clientY };
    this.pressTimer = window.setTimeout(() => {
      this.swallowTap = true;
      this.quickMenu.open();
    }, 700);
  };

  private onPressMove = (e: PointerEvent): void => {
    if (this.pressAt && Math.hypot(e.clientX - this.pressAt.x, e.clientY - this.pressAt.y) > 12) clearTimeout(this.pressTimer);
    const s = this.swipe;
    if (!s) return;
    const dx = e.clientX - s.x;
    // Nur waagerecht – senkrecht bleibt Scrollen
    if (!s.dx && Math.abs(e.clientY - s.y) > Math.abs(dx)) return;
    s.dx = dx;
    s.el.style.transition = "none";
    s.el.style.transform = `translateX(${dx}px)`;
    s.el.style.opacity = String(Math.max(0.2, 1 - Math.abs(dx) / 320));
  };

  private onPressEnd = (): void => {
    clearTimeout(this.pressTimer);
    this.pressAt = undefined;
    const s = this.swipe;
    this.swipe = undefined;
    if (!s || Math.abs(s.dx) < 8) return;
    // Gewischt, nicht getippt: der Klick danach soll nichts mehr auslösen
    this.swallowTap = true;
    const reset = (): void => void Object.assign(s.el.style, { transition: "", transform: "", opacity: "" });
    if (Math.abs(s.dx) < SWIPE_AWAY) return reset();
    if (s.kind === "pip") this.closePip();
    else if (s.kind === "mcard") this.music.close();
    else if (s.kind === "notice" || s.kind === "medge") {
      if (this.notice && !this.notice.closed) this.finish(this.notice.ev, ...(this.notice.earlier ?? []).map((x) => x.ev));
      this.closeNotice();
    } else if (s.kind === "alarm") {
      if (this.alarm) this.finish(this.alarm.ev);
      this.closeAlarm();
    } else if (s.kind === "chip") {
      this.finish({ id: s.el.dataset.id ?? "" });
      this.removeChip(s.el.dataset.id ?? "");
    }
    // Dasselbe Element kann gleich für die nächste Einblendung wiederverwendet werden
    reset();
  };

  /**
   * Dashboard zum Bedienen – bewusst außerhalb der skalierten Bühne: In einem per CSS vergrößerten iframe ordnet
   * Android (Fully) Berührungen falsch zu, untere und rechte Karten ließen sich dann nicht antippen.
   * Klingel, Kamera und Hinweise liegen in der Bühne – solange sie zu sehen sind, tritt das Dashboard zurück.
   */
  private fixedMemo?: { config?: AmbiframeConfig; key: string; tiles: FixedTile[] };
  /** Feste Kacheln dieses Displays – dieselbe Liste, solange sich nichts ändert (sonst zeichnete jede Seite neu) */
  private get fixedTiles(): FixedTile[] {
    const discreet = this.guest || this.kids;
    const key = `${this.display?.id}|${discreet}`;
    if (this.fixedMemo?.config !== this.config || this.fixedMemo?.key !== key) this.fixedMemo = { config: this.config, key, tiles: fixedFor(this.config, this.display?.id, discreet) };
    return this.fixedMemo.tiles;
  }

  private standPage?: { tiles: FixedTile[]; page: PageConfig };
  /** Feste Kacheln: eine eigene Ebene über den Seiten – beim Seitenwechsel bleibt sie stehen, nur was die neue Seite nicht will, blendet aus */
  private renderFixed(g: Grid) {
    const top = this.layers.filter((l) => !l.leaving).at(-1);
    const tiles = this.fixedTiles;
    if (!tiles.length || !top) return nothing;
    const { page, photo } = top;
    const where = { display: this.display?.id, orientation: this.orient };
    const shown = (page.widgets ?? []).filter((w) => checkConditions(this.link.hass, w.show_if, where));
    const base = this.occupied?.lift ? { ...g, h: g.h - this.occupied.lift } : g;
    const active = tiles.filter((w) => checkConditions(this.link.hass, w.show_if, where));
    // In Fernansicht und Zeitreise spricht nur die Seite
    const alone = this.night || this.time.on || (this.farView && this.near !== top.key && !!this.farMainOf(page));
    const away = standing(active, alone ? { ...page, no_fixed: true } : page, base, this.orient, { framed: !!photoStrip(page, photo, shown, this.orient, g), shown }).away;
    // Schriftfarbe und Stil wie auf der gezeigten Seite: hell auf Bildern, sonst nach ihrem Stil
    const type = ["photo", "camera", "music"].includes(page.background?.type ?? "none") ? "photo" : "none";
    const was = this.standPage;
    if (was?.tiles !== tiles || was.page.background.type !== type || was.page.theme !== page.theme)
      this.standPage = { tiles, page: { id: "_fixed", name: "", duration: 0, palette: "normal", background: { type }, theme: page.theme, widgets: tiles.map((w) => ({ ...w, portrait: fixedPos(w, "portrait") })) } };
    return html`<af-fixed
      class="standing"
      .bare=${true}
      ?quiet=${!!this.roomGround}
      .hass=${this.link.hass}
      .page=${this.standPage!.page}
      .away=${away}
      .ctx=${this.ctx}
      .busy=${this.occupied}
      .grid=${g}
      .mode=${this.mode}
      .openable=${this.touchLevel}
      ?inert=${this.locked || this.time.on || this.kids}
      .hinting=${this.touched}
      .orientation=${this.orient}
    ></af-fixed>`;
  }

  private renderControl() {
    if (!this.controlOpen) return nothing;
    const covered = !!(this.alarm || this.notice || this.pip);
    return html`<div class="ov control ${covered ? "covered" : ""}">
      <iframe src=${this.display?.control.dashboard || "/"} title="Home Assistant" @load=${this.onFrameLoad}></iframe>
      <div class="back" @click=${() => this.closeControl()}>${icon("back")}${t("Zurück zu Ambiframe")} <span class="num tick">· ${this.controlLeft} s</span></div>
    </div>`;
  }

  render() {
    if (!this.config || !this.display) return html`<div class="empty">${t("Kein Display konfiguriert")}</div>`;
    const g = this.grid;
    return html`<div
      class="stage ${this.dimming ? "dim" : ""} ${this.offlineShown ? "offline" : ""} ${this.touched ? "touched" : ""} ${this.detail ? "sheet" : ""} ${this.time.stage}"
      style="width:${g.w}px;height:${g.h}px;transform:translate(-50%,-50%) scale(${this.scale})${this.display?.oled ? `;translate:${this.shift[0] * this.scale}px ${this.shift[1] * this.scale}px;transition:translate 30s linear` : ""}"
      @click=${this.onTap}
      @pointerdown=${this.onPress}
      @pointermove=${this.onPressMove}
      @pointerup=${this.onPressEnd}
      @pointercancel=${this.onPressEnd}
      @pointerleave=${this.onPressEnd}
      @contextmenu=${(e: Event) => e.preventDefault()}
      @af-action=${this.onAction}
      @af-family=${this.onFamily}
      @af-detail=${this.openDetail}
      @af-video-end=${this.onVideoEnd}
      @af-video-alive=${this.onVideoAlive}
    >
      ${this.ground && this.layers.some((l) => l.bare)
        ? keyed(JSON.stringify(this.ground), html`<af-ground .hass=${this.link.hass} .page=${this.ground} .ctx=${this.ctx} .grid=${g} .mode=${this.mode} .orientation=${this.orient} inert></af-ground>`)
        : nothing}
      ${repeat(
        this.layers,
        (l) => l.key,
        (l) =>
          html`<af-page
            class="layer t-${l.trans.type} ${l.leaving ? "out" : ""} ${l.back ? "back" : ""} ${l.keep ? "keep" : ""} ${l.bare ? "bare" : ""} ${l.leaving && l.reveal ? "reveal" : ""}"
            data-key=${l.key}
            .keep=${l.keep}
            .bare=${!!l.bare}
            ?quiet=${!!this.roomGround}
            .from=${l.from}
            style="--t:${l.trans.duration}s;--af-motion-delay:${l.delay}s"
            .motionAt=${l.at}
            .hass=${this.link.hass}
            .past=${l.leaving ? undefined : this.time.moment}
            .page=${l.page}
            .ctx=${this.ctx}
            .photo=${l.photo}
            .fixed=${this.fixedTiles}
            .busy=${this.occupied}
            .grid=${g}
            .far=${this.farView && !this.time.on && this.near !== l.key}
            .mode=${this.mode}
            .openable=${this.touchLevel}
            ?inert=${this.locked || this.time.on || (this.kids && !l.page.kids)}
            .hinting=${this.touched}
            .orientation=${this.orient}
          ></af-page>`,
      )}
      ${this.renderFixed(g)}
      ${this.dusk ? html`<div class="dusk" style="opacity:${(this.dusk * 0.16).toFixed(3)}"></div>` : nothing}
      ${this.moments.chips()} ${this.notices.renderBadge()} ${this.dock.render()}
      ${this.moments.effect()} ${this.music.renderMini()} ${this.music.render()} ${this.moments.pip()} ${this.renderDetail()} ${this.renderPopup()} ${this.renderTickerDetail()} ${this.moments.notice()} ${this.moments.alarm()}
      ${this.renderAsk()} ${this.renderRoomHint()} ${this.renderToast()} ${this.quickMenu.renderNav()} ${this.quickMenu.renderTalk()} ${this.quickMenu.render()} ${this.renderVoice()} ${this.time.render()} ${this.notices.render()}
      ${this.offlineShown
        ? html`<div class="offline-note" role="status">${icon("wifi")}<span>${t("Keine Verbindung zu Home Assistant")} · ${t("Stand {time}", { time: fmtTime(new Date(this.link.since)) })}</span></div>`
        : nothing}
      ${this.zones ? renderZones({ config: this.config, display: this.display, page: this.pageById(this.currentPageId), events: this.eventsForDisplay(), tickers: this.pageTickers, news: tickerAllowed(this.ctx, this.config.design.news_band?.flow), bannerLook }) : nothing}
      <div class="dimmer" style="opacity:${this.screen.shade()}"></div>
    </div>
    ${this.renderControl()}`;
  }

  static styles = [
    themeTokens,
    photoTokens,
    nightTokens,
    stillStyles,
    dockStyles,
    noticeStyles,
    zoneStyles,
    baseStyles,
    transitionStyles,
    effectStyles,
    transitionBackStyles,
    enterStyles,
    menuStyles,
    travelStyles,
    momentStyles,
    popupStyles,
    pinStyles,
    hintStyles,
    musicStyles,
    lastStyles,
    ...stageStyles,
  ];
}

define("af-display", AfDisplay);
