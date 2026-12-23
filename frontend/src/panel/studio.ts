// Studio: Einrichtung „Display zuerst“ mit rotem Faden. Jedes Display hat eine eigene Seite mit denselben
// Fragen (Ort & Gerät · Inhalte · Aussehen · Momente · Technik), dazu eine Seite „Alle Displays“ für das Gemeinsame
// (Aussehen für alle, Momente, Seiten-Bibliothek, Fotos & KI). Daneben immer die echte Vorschau.
// Gestalten einer Seite (Raster, Widgets) öffnet den Seiteneditor im Studio. Rückgängig, Speichern, Hinweise der
// Prüfung, eigene Farben, Stile, YAML und der Einrichtungsassistent beim ersten Start gehören ebenfalls hierher.
import { dump, load } from "js-yaml";
import { unsafeSVG } from "lit/directives/unsafe-svg.js";
import qrcode from "qrcode-generator";
import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import "../display/display";
import type { AfDisplay } from "../display/display";
import { lang, locale, t } from "../i18n";
import { anyIcon, brandMark, iconSvg } from "../icons";
import { PALETTES, THEME_DEFS, normalizeTheme } from "../styles";
import type { AmbiframeConfig, AmbientKind, Condition, DisplayConfig, EventConfig, Hass, HassEntity, PageConfig, PlaylistItem, SoundConfig, Weekday, WidgetConfig } from "../types";
import { ago, weekdayShort } from "../util";
import { formContext, getPath, isAdvanced, type Field } from "../editor/form";
import "../editor/form";
import "../editor/sounds";
import "../editor/page-editor";
import "../editor/wizard";
import { BEST_READ, RECOMMENDED, pageThumb, styleThumb, styleThumbCss, themeGroups } from "../editor/style-thumb";
import "./status-view";
import "./gallery-view";
import "./versions-view";
import type { AfPageEditor } from "../editor/page-editor";
import { DEVICES, SIDE_BY_SIDE, deviceSize } from "../editor/devices";
import type { Note } from "../editor/page-editor";
import { checkHealth, type HealthGo, type PhotoHealth } from "../editor/health";
import { PROFILES, displayFromProfile, profilePlaylist, usesPhotos } from "../editor/profiles";
import { MOMENT_TEMPLATES, momentFrom, roomSetup, roomsOf } from "../editor/suggest";
import { AMBIENT_OPTIONS, colorFields, dashboardsOf, DESIGN_FIELDS, DESIGN_MOMENT_FIELDS, DISPLAY_DESIGN_FIELDS, EVENT_MOTION_FIELDS, HOME_TICKER_FIELDS, MOMENT_ENTER_OPTIONS, NEWS_BAND_FIELDS, DISPLAY_PHOTO_FIELDS, DISPLAY_OFFLINE_FIELDS, DISPLAY_SOUND_FIELDS, DISPLAY_STREAM_FIELDS, displayFields, displayPresenceFields, NOTIFY_FIELDS, eventFields, LOOK_FIELDS, MOTION_FIELDS, PAGE_MOTION_FIELDS, PAGE_TEMPLATES, PHOTO_MOTION_FIELDS, SHAPE_FIELDS, slug, SUMMARY_FIELDS, TILE_MOTION_FIELDS, TRANSITION_OPTIONS, uniqueId } from "../editor/schemas";
import { HOUSE_KEYS, lookOnly, missingEntities, pickFile, saveFile } from "../share";
import {
  applyEventMood,
  CAMERA_KEYS,
  changedKeys,
  clearOverrides,
  CAMERA_MOODS,
  EVENT_GROUPS,
  eventGroupOf,
  eventMood,
  LOOK_GROUPS,
  lookGroupOf,
  MOTION_MOODS,
  motionMood,
  motionSummary,
  MUSIC_KEYS,
  MUSIC_MOODS,
  type EventMood,
  type MotionState,
} from "./studio-guide";
import { define } from "../widgets/base";
import { WIDGETS } from "../widgets/registry";
import { hexOf, loadPalette } from "../display/cover";

/** Häufige Zustände als Satz statt als Rohwert („run“) */
const STATE_SAYS: Record<string, string> = {
  run: "Wenn {name} läuft",
  running: "Wenn {name} läuft",
  playing: "Wenn {name} spielt",
  finished: "Wenn {name} fertig ist",
  complete: "Wenn {name} fertig ist",
  completed: "Wenn {name} fertig ist",
  done: "Wenn {name} fertig ist",
  open: "Wenn {name} aufgeht",
  closed: "Wenn {name} zugeht",
  home: "Wenn {name} nach Hause kommt",
  not_home: "Wenn {name} das Haus verlässt",
};

/** Seite „Alle Displays“ */
const ALL = "__all";

/** Was ein Display gerade tut (ambiframe/displays/status) */
interface DisplayStatus {
  online?: boolean;
  last_seen?: string | null;
  paused?: boolean;
  until?: string | null;
  clients?: { name: string; page: string | null; version: string | null; hidden: boolean; safe?: string | null; last_seen: string }[];
}

const toYaml = (c: unknown) => dump(c, { lineWidth: 120, noRefs: true });

/** „Erweitert“ pro Gerät merken */
const ADVANCED_KEY = "ambiframe-editor-advanced";
const readAdvanced = (): boolean => {
  try {
    return localStorage.getItem(ADVANCED_KEY) === "1";
  } catch {
    return false;
  }
};

/** Vorschau-Gerät pro Display merken (nur in diesem Browser) */
const DEVICE_KEY = "ambiframe-preview-device";
const readDevices = (): Record<string, string> => {
  try {
    return JSON.parse(localStorage.getItem(DEVICE_KEY) ?? "{}") as Record<string, string>;
  } catch {
    return {};
  }
};

type Step = "ort" | "inhalte" | "aussehen" | "bewegung" | "momente" | "laufband" | "technik";
/** Reiter eines Displays: was es zeigt, wie es aussieht, wann etwas passiert, wo es hängt (Gerät = Ort und Technik) */
const DISPLAY_STEPS: [Step, string, string][] = [
  ["inhalte", "Inhalte", "Was soll es zeigen?"],
  ["aussehen", "Aussehen", "Wie soll es wirken?"],
  ["bewegung", "Bewegung", "Wie lebendig soll es sein?"],
  ["momente", "Momente", "Wann soll etwas passieren?"],
  ["ort", "Gerät", "Wo hängt es, wie wird es bedient?"],
];
/** Einrichtung eines neuen Displays: erst der Ort, dann der Rest */
const WIZARD_STEPS: [Step, string, string][] = [
  ["ort", "Ort & Gerät", "Wo hängt es?"],
  ["inhalte", "Inhalte", "Was soll es zeigen?"],
  ["aussehen", "Aussehen", "Wie soll es wirken?"],
  ["momente", "Momente", "Wann soll etwas passieren?"],
];
const STEP_ICON: Record<Step, string> = {
  inhalte: "mdi:view-carousel-outline",
  aussehen: "mdi:palette-outline",
  bewegung: "mdi:motion-play-outline",
  momente: "mdi:bell-ring-outline",
  ort: "mdi:tablet",
  laufband: "mdi:ticker",
  technik: "mdi:image-multiple-outline",
};
const ALL_STEPS: [Step, string, string][] = [
  ["aussehen", "Aussehen", "Stil, Farben und Schrift aller Displays"],
  ["bewegung", "Bewegung", "Übergänge, Animation, Fotos und Momente an einer Stelle"],
  ["momente", "Momente", "Wenn … dann … – für alle Displays"],
  ["laufband", "Laufbänder", "Was unten durchläuft: Zuhause und Nachrichten"],
  ["inhalte", "Seiten", "Alle Seiten, die Displays zeigen können"],
  ["technik", "Fotos & KI", "Gemeinsame Quellen und Dienste"],
];

/** Moment bearbeiten in drei Schritten: welche Gruppe steht wo */
type MomentTab = "wann" | "was" | "wie";
const MOMENT_TABS: [MomentTab, string, string[]][] = [
  ["wann", "Wann?", ["trigger", "limits"]],
  ["was", "Was?", ["look"]],
  ["wie", "Wie?", ["time", "sound", "where", "rest"]],
];
const momentTabOf = (group: string): MomentTab => MOMENT_TABS.find(([, , gs]) => gs.includes(group))?.[0] ?? "was";

/** Kacheln: Gruppe, Schlüssel unter design, Auswahl */
const TILE_CHOICES: [string, string, [unknown, string][]][] = [
  ["Karten", "card_style", [[undefined, "wie der Stil"], ["solid", "gefüllt"], ["glass", "Glas"], ["outline", "nur Umriss"], ["none", "ohne Fläche"]]],
  ["Abstand", "gap", [[8, "eng"], [undefined, "normal"], [28, "luftig"]]],
  ["Ecken", "radius", [[0, "eckig"], [12, "leicht rund"], [undefined, "wie der Stil"], [40, "rund"]]],
];

/** Technik → Display: ohne Name (Ort & Gerät), Stil und Hell/Dunkel (Aussehen) – Nacht steht bei den Inhalten */
/** „Wie oft?“ in der Wiedergabeliste */
const OFTEN: [string, string][] = [
  ["", "jede Runde"],
  ["2", "jede 2. Runde"],
  ["3", "jede 3. Runde"],
  ["4", "jede 4. Runde"],
  ["5", "jede 5. Runde"],
  ["10", "jede 10. Runde"],
  ["at", "zu festen Zeiten"],
];

