// Die Anzeige: Wiedergabeliste, Ereignisse (Vollbild, Bild-im-Bild, Hinweis), Nacht und Bedienmodus
import { locale, resolveLang, setLang, t } from "../i18n";
import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { repeat } from "lit/directives/repeat.js";
import { ForecastStore, PhotoProvider, preload, tallPhoto, type DisplayContext } from "../data";
import { fontStack } from "../fonts";
import { MDI_MAP, anyIcon, iconSvg } from "../icons";
import { THEME_DEFS, digitFace, normalizeTheme, seasonTheme, stillStyles, themeTokens, PALETTES, dayHue, airOf, withAir, motionOf, motionVars, tickerLookOf, haThemeLook, haThemeName } from "../styles";
import type { CardStyle, DisplayConfig, EventConfig, Hass, HassEntity, PageConfig, Photo, TapAction, TransitionConfig, AmbiframeConfig, WidgetConfig } from "../types";
import { triggered } from "../events";
import { playSound, stopSound } from "../sound";
import { checkCondition, checkConditions, customStyle, duration, effectiveConfig, fmt, fmtTime, mergeHistory, type HistoryEntry, type TickerDetail } from "../util";
import { define } from "../widgets/base";
import "../widgets/media";
import { BASE, gridFor, layoutOf, type Grid, type Orientation, type Pos } from "./grid";
import "./ambient";
import { TickerDock, dockStyles } from "./dock";
import { leaveToDashboard } from "./leave";
import { coverTokens, loadPalette, registerCoverProperties, type Hsl } from "./cover";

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
}

/** Sanfter Standard: erst ausblenden, dann einblenden, zusammen 2,4 s */
export const DEFAULT_TRANSITION: TransitionConfig = { type: "fade", duration: 2.4 };

/** Kartenstil für alle Widgets (design.card_style) – überschreibt die Kartenwerte des Stils */
const CARD_TOKENS = ["--af-card-filter", "--af-card-border", "--af-card-rule", "--af-card-shadow", "--af-card-tint"] as const;
const CARD_STYLES: Record<CardStyle, Partial<Record<(typeof CARD_TOKENS)[number] | "--af-card", string>>> = {
  solid: {
    "--af-card": "color-mix(in srgb, var(--af-ink) 7%, var(--af-bg))",
    "--af-card-filter": "none",
    "--af-card-border": "1px solid var(--af-line)",
    "--af-card-rule": "1px solid var(--af-line)",
  },
  glass: {
    "--af-card": "color-mix(in srgb, var(--af-bg) 40%, transparent)",
    "--af-card-filter": "blur(22px) saturate(1.4)",
    "--af-card-border": "1px solid color-mix(in srgb, var(--af-ink) 14%, transparent)",
    "--af-card-rule": "1px solid color-mix(in srgb, var(--af-ink) 22%, transparent)",
    "--af-card-shadow": "0 14px 40px rgba(0, 0, 0, 0.18)",
  },
  outline: {
    "--af-card": "transparent",
    "--af-card-filter": "none",
    "--af-card-border": "1.5px solid color-mix(in srgb, var(--af-ink) 24%, transparent)",
    "--af-card-rule": "1.5px solid color-mix(in srgb, var(--af-ink) 24%, transparent)",
    "--af-card-shadow": "none",
    "--af-card-tint": "transparent",
  },
  none: {
    "--af-card": "transparent",
    "--af-card-filter": "none",
    "--af-card-border": "none",
    "--af-card-rule": "none",
    "--af-card-shadow": "none",
    "--af-card-tint": "transparent",
  },
};
interface Overlay {
  ev: EventConfig;
  at: Date;
  secs: number;
  seq: number;
}
interface PipOverlay extends Overlay {
  text: string;
  /** Kamera im Vollbild (angetippt oder „gleich im Vollbild“); secs 0 = bis man sie schließt */
  full?: boolean;
  /** Zweite Kamera meldet gleichzeitig: beide Streams nebeneinander */
  also?: EventConfig;
}
interface NoticeOverlay extends Overlay {
  duration?: number;
  cost?: number | null;
}
interface Chip {
  id: string;
  icon?: string;
  text: string;
  at: Date;
  /** Zeitpunkt (ms), ab dem die Erinnerung verschwindet; fehlt = bis angetippt */
  until?: number;
}
/** Ein Ereignis zeigt eine Seite anstelle der Wiedergabeliste. */
interface Takeover {
  ev: EventConfig;
  firstAt: number;
  lastAt: number;
  test: boolean;
}
interface MediaOverlay extends Overlay {
  entity: string;
  style: "card" | "fullscreen";
  key: string;
  /** Beispieldaten für „Testen“, wenn gerade nichts läuft */
  demo?: HassEntity;
}

/** Alle Auslöser eines Ereignisses: `entity` plus `entities`, ohne Doppelte. */
const triggersOf = (ev: EventConfig): string[] => [...new Set([ev.entity, ...(ev.entities ?? [])].filter((e): e is string => !!e))];

/** Kennung des laufenden Titels – leer, wenn nichts mit Titel spielt. */
const mediaKey = (s?: HassEntity): string => {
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

const NIGHT_FALLBACK: PageConfig = {
  id: "__nacht",
  name: "Nacht",
  duration: 60,
  background: { type: "none" },
  palette: "night",
  widgets: [
    { id: "uhr", type: "clock", x: 3, y: 3, w: 6, h: 2, options: { align: "center", valign: "end" } },
    { id: "datum", type: "date", x: 3, y: 5, w: 6, h: 1, options: { align: "center" } },
  ],
};

const readLocal = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const writeLocal = (key: string, value: string): void => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* privates Fenster – dann eben nur bis zum Neuladen */
  }
};

interface FullyScreen {
  turnScreenOff?: (keepAlive?: boolean) => void;
  getScreenBrightness?: () => number;
  setScreenBrightness?: (level: number) => void;
}

/** So lange bleibt eine von Hand gewählte Seite (Pfeile), bevor die Wiedergabe weiterläuft */
const MANUAL_HOLD_S = 30;

const icon = (name?: string) => iconSvg(name ? MDI_MAP[name] ?? name : undefined);

/** Fully Kiosk: Bildschirm wecken, falls die JavaScript-Schnittstelle aktiv ist. */
const fully = () => (window as unknown as { fully?: { turnScreenOn?: () => void; stopScreensaver?: () => void } }).fully;

const wakeScreen = () => {
  try {
    fully()?.turnScreenOn?.();
  } catch {
    /* kein Fully */
  }
};


/** Einblendungen, die sich wegwischen lassen, und ab welcher Strecke (px) */
/** Dauer der Hell/Dunkel-Überblendung (View Transition) – die Regeln gelten nur im Dokument, nicht im Shadow DOM */
const fadeStyle = (): void => {
  if (document.getElementById("af-fade")) return;
  const st = document.createElement("style");
  st.id = "af-fade";
  st.textContent = "::view-transition-old(root),::view-transition-new(root){animation-duration:1.6s;animation-timing-function:ease}";
  document.head.append(st);
};

/** „Zufällig“: jedes Mal ein anderer ruhiger Wechsel (ohne Würfel/Blättern – die wirken in Folge unruhig) */
const RANDOM_TRANSITIONS: TransitionConfig["type"][] = ["fade", "blur", "slide", "zoom", "flip", "curtain", "circle", "rise"];

/**
 * Bleibende Widgets: gleiches Widget (Art, Optionen, Darstellung) an gleicher Stelle auf alter und neuer Seite.
 * Nur bei gleichem Hintergrund – sonst wechselt er ohnehin sichtbar. Dieselbe Seite noch einmal: alles neu (Bewegung abspielen).
 */
export const staying = (a: PageConfig, b: PageConfig, o: Orientation): { prev: Set<string>; next: Set<string> } | undefined => {
  const ba = a.background ?? { type: "none" };
  const bb = b.background ?? { type: "none" };
  if (a.id === b.id || ba.type !== bb.type || ba.color !== bb.color || ba.type === "camera" || a.palette !== b.palette) return undefined;
  const la = layoutOf(a.widgets ?? [], o);
  const lb = layoutOf(b.widgets ?? [], o);
  const sig = (w: WidgetConfig, l: Record<string, Pos>) => (l[w.id] ? JSON.stringify([w.type, w.options ?? {}, w.look ?? {}, l[w.id]]) : "");
  const old = new Map((a.widgets ?? []).map((w) => [sig(w, la), w.id] as const).filter(([k]) => k));
  const prev = new Set<string>();
  const next = new Set<string>();
  for (const w of b.widgets ?? []) {
    const id = old.get(sig(w, lb));
    if (!id) continue;
    prev.add(id);
    next.add(w.id);
    old.delete(sig(w, lb));
  }
  return next.size ? { prev, next } : undefined;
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
const EXITS = ".effect, .ov:not(.control), .camfull, .pip, .mcard, .mmini, .chips > .chip:not(.clear), .toast";

/** Optik des Musik-Banners (Karte und Mini-Karte): Ecke, Größe, Hintergrund, Form */
const bannerLook = (ev: EventConfig): string =>
  [`pos-${ev.mini_position ?? "bottom-right"}`, ev.mini_size ? `size-${ev.mini_size}` : "", ev.mini_background === "none" ? "bare" : "", ev.mini_layout && ev.mini_layout !== "card" ? `lay-${ev.mini_layout}` : ""].join(" ");

const SWIPEABLE = ["pip", "mcard", "notice", "alarm", "chip"];
const SWIPE_AWAY = 90;

export class AfDisplay extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false, noAccessor: true },
    displayId: { attribute: "display-id" },
    /** Gerendert für den Videostream (Puppet): ohne Bedienelemente */
    streamMode: { type: Boolean, attribute: "stream-mode" },
    shift: { state: true },
    preview: { type: Boolean },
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
    layers: { state: true },
    alarm: { state: true },
    pip: { state: true },
    notice: { state: true },
    media: { state: true },
    chips: { state: true },
    chipsOpen: { state: true },
    historyOpen: { state: true },
    historyFilter: { state: true },
    controlOpen: { state: true },
    controlLeft: { state: true },
    popup: { state: true },
    tickerDetail: { state: true },
    ask: { state: true },
    menu: { state: true },
    menuPages: { state: true },
    toast: { state: true },
    scale: { state: true },
    night: { state: true },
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
  /** Über HA pausiert: die Wiedergabeliste bleibt stehen */
  private paused = false;
  /** Antippen: Pop-up mit Karte, Rückfrage und kurze Rückmeldung */
  private popup?: { action: TapAction; seq: number };
  private popupTimer?: number;
  private ask?: { text: string; answer: (yes: boolean) => void };
  private toast?: { text: string; seq: number; bad?: boolean };
  private toastTimer?: number;
  private ringTimer?: number;
  /** Ereignis, dessen Ton gerade (wiederholt) spielt */
  private ringFor = "";
  private pausedPage?: string;

  private layers: Layer[] = [];
  private alarm?: Overlay;
  private pip?: PipOverlay;
  private notice?: NoticeOverlay;
  private media?: MediaOverlay;
  private chips: Chip[] = [];
  private chipsOpen = false;
  /** Mitteilungszentrale: Einträge, für welches Display geladen, offen, Timer zum Schließen */
  private history: HistoryEntry[] = [];
  private historyLoaded = "";
  private historyOpen = false;
  private historyFilter: "all" | "door" | "camera" | "info" = "all";
  private historyTimer?: number;
  private chipsTimer?: number;
  /** Mini-Karte: aktueller Titel (Ereignis|Titel) und seit wann er gezeigt wird; ob sie gerade zu sehen ist */
  private miniKey = "";
  private miniSince = 0;
  private miniShown = false;
  private controlOpen = false;
  /** Schnellmenü (lang auf eine freie Stelle drücken) */
  private menu = false;
  /** Schnellmenü zeigt die Liste der Seiten zum direkten Hinspringen */
  private menuPages = false;
  /** Gäste-Modus (aus HA, für alle Displays): private Seiten werden übersprungen */
  private guest = false;
  private kids = false;
  private menuTimer?: number;
  private pressTimer?: number;
  private pressAt?: { x: number; y: number };
  /** Einblendung, die gerade mit dem Finger zur Seite geschoben wird */
  private swipe?: { el: HTMLElement; kind: string; x: number; y: number; dx: number };
  private swallowTap = false;
  /** Töne von Hand stumm bis zu diesem Zeitpunkt (ms) */
  private muteUntil = Number(readLocal("ambiframe-mute-until") ?? 0);
  private controlLeft = 0;
  private scale = 1;
  private night = false;

  private started = false;
  private idx = -1;
  private seq = 0;
  private layerSeq = 0;
  private rotationTimer?: number;
  private alarmTimer?: number;
  private pipTimer?: number;
  private noticeTimer?: number;
  private controlTimer?: number;
  private takeover?: Takeover;
  private takeoverTimer?: number;
  private mediaTimer?: number;
  private mediaQueue?: number;
  private mediaTicker?: number;
  /** Laufender Anlass-Effekt (Ereignis-Art „effect“) */
  private effect?: { ev: EventConfig; seq: number };
  private effectTimer?: number;
  /** Farben aus dem laufenden Cover (design.cover_colors) */
  private coverPal?: Hsl[];
  private coverUrl?: string;
  private coverClear?: number;
  private coverGen = 0;
  private mediaPoll?: number;
  private miniTicker?: number;
  private lastMediaKey = "";
  private lastMediaAt = 0;
  private mediaShown = new Map<string, number>();
  private lastFired = new Map<string, number>();
  private resize?: ResizeObserver;
  private forecasts = new ForecastStore();
  private photos = new PhotoProvider(
    () => this.hass,
    () => this.config?.photos,
  );
  private ctx?: DisplayContext;

  get display(): DisplayConfig | undefined {
    return this.config?.displays.find((d) => d.id === this.displayId) ?? this.config?.displays[0];
  }

  private pageById(id?: string): PageConfig | undefined {
    return this.config?.pages.find((p) => p.id === id);
  }

  connectedCallback(): void {
    super.connectedCallback();
    registerCoverProperties();
    // In der HA-App (iPad/iPhone) liegt in einer Ecke das Zahnrad für die Kiosk-Einstellungen
    if (/Home ?Assistant\//.test(navigator.userAgent)) this.setAttribute("app", "");
    this.resize = new ResizeObserver(() => this.measure());
    this.resize.observe(this);
    this.mediaPoll = window.setInterval(() => this.mediaTick(), 15e3);
    // Mini-Karte: Fortschritt nachführen und nach der Pause wieder ausblenden
    this.miniTicker = window.setInterval(() => {
      // Laufband für Zuhause: „seit 40 min“ und „erst nach …“ laufen mit der Zeit weiter
      if (this.nowPlaying() || this.miniShown || this.config?.design.home_ticker?.length) this.requestUpdate();
      this.pruneChips();
    }, 5e3);
    if (this.started) this.restart();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resize?.disconnect();
    void this.historyUnsub?.then((u) => u()).catch(() => undefined);
    this.historyUnsub = undefined;
    for (const t of [this.menuTimer, this.pressTimer, this.rotationTimer, this.alarmTimer, this.pipTimer, this.noticeTimer, this.takeoverTimer, this.mediaTimer, this.mediaQueue, this.popupTimer, this.tickerDetailTimer, this.toastTimer]) clearTimeout(t);
    for (const t of [this.shiftTimer, this.controlTimer, this.mediaTicker, this.mediaPoll, this.miniTicker, this.ringTimer]) clearInterval(t);
  }

  /** Ausrichtung und Bühnengröße aus dem Platz, den das Display hat – auch nach dem Drehen des Geräts */
  private measure(): void {
    const width = this.offsetWidth;
    const height = this.offsetHeight;
    if (!width || !height) return;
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
      el.querySelectorAll("af-camera-view").forEach((c) => c.remove());
      el.classList.add("leaving");
      parent.prepend(el);
      window.setTimeout(() => el.remove(), 500);
    }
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
    if (changed.has("config") || changed.has("forceOrientation") || changed.has("displayId")) this.measure();
    if (changed.has("hass")) {
      this.forecasts.setHass(this.hass);
      const old = changed.get("hass") as Hass | undefined;
      if (old && this.hass && this.started) this.processChanges(old, this.hass);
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
    if (changed.has("config") || changed.has("preview") || changed.has("still") || changed.has("displayId") || changed.has("streamMode") || changed.has("eink")) {
      const a = design?.ambient;
      const ambient = { type: this.still || this.eink ? "none" : (a?.type ?? THEME_DEFS.find((t) => t.id === resolved.theme)?.ambient ?? "none"), strength: a?.strength ?? 1, speed: a?.speed ?? "slow", color: a?.color, weather: a?.weather };
      // Laufband: im Videostream steht es (Einzelbilder), auf dem Fernseher ruckelt es – dort ohne eigene Wahl aus
      const ticker = !this.streamMode && !this.eink && (d?.ticker ?? d?.profile !== "tv");
      const def = THEME_DEFS.find((t) => t.id === resolved.theme);
      this.ctx = this.config
        ? { forecasts: this.forecasts, config: this.config, preview: this.preview, ambient, displayId: d?.id, ticker, tiles: !!def?.tiles, flap: !!def?.flap, still: this.still || this.eink, gap: this.config.design?.gap, theme: this.theme }
        : undefined;
      if (changed.has("config")) this.photos.reload();
    }
    this.applyMode(resolved.light);
    if (changed.has("hass") || changed.has("config")) this.watchCover();
    this.updateShift();
    const nightEntity = d?.night?.entity;
    const night = !!nightEntity && this.hass?.states[nightEntity]?.state === "on";

    if (!this.started && this.hass && this.config && d) {
      this.started = true;
      this.night = night;
      this.restart();
    } else if (this.started && this.fixedPage && changed.has("config") && !changed.has("fixedPage") && night === this.night) {
      const page = this.pageById(this.fixedPage);
      if (page) this.layers = this.layers.map((l) => (l.leaving ? l : { ...l, page }));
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
    const evening = design?.evening !== "off" && sunDown && next === "dark";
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

  /**
   * Bildschirm aus, solange alle unter screen_off.away unterwegs sind – außer während Klingel, Bild-im-Bild oder
   * einer eingeblendeten Seite. Unbekannte Zustände zählen nicht als weg, damit der Bildschirm nicht grundlos ausgeht.
   */
  private screenOff = false;
  private updateScreenOff(): void {
    const away = this.display?.screen_off?.away ?? [];
    const gone = (id: string) => !["home", "unknown", "unavailable", undefined].includes(this.hass?.states[id]?.state);
    const want = !this.preview && !this.streamMode && away.length > 0 && away.every(gone) && !this.alarm && !this.pip && !this.takeover;
    if (want === this.screenOff) return;
    this.screenOff = want;
    this.toggleAttribute("asleep", want);
    const f = (window as unknown as { fully?: { turnScreenOff?: (keepAlive?: boolean) => void; turnScreenOn?: () => void } }).fully;
    try {
      if (want) f?.turnScreenOff?.(true);
      else f?.turnScreenOn?.();
    } catch {
      /* ältere Fully-Version – dann bleibt nur die schwarze Fläche */
    }
  }

  protected updated(): void {
    this.updateScreenOff();
    this.subscribeHistory();
    // Höhe der Laufbänder unten – Bildunterschriften der Seite rücken darüber
    const look = this.eink ? "bar" : tickerLookOf(this.theme, this.display?.design?.ticker_look ?? this.config?.design.ticker_look);
    this.dock.afterUpdate(look);
    // Akzentfarbe und Schriften aus dem Design direkt am Host – so gelten sie auch für abgeleitete Werte
    const design = this.config?.design;
    const set = (name: string, value?: string) => (value ? this.style.setProperty(name, value) : this.style.removeProperty(name));
    // Farbpalette unter den eigenen Farben
    // Hemma-Stile und „Wie mein HA-Theme“: Farben, Schrift, Ecken live aus dem HA-Theme – eigene Werte gehen vor
    const themes = (this.hass as { themes?: unknown } | undefined)?.themes;
    const ht = haThemeLook(themes, haThemeName(this.theme, this.display?.design?.ha_theme ?? design?.ha_theme, themes), this.mode);
    const c = { ...ht.colors, ...(design?.accent && { accent: design.accent }), ...PALETTES[design?.palette ?? ""]?.[this.mode], ...design?.colors?.[this.mode] };
    const mix = (color: string | undefined, pct: number) => (color ? `color-mix(in srgb, ${color} ${pct}%, transparent)` : undefined);
    // Lesbarkeit: kleinere Texte größer, gedämpfte Schrift kräftiger (Display vor Design)
    const size = (this.kids && this.display?.kids_text_size) || (this.display?.text_size ?? design?.text_size ?? "normal");
    set("--af-fs", size === "large" ? "1.15" : size === "xlarge" ? "1.3" : size === "far" ? "1.6" : undefined);
    // aus der Ferne: Kleingedrucktes entfällt (widgetStyles) · Zahlen und Balken ohne Bewegung, wenn abgeschaltet
    set("--af-far", size === "far" ? "1" : undefined);
    // Bewegung von Balken, Kurven und Ringen: eigene Wahl oder passend zum Stil dieses Displays
    for (const [k, v] of Object.entries(motionVars(motionOf(design, undefined, this.theme)))) set(k, v);
    const high = (this.display?.contrast ?? design?.contrast) === "high";
    set("--af-c2", high ? "0.9" : undefined);
    set("--af-c3", high ? "0.72" : undefined);
    const ink = c.ink ?? (high ? "var(--af-ink)" : undefined);
    set("--af-accent", c.accent ?? design?.accent);
    set("--af-accent-soft", mix(c.accent ?? design?.accent, 14));
    set("--af-bg", c.bg);
    set("--af-bg-art", c.bg ? "none" : undefined);
    set("--af-ink", c.ink);
    set("--af-ink-2", mix(ink, high ? 86 : 66));
    set("--af-ink-3", mix(ink, high ? 66 : 40));
    set("--af-line", mix(ink, high ? 20 : 12));
    set("--af-surface", mix(c.ink, 5));
    // Kartenstil aller Widgets – eine eigene Kartenfarbe geht vor (außer bei „nur Umriss“ und „ohne Fläche“)
    const cs = design?.card_style ? CARD_STYLES[design.card_style] : {};
    const bare = design?.card_style === "outline" || design?.card_style === "none";
    for (const name of CARD_TOKENS) set(name, cs[name]);
    set("--af-card", c.card && !bare ? mix(c.card, Number(c.card_opacity ?? 100)) : cs["--af-card"]);
    set("--af-good", c.good);
    set("--af-alert", c.alert);
    set("--af-cold", c.cold);
    set("--af-warn", ht.warn);
    set("--af-card-radius", design?.radius != null ? `${design.radius}px` : ht.radius);
    set("--af-display", fontStack(design?.fonts?.display) || ht.font);
    // Eigene Schriften: Ziffern weiter aus der (eigenen oder Stil-)Titelschrift, wie in den Stilen
    const def = THEME_DEFS.find((x) => x.id === this.theme);
    const own = design?.fonts?.display || design?.fonts?.text;
    const face = def?.shared["num-font"] ? "" : digitFace(fontStack(design?.fonts?.display) || def?.shared.display);
    set("--af-sans", own ? [face, fontStack(design?.fonts?.text) || def?.shared.sans].filter(Boolean).join(", ") : ht.font);
    set("--af-sans-plain", own ? fontStack(design?.fonts?.text) || def?.shared.sans : ht.font);
    // Farben vom Cover zuletzt – sie gehen vor Stil und eigenen Farben, solange Musik läuft
    // Tagesverlauf: wie die Cover-Farben, nur nach der Uhrzeit (Cover geht vor)
    // E-Ink: keine Farben aus Cover oder Tageszeit (Graustufen, kein Überblenden)
    const hue = design?.palette === "tagesverlauf" && !this.eink ? dayHue(new Date()) : undefined;
    const pal = this.eink ? undefined : this.coverPal ?? (hue === undefined ? undefined : [0, 30, -30].map((d) => ({ h: (hue + d + 360) % 360, s: 0.6, l: 0.5 })));
    const cover = pal ? coverTokens(pal, this.mode) : {};
    for (const name of ["--af-cover-tint", "--af-cover-1", "--af-cover-2", "--af-cover-3"]) set(name, cover[name]);
    if (cover["--af-accent"]) set("--af-accent", cover["--af-accent"]);
    if (cover["--af-bg"]) set("--af-bg", cover["--af-bg"]);
    // Eigenes CSS als letzter Stil im Shadow-DOM
    customStyle(this.renderRoot, design?.css);
  }

  /** Cover des laufenden Players beobachten; nach 15 s ohne Musik zurück zu den Farben des Stils */
  private watchCover(): void {
    const design = this.config?.design;
    const states = this.hass?.states ?? {};
    const players = design?.cover_players?.length ? design.cover_players : Object.keys(states).filter((id) => id.startsWith("media_player."));
    const pic = design?.cover_colors
      ? players.map((id) => states[id]).find((s) => s?.state === "playing" && s.attributes.entity_picture)?.attributes.entity_picture
      : undefined;
    if (typeof pic === "string") {
      clearTimeout(this.coverClear);
      this.coverClear = undefined;
      if (pic === this.coverUrl) return;
      this.coverUrl = pic;
      const gen = ++this.coverGen;
      void loadPalette(pic).then((pal) => {
        if (gen !== this.coverGen || !pal) return;
        this.coverPal = pal;
        this.requestUpdate();
      });
      return;
    }
    if (!this.coverPal || this.coverClear) return;
    const reset = () => {
      this.coverPal = this.coverUrl = this.coverClear = undefined;
      this.coverGen++;
      this.requestUpdate();
    };
    // Ausgeschaltet: sofort zurück; sonst Pause zwischen zwei Titeln abwarten
    if (!design?.cover_colors) reset();
    else this.coverClear = window.setTimeout(reset, 15e3);
  }

  /** Übergang einer Seite: Seite > Display > Design > Standard */
  private transitionFor(page: PageConfig): TransitionConfig {
    const t = { ...DEFAULT_TRANSITION, ...this.config?.design.transition, ...this.display?.transition, ...page.transition };
    const duration = Math.max(0.2, Math.min(10, Number(t.duration) || DEFAULT_TRANSITION.duration));
    // E-Ink: Seitenwechsel ohne Übergang – jedes Zwischenbild wäre ein eigenes Neuzeichnen des Bildschirms
    if (this.eink) return { type: "fade", duration: 0 };
    // Unschärfe über die ganze Seite ist teuer – schwache Geräte und Videostream blenden stattdessen über
    if (t.type === "random") t.type = RANDOM_TRANSITIONS[Math.floor(Math.random() * RANDOM_TRANSITIONS.length)];
    if (t.type === "blur" && (lowEnd() || this.streamMode)) t.type = "fade";
    return { type: t.type ?? "fade", duration: this.preview ? Math.min(0.5, duration) : duration };
  }

  /* ───────── Wiedergabeliste ───────── */

  private restart(): void {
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
    clearTimeout(this.rotationTimer);
    this.next();
  };

  /** Aktuelle Seite noch einmal erscheinen lassen – Studio-Knopf „Bewegung abspielen“ */
  replay(): void {
    const page = this.layers.filter((l) => !l.leaving).at(-1)?.page;
    if (page) void this.show(page);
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
  private browse(dir: 1 | -1): void {
    this.step(dir, MANUAL_HOLD_S);
  }

  private step(dir: 1 | -1, hold?: number): void {
    clearTimeout(this.rotationTimer);
    const d = this.display;
    if (!d || this.takeover) return;
    if (this.fixedPage) {
      const page = this.pageById(this.fixedPage);
      if (page) void this.show(page);
      return;
    }
    if (this.night) {
      void this.show(this.pageById(d.night?.page) ?? NIGHT_FALLBACK);
      return;
    }
    const list = d.playlist;
    const where = { display: d.id, orientation: this.orient };
    for (let i = 0; i < list.length; i++) {
      this.idx = (((this.idx < 0 && dir < 0 ? 0 : this.idx) + dir) % list.length + list.length) % list.length;
      const item = list[this.idx];
      const page = this.pageById(item.page);
      if (page && this.pageAllowed(page) && checkConditions(this.hass, item.show_if, where) && checkConditions(this.hass, page.show_if, where)) {
        void this.show(page, dir < 0);
        if (this.paused) this.pausedPage = page.id;
        else this.rotationTimer = window.setTimeout(() => this.next(), hold !== undefined ? hold * 1000 * this.speed : this.pageMs(page, item.duration));
        return;
      }
    }
    // Keine Seite erfüllt ihre Bedingung: in einer Minute erneut versuchen
    this.rotationTimer = window.setTimeout(() => this.next(), 60e3);
  }

  /* ───────── Steuerung aus Home Assistant ───────── */

  /** Seite der gerade sichtbaren Ebene */
  get currentPageId(): string | undefined {
    return this.layers.filter((l) => !l.leaving).at(-1)?.page.id;
  }

  /** Läuft gerade etwas, das ein Neuladen stören würde? */
  get busy(): boolean {
    return !!(this.alarm || this.pip || this.notice || this.takeover || this.media || this.controlOpen || this.popup || this.tickerDetail || this.ask);
  }

  /** Seite zeigen – für ihre normale Dauer, danach geht die Wiedergabeliste dort weiter (außer pausiert). */
  showPage(id: string): void {
    const page = this.pageById(id);
    if (!page) return;
    clearTimeout(this.rotationTimer);
    clearTimeout(this.takeoverTimer);
    this.takeover = undefined;
    const list = this.display?.playlist ?? [];
    const i = list.findIndex((p) => p.page === id);
    if (i >= 0) this.idx = i;
    void this.show(page);
    if (this.paused) this.pausedPage = id;
    else this.rotationTimer = window.setTimeout(() => this.next(), this.pageMs(page, i >= 0 ? list[i].duration : undefined));
  }

  /** Gäste- und Kinder-Modus: private Seiten nie; im Kinder-Modus nur Seiten „Für Kinder“, falls es welche gibt */
  private pageAllowed(page: PageConfig): boolean {
    if ((this.guest || this.kids) && page.private) return false;
    return !this.kids || page.kids === true || !this.config?.pages.some((p) => p.kids);
  }

  /** Kinder-Modus an/aus (Befehl aus HA) */
  setKids(on: boolean): void {
    if (on === this.kids) return;
    this.kids = on;
    this.requestUpdate();
    const cur = this.pageById(this.currentPageId);
    if (on && cur && !this.pageAllowed(cur) && !this.fixedPage) this.next();
  }

  /** Gäste-Modus an/aus (Befehl aus HA). Steht gerade eine private Seite, geht es gleich weiter. */
  setGuest(on: boolean): void {
    if (on === this.guest) return;
    this.guest = on;
    this.requestUpdate();
    if (on && this.pageById(this.currentPageId)?.private && !this.fixedPage) this.next();
  }

  /** Taste (Ereignisart „control“): blättern, anhalten oder zu einer Seite springen */
  private control(ev: EventConfig): void {
    const a = ev.action ?? "next";
    if (a === "next" || a === "prev") this.browse(a === "next" ? 1 : -1);
    else if (a === "pause") void this.togglePause();
    else if (a === "page" && ev.page) this.showPage(ev.page);
    wakeScreen();
  }

  private async togglePause(): Promise<void> {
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
    this.rotationTimer = window.setTimeout(() => this.next(), (page?.duration ?? 30) * 1000 * this.speed);
  }

  private pendingPhoto?: { photo: Photo; size: { w: number; h: number }; at: number };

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

  private async show(page: PageConfig, back = false): Promise<void> {
    const key = ++this.layerSeq;
    let photo: Photo | null = null;
    if (page.background?.type === "photo") {
      // zurückgelegtes Foto nur kurz gültig (iCloud-Adressen laufen ab)
      const pending = this.pendingPhoto && Date.now() - this.pendingPhoto.at < 5 * 60e3 ? this.pendingPhoto : undefined;
      const got = pending ?? (await this.loadPhoto());
      this.pendingPhoto = undefined;
      photo = got?.photo ?? null;
      const mode = this.config?.photos?.portrait ?? "pair";
      const r = this.getBoundingClientRect();
      if (got && photo && mode !== "fill" && tallPhoto(got.size) && r.width > r.height) {
        const second = mode === "pair" ? await this.loadPhoto() : null;
        if (second && tallPhoto(second.size) && second.photo.url !== photo.url) {
          photo = { ...photo, pair: second.photo.url, credit: [photo.credit, second.photo.credit].filter(Boolean).join(" · ") };
        } else {
          // Querformat-Foto kommt beim nächsten Mal dran, statt verloren zu gehen
          this.pendingPhoto = second && second.photo.url !== photo.url ? { ...second, at: Date.now() } : undefined;
          photo = { ...photo, fit: true };
        }
      }
    }
    if (key !== this.layerSeq) return; // inzwischen überholt
    const trans = this.transitionFor(page);
    const prev = this.layers.filter((l) => !l.leaving).at(-1);
    const same = prev && (trans.type === "fade" || trans.type === "blur") && trans.duration ? staying(prev.page, page, this.orient) : undefined;
    // Bewegung erst, wenn die neue Seite weitgehend zu sehen ist – sonst ist sie vorbei, bevor man sie sieht
    // die neue Seite blendet von 38 % bis 100 % des Wechsels ein – bei 62 % ist sie etwa zur Hälfte da
    const delay = Math.round(trans.duration * 0.62 * 100) / 100;
    const layer = { key, page, photo, leaving: false, trans, delay, at: performance.now() + delay * 1000, back, keep: same?.next };
    this.layers = [...this.layers.filter((l) => !l.leaving).map((l) => ({ ...l, leaving: true, trans, back, keep: l === prev ? same?.prev : undefined })), layer];
    window.setTimeout(() => {
      this.layers = this.layers.filter((l) => !l.leaving || l.key > key);
    }, trans.duration * 1000 + 150);
    // Wenn alles steht: später erscheinende Balken (Daten kommen nach) warten nicht mehr auf den Seitenwechsel
    window.setTimeout(() => {
      this.layers = this.layers.map((l) => (l.key === key ? { ...l, delay: 0 } : l));
    }, delay * 1000 + 8000);
    // Für HA (Entität „Seite“) und den Herzschlag
    this.dispatchEvent(new CustomEvent("af-page", { detail: page.id, bubbles: true, composed: true }));
  }

  /* ───────── Ereignisse ───────── */

  private eventsForDisplay(): EventConfig[] {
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
        if (triggered(ev, o, n)) {
          this.fire(ev, o, n);
          continue;
        }
        // „Jede Änderung“ ist ein Moment, kein Zustand – Ende nur über Dauer oder Antippen
        if (ev.to === "*") continue;
        // Gerät läuft wieder → Erinnerung erledigt (abschaltbar)
        if (ev.kind === "info" && ev.from && n.state === ev.from && ev.reminder_clear !== false) this.removeChip(ev.id);
        // Klingel vorbei → noch kurz stehen lassen
        if (this.alarm?.ev.id === ev.id && n.state !== ev.to) this.holdAlarm();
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
        this.remember(ev);
      }
      return;
    }
    // Kamera auf diesem Gerät für eine Weile ausgeblendet: kein Bild, kein Ton, kein Wecken
    if (ev.kind === "live" && this.snoozed(ev.id)) return;
    if (ev.kind !== "media") this.remember(ev);
    if (ev.sound && ev.kind !== "media" && !quiet && !this.displayMuted()) this.ring(ev);
    if (ev.kind === "media") {
      // Liedwechsel weckt den Bildschirm nicht; die Mini-Karte steht ohnehin, solange etwas läuft
      if (n && (ev.style !== "mini" || ev.mini_full)) this.queueMedia(ev, n.entity_id);
      return;
    }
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
      const dur = o && n ? at.getTime() - new Date(o.last_changed).getTime() : undefined;
      const cost = ev.cost ? parseFloat(this.hass?.states[ev.cost]?.state ?? "") : NaN;
      this.openNotice(ev, at, dur, Number.isFinite(cost) && cost > 0 ? cost : null);
    }
    wakeScreen();
  }

  /** Zusatztext eines Ereignisses: Zustand oder Attribut einer Entität (z. B. KI-Beschreibung, NINA-Überschrift). */
  private eventText(ev: EventConfig, hass = this.hass): string {
    if (!ev.text) return "";
    const s = hass?.states[ev.text];
    const v = ev.text_attribute ? s?.attributes[ev.text_attribute] : s?.state;
    return v == null || v === "unknown" || v === "unavailable" ? "" : String(v);
  }

  /** Liegt jetzt in der Ruhezeit des Ereignisses? */
  private inQuiet(ev: EventConfig): boolean {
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
  private volumeFor(ev: EventConfig): number {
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

  testEvent(id: string): void {
    const ev = this.config?.events.find((e) => e.id === id);
    if (!ev) return;
    if (ev.kind === "control") return this.control(ev);
    if (ev.sound && ev.kind !== "media") this.ring(ev);
    if (ev.kind === "info") this.openNotice(ev, new Date(), 102 * 60e3, 0.63);
    else if (ev.kind === "live") this.openPip(ev);
    else if (ev.kind === "page") this.openTakeover(ev, true);
    else if (ev.kind === "effect") this.openEffect(ev);
    else if (ev.kind === "media") {
      const playing = triggersOf(ev).find((id) => mediaKey(this.hass?.states[id]));
      void this.openMedia(ev, playing ?? triggersOf(ev)[0] ?? "media_player.demo", { force: true, demo: !playing });
    } else this.openAlarm(ev);
  }

  /** Anlass: Konfetti, Feuerwerk, Herzen … für eine Weile über allem, auf Wunsch mit großem Titel */
  private openEffect(ev: EventConfig): void {
    if (this.eink) return; // Konfetti & Co. nur als Bewegung sinnvoll
    clearTimeout(this.effectTimer);
    this.effect = { ev, seq: ++this.seq };
    this.effectTimer = window.setTimeout(() => {
      this.effect = undefined;
      this.requestUpdate();
    }, this.secs(ev.duration ?? 30) * 1000);
    this.requestUpdate();
  }

  private renderEffect() {
    const e = this.effect;
    if (!e) return nothing;
    const title = e.ev.title ?? "";
    return html`<div class="effect ${title ? "titled" : ""}" @click=${() => ((this.effect = undefined), this.requestUpdate())}>
      <af-ambient .type=${e.ev.effect ?? "confetti"} .strength=${3} .speed=${"normal"}></af-ambient>
      ${title ? html`<div class="effect-title display">${title}${e.ev.where ? html`<small>${e.ev.where}</small>` : nothing}</div>` : nothing}
    </div>`;
  }

  private secs(base: number): number {
    return Math.max(3, base * this.speed);
  }

  /** Vorschaubild je Moment: das eine Standbild, das HA für „Wer war an der Tür?“ holt – alle Displays zeigen dasselbe */
  private camPoster = new Map<string, string>();

  /** Kamera nicht von jedem Display aus wecken: auf das Standbild von HA warten (entsteht kurz nach dem Auslösen) */
  private fetchPoster(ev: EventConfig): void {
    if (!ev.camera || !this.hass?.callWS) return;
    this.camPoster.delete(ev.id);
    const since = Date.now() - 70e3; // HA nimmt höchstens ein Bild je Minute – ein eben gemachtes gilt noch
    const tries = [1500, 3500, 6000];
    const look = async (i: number) => {
      try {
        const list = await this.hass!.callWS<{ event: string; at: string; url: string }[]>({ type: "ambiframe/doorlog" });
        const hit = list.find((e) => e.event === ev.id && Date.parse(e.at) >= since);
        if (hit) {
          this.camPoster.set(ev.id, hit.url);
          this.requestUpdate();
          return;
        }
      } catch {
        return; // ohne Verlauf (ältere Version, keine Rechte): ohne Vorschaubild, der Stream kommt trotzdem
      }
      if (i + 1 < tries.length) window.setTimeout(() => void look(i + 1), tries[i + 1] - tries[i]);
    };
    window.setTimeout(() => void look(0), tries[0]);
  }

  private openAlarm(ev: EventConfig): void {
    this.closePip();
    this.closeMedia();
    const secs = this.secs(ev.max ?? 120);
    this.alarm = { ev, at: new Date(), secs, seq: ++this.seq };
    clearTimeout(this.alarmTimer);
    this.alarmTimer = window.setTimeout(() => this.closeAlarm(), secs * 1000);
  }

  private holdAlarm(): void {
    if (!this.alarm) return;
    const secs = this.secs(this.alarm.ev.hold_after ?? 30);
    this.alarm = { ...this.alarm, secs, seq: ++this.seq };
    clearTimeout(this.alarmTimer);
    this.alarmTimer = window.setTimeout(() => this.closeAlarm(), secs * 1000);
  }

  private closeAlarm(): void {
    clearTimeout(this.alarmTimer);
    // Wiederholter Ton gehört zu diesem Alarm: mit dem Antippen/Schließen verstummen
    if (this.alarm && this.ringFor === this.alarm.ev.id && (this.alarm.ev.sound_repeat ?? (this.alarm.ev.sound === "alarm" ? "loop" : "once")) !== "once") {
      clearInterval(this.ringTimer);
      stopSound();
    }
    this.alarm = undefined;
  }

  private openPip(ev: EventConfig): void {
    if (this.alarm) return; // Vollbild hat Vorrang
    if (this.media?.style === "card") this.closeMedia(); // gleicher Platz – die Kamera gewinnt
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
  }

  private openNotice(ev: EventConfig, at: Date, dur?: number, cost?: number | null): void {
    const secs = this.secs(ev.duration ?? 60);
    this.notice = { ev, at, secs, seq: ++this.seq, duration: dur, cost };
    clearTimeout(this.noticeTimer);
    this.noticeTimer = window.setTimeout(() => {
      this.addChip(ev, at);
      this.closeNotice();
    }, secs * 1000);
  }

  private closeNotice(): void {
    clearTimeout(this.noticeTimer);
    this.notice = undefined;
  }

  /* ───────── Ereignis zeigt Seite ───────── */

  /**
   * Seite statt Wiedergabeliste zeigen. Sie bleibt mindestens `duration` s ab dem letzten Auslösen,
   * solange ein Auslöser aktiv ist, danach noch `hold_after` s – höchstens `max` s insgesamt.
   * Liefert false, wenn die Abklingzeit das Ereignis unterdrückt.
   */
  private openTakeover(ev: EventConfig, test = false): boolean {
    const page = this.pageById(ev.page);
    if (!page) return false;
    const now = Date.now();
    const running = this.takeover?.ev.id === ev.id;
    if (!running && !test && ev.cooldown && now - (this.lastFired.get(ev.id) ?? 0) < ev.cooldown * 1000 * this.speed) return false;
    clearTimeout(this.rotationTimer);
    this.takeover = { ev, firstAt: running ? this.takeover!.firstAt : now, lastAt: now, test };
    // Läuft die Seite schon (aus der Wiedergabe oder einem anderen Ereignis), nur die Zeit verlängern
    if (this.layers.find((l) => !l.leaving)?.page.id !== page.id) void this.show(page);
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
    if (paused) void this.show(paused);
    else this.next();
  }

  /* ───────── Musik-Cover ───────── */

  /** Kurz warten: Gruppen melden denselben Titel mehrfach, Cover und Titel wechseln nicht gleichzeitig. */
  private queueMedia(ev: EventConfig, entity: string): void {
    clearTimeout(this.mediaQueue);
    this.mediaQueue = window.setTimeout(() => void this.openMedia(ev, entity), 1500);
  }

  private async openMedia(ev: EventConfig, entity: string, opts: { force?: boolean; demo?: boolean } = {}): Promise<void> {
    if (!opts.force && (this.alarm || this.notice || this.controlOpen)) return;
    // Mini-Karte im Editor-Test: als normale Karte zeigen
    // Mini mit „zusätzlich Vollbild“: beim Liedwechsel kurz das Cover groß, danach wieder die Mini-Ansicht
    const style = ev.style === "fullscreen" || (ev.style === "mini" && ev.mini_full) ? "fullscreen" : "card";
    if (style === "card" && this.pip && !opts.force) return; // Kamera hat Vorrang auf demselben Platz
    const demo = opts.demo ? DEMO_TRACK(entity) : undefined;
    // In einer Gruppe den ersten eingetragenen Player nehmen, der dasselbe spielt (dessen Name erscheint)
    const own = mediaKey(this.hass?.states[entity]);
    if (!demo && own) entity = triggersOf(ev).find((id) => mediaKey(this.hass?.states[id]) === own) ?? entity;
    const s = demo ?? this.hass?.states[entity];
    const key = mediaKey(s);
    if (!key) return;
    // Derselbe Titel gerade erst gezeigt (z. B. von einem anderen Player der Gruppe)
    if (!opts.force && key === this.lastMediaKey && Date.now() - this.lastMediaAt < 45e3) return;
    this.lastMediaKey = key;
    this.lastMediaAt = Date.now();
    this.mediaShown.set(ev.id, Date.now());
    const pic = s!.attributes.entity_picture as string | undefined;
    if (pic) await Promise.race([preload(pic), new Promise((r) => setTimeout(r, 4000))]);
    if (!opts.force && mediaKey(this.hass?.states[entity]) !== key) return; // inzwischen schon weiter
    const secs = this.secs(ev.duration ?? (style === "fullscreen" ? 15 : 12));
    this.media = { ev, at: new Date(), secs, seq: ++this.seq, entity, style, key, demo };
    clearTimeout(this.mediaTimer);
    this.mediaTimer = window.setTimeout(() => this.closeMedia(), secs * 1000);
    // Liedfortschritt jede Sekunde nachführen
    clearInterval(this.mediaTicker);
    this.mediaTicker = window.setInterval(() => this.requestUpdate(), 1000);
  }

  private closeMedia(): void {
    clearTimeout(this.mediaTimer);
    clearInterval(this.mediaTicker);
    this.media = undefined;
  }

  /** „Zwischendurch“: während der Wiedergabe alle `interval` Minuten erneut zeigen. */
  private mediaTick(): void {
    if (!this.started || this.fixedPage) return;
    for (const ev of this.eventsForDisplay()) {
      if (ev.kind !== "media" || !ev.interval || (ev.style === "mini" && !ev.mini_full)) continue;
      const s = triggersOf(ev)
        .map((id) => this.hass?.states[id])
        .find((x) => mediaKey(x));
      if (s && Date.now() - (this.mediaShown.get(ev.id) ?? 0) >= ev.interval * 60e3 * this.speed) {
        this.lastMediaKey = ""; // derselbe Titel darf hier wieder erscheinen
        this.fire(ev, undefined, s);
      }
    }
  }

  /** Erinnerung oben rechts – abschaltbar pro Ereignis (reminder: „off“) und pro Display (reminders: false) */
  private addChip(ev: EventConfig, at: Date): void {
    if (ev.reminder === "off" || this.display?.reminders === false) return;
    const until = typeof ev.reminder === "number" ? Date.now() + ev.reminder * 60e3 * this.speed : undefined;
    this.chips = [...this.chips.filter((c) => c.id !== ev.id), { id: ev.id, icon: ev.icon, text: ev.chip ?? ev.title, at, until }];
  }

  /**
   * Erinnerungen oben rechts. Ab `reminders_stack` (Standard 3, 0 = nie) liegen sie als Stapel mit Zahl übereinander –
   * wie Mitteilungen bei iOS; Antippen klappt ihn auf (nach 20 s wieder zu), dort auch „Alle entfernen“.
   */
  /** Laufbänder unten (Zuhause und Nachrichten) – eigenes Modul, hier nur, was es vom Display wissen muss */
  private dock = new TickerDock(this, () => ({
    hass: this.hass,
    config: this.config,
    ctx: this.ctx,
    displayId: this.display?.id,
    homeOn: this.display?.home_ticker !== false,
    night: this.night,
    tickers: this.pageTickers,
    detailOn: this.detailOn,
    openDetail: (e, d) => this.openTickerDetail(e, d),
  }));

  /** Laufbänder, die die gerade sichtbare Seite ausblendet (page.tickers) */
  private get pageTickers(): { news: boolean; home: boolean } {
    const off = this.pageById(this.currentPageId)?.tickers;
    return { news: off !== "no_news" && off !== "none", home: off !== "no_home" && off !== "none" };
  }
  private tickerDetail?: TickerDetail;
  private tickerDetailTimer?: number;

  private get detailOn(): boolean {
    return this.config?.design.ticker_detail !== false && !this.preview;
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

  /** Glocke mit Zahl der neuen Mitteilungen oben links – Antippen öffnet die Mitteilungszentrale */
  private renderBadge() {
    if (this.preview || this.alarm || this.historyOpen || this.display?.history === false || this.display?.history_badge === false) return nothing;
    const n = this.unread;
    // keyed: bei jeder neuen Mitteilung entsteht die Glocke neu – so schwingt sie einmal kurz an
    const pos = this.display?.history_badge_pos ?? "top-left";
    return n ? keyed(n, html`<button class="hbadge ${pos}" data-history="1" aria-label=${t("Mitteilungen")}>${icon("bell")}<span class="num">${n > 99 ? "99+" : n}</span></button>`) : nothing;
  }

  private renderChips() {
    if (!this.chips.length || this.alarm) return nothing;
    const chip = (c: Chip) => html`<div class="chip" data-id=${c.id}>${icon(c.icon)}<span>${c.text}</span><span class="faint num">${fmtTime(c.at)}</span></div>`;
    const limit = this.display?.reminders_stack ?? 3;
    const newest = [...this.chips].reverse();
    if (!limit || this.chips.length < limit) return html`<div class="chips">${repeat(this.chips, (c) => c.id, chip)}</div>`;
    if (!this.chipsOpen) {
      return html`<div class="chips stack" data-open="1">
        ${chip(newest[0])}
        <span class="layer l1"></span><span class="layer l2"></span>
        <span class="count num">${this.chips.length}</span>
      </div>`;
    }
    return html`<div class="chips open">
      ${repeat(newest, (c) => c.id, chip)}
      <div class="chip clear" data-clear="1">${icon("close")}<span>${t("Alle entfernen")}</span></div>
      ${this.display?.history === false ? nothing : html`<div class="chip clear" data-history="1">${icon("bell")}<span>${t("Verlauf")}</span></div>`}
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

  private get historyKey(): string {
    return `ambiframe-history-${this.display?.id ?? ""}`;
  }

  /** HA führt die Mitteilungen für alle Displays (ab 1.1) – abonnieren und in den Gerätespeicher spiegeln */
  private historyUnsub?: Promise<() => void>;
  /** true, sobald HA die gemeinsame Liste geschickt hat – dann meldet das Display nur noch an HA */
  private sharedHistory = false;

  private subscribeHistory(): void {
    if (this.historyUnsub || this.preview || !this.display || !this.hass?.connection?.subscribeMessage) return;
    this.historyUnsub = this.hass.connection.subscribeMessage<{ entries: HistoryEntry[]; seen: number }>(
      (m) => {
        this.sharedHistory = true;
        this.history = m.entries;
        this.historyLoaded = this.historyKey;
        writeLocal(this.historyKey, JSON.stringify(m.entries));
        writeLocal(this.seenKey, String(m.seen));
        this.requestUpdate();
      },
      { type: "ambiframe/history/subscribe" },
    );
    // Ältere HA-Seite ohne den Befehl: beim Gerätespeicher bleiben
    this.historyUnsub.catch(() => undefined);
  }

  /** Bisherige Mitteilungen dieses Displays (überlebt ein Neuladen), nur innerhalb von history_hours */
  private loadHistory(): HistoryEntry[] {
    if (this.sharedHistory) return this.history;
    if (this.historyLoaded === this.historyKey) return this.history;
    this.historyLoaded = this.historyKey;
    try {
      this.history = JSON.parse(readLocal(this.historyKey) ?? "[]") as HistoryEntry[];
    } catch {
      this.history = [];
    }
    return this.pruneHistory();
  }

  private pruneHistory(): HistoryEntry[] {
    const since = Date.now() - (this.display?.history_hours ?? 24) * 3600e3;
    // Alarme (Klingel) bleiben immer; von allem anderen die neuesten 100 – Bewegung verdrängt die Klingel nicht mehr
    const minor = this.history.filter((h) => h.at >= since && h.kind !== "alarm").slice(-100);
    this.history = this.history.filter((h) => h.at >= since && (h.kind === "alarm" || minor.includes(h))).slice(-300);
    return this.history;
  }

  private get seenKey(): string {
    return `${this.historyKey}-seen`;
  }

  /** Einträge seit dem letzten Öffnen der Mitteilungszentrale */
  private get unread(): number {
    const seen = Number(readLocal(this.seenKey) ?? 0);
    return this.loadHistory().filter((h) => h.at > seen).length;
  }

  /** Ereignis in den Verlauf schreiben (nicht in Vorschauen, nicht bei abgeschaltetem Verlauf) */
  private remember(ev: EventConfig): void {
    if (this.preview || this.display?.history === false || ev.history === false) return;
    if (this.sharedHistory && this.display) {
      // HA fasst zusammen (auch dieselbe Meldung von mehreren Displays) und schickt allen die neue Liste
      const title = ev.title || ev.name || ev.chip || ev.id;
      void this.hass?.callWS({ type: "ambiframe/history/add", display_id: this.display.id, entry: { id: ev.id, kind: ev.kind, title, icon: ev.icon ?? null, where: ev.where || null } }).catch(() => undefined);
      return;
    }
    this.loadHistory();
    const now = Date.now();
    const title = ev.title || ev.name || ev.chip || ev.id;
    // Derselbe Moment – oder ein anderer mit gleichem Titel (zwei Bewegungsmelder „Bewegung“) – innerhalb von 15 min
    const prev = this.history.map((h) => h.id === ev.id || (h.title === title && h.kind === ev.kind)).lastIndexOf(true);
    const p = this.history[prev];
    if (p && now - p.at < 15 * 60e3) {
      // Wiederholung: vorhandene Zeile hochzählen und nach oben holen statt eine neue anzulegen; Orte sammeln
      const where = [...new Set([...(p.where ?? "").split(", "), ev.where ?? ""].filter(Boolean))].join(", ") || undefined;
      this.history = [...this.history.filter((_, i) => i !== prev), { ...p, title, where, count: (p.count ?? 1) + 1, first: p.first ?? p.at, at: now }];
    } else this.history = [...this.history, { id: ev.id, kind: ev.kind, icon: ev.icon, title, where: ev.where || undefined, at: now }];
    this.pruneHistory();
    writeLocal(this.historyKey, JSON.stringify(this.history));
    this.requestUpdate();
  }

  private openHistory(open: boolean): void {
    clearTimeout(this.historyTimer);
    this.historyOpen = open;
    this.historyFilter = "all";
    if (open) {
      writeLocal(this.seenKey, String(Date.now()));
      // Gelesen gilt für alle Displays
      if (this.sharedHistory) void this.hass?.callWS({ type: "ambiframe/history/seen" }).catch(() => undefined);
    }
    this.toggleChips(false);
    if (open) this.historyTimer = window.setTimeout(() => (this.historyOpen = false), 60e3);
  }

  /** Liste wie die Mitteilungszentrale bei iOS: neueste oben, nach Tagen gruppiert */
  private renderHistory() {
    if (!this.historyOpen) return nothing;
    const group = (h: HistoryEntry) => (h.kind === "alarm" ? "door" : h.kind === "live" ? "camera" : "info");
    const all = mergeHistory(this.loadHistory());
    const groups = (["door", "camera", "info"] as const).filter((g) => all.some((h) => group(h) === g));
    const list = this.historyFilter === "all" ? all : all.filter((h) => group(h) === this.historyFilter);
    const names = { all: t("Alle"), door: t("Tür"), camera: t("Kameras"), info: t("Hinweise") };
    const day = (at: number) => {
      const d = new Date(at);
      const today = new Date();
      const diff = Math.round((new Date(today.toDateString()).getTime() - new Date(d.toDateString()).getTime()) / 864e5);
      return diff === 0 ? t("Heute") : diff === 1 ? t("Gestern") : d.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" });
    };
    let last = "";
    return html`<div class="hcenter" role="dialog" aria-label=${t("Mitteilungen")}>
      <div class="qhead">
        <span>${t("Mitteilungen")}</span>
        <button class="qclose" data-hclose="1" aria-label=${t("Schließen")}>${icon("close")}</button>
      </div>
      ${groups.length > 1
        ? html`<div class="hfilter">${(["all", ...groups] as const).map((g) => html`<button class=${this.historyFilter === g ? "on" : ""} data-hfilter=${g}>${names[g]}</button>`)}</div>`
        : nothing}
      <div class="hlist">
        ${list.length
          ? list.map((h) => {
              const label = day(h.at);
              const head = label !== last ? html`<div class="hday">${label}</div>` : nothing;
              last = label;
              return html`${head}<div class="hrow">
                  ${icon(h.icon ?? (h.kind === "alarm" ? "bell" : h.kind === "live" ? "camera" : "info"))}
                  <div class="htext"><div>${h.title}${(h.count ?? 1) > 1 ? html` <span class="hcount num">${h.count}×</span>` : nothing}</div>${h.where ? html`<div class="faint">${h.where}</div>` : nothing}</div>
                  <span class="faint num">${h.first ? `${fmtTime(new Date(h.first))}–` : ""}${fmtTime(new Date(h.at))}</span>
                </div>`;
            })
          : html`<div class="hempty">${t("Keine Mitteilungen")}</div>`}
      </div>
      ${all.length ? html`<button class="hclear" data-hclear="1">${t("Verlauf leeren")}</button>` : nothing}
    </div>`;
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

  private showToast(text: string, bad = false): void {
    clearTimeout(this.toastTimer);
    this.toast = { text, seq: ++this.seq, bad };
    this.toastTimer = window.setTimeout(() => (this.toast = undefined), 2600);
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

  private onAction = async (e: Event): Promise<void> => {
    const { action: a } = (e as CustomEvent<{ action: TapAction }>).detail;
    const hass = this.hass;
    const name = (id?: string) => (id ? (hass?.states[id]?.attributes.friendly_name as string) ?? id : "");
    if (this.preview) {
      this.showToast(`${t("Vorschau")}: ${a.action}${a.entity ? ` · ${name(a.entity)}` : a.page ? ` · ${a.page}` : ""}`);
      return;
    }
    if (a.confirm && !(await this.confirmFirst(typeof a.confirm === "string" ? a.confirm : t("{name} – wirklich?", { name: name(a.entity) || t("Aktion") })))) return;
    try {
      switch (a.action) {
        case "toggle":
          if (!a.entity || !hass) return;
          await hass.callService("homeassistant", "toggle", { entity_id: a.entity });
          this.showToast(`${name(a.entity)} umgeschaltet`);
          break;
        case "perform": {
          const [domain, service] = (a.perform ?? "").split(".");
          if (!domain || !service || !hass) return;
          await hass.callService(domain, service, { ...(a.data ?? {}), ...(a.entity ? { entity_id: a.entity } : {}) });
          this.showToast(a.title ?? (name(a.entity) || t("Erledigt")));
          break;
        }
        case "more_info":
          if (a.entity) this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: a.entity }, bubbles: true, composed: true }));
          break;
        case "page":
          if (a.page) this.showPage(a.page);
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
          this.openControl();
          break;
      }
    } catch (err) {
      this.showToast(t("Fehlgeschlagen: {error}", { error: String((err as { message?: string })?.message ?? err) }), true);
    }
  };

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

  private renderToast() {
    const toast = this.toast;
    if (!toast) return nothing;
    return keyed(toast.seq, html`<div class="toast ${toast.bad ? "bad" : ""}">${icon(toast.bad ? "warning" : "check")}<span>${toast.text}</span></div>`);
  }

  /* ───────── Bedienmodus ───────── */

  private openControl(): void {
    const control = this.display?.control;
    if (this.preview || !control?.enabled) return;
    // HA-App: eingebettete Dashboards meldet die App nicht an – dort zum Dashboard wechseln und zurückkehren
    if (this.hasAttribute("app")) {
      leaveToDashboard(control.dashboard || "/", control.idle ?? 60);
      return;
    }
    this.closeMedia();
    this.controlOpen = true;
    this.touchControl();
  }

  private touchControl = (): void => {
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
    if (this.swallowTap) {
      this.swallowTap = false;
      return;
    }
    const path = e.composedPath() as HTMLElement[];
    if (this.menu) {
      if (!path.some((el) => el.classList?.contains("qmenu"))) this.closeMenu();
      return;
    }
    const hit = (cls: string) => path.some((el) => el.classList?.contains(cls));
    // Mitteilungszentrale: schließen, leeren; Antippen daneben schließt
    if (this.historyOpen) {
      if (path.some((el) => el.dataset?.hclear)) {
        if (this.sharedHistory) void this.hass?.callWS({ type: "ambiframe/history/clear" }).catch(() => undefined);
        this.history = [];
        writeLocal(this.historyKey, "[]");
        this.requestUpdate();
        return;
      }
      const f = path.find((el) => el.dataset?.hfilter)?.dataset?.hfilter;
      if (f) {
        this.historyFilter = f as typeof this.historyFilter;
        return;
      }
      if (path.some((el) => el.dataset?.hclose) || !path.some((el) => el.classList?.contains("hcenter"))) this.openHistory(false);
      return;
    }
    if (path.some((el) => el.dataset?.history)) return this.openHistory(true);
    // Gestapelte Erinnerungen: erst aufklappen, dann einzeln oder alle entfernen
    if (path.some((el) => el.dataset?.open)) return this.toggleChips(true);
    if (path.some((el) => el.dataset?.clear)) {
      this.chips = [];
      return this.toggleChips(false);
    }
    const chip = path.find((el) => el.classList?.contains("chip"));
    if (chip) {
      this.removeChip(chip.dataset.id ?? "");
      if (this.chipsOpen) this.toggleChips(this.chips.length > 0);
      return;
    }
    if (this.ask) return;
    if (this.popup) {
      if (!hit("pbox")) this.closePopup();
      return;
    }
    if (this.tickerDetail) return this.closeTickerDetail(); // Antippen irgendwo schließt
    if (this.alarm) {
      const btn = path.find((el) => el.dataset?.reply !== undefined || el.dataset?.answer !== undefined);
      if (btn) return void this.answer(btn);
      return this.closeAlarm();
    }
    if (this.notice) return this.closeNotice();
    if (this.media && (this.media.style === "fullscreen" || hit("mcard"))) return this.closeMedia();
    const snz = path.find((el) => el.dataset?.snooze);
    if (snz && this.pip) return this.snooze(this.pip.also ? [this.pip.ev, this.pip.also] : [this.pip.ev], Number(snz.dataset.snooze));
    if (hit("camfull")) return this.closePip();
    if (hit("pip")) return this.pip?.ev.pip_tap === "close" ? this.closePip() : this.fullPip();
    const mini = path.find((el) => el.classList?.contains("mmini"));
    if (mini?.dataset.entity) {
      this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: mini.dataset.entity }, bubbles: true, composed: true }));
      return;
    }
    // Bildschirmschoner-Modus: Antippen beendet den Bildschirmschoner, dahinter liegt das Dashboard
    if (this.display?.control?.mode === "screensaver" && fully()?.stopScreensaver) return fully()!.stopScreensaver!();
    if (!this.controlOpen) this.openControl();
  }

  /* ───────── Darstellung ───────── */

  private renderTimer(o: Overlay, color: string) {
    return keyed(o.seq, html`<div class="timer"><i style="background:${color};animation-duration:${o.secs}s"></i></div>`);
  }

  /** An der Tür antworten: Schnellantworten und eigene Knöpfe */
  private renderAnswers(ev: EventConfig) {
    const replies = ev.reply_select ? ((this.hass?.states[ev.reply_select]?.attributes.options as string[] | undefined) ?? []).slice(0, 6) : [];
    const own = ev.answers ?? [];
    if ((!replies.length && !own.length) || this.viewOnly) return nothing;
    return html`<div class="answers">
      ${replies.map((o) => html`<button data-reply=${o}>${anyIcon("mdi:message-reply-text-outline")}<span>${o}</span></button>`)}
      ${own.map((a, i) => html`<button data-answer=${i}>${a.icon ? anyIcon(a.icon) : nothing}<span>${a.name ?? a.title ?? t("Aktion")}</span></button>`)}
    </div>`;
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
      } catch {
        this.showToast(t("Antwort ging nicht"));
      }
      return;
    }
    const a = ev.answers?.[Number(el.dataset.answer)];
    if (a) await this.onAction(new CustomEvent("af-action", { detail: { action: a } }));
  }

  private renderAlarm() {
    const a = this.alarm;
    if (!a) return nothing;
    return html`<div class="ov alarm">
      ${a.ev.camera
        ? html`<af-camera-view .hass=${this.hass} .entity=${a.ev.camera_hd || a.ev.camera} .poster=${this.camPoster.get(a.ev.id) ?? ""} .osd=${`DEMO · ${a.ev.where.toUpperCase()}`}></af-camera-view>
            <div class="shade"></div>
            <div class="live"><i></i>${t("Live")}${a.ev.where ? ` · ${a.ev.where}` : ""}</div>`
        : html`<div class="plain"></div>`}
      <div class="msg">
        <div class="bell">${icon(a.ev.icon ?? "bell")}</div>
        <div><h1 class="display">${a.ev.title}</h1><p class="num">${[a.ev.where, fmtTime(a.at)].filter(Boolean).join(" · ")}</p>${this.renderAnswers(a.ev)}</div>
      </div>
      ${!this.viewOnly ? html`<div class="hint">${t("Tippen zum Schließen")}</div>` : nothing}
      ${this.renderTimer(a, "var(--af-alert)")}
    </div>`;
  }

  private renderPip() {
    const p = this.pip;
    if (!p) return nothing;
    const ev = p.ev;
    const quote = p.text === t("Bewegung erkannt") ? p.text : `„${p.text}“`;
    // Fernseher & Co. (nicht bedienbar): keine Knöpfe, die niemand antippen kann
    const snooze =
      ev.pip_snooze === false || this.viewOnly
        ? nothing
        : html`<div class="snz">
            <button data-snooze="30">${t("30 min ausblenden")}</button>
            <button data-snooze="60">${t("1 h ausblenden")}</button>
          </div>`;
    // Ein Kamera-Element für Bild-im-Bild und Vollbild: Antippen vergrößert, ohne den Stream neu aufzubauen
    const video = ev.pip_layout === "video";
    const look = p.full ? "camfull" : ["pip", `pos-${ev.pip_position ?? "bottom-right"}`, ev.pip_size ? `size-${ev.pip_size}` : "", video ? "lay-video" : "", p.also ? "two" : ""].join(" ");
    const cams = p.also ? [ev, p.also] : [ev];
    return html`<div class=${`${look}${p.full && p.also ? " two" : ""}`}>
      <div class=${p.also ? "v two" : "v"}>
        ${cams.map((c) => html`<af-camera-view ?contain=${p.full} .hass=${this.hass} .entity=${(p.full && c.camera_hd) || c.camera} .poster=${this.camPoster.get(c.id) ?? ""} .osd=${`DEMO · ${c.title.toUpperCase()}`}></af-camera-view>`)}
        ${p.full ? nothing : html`<div class="live small"><i></i>${t("Live")}</div>`}
        ${!p.full && video ? html`<div class="vt">${icon(ev.icon ?? "cam")}<span>${ev.title}</span><span class="tm num">${fmtTime(p.at)}</span></div>` : nothing}
      </div>
      ${p.full
        ? html`<div class="cf-top">
              <div class="live small"><i></i>${t("Live")}</div>
              <div class="cf-t">${icon(ev.icon ?? "cam")}<span>${ev.title}</span><span class="tm num">${[ev.where, fmtTime(p.at)].filter(Boolean).join(" · ")}</span></div>
              ${this.viewOnly ? nothing : html`<div class="cf-x" title=${t("Schließen")}>✕</div>`}
            </div>
            <div class="cf-bottom"><div class="q">${quote}</div>${snooze}${!this.viewOnly ? html`<div class="hint">${t("Tippen zum Schließen")}</div>` : nothing}</div>`
        : video
          ? ev.pip_snooze === false
            ? nothing
            : html`<div class="m">${snooze}</div>`
          : html`<div class="m">
              <div class="r">${icon(ev.icon ?? "cam")}<span>${cams.map((c) => c.title).join(" · ")}</span><span class="tm num">${fmtTime(p.at)}</span></div>
              <div class="q">${quote}</div>
              ${snooze}
            </div>`}
      ${!p.full || p.secs ? this.renderTimer(p, "var(--af-accent)") : nothing}
    </div>`;
  }

  private renderNotice() {
    const n = this.notice;
    if (!n) return nothing;
    const stats: [string, string][] = [];
    if (n.duration && n.duration > 60e3) stats.push([t("Dauer"), duration(n.duration)]);
    if (n.cost != null) stats.push([t("Kosten"), `${fmt(n.cost, 2)} €`]);
    return html`<div class="ov notice">
      <div class="box">
        <div class="icw">${icon(n.ev.icon ?? "info")}</div>
        <h2 class="display">${n.ev.title}</h2>
        <div class="sub">${this.eventText(n.ev) || [n.ev.where, (n.ev.kind === "info" && n.ev.from ? t("fertig um {time}", { time: fmtTime(n.at) }) : t("seit {time}", { time: fmtTime(n.at) }))].filter(Boolean).join(" · ")}</div>
        ${stats.length ? html`<div class="stats">${stats.map(([k, v]) => html`<div><div class="k">${k}</div><div class="val display num">${v}</div></div>`)}</div>` : nothing}
        ${!this.viewOnly
          ? html`<div class="pill">${t("Erledigt")}</div>
              <div class="fine">${t("Bleibt danach als kleine Erinnerung oben rechts.")}</div>`
          : nothing}
      </div>
    </div>`;
  }

  private renderMedia() {
    const m = this.media;
    if (!m) return nothing;
    // Die Musik-Seite zeigt dasselbe schon groß – keine Einblendung obendrauf (wie bei der Mini-Karte)
    if (this.pageById(this.currentPageId)?.widgets.some((w) => w.type === "media")) return nothing;
    const s = m.demo ?? this.hass?.states[m.entity];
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
            <div class="times num"><span>${clock(Math.min(pos, dur))}</span><span>${clock(dur)}</span></div>
          </div>`
        : nothing;
    const art = keyed(
      pic ?? m.key,
      html`<div class="art" style=${pic ? `background-image:url('${pic}')` : ""}>${pic ? nothing : icon("music")}</div>`,
    );
    const text = keyed(
      m.key,
      html`<div class="mtext">
        <div class="mlabel">${icon("music")}<span>${s?.state === "paused" ? "Pausiert" : "Läuft gerade"}${where ? ` · ${where}` : ""}</span></div>
        <div class="mtitle display">${a.media_title ?? ""}</div>
        ${a.media_artist ? html`<div class="martist">${a.media_artist}</div>` : nothing}
        ${m.style === "fullscreen" && a.media_album_name && a.media_album_name !== a.media_title ? html`<div class="malbum">${a.media_album_name}</div>` : nothing}
        ${prog}
      </div>`,
    );
    if (m.style === "fullscreen") {
      return html`<div class="ov mfull">
        <div class="mbg ${pic ? "" : "none"}" style=${pic ? `background-image:url('${pic}')` : ""}></div>
        <div class="mveil"></div>
        <div class="mwrap">${art}${text}</div>
      </div>`;
    }
    return html`<div class="mcard ${bannerLook(m.ev)}">${m.ev.mini_cover === false ? nothing : art}${text}</div>`;
  }

  /** Mini-Karte: Player, der gerade spielt (oder vor weniger als 2 min pausiert wurde), für ein Ereignis mit style „mini“ */
  /**
   * Mini-Karte: was gerade läuft. Pro Ereignis einstellbar: Bedingungen (show_if), Ruhezeit („nicht zeigen“),
   * nachts, je Titel nach mini_duration s ausblenden (fehlt = dauerhaft), nach Pause noch mini_paused s (Standard 120).
   */
  private nowPlaying(): { ev: EventConfig; s: HassEntity } | undefined {
    const found = this.findPlaying();
    this.miniShown = !!found;
    return found;
  }

  private findPlaying(): { ev: EventConfig; s: HassEntity } | undefined {
    if (this.fixedPage && !this.preview) return undefined;
    for (const ev of this.eventsForDisplay()) {
      if (ev.kind !== "media" || ev.style !== "mini") continue;
      if (this.night && !ev.at_night) continue;
      if (this.inQuiet(ev) && ev.quiet_action === "skip") continue;
      if (!checkConditions(this.hass, ev.show_if, { display: this.display?.id, orientation: this.orient })) continue;
      const states = triggersOf(ev)
        .map((id) => this.hass?.states[id])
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
      if (ev.mini_duration && Date.now() - this.miniSince > ev.mini_duration * 1000 * this.speed) continue;
      return { ev, s };
    }
    return undefined;
  }

  private renderMini() {
    // Größere Einblendungen haben Vorrang; die Kamera nutzt denselben Platz
    if (this.media || this.alarm || this.pip?.full || this.takeover || this.controlOpen) return nothing;
    // Die Seite „Läuft gerade“ zeigt dasselbe groß – dann kein Pop-up obendrauf
    if (this.pageById(this.currentPageId)?.widgets.some((w) => w.type === "media")) return nothing;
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
    const dodge = !!this.pip && (this.pip.ev.pip_position ?? "bottom-right") === corner;
    const look = dodge ? bannerLook({ ...ev, mini_position: (corner.startsWith("bottom") ? corner.replace("bottom", "top") : corner.replace("top", "bottom")) as EventConfig["mini_position"], mini_layout: "pill" }) : bannerLook(ev);
    return keyed(dodge, html`<div class="mmini ${s.state} ${look}" data-entity=${s.entity_id}>
      ${ev.mini_cover === false
        ? nothing
        : keyed(key, html`<div class="art" style=${pic ? `background-image:url('${pic}')` : ""}>${pic ? nothing : icon("music")}</div>`)}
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

  /** Fernseher (Videostream oder Ort „Fernseher“): Knöpfe und „Tippen …“-Hinweise weglassen – auch in der Vorschau */
  private get viewOnly(): boolean {
    return this.streamMode || this.display?.profile === "tv";
  }

  /** Wird dieses Display von Hand bedient (Tablet) – oder nur angeschaut (Fernseher)? */
  private get touchable(): boolean {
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

  /* ───────── Schnellmenü ───────── */

  private onPress = (e: PointerEvent): void => {
    clearTimeout(this.pressTimer);
    // Einblendungen lassen sich zur Seite wegwischen (Kamera, Musik, Hinweis, Klingel, Erinnerung)
    // Rückfragen („ask“) warten auf eine Antwort – die lassen sich nicht wegwischen
    const card = (e.composedPath() as HTMLElement[]).find((el) => el.classList && !el.classList.contains("ask") && SWIPEABLE.some((c) => el.classList.contains(c)));
    if (card && !this.preview) {
      const kind = SWIPEABLE.find((c) => card.classList.contains(c))!;
      this.swipe = { el: kind === "notice" ? ((card.querySelector(".box") as HTMLElement | null) ?? card) : card, kind, x: e.clientX, y: e.clientY, dx: 0 };
    }
    if (!this.touchable || this.menu || this.alarm || this.controlOpen || this.popup || this.tickerDetail || this.ask) return;
    const path = e.composedPath() as HTMLElement[];
    // Widgets mit eigener Aktion, Pfeile, Karten und Einblendungen behalten ihr Verhalten
    if (path.some((el) => el.classList && ["act", "nav", "mmini", "mcard", "pip", "camfull", "chip", "ov"].some((c) => el.classList.contains(c)))) return;
    this.pressAt = { x: e.clientX, y: e.clientY };
    this.pressTimer = window.setTimeout(() => {
      this.swallowTap = true;
      this.openMenu();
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
    else if (s.kind === "mcard") this.closeMedia();
    else if (s.kind === "notice") this.closeNotice();
    else if (s.kind === "alarm") this.closeAlarm();
    else if (s.kind === "chip") this.removeChip(s.el.dataset.id ?? "");
    // Dasselbe Element kann gleich für die nächste Einblendung wiederverwendet werden
    reset();
  };

  private openMenu(): void {
    this.menu = true;
    this.touchMenu();
  }

  private touchMenu(): void {
    clearTimeout(this.menuTimer);
    this.menuTimer = window.setTimeout(() => this.closeMenu(), 10e3);
  }

  private closeMenu(): void {
    clearTimeout(this.menuTimer);
    this.menu = false;
    this.menuPages = false;
  }

  private fully(): FullyScreen | undefined {
    return (window as unknown as { fully?: FullyScreen }).fully;
  }

  private async menuAction(id: string): Promise<void> {
    this.touchMenu();
    const f = this.fully();
    switch (id) {
      case "pause":
        await this.togglePause();
        break;
      case "pages":
        this.menuPages = true;
        break;
      case "guest":
        if (this.hass) {
          const on = !this.guest;
          await this.hass.callWS({ type: "ambiframe/guest", on }).catch(() => undefined);
          this.showToast(on ? t("Gäste-Modus an – private Seiten sind ausgeblendet") : t("Gäste-Modus aus"));
        }
        break;
      case "kids":
        if (this.hass) {
          const on = !this.kids;
          await this.hass.callWS({ type: "ambiframe/kids", on }).catch(() => undefined);
          this.showToast(on ? t("Kinder-Modus an") : t("Kinder-Modus aus"));
        }
        break;
      case "next":
        this.browse(1);
        break;
      case "mute": {
        const on = Date.now() < this.muteUntil;
        this.muteUntil = on ? 0 : Date.now() + 3600e3;
        writeLocal("ambiframe-mute-until", String(this.muteUntil));
        this.showToast(on ? t("Töne wieder an") : t("Eine Stunde stumm"));
        this.requestUpdate();
        break;
      }
      case "brighter":
      case "darker": {
        const now = Number(f?.getScreenBrightness?.() ?? 150);
        const next = Math.max(5, Math.min(255, Math.round(now + (id === "brighter" ? 40 : -40))));
        f?.setScreenBrightness?.(next);
        this.showToast(t("Helligkeit {n} %", { n: Math.round((next / 255) * 100) }));
        break;
      }
      case "screen":
        this.closeMenu();
        f?.turnScreenOff?.(true);
        break;
      case "dashboard":
        this.closeMenu();
        this.openControl();
        break;
      case "history":
        this.closeMenu();
        this.openHistory(true);
        break;
      case "reload":
        location.reload();
        break;
      case "edit":
        // HA öffnet ein Dashboard mit ?edit=1 im Bearbeiten-Modus; die Karte zeigt dort nur einen Platzhalter
        location.assign(`${location.pathname}?edit=1`);
        break;
    }
  }

  private renderMenu() {
    if (!this.menu) return nothing;
    if (this.menuPages) return this.renderMenuPages();
    const f = this.fully();
    const muted = Date.now() < this.muteUntil;
    const items: [string, string, string, boolean][] = [
      ["pause", this.paused ? "play" : "pause", this.paused ? t("Weiter abspielen") : t("Anhalten"), true],
      ["next", "forward", t("Nächste Seite"), true],
      ["pages", "page", t("Seite wählen"), !this.fixedPage && !this.night],
      ["guest", "person", this.guest ? t("Gäste-Modus aus") : t("Gäste-Modus"), !!this.config?.pages.some((p) => p.private)],
      ["kids", "person", this.kids ? t("Kinder-Modus aus") : t("Kinder-Modus"), !!this.config?.pages.some((p) => p.kids)],
      ["mute", muted ? "speaker" : "mute", muted ? t("Töne an") : t("1 Stunde stumm"), true],
      ["darker", "moon", t("Dunkler"), !!f?.setScreenBrightness],
      ["brighter", "sun", t("Heller"), !!f?.setScreenBrightness],
      ["screen", "moon", t("Bildschirm aus"), !!f?.turnScreenOff],
      ["dashboard", "home", t("Dashboard"), this.display?.control?.enabled !== false],
      ["history", "bell", this.loadHistory().length ? t("Mitteilungen ({n})", { n: this.history.length }) : t("Mitteilungen"), this.display?.history !== false],
      ["reload", "reload", t("Neu laden"), true],
      // Als Karte verdeckt Ambiframe die Leiste von HA – so kommt man trotzdem ins Bearbeiten
      ["edit", "grid", t("Karte bearbeiten"), this.hasAttribute("in-card") && !!this.hass?.user?.is_admin],
    ];
    return html`<div class="qmenu" role="dialog" aria-label=${t("Schnellmenü")}>
      <div class="qhead">
        <span>${this.display?.name ?? "Ambiframe"}</span>
        <button class="qclose" aria-label=${t("Schließen")} @click=${(e: Event) => (e.stopPropagation(), this.closeMenu())}>${icon("close")}</button>
      </div>
      <div class="qgrid">
        ${items
          .filter(([, , , show]) => show)
          .map(
            ([id, ic, label]) => html`<button class=${id === "mute" && muted ? "on" : id === "pause" && this.paused ? "on" : ""} @click=${(e: Event) => (e.stopPropagation(), void this.menuAction(id))}>
              ${icon(ic)}<span>${label}</span>
            </button>`,
          )}
      </div>
    </div>`;
  }

  /** Seiten der Wiedergabeliste zum direkten Hinspringen (im Gäste-Modus ohne private) */
  private renderMenuPages() {
    const ids = [...new Set((this.display?.playlist ?? []).map((p) => p.page))];
    const pages = ids.map((id) => this.pageById(id)).filter((p): p is PageConfig => !!p && this.pageAllowed(p));
    const current = this.currentPageId;
    return html`<div class="qmenu" role="dialog" aria-label=${t("Seite wählen")}>
      <div class="qhead">
        <button class="qclose" aria-label=${t("Zurück")} @click=${(e: Event) => (e.stopPropagation(), this.touchMenu(), (this.menuPages = false))}>${icon("back")}</button>
        <span>${t("Seite wählen")}</span>
        <button class="qclose" aria-label=${t("Schließen")} @click=${(e: Event) => (e.stopPropagation(), this.closeMenu())}>${icon("close")}</button>
      </div>
      <div class="qpages" @scroll=${() => this.touchMenu()}>
        ${pages.map(
          (p) => html`<button class=${p.id === current ? "on" : ""} @click=${(e: Event) => (e.stopPropagation(), this.closeMenu(), this.showPage(p.id))}>${p.name}</button>`,
        )}
      </div>
    </div>`;
  }

  /** Pfeile zum Blättern – nur wenn das Display bedient wird und nichts Wichtiges darüber liegt */
  private renderNav() {
    const d = this.display;
    const on = d?.nav ?? d?.control?.enabled !== false;
    if (!on || this.streamMode || this.preview || this.fixedPage || this.night || this.takeover) return nothing;
    if (this.alarm || this.controlOpen || this.popup || this.tickerDetail || this.ask || this.media?.style === "fullscreen") return nothing;
    const go = (e: Event, dir: 1 | -1) => {
      e.stopPropagation();
      this.browse(dir);
    };
    return html`<button class="nav prev" aria-label=${t("Vorherige Seite")} @click=${(e: Event) => go(e, -1)}>${icon("back")}</button>
      <button class="nav next" aria-label=${t("Nächste Seite")} @click=${(e: Event) => go(e, 1)}>${icon("forward")}</button>`;
  }

  /**
   * Dashboard zum Bedienen – bewusst außerhalb der skalierten Bühne: In einem per CSS vergrößerten iframe ordnet
   * Android (Fully) Berührungen falsch zu, untere und rechte Karten ließen sich dann nicht antippen.
   * Klingel, Kamera und Hinweise liegen in der Bühne – solange sie zu sehen sind, tritt das Dashboard zurück.
   */
  private renderControl() {
    if (!this.controlOpen) return nothing;
    const covered = !!(this.alarm || this.notice || this.pip);
    return html`<div class="ov control ${covered ? "covered" : ""}">
      <iframe src=${this.display?.control.dashboard || "/"} title="Home Assistant" @load=${this.onFrameLoad}></iframe>
      <div class="back" @click=${() => this.closeControl()}>${icon("back")}${t("Zurück zu Ambiframe")} <span class="num">· ${this.controlLeft} s</span></div>
    </div>`;
  }

  render() {
    if (!this.config || !this.display) return html`<div class="empty">${t("Kein Display konfiguriert")}</div>`;
    const g = this.grid;
    return html`<div
      class="stage ${this.dimming ? "dim" : ""}"
      style="width:${g.w}px;height:${g.h}px;transform:translate(-50%,-50%) scale(${this.scale})${this.display?.oled ? `;translate:${this.shift[0] * this.scale}px ${this.shift[1] * this.scale}px;transition:translate 30s linear` : ""}"
      @click=${this.onTap}
      @pointerdown=${this.onPress}
      @pointermove=${this.onPressMove}
      @pointerup=${this.onPressEnd}
      @pointercancel=${this.onPressEnd}
      @pointerleave=${this.onPressEnd}
      @contextmenu=${(e: Event) => e.preventDefault()}
      @af-action=${this.onAction}
      @af-video-end=${this.onVideoEnd}
    >
      ${repeat(
        this.layers,
        (l) => l.key,
        (l) =>
          html`<af-page
            class="layer t-${l.trans.type} ${l.leaving ? "out" : ""} ${l.back ? "back" : ""} ${l.keep ? "keep" : ""}"
            .keep=${l.keep}
            style="--t:${l.trans.duration}s;--af-motion-delay:${l.delay}s"
            .motionAt=${l.at}
            .hass=${this.hass}
            .page=${l.page}
            .ctx=${this.ctx}
            .photo=${l.photo}
            .grid=${g}
            .orientation=${this.orient}
          ></af-page>`,
      )}
      ${this.renderChips()} ${this.renderBadge()} ${this.dock.render()}
      ${this.renderEffect()} ${this.renderMini()} ${this.renderMedia()} ${this.renderPip()} ${this.renderPopup()} ${this.renderTickerDetail()} ${this.renderNotice()} ${this.renderAlarm()}
      ${this.renderAsk()} ${this.renderToast()} ${this.renderNav()} ${this.renderMenu()} ${this.renderHistory()}
    </div>
    ${this.renderControl()}`;
  }

  static styles = [
    themeTokens,
    stillStyles,
    dockStyles,
    css`
      /* E-Ink: die alte Seite sofort weg – sonst stünden kurz zwei Seiten übereinander */
      :host([asleep])::after {
        content: "";
        position: fixed;
        inset: 0;
        z-index: 2147483647;
        background: #000;
      }
      :host([eink]) .layer.out {
        display: none;
      }
      /* E-Ink: Farben wechseln hart (hell/dunkel), nicht in zwei Sekunden Überblendung */
      :host([eink]) {
        transition: none !important;
      }
      :host {
        position: relative;
        display: block;
        width: 100%;
        height: 100%;
        overflow: hidden;
        /* Falls doch Ränder bleiben (extreme Seitenverhältnisse): in der Farbe des Stils statt schwarz */
        background: var(--af-bg);
        /* Cover-Farben und Stilwechsel weich überblenden (die Werte sind als <color> angemeldet) */
        transition:
          --af-accent 2s ease,
          --af-bg 2s ease,
          --af-cover-tint 2s ease,
          --af-cover-1 2s ease,
          --af-cover-2 2s ease,
          --af-cover-3 2s ease;
        -webkit-tap-highlight-color: transparent;
        user-select: none;
        /* Android/Fully: kein automatisches Vergrößern einzelner Textblöcke („Text-Autosizing“) */
        -webkit-text-size-adjust: none;
        text-size-adjust: none;
      }
      .empty {
        color: #888;
        font: 16px system-ui;
        padding: 24px;
      }
      .stage {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 1280px;
        height: 800px;
        background-color: var(--af-bg);
        color: var(--af-ink);
        font-family: var(--af-sans);
        overflow: hidden;
        -webkit-font-smoothing: antialiased;
      }
      .display {
        font-family: var(--af-display);
        font-weight: var(--af-clock-weight);
        letter-spacing: var(--af-clock-track);
      }
      .num {
        font-variant-numeric: tabular-nums lining-nums;
      }
      .faint {
        color: var(--af-ink-3);
      }
      .ic {
        width: 1em;
        height: 1em;
        flex: none;
      }
      /* Hell/Dunkel-Wechsel: kurz ausblenden statt hart umschalten */
      .stage {
        transition: opacity 1.5s var(--af-ease-soft);
        perspective: 2400px;
      }
      .stage.dim {
        opacity: 0;
      }

      /*
       * Seitenwechsel (Dauer --t für den ganzen Wechsel). Die alte Seite geht zuerst, die neue kommt
       * überlappend nach – Texte stehen nie gleichzeitig deutlich übereinander.
       */
      .layer {
        /* backwards: nach dem Einblenden keine eigene GPU-Ebene mehr (Android rastert sie sonst teils falsch skaliert) */
        animation: var(--in) calc(var(--t) * 0.62) var(--af-ease-soft) calc(var(--t) * 0.38) backwards;
      }
      .layer.out {
        animation: var(--out) calc(var(--t) * 0.48) var(--af-ease-soft) both;
      }
      .t-fade {
        --in: fade-in;
        --out: fade-out;
      }
      .t-blur {
        --in: blur-in;
        --out: blur-out;
      }
      .t-slide {
        --in: slide-in;
        --out: slide-out;
      }
      .t-zoom {
        --in: zoom-in;
        --out: zoom-out;
      }
      /* Würfel, Karte umdrehen, Blättern: in 3D, die Bühne hat Perspektive */
      .t-cube,
      .t-flip,
      .t-page {
        backface-visibility: hidden;
      }
      .t-cube {
        --in: cube-in;
        --out: cube-out;
        transform-origin: 50% 50% -640px;
      }
      .t-flip {
        --in: flip-in;
        --out: flip-out;
      }
      .t-page {
        --in: fade-in;
        --out: page-out;
        transform-origin: 0 50%;
      }
      /* Vorhang: die neue Seite wird von links aufgedeckt · Kreis: öffnet sich aus der Mitte · Aufsteigen: Karten gehen nacheinander */
      .t-curtain {
        --in: curtain-in;
        --out: hold;
      }
      .t-curtain.back {
        --in: curtain-in-back;
      }
      .t-circle {
        --in: circle-in;
        --out: hold;
      }
      .t-rise {
        --in: fade-in;
        --out: rise-out;
      }
      /* Bleibende Widgets: die Seite selbst bewegt sich nicht – af-page blendet alles außer ihnen über */
      .layer.keep,
      .layer.keep.out {
        animation: none;
      }
      @keyframes curtain-in {
        from {
          clip-path: inset(0 100% 0 0);
        }
      }
      @keyframes curtain-in-back {
        from {
          clip-path: inset(0 0 0 100%);
        }
      }
      @keyframes circle-in {
        from {
          clip-path: circle(0% at 50% 50%);
        }
        to {
          clip-path: circle(75% at 50% 50%);
        }
      }
      @keyframes hold {
        to {
          opacity: 1;
        }
      }
      @keyframes rise-out {
        70% {
          opacity: 1;
        }
        to {
          opacity: 0;
        }
      }
      @keyframes cube-in {
        from {
          transform: rotateY(-90deg);
        }
      }
      @keyframes cube-out {
        to {
          transform: rotateY(90deg);
          opacity: 0.4;
        }
      }
      @keyframes flip-in {
        from {
          opacity: 0;
          transform: rotateY(-90deg) scale(0.92);
        }
      }
      @keyframes flip-out {
        to {
          opacity: 0;
          transform: rotateY(90deg) scale(0.92);
        }
      }
      @keyframes page-out {
        to {
          transform: rotateY(-115deg);
          opacity: 0.2;
          box-shadow: 40px 0 60px rgba(0, 0, 0, 0.5);
        }
      }
      /* Anlass-Effekt über allem */
      .effect {
        position: absolute;
        inset: 0;
        z-index: 40;
        display: grid;
        place-items: center;
        /* leichter Schleier, damit der Titel über der Seite lesbar bleibt */
        background: var(--af-veil);
        animation: fade-in 1s var(--af-ease-soft) both;
      }
      .effect af-ambient {
        position: absolute;
        inset: 0;
      }
      /* mit Titel tritt die Seite deutlich zurück – sonst konkurriert die Uhr mit dem Glückwunsch */
      .effect.titled {
        background: color-mix(in srgb, var(--af-bg) 55%, transparent);
        -webkit-backdrop-filter: blur(10px);
        backdrop-filter: blur(10px);
      }
      .effect-title {
        position: relative;
        text-align: center;
        font-size: 96px;
        line-height: 1.05;
        color: var(--af-ink);
        text-shadow: 0 4px 30px var(--af-bg);
        animation: title-pop 1s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s both;
      }
      @keyframes title-pop {
        from {
          opacity: 0;
          transform: scale(0.85);
        }
      }
      /* Anlass klingt aus, statt abzubrechen */
      .effect.leaving {
        animation-duration: 1.4s !important;
      }
      .effect-title small {
        display: block;
        margin-top: 16px;
        font-size: 34px;
        color: var(--af-ink-2);
      }
      @keyframes fade-in {
        from {
          opacity: 0;
        }
      }
      @keyframes fade-out {
        to {
          opacity: 0;
        }
      }
      @keyframes blur-in {
        from {
          opacity: 0;
          filter: blur(16px);
          transform: scale(1.012);
        }
      }
      @keyframes blur-out {
        to {
          opacity: 0;
          filter: blur(16px);
        }
      }
      /* Zurückgeblättert: gespiegelt */
      .t-slide.back {
        --in: slide-in-back;
        --out: slide-out-back;
      }
      .t-cube.back {
        --in: cube-in-back;
        --out: cube-out-back;
      }
      .t-flip.back {
        --in: flip-in-back;
        --out: flip-out-back;
      }
      .t-page.back {
        --in: page-in-back;
        --out: fade-out;
      }
      @keyframes slide-in-back {
        from {
          opacity: 0;
          transform: translateX(-4%);
        }
      }
      @keyframes slide-out-back {
        to {
          opacity: 0;
          transform: translateX(4%);
        }
      }
      @keyframes cube-in-back {
        from {
          transform: rotateY(90deg);
        }
      }
      @keyframes cube-out-back {
        to {
          transform: rotateY(-90deg);
          opacity: 0.4;
        }
      }
      @keyframes flip-in-back {
        from {
          opacity: 0;
          transform: rotateY(90deg) scale(0.92);
        }
      }
      @keyframes flip-out-back {
        to {
          opacity: 0;
          transform: rotateY(-90deg) scale(0.92);
        }
      }
      @keyframes page-in-back {
        from {
          transform: rotateY(-115deg);
          opacity: 0.2;
        }
      }
      /* Geschlossene Einblendungen gleiten dorthin zurück, woher sie kamen */
      .leaving {
        pointer-events: none;
        animation: ov-out 0.4s var(--af-ease) forwards !important;
      }
      :is(.pip, .mcard, .mmini).leaving {
        animation-name: pip-out !important;
      }
      :is(.pip, .mcard, .mmini).leaving:is(.pos-bottom-left, .pos-top-left) {
        animation-name: pip-out-left !important;
      }
      :is(.mcard, .mmini).leaving:is(.lay-bar, .lay-pill, .lay-cover) {
        animation-name: ov-out !important;
      }
      @keyframes ov-out {
        to {
          opacity: 0;
        }
      }
      @keyframes pip-out {
        to {
          transform: translateX(calc(100% + 64px));
        }
      }
      @keyframes pip-out-left {
        to {
          transform: translateX(calc(-100% - 64px));
        }
      }
      @keyframes slide-in {
        from {
          opacity: 0;
          transform: translateX(4%);
        }
      }
      @keyframes slide-out {
        to {
          opacity: 0;
          transform: translateX(-4%);
        }
      }
      @keyframes zoom-in {
        from {
          opacity: 0;
          transform: scale(0.97);
        }
      }
      @keyframes zoom-out {
        to {
          opacity: 0;
          transform: scale(1.03);
        }
      }

      /* Schnellmenü: ruhige Glaskarte unten in der Mitte, große Ziele für Finger */
      .hcenter {
        position: absolute;
        top: 30px;
        right: 40px;
        bottom: 30px;
        z-index: 58;
        width: min(560px, calc(100% - 80px));
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        padding: 18px 20px 20px;
        border-radius: 30px;
        background: var(--af-panel);
        border: 1px solid var(--af-line);
        box-shadow: var(--af-shadow);
        backdrop-filter: blur(28px) saturate(1.2);
        -webkit-backdrop-filter: blur(28px) saturate(1.2);
        animation: pip-in 0.5s var(--af-ease) backwards;
      }
      .hlist {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
      }
      .hday {
        margin: 14px 4px 6px;
        font-size: calc(14px * var(--af-fs, 1));
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: var(--af-ink-3);
      }
      .hrow {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 12px 14px;
        margin-bottom: 8px;
        border-radius: 18px;
        background: var(--af-chip);
        border: 1px solid var(--af-line);
        font-size: calc(18px * var(--af-fs, 1));
      }
      .hrow .ic {
        font-size: 24px;
        color: var(--af-accent);
      }
      .htext {
        flex: 1;
        min-width: 0;
      }
      .htext .faint {
        font-size: 0.8em;
      }
      .hempty {
        padding: 40px 0;
        text-align: center;
        color: var(--af-ink-3);
      }
      .hbadge {
        position: absolute;
        z-index: 20;
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 8px 14px 8px 11px;
        border: 0;
        border-radius: 999px;
        background: var(--af-chip);
        color: var(--af-ink);
        font: 600 17px / 1 var(--af-sans);
        -webkit-backdrop-filter: blur(16px);
        backdrop-filter: blur(16px);
      }
      .hbadge.top-left {
        top: 30px;
        left: 40px;
      }
      .hbadge.top-right {
        top: 30px;
        right: 40px;
      }
      .hbadge.bottom-left {
        bottom: 70px;
        left: 40px;
      }
      .hbadge.bottom-right {
        bottom: 70px;
        right: 40px;
      }
      .hbadge .ic {
        width: 20px;
        height: 20px;
        transform-origin: 50% 10%;
        animation: af-bell 1.4s ease-in-out 0.3s 2;
      }
      .hbadge {
        animation: af-bell-in 0.4s ease-out;
      }
      @keyframes af-bell {
        0%, 60%, 100% { transform: rotate(0); }
        10% { transform: rotate(14deg); }
        20% { transform: rotate(-12deg); }
        30% { transform: rotate(8deg); }
        40% { transform: rotate(-5deg); }
        50% { transform: rotate(2deg); }
      }
      @keyframes af-bell-in {
        from { opacity: 0; transform: scale(0.85); }
      }
      @media (prefers-reduced-motion: reduce) {
        .hbadge,
        .hbadge .ic {
          animation: none;
        }
      }
      .hfilter {
        display: flex;
        gap: 8px;
        padding: 0 4px 10px;
        flex-wrap: wrap;
      }
      .hfilter button {
        border: 1px solid var(--af-line);
        background: none;
        color: var(--af-ink-2);
        border-radius: 999px;
        padding: 6px 14px;
        font: 500 15px / 1 var(--af-sans);
      }
      .hfilter button.on {
        background: var(--af-accent);
        border-color: var(--af-accent);
        color: var(--af-on-accent, #fff);
      }
      .hcount {
        color: var(--af-ink-2);
        font-weight: 600;
      }
      .hcenter .hclear,
      .hcenter .qclose {
        font: inherit;
        color: var(--af-ink);
        background: var(--af-surface, transparent);
        border: 1px solid var(--af-line);
        border-radius: 999px;
        cursor: pointer;
      }
      .hcenter .hclear {
        margin-top: 12px;
        padding: 10px;
      }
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
        background: var(--af-panel);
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
        letter-spacing: 0.14em;
        text-transform: uppercase;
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
      .qpages {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
        max-height: min(560px, 60vh);
        overflow-y: auto;
        overscroll-behavior: contain;
      }
      .qpages button {
        padding: 16px 14px;
        font-size: calc(17px * var(--af-fs, 1));
        text-align: left;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        transition: transform 0.15s var(--af-ease);
      }
      .qpages button.on {
        border-color: var(--af-accent);
        color: var(--af-accent);
      }
      .qclose {
        width: 40px;
        height: 40px;
        display: grid;
        place-items: center;
        padding: 0;
        font-size: 20px;
      }
      :host([orient="portrait"]) .qgrid {
        grid-template-columns: repeat(3, 1fr);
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
        background: var(--af-panel);
        color: var(--af-ink);
        font-size: 20px;
        opacity: 0.28;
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
      .nav:active {
        opacity: 0.9;
        transform: scale(0.94);
      }
      .chips {
        position: absolute;
        top: 30px;
        right: 40px;
        display: flex;
        gap: 10px;
        z-index: 20;
      }
      .chip {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 18px 10px 14px;
        border-radius: 999px;
        background: var(--af-chip);
        border: 1px solid var(--af-line);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        font-size: calc(17px * var(--af-fs, 1));
        animation: chip-in 0.6s var(--af-ease) backwards;
        cursor: pointer;
      }
      .chip .ic {
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-accent);
      }
      /* Stapel wie bei iOS: oberste Erinnerung, darunter angedeutete Karten, Zahl in der Ecke */
      .chips.stack {
        position: absolute;
        cursor: pointer;
      }
      .chips.stack .chip {
        position: relative;
        z-index: 2;
      }
      .chips.stack .layer {
        position: absolute;
        left: 10px;
        right: 10px;
        height: 100%;
        border-radius: 999px;
        background: var(--af-chip);
        border: 1px solid var(--af-line);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
      }
      .chips.stack .l1 {
        top: 9px;
        z-index: 1;
        opacity: 0.85;
        transform: scale(0.95);
      }
      .chips.stack .l2 {
        top: 17px;
        z-index: 0;
        opacity: 0.6;
        transform: scale(0.88);
      }
      .chips.stack .count {
        position: absolute;
        top: -9px;
        right: -9px;
        z-index: 3;
        min-width: 26px;
        height: 26px;
        padding: 0 7px;
        box-sizing: border-box;
        border-radius: 999px;
        display: grid;
        place-items: center;
        font-size: 14px;
        font-weight: 600;
        color: var(--af-bg, #000);
        background: var(--af-accent);
      }
      .chips.open {
        flex-direction: column;
        align-items: flex-end;
      }
      .chip.clear {
        opacity: 0.8;
      }
      @keyframes chip-in {
        from {
          opacity: 0;
          transform: translateY(-8px) scale(0.96);
        }
      }

      .ov {
        position: absolute;
        inset: 0;
        animation: ov-in 0.35s var(--af-ease) backwards;
      }
      @keyframes ov-in {
        from {
          opacity: 0;
        }
      }
      .live {
        position: absolute;
        left: 40px;
        top: 36px;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 9px 16px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.42);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        font-size: calc(16px * var(--af-fs, 1));
        letter-spacing: 0.14em;
        text-transform: uppercase;
        font-weight: 500;
        z-index: 2;
      }
      .live.small {
        left: 16px;
        top: 16px;
        font-size: calc(14px * var(--af-fs, 1));
        padding: 7px 12px;
      }
      .live i {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--af-alert);
        animation: blink 1.6s ease-in-out infinite;
      }
      @keyframes blink {
        50% {
          opacity: 0.25;
        }
      }
      .timer {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 3px;
        background: rgba(255, 255, 255, 0.08);
        z-index: 2;
      }
      .timer i {
        display: block;
        height: 100%;
        transform-origin: left center;
        animation: shrink linear both;
      }
      @keyframes shrink {
        from {
          transform: scaleX(1);
        }
        to {
          transform: scaleX(0);
        }
      }

      .alarm {
        z-index: 40;
        background: #000;
      }
      .alarm af-camera-view {
        position: absolute;
        inset: 0;
        animation: cam-in 0.6s var(--af-ease) backwards;
      }
      @keyframes cam-in {
        from {
          transform: scale(1.05);
        }
      }
      .alarm .plain {
        position: absolute;
        inset: 0;
        background: radial-gradient(ellipse 70% 60% at 30% 70%, rgba(239, 139, 99, 0.22), transparent 70%), var(--af-bg);
      }
      .alarm .shade {
        position: absolute;
        inset: 0;
        background: linear-gradient(to top, rgba(0, 0, 0, 0.82), rgba(0, 0, 0, 0) 48%), linear-gradient(to bottom, rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0) 22%);
      }
      .msg {
        position: absolute;
        left: 64px;
        bottom: 66px;
        display: flex;
        align-items: center;
        gap: 34px;
      }
      .bell {
        position: relative;
        width: 96px;
        height: 96px;
        border-radius: 50%;
        background: var(--af-alert);
        color: #22120b;
        display: grid;
        place-items: center;
        font-size: 46px;
        flex: none;
      }
      .bell::before,
      .bell::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: 50%;
        border: 2px solid var(--af-alert);
        animation: ring 2.4s var(--af-ease) infinite;
      }
      .bell::after {
        animation-delay: 1.2s;
      }
      @keyframes ring {
        from {
          transform: scale(1);
          opacity: 0.75;
        }
        to {
          transform: scale(1.9);
          opacity: 0;
        }
      }
      .alarm h1 {
        margin: 0;
        font-size: 84px;
        line-height: 1;
      }
      .alarm p {
        margin: 12px 0 0;
        font-size: calc(24px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .alarm .answers {
        margin-top: 20px;
        max-width: calc(100vw - 260px);
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
      }
      .alarm .answers button {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        min-height: 56px;
        padding: 0 22px;
        border-radius: 999px;
        border: 1px solid color-mix(in srgb, var(--af-ink) 25%, transparent);
        background: color-mix(in srgb, var(--af-bg) 55%, transparent);
        backdrop-filter: blur(12px);
        color: var(--af-ink);
        font: inherit;
        font-size: calc(19px * var(--af-fs, 1));
        cursor: pointer;
      }
      .alarm .answers ha-icon,
      .alarm .answers svg {
        width: 1.2em;
        height: 1.2em;
      }
      .alarm .hint {
        position: absolute;
        right: 56px;
        bottom: 74px;
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }

      /* Waagerechtes Wischen gehört der Einblendung (wegwischen), senkrecht bleibt dem Browser */
      .pip,
      .mcard,
      .chip,
      .ov.notice .box,
      .ov.alarm {
        touch-action: pan-y;
      }
      .pip .snz {
        display: flex;
        gap: 8px;
        margin-top: 8px;
      }
      .pip .snz button {
        font: inherit;
        font-size: calc(13px * var(--af-fs, 1));
        padding: 4px 12px;
        border-radius: 8px;
        border: 1px solid var(--af-line);
        background: var(--af-chip);
        color: var(--af-ink);
        cursor: pointer;
      }
      .pip {
        position: absolute;
        right: 40px;
        bottom: 40px;
        width: 540px;
        z-index: 27;
        border-radius: 30px;
        overflow: hidden;
        background: var(--af-panel);
        border: 1px solid var(--af-line);
        box-shadow: var(--af-shadow);
        animation: pip-in 0.75s var(--af-ease) backwards;
        cursor: pointer;
      }
      @keyframes pip-in {
        from {
          transform: translateX(calc(100% + 64px));
        }
      }
      .pip .v {
        position: relative;
        height: 304px;
      }
      .pip .m {
        padding: 20px 26px 26px;
      }
      .pip .r {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: calc(22px * var(--af-fs, 1));
        font-weight: 500;
      }
      .pip .r .ic {
        color: var(--af-accent);
        font-size: calc(24px * var(--af-fs, 1));
      }
      .pip .tm {
        margin-left: auto;
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-3);
        font-weight: 400;
      }
      .pip .q {
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 8px;
      }

      /* Bild-im-Bild nur als Bild: Titel liegt unten auf dem Video */
      .pip.lay-video .vt {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 40px 20px 16px;
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.6));
        color: #fff;
        font-size: calc(20px * var(--af-fs, 1));
        font-weight: 500;
      }
      .pip.lay-video .vt .tm {
        margin-left: auto;
        color: rgba(255, 255, 255, 0.75);
        font-weight: 400;
      }
      .pip.lay-video .m {
        padding: 4px 20px 14px;
      }
      /* Kamera im Vollbild: angetippt oder „gleich im Vollbild“ – bis zur eingestellten Zeit oder bis man schließt */
      .camfull {
        position: absolute;
        inset: 0;
        z-index: 26;
        background-color: var(--af-bg);
        background-image: var(--af-bg-art, none);
        background-size: var(--af-bg-size, auto);
        color: #fff;
        cursor: pointer;
        animation: ov-in 0.5s var(--af-ease) backwards;
      }
      .camfull .v,
      .camfull af-camera-view {
        position: absolute;
        inset: 0;
      }
      /* Zwei Kameras gleichzeitig: Streams nebeneinander */
      .v.two {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 4px;
      }
      .pip.pip.two {
        width: min(1080px, calc(100% - 80px));
      }
      .v.two af-camera-view {
        position: relative;
        inset: auto;
        min-width: 0;
        height: 100%;
      }
      .cf-top,
      .cf-bottom {
        position: absolute;
        left: 0;
        right: 0;
        display: flex;
        align-items: center;
        gap: 18px;
        padding: 28px 36px;
        z-index: 2;
      }
      .cf-top {
        top: 0;
        background: linear-gradient(rgba(0, 0, 0, 0.55), transparent);
      }
      .cf-bottom {
        bottom: 0;
        padding-top: 60px;
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.55));
      }
      .cf-top .live {
        position: static;
      }
      .cf-t {
        display: flex;
        align-items: center;
        gap: 12px;
        flex: 1;
        min-width: 0;
        font-size: calc(26px * var(--af-fs, 1));
        font-weight: 500;
      }
      .cf-t .tm {
        color: rgba(255, 255, 255, 0.75);
        font-size: calc(18px * var(--af-fs, 1));
        font-weight: 400;
      }
      .cf-x {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        font-size: 24px;
        background: rgba(0, 0, 0, 0.42);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
      }
      .cf-bottom .q {
        flex: 1;
        font-size: calc(20px * var(--af-fs, 1));
      }
      .cf-bottom .hint {
        font-size: calc(16px * var(--af-fs, 1));
        color: rgba(255, 255, 255, 0.7);
      }
      .cf-bottom .snz {
        margin: 0;
      }
      .camfull .timer {
        z-index: 3;
      }

      .notice {
        z-index: 30;
        display: grid;
        place-items: center;
        background: var(--af-veil);
        backdrop-filter: blur(22px) saturate(1.1);
        -webkit-backdrop-filter: blur(22px) saturate(1.1);
      }
      .popup {
        z-index: 25;
        display: grid;
        place-items: center;
        background: var(--af-veil);
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
      }
      .pbox {
        width: min(760px, 86%);
        max-height: 86%;
        overflow: auto;
        padding: 28px;
        border-radius: 36px;
        background: var(--af-panel);
        border: 1px solid var(--af-line);
        box-shadow: var(--af-shadow);
        animation: box-in 0.5s var(--af-ease) backwards;
      }
      .ptitle {
        font-size: 34px;
        margin: 4px 4px 18px;
      }
      /* Einzelheiten einer Laufband-Zeile */
      .tdetail .tbody {
        margin: 0 4px 18px;
        font-size: 21px;
        line-height: 1.45;
        color: var(--af-ink-2);
        white-space: pre-line;
      }
      .tdetail .trows {
        display: grid;
        grid-template-columns: 1fr auto;
        gap: 10px 28px;
        margin: 0 4px;
        font-size: 22px;
        color: var(--af-ink-2);
      }
      .tdetail .trows b {
        font-weight: 500;
        color: var(--af-ink);
        text-align: right;
      }
      .ask {
        z-index: 45;
      }
      .ask h2 {
        font-size: 40px;
        overflow-wrap: anywhere;
      }
      .choices {
        display: flex;
        justify-content: center;
        gap: 16px;
        margin-top: 34px;
      }
      .choices button {
        font: 500 22px/1 var(--af-sans);
        padding: 18px 40px;
        border-radius: 999px;
        border: 1px solid var(--af-line);
        background: transparent;
        color: var(--af-ink);
        cursor: pointer;
      }
      .choices .yes {
        background: var(--af-accent);
        border-color: transparent;
        color: var(--af-bg);
      }
      .toast {
        position: absolute;
        z-index: 60;
        left: 50%;
        bottom: 34px;
        transform: translateX(-50%);
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 13px 22px;
        border-radius: 999px;
        background: var(--af-chip);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        border: 1px solid var(--af-line);
        color: var(--af-ink);
        font-size: calc(18px * var(--af-fs, 1));
        white-space: nowrap;
        animation: toast 2.6s var(--af-ease) both;
        pointer-events: none;
      }
      .toast .ic {
        color: var(--af-good);
        font-size: calc(20px * var(--af-fs, 1));
      }
      .toast.bad .ic {
        color: var(--af-alert);
      }
      @keyframes toast {
        0% {
          opacity: 0;
          transform: translate(-50%, 10px);
        }
        12%,
        82% {
          opacity: 1;
          transform: translate(-50%, 0);
        }
        100% {
          opacity: 0;
          transform: translate(-50%, 0);
        }
      }
      .box {
        width: 620px;
        padding: 56px 56px 42px;
        border-radius: 44px;
        background: var(--af-panel);
        border: 1px solid var(--af-line);
        box-shadow: var(--af-shadow);
        text-align: center;
        animation: box-in 0.6s var(--af-ease) backwards;
      }
      @keyframes box-in {
        from {
          transform: translateY(18px) scale(0.98);
        }
      }
      .icw {
        width: 112px;
        height: 112px;
        margin: 0 auto;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: var(--af-accent-soft);
        color: var(--af-accent);
        font-size: 56px;
      }
      .box h2 {
        margin: 28px 0 0;
        font-size: 56px;
        line-height: 1.05;
      }
      .box .sub {
        font-size: calc(21px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 12px;
      }
      .stats {
        display: flex;
        justify-content: center;
        gap: 64px;
        margin-top: 34px;
      }
      .stats .k {
        font-size: calc(15px * var(--af-fs, 1));
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: var(--af-ink-3);
      }
      .stats .val {
        font-size: 34px;
        margin-top: 6px;
      }
      .pill {
        display: inline-block;
        margin-top: 38px;
        padding: 17px 44px;
        border-radius: 999px;
        background: var(--af-ink);
        color: var(--af-bg);
        font-size: calc(19px * var(--af-fs, 1));
        font-weight: 500;
        cursor: pointer;
      }
      .fine {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 18px;
      }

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
        padding: 22px 30px 22px 22px;
        border-radius: 32px;
        background: var(--af-panel);
        border: 1px solid var(--af-line);
        box-shadow: var(--af-shadow);
        backdrop-filter: blur(24px) saturate(1.2);
        -webkit-backdrop-filter: blur(24px) saturate(1.2);
        animation: pip-in 0.75s var(--af-ease) backwards;
        cursor: pointer;
      }
      .art {
        flex: none;
        width: 176px;
        height: 176px;
        border-radius: 20px;
        background-color: var(--af-surface);
        background-image: radial-gradient(circle at 30% 25%, var(--af-accent-soft), transparent 70%);
        background-position: center;
        background-size: cover;
        background-repeat: no-repeat;
        border: 1px solid var(--af-line);
        display: grid;
        place-items: center;
        color: var(--af-accent);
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
        border-radius: 24px;
        background: var(--af-panel);
        border: 1px solid var(--af-line);
        box-shadow: var(--af-shadow);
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
        border-radius: 20px;
        animation-name: ov-in;
      }
      :is(.mmini, .mcard).lay-bar .art {
        width: 64px;
        height: 64px;
        border-radius: 12px;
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
        background: color-mix(in srgb, var(--af-panel) 58%, transparent);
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
      :is(.mmini, .mcard).lay-pill :is(.mlabel, .bar, .prog, .malbum) {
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
        border-radius: 14px;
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
        font-size: calc(15px * var(--af-fs, 1));
        letter-spacing: 0.14em;
        text-transform: uppercase;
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
      }
      .martist {
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 6px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .malbum {
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 6px;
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
      .mwrap {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        gap: 76px;
        padding: 0 110px;
      }
      .mfull .art {
        width: 470px;
        height: 470px;
        border-radius: 30px;
        font-size: 150px;
        border: 0;
        box-shadow: 0 40px 110px rgba(0, 0, 0, 0.55);
        animation-duration: 0.9s;
      }
      .mfull .mlabel {
        font-size: calc(16px * var(--af-fs, 1));
      }
      .mfull .mtitle {
        font-size: 66px;
        line-height: 1.04;
        margin-top: 18px;
        -webkit-line-clamp: 3;
      }
      .mfull .martist {
        font-size: 30px;
        margin-top: 14px;
      }
      .mfull .prog {
        margin-top: 44px;
      }
      .mfull .bar {
        height: 5px;
      }
      .mfull .times {
        font-size: calc(16px * var(--af-fs, 1));
        margin-top: 10px;
      }

      .control {
        z-index: 26;
        background: var(--af-bg);
        color: var(--af-ink);
        font-family: var(--af-sans);
      }
      .control.covered {
        visibility: hidden;
      }
      .control iframe {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        border: 0;
        /* Stilfarbe statt Grau, solange das Dashboard lädt – der Wechsel bleibt ruhig */
        background: var(--af-bg);
      }
      .back {
        position: absolute;
        left: 50%;
        bottom: 22px;
        transform: translateX(-50%);
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 13px 22px;
        border-radius: 999px;
        background: var(--af-chip);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        border: 1px solid var(--af-line);
        font-size: calc(17px * var(--af-fs, 1));
        font-weight: 500;
        cursor: pointer;
      }
      .back span {
        color: var(--af-ink-3);
        font-weight: 400;
      }

      /* Hochformat: Overlays auf die schmale Bühne anpassen */
      :host([orient="portrait"]) .msg {
        left: 48px;
        right: 48px;
        bottom: 120px;
        flex-direction: column;
        align-items: flex-start;
        gap: 26px;
      }
      :host([orient="portrait"]) .alarm h1 {
        font-size: 68px;
      }
      :host([orient="portrait"]) .alarm .hint {
        right: auto;
        left: 48px;
        bottom: 56px;
      }
      :host([orient="portrait"]) .pip,
      :host([orient="portrait"]) .mmini {
        left: 32px;
        right: 32px;
        width: auto;
      }
      :host([orient="portrait"]) .mcard {
        right: 32px;
        left: 32px;
        width: auto;
        bottom: 40px;
      }
      :host([orient="portrait"]) :is(.mmini, .mcard).lay-cover {
        width: 340px;
      }
      :host([orient="portrait"]) :is(.mmini, .mcard).lay-cover:is(.pos-bottom-right, .pos-top-right) {
        left: auto;
      }
      :host([orient="portrait"]) .pip .v {
        height: 420px;
      }
      :host([orient="portrait"]) .box {
        width: auto;
        margin: 0 40px;
      }
      :host([orient="portrait"]) .mwrap {
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        gap: 56px;
        padding: 0 72px;
      }
      :host([orient="portrait"]) .mfull .art {
        width: 560px;
        height: 560px;
        align-self: center;
      }
      :host([orient="portrait"]) .mtext {
        width: 100%;
      }

      @media (prefers-reduced-motion: reduce) {
        /* Seitenwechsel: kurz überblenden statt hart umschalten */
        .layer {
          animation: fade-in 0.3s ease backwards;
        }
        .layer.out {
          animation: fade-out 0.3s ease both;
        }
        .leaving.leaving.leaving.leaving {
          animation: ov-out 0.2s linear forwards !important;
        }
        .pip,
        .mcard,
        .mbg,
        .art,
        .box,
        .alarm af-camera-view,
        .bell::before,
        .bell::after,
        .live i {
          animation-duration: 0.01s;
        }
      }
    `,
  ];
}

define("af-display", AfDisplay);