const RULE_KEYS = ["gap", "per_day", "weekdays", "new_if", "follows"] as const;
const DAYS: Weekday[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
/** Kurzname eines Wochentags in der Sprache des Browsers (1.1.2024 war ein Montag) */
const dayName = (d: Weekday) => weekdayShort(new Date(2024, 0, 1 + DAYS.indexOf(d)));

/** Felder für „weitere Regeln“ eines Eintrags der Wiedergabeliste */
const ruleFields = (pages: [string, string][]): Field[] => [
  { key: "gap", label: "Frühestens wieder nach (Minuten)", type: "number", min: 1, placeholder: "–", help: "Verlässlicher als „jede N-te Runde“: zählt echte Zeit, egal wie lang eine Runde gerade dauert." },
  { key: "per_day", label: "Höchstens pro Tag", type: "number", min: 1, placeholder: "–", help: "1 = einmal am Tag, z. B. für einen Rückblick oder die Morgenübersicht." },
  { key: "weekdays", label: "Nur an diesen Tagen", type: "multi", options: () => DAYS.map((d) => [d, dayName(d)]) },
  { key: "new_if", label: "Nur wenn neu", type: "entity", placeholder: "aus", help: "Die Seite kommt nur, wenn sich der Zustand dieser Entität seit dem letzten Mal geändert hat – etwa eine neue Folge oder ein neues Paket." },
  { key: "follows", label: "Immer direkt nach", type: "select", options: [["", "– (normal in der Runde)"], ...pages] },
];

/** Kurzfassung der Regeln für die Zeile, z. B. „≥ 30 min · 1× am Tag · Mo, Fr · nur neu · nach Energie“ */
export const rulesText = (e: PlaylistItem, name: (id: string) => string): string =>
  [
    e.gap ? t("alle ≥ {n} min", { n: e.gap }) : "",
    e.per_day ? t("{n}× am Tag", { n: e.per_day }) : "",
    e.weekdays?.length ? e.weekdays.map(dayName).join(", ") : "",
    e.new_if ? t("nur wenn neu") : "",
    e.follows ? t("direkt nach „{name}“", { name: name(e.follows) }) : "",
  ]
    .filter(Boolean)
    .join(" · ");

/** Uhrzeiten wie „7:30, *:00“ → ["07:30", "*:00"]; Ungültiges fällt weg, doppelte auch */
export const parseTimes = (raw: string): string[] =>
  [
    ...new Set(
      raw
        .split(/[,;\s]+/)
        .map((x) => x.trim().match(/^(\*|[01]?\d|2[0-3])[:.]([0-5]\d)$/))
        .filter((m): m is RegExpMatchArray => !!m)
        .map((m) => `${m[1] === "*" ? "*" : m[1].padStart(2, "0")}:${m[2]}`),
    ),
  ];

/** Was ein einzelnes Display vom Aussehen selbst haben darf (validation.DISPLAY_DESIGN) – für „Eigene Stile“ hier anwenden */
const DISPLAY_DESIGN_KEYS = ["accent", "evening", "fonts", "ambient", "colors", "radius", "card_style", "gap", "css", "cover_colors", "photo_colors", "photo_tint", "type_breathe", "glass", "data_color", "palette", "chart_motion", "motion", "ha_theme"];
const ELSEWHERE = new Set(["name", "theme", "mode", "transition.type", "transition.duration", "ticker", "home_ticker"]);
/** Laufbänder je Display – stehen bei den Inhalten */
const TICKER_KEYS = ["home_ticker", "ticker"];

/** Feinschliff ohne das, was oben schon als Karten/Knöpfe steht (Palette, Animation, Cover-Farben, Kacheln) */
const SHOWN_ABOVE = new Set(["design.palette", "design.ambient.type", "design.cover_colors", "design.photo_colors", "design.card_style", "design.gap", "design.radius"]);
const notShownAbove = (fields: Field[]): Field[] => fields.filter((f) => !SHOWN_ABOVE.has(f.key));

/** „Wann?“ als einfache Sätze – jede Wahl ist eine ganz normale Bedingung (show_if) */
const WHEN: { id: string; name: string; show_if: Condition[] }[] = [
  { id: "always", name: "immer", show_if: [] },
  { id: "morning", name: "nur morgens", show_if: [{ condition: "time", after: "05:00", before: "11:00" }] },
  { id: "day", name: "nur tagsüber", show_if: [{ condition: "time", after: "08:00", before: "18:00" }] },
  { id: "evening", name: "nur abends", show_if: [{ condition: "time", after: "17:00", before: "23:00" }] },
];
/** Zeitfenster eines Eintrags als Abschnitte des Tages in Minuten – für das Band „Was läuft wann?“ */
// shortcut: nur die erste Uhrzeit-Bedingung zählt; bei mehreren Zeitfenstern je Eintrag die Schnittmenge rechnen
/** Ziel beim Ziehen mit dem Finger: der Eintrag unter dem Finger, in einer Lücke der nächste, darunter der letzte */
export const dropIndex = (y: number, rows: { top: number; bottom: number }[]): number => {
  if (!rows.length) return 0;
  const at = rows.findIndex((r) => y < r.bottom);
  return at === -1 ? rows.length - 1 : at;
};

export const dayBands = (show_if?: Condition[]): [number, number][] => {
  const c = show_if?.find((x) => x.condition === "time") as { after?: string; before?: string } | undefined;
  const min = (v?: string) => {
    const m = /^(\d{1,2}):(\d{2})/.exec(v ?? "");
    return m ? Number(m[1]) * 60 + Number(m[2]) : null;
  };
  const a = min(c?.after) ?? 0;
  const b = min(c?.before) ?? 1440;
  return a > b ? [[0, b], [a, 1440]] : [[a, b]]; // über Mitternacht: zwei Abschnitte
};
const whenOf = (show_if?: Condition[]) =>
  !show_if?.length ? "always" : (WHEN.find((w) => JSON.stringify(w.show_if) === JSON.stringify(show_if))?.id ?? "custom");

/** Atmosphäre in Gruppen statt einer langen Liste */
const AMBIENT_GROUPS: [string, AmbientKind[]][] = [
  ["Ruhig", ["none", "particles", "flow", "hue", "bokeh", "mist", "aurora"]],
  ["Gemütlich", ["fire", "lava", "waves", "glitter"]],
];
// abgeschaffte Effekte (Sternenflug, „Wie das Wetter“ …) bleiben in alten Konfigs gültig, zeigen aber nichts – also „Aus“
const ambientName = (k: string) => AMBIENT_OPTIONS.find(([id]) => id === k)?.[1] ?? "Aus";

/** Gehört zum Reiter „Bewegung“: Atmosphäre, Seitenwechsel, Zahlen/Diagramme */
const isMoveKey = (k: string): boolean => k.startsWith("design.ambient") || k.startsWith("design.transition") || k === "design.chart_motion" || k.startsWith("design.motion") || k.startsWith("transition.");

/** Fertige Schriften mit ruhigen Ziffern – eine für alles, wie in den Stilen */
const FONT_PAIRS: { id: string; name: string; hint: string; display: string; text: string }[] = [
  { id: "klassisch", name: "Klassisch", hint: "Fraunces überall – warm und klassisch", display: "fraunces", text: "fraunces" },
  { id: "modern", name: "Modern", hint: "Geist überall – klar, technisch, ruhige Ziffern", display: "geist", text: "geist" },
  { id: "magazin", name: "Magazin", hint: "Playfair überall – elegant wie eine Zeitschrift", display: "playfair", text: "playfair" },
];

/* Zusammenfassungen für die Gruppen unter „Bewegung“ */
const transitionName = (type?: string, duration?: number): string =>
  [t(type ? (TRANSITION_OPTIONS.find(([id]) => id === type)?.[1] ?? "Überblenden") : "wie der Stil"), duration ? `${duration} s` : ""].filter(Boolean).join(" · ");
const photoMotionName = (m?: string): string => t(({ off: "aus", soft: "sanft", strong: "deutlich" } as Record<string, string>)[m ?? ""] ?? "normal");
const momentMotionSummary = (c: AmbiframeConfig): string => {
  const own = c.events.filter((e) => e.enter || e.enter_duration || e.exit_duration).length;
  const base = t(MOMENT_ENTER_OPTIONS.find(([id]) => id === c.design.moments?.enter)?.[1] ?? "wie der Stil");
  return own ? `${base} · ${t("{n} eigene", { n: own })}` : base;
};
const pageMotionSummary = (p: PageConfig): string => {
  const tiles = p.widgets.filter((w) => w.look?.motion || w.look?.motion_duration).length;
  return (
    [
      p.transition?.type || p.transition?.duration ? t("eigener Seitenwechsel") : "",
      p.motion && Object.keys(p.motion).length ? t("eigene Bewegung") : "",
      p.background?.ambient ? t("eigene Atmosphäre") : "",
      tiles ? t("{n} Kacheln eigen", { n: tiles }) : "",
    ]
      .filter(Boolean)
      .join(" · ") || t("wie das Display")
  );
};
const pagesMotionSummary = (c: AmbiframeConfig): string => {
  const own = c.pages.filter((p) => pageMotionSummary(p) !== t("wie das Display")).length;
  return own ? t("{n} mit eigener Bewegung", { n: own }) : t("alle wie das Display");
};

/** Ohne Auslöser (bzw. Player bei Musik) lässt sich ein Moment nicht speichern */
export const needsTrigger = (ev: EventConfig): boolean =>
  ev.kind === "media" ? !ev.entities?.length : !ev.entity && !ev.entities?.length;

const KIND_TEXT: Record<string, string> = {
  alarm: "Vollbild",
  live: "Bild-im-Bild",
  info: "Hinweis",
  page: "Seite zeigen",
  media: "Musik-Cover",
  effect: "Anlass-Animation",
};
/** Symbol eines Moments ohne eigenes Icon – passend dazu, wie er erscheint */
const KIND_ICON: Record<string, string> = { alarm: "bell", live: "cam", info: "info", media: "music", page: "page", effect: "sparkle", control: "carousel" };
/** Taste: was sie auf dem Display tut */
const CONTROL_TEXT: Record<string, string> = { next: "nächste Seite", prev: "vorherige Seite", pause: "anhalten oder weiter", page: "zu „{page}“ springen" };

/** Vorschau-Wetter: so tun, als wäre es draußen so */
/** Stile nach Wirkung gruppiert: vorne eine kleine Auswahl, der Rest unter „Mehr Stile“; Unbekanntes landet unter „Weitere“ */
/**
 * Display aus der Konfiguration nehmen. Aus Listen „nur auf diesen Displays“ verschwindet es mit – war es dort der
 * einzige Eintrag, bleibt die Liste stehen: das Element war nur dort zu sehen und soll nicht plötzlich überall erscheinen.
 */
export const removeDisplay = (c: AmbiframeConfig, id: string): void => {
  c.displays = c.displays.filter((d) => d.id !== id);
  const walk = (v: unknown): void => {
    if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object")
      for (const [k, x] of Object.entries(v as Record<string, unknown>)) {
        if (k === "displays" && Array.isArray(x) && x.includes(id) && x.length > 1) (v as Record<string, unknown>)[k] = x.filter((y) => y !== id);
        else walk(x);
      }
  };
  walk({ ...c, displays: undefined });
};

/** Pfeiltasten, Pos1 und Ende in einer Reiterleiste */
const tabKeys = (e: KeyboardEvent): void => {
  const tabs = [...(e.currentTarget as HTMLElement).querySelectorAll<HTMLElement>("[role=tab]")];
  const i = tabs.indexOf(e.target as HTMLElement);
  const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
  if (i < 0 || to === undefined) return;
  e.preventDefault();
  const next = tabs[(to + tabs.length) % tabs.length];
  next.click();
  next.focus();
};

export { RECOMMENDED, themeGroups };

export class AmbiframeStudio extends LitElement {
  static properties = {
    hass: { attribute: false },
    draft: { state: true },
    newVersion: { state: true },
    view: { state: true },
    displayId: { state: true },
    step: { state: true },
    wizard: { state: true },
    pageIdx: { state: true },
    previewMode: { state: true },
    hoverTheme: { state: true },
    themeFilter: { state: true },
    look: { state: true },
    openEvent: { state: true },
    dirty: { state: true },
    saving: { state: true },
    status: { state: true },
    advanced: { state: true },
    narrow: { attribute: false },
    editPage: { state: true },
    note: { state: true },
    moreOpen: { state: true },
    rowMenu: { state: true },
    searchOpen: { state: true },
    photoHealth: { state: true },
    yaml: { state: true },
    importText: { state: true },
    presetName: { state: true },
    variantAccent: { state: true },
    condOpen: { state: true },
    rulesOpen: { state: true },
    summaryNote: { state: true },
    canUndo: { state: true },
    canRedo: { state: true },
  };

  hass?: Hass;
  draft?: AmbiframeConfig;
  view: "overview" | "display" | "page" | "status" | "gallery" | "versions" = "overview";
  narrow = false;
  /** Seiteneditor: welche Seite, und wohin „Zurück“ führt */
  editPage = "";
  private backView: "overview" | "display" = "overview";
  note: Note | null = null;
  private noteTimer?: number;
  photoHealth?: PhotoHealth;
  /** YAML-Ansicht (Technik für alle, erweitert) und Stil-Import */
  yaml = "";
  importText: string | null = null;
  presetName = "";
  /** Akzentfarbe für „Variante anlegen“ (leer = noch nicht gewählt) */
  variantAccent = "";
  /** Wiedergabeliste: Eintrag mit aufgeklappter eigener Bedingung */
  condOpen = -1;
  /** Eintrag der Wiedergabeliste, dessen Regeln (Abstand, Tageslimit …) offen sind */
  rulesOpen = -1;
  summaryNote = "";
  canUndo = false;
  canRedo = false;
  private history: string[] = [];
  private future: string[] = [];
  private coalesceKey = "";
  /** Formular, das gerade ändert – aufeinanderfolgende Eingaben ergeben einen Rückgängig-Schritt */
  private formKey = "";
  private statusTimer?: number;
  /** Einrichtungsassistent beim ersten Start übersprungen */
  private wizardSkipped = false;
  /** Display-ID oder ALL für die Seite „Alle Displays“ */
  displayId = "";
  step: Step = "ort";
  /** Assistent: dieselben Schritte nacheinander, mit Weiter/Zurück */
  wizard = false;
  pageIdx = 0;
  previewMode: "" | "light" | "dark" | "night" = "";
  /** Vorschau-Gerät je Display ("" = frei, wie bisher); "__side" = mehrere nebeneinander */
  private previewDevices = readDevices();
  hoverTheme = "";
  /** Stil-Auswahl eingrenzen: alle, nur Kachel-Stile oder nur Stile ohne Kacheln */
  themeFilter: "" | "tiles" | "plain" = "";
  openEvent = "";
  dirty = false;
  saving = false;
  advanced = readAdvanced();
  status: Record<string, DisplayStatus> = {};
  private saved = "";
  /** Neuerer Stand vom Server, solange hier ungespeicherte Änderungen offen sind */
  private external = "";
  /** Auf dem Server liegt eine neuere Fassung des Studios als die geladene */
  newVersion = false;
  private versionTimer?: number;
  private onVisible = (): void => {
    if (!document.hidden) void this.checkVersion();
  };

  /**
   * Neuere Fassung auf dem Server? Nur einen Knopf oben zeigen – Neuladen träfe ganz Home Assistant, das entscheidet
   * der Benutzer. Mit offenen Änderungen wird erst gespeichert, damit nie eine alte Fassung die Konfiguration schreibt.
   */
  async checkVersion(): Promise<void> {
    if (__WB_VERSION__ === "test" || __WB_VERSION__ === "dev") return;
    try {
      const res = await fetch("/ambiframe_static/version.json", { cache: "no-store" });
      const server = res.ok ? ((await res.json()) as { version?: string }).version : undefined;
      if (!server || server === __WB_VERSION__) return;
      this.newVersion = true;
    } catch {
      /* nächster Versuch beim nächsten Mal */
    }
  }

  /** Bundle am Browser-Zwischenspeicher vorbei holen, dann neu laden */
  private async reloadFresh(): Promise<void> {
    // das Studio liegt als Teilpaket neben ambiframe.js – frisch holen muss man das Hauptpaket
    const fresh = fetch(new URL("./ambiframe.js", import.meta.url), { cache: "reload" }).catch(() => undefined);
    await Promise.race([fresh, new Promise((r) => setTimeout(r, 8000))]);
    location.reload();
  }

  /** Einmal gewarnt: der nächste Klick auf „Speichern“ überschreibt */
  private overwrite = false;
  private unsubConfig?: Promise<unknown>;

  private fitObserver = new ResizeObserver(() => this.fitDevices());

  protected updated(): void {
    this.fitDevices();
    // Reiterleiste schmaler als ihr Inhalt (Handy): der gewählte Reiter ist immer zu sehen
    const tab = this.renderRoot.querySelector<HTMLElement>(".tablist .tab.on");
    const bar = tab?.parentElement;
    if (tab && bar && bar.scrollWidth > bar.clientWidth && (tab.offsetLeft < bar.scrollLeft || tab.offsetLeft + tab.offsetWidth > bar.scrollLeft + bar.clientWidth)) bar.scrollLeft = tab.offsetLeft - 24;
    for (const el of this.renderRoot.querySelectorAll(".dev-screen")) this.fitObserver.observe(el);
  }

  connectedCallback(): void {
    super.connectedCallback();
    void this.load();
    window.addEventListener("keydown", this.onKey);
    window.addEventListener("pointerdown", this.onOutside);
    this.statusTimer = window.setInterval(() => void this.loadStatus(), 15e3);
    // Nach einem Update (HACS) läuft hier sonst die alte Fassung weiter, bis jemand hart neu lädt
    this.versionTimer = window.setInterval(() => void this.checkVersion(), 120e3);
    document.addEventListener("visibilitychange", this.onVisible);
    void this.checkVersion();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.fitObserver.disconnect();
    window.removeEventListener("keydown", this.onKey);
    window.removeEventListener("pointerdown", this.onOutside);
    document.removeEventListener("visibilitychange", this.onVisible);
    clearInterval(this.statusTimer);
    clearInterval(this.versionTimer);
    void this.unsubConfig?.then((u) => (typeof u === "function" ? u() : undefined)).catch(() => undefined);
    this.unsubConfig = undefined;
    void this.unsubLast?.then((u) => (typeof u === "function" ? u() : undefined)).catch(() => undefined);
    this.unsubLast = undefined;
  }

  /**
   * Änderungen von anderswo (zweites Studio, Handy, YAML-Import): ohne eigene offene Änderungen still übernehmen,
   * sonst merken und vor dem Speichern fragen – damit nichts unbemerkt überschrieben wird.
   */
  private watchConfig(): void {
    if (this.unsubConfig || !this.hass) return;
    this.unsubConfig = Promise.resolve(
      this.hass.connection.subscribeMessage<{ config: AmbiframeConfig }>((m) => {
        const text = JSON.stringify(m.config);
        if (!this.draft || text === this.saved) return;
        if (!this.dirty) {
          this.saved = text;
          this.draft = structuredClone(m.config);
          this.history = [];
          this.future = [];
          this.syncUndo();
          this.showNote({ kind: "ok", text: t("Anderswo geändert – neuer Stand übernommen.") });
        } else {
          this.external = text;
          this.showNote({ kind: "error", text: t("Inzwischen anderswo gespeichert. „Verwerfen“ lädt den neuen Stand, „Speichern“ überschreibt ihn.") });
        }
      }, { type: "ambiframe/config/subscribe" }),
    ).catch(() => (this.unsubConfig = undefined));
  }

  /** ⌘S speichert, ⌘Z / ⇧⌘Z macht rückgängig bzw. wiederholt (nicht beim Tippen in Feldern) */
  private onKey = (e: KeyboardEvent): void => {
    const typing = (e.composedPath()[0] as HTMLElement)?.matches?.("input, textarea, select, [contenteditable]");
    const mod = e.metaKey || e.ctrlKey;
    if (e.key === "Escape" && (this.rowMenu || this.moreOpen)) {
      // Menü zu, Fokus zurück auf seinen ⋯-Knopf
      const trigger = this.renderRoot.querySelector(".rel > .menu")?.previousElementSibling as HTMLElement | null;
      this.rowMenu = "";
      this.moreOpen = false;
      trigger?.focus();
    } else if ((mod && e.key.toLowerCase() === "k") || (e.key === "/" && !typing)) {
      e.preventDefault();
      this.openSearch();
    } else if (mod && e.key.toLowerCase() === "s") {
      e.preventDefault();
      if (this.dirty) void this.save();
    } else if (mod && e.key.toLowerCase() === "z" && !typing) {
      e.preventDefault();
      if (e.shiftKey) this.redo();
      else this.undo();
    } else if (mod && e.key.toLowerCase() === "y" && !typing) {
      // Wiederholen wie unter Windows üblich (Strg+Y)
      e.preventDefault();
      this.redo();
    }
  };

  /** Wann jeder Moment zuletzt kam (aus der Mitteilungszentrale) */
  private momentLast: Record<string, number> = {};
  private unsubLast?: Promise<unknown>;

  private watchLast(): void {
    if (this.unsubLast || !this.hass) return;
    this.unsubLast = Promise.resolve(
      this.hass.connection.subscribeMessage<{ last?: Record<string, number> }>((m) => {
        this.momentLast = m.last ?? {};
        this.requestUpdate();
      }, { type: "ambiframe/history/subscribe" }),
    ).catch(() => undefined);
  }

  /** Moment aus dem Entwurf jetzt auf einem echten Display zeigen – mit Ton, ohne Bedingungen und Ruhezeit */
  private async showOnDisplay(ev: EventConfig, d: DisplayConfig): Promise<void> {
    try {
      await this.hass!.callWS({ type: "ambiframe/display/test", display_id: d.id, event: ev });
      this.showNote({ kind: "ok", text: t("„{moment}“ erscheint jetzt auf „{name}“.", { moment: ev.name || ev.title || ev.id, name: d.name }) });
    } catch (err) {
      const code = (err as { code?: string })?.code;
      this.showNote({
        kind: "error",
        text:
          code === "unknown_command"
            ? t("Das geht nach einem Neustart von Home Assistant.")
            : code === "offline"
              ? t("„{name}“ zeigt gerade kein Ambiframe.", { name: d.name })
              : t("Das hat nicht geklappt: {error}", { error: (err as Error)?.message ?? "" }),
      });
    }
  }

  private async loadStatus(): Promise<void> {
    if (!this.hass) return;
    try {
      this.status = await this.hass.callWS({ type: "ambiframe/displays/status" });
    } catch {
      /* ältere Fassung ohne Gerätestatus */
    }
  }

  private async load(): Promise<void> {
    if (!this.hass) return;
    const hass = this.hass;
    // Einmal lesen; falls nicht vorhanden (ältere Server, Testumgebung): erste Meldung des Abos wie im Editor
    const config = await hass.callWS<AmbiframeConfig>({ type: "ambiframe/config" }).catch(
      () =>
        new Promise<AmbiframeConfig>((resolve) => {
          let unsub: (() => unknown) | undefined;
          void hass.connection
            .subscribeMessage<{ config: AmbiframeConfig }>((m) => {
              resolve(m.config);
              void unsub?.();
            }, { type: "ambiframe/config/subscribe" })
            .then((u) => (unsub = u));
        }),
    );
    this.saved = JSON.stringify(config);
    this.draft = structuredClone(config);
    this.dirty = false;
    this.external = "";
    this.overwrite = false;
    this.watchConfig();
    this.watchLast();
    this.history = [];
    this.future = [];
    this.coalesceKey = "";
    this.yaml = "";
    this.syncUndo();
    // Direkt auf ein Display und einen Schritt springen: ?studio=<display|__all>&step=<schritt>
    const q = new URLSearchParams(location.search);
    const target = q.get("studio");
    if (target && (target === ALL || config.displays.some((d) => d.id === target)) && this.view === "overview") {
      this.openDisplay(target);
      const step = q.get("step") as Step | null;
      if (step) this.goStep(step);
    }
    await this.loadStatus();
  }

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has("hass") && !this.draft && this.hass) void this.load();
    if (this.draft) {
      formContext.displays = this.draft.displays.map((x) => [x.id, x.name] as [string, string]);
      formContext.pages = this.draft.pages.map((x) => [x.id, x.name] as [string, string]);
    }
    if (changed.has("hass")) {
      formContext.dashboards = dashboardsOf(this.hass);
      formContext.themes = Object.keys((this.hass as { themes?: { themes?: object } } | undefined)?.themes?.themes ?? {}).sort((a, b) => a.localeCompare(b));
    }
  }

  private get all(): boolean {
    return this.displayId === ALL;
  }

  private get display(): DisplayConfig | undefined {
    return this.draft?.displays.find((d) => d.id === this.displayId);
  }

  /** Display für die Vorschau – auf „Alle Displays“ das erste, ohne seine eigenen Abweichungen */
  private get previewDisplay(): DisplayConfig | undefined {
    return this.all ? this.draft?.displays[0] : this.display;
  }

  /** Änderung am Entwurf – immer als Kopie, damit die Vorschau sicher neu zeichnet; mit Verlauf für Rückgängig */
  private mutate(fn: (c: AmbiframeConfig) => void, coalesce = ""): void {
    if (!this.draft) return;
    const key = coalesce || this.formKey;
    if (!key || key !== this.coalesceKey) {
      this.history.push(JSON.stringify(this.draft));
      if (this.history.length > 100) this.history.shift();
      this.future = [];
    }
    this.coalesceKey = key;
    const next = structuredClone(this.draft);
    fn(next);
    this.draft = next;
    this.dirty = JSON.stringify(next) !== this.saved;
    this.syncUndo();
  }

  /** Fassung aus dem Verlauf in den Entwurf – wie jede Änderung rückgängig zu machen, gültig erst mit „Speichern“ */
  private restoreVersion(config: AmbiframeConfig): void {
    this.mutate((c) => {
      for (const k of Object.keys(c)) delete (c as unknown as Record<string, unknown>)[k];
      Object.assign(c, structuredClone(config));
    }, "restore-version");
    this.view = "overview";
    this.showNote({ kind: "ok", text: t("Fassung geladen – mit „Speichern“ wiederherstellen oder rückgängig machen.") });
  }

  private undo(): void {
    const prev = this.history.pop();
    if (!prev || !this.draft) return;
    this.future.push(JSON.stringify(this.draft));
    this.draft = JSON.parse(prev);
    this.coalesceKey = "";
    this.dirty = prev !== this.saved;
    this.syncUndo();
  }

  private redo(): void {
    const next = this.future.pop();
    if (!next || !this.draft) return;
    this.history.push(JSON.stringify(this.draft));
    this.draft = JSON.parse(next);
    this.coalesceKey = "";
    this.dirty = next !== this.saved;
    this.syncUndo();
  }

  private syncUndo(): void {
    this.canUndo = this.history.length > 0;
    this.canRedo = this.future.length > 0;
  }

  /** Hinweis oben in der Leiste, verschwindet nach ein paar Sekunden */
  private showNote(note: Note): void {
    this.note = note;
    clearTimeout(this.noteTimer);
    this.noteTimer = window.setTimeout(() => (this.note = null), note.kind === "error" ? 12e3 : 6e3);
  }

  /** Eintrag der Wiedergabeliste an eine andere Stelle ziehen */
  /* ───────── Einstellung suchen ───────── */

  /** Suchtext und das Feld, das nach einem Treffer angesteuert wird */
  settingQuery = "";
  findKey = "";

  /** Alle Einstellungen dieser Ansicht mit ihrem Schritt – „advanced“, wenn sie nur mit „Erweitert“ zu sehen sind */
  settingsIndex(): { step: Step; label: string; key: string; advanced: boolean }[] {
    const c = this.draft!;
    const of = (step: Step, fields: Field[], advanced = false) =>
      fields.filter((f) => f.label).map((f) => ({ step, label: t(f.label), key: f.key, advanced: advanced || isAdvanced(f), help: f.help ? t(f.help) : "" }));
    const list = this.all
      ? [
          ...of("aussehen", notShownAbove(LOOK_FIELDS.filter((f) => f.key !== "design.mode"))),
          ...of("aussehen", notShownAbove(MOTION_FIELDS.filter((f) => !isMoveKey(f.key)))),
          ...of("bewegung", notShownAbove(MOTION_FIELDS.filter((f) => isMoveKey(f.key)))),
          ...of("bewegung", PHOTO_MOTION_FIELDS),
          ...of("bewegung", DESIGN_MOMENT_FIELDS),
          ...of("momente", eventFields(c).filter((f) => !["name", "enabled", "kind"].includes(f.key))),
          ...of("momente", NOTIFY_FIELDS),
          ...of("laufband", HOME_TICKER_FIELDS),
          ...of("laufband", NEWS_BAND_FIELDS),
          ...of("technik", DESIGN_FIELDS),
          ...of("technik", SUMMARY_FIELDS),
        ]
      : [
          ...of("inhalte", displayFields(c).filter((f) => f.key.startsWith("night.") || TICKER_KEYS.includes(f.key))),
          ...of("inhalte", DISPLAY_DESIGN_FIELDS.filter((f) => f.key === "design.ticker_look")),
          ...of("aussehen", notShownAbove(DISPLAY_DESIGN_FIELDS.filter((f) => f.key !== "design.css" && f.key !== "design.ticker_look" && !isMoveKey(f.key)))),
          ...of("bewegung", [...notShownAbove(DISPLAY_DESIGN_FIELDS.filter((f) => f.key.startsWith("design.ambient"))), ...this.displayMotionFields(c)]),
          ...of("bewegung", PHOTO_MOTION_FIELDS),
          ...of("bewegung", DESIGN_MOMENT_FIELDS),
          ...of("momente", eventFields(c).filter((f) => !["name", "enabled", "kind"].includes(f.key))),
          ...of("technik", displayFields(c).filter((f) => !ELSEWHERE.has(f.key) && !f.key.startsWith("night."))),
          ...of("technik", displayPresenceFields(c)),
          ...of("technik", DISPLAY_OFFLINE_FIELDS),
          ...of("momente", NOTIFY_FIELDS),
          ...of("technik", DISPLAY_SOUND_FIELDS),
          ...of("technik", DISPLAY_STREAM_FIELDS),
          ...of("aussehen", DISPLAY_PHOTO_FIELDS),
        ];
    // gleiche Einstellung mehrfach (z. B. „Dauer“ je Art eines Moments): einmal zeigen
    const seen = new Set<string>();
    return list.filter((e) => !seen.has(`${e.step}|${e.key}|${e.label}`) && !!seen.add(`${e.step}|${e.key}|${e.label}`));
  }

  /** Bewegung auf einem Display: Art und Feinheiten (im Design des Displays) plus sein eigener Seitenwechsel */
  private displayMotionFields(c: AmbiframeConfig): Field[] {
    return [
      ...MOTION_FIELDS.filter((f) => f.key === "design.chart_motion" || f.key.startsWith("design.motion.")),
      ...displayFields(c).filter((f) => f.key.startsWith("transition.")),
    ];
  }

  /** Zugeklappte Gruppe mit einer Zeile, was eingestellt ist – bleibt offen, bis man sie schließt */
  openFolds = new Set<string>();

  /** body als Funktion: wird erst gebaut, wenn die Gruppe offen ist (lange Listen wie Seiten und Kacheln) */
  private fold(id: string, title: string, summary: string, body: unknown) {
    const open = this.openFolds.has(id);
    return html`<details
      class="fold"
      ?open=${open}
      @toggle=${(e: Event) => {
        const now = (e.target as HTMLDetailsElement).open;
        if (now === this.openFolds.has(id)) return;
        if (now) this.openFolds.add(id);
        else this.openFolds.delete(id);
        if (typeof body === "function") this.requestUpdate();
      }}
    >
      <summary><b>${t(title)}</b><span>${summary}</span></summary>
      <div class="fold-body">${typeof body === "function" ? (open ? (body as () => unknown)() : nothing) : body}</div>
    </details>`;
  }

  /** Fertige Stimmungen: eine Wahl setzt mehrere Einstellungen, „Anpassen“ darunter zeigt die Details */
  private moods(list: { id: string; name: string; hint: string }[], current: string | undefined, pick: (id: string) => void, extra?: unknown) {
    return html`<div class="moods">
        ${list.map(
          (m) => html`<button class="mood ${current === m.id ? "on" : ""}" aria-pressed=${current === m.id ? "true" : "false"} @click=${() => pick(m.id)}>
            ${list === MOTION_MOODS ? html`<span class="mood-demo m-${m.id}" aria-hidden="true"><i></i><i></i><i></i></span>` : nothing}
            <b>${t(m.name)}</b><small>${t(m.hint)}</small>
          </button>`,
        )}
        ${extra ?? nothing}
      </div>
      ${current ? nothing : html`<p class="muted small">${t("Eigene Mischung – unter „Anpassen“ eingestellt.")}</p>`}`;
  }

  /** Treffer zum Suchtext – in Name und Hilfetext, höchstens acht */
  settingMatches(): { step: Step; label: string; key: string; advanced: boolean }[] {
    const q = this.settingQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    return (this.settingsIndex() as { step: Step; label: string; key: string; advanced: boolean; help: string }[])
      .filter((e) => e.label.toLowerCase().includes(q) || e.help.toLowerCase().includes(q))
      .slice(0, 8);
  }

  /** Zum Treffer springen: Schritt öffnen, bei Bedarf „Erweitert“ einschalten, Feld hervorheben */
  goToSetting(e: { step: Step; key: string; advanced: boolean }): void {
    if (e.advanced && !this.advanced) this.setAdvanced(true);
    this.step = !this.all && e.step === "technik" ? "ort" : e.step;
    // Gruppe öffnen, in der die Einstellung liegt – bei Momenten im ersten Moment, zu dem sie passt
    if (e.step === "aussehen") {
      const g = e.key.startsWith("photos.") ? "photos" : lookGroupOf(e.key);
      if (g) this.openFolds.add(`look:${g}`);
    } else if (e.step === "bewegung") {
      this.openFolds.add(
        e.key === "photos.motion"
          ? "move:photos"
          : e.key.startsWith("design.moments")
            ? "move:moments"
            : e.key.includes("ambient")
              ? "look:ambient"
              : e.key.includes("transition")
                ? "look:transition"
                : "look:motion",
      );
    } else if (e.step === "momente") {
      const field = eventFields(this.draft!).find((f) => f.key === e.key);
      const ev = this.draft!.events.find((x) => !field?.when || field.when(x as unknown as Record<string, any>)) ?? this.draft!.events[0];
      const g = eventGroupOf(e.key);
      if (ev) {
        this.openEvent = ev.id;
        this.momentTab = momentTabOf(g ?? "rest");
      }
    }
    this.settingQuery = "";
    this.searchOpen = false;
    this.findKey = e.key;
    this.requestUpdate();
    window.setTimeout(() => {
      this.findKey = "";
      this.requestUpdate();
    }, 3000);
  }

  searchOpen = false;
  moreOpen = false;
  /** Offenes ⋯-Menü einer Zeile: „p:<Index>“ (Inhalte) oder „m:<id>“ (Momente) */
  rowMenu = "";
  /** Klick außerhalb schließt die Menüs (Shadow-DOM: Ziel ist sonst nur der Host) */
  private onOutside = (e: PointerEvent): void => {
    if (!this.rowMenu && !this.moreOpen) return;
    if (e.composedPath().some((n) => (n as HTMLElement).classList?.contains("rel"))) return;
    this.rowMenu = "";
    this.moreOpen = false;
  };
  /** Schritt im offenen Moment */
  momentTab: MomentTab = "wann";

  private openSearch(): void {
    if (this.view !== "display") return;
    this.searchOpen = true;
    this.requestUpdate();
    void this.updateComplete.then(() => this.renderRoot.querySelector<HTMLInputElement>(".searchbox input")?.focus());
  }

  private renderSearchOverlay() {
    return html`<div class="scrim" @click=${(e: Event) => e.target === e.currentTarget && this.closeSearch()}>
      <div class="searchbox" role="dialog" aria-label=${t("Einstellung suchen")} @keydown=${(e: KeyboardEvent) => e.key === "Escape" && this.closeSearch()}>${this.renderSettingSearch()}</div>
    </div>`;
  }

  private closeSearch(): void {
    this.searchOpen = false;
    this.settingQuery = "";
    this.requestUpdate();
  }

  private renderSettingSearch() {
    const hits = this.settingMatches();
    const names = new Map((this.all ? ALL_STEPS : DISPLAY_STEPS).map(([s, name]) => [s, t(name)]));
    if (!this.all) names.set("technik", t("Gerät"));
    return html`<div class="setsearch">
      <input
        type="search"
        placeholder=${t("Einstellung suchen …")}
        .value=${this.settingQuery}
        @input=${(ev: Event) => {
          this.settingQuery = (ev.target as HTMLInputElement).value;
          this.requestUpdate();
        }}
      />
      ${hits.length
        ? html`<div class="hits">${hits.map((h) => html`<button @click=${() => this.goToSetting(h)}><b>${h.label}</b><span>${names.get(h.step) ?? ""}</span></button>`)}</div>`
        : this.settingQuery.trim().length >= 2
          ? html`<div class="hits"><span class="muted">${t("Nichts gefunden")}</span></div>`
          : nothing}
    </div>`;
  }

  /** Ziehen per Finger (HTML-Ziehen geht auf Tablets nicht): an der Nummer greifen, auf einen anderen Eintrag ziehen */
  dragOver?: number;
  private touchDrag(ev: PointerEvent, from: number): void {
    if (ev.pointerType === "mouse") return; // Maus: HTML-Ziehen am ganzen Eintrag
    ev.preventDefault();
    const handle = ev.currentTarget as HTMLElement;
    const rows = [...(this.renderRoot.querySelectorAll(".playlist:not(.lib) > li") as NodeListOf<HTMLElement>)].map((li) => li.getBoundingClientRect());
    handle.setPointerCapture?.(ev.pointerId);
    const move = (e: PointerEvent) => {
      this.dragOver = dropIndex(e.clientY, rows);
      this.requestUpdate();
    };
    const up = (e: PointerEvent) => {
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", up);
      handle.removeEventListener("pointercancel", up);
      const to = e.type === "pointerup" ? dropIndex(e.clientY, rows) : from;
      this.dragOver = undefined;
      if (to !== from) this.movePlaylist(from, to);
      else this.requestUpdate();
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", up);
    handle.addEventListener("pointercancel", up);
  }

  movePlaylist(from: number, to: number): void {
    if (!Number.isInteger(from) || from === to) return;
    this.mutateDisplay((d) => {
      if (from < 0 || from >= d.playlist.length || to < 0 || to >= d.playlist.length) return;
      d.playlist.splice(to, 0, ...d.playlist.splice(from, 1));
    });
    this.pageIdx = to;
  }

  private mutateDisplay(fn: (d: DisplayConfig) => void): void {
    this.mutate((c) => {
      const d = c.displays.find((x) => x.id === this.displayId);
      if (d) fn(d);
    });
  }

  private async save(): Promise<void> {
    if (!this.hass || !this.draft) return;
    // Unvollständige Momente vorher zeigen statt einer Fehlermeldung vom Server
    const missing = this.draft.events.find(needsTrigger);
    if (missing) {
      this.view = "display";
      if (!this.displayId) this.displayId = ALL;
      this.step = "momente";
      this.openEvent = missing.id;
      alert(t("Beim Moment „{name}“ fehlt noch der Auslöser – bitte unter „Anpassen“ wählen oder den Moment löschen.", { name: missing.name || missing.id }));
      return;
    }
    // Zweimal „Speichern“ statt confirm() – das unterdrücken manche Browser (HA-App, eingebettete Fenster)
    if (this.external && !this.overwrite) {
      this.overwrite = true;
      this.showNote({ kind: "error", text: t("Inzwischen anderswo geändert – noch einmal „Speichern“ überschreibt diese Änderungen.") });
      return;
    }
    this.saving = true;
    try {
      // was während des Speicherns geändert wird, ist noch nicht gespeichert
      const sent = JSON.stringify(this.draft);
      await this.hass.callWS({ type: "ambiframe/config/save", config: this.draft, language: lang() });
      this.saved = sent;
      this.external = "";
      this.overwrite = false;
      this.dirty = JSON.stringify(this.draft) !== sent;
      this.showNote({ kind: "ok", text: t("Gespeichert – alle Displays zeigen es sofort.") });
    } catch (e) {
      const err = e as { message?: unknown; code?: unknown };
      alert(t("Speichern fehlgeschlagen: {msg}", { msg: typeof err?.message === "string" ? err.message : String(err?.code ?? e) }));
    } finally {
      this.saving = false;
    }
  }

  /** Seite gestalten: Seiteneditor im Studio, „Zurück“ führt dorthin, wo man herkam */
  private openPage(page: string): void {
    if (this.view !== "page") this.backView = this.view === "status" || this.view === "gallery" || this.view === "versions" ? "overview" : this.view;
    this.editPage = page;
    this.view = "page";
  }

  /* ───────── Vorschau ───────── */

  /** hass für die Vorschau: Nacht lässt sich simulieren, ohne HA zu ändern */
  private previewHass(): Hass | undefined {
    const h = this.hass;
    if (!h || this.previewMode !== "night") return h;
    const states: Record<string, HassEntity> = { ...h.states };
    const night = this.previewDisplay?.night?.entity;
    if (this.previewMode === "night" && night)
      states[night] = { ...(states[night] ?? { entity_id: night, attributes: {}, last_changed: "", last_updated: "" }), state: "on" } as HassEntity;
    return { ...h, states };
  }

  private previewConfig(): AmbiframeConfig | undefined {
    const c = this.draft;
    const d = this.previewDisplay;
    if (!c || !d || (!this.hoverTheme && !this.all)) return c;
    const next = structuredClone(c);
    const pd = next.displays.find((x) => x.id === d.id)!;
    // „Alle Displays“: zeigen, wie ein Display ohne eigene Abweichungen aussieht
    if (this.all) {
      delete pd.theme;
      delete pd.mode;
      delete pd.design;
    }
    // Stil nur ansehen (Maus über einer Stil-Karte), noch nicht übernehmen
    if (this.hoverTheme) {
      if (this.all) next.design.theme = this.hoverTheme as AmbiframeConfig["design"]["theme"];
      else pd.theme = this.hoverTheme as DisplayConfig["theme"];
    }
    return next;
  }

  /** Wie gut eine Seite einen Stil zeigt: Fotoseiten gar nicht, Wetter am besten */
  private styleWeight(id: string): number {
    const p = this.draft?.pages.find((x) => x.id === id);
    if (!p || p.background?.type === "photo") return 0;
    return p.widgets.some((w) => w.type === "weather" || w.type === "forecast") ? 100 : p.widgets.length;
  }

  /** Seiten der Vorschau: die Bibliothek, sonst die Wiedergabe. Zeigt ein Display nur Fotos, leiht sich „Aussehen“ Seiten mit Inhalt */
  private previewPages(): { page: string }[] {
    const all = (this.draft?.pages ?? []).map((p) => ({ page: p.id }));
    if (this.all && this.step === "inhalte") return all;
    const list = this.previewDisplay?.playlist ?? [];
    if (this.step !== "aussehen" || list.some((e) => this.styleWeight(e.page))) return list;
    const rich = all.filter((e) => this.styleWeight(e.page));
    return rich.length ? rich : list;
  }

  private currentPage(): string | undefined {
    const d = this.previewDisplay;
    if (!d) return undefined;
    // Nacht: eigene Nachtseite, sonst die eingebaute (Uhr) – wie das Display nachts ohne eigene Seite
    if (this.previewMode === "night") return d.night?.page ?? "__nacht";
    const list = this.previewPages();
    return list.length ? list[((this.pageIdx % list.length) + list.length) % list.length].page : undefined;
  }

  private setPreviewDevice(displayId: string, id: string): void {
    this.previewDevices = { ...this.previewDevices, [displayId]: id };
    try {
      localStorage.setItem(DEVICE_KEY, JSON.stringify(this.previewDevices));
    } catch {
      /* privates Fenster */
    }
    this.requestUpdate();
  }

  /** Ein Gerät in echter CSS-Größe, auf die Breite der Vorschau verkleinert (so stimmen Schrift und Umbruch) */
  private renderScreens(d: DisplayConfig, mode: "light" | "dark" | undefined) {
    const sel = this.previewDevices[d.id] ?? "";
    const portrait = d.orientation === "portrait" && !this.all;
    const one = (dev?: (typeof DEVICES)[number]) => {
      const disp = html`<af-display preview .hass=${this.previewHass()} .config=${this.previewConfig()} display-id=${d.id} .fixedPage=${this.currentPage() ?? null} .modeOverride=${mode}></af-display>`;
      if (!dev) return html`<div class="screen ${portrait ? "portrait" : ""}">${disp}</div>`;
      const { w, h } = deviceSize(dev, portrait);
      return html`<div class="screen dev-screen" style="aspect-ratio:${w} / ${h};${h > w ? "max-height:70vh;align-self:center;" : ""}" title="${dev.name} · ${w}×${h}${dev.approx ? " ≈" : ""}">
        <div class="dev" style="width:${w}px;height:${h}px" data-w=${w}>${disp}</div>
      </div>`;
    };
    // am Handy und schmalen Tablet nur ein Gerät: sechs würden die Einstellungen verdecken
    if (sel === "__side" && !matchMedia("(max-width: 1000px)").matches)
      return html`<div class="side">
        ${SIDE_BY_SIDE.map((id) => DEVICES.find((x) => x.id === id)!).map((x) => html`<figure>${one(x)}<figcaption>${x.name}</figcaption></figure>`)}
      </div>`;
    return one(DEVICES.find((x) => x.id === sel));
  }

  /** Gerätevorschau auf die verfügbare Breite skalieren */
  private fitDevices = (): void => {
    for (const el of this.renderRoot.querySelectorAll<HTMLElement>(".dev")) {
      const box = el.parentElement!;
      el.style.transform = `scale(${box.clientWidth / Number(el.dataset.w)})`;
    }
  };

  private renderPreview() {
    const d = this.previewDisplay;
    if (!d) return nothing;
    const page = this.draft?.pages.find((p) => p.id === this.currentPage());
    const mode = this.previewMode === "light" || this.previewMode === "dark" ? this.previewMode : undefined;
    const dev = this.previewDevices[d.id] ?? "";
    return html`<aside class="preview">
      ${this.renderScreens(d, mode)}
      <label class="inline"
        >${t("Gerät")}
        <select @change=${(e: Event) => this.setPreviewDevice(d.id, (e.target as HTMLSelectElement).value)}>
          <option value="" ?selected=${!dev}>${t("Frei (Breite der Vorschau)")}</option>
          <option value="__side" ?selected=${dev === "__side"}>${t("Mehrere Geräte nebeneinander")}</option>
          ${DEVICES.map((x) => html`<option value=${x.id} ?selected=${dev === x.id}>${x.name} · ${x.w}×${x.h}${x.approx ? " ≈" : ""}</option>`)}
        </select>
      </label>
      <div class="controls">
        <div class="pager">
          <button class="icon" title=${t("Vorherige Seite")} aria-label=${t("Vorherige Seite")} @click=${() => this.pageIdx--}>${iconSvg("back")}</button>
          <span>${page?.name ?? t("keine Seite")}</span>
          <button class="icon" title=${t("Nächste Seite")} aria-label=${t("Nächste Seite")} @click=${() => this.pageIdx++}>${iconSvg("forward")}</button>
          <button class="icon" title=${t("Bewegung abspielen")} aria-label=${t("Bewegung abspielen")} @click=${() => this.renderRoot.querySelector<AfDisplay>(".preview af-display")?.replay()}>${iconSvg("play")}</button>
        </div>
        <div class="seg">
          ${(
            [
              ["", "Automatisch"],
              ["light", "Hell"],
              ["dark", "Dunkel"],
              ["night", "Nacht"],
            ] as const
          ).map(([id, name]) => html`<button class=${this.previewMode === id ? "on" : ""} aria-pressed=${this.previewMode === id ? "true" : "false"} @click=${() => (this.previewMode = id)}>${t(name)}</button>`)}
        </div>
      </div>
      <p class="hint">
        ${this.all ? t("Vorschau: so sieht ein Display ohne eigene Abweichungen aus.") : t("Vorschau mit deinen echten Daten – geändert wird erst beim Speichern.")}
      </p>
    </aside>`;
  }

  /* ───────── Übersicht ───────── */

  private renderOverview() {
    const c = this.draft!;
    return html`<div class="overview">
      <header class="top">
        <div>
          <h1>${t("Deine Displays")}</h1>
          <p class="muted">${t("{on} von {n} verbunden", { on: c.displays.filter((d) => this.status[d.id]?.online).length, n: c.displays.length })}</p>
        </div>
        <button class="primary" @click=${this.addDisplay}>+ ${t("Display hinzufügen")}</button>
      </header>
      <article class="allcard" @click=${(e: Event) => e.target instanceof HTMLButtonElement || this.openDisplay(ALL)}>
        <span class="ic big">${iconSvg("sparkle")}</span>
        <div>
          <h2><button class="cardlink" @click=${() => this.openDisplay(ALL)}>${t("Alle Displays")}</button></h2>
          <span class="muted">${t("Gemeinsames Aussehen, Momente, Seiten-Bibliothek, Fotos & KI – gilt überall, wo ein Display nichts Eigenes festlegt.")}</span>
        </div>
        <div class="chips">
          <span class="chip">${iconSvg("page")} ${t("{n} Seiten", { n: c.pages.length })}</span>
          <span class="chip">${iconSvg("bell")} ${t("{n} Momente", { n: c.events.length })}</span>
        </div>
      </article>
      <div class="cards ${c.displays.length === 1 ? "one" : ""}">
        ${c.displays.map((d) => {
          const st = this.status[d.id];
          const profile = PROFILES.find((p) => p.id === d.profile);
          const own = [d.theme && t("eigener Stil"), d.mode && t("eigenes Hell/Dunkel"), d.design && Object.keys(d.design).length && t("eigenes Design")].filter(Boolean);
          return html`<article class="dcard" @click=${(e: Event) => (e.target as HTMLElement).closest("button") || this.openDisplay(d.id)}>
            <div class="mini"><af-display preview still .hass=${this.hass} .config=${c} display-id=${d.id} .speed=${0.15}></af-display></div>
            <div class="meta">
              <div>
                <h2><button class="cardlink" @click=${() => this.openDisplay(d.id)}>${d.name}</button></h2>
                <span class="muted">${profile ? t(profile.name) : t("eigenes Profil")} · ${t("{n} Seiten", { n: d.playlist.length })}${own.length ? ` · ${own.join(", ")}` : ""}</span>
              </div>
              <span class="pill ${st?.online ? "ok" : ""}">${st?.online ? t("verbunden") : t("nicht verbunden")}</span>
            </div>
            ${this.renderDevices(st)}
            <div class="quick">
              ${DISPLAY_STEPS.map(
                ([s, name]) => html`<button class="small ghost" aria-label=${`${d.name}: ${t(name)}`} @click=${() => (this.openDisplay(d.id), this.goStep(s))}>${anyIcon(STEP_ICON[s])}${t(name)}</button>`,
              )}
            </div>
          </article>`;
        })}
      </div>
    </div>`;
  }

  /** Welche Geräte dieses Display gerade zeigen (Name, Seite, zuletzt gesehen) */
  private renderDevices(st?: DisplayStatus) {
    if (!st?.clients?.length) return nothing;
    const pageName = (id?: string | null) => this.draft?.pages.find((p) => p.id === id)?.name ?? id ?? "–";
    const ago = (iso?: string | null) => {
      if (!iso) return t("nie");
      const sec = Math.round((Date.now() - new Date(iso).getTime()) / 1000);
      return sec < 60 ? t("gerade eben") : sec < 3600 ? t("vor {n} min", { n: Math.round(sec / 60) }) : t("vor {n} h", { n: Math.round(sec / 3600) });
    };
    return html`<ul class="devices">
      ${st.clients.map(
        (c) => html`<li>
          <span class="dot ${c.hidden ? "sleep" : "on"}"></span>
          <b>${c.name}</b>
          <span class="muted"
            >${c.safe ? `${t("Notfallmodus")} (${t(c.safe)})` : c.hidden ? t("Bildschirm aus") : pageName(c.page)} · ${ago(c.last_seen)}${c.version && c.version !== __WB_VERSION__ ? ` · ${t("ältere Version")}` : ""}</span
          >
        </li>`,
      )}
      ${st.paused
        ? html`<li class="muted">${t("Pausiert")}${st.until ? ` ${t("bis {when}", { when: new Date(st.until).toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit" }) })}` : ""}</li>`
        : nothing}
    </ul>`;
  }

  /** Schritt wechseln; im „Aussehen“ zeigt die Vorschau eine Seite mit Inhalt – auf einem Foto unterscheiden sich Stile kaum */
  private goStep(step: Step): void {
    this.step = step;
    this.pageIdx = 0;
    if (step === "aussehen") {
      const list = this.previewPages();
      this.pageIdx = list.reduce((best, e, i) => (this.styleWeight(e.page) > this.styleWeight(list[best].page) ? i : best), 0);
    }
    this.renderRoot.querySelector(".content")?.scrollTo?.({ top: 0 });
  }

  private openDisplay(id: string, wizard = false): void {
    this.displayId = id;
    this.view = "display";
    this.wizard = wizard;
    this.goStep(id === ALL ? "aussehen" : wizard ? "ort" : "inhalte");
    this.hoverTheme = "";
    this.openEvent = "";
  }

  /** Neues Display: sofort mit sinnvollen Vorgaben (Profil Küche), dann geführt durch die vier Schritte */
  private beforeAdd = "";

  private addDisplay = (): void => {
    const c = this.draft!;
    this.beforeAdd = JSON.stringify(c);
    const name = t("Neues Display");
    const id = uniqueId(slug(name), c.displays.map((d) => d.id));
    this.mutate((cc) => cc.displays.push(displayFromProfile(PROFILES[0], cc, id, name)));
    this.openDisplay(id, true);
  };

  /** Hinzufügen abbrechen: alles wie vorher */
  private cancelAdd(): void {
    const before = JSON.parse(this.beforeAdd) as AmbiframeConfig;
    this.mutate((c) => {
      for (const k of Object.keys(c)) delete (c as unknown as Record<string, unknown>)[k];
      Object.assign(c, before);
    });
    this.wizard = false;
    this.view = "overview";
  }

  /** Kennt Home Assistant das Display schon? Erst dann zeigt ein Gerät etwas an */
  private isSaved(id: string): boolean {
    try {
      return (JSON.parse(this.saved) as AmbiframeConfig).displays.some((x) => x.id === id);
    } catch {
      return false;
    }
  }

  /* ───────── Ort & Gerät ───────── */

  private renderOrt(d: DisplayConfig) {
    const tv = d.profile === "tv" || !!d.stream?.enabled;
    return html`
      <label class="field">${t("Name")}<input .value=${d.name} @input=${(e: Event) => this.mutateDisplay((x) => (x.name = (e.target as HTMLInputElement).value))} /></label>
      ${this.renderRoomPick()}
      <h2>${t("Wo hängt es?")}</h2>
      <p class="muted">${t("Der Ort setzt passende Vorgaben – alles lässt sich danach ändern.")}</p>
      <div class="grid3">
        ${PROFILES.map(
          (p) => html`<button class="choice ${d.profile === p.id ? "on" : ""}" @click=${() => this.applyProfile(p.id)}>
            <span class="ic">${iconSvg(p.icon)}</span><b>${t(p.name)}</b><small>${t(p.hint)}</small>
          </button>`,
        )}
      </div>
      <h2>${t("Auf welchem Gerät?")}</h2>
      <div class="grid3">
        <button class="choice ${!tv ? "on" : ""}" @click=${() => this.mutateDisplay((x) => x.stream && (x.stream.enabled = false))}>
          <span class="ic">${iconSvg("tablet")}</span><b>${t("Tablet, iPad oder Bilderrahmen")}</b>
          <small>${t("Fully Kiosk, ein Browser im Vollbild oder die Karte in der Home-Assistant-App")}</small>
        </button>
        <button
          class="choice ${tv ? "on" : ""}"
          @click=${() => this.mutateDisplay((x) => {
            x.stream = { ...(x.stream ?? {}), enabled: true } as DisplayConfig["stream"];
            x.profile = "tv";
          })}
        >
          <span class="ic">${iconSvg("tv")}</span><b>${t("Fernseher")}</b><small>${t("Als Videostream an Apple TV, Chromecast oder LG webOS")}</small>
        </button>
      </div>
      ${!this.isSaved(d.id)
        ? html`<p class="muted">${t("Nach dem Speichern erscheint hier der QR-Code, mit dem du das Gerät verbindest.")}</p>`
        : html`<div class="howto">
        <b>${t("Gerät verbinden")}</b>
        <div class="pair">
          <div class="qr">${unsafeSVG(this.qrSvg(`${location.origin}/ambiframe-display?display=${encodeURIComponent(d.id)}`))}</div>
          <div class="pairtext">
            <span>${t("Mit der Kamera des Tablets scannen – oder die Adresse eintippen:")}</span>
            <code>${location.origin}/ambiframe-display?display=${d.id}</code>
            <span class="muted">${t("Zeigt ein Gerät schon die Display-Auswahl mit einem Code? Hier eingeben:")}</span>
            <form @submit=${(e: Event) => this.assignPair(e, d.id)}>
              <input name="code" inputmode="numeric" maxlength="4" pattern="\\d{4}" placeholder="1234" aria-label=${t("Kopplungscode")} />
              <button class="ghost" type="submit">${t("Verbinden")}</button>
              ${this.pairMsg ? html`<span class="muted">${this.pairMsg}</span>` : nothing}
            </form>
          </div>
        </div>
        ${this.renderIpad(d)}
      </div>`}
    `;
  }

  /** Nach Rückfrage löschen; bis zum Speichern lässt es sich mit „Rückgängig“ zurückholen */
  private deleteDisplay(d: DisplayConfig): void {
    const question = t("„{name}“ löschen? Geräte, die es zeigen, fragen danach, welches Display sie zeigen sollen. Bis zum Speichern lässt sich das rückgängig machen.", { name: d.name });
    if (!confirm(question)) return;
    this.mutate((c) => removeDisplay(c, d.id));
    this.view = "overview";
  }

  /** Geteilte Seite, Stil oder Moment übernehmen (Galerie, Datei, Text) */
  private async importShared(text: string, name?: string): Promise<void> {
    const fail = (err: unknown) => this.showNote({ kind: "error", text: t("Import fehlgeschlagen: {error}", { error: String((err as Error)?.message ?? err) }) });
    let raw: Record<string, unknown> | null;
    try {
      raw = load(text) as Record<string, unknown> | null;
    } catch (err) {
      return fail(err);
    }
    if (!raw || typeof raw !== "object") return fail(t("nichts erkannt"));
    if (raw.ambiframe_style && typeof raw.ambiframe_style === "object") {
      this.mutate((cc) => {
        const house = Object.fromEntries(Object.entries(cc.design).filter(([k]) => HOUSE_KEYS.includes(k)));
        cc.design = { ...(structuredClone(lookOnly(raw!.ambiframe_style as Record<string, unknown>)) as unknown as AmbiframeConfig["design"]), ...house };
      });
      return this.showNote({ kind: "ok", text: t("Stil übernommen – mit „Speichern“ dauerhaft machen.") });
    }
    if (raw.ambiframe_moment && typeof raw.ambiframe_moment === "object") {
      const ev = structuredClone(raw.ambiframe_moment) as EventConfig;
      ev.id = uniqueId(slug(name ?? ev.name ?? ev.title ?? "moment"), this.draft!.events.map((e) => e.id));
      if (name) ev.name = name;
      this.mutate((cc) => void cc.events.push(ev));
      const missing = missingEntities(ev, this.hass);
      this.view = "overview";
      return this.showNote({
        kind: "ok",
        text: missing.length
          ? t("Moment „{name}“ angelegt – bitte unter Momente → Anpassen diese Entitäten tauschen: {list}", { name: ev.name || ev.title, list: missing.join(", ") })
          : t("Moment „{name}“ angelegt.", { name: ev.name || ev.title }),
      });
    }
    const page = (raw.ambiframe_page ?? raw) as Partial<PageConfig>;
    if (!Array.isArray(page.widgets)) return fail(t("keine Seite, kein Stil und kein Moment erkannt"));
    this.backView = "overview";
    this.view = "page";
    await this.updateComplete;
    this.renderRoot.querySelector<AfPageEditor>("af-page-editor")?.importPage(page, name);
  }

  private pairMsg = "";

  /** iPad/iPhone: eigenes Dashboard mit der Karte – angelegt nur auf Klick, nie überschrieben */
  private ipad?: { id: string; state: "busy" | "missing" | "exists" | "created" | "error"; msg?: string };

  /** HA verlangt einen Bindestrich in der Adresse; Display-IDs haben nur a–z, 0–9 und _ */
  private ipadUrl = (id: string): string => `ambiframe-${id.replace(/_/g, "-")}`;

  private async ipadExists(url: string): Promise<boolean> {
    const list = await this.hass!.callWS<{ url_path: string }[]>({ type: "lovelace/dashboards/list" });
    return list.some((x) => x.url_path === url);
  }

  private async checkIpad(id: string): Promise<void> {
    this.ipad = { id, state: "busy" };
    try {
      const exists = await this.ipadExists(this.ipadUrl(id));
      if (this.ipad?.id === id) this.ipad = { id, state: exists ? "exists" : "missing" };
    } catch {
      if (this.ipad?.id === id) this.ipad = { id, state: "missing" };
    }
    this.requestUpdate();
  }

  private async createIpad(d: DisplayConfig): Promise<void> {
    const url = this.ipadUrl(d.id);
    this.ipad = { id: d.id, state: "busy" };
    this.requestUpdate();
    try {
      // Kurz vorher noch einmal nachsehen – nie ein vorhandenes Dashboard anfassen
      if (await this.ipadExists(url)) {
        this.ipad = { id: d.id, state: "exists" };
      } else if (this.hass!.panels?.[url]) {
        // Eine andere Seite (kein Dashboard) hat die Adresse schon
        this.ipad = { id: d.id, state: "error", msg: t("Die Adresse /{url} ist schon belegt.", { url }) };
      } else {
        const created = await this.hass!.callWS<{ id: string }>({ type: "lovelace/dashboards/create", url_path: url, title: `Ambiframe ${d.name}`, icon: "mdi:image-frame", show_in_sidebar: true, require_admin: false, mode: "storage" });
        try {
          await this.hass!.callWS({
            type: "lovelace/config/save",
            url_path: url,
            config: { views: [{ type: "panel", path: "ambiframe", title: d.name, cards: [{ type: "custom:ambiframe-card", display: d.id }] }] },
          });
        } catch (err) {
          // Kein leeres Dashboard zurücklassen – sonst gälte es danach als „schon da“
          await this.hass!.callWS({ type: "lovelace/dashboards/delete", dashboard_id: created.id }).catch(() => undefined);
          throw err;
        }
        this.ipad = { id: d.id, state: "created" };
      }
    } catch (err) {
      this.ipad = { id: d.id, state: "error", msg: String((err as Error)?.message ?? err) };
    }
    this.requestUpdate();
  }

  private renderIpad(d: DisplayConfig) {
    if (this.ipad?.id !== d.id) void this.checkIpad(d.id);
    const st = this.ipad?.id === d.id ? this.ipad : undefined;
    const saved = this.isSaved(d.id);
    const url = this.ipadUrl(d.id);
    const name = `Ambiframe ${d.name}`;
    return html`<div class="ipad">
      <b>${t("iPad oder iPhone (Home-Assistant-App)")}</b>
      <p class="muted">${t("Ohne Fully: Ambiframe läuft als Karte auf einem eigenen Dashboard. Das legt Ambiframe hier für dich an.")}</p>
      ${st?.state === "exists" || st?.state === "created"
        ? html`<p>✓ ${st.state === "created" ? t("Dashboard „{name}“ angelegt.", { name }) : t("Dashboard „{name}“ ist schon da.", { name })} <a href=${`/${url}`} target="_top">${t("Öffnen")}</a></p>`
        : html`<p>
            <button class="ghost" ?disabled=${!saved || st?.state === "busy"} @click=${() => this.createIpad(d)}>${t("Dashboard für dieses Display anlegen")}</button>
            ${!saved ? html`<span class="muted">${t("Erst speichern – dann kennt Home Assistant das Display.")}</span>` : nothing}
            ${st?.state === "error" ? html`<span class="muted">${t("Das hat nicht geklappt: {error}", { error: st.msg ?? "" })}</span>` : nothing}
          </p>`}
      <ol class="muted">
        <li>${t("Auf dem iPad die Home-Assistant-App öffnen, mit dem Benutzer des Geräts anmelden.")}</li>
        <li>${t("Unten links auf den Namen tippen (Profil) → „Dashboard“ → „{name}“ wählen. Das gilt nur für dieses Gerät.", { name })}</li>
      </ol>
      <label class="check">
        <input
          type="checkbox"
          .checked=${d.card_reload === true}
          @change=${(e: Event) => {
            const on = (e.target as HTMLInputElement).checked;
            this.mutateDisplay((x) => {
              if (on) x.card_reload = true;
              else delete x.card_reload;
            });
          }}
        />
        <span><b>${t("iPad/HA-App: selbst neu laden")}</b><br /><span class="muted">${t("Einschalten, wenn das Gerät nur Ambiframe zeigt: dann holt es Updates und heilt sich selbst. Sonst zeigt die Karte einen Hinweis mit „Neu laden“, weil ein Neuladen die ganze App neu startet.")}</span></span>
      </label>
    </div>`;
  }

  private qrSvg(text: string): string {
    const qr = qrcode(0, "M");
    qr.addData(text);
    qr.make();
    return qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
  }

  private async assignPair(e: Event, displayId: string): Promise<void> {
    e.preventDefault();
    const input = (e.target as HTMLFormElement).elements.namedItem("code") as HTMLInputElement;
    if (!/^\d{4}$/.test(input.value)) return;
    try {
      await this.hass!.callWS({ type: "ambiframe/pair/assign", code: input.value, display_id: displayId });
      this.pairMsg = t("Gesendet – das Gerät wechselt gleich zu diesem Display.");
      input.value = "";
    } catch {
      this.pairMsg = t("Das hat nicht geklappt – erst speichern, wenn das Display neu ist.");
    }
    this.requestUpdate();
  }

  /** Raum aus HA wählen: Name, Profil, Anwesenheit und Lichtsensor kommen mit – nur im geführten Ablauf eines neuen Displays */
  private renderRoomPick() {
    const rooms = this.wizard ? roomsOf(this.hass) : [];
    if (!rooms.length) return nothing;
    return html`<label class="field"
      >${t("Raum in Home Assistant")}
      <select
        @change=${(e: Event) => {
          const room = (e.target as HTMLSelectElement).value;
          if (!room) return;
          const s = roomSetup(this.hass, room);
          if (s.profile) this.applyProfile(s.profile);
          this.mutateDisplay((d) => {
            d.name = s.name;
            // auch leeren: sonst bliebe der Melder des vorher gewählten Raums stehen
            d.presence = s.presence ? { entities: [s.presence] } : undefined;
            d.brightness = s.lux ? { entity: s.lux } : undefined;
          });
        }}
      >
        <option value="">${t("auswählen …")}</option>
        ${rooms.map((r) => html`<option value=${r}>${r}</option>`)}
      </select>
      <small class="muted">${t("Füllt Name, Vorgaben, Anwesenheit und Raumlicht aus.")}</small></label
    >`;
  }

  private applyProfile(id: string): void {
    const p = PROFILES.find((x) => x.id === id);
    if (!p) return;
    this.mutateDisplay((d) => {
      Object.assign(d, structuredClone(p.display));
      d.profile = p.id;
    });
  }

  /* ───────── Inhalte (Display) und Seiten-Bibliothek (alle) ───────── */

  /** „Wie oft?“: jede Runde, jede N-te Runde oder nur zu festen Uhrzeiten */
  private setOften(i: number, v: string): void {
    if (v === "rules") {
      this.rulesOpen = i;
      this.requestUpdate();
      return;
    }
    this.mutateDisplay((x) => {
      const e = x.playlist[i];
      delete e.every;
      if (v === "at") e.at = e.at?.length ? e.at : ["*:00"];
      else {
        delete e.at;
        if (Number(v) > 1) e.every = Number(v);
      }
    });
  }

  /** Uhrzeiten aus dem Textfeld: „7:30, *:00“ → ["07:30", "*:00"]; ungültige fallen weg, leer = wieder jede Runde */
  private setTimes(i: number, raw: string): void {
    const times = parseTimes(raw);
    this.mutateDisplay((x) => {
      if (times.length) x.playlist[i].at = times;
      else delete x.playlist[i].at;
    });
  }

  private renderInhalte(d: DisplayConfig) {
    const c = this.draft!;
    const pageOf = (id: string) => c.pages.find((p) => p.id === id);
    const unused = c.pages.filter((p) => !d.playlist.some((e) => e.page === p.id) && p.id !== d.night?.page);
    const profile = PROFILES.find((p) => p.id === d.profile);
    const at = ((this.pageIdx % Math.max(1, d.playlist.length)) + d.playlist.length) % Math.max(1, d.playlist.length);
    return html`
      <p class="muted">${t("Die Seiten laufen nacheinander. Antippen zeigt eine Seite in der Vorschau und öffnet ihre Einstellungen.")}</p>
      <ol class="playlist">
        ${d.playlist.map((e, i) => {
          const p = pageOf(e.page);
          const when = whenOf(e.show_if);
          return html`<li
            class="${at === i ? "on" : ""} ${this.dragOver === i ? "over" : ""}"
            draggable="true"
            title=${t("Ziehen zum Sortieren")}
            @dragstart=${(ev: DragEvent) => ev.dataTransfer?.setData("text/plain", String(i))}
            @dragover=${(ev: DragEvent) => ev.preventDefault()}
            @drop=${(ev: DragEvent) => {
              ev.preventDefault();
              this.movePlaylist(Number(ev.dataTransfer?.getData("text/plain")), i);
            }}
            @click=${() => (this.pageIdx = i)}
          >
            <span class="num" title=${t("Ziehen zum Sortieren")} @pointerdown=${(ev: PointerEvent) => this.touchDrag(ev, i)}>${i + 1}</span>
            <div class="what thumbed">
              ${pageThumb(p)}
              <div>
                <button class="rowname" aria-expanded=${at === i ? "true" : "false"}>${p?.name ?? e.page}</button>
                <span class="types">${this.rowSummary(e, p)}</span>
                ${rulesText(e, (id) => pageOf(id)?.name ?? id)
                  ? html`<button class="rules-sum" title=${t("Regeln bearbeiten")} @click=${(ev: Event) => (ev.stopPropagation(), (this.rulesOpen = this.rulesOpen === i ? -1 : i))}>
                      ${rulesText(e, (id) => pageOf(id)?.name ?? id)}
                    </button>`
                  : nothing}
              </div>
            </div>
            <span class="btns" @click=${(ev: Event) => ev.stopPropagation()}>
              <button class="small ghost" aria-label=${`${t("Gestalten")}: ${p?.name ?? e.page}`} title=${t("Kacheln der Seite anordnen und einstellen")} @click=${() => this.openPage(e.page)}>${t("Gestalten")}</button>
              ${this.rowMenuFor(`p:${i}`, p?.name ?? e.page, [
                { icon: iconSvg("back", "up"), text: t("Nach oben"), off: i === 0, run: () => this.move(i, -1) },
                { icon: iconSvg("back", "down"), text: t("Nach unten"), off: i === d.playlist.length - 1, run: () => this.move(i, 1) },
                { icon: iconSvg("clock"), text: t("Bedingung …"), run: () => ((this.pageIdx = i), (this.condOpen = this.condOpen === i ? -1 : i)) },
                { icon: iconSvg("timer"), text: t("Regeln …"), run: () => ((this.pageIdx = i), (this.rulesOpen = this.rulesOpen === i ? -1 : i)) },
                {
                  icon: iconSvg("close"),
                  text: t("Entfernen"),
                  danger: true,
                  run: () => {
                    if (this.condOpen >= i) this.condOpen = this.condOpen === i ? -1 : this.condOpen - 1;
                    if (this.rulesOpen >= i) this.rulesOpen = this.rulesOpen === i ? -1 : this.rulesOpen - 1;
                    this.mutateDisplay((x) => x.playlist.splice(i, 1));
                  },
                },
              ])}
            </span>
            ${at === i
              ? html`<div class="opts" @click=${(ev: Event) => ev.stopPropagation()}>
            <label class="opt"><span>${t("Wann?")}</span><select @change=${(ev: Event) => this.setWhen(i, (ev.target as HTMLSelectElement).value)}>
              ${WHEN.map((w) => html`<option value=${w.id} ?selected=${when === w.id}>${t(w.name)}</option>`)}
              ${when === "custom" || this.advanced ? html`<option value="custom" ?selected=${when === "custom"}>${t("eigene Bedingung …")}</option>` : nothing}
            </select></label>
            <label class="opt"><span>${t("Wie oft?")}</span><select @change=${(ev: Event) => {
              const sel = ev.target as HTMLSelectElement;
              const v = sel.value;
              // „weitere Regeln …“ öffnet nur das Feld – die Auswahl bleibt, wie sie war
              if (v === "rules") sel.value = e.at?.length ? "at" : String(e.every ?? "");
              this.setOften(i, v);
            }}>
              ${OFTEN.map(([v, label]) => html`<option value=${v} ?selected=${(e.at?.length ? "at" : String(e.every ?? "")) === v}>${t(label)}</option>`)}
              ${e.every && !OFTEN.some(([v]) => v === String(e.every)) ? html`<option value=${String(e.every)} selected>${t("jede {n}. Runde", { n: e.every })}</option>` : nothing}
              <option value="rules">${t("weitere Regeln …")}</option>
            </select></label>
            <label class="opt dur"><span>${t("Dauer")}</span>
              <input
                type="number"
                min="5"
                aria-label=${t("Sekunden")}
                placeholder=${String(p?.duration ?? 30)}
                .value=${e.duration ? String(e.duration) : ""}
                @change=${(ev: Event) => this.mutateDisplay((x) => {
                  const v = Number((ev.target as HTMLInputElement).value);
                  if (v > 0) x.playlist[i].duration = v;
                  else delete x.playlist[i].duration;
                })}
              /><i>s</i>
            </label>
              </div>`
              : nothing}
            ${at === i && e.at?.length
              ? html`<label class="cond at" @click=${(ev: Event) => ev.stopPropagation()}>
                  ${t("Uhrzeiten")}
                  <input
                    .value=${e.at.join(", ")}
                    placeholder="*:00, 07:30"
                    @change=${(ev: Event) => this.setTimes(i, (ev.target as HTMLInputElement).value)}
                  />
                  <span class="hint">${t("„*:00“ = jede volle Stunde, „07:30“ = täglich um halb acht. Die Seite schiebt sich dann dazwischen und kommt sonst nicht.")}</span>
                </label>`
              : nothing}
            ${this.rulesOpen === i
              ? html`<div class="cond" @click=${(ev: Event) => ev.stopPropagation()}>
                  ${this.form(
                    ruleFields(d.playlist.filter((x) => x.page !== e.page && !x.follows).map((x) => [x.page, pageOf(x.page)?.name ?? x.page])),
                    { gap: e.gap, per_day: e.per_day, weekdays: e.weekdays ?? [], new_if: e.new_if ?? "", follows: e.follows ?? "" },
                    (v) =>
                      this.mutateDisplay((x) => {
                        const it = x.playlist[i] as unknown as Record<string, unknown>;
                        for (const k of RULE_KEYS) {
                          const val = v[k];
                          if (val === undefined || val === "" || val === null || (Array.isArray(val) && !val.length) || (typeof val === "number" && !(val > 0))) delete it[k];
                          else it[k] = val;
                        }
                      }),
                  )}
                </div>`
              : nothing}
            ${this.condOpen === i || (at === i && when === "custom" && this.advanced)
              ? html`<div class="cond" @click=${(ev: Event) => ev.stopPropagation()}>
                  ${this.form([{ key: "show_if", label: "Nur zeigen, wenn …", type: "conditions" }], { show_if: e.show_if ?? [] }, (v) =>
                    this.mutateDisplay((x) => {
                      if (v.show_if?.length) x.playlist[i].show_if = v.show_if;
                      else delete x.playlist[i].show_if;
                    }),
                  )}
                </div>`
              : nothing}
          </li>`;
        })}
      </ol>
      <div class="adder">
        <select aria-label=${t("Seite hinzufügen …")} @change=${(e: Event) => {
          const v = (e.target as HTMLSelectElement).value;
          (e.target as HTMLSelectElement).value = "";
          if (v.startsWith("tpl:")) this.addTemplatePage(v.slice(4), true);
          else if (v) this.mutateDisplay((x) => x.playlist.push({ page: v }));
        }}>
          <option value="">+ ${t("Seite hinzufügen …")}</option>
          <optgroup label=${t("Aus der Bibliothek")}>${unused.map((p) => html`<option value=${p.id}>${p.name}</option>`)}</optgroup>
          <optgroup label=${t("Neu aus Vorlage")}>${PAGE_TEMPLATES.map((tp) => html`<option value=${`tpl:${tp.id}`}>${t(tp.name)}</option>`)}</optgroup>
        </select>
        ${profile
          ? html`<button class="ghost" @click=${() => this.mutateDisplay((x) => (x.playlist = profilePlaylist(profile, c.pages, usesPhotos(c))))}>
              ${t("Vorschlag für „{name}“ übernehmen", { name: t(profile.name) })}
            </button>`
          : nothing}
      </div>
      ${d.playlist.some((e) => e.show_if?.length)
        ? html`<h2>${t("Was läuft wann?")}</h2>
            <div class="day">
              ${d.playlist.map(
                (e) =>
                  html`<span>${pageOf(e.page)?.name ?? e.page}</span>
                    <div class="track">
                      ${dayBands(e.show_if).map(
                        ([a, b]) => html`<i class=${e.show_if?.some((x) => x.condition !== "time") ? "if" : ""} style="left:${a / 14.4}%;width:${(b - a) / 14.4}%"></i>`,
                      )}
                      <b style="left:${(new Date().getHours() * 60 + new Date().getMinutes()) / 14.4}%"></b>
                    </div>`,
              )}
              <span></span>
              <div class="hours">${[0, 6, 12, 18, 24].map((h) => html`<small>${h}</small>`)}</div>
            </div>
            <p class="hint">${t("Der Strich zeigt jetzt. Gestrichelt: hängt zusätzlich von einer anderen Bedingung ab.")}</p>`
        : nothing}
      <h2>${t("Laufband")}</h2>
      <p class="muted">
        ${t("Zuhause: {on} von {n} Zeilen an · Nachrichten: {news}", {
          on: (c.design.home_ticker ?? []).filter((l) => l.enabled !== false && (!l.displays?.length || l.displays.includes(d.id))).length,
          n: (c.design.home_ticker ?? []).length,
          news: c.design.news_band?.enabled ? t("an") : t("aus"),
        })}
      </p>
      ${this.form(
        [...TICKER_KEYS.map((k) => displayFields(c).find((f) => f.key === k)!), ...DISPLAY_DESIGN_FIELDS.filter((f) => f.key === "design.ticker_look")].filter(Boolean),
        d,
        (v) => this.replaceDisplay(v),
      )}
      <p>
        <button class="small ghost" @click=${() => (this.openDisplay(ALL), (this.step = "laufband"))}>${t("Zeilen und Quellen bearbeiten")} ↗</button>
      </p>
      <h2>${t("Nachts")}</h2>
      ${this.form(
        displayFields(c).filter((f) => f.key.startsWith("night.")),
        d,
        (v) => this.replaceDisplay(v),
      )}
    `;
  }

  /** Eintrag in einer Zeile: wann, wie oft, wie lange */
  private rowSummary(e: PlaylistItem, p?: PageConfig): string {
    const when = whenOf(e.show_if);
    const often = e.at?.length ? e.at.join(", ") : e.every ? (OFTEN.find(([v]) => v === String(e.every))?.[1] ?? t("jede {n}. Runde", { n: e.every })) : "";
    return [t(WHEN.find((w) => w.id === when)?.name ?? "eigene Bedingung …"), often && t(often), `${e.duration || p?.duration || 30} s`].filter(Boolean).join(" · ");
  }

  /** Kacheln der Seite als knappe Zeile: höchstens drei Namen, der Rest als „+n“ */
  private widgetTags(p?: PageConfig): string {
    const names = [...new Set((p?.widgets ?? []).map((w) => t(WIDGETS[w.type]?.name ?? w.type)))];
    return names.slice(0, 3).join(" · ") + (names.length > 3 ? ` +${names.length - 3}` : "");
  }

  /** ⋯-Menü einer Zeile (gleiches Muster wie „Mehr“ in der Kopfleiste); Escape und Klick außerhalb schließen */
  private rowMenuFor(key: string, name: string, items: { icon: unknown; text: string; hint?: string; off?: boolean; danger?: boolean; run: () => void }[]) {
    const open = this.rowMenu === key;
    return html`<span class="rel">
      <button
        class="icon"
        aria-haspopup="menu"
        aria-expanded=${open ? "true" : "false"}
        title=${t("Weitere Aktionen")}
        aria-label=${`${t("Weitere Aktionen")}: ${name}`}
        @click=${() => {
          this.rowMenu = open ? "" : key;
          if (!open)
            void this.updateComplete.then(() => {
              const menu = this.renderRoot.querySelector<HTMLElement>(".rel > .menu.rowmenu");
              // ⋯ steht links (schmale Spalte, umgebrochene Zeile): nach rechts aufklappen statt abgeschnitten zu werden
              const room = menu?.closest<HTMLElement>(".row, article, .moment")?.getBoundingClientRect();
              if (menu && room && menu.getBoundingClientRect().left < room.left) Object.assign(menu.style, { left: "0", right: "auto" });
              menu?.querySelector<HTMLElement>("[role=menuitem]:not([disabled])")?.focus();
            });
        }}
      >
        ${iconSvg("dots")}
      </button>
      ${open
        ? html`<div class="menu rowmenu" role="menu" aria-label=${name} @click=${() => (this.rowMenu = "")}>
            ${items.map(
              (it) =>
                html`<button role="menuitem" class=${it.danger ? "danger" : ""} ?disabled=${it.off} @click=${it.run}>
                  ${it.icon}<span>${it.text}</span>${it.hint ? html`<small>${it.hint}</small>` : nothing}
                </button>`,
            )}
          </div>`
        : nothing}
    </span>`;
  }

  /** Bibliothek: alle Seiten, wer sie zeigt, neue aus Vorlage */
  private renderLibrary() {
    const c = this.draft!;
    const at = ((this.pageIdx % Math.max(1, c.pages.length)) + c.pages.length) % Math.max(1, c.pages.length);
    return html`
      <p class="muted">${t("Jede Seite gibt es nur einmal – die Displays wählen in „Inhalte“, welche sie zeigen.")}</p>
      <ol class="playlist lib">
        ${c.pages.map((p, i) => {
          const users = c.displays.filter((d) => d.playlist.some((e) => e.page === p.id) || d.night?.page === p.id).map((d) => d.name);
          return html`<li class=${at === i ? "on" : ""} @click=${() => (this.pageIdx = i)}>
            <span class="num">${i + 1}</span>
            <div class="what">
              <button class="rowname" aria-current=${at === i ? "true" : "false"}>${p.name}</button>
              <span class="types">${this.widgetTags(p)}</span>
            </div>
            <span class="muted users">${users.length ? users.join(", ") : t("von keinem Display gezeigt")}</span>
            <button class="small ghost" aria-label=${`${t("Gestalten")}: ${p.name}`} title=${t("Kacheln der Seite anordnen und einstellen")} @click=${(ev: Event) => (ev.stopPropagation(), this.openPage(p.id))}>${t("Gestalten")}</button>
          </li>`;
        })}
      </ol>
      <div class="adder">
        <select aria-label=${t("Neue Seite aus Vorlage …")} @change=${(e: Event) => {
          const v = (e.target as HTMLSelectElement).value;
          (e.target as HTMLSelectElement).value = "";
          if (v) this.addTemplatePage(v, false);
        }}>
          <option value="">+ ${t("Neue Seite aus Vorlage …")}</option>
          ${PAGE_TEMPLATES.map((tp) => html`<option value=${tp.id}>${t(tp.name)}</option>`)}
        </select>
      </div>
    `;
  }

  private setWhen(i: number, id: string): void {
    // „eigene Bedingung …“: Bedingungen unter dem Eintrag aufklappen
    this.condOpen = id === "custom" ? i : -1;
    const w = WHEN.find((x) => x.id === id);
    if (!w) return;
    this.mutateDisplay((x) => {
      if (w.show_if.length) x.playlist[i].show_if = structuredClone(w.show_if);
      else delete x.playlist[i].show_if;
    });
  }

  private move(i: number, by: number): void {
    this.mutateDisplay((x) => {
      const [e] = x.playlist.splice(i, 1);
      x.playlist.splice(i + by, 0, e);
    });
    this.pageIdx = i + by;
  }

  private addTemplatePage(id: string, toPlaylist: boolean): void {
    const tp = PAGE_TEMPLATES.find((x) => x.id === id);
    if (!tp) return;
    this.mutate((c) => {
      const pid = uniqueId(slug(t(tp.name)), c.pages.map((p) => p.id));
      c.pages.push({ id: pid, name: t(tp.name), ...tp.build(this.hass) } as PageConfig);
      if (toPlaylist) c.displays.find((d) => d.id === this.displayId)?.playlist.push({ page: pid });
    });
    this.pageIdx = toPlaylist ? (this.display?.playlist.length ?? 1) - 1 : this.draft!.pages.length - 1;
  }

  /* ───────── Aussehen (Display oder alle) ───────── */

  /** Herkunft eines Werts: eigener Wert dieses Displays oder wie alle Displays (Link zur Seite „Alle Displays“) */
  private origin(own: unknown, reset: () => void) {
    if (this.all) return nothing;
    return own !== undefined
      ? html`<button class="origin own" title=${t("Auf „wie alle Displays“ zurücksetzen")} @click=${reset}>${t("eigener Wert")} ↺</button>`
      : html`<button class="origin" title=${t("Zur Seite „Alle Displays“")} @click=${() => this.openDisplay(ALL)}>${t("wie alle Displays")} ↗</button>`;
  }

  private renderAussehen() {
    const c = this.draft!;
    const d = this.all ? undefined : this.display;
    const theme: string = normalizeTheme(d?.theme ?? c.design.theme).theme; // gelöschter Stil → sein Nachfolger ist markiert
    const palette = d?.design?.palette ?? c.design.palette;
    const cover = d?.design?.cover_colors ?? c.design.cover_colors;
    const photoCol = d?.design?.photo_colors ?? c.design.photo_colors;
    const mode = d?.mode ?? c.design.mode ?? "auto";
    const cardStyle = d?.design?.card_style ?? c.design.card_style;
    const gap = d?.design?.gap ?? c.design.gap;
    const radius = d?.design?.radius ?? c.design.radius;
    const glass = d?.design?.glass ?? c.design.glass;
    return html`
      <div class="row-head">
        <h2>${t("Stil")}</h2>
        ${this.origin(d?.theme, () => this.mutateDisplay((x) => delete x.theme))}
      </div>
      <p class="muted">
        <span class="by-mouse">${t("Mit der Maus über einen Stil fahren zeigt ihn in der Vorschau mit deinen Inhalten, Klicken übernimmt ihn. Rückgängig geht oben in der Leiste.")}</span>
        <span class="by-touch">${t("Antippen übernimmt einen Stil. Rückgängig geht oben über das Menü.")}</span>
      </p>
      ${this.renderLookSuggest()}
      ${this.all && c.displays.some((x) => x.theme && normalizeTheme(x.theme).theme !== normalizeTheme(c.design.theme).theme)
        ? html`<p class="hint">${t("Eigener Stil bisher: {list}. Wählst du hier einen Stil, gilt er für alle Displays.", {
            list: c.displays.filter((x) => x.theme && normalizeTheme(x.theme).theme !== normalizeTheme(c.design.theme).theme).map((x) => x.name).join(", "),
          })}</p>`
        : nothing}
      <div class="seg">
        ${(
          [
            ["", "Alle"],
            ["tiles", "Mit Kacheln"],
            ["plain", "Ohne Kacheln"],
          ] as const
        ).map(([id, name]) => html`<button class=${this.themeFilter === id ? "on" : ""} aria-pressed=${this.themeFilter === id ? "true" : "false"} @click=${() => (this.themeFilter = id)}>${t(name)}</button>`)}
      </div>
      <div @mouseleave=${() => (this.hoverTheme = "")}>
        ${(() => {
          const groups = themeGroups(this.themeFilter);
          const front = groups.filter(([g]) => g === RECOMMENDED);
          const more = groups.filter(([g]) => g !== RECOMMENDED);
          const count = more.reduce((n, [, ids]) => n + ids.length, 0);
          // Ist der gewählte Stil unter „Mehr Stile“, steht die Liste offen – sonst fände man ihn nicht
          const open = !front.length || more.some(([, ids]) => ids.includes(theme));
          return html`${front.map((g) => this.themeGroup(g, theme))}
            ${count
              ? html`<details class="more-themes" ?open=${open}>
                  <summary>${t("Mehr Stile ({n})", { n: count })}</summary>
                  ${more.map((g) => this.themeGroup(g, theme))}
                </details>`
              : nothing}`;
        })()}
      </div>

      ${this.form(
        (d ? DISPLAY_DESIGN_FIELDS : LOOK_FIELDS).filter((f) => f.key === "design.ha_theme"),
        (d ?? c) as object,
        (v) => (d ? this.replaceDisplay(v) : this.setAllDesign(v)),
        d ? this.shared() : undefined,
      )}
      <div class="row-head">
        <h2>${t("Hell oder dunkel")}</h2>
        ${this.origin(d?.mode, () => this.mutateDisplay((x) => delete x.mode))}
      </div>
      <div class="seg wide">
        ${(
          [
            ["auto", "Nach der Sonne"],
            ["light", "Immer hell"],
            ["dark", "Immer dunkel"],
          ] as const
        ).map(([id, name]) => html`<button class=${mode === id ? "on" : ""} aria-pressed=${mode === id ? "true" : "false"} @click=${() => this.setTop("mode", id)}>${t(name)}</button>`)}
      </div>

      <h2 class="sub">${t("Im Detail")}</h2>
      ${this.fold(
        "look:color",
        "Farben",
        [palette ? t(palette === "tagesverlauf" ? "Tagesverlauf" : (PALETTES[palette]?.name ?? palette)) : t("Farben des Stils"), cover ? t("passend zum Cover") : "", photoCol ? t("passend zum Foto") : ""].filter(Boolean).join(" · "),
        html`${this.originRow(d?.design?.palette ?? d?.design?.cover_colors ?? d?.design?.photo_colors, () =>
          this.mutateDisplay((x) => (delete x.design?.palette, delete x.design?.cover_colors, delete x.design?.photo_colors)),
        )}
          <div class="group palettes">
            <span class="glabel">${t("Palette")}</span>
            <div class="chips">
              <button class="chip ${!palette ? "on" : ""}" @click=${() => this.setDesign("palette", undefined)}>${t("Farben des Stils")}</button>
              ${Object.entries(PALETTES).map(
                ([id, p]) => html`<button class="chip ${palette === id ? "on" : ""}" @click=${() => this.setDesign("palette", id)}>
                  <span class="sw" style="background:${p.dark.accent}"></span>${t(p.name)}
                </button>`,
              )}
            </div>
          </div>
          <div class="group auto-colors">
            <span class="glabel">${t("Automatisch anpassen")}</span>
            <div class="chips">
              <!-- Tagesverlauf ist ein Wert von design.palette: ersetzt die Palette oben, wie bisher -->
              <button class="chip ${palette === "tagesverlauf" ? "on" : ""}" title=${t("Ersetzt die Palette – die Farben wandern mit der Uhrzeit")} @click=${() => this.setDesign("palette", "tagesverlauf")}>${t("Tagesverlauf")}</button>
              <button class="chip ${cover ? "on" : ""}" @click=${() => this.setDesign("cover_colors", !cover)}>${t("Farben passend zum Cover")}</button>
              <button
                class="chip ${photoCol ? "on" : ""}"
                title=${t("Akzent und Karten nehmen die Farben des gezeigten Fotos an – läuft Musik mit Cover-Farben, gehen die vor.")}
                @click=${() => this.setDesign("photo_colors", !photoCol)}
              >
                ${t("Farben passend zum Foto")}
              </button>
            </div>
          </div>
          ${this.lookForm("color")}`,
      )}
      ${this.fold(
        "look:tiles",
        "Kacheln",
        TILE_CHOICES.filter(([, key]) => ({ card_style: cardStyle, gap, radius } as Record<string, unknown>)[key] !== undefined)
          .map(([, key, choices]) => t(choices.find(([v]) => v === ({ card_style: cardStyle, gap, radius } as Record<string, unknown>)[key])?.[1] ?? "angepasst"))
          .concat(glass === "liquid" ? [t("Liquid Glass")] : [])
          .join(" · ") || t("wie der Stil"),
        html`${this.originRow(d?.design?.card_style ?? d?.design?.gap ?? d?.design?.radius ?? d?.design?.glass, () =>
            this.mutateDisplay((x) => (delete x.design?.card_style, delete x.design?.gap, delete x.design?.radius, delete x.design?.glass)),
          )}
          <p class="muted">${t("Wie die Karten der Kacheln aussehen – einzelne Kacheln stellst du beim Gestalten einer Seite ein.")}</p>
          ${TILE_CHOICES.map(([group, key, choices]) => {
            const current = ({ card_style: cardStyle, gap, radius } as Record<string, unknown>)[key];
            return html`<div class="group">
              <span class="glabel">${t(group)}</span>
              <div class="chips">
                ${choices.map(([value, name]) => html`<button class="chip ${current === value ? "on" : ""}" @click=${() => this.setDesign(key, value)}>${t(name)}</button>`)}
              </div>
            </div>`;
          })}
          ${this.lookForm("tiles")}`,
      )}
      ${this.fold(
        "look:type",
        "Schrift und Lesbarkeit",
        [
          (d ?? c).design?.fonts?.display ? t("eigene Schrift") : t("Schrift des Stils"),
          ((d ? d.text_size : c.design.text_size) ?? "normal") !== "normal" ? t("Text größer") : "",
          (d ? d.contrast : c.design.contrast) === "high" ? t("hoher Kontrast") : "",
        ]
          .filter(Boolean)
          .join(" · "),
        html`${this.fontPairs()}${this.lookForm("type")}`,
      )}
      ${d
        ? this.fold(
            "look:photos",
            "Fotos",
            DISPLAY_PHOTO_FIELDS.some((f) => getPath(d, f.key) !== undefined) ? t("eigene Fotos") : t("wie alle Displays"),
            this.form(DISPLAY_PHOTO_FIELDS, d, (v) => this.replaceDisplay(v), this.shared()),
          )
        : nothing}
      ${this.advanced || (d ?? c).design?.colors || (d ?? c).design?.css
        ? this.fold("look:own", "Eigene Farben und CSS", (d ?? c).design?.colors || (d ?? c).design?.css ? t("eigene Farben gesetzt") : t("keine"), this.renderOwnColors())
        : nothing}
      ${this.fold("look:presets", "Eigene Stile", t("{n} gespeichert", { n: (c.design.presets ?? []).length }), this.renderPresets())}
    `;
  }

  /** Gemeinsame Werte so geformt wie ein Display – für „Nur hier anders“ je Feld */
  private shared(): Record<string, any> {
    const g = this.draft!.design;
    return { design: g, theme: g.theme, mode: g.mode, text_size: g.text_size, contrast: g.contrast, transition: g.transition, photos: this.draft!.photos };
  }

  /** „eigener Wert ↺“ bzw. „wie alle Displays ↗“ als Zeile oben in einer Gruppe */
  private originRow(own: unknown, reset: () => void) {
    return this.all ? nothing : html`<div class="origin-row">${this.origin(own, reset)}</div>`;
  }

  /** Fertige Schriften: setzen nur die vorhandenen Felder Uhr & Titel / Text */
  private fontPairs() {
    const c = this.draft!;
    const d = this.all ? undefined : this.display;
    const cur = (d ?? c).design?.fonts ?? {};
    const pick = (p?: { display: string; text: string }) => this.setDesign("fonts", p ? { display: p.display, text: p.text } : undefined);
    return html`<div class="chips">
      <span class="glabel">${t("Schrift")}</span>
      <button class="chip ${!cur.display && !cur.text ? "on" : ""}" @click=${() => pick()}>${t("Schrift des Stils")}</button>
      ${FONT_PAIRS.map(
        (p) => html`<button class="chip ${cur.display === p.display && cur.text === p.text ? "on" : ""}" title=${t(p.hint)} @click=${() => pick(p)}>${t(p.name)}</button>`,
      )}
    </div>`;
  }

  /* ───────── Look zum Foto (Gemini) ───────── */

  private look?: { busy?: boolean; error?: string; theme?: string; accent?: string; ambient?: string; reason?: string };

  /** Hauptfarben des Fotos in der Vorschau an Gemini – Vorschlag erst zeigen, Übernehmen ist ein eigener Klick */
  private async suggestLook(): Promise<void> {
    const url = this.renderRoot.querySelector<AfDisplay>(".preview af-display")?.currentPhotoUrl;
    if (!url) return void (this.look = { error: t("In der Vorschau ist gerade kein Foto zu sehen.") });
    this.look = { busy: true };
    const pal = await loadPalette(url);
    if (!pal) return void (this.look = { error: t("Die Farben dieses Fotos lassen sich nicht lesen.") });
    try {
      this.look = await this.hass!.callWS({ type: "ambiframe/look/suggest", colors: pal.slice(0, 5).map(hexOf) });
    } catch (e) {
      this.look = { error: (e as { message?: string }).message ?? String(e) };
    }
  }

  private applyLook(): void {
    const l = this.look;
    if (!l?.theme) return;
    const c = this.draft!;
    const d = this.all ? undefined : this.display;
    this.setTop("theme", l.theme);
    this.setDesign("accent", l.accent);
    this.setDesign("ambient", { ...((this.all ? c.design.ambient : d?.design?.ambient) ?? {}), type: l.ambient });
    this.look = undefined;
  }

  private renderLookSuggest() {
    const l = this.look;
    return html`<div class="look-ai">
      <button class="small ghost" ?disabled=${l?.busy} @click=${() => this.suggestLook()}>
        ${iconSvg("sparkle")} ${l?.busy ? t("Gemini überlegt …") : t("Look zum Foto vorschlagen")}
      </button>
      ${l?.error ? html`<p class="hint">${l.error}</p>` : nothing}
      ${l?.theme
        ? html`<div class="look-card">
            <span class="sw" style="background:${l.accent}"></span>
            <div>
              <b>${t(THEME_DEFS.find((x) => x.id === l.theme)?.name ?? l.theme)}</b> · ${t(ambientName(l.ambient ?? "none"))}
              ${l.reason ? html`<small>${l.reason}</small>` : nothing}
            </div>
            <button class="small" @click=${() => this.applyLook()}>${t("Übernehmen")}</button>
            <button class="small ghost" @click=${() => (this.look = undefined)}>✕</button>
          </div>`
        : nothing}
    </div>`;
  }

  /* ───────── Bewegung: alles, was sich bewegt, an einer Stelle ───────── */

  private renderBewegung() {
    const c = this.draft!;
    const d = this.all ? undefined : this.display;
    const amb = d?.design?.ambient?.type ?? c.design.ambient?.type;
    return html`
      <p class="muted">${t("Seitenwechsel, Zahlen, Atmosphäre, Fotos und Momente – alles, was sich bewegt, an einer Stelle. Die Vorschau spielt jede Wahl gleich ab.")}</p>
      ${this.renderMotion()}
      ${this.fold(
        "look:ambient",
        "Atmosphäre",
        t(ambientName(amb ?? "none")),
        html`${this.originRow(d?.design?.ambient?.type, () => this.mutateDisplay((x) => delete x.design?.ambient))}
          <p class="muted">${t("Eine ruhige Bewegung im Hintergrund – nachts automatisch aus.")}</p>
          ${AMBIENT_GROUPS.map(
            ([group, kinds]) => html`<div class="group">
              <span class="glabel">${t(group)}</span>
              <div class="chips">
                ${kinds.map(
                  (k) => html`<button
                    class="chip ${(amb ?? "none") === k ? "on" : ""}"
                    @click=${() => this.setDesign("ambient", { ...((this.all ? c.design.ambient : d?.design?.ambient) ?? {}), type: k })}
                  >
                    ${t(ambientName(k))}
                  </button>`,
                )}
              </div>
            </div>`,
          )}
          ${this.lookForm("ambient")}`,
      )}
      ${this.all ? nothing : html`<h2 class="sub">${t("Für alle Displays")}</h2>`}
      ${this.globalFold("move:photos", "Fotos", photoMotionName(c.photos?.motion), () =>
        this.form(PHOTO_MOTION_FIELDS, c, (v) => this.mutate((cc) => (cc.photos = (v as AmbiframeConfig).photos))),
      )}
      ${this.globalFold("move:moments", "Momente erscheinen", momentMotionSummary(c), () => this.renderMomentMotion())}
      ${this.globalFold("move:pages", "Seiten und Kacheln", pagesMotionSummary(c), () => this.renderPagesMotion())}`;
  }

  /** Gibt es nur gemeinsam (Fotos, Momente, Seiten): auf einem Display dieselbe Gruppe – mit Hinweis, dass sie für alle gilt */
  private globalFold(id: string, title: string, summary: string, body: () => unknown) {
    if (this.all) return this.fold(id, title, summary, body);
    return this.fold(id, title, `${summary} · ${t("gilt für alle Displays")}`, () => html`<p class="hint">${t("Gilt für alle Displays – eine Änderung hier ändert den gemeinsamen Wert.")}</p>${body()}`);
  }

  /** Stimmung oben, darunter Seitenwechsel und Zahlen/Diagramme als eigene Gruppen */
  private renderMotion() {
    const c = this.draft!;
    const d = this.all ? undefined : this.display;
    const state: MotionState = d
      ? { chart_motion: d.design?.chart_motion, motion: d.design?.motion, transition: d.transition }
      : { chart_motion: c.design.chart_motion, motion: c.design.motion, transition: c.design.transition };
    const pick = (id: string) => {
      const set = MOTION_MOODS.find((m) => m.id === id)!.set;
      const apply = (design: Record<string, unknown>, target: Record<string, unknown>) => {
        for (const k of ["chart_motion", "motion"]) {
          if (set[k as keyof MotionState] === undefined) delete design[k];
          else design[k] = structuredClone(set[k as keyof MotionState]);
        }
        if (set.transition) target.transition = { ...set.transition };
        else delete target.transition;
      };
      if (d)
        this.mutateDisplay((x) => {
          x.design = { ...(x.design ?? {}) };
          apply(x.design as Record<string, unknown>, x as unknown as Record<string, unknown>);
        });
      else this.forAll(["chart_motion", "motion", "transition"], (cc) => apply(cc.design as Record<string, unknown>, cc.design as Record<string, unknown>));
      // gleich zeigen, wie es wirkt
      window.setTimeout(() => this.renderRoot.querySelector<AfDisplay>(".preview af-display")?.replay(), 50);
    };
    const chart = MOTION_FIELDS.filter((f) => f.key === "design.chart_motion" || f.key.startsWith("design.motion."));
    const trans = d ? displayFields(c).filter((f) => f.key.startsWith("transition.")) : MOTION_FIELDS.filter((f) => f.key.startsWith("design.transition."));
    // jede Änderung gleich in der Vorschau vorspielen
    const replay = () => window.setTimeout(() => this.renderRoot.querySelector<AfDisplay>(".preview af-display")?.replay(), 50);
    const form = (fields: Field[]) =>
      d ? this.form(fields, d, (v) => (this.replaceDisplay(v), replay()), this.shared()) : this.form(fields, c, (v) => (this.setAllDesign(v), replay()));
    const mood = motionMood(state);
    const tr = d ? d.transition : c.design.transition;
    return html`<div class="row-head">
        <h2>${t("Stimmung")}</h2>
        ${this.origin(d?.design?.chart_motion ?? d?.design?.motion ?? d?.transition, () =>
          this.mutateDisplay((x) => (delete x.design?.chart_motion, delete x.design?.motion, delete x.transition)),
        )}
      </div>
      ${this.moods(MOTION_MOODS, mood, pick)}
      ${this.fold("look:transition", "Seitenwechsel", transitionName(tr?.type, tr?.duration), form(trans))}
      ${this.fold("look:motion", "Zahlen, Balken und Karten", mood ? t(MOTION_MOODS.find((m) => m.id === mood)!.name) : motionSummary(state), form(chart))}`;
  }

  /** Momente: Standard für alle, darunter jeder Moment mit eigener Wahl */
  private renderMomentMotion() {
    const c = this.draft!;
    return html`${this.form(DESIGN_MOMENT_FIELDS, c, (v) => this.setAllDesign(v))}
      ${c.events.length
        ? html`<div class="motion-list">
            ${c.events.map(
              (ev) => html`<div class="motion-item">
                <b>${ev.name || ev.title || ev.id}</b>
                ${this.form(EVENT_MOTION_FIELDS, ev, (v) =>
                  this.mutate((cc) => {
                    const i = cc.events.findIndex((x) => x.id === ev.id);
                    if (i >= 0) cc.events[i] = v as unknown as EventConfig;
                  }, `move-ev-${ev.id}`),
                )}
              </div>`,
            )}
          </div>`
        : html`<p class="muted">${t("Noch keine Momente angelegt.")}</p>`}`;
  }

  /** Seiten der Bibliothek: eigener Seitenwechsel, Bewegung und Atmosphäre – und je Kachel eine eigene Bewegung */
  private renderPagesMotion() {
    const c = this.draft!;
    const setPage = (id: string, change: (p: PageConfig) => void) =>
      this.mutate((cc) => {
        const p = cc.pages.find((x) => x.id === id);
        if (p) change(p);
      }, `move-page-${id}`);
    return html`<p class="muted">${t("Leer heißt: wie das Display. Gilt auf jedem Display, das die Seite zeigt.")}</p>
      ${c.pages.map((p) =>
        this.fold(
          `move:page:${p.id}`,
          p.name || p.id,
          pageMotionSummary(p),
          () => html`${this.form(PAGE_MOTION_FIELDS, p, (v) => setPage(p.id, (x) => Object.assign(x, v, { widgets: x.widgets, id: x.id })))}
            ${p.widgets.length
              ? html`<div class="motion-list">
                  ${p.widgets.map(
                    (w) => html`<div class="motion-item">
                      <b>${(w.options?.name as string) || t(WIDGETS[w.type]?.name ?? w.type)}</b>
                      ${this.form(TILE_MOTION_FIELDS, w, (v) =>
                        setPage(p.id, (x) => {
                          const i = x.widgets.findIndex((y) => y.id === w.id);
                          if (i >= 0) x.widgets[i] = v as unknown as WidgetConfig;
                        }),
                      )}
                    </div>`,
                  )}
                </div>`
              : nothing}
            <button class="small ghost" @click=${() => this.openPage(p.id)}>${t("Seite gestalten")}</button>`,
        ),
      )}`;
  }

  /** Feinheiten einer Aussehen-Gruppe (Schrift, Farben, Atmosphäre) als Formular */
  private lookForm(id: string) {
    const c = this.draft!;
    const d = this.all ? undefined : this.display;
    const fields = d ? notShownAbove(DISPLAY_DESIGN_FIELDS.filter((f) => f.key !== "design.css")) : notShownAbove([...LOOK_FIELDS.filter((f) => f.key !== "design.mode"), ...MOTION_FIELDS]);
    const keys = LOOK_GROUPS.find((g) => g.id === id)?.keys ?? [];
    const fs = fields.filter((f) => keys.includes(f.key));
    return fs.length ? this.form(fs, (d ?? c) as object, (v) => (d ? this.replaceDisplay(v) : this.setAllDesign(v)), d ? this.shared() : undefined) : nothing;
  }

  /**
   * Änderung unter „Alle Displays“: gilt für alle – eigene Werte der Displays für dieselben Einstellungen fallen weg,
   * und eine Meldung sagt, welche Displays bisher abwichen (mit ↶ rückgängig).
   */
  private forAll(keys: string[], change: (c: AmbiframeConfig) => void): void {
    let touched: string[] = [];
    this.mutate((c) => {
      change(c);
      touched = clearOverrides(c, keys);
    });
    if (touched.length)
      this.showNote({
        kind: "ok",
        text:
          touched.length === 1
            ? t("Für alle Displays übernommen – {list} hatte eigene Werte (↶ macht es rückgängig).", { list: touched[0] })
            : t("Für alle Displays übernommen – {list} hatten eigene Werte (↶ macht es rückgängig).", { list: touched.join(", ") }),
      });
  }

  /** Formular unter „Alle Displays“: geänderte Werte gelten für alle Displays */
  private setAllDesign(v: Record<string, any>): void {
    const next = (v as AmbiframeConfig).design;
    const keys = changedKeys(this.draft!.design, next);
    this.forAll(keys, (cc) => (cc.design = next));
  }

  /** Stil oder Hell/Dunkel: auf „Alle Displays“ global, sonst nur dieses Display */
  private setTop(key: "theme" | "mode", value: string): void {
    if (this.all) this.forAll([key], (c) => ((c.design as Record<string, unknown>)[key] = value));
    else this.mutateDisplay((x) => ((x as unknown as Record<string, unknown>)[key] = value));
  }

  private setDesign(key: string, value: unknown): void {
    const apply = (design: Record<string, unknown>) => {
      if (value === undefined) delete design[key];
      else design[key] = value;
    };
    if (this.all) this.forAll([key], (c) => apply(c.design as Record<string, unknown>));
    else
      this.mutateDisplay((x) => {
        x.design = { ...(x.design ?? {}) };
        apply(x.design as Record<string, unknown>);
      });
  }

  /* ───────── Momente ───────── */

  /** Eigene Farben je Hell/Dunkel und eigenes CSS – für alle oder nur dieses Display */
  private renderOwnColors() {
    const c = this.draft!;
    const d = this.all ? undefined : this.display;
    const target = (d ?? c) as object;
    const set = (v: Record<string, any>) =>
      d ? this.replaceDisplay(v) : this.setAllDesign(v);
    const own = d ? d.design?.colors : c.design.colors;
    return html`<details>
        <summary>${t("Eigene Farben · Dunkel")}</summary>
        ${this.form(colorFields("dark"), target, set)}
      </details>
      <details>
        <summary>${t("Eigene Farben · Hell")}</summary>
        ${this.form(colorFields("light"), target, set)}
      </details>
      ${own
        ? html`<p><button class="small ghost" @click=${() => (d ? this.mutateDisplay((x) => delete x.design?.colors) : this.mutate((cc) => delete cc.design.colors))}>
            ${t("Eigene Farben zurücksetzen")}
          </button></p>`
        : nothing}
      <details>
        <summary>${t("Eigenes CSS")}</summary>
        ${this.form(
          d ? DISPLAY_DESIGN_FIELDS.filter((f) => f.key === "design.css") : SHAPE_FIELDS.filter((f) => f.key === "design.css"),
          target,
          set,
        )}
      </details>`;
  }

  /**
   * Eigene Stile: aktuellen Look speichern, Varianten mit anderem Akzent, anwenden (für alle oder nur dieses Display),
   * einzeln teilen, als Datei/Text exportieren und importieren – importierte kommen in die Liste.
   */
  private renderPresets() {
    const c = this.draft!;
    const d = this.all ? undefined : this.display;
    const presets = c.design.presets ?? [];
    // nur das Aussehen – Laufbänder, Sprache und gespeicherte Stile gehören zum Haus; auf einem Display sein eigener Look
    const snapshot = (): Record<string, unknown> => {
      const base = lookOnly(structuredClone(c.design) as unknown as Record<string, unknown>);
      delete base.presets;
      if (!d) return base;
      return { ...base, ...lookOnly(structuredClone(d.design ?? {}) as Record<string, unknown>), theme: d.theme ?? c.design.theme, ...(d.mode || c.design.mode ? { mode: d.mode ?? c.design.mode } : {}) };
    };
    const apply = (design: Record<string, unknown>) =>
      this.mutate((cc) => {
        if (d) {
          // Nur dieses Display: Stil, Hell/Dunkel und alles, was ein Display selbst haben darf
          const x = cc.displays.find((y) => y.id === d.id)!;
          const own = Object.fromEntries(Object.entries(lookOnly(design)).filter(([k]) => DISPLAY_DESIGN_KEYS.includes(k)));
          x.theme = design.theme as DisplayConfig["theme"];
          if (design.mode) x.mode = design.mode as DisplayConfig["mode"];
          x.design = { ...Object.fromEntries(Object.entries(x.design ?? {}).filter(([k]) => HOUSE_KEYS.includes(k))), ...structuredClone(own) };
          return;
        }
        const house = Object.fromEntries(Object.entries(cc.design).filter(([k]) => HOUSE_KEYS.includes(k) || k === "presets"));
        cc.design = { ...(structuredClone(lookOnly(design)) as unknown as AmbiframeConfig["design"]), ...house };
      });
    const save = (name: string, design: Record<string, unknown>) =>
      this.mutate((cc) => {
        const list = (cc.design.presets ??= []);
        const existing = list.find((p) => p.name === name);
        if (existing) existing.design = design;
        else list.push({ name, design });
      });
    const same = (a: Record<string, unknown>) => JSON.stringify(lookOnly(a)) === JSON.stringify(snapshot());
    const styleText = (design = snapshot(), name?: string) => dump({ ambiframe_style: design, ...(name ? { name } : {}) }, { lineWidth: 120 });
    const importStyle = (text: string) => {
      try {
        const raw = load(text) as Record<string, unknown> | null;
        const design = (raw?.ambiframe_style ?? raw?.design ?? raw) as Record<string, unknown> | null;
        if (!design || typeof design !== "object" || Array.isArray(design)) throw new Error(t("kein Stil gefunden"));
        const clean = lookOnly(design);
        delete clean.presets;
        // Mit Namen geteilt → auch in die eigene Liste, damit man ihn später wiederfindet
        if (typeof raw?.name === "string" && raw.name.trim()) save(raw.name.trim(), clean);
        apply(clean);
        this.importText = null;
        this.showNote({ kind: "ok", text: t("Stil übernommen – mit „Speichern“ dauerhaft machen.") });
      } catch (err) {
        this.showNote({ kind: "error", text: t("Import fehlgeschlagen: {error}", { error: String((err as Error)?.message ?? err) }) });
      }
    };
    const themeName = (id: unknown) => THEME_DEFS.find((x) => x.id === id)?.name ?? String(id ?? "");
    const accentOf = (p: Record<string, unknown>) => (typeof p.accent === "string" ? p.accent : undefined);
    const cur = snapshot();
    return html`${d ? html`<p class="muted">${t("Anwenden gilt nur für dieses Display; gespeicherte Stile stehen allen Displays zur Verfügung.")}</p>` : nothing}
      ${presets.length
        ? html`<div class="presets">
            ${presets.map(
              (p, i) => html`<div class="preset ${same(p.design) ? "on" : ""}">
                <i class="swatch" style=${accentOf(p.design) ? `background:${accentOf(p.design)}` : ""}></i>
                <span><b>${p.name}</b> <small class="muted">${t(themeName(p.design.theme))}${same(p.design) ? ` · ${t("aktiv")}` : ""}</small></span>
                <button class="small ghost" @click=${() => apply(p.design)}>${d ? t("Hier anwenden") : t("Anwenden")}</button>
                <button class="icon" title=${t("Teilen")} @click=${() => saveFile(`ambiframe-stil-${slug(p.name)}.yaml`, styleText(p.design, p.name))}>${iconSvg("share")}</button>
                <button class="icon" title=${t("Löschen")} @click=${() => this.mutate((cc) => cc.design.presets!.splice(i, 1))}>${iconSvg("close")}</button>
              </div>`,
            )}
          </div>`
        : html`<p class="muted">${t("Noch keine eigenen Stile – stelle Stil, Farben und Schriften ein und speichere sie hier.")}</p>`}
      <div class="preset-new">
        <input placeholder=${t("Name, z. B. Herbst")} .value=${this.presetName} @input=${(e: Event) => (this.presetName = (e.target as HTMLInputElement).value)} />
        <button
          class="small"
          ?disabled=${!this.presetName.trim()}
          @click=${() => {
            save(this.presetName.trim(), snapshot());
            this.presetName = "";
          }}
        >
          ${t("Aktuellen Stil speichern")}
        </button>
      </div>
      <div class="preset-new">
        <input
          type="color"
          aria-label=${t("Akzentfarbe der Variante")}
          .value=${this.variantAccent || String(accentOf(cur) ?? "#c8783c")}
          @input=${(e: Event) => (this.variantAccent = (e.target as HTMLInputElement).value)}
        />
        <span class="muted small">${t("Variante von „{name}“ mit dieser Akzentfarbe", { name: t(themeName(cur.theme)) })}</span>
        <button
          class="small ghost"
          ?disabled=${!this.variantAccent}
          @click=${() => {
            const accent = this.variantAccent;
            const name = this.presetName.trim() || `${t(themeName(cur.theme))} ${accent}`;
            const design = { ...cur, accent };
            save(name, design);
            apply(design);
            this.variantAccent = "";
            this.presetName = "";
          }}
        >
          ${t("Variante anlegen")}
        </button>
      </div>
      <p>
        <button
          class="small ghost"
          @click=${async () => {
            const text = styleText();
            try {
              await navigator.clipboard.writeText(text);
              this.showNote({ kind: "ok", text: t("Stil als YAML in die Zwischenablage kopiert.") });
            } catch {
              this.importText = text;
              this.showNote({ kind: "ok", text: t("Stil unten als YAML – zum Kopieren markieren.") });
            }
          }}
        >
          ${t("Exportieren")}
        </button>
        <button class="small ghost" @click=${() => saveFile("ambiframe-stil.yaml", styleText())}>${t("Als Datei speichern")}</button>
        <button class="small ghost" @click=${() => (this.importText = this.importText === null ? "" : null)}>${t("Importieren …")}</button>
        <button class="small ghost" @click=${async () => { const text = await pickFile(); if (text !== null) importStyle(text); }}>${t("Datei laden …")}</button>
      </p>
      ${this.importText !== null
        ? html`<textarea
              class="code"
              rows="8"
              placeholder="ambiframe_style: …"
              .value=${this.importText}
              @input=${(e: Event) => (this.importText = (e.target as HTMLTextAreaElement).value)}
            ></textarea>
            <p>
              <button
                class="small"
                @click=${() => importStyle(this.importText ?? "")}
              >
                ${t("Übernehmen")}
              </button>
            </p>`
        : nothing}`;
  }

  /** Die ganze Konfiguration als YAML – ansehen, ändern, übernehmen (Technik für alle, nur „Erweitert“) */
  private renderYaml() {
    if (!this.yaml && this.draft) this.yaml = toYaml(this.draft);
    return html`<textarea class="code yaml" spellcheck="false" .value=${this.yaml} @input=${(e: Event) => (this.yaml = (e.target as HTMLTextAreaElement).value)}></textarea>
      <p class="actions">
        <button
          class="small"
          @click=${() => {
            try {
              const parsed = load(this.yaml) as AmbiframeConfig;
              if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.displays)) throw new Error(t("keine Ambiframe-Konfiguration"));
              this.mutate((cc) => Object.assign(cc, parsed));
              this.showNote({ kind: "ok", text: t("Übernommen – mit „Speichern“ dauerhaft machen.") });
            } catch (err) {
              this.showNote({ kind: "error", text: t("YAML ist nicht lesbar: {error}", { error: (err as Error).message }) });
            }
          }}
        >
          ${t("In den Entwurf übernehmen")}
        </button>
        <button class="small ghost" @click=${() => (this.yaml = toYaml(this.draft))}>${t("Neu laden")}</button>
        <button
          class="small ghost"
          @click=${async () => {
            const c = await this.hass?.callWS<AmbiframeConfig>({ type: "ambiframe/config/default" });
            if (c) this.yaml = toYaml(c);
          }}
        >
          ${t("Startkonfiguration anzeigen")}
        </button>
        <button
          class="small ghost"
          title=${t("Die Fassung vor dem letzten Speichern in den Entwurf holen (danach „Speichern“)")}
          @click=${async () => {
            const c = await this.hass?.callWS<AmbiframeConfig | null>({ type: "ambiframe/config/previous" }).catch(() => null);
            if (!c) {
              this.showNote({ kind: "error", text: t("Es gibt noch keine vorherige Fassung.") });
              return;
            }
            this.yaml = toYaml(c);
            this.showNote({ kind: "ok", text: t("Vorherige Fassung geladen – mit „In den Entwurf übernehmen“ und „Speichern“ wiederherstellen.") });
          }}
        >
          ${t("Vorherige Fassung laden")}
        </button>
      </p>`;
  }

  /** KI-Zusammenfassung jetzt erstellen (zählt nur Gespeichertes) */
  private async generateSummary(): Promise<void> {
    this.summaryNote = t("Gemini schreibt …");
    try {
      const s = await this.hass!.callWS<{ headline: string }>({ type: "ambiframe/summary/generate" });
      this.summaryNote = `Fertig: „${s.headline}“`;
    } catch (err) {
      this.summaryNote = (err as { message?: string }).message ?? t("Fehlgeschlagen");
    }
  }

  /** Hell oder dunkel, wie es das Display gerade zeigt */
  private get lookMode(): "light" | "dark" {
    if (this.previewMode === "light" || this.previewMode === "dark") return this.previewMode;
    const mode = (this.all ? undefined : this.display?.mode) ?? this.draft?.design.mode ?? "auto";
    return mode === "auto" ? (this.hass?.states["sun.sun"]?.state === "below_horizon" ? "dark" : "light") : mode;
  }

  /** Eine Gruppe Stil-Kacheln (Name darüber) */
  private themeGroup([group, ids]: [string, string[]], theme: string) {
    return html`<span class="glabel">${t(group)}</span>
      <div class="themes">
        ${ids.map((id) => THEME_DEFS.find((x) => x.id === id)!).map((td) => {
          return html`<button
            class="theme ${theme === td.id ? "on" : ""}"
            aria-pressed=${theme === td.id ? "true" : "false"}
            @mouseenter=${() => (this.hoverTheme = td.id)}
            @focus=${() => (this.hoverTheme = td.id)}
            @blur=${() => (this.hoverTheme = "")}
            @click=${() => {
              this.hoverTheme = "";
              this.setTop("theme", td.id);
            }}
          >
            ${styleThumb(td.id, this.lookMode)}
            <b>${t(td.name)}</b>${td.id === BEST_READ ? html`<small class="best">${t("Am besten lesbar")}</small>` : nothing}
          </button>`;
        })}
      </div>`;
  }

  /** Alle Displays → Laufbänder: was am unteren Rand über allen Seiten läuft */
  private renderLaufband() {
    const c = this.draft!;
    const set = (v: unknown) => this.mutate((cc) => (cc.design = (v as AmbiframeConfig).design));
    const lines = c.design.home_ticker ?? [];
    return html`
      <h2>${t("Laufband für Zuhause")}</h2>
      <p class="muted">${t("Ein Band am unteren Rand über allen Seiten – es erscheint nur, solange eine Zeile zutrifft: Fenster offen, Waschmaschine fertig, Akku leer.")}</p>
      <p class="hint">${t("{on} von {n} Zeilen sind an. Jede Zeile lässt sich abschalten, ändern oder auf einzelne Displays beschränken.", { on: lines.filter((l) => l.enabled !== false).length, n: lines.length })}</p>
      ${this.form(HOME_TICKER_FIELDS, c, set)}
      <h2>${t("Nachrichten-Laufband")}</h2>
      ${this.form(NEWS_BAND_FIELDS, c, set)}
    `;
  }

  private renderMomente() {
    const c = this.draft!;
    const d = this.all ? undefined : this.display;
    const active = (ev: EventConfig) => !d || d.events === "all" || d.events.includes(ev.id);
    return html`
      <p class="muted">
        ${this.all
          ? t("Momente gelten für alle Displays. Auf der Seite eines Displays schaltest du einzelne für dieses Display ab.")
          : t("Momente gelten für alle Displays – hier legst du fest, welche dieses Display zeigt.")}
      </p>
      <div class="moments">
        ${c.events.map((ev) => {
          const open = this.openEvent === ev.id;
          const shownOn = c.displays.filter((x) => x.events === "all" || x.events.includes(ev.id)).map((x) => x.name);
          return html`<article class="moment ${active(ev) && ev.enabled !== false ? "" : "off"}">
            <div class="sentence">
              ${d
                ? html`<label class="switch" title=${t("Auf diesem Display")}
                    ><input type="checkbox" .checked=${active(ev)} @change=${(e: Event) => this.toggleEvent(ev.id, (e.target as HTMLInputElement).checked)} /><span></span
                  ></label>`
                : html`<label class="switch" title=${t("Aktiv")}
                    ><input
                      type="checkbox"
                      .checked=${ev.enabled !== false}
                      @change=${(e: Event) => this.mutate((cc) => (cc.events.find((x) => x.id === ev.id)!.enabled = (e.target as HTMLInputElement).checked))}
                    /><span></span
                  ></label>`}
              <div class="mtext">
                <span class="mic">${anyIcon(ev.icon || KIND_ICON[ev.kind])}</span>
                <div>
                  <b>${ev.name || ev.title || ev.id}</b>
                  ${KIND_TEXT[ev.kind] ? html`<span class="kind">${t(KIND_TEXT[ev.kind])}</span>` : nothing}
                  <span class="muted said" title=${this.sentence(ev)}>${this.sentence(ev, true)}</span>
                  ${needsTrigger(ev)
                    ? html`<span class="missing">${ev.kind === "media" ? t("Player fehlt – bitte unter „Anpassen“ wählen") : t("Auslöser fehlt – bitte unter „Anpassen“ wählen")}</span>`
                    : nothing}
                  ${this.momentLast[ev.id] ? html`<span class="muted small">${t("Zuletzt {when}", { when: ago(new Date(this.momentLast[ev.id])) })}</span>` : nothing}
                  ${this.all ? html`<span class="muted small">${t("Auf: {list}", { list: shownOn.join(", ") || t("keinem Display") })}</span>` : nothing}
                </div>
              </div>
              <span class="btns">
                <button class="small" @click=${() => this.testMoment(ev.id)}>${iconSvg("play")}${t("Testen")}</button>
                <button class="small ghost" @click=${() => this.toggleEventEditor(ev, open)}>${open ? t("Fertig") : t("Anpassen")}</button>
                ${this.rowMenuFor(`m:${ev.id}`, ev.name || ev.title || ev.id, [
                  // Tasten-Momente haben nichts zu zeigen; ausgeschaltete Displays stehen da, damit man sieht, dass es sie gibt
                  ...(ev.kind === "control" ? [] : d ? [d] : c.displays).map((x) => ({
                    icon: iconSvg("play"),
                    text: t("Jetzt auf „{name}“ zeigen", { name: x.name }),
                    hint: this.status[x.id]?.clients?.length ? t("Auf dem echten Display, mit Ton") : t("Gerade nicht verbunden"),
                    off: !this.status[x.id]?.clients?.length,
                    run: () => void this.showOnDisplay(ev, x),
                  })),
                  {
                    icon: iconSvg("share"),
                    text: t("Teilen"),
                    hint: t("Als Datei speichern – zum Teilen oder für die Galerie"),
                    run: () => saveFile(`ambiframe-moment-${ev.id}.yaml`, toYaml({ ambiframe_moment: ev })),
                  },
                  {
                    icon: iconSvg("bin"),
                    text: t("Löschen"),
                    danger: true,
                    run: () => {
                      this.showNote({ kind: "ok", text: t("Moment „{name}“ gelöscht – mit ↶ zurückholen.", { name: ev.name || ev.title || ev.id }) });
                      this.mutate((cc) => {
                        cc.events = cc.events.filter((x) => x.id !== ev.id);
                        // aus den Listen der Displays nehmen
                        for (const x of cc.displays) if (Array.isArray(x.events)) x.events = x.events.filter((e) => e !== ev.id);
                      });
                    },
                  },
                ])}
              </span>
            </div>
            ${open ? this.renderEventEditor(ev) : nothing}
          </article>`;
        })}
      </div>
      ${this.fold("momente:notify", "Benachrichtigungen aus Home Assistant", this.notifySummary(), this.renderNotify())}
      <h2>${t("Neuer Moment")}</h2>
      <div class="grid3">
        ${MOMENT_TEMPLATES.map(
          (m) => html`<button class="choice small" @click=${() => this.addMoment(m)}>
            <span class="ic">${iconSvg(m.icon)}</span><b>${t(m.name)}</b>
          </button>`,
        )}
      </div>
      <af-sound-library
        .hass=${this.hass}
        .sounds=${c.sounds ?? []}
        @sounds-changed=${(e: CustomEvent<{ sounds: SoundConfig[] }>) => this.mutate((cc) => void (cc.sounds = e.detail.sounds))}
      ></af-sound-library>
    `;
  }

  /** Moment öffnen: fehlt der Auslöser, steht seine Gruppe gleich offen */
  private toggleEventEditor(ev: EventConfig, open: boolean): void {
    this.openEvent = open ? "" : ev.id;
    this.momentTab = "wann";
  }

  /** Einen Moment bearbeiten: Grundlage, Stimmung (Kamera, Musik), dann zugeklappte Gruppen */
  private renderEventEditor(ev: EventConfig) {
    const c = this.draft!;
    const save = (v: Record<string, any>) => this.mutate((cc) => (cc.events[cc.events.findIndex((x) => x.id === ev.id)] = v as EventConfig));
    const all = eventFields(c);
    const base = all.filter((f) => ["name", "enabled", "kind"].includes(f.key) && (f.key !== "enabled" || !this.all)); // „Alle Displays“: „Aktiv“ ist schon der Schalter in der Zeile
    const visible = (f: Field) => !f.when || f.when(ev as unknown as Record<string, any>);
    const grouped = new Set(EVENT_GROUPS.flatMap((g) => g.keys));
    const rest = all.filter((f) => !["name", "enabled", "kind"].includes(f.key) && !grouped.has(f.key) && visible(f));
    const pick = (moods: EventMood[], keys: readonly string[]) => (id: string) => {
      const mood = moods.find((m) => m.id === id)!;
      this.mutate((cc) => {
        const i = cc.events.findIndex((x) => x.id === ev.id);
        cc.events[i] = { ...applyEventMood(cc.events[i], mood, keys), enabled: true };
        // Musik nicht doppelt: wer eine Einblendung wählt, braucht die Laufband-Zeile nicht
        if (ev.kind === "media") cc.design.home_ticker = cc.design.home_ticker?.filter((x) => x.kind !== "music");
      });
    };
    const inTicker = ev.kind === "media" && ev.enabled === false && !!c.design.home_ticker?.some((x) => x.kind === "music" && x.enabled !== false);
    const tickerMood = html`<button
      class="mood ${inTicker ? "on" : ""}"
      aria-pressed=${inTicker ? "true" : "false"}
      @click=${() =>
        this.mutate((cc) => {
          cc.events.find((x) => x.id === ev.id)!.enabled = false;
          const list = cc.design.home_ticker ?? [];
          if (!list.some((x) => x.kind === "music")) cc.design.home_ticker = [...list, { kind: "music", entities: ev.entities }];
        })}
    >
      <b>${t("Im Laufband")}</b><small>${t("Nur eine Zeile unten im Laufband für Zuhause, mit kleinem Cover")}</small>
    </button>`;
    const tab = this.momentTab;
    const groups = (id: string) => {
      if (id === "rest") return rest.length ? html`<h3>${t("Weitere")}</h3>${this.form(rest, ev, save)}` : nothing;
      const g = EVENT_GROUPS.find((x) => x.id === id)!;
      // „Zusätzlich Vollbild“ steht schon als Schalter unter den Stimmungen – nicht ein zweites Mal in der Gruppe
      const fs = all.filter((f) => g.keys.includes(f.key) && visible(f) && f.key !== "mini_full");
      return fs.length ? html`${id === "trigger" ? nothing : html`<h3>${t(g.title)}</h3>`}${this.form(fs, ev, save)}` : nothing;
    };
    const i = MOMENT_TABS.findIndex(([id]) => id === tab);
    const next = MOMENT_TABS[i + 1];
    return html`<div class="event-editor">
      <div class="mtabs" role="tablist" aria-label=${ev.name || ev.title || ev.id} @keydown=${tabKeys}>
        ${MOMENT_TABS.map(
          ([id, name], n) => html`<button role="tab" id=${`mtab-${id}`} aria-controls="mtabpanel" tabindex=${tab === id ? "0" : "-1"} aria-selected=${tab === id ? "true" : "false"} class=${tab === id ? "on" : ""} @click=${() => this.setMomentTab(id)}>
            <span class="n">${n + 1}</span>${t(name)}
          </button>`,
        )}
      </div>
      <div id="mtabpanel" role="tabpanel" aria-labelledby=${`mtab-${tab}`}>
      ${tab === "wann" ? html`${this.form(base, ev, save)}${groups("trigger")}${groups("limits")}` : nothing}
      ${tab === "was" ? html`${this.renderEventMoods(ev, pick, inTicker, tickerMood)}${groups("look")}` : nothing}
      ${tab === "wie" ? html`${groups("time")}${groups("sound")}${groups("where")}${groups("rest")}` : nothing}
      </div>
      <div class="mfoot">
        ${next
          ? html`<button class="primary small" @click=${() => this.setMomentTab(next[0])}>${t("Weiter")}: ${t(next[1])}</button>`
          : html`<button class="primary small" @click=${() => this.toggleEventEditor(ev, true)}>${t("Fertig")}</button>`}
        <button class="small" @click=${() => this.testMoment(ev.id)}>${iconSvg("play")}${t("Testen")}</button>
      </div>
    </div>`;
  }

  private setMomentTab(tab: MomentTab): void {
    this.momentTab = tab;
    this.requestUpdate();
  }

  /** „Was?“: fertige Stimmungen für Kamera und Musik */
  private renderEventMoods(ev: EventConfig, pick: (moods: EventMood[], keys: readonly string[]) => (id: string) => void, inTicker: boolean, tickerMood: unknown) {
    return html`
      ${ev.kind === "live"
        ? html`<h3>${t("Wie soll die Kamera erscheinen?")}</h3>${this.moods(CAMERA_MOODS, eventMood(ev, CAMERA_MOODS, CAMERA_KEYS), pick(CAMERA_MOODS, CAMERA_KEYS))}`
        : ev.kind === "media"
          ? html`<h3>${t("Wie soll die Musik erscheinen?")}</h3>${this.moods(MUSIC_MOODS, inTicker ? "ticker" : eventMood(ev, MUSIC_MOODS, MUSIC_KEYS), pick(MUSIC_MOODS, MUSIC_KEYS), tickerMood)}
              ${ev.style === "mini" && !inTicker
                ? html`<label class="mood-extra"
                    ><input
                      type="checkbox"
                      .checked=${!!ev.mini_full}
                      @change=${(e: Event) =>
                        this.mutate((cc) => {
                          const x = cc.events.find((y) => y.id === ev.id)!;
                          if ((e.target as HTMLInputElement).checked) x.mini_full = true;
                          else delete x.mini_full;
                        })}
                    /><span>${t("Zusätzlich Vollbild beim Liedwechsel")}<small>${t("Bei jedem neuen Lied kurz das Cover über den ganzen Bildschirm, danach wieder die gewählte Form")}</small></span></label
                  >`
                : nothing}`
          : nothing}
    `;
  }

  /** Zustand in Worten, wie HA ihn zeigt (übersetzt) – sonst der Rohwert */
  private stateText(entity: string | undefined, state: string): string {
    const obj = entity ? this.hass?.states[entity] : undefined;
    try {
      return (obj && this.hass?.formatEntityState?.(obj, state)) || state;
    } catch {
      return state;
    }
  }

    /** Ein Moment als Satz: Wenn … dann … */
  private sentence(ev: EventConfig, short = false): string {
    // ohne Namen in HA: „binary_sensor.haustuer_klingel“ → „haustuer klingel“
    const name = (id?: string) => (id ? ((this.hass?.states[id]?.attributes.friendly_name as string | undefined) ?? id.split(".").pop()!.replace(/_/g, " ")) : "…");
    const opens = ["door", "window", "garage_door", "opening"].includes(String(this.hass?.states[ev.entity ?? ""]?.attributes.device_class));
    const says = STATE_SAYS[ev.to ?? ""];
    const who = name(ev.entity);
    const when =
      ev.kind === "media"
        ? t("Wenn Musik läuft")
        : ev.to === "*"
          ? t("Wenn {name} sich meldet", { name: who })
          : (ev.to ?? "on") === "on"
            ? t(opens ? "Wenn {name} aufgeht" : /^(binary_sensor|event)\./.test(ev.entity ?? "") ? "Wenn {name} auslöst" : "Wenn {name} angeht", { name: who })
            : ev.to === "off"
              ? t(opens ? "Wenn {name} zugeht" : "Wenn {name} ausgeht", { name: who })
              : says
                ? t(says, { name: who })
              : t("Wenn {name} „{state}“ meldet", { name: who, state: this.stateText(ev.entity, ev.to!) });
    const what =
      ev.kind === "control"
        ? t(CONTROL_TEXT[ev.action ?? "next"], { page: this.draft?.pages.find((p) => p.id === ev.page)?.name ?? "…" })
        : t(KIND_TEXT[ev.kind] ?? ev.kind);
    const then = t("dann {what}", { what });
    // kurz: das Abzeichen daneben nennt das „dann …“ schon
    return short && KIND_TEXT[ev.kind] ? `${when}${ev.sound ? t(" mit Ton") : ""}` : `${when}, ${then}${ev.sound ? t(" mit Ton") : ""}`;
  }

  private toggleEvent(id: string, on: boolean): void {
    const all = this.draft!.events.map((e) => e.id);
    this.mutateDisplay((x) => {
      const list = x.events === "all" ? all : [...x.events];
      const next = on ? [...new Set([...list, id])] : list.filter((e) => e !== id);
      x.events = next.length === all.length ? "all" : next;
    });
  }

  /** Kurzfassung der Benachrichtigungs-Vorgaben für die zugeklappte Gruppe */
  private notifySummary(): string {
    const n = this.draft?.notify ?? {};
    const where = n.target === "present" ? t("nur wo jemand ist") : n.target === "wave" ? t("nacheinander") : t("überall");
    return [`${n.duration ?? 30} s`, n.layout === "headline" ? t("Schlagzeile") : t("Karte"), where].join(" · ");
  }

  /** Benachrichtigungen: wie man sie schickt, die Entitäten dieser Installation und die Vorgaben – mit Test in der Vorschau */
  private renderNotify() {
    const c = this.draft!;
    const reg = (this.hass as unknown as { entities?: Record<string, { platform?: string }> } | undefined)?.entities ?? {};
    const ids = Object.entries(reg)
      .filter(([id, e]) => e.platform === "ambiframe" && id.startsWith("notify."))
      .map(([id]) => id)
      .sort();
    return html`<p class="muted">
        ${t("Jede Automation oder die HA-App kann etwas aufs Display schicken: Aktion „Benachrichtigung senden“ mit dem Display als Ziel – oder „Nachricht auf Displays zeigen“ (ambiframe.notify) mit Bild, Symbol und Ton.")}
      </p>
      ${ids.length ? html`<p class="muted small">${t("Ziele")}: ${ids.map((id, i) => html`${i ? ", " : ""}<code>${id}</code>`)}</p>` : nothing}
      ${this.form(NOTIFY_FIELDS, c, (v) => this.mutate((cc) => (cc.notify = (v as AmbiframeConfig).notify)))}
      <p>
        <button
          class="small"
          @click=${() =>
            (this.renderRoot.querySelector(".preview af-display") as AfDisplay | null)?.showMessage({ id: `notify-test-${Date.now()}`, title: t("Essen ist fertig"), message: t("Kommt ihr runter?") })}
        >
          ${iconSvg("play")}${t("Testen")}
        </button>
      </p>`;
  }

  private testMoment(id: string): void {
    (this.renderRoot.querySelector(".preview af-display") as AfDisplay | null)?.testEvent(id);
  }

  private addMoment(m: (typeof MOMENT_TEMPLATES)[number]): void {
    const id = uniqueId(m.id, this.draft!.events.map((e) => e.id));
    const event = momentFrom(this.hass, m, id);
    this.mutate((c) => c.events.push(event));
    this.openEvent = id;
    // neuer Moment: mit „Wann?“ anfangen
    this.momentTab = "wann";
  }

  /* ───────── Technik (Display) bzw. Fotos & KI (alle) ───────── */

  private renderTechnik() {
    const c = this.draft!;
    if (this.all)
      return html`
        <details open><summary>${t("Fotos")}</summary>${this.form(DESIGN_FIELDS, c, (v) => this.mutate((cc) => (cc.photos = (v as AmbiframeConfig).photos)))}</details>
        <details>
          <summary>${t("KI-Zusammenfassung")}</summary>
          ${this.form(SUMMARY_FIELDS, c, (v) => this.mutate((cc) => (cc.summary = (v as AmbiframeConfig).summary)))}
          ${c.summary?.enabled
            ? html`<p><button class="small ghost" @click=${() => void this.generateSummary()}>${t("Jetzt erstellen")}</button> <span class="muted">${this.summaryNote}</span></p>`
            : nothing}
        </details>
        ${this.advanced ? html`<details><summary>${t("Für Fortgeschrittene: YAML")}</summary>${this.renderYaml()}</details>` : nothing}
      `;
    const d = this.display!;
    return html`
      <p class="muted">${t("Einmal einrichten und vergessen: Bedienung, Neustart, Ton und Videostream.")}</p>
      <details open><summary>${t("Display")}</summary>${this.form(displayFields(c).filter((f) => !ELSEWHERE.has(f.key) && !f.key.startsWith("night.")), d, (v) => this.replaceDisplay(v))}</details>
      <details><summary>${t("Anwesenheit und Helligkeit")}</summary>${this.form(displayPresenceFields(c), d, (v) => this.replaceDisplay(v))}</details>
      <details><summary>${t("Ohne Verbindung")}</summary>${this.form(DISPLAY_OFFLINE_FIELDS, d, (v) => this.replaceDisplay(v))}</details>
      <details><summary>${t("Töne")}</summary>${this.form(DISPLAY_SOUND_FIELDS, d, (v) => this.replaceDisplay(v))}</details>
      <details><summary>${t("Videostream")}</summary>${this.form(DISPLAY_STREAM_FIELDS, d, (v) => this.replaceDisplay(v))}</details>
    `;
  }

  private replaceDisplay(v: Record<string, unknown>): void {
    this.mutate((c) => {
      const i = c.displays.findIndex((x) => x.id === this.displayId);
      if (i >= 0) c.displays[i] = v as unknown as DisplayConfig;
    });
  }

  /** Vorhandene Formulare wiederverwenden – dieselben Felder wie im bisherigen Editor */
  private form(fields: Field[], value: object, onChange: (v: Record<string, any>) => void, inherit?: Record<string, any>) {
    const key = `form-${fields.map((f) => f.key).join(",")}`;
    return html`<af-form
      .hass=${this.hass}
      .inherit=${inherit}
      .advanced=${this.advanced}
      .highlight=${this.findKey}
      .fields=${fields}
      .value=${value}
      @value-changed=${(e: CustomEvent) => {
        if (e.target !== e.currentTarget || !e.detail?.value || typeof e.detail.value !== "object") return;
        this.formKey = key;
        onChange(e.detail.value);
        this.formKey = "";
      }}
      ></af-form>`;
  }

  /* ───────── Seite eines Displays bzw. „Alle Displays“ ───────── */

  private renderDisplay() {
    const d = this.display;
    if (!this.all && !d) return nothing;
    const all = this.all ? ALL_STEPS : this.wizard ? WIZARD_STEPS : DISPLAY_STEPS;
    // „Technik“ eines Displays liegt im Reiter „Gerät“
    const step: Step = !this.all && !this.wizard && this.step === "technik" ? "ort" : this.step;
    const idx = Math.max(0, all.findIndex(([s]) => s === step));
    const body =
      step === "ort" && d
        ? html`${this.renderOrt(d)}${this.wizard ? nothing : html`<h2>${t("Technik")}</h2>${this.renderTechnik()}
              <button class="ghost danger delete-display" @click=${() => this.deleteDisplay(d)}>${anyIcon("mdi:delete-outline")}<span>${t("Display löschen …")}</span></button>`}`
        : step === "inhalte"
          ? this.all
            ? this.renderLibrary()
            : this.renderInhalte(d!)
          : step === "aussehen"
            ? this.renderAussehen()
            : step === "bewegung"
              ? this.renderBewegung()
            : step === "momente"
              ? this.renderMomente()
              : step === "laufband"
                ? this.renderLaufband()
                : this.renderTechnik();
    return html`<div class="workspace ${this.previewHidden ? "nopreview" : ""}">
      <div class="tabs">
        <div class="tablist" role="tablist" aria-label=${this.all ? t("Alle Displays") : d!.name} @keydown=${tabKeys}>
          ${all.map(
            ([s, name, q], i) => html`<button
              role="tab"
              id=${`tab-${s}`}
              aria-controls="tabpanel"
              aria-selected=${step === s ? "true" : "false"}
              tabindex=${step === s ? "0" : "-1"}
              class="tab ${step === s ? "on" : ""} ${this.wizard && i < idx ? "done" : ""}"
              title=${t(q)}
              @click=${() => this.goStep(s)}
            >
              ${this.wizard ? html`<span class="n">${i + 1}</span>` : anyIcon(STEP_ICON[s])}<span>${t(name)}</span>
            </button>`,
          )}
        </div>
        <button class="tab prevtoggle" aria-pressed=${this.previewHidden ? "false" : "true"} title=${t("Vorschau ein- oder ausblenden")} aria-label=${t("Vorschau ein- oder ausblenden")} @click=${() => this.togglePreview()}>
          ${anyIcon(this.previewHidden ? "mdi:eye-off-outline" : "mdi:eye-outline")}
        </button>
      </div>
      ${this.previewHidden ? nothing : this.renderPreview()}
      <main class="content">
        <h1 class="sr">${this.all ? t("Alle Displays") : d!.name}</h1>
        <div id="tabpanel" role="tabpanel" aria-labelledby=${`tab-${all[idx][0]}`}>
          ${this.wizard && step === "ort" ? nothing : html`<p class="lead">${t(all[idx][2])}</p>`}
          ${body}
        </div>
        ${this.wizard
          ? html`<footer class="wiz">
              <button class="ghost" @click=${() => this.cancelAdd()}>${t("Verwerfen")}</button>
              <span class="spacer"></span>
              ${idx > 0 ? html`<button class="ghost" @click=${() => this.goStep(all[idx - 1][0])}>${t("Zurück")}</button>` : nothing}
              ${idx < all.length - 1
                ? html`<button class="primary" @click=${() => this.goStep(all[idx + 1][0])}>${t("Weiter")}</button>`
                : html`<button
                    class="primary"
                    @click=${async () => {
                      await this.save();
                      if (this.dirty) return; // nicht gespeichert (Fehler, fehlender Auslöser): hier bleiben
                      // weiter mit dem QR-Code zum Verbinden
                      this.wizard = false;
                      this.goStep("ort");
                      await this.updateComplete;
                      this.renderRoot.querySelector(".howto")?.scrollIntoView?.({ block: "center" });
                    }}
                  >
                    ${t("Fertig – speichern")}
                  </button>`}
            </footer>`
          : nothing}
      </main>
    </div>`;
  }

  /** Vorschau ausblenden – am Handy mehr Platz für die Einstellungen; gemerkt in diesem Browser */
  previewHidden = (() => {
    try {
      return localStorage.getItem("ambiframe-studio-nopreview") === "1";
    } catch {
      return false;
    }
  })();

  private togglePreview(): void {
    this.previewHidden = !this.previewHidden;
    try {
      localStorage.setItem("ambiframe-studio-nopreview", this.previewHidden ? "1" : "0");
    } catch {
      /* privater Modus */
    }
    this.requestUpdate();
  }

  /** Fotos zählen (Ordner, iCloud) – für „Bilderrahmen ohne Fotos“ */
  private async checkPhotos(): Promise<void> {
    const hass = this.hass;
    const photos = this.draft?.photos;
    if (!hass || !photos) return;
    let folder: number | null = null;
    let icloud: number | null = null;
    if (photos.folder) {
      try {
        const res = await hass.callWS<{ children?: { media_class: string; title: string }[] }>({ type: "media_source/browse_media", media_content_id: photos.folder });
        folder = (res.children ?? []).filter((c) => c.media_class === "image" || /\.(jpe?g|png|webp|avif)$/i.test(c.title)).length;
      } catch {
        folder = 0;
      }
    }
    if (photos.icloud) {
      try {
        icloud = (await hass.callWS<unknown[]>({ type: "ambiframe/photos/icloud", url: photos.icloud })).length;
      } catch {
        icloud = 0;
      }
    }
    this.photoHealth = { folder, icloud };
  }

  /** „Zeigen“ bei einem Hinweis: an die passende Stelle im Studio */
  private goTo(go?: HealthGo): void {
    if (!go) return;
    if (go.tab === "seiten" && go.pageId) return this.openPage(go.pageId);
    if (go.tab === "ereignisse") {
      this.openDisplay(ALL);
      this.step = "momente";
      this.openEvent = go.eventId ?? "";
      return;
    }
    if (go.tab === "wiedergabe") {
      this.openDisplay(go.displayId ?? this.draft?.displays[0]?.id ?? ALL);
      this.step = "inhalte";
      return;
    }
    // Fotos und KI
    this.openDisplay(ALL);
    this.step = "technik";
  }

  /** Zustandspunkt: grün, gelb oder rot – führt zur Seite „Zustand“ mit allen Hinweisen und Geräten */
  private renderHealth() {
    const issues = checkHealth(this.draft!, this.hass, this.status as never, this.photoHealth, __WB_VERSION__);
    const errors = issues.filter((i) => i.level === "error").length;
    const warns = issues.filter((i) => i.level === "warn").length;
    const label = errors || warns
      ? [errors ? (errors === 1 ? t("1 Fehler") : t("{n} Fehler", { n: errors })) : "", warns ? (warns === 1 ? t("1 Hinweis") : t("{n} Hinweise", { n: warns })) : ""].filter(Boolean).join(" · ")
      : t("Alles gut");
    return html`<button
      class="ghost health ${errors ? "bad" : warns ? "warn" : "ok"} ${this.view === "status" ? "on" : ""}"
      title=${t("Zustand aller Displays und Geräte: Akku, Speicher, Fehler, Selbstheilung")}
      aria-label=${`${t("Zustand")}: ${label}`}
      @click=${() => {
        this.view = this.view === "status" ? "overview" : "status";
        if (this.view === "status") {
          void this.loadStatus();
          void this.checkPhotos();
        }
      }}
    >
      <span class="dot"></span><span class="hl">${label}</span>
    </button>`;
  }

  /** Erster Start: Einrichtungsassistent (Ort, Inhalte, Momente, Fotos, Gerät) */
  private renderWizard() {
    const c = this.draft;
    if (!c || c.setup_complete !== false || this.wizardSkipped) return nothing;
    return html`<af-wizard
      .hass=${this.hass}
      .config=${c}
      mode="first"
      @wizard-done=${(e: CustomEvent<{ config: AmbiframeConfig; displayId: string }>) => {
        this.mutate((cc) => Object.assign(cc, e.detail.config));
        this.wizardSkipped = true;
        void this.save().then(() => this.openDisplay(e.detail.displayId));
      }}
      @wizard-close=${() => {
        // Nicht wieder fragen – „+ Display hinzufügen“ führt später ebenso durch die Schritte
        this.wizardSkipped = true;
        this.mutate((cc) => (cc.setup_complete = true));
        void this.save();
      }}
    ></af-wizard>`;
  }

  /** Seite gestalten: Seitenliste, Raster und Eigenschaften – Änderungen landen im selben Entwurf */
  private renderPageView() {
    const back = this.backView === "display" ? (this.all ? t("Alle Displays") : (this.display?.name ?? t("Zurück"))) : t("Übersicht");
    return html`<div class="pageview">
      <div class="pagehead">
        <button class="back" @click=${() => (this.view = this.backView)}>${iconSvg("back")} ${back}</button>
        <span class="muted">${t("Seiten gestalten – Kacheln anordnen und einstellen")}</span>
      </div>
      <af-page-editor
        .hass=${this.hass}
        .config=${this.draft}
        .pageId=${this.editPage}
        .displayId=${(this.all ? this.draft?.displays[0]?.id : this.displayId) ?? ""}
        .advanced=${this.advanced}
        @change=${(e: CustomEvent<{ fn: (c: AmbiframeConfig) => void; coalesce: string }>) => this.mutate(e.detail.fn, e.detail.coalesce)}
        @change-end=${() => (this.coalesceKey = "")}
        @note=${(e: CustomEvent<Note>) => this.showNote(e.detail)}
      ></af-page-editor>
    </div>`;
  }

  private setAdvanced(on: boolean): void {
    this.advanced = on;
    try {
      localStorage.setItem(ADVANCED_KEY, on ? "1" : "0");
    } catch {
      /* privater Modus */
    }
  }

  render() {
    if (!this.draft) return html`<div class="loading">${t("Lädt …")}</div>`;
    // auf einer Seite, die aus einem Display geöffnet wurde, bleibt das Display im Wechsler gewählt
    const inDisplay = this.view === "display" || (this.view === "page" && this.backView === "display");
    return html`<div class="app">
      <div class="bar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <button class="brand" title=${t("Übersicht")} @click=${() => (this.view = "overview")}>${brandMark(22)}<b>Ambiframe</b></button>
        <select
          class="switcher"
          aria-label=${t("Display wählen")}
          @change=${(e: Event) => {
            const v = (e.target as HTMLSelectElement).value;
            if (v === "") this.view = "overview";
            else this.openDisplay(v);
          }}
        >
          <option value="" ?selected=${!inDisplay}>${t("Übersicht")}</option>
          <option value=${ALL} ?selected=${inDisplay && this.all}>${t("Alle Displays")}</option>
          ${this.draft.displays.map((x) => html`<option value=${x.id} ?selected=${inDisplay && !this.all && x.id === this.displayId}>${x.name}</option>`)}
        </select>
        <span class="spacer"></span>
        ${this.newVersion
          ? html`<button
              class="ghost"
              title=${t("Ambiframe wurde aktualisiert.")}
              @click=${async () => {
                if (this.dirty) await this.save();
                if (!this.dirty) await this.reloadFresh();
              }}
            >
              ${this.dirty ? t("Speichern und neue Fassung laden") : t("Neue Fassung laden")}
            </button>`
          : nothing}
        ${this.renderHealth()}
        ${this.view === "display"
          ? html`<button class="icon hist" title=${t("Einstellung suchen (⌘K)")} aria-label=${t("Einstellung suchen (⌘K)")} @click=${() => this.openSearch()}>${anyIcon("mdi:magnify")}</button>`
          : nothing}
        <button class="icon hist undo" title=${t("Rückgängig (⌘Z)")} aria-label=${t("Rückgängig (⌘Z)")} ?disabled=${!this.canUndo} @click=${() => this.undo()}>${iconSvg("undo")}</button>
        <button class="icon hist redo" title=${t("Wiederholen (⇧⌘Z)")} aria-label=${t("Wiederholen (⇧⌘Z)")} ?disabled=${!this.canRedo} @click=${() => this.redo()}>${iconSvg("redo")}</button>
        <span class="rel">
          <button class="icon hist" aria-haspopup="menu" aria-expanded=${this.moreOpen ? "true" : "false"} title=${t("Mehr")} aria-label=${t("Mehr")} @click=${() => (this.moreOpen = !this.moreOpen)}>${anyIcon("mdi:dots-vertical")}</button>
          ${this.moreOpen
            ? html`<div class="menu" role="menu" @click=${() => (this.moreOpen = false)}>
                <button role="menuitem" class="phone" ?disabled=${!this.canUndo} @click=${() => this.undo()}>${iconSvg("undo")}<span>${t("Rückgängig")}</span></button>
                <button role="menuitem" class="phone" ?disabled=${!this.canRedo} @click=${() => this.redo()}>${iconSvg("redo")}<span>${t("Wiederholen")}</span></button>
                <button role="menuitem" @click=${() => (this.view = "gallery")}>${anyIcon("mdi:image-multiple-outline")}<span>${t("Galerie")}</span><small>${t("Seiten, Stile und Momente teilen und übernehmen")}</small></button>
                <button role="menuitem" @click=${() => (this.view = "status")}>${anyIcon("mdi:heart-pulse")}<span>${t("Zustand")}</span><small>${t("Geräte, Akku, Fehler, Selbstheilung")}</small></button>
                <button role="menuitem" @click=${() => (this.view = "versions")}>${anyIcon("mdi:history")}<span>${t("Verlauf")}</span><small>${t("Frühere Fassungen ansehen und zurückholen")}</small></button>
                <button role="menuitemcheckbox" aria-checked=${this.advanced ? "true" : "false"} @click=${() => this.setAdvanced(!this.advanced)}>
                  ${anyIcon(this.advanced ? "mdi:checkbox-marked-outline" : "mdi:checkbox-blank-outline")}<span>${t("Erweitert")}</span><small>${t("Eigene Bedingungen, Farben, CSS und YAML")}</small>
                </button>
                ${this.dirty ? html`<button role="menuitem" class="danger" @click=${() => this.load()}>${anyIcon("mdi:undo-variant")}<span>${t("Verwerfen")}</span><small>${t("Alle ungespeicherten Änderungen zurücknehmen")}</small></button>` : nothing}
              </div>`
            : nothing}
        </span>
        ${this.wizard && this.view === "display"
          ? nothing
          : this.dirty || this.saving
          ? html`<button class="primary save" ?disabled=${this.saving} @click=${() => this.save()}>${this.saving ? t("Speichert …") : t("Speichern")}</button>`
          : html`<span class="saved" role="status">${iconSvg("check")}<span class="hl">${t("Gespeichert")}</span></span>`}
      </div>
      ${this.note ? html`<div class="note ${this.note.kind}" role=${this.note.kind === "error" ? "alert" : "status"}>
            ${iconSvg(this.note.kind === "error" ? "warning" : "check")}<span>${this.note.text}</span>
            <button class="icon" aria-label=${t("Schließen")} @click=${() => (this.note = null)}>${iconSvg("close")}</button>
          </div>` : nothing}
      ${this.searchOpen ? this.renderSearchOverlay() : nothing}
      ${this.view === "overview"
        ? this.renderOverview()
        : this.view === "page"
          ? this.renderPageView()
          : this.view === "versions"
            ? html`<af-versions-view .hass=${this.hass} @restore=${(e: CustomEvent<AmbiframeConfig>) => this.restoreVersion(e.detail)}></af-versions-view>`
          : this.view === "gallery"
            ? html`<af-gallery-view @import=${(e: CustomEvent<{ text: string; name?: string }>) => void this.importShared(e.detail.text, e.detail.name)}></af-gallery-view>`
            : this.view === "status"
            ? html`<af-status-view
                .config=${this.draft}
                .status=${this.status}
                .issues=${checkHealth(this.draft, this.hass, this.status as never, this.photoHealth, __WB_VERSION__)}
                .version=${__WB_VERSION__}
                @go=${(e: CustomEvent<HealthGo>) => this.goTo(e.detail)}
              ></af-status-view>`
            : this.renderDisplay()}
      ${this.renderWizard()}
    </div>`;
  }

  static styles = [styleThumbCss, css`
    :host {
      display: block;
      height: 100%;
      --s-bg: var(--primary-background-color, #0f1114);
      --s-card: var(--card-background-color, #181b20);
      --s-ink: var(--primary-text-color, #eceef2);
      --s-mute: var(--secondary-text-color, #9aa1ab);
      --s-line: var(--divider-color, rgba(255, 255, 255, 0.1));
      /* Bernstein wie der Lichtpunkt im Logo (docs/brand) – gilt für alles im Studio, auch für eingebettete HA-Felder */
      --primary-color: #f4b14a;
      --text-primary-color: #0f1012;
      --s-acc: var(--primary-color);
      --s-on-acc: var(--text-primary-color);
      /* Bernstein als Schrift: das kräftigere Bernstein für hellen Grund, zur Textfarbe hin gemischt – hell wie dunkel lesbar */
      --s-acc-ink: color-mix(in srgb, #ee9a1f 70%, var(--s-ink));
      --s-ok: var(--success-color, #81c784);
      --s-bad: var(--error-color, #e57373);
      --s-warn: var(--warning-color, #ffb74d);
      background: var(--s-bg);
      color: var(--s-ink);
      font-family: var(--paper-font-body1_-_font-family, system-ui, sans-serif);
    }
    * {
      box-sizing: border-box;
    }
    .app {
      display: flex;
      flex-direction: column;
      height: 100%;
    }
    .bar {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      min-height: 56px;
      border-bottom: 1px solid var(--s-line);
    }
    .bar .brand {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      border: 0;
      background: none;
      padding: 6px 8px;
      font-size: 16px;
    }
    .bar .switcher {
      max-width: 220px;
      font-weight: 600;
      min-height: 40px;
    }
    .bar .save {
      min-height: 40px;
    }
    .spacer {
      flex: 1;
    }
    h1 {
      margin: 0 0 4px;
      font-size: 26px;
    }
    h1 .brand-mark {
      vertical-align: -6px;
      margin-right: 10px;
    }
    h2 {
      margin: 24px 0 8px;
      font-size: 15px;
    }
    .muted {
      color: var(--s-mute);
      font-size: 14px;
      margin: 0 0 8px;
    }
    .small {
      font-size: 12px;
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
      border-radius: 10px;
      border: 1px solid var(--s-line);
      background: var(--s-card);
      padding: 8px 16px;
    }
    button:disabled {
      opacity: 0.45;
      cursor: default;
    }
    button.primary {
      background: var(--s-acc);
      border-color: transparent;
      color: var(--s-on-acc);
    }
    button:hover:not(:disabled) {
      border-color: color-mix(in srgb, var(--s-ink) 24%, transparent);
    }
    button:focus-visible,
    input:focus-visible,
    select:focus-visible,
    textarea:focus-visible,
    summary:focus-visible,
    .switch input:focus-visible + span {
      outline: 2px solid var(--s-acc-ink);
      outline-offset: 2px;
    }
    input[type="checkbox"] {
      width: 20px;
      height: 20px;
      flex: none;
      accent-color: var(--s-acc);
    }
    .sr {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }
    .by-touch {
      display: none;
    }
    @media (hover: none) {
      .by-mouse {
        display: none;
      }
      .by-touch {
        display: inline;
      }
    }
    /* Hinweis auf verborgene Felder – wie ein Link, schaltet „Erweitert“ ein */
    button.more {
      border: 0;
      background: none;
      padding: 4px 0;
      font-size: 12px;
      color: var(--s-acc-ink);
    }
    button.ghost {
      background: transparent;
    }
    button.small {
      padding: 4px 12px;
      font-size: 12px;
    }
    button.icon {
      padding: 4px 8px;
      line-height: 1;
    }
    /* Rückgängig/Wiederholen: gut sichtbar, ausgegraut nur wenn nichts zu tun ist */
    button.hist {
      display: inline-flex;
      padding: 6px;
    }
    button.hist .ic {
      width: 22px;
      height: 22px;
    }
    /* „Gespeichert“ ist ein Zustand, kein Knopf */
    .saved {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 14px;
      color: var(--s-mute);
      padding: 0 6px;
    }
    .saved .ic {
      width: 16px;
      height: 16px;
      color: var(--s-ok);
    }
    .ic {
      width: 20px;
      height: 20px;
    }
    button .ic {
      width: 16px;
      height: 16px;
      vertical-align: -3px;
    }
    button.small .ic {
      margin-right: 4px;
    }
    button.icon .ic {
      margin: 0;
    }
    .ic.big {
      width: 34px;
      height: 34px;
      color: var(--s-acc-ink);
    }
    input,
    select {
      font: inherit;
      color: inherit;
      background: var(--s-card);
      border: 1px solid var(--s-line);
      border-radius: 8px;
      padding: 8px 12px;
    }
    .inline {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
    }
    .field {
      display: grid;
      gap: 8px;
      font-size: 14px;
      color: var(--s-mute);
      max-width: 420px;
    }
    .field input {
      color: var(--s-ink);
    }

    /* Übersicht */
    .overview {
      padding: 24px;
      overflow: auto;
    }
    .top {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 16px;
      margin-bottom: 20px;
    }
    .allcard {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      gap: 16px;
      align-items: center;
      padding: 16px 16px;
      margin-bottom: 16px;
      border-radius: 16px;
      border: 1px solid var(--s-line);
      background: var(--s-card);
      cursor: pointer;
    }
    .allcard:hover,
    .dcard:hover {
      border-color: color-mix(in srgb, var(--s-acc) 60%, var(--s-line));
    }
    .allcard h2 {
      margin: 0 0 4px;
    }
    /* Name der Karte als Knopf: mit der Tastatur erreichbar, die Karte bleibt ganz antippbar */
    .cardlink {
      border: 0;
      padding: 0;
      background: none;
      font-weight: inherit;
      text-align: left;
    }
    /* Ein einziges Display: Bild und Angaben nebeneinander, statt einer halb leeren Seite */
    @media (min-width: 1001px) {
      .cards.one .dcard {
        display: grid;
        grid-template: "mini meta" auto "mini devices" auto "mini quick" 1fr / minmax(0, 1.5fr) minmax(0, 1fr);
      }
      .cards.one .mini {
        grid-area: mini;
      }
      .cards.one .quick {
        align-content: start;
      }
    }
    .quick {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      padding: 0 16px 16px;
    }
    .quick button {
      min-height: 32px;
    }
    .cards:not(.one) {
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    }
    .cards {
      display: grid;
      gap: 16px;
    }
    .dcard {
      background: var(--s-card);
      border: 1px solid var(--s-line);
      border-radius: 16px;
      overflow: hidden;
      cursor: pointer;
    }
    .mini {
      aspect-ratio: 16 / 10;
      position: relative;
      background: #000;
    }
    .mini af-display,
    .screen af-display {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      gap: 8px;
    }
    .meta h2 {
      margin: 0;
    }
    .pill {
      font-size: 12px;
      padding: 4px 8px;
      border-radius: 8px;
      background: color-mix(in srgb, var(--s-mute) 20%, transparent);
      white-space: nowrap;
    }
    .pill.ok {
      background: color-mix(in srgb, var(--s-ok) 18%, transparent);
      color: var(--s-ok);
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .chip {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      border-radius: 8px;
      border: 1px solid var(--s-line);
      background: var(--s-card);
      font-size: 14px;
    }
    .chip .ic {
      width: 16px;
      height: 16px;
    }
    .chip.on {
      border-color: var(--s-acc);
      background: color-mix(in srgb, var(--s-acc) 18%, var(--s-card));
    }
    .sw {
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }

    /* Display: Reiter oben, Vorschau groß links, Einstellungen rechts */
    .workspace {
      flex: 1;
      min-height: 0;
      display: grid;
      grid-template-columns: minmax(0, 1.15fr) minmax(380px, 1fr);
      grid-template-rows: auto minmax(0, 1fr);
      grid-template-areas: "tabs tabs" "preview content";
    }
    .workspace.nopreview {
      grid-template-columns: minmax(0, 1fr);
      grid-template-areas: "tabs" "content";
    }
    .workspace.nopreview .content {
      width: 100%;
      max-width: 880px;
      justify-self: center;
    }
    .workspace > .preview {
      grid-area: preview;
    }
    .tabs {
      grid-area: tabs;
      display: flex;
      padding: 8px 16px 0;
      border-bottom: 1px solid var(--s-line);
      background: var(--s-bg);
    }
    .tablist {
      position: relative;
      display: flex;
      flex: 1;
      min-width: 0;
      gap: 4px;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .tab:focus-visible {
      outline-offset: -3px;
    }
    .tablist::-webkit-scrollbar {
      display: none;
    }
    .tab {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      flex: none;
      border: 0;
      border-radius: 10px 10px 0 0;
      background: none;
      padding: 10px 14px 12px;
      color: var(--s-mute);
      font-size: 14px;
      position: relative;
      min-height: 44px;
    }
    .tab:hover:not(:disabled) {
      color: var(--s-ink);
    }
    .tab.on {
      color: var(--s-ink);
      font-weight: 600;
    }
    .tab.on::after {
      content: "";
      position: absolute;
      left: 12px;
      right: 12px;
      bottom: 0;
      height: 3px;
      border-radius: 3px 3px 0 0;
      background: var(--s-acc);
    }
    .tab .ic {
      width: 18px;
      height: 18px;
      vertical-align: 0;
    }
    .tab .n {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      font-size: 12px;
      border: 1px solid var(--s-line);
    }
    .tab.on .n,
    .tab.done .n {
      background: var(--s-acc);
      border-color: var(--s-acc);
      color: var(--s-on-acc);
    }
    .tab.prevtoggle {
      margin-left: auto;
    }
    /* Moment: Schritte Wann · Was · Wie */
    .mtabs {
      display: flex;
      gap: 4px;
      margin: 12px 0 8px;
      padding: 4px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--s-ink) 6%, transparent);
    }
    .mtabs button {
      flex: 1 1 0;
      min-width: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      border: 0;
      border-radius: 9px;
      background: none;
      padding: 8px 6px;
      min-height: 40px;
      font-size: 14px;
      color: var(--s-mute);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .mtabs button.on {
      background: var(--s-card);
      color: var(--s-ink);
      font-weight: 600;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);
    }
    .mtabs .n {
      width: 20px;
      height: 20px;
      flex: none;
      border-radius: 50%;
      display: grid;
      place-items: center;
      font-size: 12px;
      border: 1px solid var(--s-line);
    }
    .mtabs button.on .n {
      background: var(--s-acc);
      border-color: var(--s-acc);
      color: var(--s-on-acc);
    }
    .event-editor h3 {
      margin: 16px 0 4px;
    }
    .mfoot {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-top: 16px;
      padding-top: 12px;
      border-top: 1px solid var(--s-line);
    }
    h2.sub {
      margin: 28px 0 8px;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.02em;
      color: var(--s-mute);
    }
    .origin-row {
      display: flex;
      justify-content: flex-end;
      margin-bottom: 4px;
    }
    .content .lead {
      color: var(--s-mute);
      font-size: 14px;
      margin: 0 0 16px;
    }
    .content {
      grid-area: content;
      padding: 20px 24px 64px;
      overflow: auto;
    }
    .content header {
      margin-bottom: 16px;
    }
    .row-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
    }
    .origin {
      font-size: 12px;
      color: var(--s-mute);
      border: 0;
      background: none;
      padding: 4px 8px;
      min-height: 28px;
    }
    .origin.own {
      color: var(--s-acc-ink);
    }
    .grid3 {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
      gap: 8px;
    }
    .choice {
      display: grid;
      gap: 4px;
      text-align: left;
      padding: 16px;
      border-radius: 14px;
    }
    .choice small {
      color: var(--s-mute);
      font-size: 12px;
      line-height: 1.35;
    }
    .choice.small {
      grid-template-columns: auto 1fr;
      align-items: center;
    }
    .choice.on {
      border-color: var(--s-acc);
      background: color-mix(in srgb, var(--s-acc) 12%, var(--s-card));
    }
    .pair {
      display: flex;
      gap: 16px;
      align-items: flex-start;
      flex-wrap: wrap;
    }
    .pair .qr {
      width: 132px;
      flex: none;
      background: #fff;
      border-radius: 8px;
      padding: 4px;
    }
    .pairtext {
      display: grid;
      gap: 6px;
      flex: 1;
      min-width: 220px;
    }
    .pairtext form {
      display: flex;
      gap: 8px;
      align-items: center;
    }
    .pairtext input {
      width: 7ch;
      font-size: 16px;
      padding: 4px 8px;
      letter-spacing: 0.15em;
    }
    .ipad {
      margin-top: 8px;
      padding-top: 12px;
      border-top: 1px dashed var(--s-line);
    }
    .ipad .check {
      display: flex;
      gap: 8px;
      align-items: flex-start;
      margin-top: 8px;
    }
    .ipad ol {
      margin: 8px 0 0;
      padding-left: 20px;
    }
    .ipad p {
      margin: 6px 0;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
    }
    .howto {
      margin-top: 16px;
      display: grid;
      gap: 8px;
      padding: 12px 16px;
      border-radius: 12px;
      border: 1px dashed var(--s-line);
      font-size: 14px;
    }
    .playlist {
      list-style: none;
      padding: 0;
      margin: 0;
      display: grid;
      gap: 8px;
    }
    .playlist li {
      display: grid;
      grid-template-columns: 28px minmax(0, 1fr) auto;
      gap: 8px;
      align-items: center;
      padding: 12px 12px;
      border-radius: 12px;
      border: 1px solid var(--s-line);
      background: var(--s-card);
      cursor: pointer;
    }
    .playlist.lib li {
      grid-template-columns: 28px minmax(0, 1fr) auto auto;
    }
    /* Eintrag: eine ruhige Zeile; „Wann?“, „Wie oft?“ und Dauer erst beim gewählten Eintrag */
    .rowname {
      border: 0;
      padding: 0;
      background: none;
      font-weight: 600;
      text-align: left;
      overflow-wrap: anywhere;
    }
    .opts {
      grid-column: 2 / -1;
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      cursor: default;
    }
    .opt {
      display: grid;
      gap: 4px;
      font-size: 12px;
      color: var(--s-mute);
    }
    .opt select,
    .opt input {
      min-height: 40px;
      max-width: 100%;
      font-size: 14px;
      color: var(--s-ink);
    }
    .opt.dur {
      grid-template-columns: auto auto;
      justify-content: start;
      align-items: center;
    }
    .opt.dur span {
      grid-column: 1 / -1;
    }
    .opt.dur i {
      font-style: normal;
    }
    .playlist li.on {
      border-color: var(--s-acc);
    }
    /* Einstellung suchen – links über den Schritten */
    .setsearch {
      position: relative;
    }
    .setsearch input {
      width: 100%;
      box-sizing: border-box;
      padding: 8px 10px;
      border-radius: 10px;
      border: 1px solid var(--s-line);
      background: var(--s-card);
      color: var(--s-ink);
      font: inherit;
      font-size: 14px;
    }
    .setsearch .hits {
      display: flex;
      flex-direction: column;
      gap: 2px;
      margin-top: 6px;
    }
    .setsearch .hits button {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      text-align: left;
      border: 0;
      background: none;
      color: var(--s-ink);
      padding: 6px 8px;
      border-radius: 8px;
      font-size: 14px;
      cursor: pointer;
    }
    .setsearch .hits button:hover {
      background: var(--s-card);
    }
    .setsearch .hits span {
      color: var(--s-mute);
      flex: none;
    }
    .playlist .num {
      color: var(--s-mute);
      text-align: center;
      /* Griff zum Ziehen per Finger – der Bildlauf darf ihn nicht übernehmen */
      touch-action: none;
      cursor: grab;
      padding: 8px 0;
    }
    .playlist li.over {
      border-color: var(--s-acc);
      box-shadow: inset 0 0 0 1px var(--s-acc);
    }
    .users {
      margin: 0;
      max-width: 200px;
      text-align: right;
    }
    .types {
      display: block;
      margin-top: 2px;
      font-size: 12px;
      color: var(--s-mute);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    /* Eintrag: Mini-Raster der Seite vor dem Namen */
    .what.thumbed {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }
    .what.thumbed > div {
      min-width: 0;
    }
    .playlist li.on .thumb rect {
      fill: var(--s-acc);
    }
    label.dur input {
      width: 60px;
      padding: 8px 6px 8px 8px;
      text-align: right;
    }
    /* ⋯-Menü einer Zeile: schmaler als „Mehr“ */
    .menu.rowmenu {
      width: max-content;
      min-width: 190px;
      max-width: min(300px, calc(100vw - 24px));
      top: calc(100% + 4px);
      cursor: default;
    }
    .menu button:disabled {
      opacity: 0.4;
      cursor: default;
      background: none;
    }
    .menu .ic.up {
      transform: rotate(90deg);
    }
    .menu .ic.down {
      transform: rotate(-90deg);
    }
    .btns {
      display: inline-flex;
      gap: 4px;
    }
    .adder {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 12px;
    }
    .themes {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 8px;
    }
    .themes + .glabel,
    .seg + div > .glabel:first-child {
      margin-top: 16px;
    }
    .theme {
      padding: 0;
      overflow: hidden;
      display: grid;
      text-align: left;
    }
    .theme > .best {
      display: block;
      padding: 0 12px 10px;
      margin-top: -6px;
      color: var(--s-mute);
    }
    .theme > b {
      padding: 8px 12px;
      font-size: 12px;
      font-weight: 500;
    }
    .theme.on {
      border-color: var(--s-acc);
      box-shadow: 0 0 0 2px var(--s-acc);
    }
    .seg {
      display: inline-flex;
      border: 1px solid var(--s-line);
      border-radius: 10px;
      overflow: hidden;
    }
    .seg button {
      border: 0;
      border-radius: 0;
      padding: 8px 12px;
      font-size: 14px;
    }
    .seg button:focus-visible {
      outline-offset: -3px;
    }
    .seg button.on:focus-visible {
      outline-color: var(--s-on-acc);
    }
    .seg button.on {
      background: var(--s-acc);
      color: var(--s-on-acc);
    }
    .group {
      margin: 8px 0;
    }
    .glabel {
      display: block;
      font-size: 14px;
      font-weight: 500;
      text-transform: none;
      color: var(--s-mute);
      margin-bottom: 8px;
    }
    .moments {
      display: grid;
      gap: 8px;
    }
    .moment {
      border: 1px solid var(--s-line);
      border-radius: 14px;
      background: var(--s-card);
      padding: 12px 16px;
    }
    .moment.off {
      opacity: 0.6;
    }
    .missing {
      display: block;
      margin-top: 4px;
      font-size: 12px;
      color: var(--s-bad);
    }
    .delete-display {
      margin-top: 24px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    /* Löschen leise – rot erst, wenn man darauf zeigt */
    button.danger {
      color: var(--s-mute);
    }
    button.danger:hover {
      color: var(--s-bad);
    }
    .sentence {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      gap: 12px;
      align-items: center;
    }
    /* schmale Spalte (Vorschau daneben, Handy): Knöpfe unter den Satz */
    .moments {
      container-type: inline-size;
    }
    @container (max-width: 620px) {
      .sentence {
        grid-template-columns: auto minmax(0, 1fr);
      }
      .sentence .btns {
        grid-column: 1 / -1;
        display: flex;
        flex-wrap: wrap;
      }
    }
    .sentence .muted {
      display: block;
      margin: 2px 0 0;
      overflow-wrap: anywhere;
    }
    /* Symbol, Name mit Abzeichen, Satz in höchstens zwei Zeilen */
    .mtext {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 10px;
      align-items: start;
      min-width: 0;
    }
    .mic {
      display: grid;
      place-items: center;
      width: 32px;
      height: 32px;
      border-radius: 9px;
      color: var(--s-acc);
      background: color-mix(in srgb, var(--s-acc) 13%, transparent);
      font-size: 18px;
    }
    .mic .ic {
      width: 18px;
      height: 18px;
    }
    .sentence .kind {
      display: inline-block;
      margin-left: 6px;
      padding: 0 7px;
      border: 1px solid var(--s-line);
      border-radius: 999px;
      font-size: 12px;
      line-height: 18px;
      color: var(--s-mute);
      vertical-align: 1px;
      white-space: nowrap;
    }
    .sentence .said {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      line-clamp: 2;
      overflow: hidden;
    }
    /* Schalter: gleich wie in den Formularen */
    .switch {
      position: relative;
      display: inline-block;
      width: 44px;
      height: 24px;
    }
    .switch input {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      margin: 0;
      opacity: 0;
      cursor: pointer;
    }
    .switch span {
      position: absolute;
      inset: 0;
      border-radius: 12px;
      background: rgba(127, 127, 127, 0.5);
      transition: background 0.2s;
      pointer-events: none;
    }
    .switch span::after {
      content: "";
      position: absolute;
      top: 3px;
      left: 3px;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: #fff;
      transition: transform 0.2s;
    }
    .switch input:checked + span {
      background: var(--s-acc);
    }
    .switch input:checked + span::after {
      transform: translateX(20px);
    }
    details {
      border: 1px solid var(--s-line);
      border-radius: 12px;
      padding: 12px 16px;
      margin-bottom: 12px;
      background: var(--s-card);
    }
    summary {
      cursor: pointer;
      font-weight: 600;
    }
    /* Stimmungen: eine Wahl setzt mehrere Einstellungen */
    .moods {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 8px;
      margin: 8px 0 12px;
    }
    .mood {
      display: grid;
      gap: 4px;
      align-content: start;
      text-align: left;
      padding: 12px 14px;
      border-radius: 12px;
      border: 1px solid var(--s-line);
      background: var(--s-card);
      cursor: pointer;
      transition:
        border-color 0.15s,
        background 0.15s;
    }
    .mood small {
      color: var(--s-mute);
      font-size: 12px;
      line-height: 1.35;
    }
    .mood.on {
      border-color: var(--s-acc);
      background: color-mix(in srgb, var(--s-acc) 14%, var(--s-card));
      box-shadow: inset 0 0 0 1px var(--s-acc);
    }
    .mood:focus-visible {
      outline: 2px solid var(--s-acc);
      outline-offset: 2px;
    }
    /* Kleine Vorschau je Bewegungs-Stimmung: drei Balken erscheinen so, wie die Stimmung Karten zeigt */
    .mood-demo {
      display: flex;
      align-items: flex-end;
      gap: 4px;
      height: 18px;
      margin-bottom: 4px;
      perspective: 120px;
    }
    .mood-demo i {
      transform-origin: bottom;
      width: 10px;
      height: 60%;
      border-radius: 2px;
      background: color-mix(in srgb, var(--s-mute) 55%, transparent);
    }
    .mood-demo i:nth-child(2) {
      height: 100%;
    }
    .mood-demo i:nth-child(3) {
      height: 78%;
    }
    .mood.on .mood-demo i {
      background: var(--s-acc);
    }
    /* läuft beim Überfahren/Fokus (wiederholt) und einmal bei der Wahl – nie bei reduzierter Bewegung */
    @media (prefers-reduced-motion: no-preference) {
      .mood.on .mood-demo i,
      .mood:hover .mood-demo i,
      .mood:focus-visible .mood-demo i {
        animation: var(--demo) var(--demo-t, 2s) var(--demo-ease, ease-out) both;
        animation-delay: calc(var(--n, 0) * var(--demo-gap, 0.12s));
      }
      .mood:hover .mood-demo i,
      .mood:focus-visible .mood-demo i {
        animation-iteration-count: infinite;
      }
      .mood-demo i:nth-child(2) {
        --n: 1;
      }
      .mood-demo i:nth-child(3) {
        --n: 2;
      }
      .m-still {
        --demo: none;
      }
      .m-calm {
        --demo: demo-calm;
      }
      .m-lively {
        --demo: demo-lively;
        --demo-t: 1.4s;
        --demo-gap: 0.06s;
      }
      .m-playful {
        --demo: demo-playful;
        --demo-t: 1.8s;
        --demo-ease: linear;
        --demo-gap: 0.1s;
      }
      .m-stage {
        --demo: demo-stage;
        --demo-t: 2.2s;
        --demo-gap: 0.14s;
      }
    }
    @keyframes demo-calm {
      0% {
        opacity: 0;
        transform: translateY(3px);
      }
      45%,
      100% {
        opacity: 1;
        transform: none;
      }
    }
    @keyframes demo-lively {
      0% {
        opacity: 0;
        transform: translateY(8px);
      }
      25%,
      100% {
        opacity: 1;
        transform: none;
      }
      30% {
        filter: brightness(1.6);
      }
      45% {
        filter: none;
      }
    }
    @keyframes demo-playful {
      0% {
        opacity: 0;
        transform: scaleY(0.2);
      }
      18% {
        opacity: 1;
        transform: scaleY(1.25);
      }
      28% {
        transform: scaleY(0.9);
      }
      36%,
      100% {
        transform: none;
      }
    }
    @keyframes demo-stage {
      0% {
        opacity: 0;
        transform: translateZ(-80px) rotateX(25deg);
        filter: blur(2px);
      }
      40%,
      100% {
        opacity: 1;
        transform: none;
        filter: none;
      }
    }
    /* Zugeklappte Gruppe: Titel links, was eingestellt ist rechts daneben */
    .mood-extra {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      margin: 12px 0 4px;
      cursor: pointer;
    }
    .mood-extra input {
      margin-top: 3px;
    }
    .mood-extra small {
      display: block;
      color: var(--secondary-text-color);
      margin-top: 2px;
    }
    div + details {
      margin-top: 14px;
    }
    details.more-themes > summary {
      cursor: pointer;
      color: var(--primary-color);
      font-weight: 500;
    }
    details.fold {
      padding: 0;
    }
    details.fold > summary {
      display: grid;
      grid-template-columns: auto 1fr;
      column-gap: 10px;
      row-gap: 2px;
      align-items: baseline;
      padding: 12px 16px;
      list-style: none;
    }
    details.fold > summary::-webkit-details-marker {
      display: none;
    }
    details.fold > summary::before {
      content: "▸";
      color: var(--s-mute);
      transition: transform 0.15s;
    }
    details.fold[open] > summary::before {
      transform: rotate(90deg);
    }
    details.fold > summary b {
      flex: none;
    }
    /* was eingestellt ist: unter dem Titel, höchstens zwei Zeilen */
    details.fold > summary span {
      grid-column: 2;
      min-width: 0;
      color: var(--s-mute);
      font-weight: 400;
      font-size: 14px;
      line-height: 1.35;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    details.fold > summary span:empty {
      display: none;
    }
    .look-ai {
      margin: 8px 0 12px;
    }
    .look-card {
      display: flex;
      gap: 12px;
      align-items: center;
      margin-top: 8px;
      padding: 10px 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 12px;
    }
    .look-card > div {
      flex: 1;
    }
    .look-card small {
      display: block;
      opacity: 0.7;
    }
    .look-card .sw {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      flex: none;
    }
    .motion-list {
      display: grid;
      gap: 4px;
      margin-top: 12px;
    }
    .motion-item {
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
      padding-top: 8px;
    }
    .fold-body {
      padding: 0 16px 12px;
    }
    .event-editor h3 {
      margin: 16px 0 0;
      font-size: 14px;
    }
    .wiz {
      position: sticky;
      /* gleicht den Innenabstand von .content aus – sonst liefe darunter noch Inhalt durch */
      bottom: -64px;
      display: flex;
      gap: 8px;
      z-index: 4;
      padding: 12px 24px;
      margin: 24px -24px -64px;
      border-top: 1px solid var(--s-line);
      background: var(--s-bg);
    }
    .preview {
      border-right: 1px solid var(--s-line);
      background: color-mix(in srgb, var(--s-ink) 3%, var(--s-bg));
      justify-content: center;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      overflow: auto;
    }
    .screen {
      position: relative;
      aspect-ratio: 16 / 10;
      border-radius: 14px;
      overflow: hidden;
      background: #000;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35);
      border: 6px solid #111;
      flex: none;
    }
    .dev {
      position: absolute;
      top: 0;
      left: 0;
      transform-origin: 0 0;
    }
    .side {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      align-items: end;
    }
    .side figure {
      margin: 0;
      display: grid;
      gap: 4px;
    }
    .side .screen {
      border-width: 3px;
      border-radius: 8px;
    }
    .side figcaption {
      font-size: 12px;
      color: var(--s-muted, inherit);
      text-align: center;
    }
    .screen.portrait {
      aspect-ratio: 10 / 16;
      max-height: 70vh;
      align-self: center;
    }
    .controls {
      display: grid;
      gap: 8px;
    }
    .controls .seg {
      justify-self: start;
    }
    .pager {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
    }
    /* Blättern gehört zum Namen, Abspielen steht für sich */
    .pager > :last-child {
      margin-left: auto;
    }
    .hint {
      font-size: 12px;
      color: var(--s-mute);
      margin: 0;
    }
    .loading {
      padding: 40px;
    }
    @media (max-width: 1000px) {
      /* Handy und schmales Tablet: eine Spalte – Reiter oben fest, Vorschau kompakt darunter, dann die Einstellungen */
      .bar {
        gap: 4px;
        padding: 6px 8px;
      }
      .bar .brand,
      .bar .hl,
      .bar .hist.undo,
      .bar .hist.redo {
        display: none;
      }
      .menu button[class].phone {
        display: grid;
      }
      .tabs,
      .preview,
      .content {
        flex: none;
      }
      .sentence .btns button {
        min-height: 40px;
      }
      .bar .switcher {
        flex: 1 1 auto;
        min-width: 0;
        max-width: none;
      }
      .bar .spacer {
        display: none;
      }
      .workspace,
      .workspace.nopreview {
        display: flex;
        flex-direction: column;
        overflow: auto;
      }
      .tabs {
        position: sticky;
        top: 0;
        z-index: 6;
        padding: 0 8px;
      }
      /* Reiter wie eine App-Leiste: Symbol über dem Wort, alle vier passen nebeneinander */
      .tab {
        flex: 1 1 0;
        flex-direction: column;
        gap: 2px;
        padding: 8px 6px 10px;
        font-size: 12px;
        min-width: max-content;
        white-space: nowrap;
      }
      .tab .ic {
        width: 22px;
        height: 22px;
      }
      .tab.prevtoggle {
        flex: 0 0 44px;
      }
      .content,
      .preview {
        overflow: visible;
      }
      .content {
        padding: 16px 14px 96px;
      }
      .wiz {
        bottom: 0;
        padding: 12px 14px;
        margin: 24px -14px -96px;
      }
      .preview {
        position: sticky;
        top: 45px;
        z-index: 5;
        border-right: 0;
        border-bottom: 1px solid var(--s-line);
        background: var(--s-bg);
        padding: 8px 12px;
        /* Knöpfe neben dem Bild statt darunter: mehr Platz für die Einstellungen */
        display: grid;
        grid-template: 1fr 1fr auto / 44px minmax(0, 1fr) 44px;
        gap: 4px 8px;
      }
      .preview > :first-child {
        grid-area: 1 / 2 / 3 / 3;
        justify-self: center;
      }
      .preview .controls,
      .preview .pager {
        display: contents;
      }
      .preview .pager > :nth-child(1) {
        grid-area: 1 / 1 / 3 / 2;
        place-self: center;
      }
      .preview .pager > :nth-child(2) {
        grid-area: 3 / 2 / 4 / 3;
        align-self: center;
        text-align: center;
        font-size: 12px;
      }
      .preview .pager > :nth-child(3) {
        grid-area: 1 / 3 / 3 / 4;
        place-self: center;
      }
      .preview .pager > :nth-child(4) {
        grid-area: 3 / 3 / 4 / 4;
        margin: 0;
        place-self: center;
      }
      .preview .screen {
        height: min(20vh, 190px);
        width: auto;
        max-width: 100%;
        align-self: center;
        border-width: 4px;
      }
      .preview .hint,
      .preview > label.inline,
      .preview .controls .seg,
      .preview .controls > label {
        display: none;
      }
      /* Eintrag in zwei Zeilen: Name und „Wann?“, darunter Dauer und Knöpfe */
      .playlist li {
        display: flex;
        flex-wrap: wrap;
      }
      .playlist li .what {
        flex: 1 1 50%;
        min-width: 0;
      }
      .playlist li .cond {
        flex-basis: 100%;
      }
      .allcard {
        grid-template-columns: auto 1fr;
      }
      .allcard .chips {
        grid-column: 1 / -1;
      }
    }
    /* Meldung oben rechts unter der Leiste, bei „Speichern“ – verdeckt weder Knöpfe noch Reiter */
    .note {
      position: fixed;
      z-index: 35;
      top: 116px;
      right: 16px;
      display: flex;
      align-items: center;
      gap: 10px;
      width: max-content;
      max-width: min(460px, calc(100vw - 32px));
      font-size: 14px;
      padding: 8px 8px 8px 14px;
      border-radius: 12px;
      background: var(--s-card);
      border: 1px solid var(--s-line);
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.28);
      animation: note-in 0.2s ease-out;
    }
    .note > .ic {
      flex: none;
      color: var(--s-ok);
    }
    .note.error > .ic {
      color: var(--s-bad);
    }
    .note button {
      border: 0;
      background: none;
      min-width: 32px;
      min-height: 32px;
    }
    @keyframes note-in {
      from {
        opacity: 0;
        transform: translateY(-6px);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .note {
        animation: none;
      }
    }
    .rel {
      position: relative;
    }
    /* Zustandspunkt in der Kopfleiste */
    .health {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      white-space: nowrap;
      border-color: transparent;
      padding: 6px 10px;
      font-size: 14px;
    }
    .health .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      flex: none;
      background: var(--s-ok);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--s-ok) 22%, transparent);
    }
    .health.warn .dot {
      background: var(--s-warn);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--s-warn) 22%, transparent);
    }
    .health.bad .dot {
      background: var(--s-bad);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--s-bad) 22%, transparent);
    }
    .health.on {
      background: var(--s-card);
      border-color: var(--s-line);
    }
    /* Rückgängig und Wiederholen: am Handy im Menü statt in der Leiste */
    .menu button.phone {
      display: none;
    }
    /* Menü „Mehr“ */
    .menu {
      position: absolute;
      z-index: 30;
      top: calc(100% + 8px);
      right: 0;
      width: min(320px, calc(100vw - 24px));
      padding: 6px;
      border-radius: 14px;
      background: var(--s-card);
      border: 1px solid var(--s-line);
      box-shadow: 0 18px 50px rgba(0, 0, 0, 0.35);
      display: grid;
      gap: 2px;
    }
    .menu button {
      display: grid;
      grid-template-columns: 20px 1fr;
      column-gap: 12px;
      align-items: center;
      text-align: left;
      border: 0;
      background: none;
      padding: 10px 12px;
      border-radius: 10px;
      min-height: 44px;
    }
    .menu button:hover {
      background: color-mix(in srgb, var(--s-ink) 7%, transparent);
    }
    .menu button .ic {
      width: 20px;
      height: 20px;
      vertical-align: 0;
    }
    .menu button small {
      grid-column: 2;
      color: var(--s-mute);
      font-size: 12px;
    }
    /* Einstellung suchen (⌘K) */
    .scrim {
      position: fixed;
      inset: 0;
      z-index: 40;
      background: rgba(0, 0, 0, 0.45);
      display: flex;
      justify-content: center;
      align-items: flex-start;
      padding: 12vh 12px 12px;
    }
    .searchbox {
      width: min(560px, 100%);
      padding: 12px;
      border-radius: 16px;
      background: var(--s-card);
      border: 1px solid var(--s-line);
      box-shadow: 0 24px 70px rgba(0, 0, 0, 0.45);
    }
    .searchbox .setsearch input {
      font-size: 17px;
      padding: 12px 14px;
      border: 0;
      background: transparent;
    }
    .searchbox .hits {
      border-top: 1px solid var(--s-line);
      padding-top: 6px;
    }
    .searchbox .hits button {
      min-height: 44px;
      align-items: center;
      font-size: 14px;
    }
    /* Geräte unter einer Display-Karte */
    .devices {
      list-style: none;
      margin: 0;
      padding: 8px 16px 12px;
      display: grid;
      gap: 4px;
      font-size: 12px;
    }
    .devices li {
      display: flex;
      gap: 8px;
      align-items: center;
      min-width: 0;
    }
    .devices .muted {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .devices .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      flex: none;
      background: var(--s-mute);
    }
    .devices .dot.on {
      background: var(--s-ok);
    }
    /* Eigene Stile, YAML */
    .presets {
      display: grid;
      gap: 8px;
      margin-bottom: 8px;
    }
    .preset,
    .preset-new {
      display: flex;
      gap: 8px;
      align-items: center;
    }
    .preset span {
      flex: 1;
    }
    .preset.on b {
      color: var(--s-accent, currentColor);
    }
    .preset .swatch {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      flex: none;
      background: var(--s-line, #8884);
      box-shadow: inset 0 0 0 1px #0002;
    }
    .preset-new input[type="color"] {
      flex: none;
      width: 38px;
      height: 30px;
      padding: 0;
      border: none;
      background: none;
    }
    .preset-new .small {
      flex: 1;
    }
    .preset-new input {
      flex: 1;
    }
    textarea.code {
      width: 100%;
      font: 12.5px/1.5 ui-monospace, Menlo, monospace;
      color: var(--s-ink);
      background: color-mix(in srgb, var(--s-ink) 5%, transparent);
      border: 1px solid var(--s-line);
      border-radius: 10px;
      padding: 12px 12px;
    }
    textarea.code.yaml {
      min-height: 55vh;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    /* „Was läuft wann?“ – ein Band je Seite über 24 Stunden */
    .day {
      display: grid;
      grid-template-columns: minmax(60px, max-content) minmax(0, 1fr);
      gap: 6px 10px;
      align-items: center;
      font-size: 12px;
    }
    .day span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 140px;
    }
    .day .track {
      position: relative;
      height: 12px;
      border-radius: 6px;
      background: var(--s-line);
    }
    .day .track i {
      position: absolute;
      top: 0;
      bottom: 0;
      border-radius: 6px;
      background: var(--s-acc);
    }
    .day .track i.if {
      background: repeating-linear-gradient(90deg, var(--s-acc) 0 6px, transparent 6px 10px);
    }
    .day .track b {
      position: absolute;
      top: -3px;
      bottom: -3px;
      width: 2px;
      background: var(--s-ink, currentColor);
    }
    .day .hours {
      display: flex;
      justify-content: space-between;
      color: var(--s-mute);
    }
    /* Wiedergabeliste: eigene Bedingung unter dem Eintrag */
    .playlist li .cond {
      grid-column: 1 / -1;
      cursor: default;
    }
    /* Regeln eines Eintrags als kleine Zeile unter dem Namen – antippen öffnet sie */
    .rules-sum {
      display: block;
      margin-top: 3px;
      padding: 0;
      border: 0;
      background: none;
      color: var(--s-acc-ink);
      font: inherit;
      font-size: 12px;
      text-align: left;
      cursor: pointer;
    }
    /* Feste Uhrzeiten: Feld unter dem Eintrag */
    .playlist li .cond.at {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      align-items: center;
      gap: 4px 10px;
      padding-left: 36px;
    }
    .playlist li .cond.at .hint {
      grid-column: 2;
    }
    /* Seiteneditor im Studio */
    .pageview {
      flex: 1;
      min-height: 0;
      overflow: auto;
      padding: 12px 16px 40px;
    }
    .pagehead {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 12px;
    }
  `];
}

define("ambiframe-studio", AmbiframeStudio);
