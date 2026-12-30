// Studio: Einrichtung „Display zuerst“ mit rotem Faden. Jedes Display hat eine eigene Seite mit denselben
// Fragen (Ort & Gerät · Inhalte · Aussehen · Momente · Technik), dazu eine Seite „Alle Displays“ für das Gemeinsame
// (Aussehen für alle, Momente, Seiten-Bibliothek, Fotos & KI). Daneben immer die echte Vorschau.
// Gestalten einer Seite (Raster, Widgets) öffnet den Seiteneditor im Studio. Rückgängig, Speichern, Hinweise der
// Prüfung, eigene Farben, Stile, YAML und der Einrichtungsassistent beim ersten Start gehören ebenfalls hierher.
import { dump, load } from "js-yaml";
import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import "../display/display";
import type { AfDisplay } from "../display/display";
import { errText, lang, locale, t } from "../i18n";
import { keepLive } from "../live";
import { anyIcon, brandMark, iconSvg } from "../icons";
import { THEME_DEFS, lifeOf, motionOf, normalizeTheme } from "../styles";
import { SCENES, isScene, sceneOf } from "../scenes";
import type { AmbiframeConfig, AmbientKind, DisplayConfig, EventConfig, Hass, HassEntity, PageConfig, PlaylistItem, SoundConfig, Weekday, WidgetConfig, HolidayPlace } from "../types";
import { ago, weekdayShort } from "../util";
import { ref } from "lit/directives/ref.js";
import type { AfHolidayPlace } from "../editor/holiday-place";
import { formContext, getPath, type Field } from "../editor/form";
import "../editor/form";
import "../editor/sounds";
import "../editor/page-editor";
import { addFixed, fixedReach, reachText } from "../editor/fixed-tiles";
import "../editor/wizard";
import "../editor/connect";
import { clearProgress, firstSteps, pauseSetup, readProgress, setupPaused, showFirstSteps, type SetupMode } from "../editor/setup-progress";
import { WHEN, applyPage, whenOf, type NewPage } from "../editor/page-recipes";
import "../editor/page-wizard";
import { pageMatches, SEARCH_FROM } from "../editor/page-search";
import { paletteCss, paletteName, palettePicker, sourceOf, type ColorChoice } from "../editor/palette-picker";
import { BEST_READ, RECOMMENDED, pageThumb, styleThumb, styleThumbCss, themeGroups } from "../editor/style-thumb";
import { STRENGTHS, sceneGallery, sceneGalleryCss, sceneLook, sceneTile } from "../editor/scene-gallery";
import "./status-view";
import { allDisplayFields } from "./all-displays";
import { bulkForm, changedValues, MIXED, setEach } from "./bulk-pages";
import { alignOrder, movePage, otherOrder } from "./page-order";
import "./pin-editor";
import "./hidden-photos";
import { TOUCH_KEYS } from "./touch-editor";
import "./gallery-view";
import "./versions-view";
import "./changes-view";
import "./style-compare";
import "./day-view";
import "./stats-view";
import "./bug-report";
import { configChanges, countChanges, type Change } from "./changes";
import { dropDraft, fingerprint, keepDraft, readDraft, type DraftBackup } from "./draft-backup";
import { REPO_URL, starDone, starHint } from "./star-hint";
import type { AfPageEditor } from "../editor/page-editor";
import { DEVICES, SIDE_BY_SIDE, deviceSize } from "../editor/devices";
import type { Note } from "../editor/page-editor";
import { checkHealth, type HealthGo, type PhotoHealth } from "../editor/health";
import { PROFILES, profilePlaylist, usesPhotos } from "../editor/profiles";
import { applyMoment, type NewMoment } from "../editor/moment-recipes";
import { KIND_ICON, KIND_TEXT, momentSentence } from "../editor/moment-text";
import "../editor/moment-wizard";
import { followRenames } from "../family";
import { controlAreas } from "../rooms";
import { AMBIENT_OPTIONS, INFO_LOOK_OPTIONS, colorFields, dashboardsOf, DESIGN_FIELDS, DESIGN_MOMENT_FIELDS, DISPLAY_DESIGN_FIELDS, EVENT_MOTION_FIELDS, HOME_TICKER_FIELDS, MOMENT_ENTER_OPTIONS, NEWS_BAND_FIELDS, PAGE_FIELDS, DISPLAY_PHOTO_FIELDS, FRAME_FIELDS, DISPLAY_OFFLINE_FIELDS, DISPLAY_SOUND_FIELDS, DISPLAY_STREAM_FIELDS, displayFields, displayPresenceFields, NOTIFY_FIELDS, eventFields, LOOK_FIELDS, MOTION_FIELDS, PAGE_MOTION_FIELDS, PHOTO_MOTION_FIELDS, PIN_FIELDS, SHAPE_FIELDS, slug, SUMMARY_FIELDS, TILE_MOTION_FIELDS, TRANSITION_OPTIONS, uniqueId, VOICE_PAGES_FIELDS } from "../editor/schemas";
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

/** Ganze Konfiguration im Entwurf austauschen */
const replaceConfig = (c: AmbiframeConfig, next: AmbiframeConfig): void => {
  for (const k of Object.keys(c)) delete (c as unknown as Record<string, unknown>)[k];
  Object.assign(c, structuredClone(next));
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

type Step = "ort" | "inhalte" | "aussehen" | "bewegung" | "momente" | "laufband" | "steuerung" | "technik";
/** Reiter eines Displays: was es zeigt, wie es aussieht, wann etwas passiert, wo es hängt (Gerät = Ort und Technik) */
const DISPLAY_STEPS: [Step, string, string][] = [
  ["inhalte", "Inhalte", "Was soll es zeigen?"],
  ["aussehen", "Aussehen", "Wie soll es wirken?"],
  ["bewegung", "Bewegung", "Wie lebendig soll es sein?"],
  ["momente", "Momente", "Wann soll etwas passieren?"],
  ["ort", "Gerät", "Wo hängt es, wie wird es bedient?"],
];
const STEP_ICON: Record<Step, string> = {
  inhalte: "mdi:view-carousel-outline",
  aussehen: "mdi:palette-outline",
  bewegung: "mdi:motion-play-outline",
  momente: "mdi:bell-ring-outline",
  ort: "mdi:tablet",
  laufband: "mdi:ticker",
  steuerung: "mdi:lightbulb-outline",
  technik: "mdi:image-multiple-outline",
};
const ALL_STEPS: [Step, string, string][] = [
  ["aussehen", "Aussehen", "Stil, Farben und Schrift aller Displays"],
  ["bewegung", "Bewegung", "Übergänge, Animation, Fotos und Momente an einer Stelle"],
  ["momente", "Momente", "Wenn … dann … – für alle Displays"],
  ["laufband", "Laufbänder", "Was unten durchläuft: Zuhause und Nachrichten"],
  ["inhalte", "Seiten", "Alle Seiten, die Displays zeigen können"],
  ["steuerung", "Bedienung", "Was man an den Displays bedienen darf: Räume, Geräte und Szenen"],
  ["ort", "Gerät", "Bildschirm, Mitteilungen, Nacht, Anwesenheit und Töne aller Displays"],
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
const DISPLAY_DESIGN_KEYS = ["accent", "evening", "fonts", "ambient", "colors", "radius", "card_style", "gap", "css", "cover_colors", "photo_colors", "photo_tint", "type_breathe", "glass", "data_color", "palette", "tone", "motif", "chart_motion", "motion", "ha_theme"];
const ELSEWHERE = new Set(["name", "theme", "mode", "transition.type", "transition.duration", "ticker", "home_ticker", ...TOUCH_KEYS]);
/** Laufbänder je Display – stehen bei den Inhalten */
const TICKER_KEYS = ["home_ticker", "ticker"];
/** Form und Größe der Laufbänder stehen bei ihnen, nicht unter „Aussehen“ */
const isBandLook = (f: Field): boolean => f.key === "design.ticker_look" || f.key === "design.ticker_size";

/** Feinschliff ohne das, was oben schon als Karten/Knöpfe steht (Palette, Animation, Cover-Farben, Kacheln) */
const SHOWN_ABOVE = new Set(["design.palette", "design.tone", "design.motif", "design.ambient.type", "design.ambient.strength", "design.cover_colors", "design.photo_colors", "design.card_style", "design.gap", "design.radius"]);
const notShownAbove = (fields: Field[]): Field[] => fields.filter((f) => !SHOWN_ABOVE.has(f.key));

/** Ziel beim Ziehen mit dem Finger: der Eintrag unter dem Finger, in einer Lücke der nächste, darunter der letzte */
export const dropIndex = (y: number, rows: { top: number; bottom: number }[]): number => {
  if (!rows.length) return 0;
  const at = rows.findIndex((r) => y < r.bottom);
  return at === -1 ? rows.length - 1 : at;
};

/** Lichtstimmungen in Gruppen statt einer langen Liste – die bewegten Bilder stehen in ihrer Galerie */
const AMBIENT_GROUPS: [string, AmbientKind[]][] = [
  ["Ruhig", ["particles", "flow", "hue", "bokeh", "mist", "aurora"]],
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
      p.background?.ambient ? t("eigene Hintergrund-Animation") : "",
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

/**
 * Display mit allen Einstellungen kopieren; Ergebnis: seine Kennung. Was „nur auf diesen Displays“ gilt, gilt auch auf der Kopie.
 * Die Überwachung bleibt weg: Ihre Taste startet das alte Gerät neu, und bis das neue hängt, käme nur „offline“.
 */
export const copyDisplay = (c: AmbiframeConfig, id: string): string => {
  const from = c.displays.find((d) => d.id === id);
  if (!from) return "";
  const names = new Set(c.displays.map((d) => d.name));
  let name = t("{name} (Kopie)", { name: from.name });
  for (let n = 2; names.has(name); n++) name = t("{name} (Kopie {n})", { name: from.name, n });
  const next = uniqueId(slug(name) || "display", ["ambiframe", ...c.displays.map((d) => d.id)]);
  c.displays.splice(c.displays.indexOf(from) + 1, 0, { ...structuredClone(from), id: next, name });
  delete c.displays.find((d) => d.id === next)!.watchdog;
  const walk = (v: unknown): void => {
    if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object")
      for (const [k, x] of Object.entries(v)) {
        if (k === "displays" && Array.isArray(x) && x.includes(id)) x.push(next);
        else walk(x);
      }
  };
  walk({ ...c, displays: undefined });
  c.displays.forEach(walk);
  return next;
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
    setup: { state: true },
    showSteps: { state: true },
    star: { state: true },
    pageIdx: { state: true },
    previewMode: { state: true },
    hoverTheme: { state: true },
    hoverColor: { state: true },
    themeFilter: { state: true },
    look: { state: true },
    openEvent: { state: true },
    dirty: { state: true },
    saving: { state: true },
    status: { state: true },
    narrow: { attribute: false },
    editPage: { state: true },
    pageWizard: { state: true },
    bulk: { state: true },
    bulkEdit: { state: true },
    momentWizard: { state: true },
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
    offer: { state: true },
    changesOpen: { state: true },
    pageQuery: { state: true },
    compareOpen: { state: true },
    dayOpen: { state: true },
    statsOpen: { state: true },
    reportOpen: { state: true },
  };

  hass?: Hass;
  draft?: AmbiframeConfig;
  view: "overview" | "display" | "page" | "status" | "gallery" | "versions" = "overview";
  narrow = false;
  /** Seiteneditor: welche Seite, und wohin „Zurück“ führt */
  editPage = "";
  /** Dialog „Zwei Stile vergleichen“ offen */
  private compareOpen = false;
  /** Dialog „Ein Tag im Zeitraffer“ offen */
  private dayOpen = false;
  /** Dialog „Seitenstatistik“ offen */
  private statsOpen = false;
  /** Dialog „Fehler melden“ offen */
  private reportOpen = false;
  /** Suchtext über der Wiedergabe und der Bibliothek */
  pageQuery = "";
  /** Assistent „Neue Seite“ offen */
  pageWizard = false;
  /** Mehrere Seiten ändern: die gewählten (null = Auswahl aus) und ob das Formular dazu offen ist */
  bulk: string[] | null = null;
  bulkEdit = false;
  momentWizard = false;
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
  /** Display-ID oder ALL für die Seite „Alle Displays“ */
  displayId = "";
  step: Step = "ort";
  /** Offener Einrichtungsassistent: erster Start oder weiteres Display */
  setup: SetupMode | "" = "";
  private showSteps = firstSteps();
  /** Bitte um einen Stern unten in der Übersicht */
  private star = false;
  pageIdx = 0;
  previewMode: "" | "light" | "dark" | "night" = "";
  /** Vorschau-Gerät je Display ("" = frei, wie bisher); "__side" = mehrere nebeneinander */
  private previewDevices = readDevices();
  hoverTheme = "";
  hoverColor?: ColorChoice;
  /** Stil-Auswahl eingrenzen: alle, nur Kachel-Stile oder nur Stile ohne Kacheln */
  themeFilter: "" | "tiles" | "plain" = "";
  openEvent = "";
  dirty = false;
  saving = false;
  status: Record<string, DisplayStatus> = {};
  private saved = "";
  /** Wie der Server den gespeicherten Stand zurückgibt (geprüft, Vorgaben ergänzt) – kann vom Geschickten abweichen */
  private base = "";
  /** Neuerer Stand vom Server, solange hier ungespeicherte Änderungen offen sind */
  private external = "";
  /** Entwurf vom letzten Mal, der nie gespeichert wurde – wird angeboten, nie still übernommen */
  private offer?: DraftBackup;
  private keepTimer?: number;
  /** Dialog „Änderungen“ offen */
  private changesOpen = false;
  /** Auf dem Server liegt eine neuere Fassung des Studios als die geladene */
  newVersion = false;
  private versionTimer?: number;
  private onVisible = (): void => {
    if (document.hidden) this.keep();
    else void this.checkVersion();
  };

  /** Entwurf jetzt im Browser sichern */
  private keep = (): void => {
    clearTimeout(this.keepTimer);
    this.keepTimer = undefined;
    if (this.dirty && this.draft) keepDraft({ at: Date.now(), user: this.hass?.user?.id ?? "", base: fingerprint(this.base), config: this.draft });
  };

  /** Tab zu oder neu geladen, während etwas offen ist: Der Browser fragt nach */
  private onLeave = (e: BeforeUnloadEvent): void => {
    if (this.dirty) e.preventDefault();
  };

  /**
   * Neuere Fassung auf dem Server? Eine Leiste oben sagt es – Neuladen träfe ganz Home Assistant, das entscheidet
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
  private stopConfig?: () => void;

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
    // HA nimmt die Ansicht nach einer Weile im Hintergrund aus der Seite und setzt dasselbe Element wieder ein: Offene Änderungen bleiben
    if (this.draft && this.dirty) {
      this.watchConfig();
      this.watchLast();
      void this.loadStatus();
    } else void this.load();
    window.addEventListener("keydown", this.onKey);
    window.addEventListener("pointerdown", this.onOutside);
    this.statusTimer = window.setInterval(() => void this.loadStatus(), 15e3);
    // Nach einem Update (HACS) läuft hier sonst die alte Fassung weiter, bis jemand hart neu lädt
    this.versionTimer = window.setInterval(() => void this.checkVersion(), 120e3);
    document.addEventListener("visibilitychange", this.onVisible);
    window.addEventListener("beforeunload", this.onLeave);
    window.addEventListener("pagehide", this.keep);
    void this.checkVersion();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.keep();
    window.removeEventListener("beforeunload", this.onLeave);
    window.removeEventListener("pagehide", this.keep);
    this.fitObserver.disconnect();
    window.removeEventListener("keydown", this.onKey);
    window.removeEventListener("pointerdown", this.onOutside);
    document.removeEventListener("visibilitychange", this.onVisible);
    clearInterval(this.statusTimer);
    clearInterval(this.versionTimer);
    this.stopConfig?.();
    this.stopLast?.();
    this.stopConfig = this.stopLast = undefined;
  }

  /**
   * Änderungen von anderswo (zweites Studio, Handy, YAML-Import): ohne eigene offene Änderungen still übernehmen,
   * sonst merken und vor dem Speichern fragen – damit nichts unbemerkt überschrieben wird.
   */
  private watchConfig(): void {
    if (!this.hass) return;
    this.stopConfig ??= keepLive<{ config: AmbiframeConfig }>(this.hass, (m) => {
      const text = JSON.stringify(m.config);
      // Der Server meldet das eigene Speichern, bevor er es bestätigt
      if (!this.draft || this.saving || text === this.saved || text === this.base) return;
      if (!this.dirty) {
        this.saved = this.base = text;
        this.draft = structuredClone(m.config);
        this.history = [];
        this.future = [];
        this.syncUndo();
        this.showNote({ kind: "ok", text: t("Anderswo geändert – neuer Stand übernommen.") });
      } else {
        this.external = text;
        this.showNote({ kind: "error", text: t("Inzwischen anderswo gespeichert. „Verwerfen“ lädt den neuen Stand, „Speichern“ überschreibt ihn.") });
      }
    }, { type: "ambiframe/config/subscribe" });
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
  private stopLast?: () => void;

  private watchLast(): void {
    if (!this.hass) return;
    this.stopLast ??= keepLive<{ last?: Record<string, number> }>(this.hass, (m) => {
      this.momentLast = m.last ?? {};
      this.requestUpdate();
    }, { type: "ambiframe/history/subscribe" });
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
              : t("Das hat nicht geklappt: {error}", { error: errText(err) }),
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
    this.saved = this.base = JSON.stringify(config);
    this.draft = structuredClone(config);
    const kept = readDraft(hass.user?.id ?? "");
    this.offer = kept && configChanges(config, kept.config).length ? kept : undefined;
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
    if (config.setup_complete === false && !setupPaused()) this.setup = "first";
    // Direkt auf ein Display und einen Schritt springen: ?studio=<display|__all>&step=<schritt>
    const q = new URLSearchParams(location.search);
    const target = q.get("studio");
    if (target && (target === ALL || config.displays.some((d) => d.id === target)) && this.view === "overview") {
      this.openDisplay(target);
      const step = q.get("step") as Step | null;
      if (step) this.goStep(step);
    }
    void hass
      .callWS<{ pipelines: { id: string; name: string }[] }>({ type: "assist_pipeline/pipeline/list" })
      .then((r) => ((formContext.pipelines = [formContext.pipelines[0], ...r.pipelines.map((p) => [p.id, p.name] as [string, string])]), this.requestUpdate()))
      .catch(() => undefined); // kein Sprachassistent eingerichtet
    if (this.view === "overview") void starHint(hass).then((on) => (this.star = on));
    await this.loadStatus();
  }

  /** „Verwerfen“: zurück zum gespeicherten Stand, auch die Sicherung im Browser ist dann weg */
  private discard(): void {
    dropDraft();
    this.changesOpen = false;
    void this.load();
  }

  /** Entwurf vom letzten Mal weiterbearbeiten – rückgängig zu machen, gespeichert wird erst mit „Speichern“ */
  private resume(kept: DraftBackup): void {
    this.mutate((c) => replaceConfig(c, kept.config));
    // Wurde seitdem gespeichert, fragt „Speichern“ wie immer noch einmal nach
    if (kept.base !== fingerprint(this.base)) this.external = this.base;
    this.offer = undefined;
  }

  private changeList: { draft?: AmbiframeConfig; saved?: string; list: Change[] } = { list: [] };
  /** Änderungen gegenüber dem gespeicherten Stand – nur neu gerechnet, wenn sich etwas davon ändert */
  private changes(): Change[] {
    const saved = this.external || this.saved;
    if (this.changeList.draft !== this.draft || this.changeList.saved !== saved) this.changeList = { draft: this.draft, saved, list: configChanges(JSON.parse(saved) as AmbiframeConfig, this.draft!, this.hass) };
    return this.changeList.list;
  }

  private goToChange(go: NonNullable<Change["go"]>): void {
    this.changesOpen = false;
    if (go.page) return this.openPage(go.page, go.tile);
    if (go.event) return this.goTo({ tab: "ereignisse", eventId: go.event });
    this.openDisplay(go.display ?? ALL);
    if (go.step) this.goStep(go.step as Step);
  }

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has("draft") || changed.has("dirty")) {
      if (this.dirty) this.keepTimer ??= window.setTimeout(this.keep, 1000);
      else if (changed.get("dirty")) {
        // gespeichert, verworfen oder alles rückgängig gemacht
        clearTimeout(this.keepTimer);
        this.keepTimer = undefined;
        dropDraft();
      }
    }
    if (changed.has("hass") && !this.draft && this.hass) void this.load();
    if (this.draft) {
      formContext.displays = this.draft.displays.map((x) => [x.id, x.name] as [string, string]);
      formContext.pages = this.draft.pages.map((x) => [x.id, x.name] as [string, string]);
      formContext.holidays = this.draft.holidays;
      formContext.voicePages = !!this.draft.voice_pages;
      formContext.theme = this.previewDisplay?.theme ?? this.draft.design.theme;
      formContext.mode = this.lookMode;
      const look = { ...this.draft.design, ...this.previewDisplay?.design };
      formContext.colors = sourceOf(look.palette, formContext.theme, formContext.mode, look.tone);
    }
    if (changed.has("hass")) {
      formContext.dashboards = dashboardsOf(this.hass);
      formContext.apps = Object.keys(this.hass?.services?.notify ?? {}).filter((s) => s.startsWith("mobile_app_")).sort().map((s) => [s, s.slice(11).replace(/_/g, " ")]);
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
    this.mutate((c) => replaceConfig(c, config), "restore-version");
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

  /** Alle Einstellungen dieser Ansicht mit ihrem Schritt */
  settingsIndex(): { step: Step; label: string; key: string }[] {
    const c = this.draft!;
    const of = (step: Step, fields: Field[]) =>
      fields.filter((f) => f.label).map((f) => ({ step, label: t(f.label), key: f.key, help: f.help ? t(f.help) : "" }));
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
          ...of("technik", c.pages.some((p) => p.background?.type === "photo") ? FRAME_FIELDS : []),
          ...of("technik", SUMMARY_FIELDS),
          ...of("steuerung", [...VOICE_PAGES_FIELDS, ...PIN_FIELDS, ...allDisplayFields(c).touch]),
          ...of("laufband", allDisplayFields(c).tickers),
          ...allDisplayFields(c).device.flatMap(([, fields]) => of("ort", fields)),
        ]
      : [
          ...of("inhalte", displayFields(c).filter((f) => f.key.startsWith("night.") || TICKER_KEYS.includes(f.key))),
          ...of("inhalte", DISPLAY_DESIGN_FIELDS.filter(isBandLook)),
          ...of("aussehen", notShownAbove(DISPLAY_DESIGN_FIELDS.filter((f) => f.key !== "design.css" && !isBandLook(f) && !isMoveKey(f.key)))),
          ...of("bewegung", [...notShownAbove(DISPLAY_DESIGN_FIELDS.filter((f) => f.key.startsWith("design.ambient"))), ...this.displayMotionFields(c)]),
          ...of("bewegung", PHOTO_MOTION_FIELDS),
          ...of("bewegung", DESIGN_MOMENT_FIELDS),
          ...of("momente", eventFields(c).filter((f) => !["name", "enabled", "kind"].includes(f.key))),
          ...of("technik", displayFields(c).filter((f) => TOUCH_KEYS.includes(f.key))),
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

  /** Offene Gruppen. Alle Einstellungen sind von Anfang an zu sehen; zu sind nur Listen, die sie je Seite oder Moment wiederholen */
  openFolds = new Set(["look:color", "look:tiles", "look:type", "look:photos", "look:own", "look:presets", "look:transition", "look:motion", "look:ambient", "move:photos", "move:moments", "momente:notify"]);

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

  /** Orte, die keine einzelne Einstellung sind, aber gesucht werden – mit den Wörtern, unter denen man sie vermutet */
  private places(): { step: Step; label: string; key: string; help: string }[] {
    return [
      { step: "inhalte", label: t("Seite bearbeiten – Kacheln anordnen und einstellen"), key: "page-edit", help: t("Dashboard, Widgets, Layout, Inhalt, Seiten gestalten") },
      { step: "inhalte", label: t("Feste Kachel auf allen Seiten"), key: "fixed", help: t("Uhr, Datum oder Wetter immer sichtbar, Sperrfläche") },
      { step: "inhalte", label: t("Reihenfolge der Seiten"), key: "order", help: t("Sortieren, verschieben, nach oben, nach unten, auf allen Displays gleich") },
      { step: "inhalte", label: t("Mehrere Seiten auf einmal ändern"), key: "bulk", help: t("Auswahl, alle Seiten, Dauer, Hintergrund, Übergang, Stil gemeinsam einstellen") },
      { step: "bewegung", label: t("Bewegtes Bild im Hintergrund"), key: "ambient", help: t("Hintergrund-Animation, Stärke, dezent bis deutlich, Papierschnitt, Sternkarte, Formen, Linien") },
      { step: "steuerung", label: t("Räume und Geräte zum Bedienen"), key: "touch", help: t("Dashboard bearbeiten, Licht, Szenen, Skripte, Schalter") },
    ];
  }

  /** Treffer zum Suchtext – jedes Wort in Name oder Hilfetext, höchstens acht */
  settingMatches(): { step: Step; label: string; key: string }[] {
    const q = this.settingQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    const words = q.split(/\s+/);
    return [...this.places(), ...(this.settingsIndex() as { step: Step; label: string; key: string; help: string }[])]
      .filter((e) => words.every((w) => `${e.label} ${e.help}`.toLowerCase().includes(w)))
      .slice(0, 8);
  }

  /** Zum Treffer springen: Schritt öffnen, Feld hervorheben */
  goToSetting(e: { step: Step; key: string }): void {
    if ((e.step === "steuerung" || e.key === "fixed" || e.key === "bulk") && !this.all) this.openDisplay(ALL);
    this.step = !this.all && e.step === "technik" ? "ort" : e.step;
    if (e.key === "bulk") {
      this.bulk = [];
      this.bulkEdit = false;
    }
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

  dragOver?: number;
  private dragFrom?: number;
  /** Ziehen mit der Maus, für beide Seitenlisten: Ziel hervorheben, beim Loslassen dorthin verschieben */
  private mouseDrag = (ev: DragEvent): void => {
    const row = (ev.target as HTMLElement).closest?.<HTMLElement>("li[data-i]");
    const i = row ? Number(row.dataset.i) : undefined;
    if (ev.type === "dragstart") {
      this.dragFrom = i;
      ev.dataTransfer?.setData("text/plain", row?.querySelector(".rowname")?.textContent ?? "");
      return;
    }
    if (this.dragFrom === undefined) return; // eine Datei oder ein Link von anderswo
    ev.preventDefault();
    if (ev.type === "dragover") {
      if (i === undefined || i === this.dragOver) return;
      this.dragOver = i;
    } else {
      const from = this.dragFrom;
      this.dragFrom = this.dragOver = undefined;
      if (ev.type === "drop" && i !== undefined) this.moveRow(from, i);
    }
    this.requestUpdate();
  };

  /** Ziehen per Finger (HTML-Ziehen geht auf Tablets nicht): am Griff fassen, auf einen anderen Eintrag ziehen */
  private touchDrag(ev: PointerEvent, from: number): void {
    if (ev.pointerType === "mouse") return; // Maus: HTML-Ziehen am ganzen Eintrag
    ev.preventDefault();
    const handle = ev.currentTarget as HTMLElement;
    const rows = [...handle.closest("ol")!.children];
    const under = (e: PointerEvent) => dropIndex(e.clientY, rows.map((li) => li.getBoundingClientRect()));
    handle.setPointerCapture?.(ev.pointerId);
    const move = (e: PointerEvent) => {
      const to = under(e);
      // am Rand kommt die nächste Zeile ins Bild – so geht es auch durch lange Listen
      if (to !== from) rows[to + Math.sign(to - from)]?.scrollIntoView?.({ block: "nearest" });
      this.dragOver = to;
      this.requestUpdate();
    };
    const up = (e: PointerEvent) => {
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", up);
      handle.removeEventListener("pointercancel", up);
      const to = e.type === "pointerup" ? under(e) : from;
      this.dragOver = undefined;
      if (to !== from) this.moveRow(from, to);
      else this.requestUpdate();
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", up);
    handle.addEventListener("pointercancel", up);
  }

  private moveRow(from: number, to: number): void {
    if (!this.all) return this.movePlaylist(from, to);
    let moved = false;
    this.mutate((c) => (moved = movePage(c, from, to)));
    if (moved) this.pageIdx = to;
  }

  /** Verschieben im ⋯-Menü. „Ganz nach …“ geht auch, während die Suche Zeilen ausblendet */
  private moveItems(i: number, count: number, seeking: boolean) {
    const last = count - 1;
    return [
      { icon: iconSvg("back", "up"), text: t("Nach oben"), off: seeking || i === 0, run: () => this.moveRow(i, i - 1) },
      { icon: iconSvg("back", "down"), text: t("Nach unten"), off: seeking || i === last, run: () => this.moveRow(i, i + 1) },
      { icon: iconSvg("back", "up"), text: t("Ganz nach oben"), off: i === 0, run: () => this.moveRow(i, 0) },
      { icon: iconSvg("back", "down"), text: t("Ganz nach unten"), off: i === last, run: () => this.moveRow(i, last) },
    ];
  }

  /** Griff zum Sortieren vor der Nummer */
  private grip(i: number, seeking: boolean) {
    return html`<span class="num ${this.findKey === "order" ? "find" : ""}" title=${seeking ? "" : t("Ziehen zum Sortieren")} @pointerdown=${(ev: PointerEvent) => !seeking && this.touchDrag(ev, i)}>${seeking ? nothing : iconSvg("grip")}${i + 1}</span>`;
  }

  movePlaylist(from: number, to: number): void {
    if (!Number.isInteger(from) || from === to) return;
    this.mutateDisplay((d) => {
      if (from < 0 || from >= d.playlist.length || to < 0 || to >= d.playlist.length) return;
      d.playlist.splice(to, 0, ...d.playlist.splice(from, 1));
    });
    this.pageIdx = to;
    this.condOpen = this.rulesOpen = -1; // sonst stünden sie bei einer anderen Seite offen
  }

  private mutateDisplay(fn: (d: DisplayConfig) => void): void {
    this.mutate((c) => {
      const d = c.displays.find((x) => x.id === this.displayId);
      if (d) fn(d);
    });
  }

  /** Speichert den Entwurf; "" = gespeichert, sonst der Grund. `quiet`: der Aufrufer zeigt ihn selbst (Assistent) */
  private async save(quiet = false): Promise<string> {
    if (!this.hass || !this.draft) return t("Home Assistant ist gerade nicht erreichbar.");
    // Unvollständige Momente vorher zeigen statt einer Fehlermeldung vom Server
    const missing = this.draft.events.find(needsTrigger);
    if (missing) {
      const text = t("Beim Moment „{name}“ fehlt noch der Auslöser – bitte unter „Anpassen“ wählen oder den Moment löschen.", { name: missing.name || missing.id });
      if (quiet) return text;
      this.view = "display";
      if (!this.displayId) this.displayId = ALL;
      this.step = "momente";
      this.openEvent = missing.id;
      alert(text);
      return text;
    }
    // Zweimal „Speichern“ statt confirm() – das unterdrücken manche Browser (HA-App, eingebettete Fenster)
    if (this.external && !this.overwrite) {
      this.overwrite = true;
      const text = t("Inzwischen anderswo geändert – noch einmal „Speichern“ überschreibt diese Änderungen.");
      if (!quiet) this.showNote({ kind: "error", text });
      return text;
    }
    this.saving = true;
    try {
      const renamed = this.base ? followRenames(JSON.parse(this.base) as AmbiframeConfig, this.draft) : [];
      // was während des Speicherns geändert wird, ist noch nicht gespeichert
      const sent = JSON.stringify(this.draft);
      const stored = await this.hass.callWS<AmbiframeConfig | undefined>({ type: "ambiframe/config/save", config: this.draft, language: lang(), ...(renamed.length && { renamed }) });
      this.saved = sent;
      this.base = stored?.pages ? JSON.stringify(stored) : sent;
      this.external = "";
      this.overwrite = false;
      this.dirty = JSON.stringify(this.draft) !== sent;
      if (!quiet) this.showNote({ kind: "ok", text: t("Gespeichert – alle Displays zeigen es sofort.") });
      return "";
    } catch (e) {
      const text = t("Speichern fehlgeschlagen: {msg}", { msg: errText(e) });
      if (!quiet) alert(text);
      return text;
    } finally {
      this.saving = false;
    }
  }

  /** Seite gestalten: Seiteneditor im Studio, „Zurück“ führt dorthin, wo man herkam */
  private openPage(page: string, tile?: string): void {
    if (this.view !== "page") this.backView = this.view === "status" || this.view === "gallery" || this.view === "versions" ? "overview" : this.view;
    this.editPage = page;
    this.view = "page";
    if (tile) void this.updateComplete.then(() => this.renderRoot.querySelector<AfPageEditor>("af-page-editor")?.open(tile));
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

  private previewConfig(tryTheme = this.hoverTheme): AmbiframeConfig | undefined {
    const c = this.draft;
    const d = this.previewDisplay;
    if (!c || !d || (!tryTheme && !this.hoverColor && !this.all)) return c;
    const next = structuredClone(c);
    const pd = next.displays.find((x) => x.id === d.id)!;
    // „Alle Displays“: zeigen, wie ein Display ohne eigene Abweichungen aussieht
    if (this.all) {
      delete pd.theme;
      delete pd.mode;
      delete pd.design;
    }
    // Stil nur ansehen (Maus über einer Stil-Karte), noch nicht übernehmen
    if (tryTheme) {
      if (this.all) next.design.theme = tryTheme as AmbiframeConfig["design"]["theme"];
      else pd.theme = tryTheme as DisplayConfig["theme"];
    }
    // Ebenso eine Palette – sie zeigt sich ohne Cover und Foto, die sonst vorgingen
    if (this.hoverColor) Object.assign(this.all ? next.design : (pd.design ??= {}), "palette" in this.hoverColor ? { cover_colors: false, photo_colors: false } : {}, this.hoverColor, "palette" in this.hoverColor && !this.hoverColor.palette ? { palette: "stil" } : {});
    return next;
  }

  private withTheme = (theme: string) => this.previewConfig(theme);

  /** Wie gut eine Seite einen Stil zeigt: Fotoseiten gar nicht, Wetter am besten */
  private styleWeight(id: string): number {
    const p = this.draft?.pages.find((x) => x.id === id);
    const bg = p?.background;
    if (!p || bg?.type === "photo") return 0;
    // „Bewegung“: nur wo die Animation hinter den Kacheln auch zu sehen ist
    if (this.step === "bewegung" && ((bg?.type ?? "none") !== "none" || bg?.weather_art || bg?.ambient)) return 0;
    return p.widgets.some((w) => w.type === "weather" || w.type === "forecast") ? 100 : p.widgets.length;
  }

  /** Seiten der Vorschau: die Bibliothek, sonst die Wiedergabe. Zeigt ein Display nur Fotos, leihen sich „Aussehen“ und „Bewegung“ Seiten mit Inhalt */
  private previewPages(): { page: string }[] {
    const all = (this.draft?.pages ?? []).map((p) => ({ page: p.id }));
    if (this.all && this.step === "inhalte") return all;
    // „Fotos & KI“: die Seiten mit Fotos – dort wirkt, was man einstellt
    const photos = this.all && this.step === "technik" ? (this.draft?.pages ?? []).filter((p) => p.background?.type === "photo") : [];
    if (photos.length) return photos.map((p) => ({ page: p.id }));
    const list = this.previewDisplay?.playlist ?? [];
    if (!["aussehen", "bewegung"].includes(this.step) || list.some((e) => this.styleWeight(e.page))) return list;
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
        <button class="primary" @click=${() => (this.setup = "display")}>+ ${t("Display hinzufügen")}</button>
      </header>
      ${this.renderResume()} ${this.renderFirstSteps()}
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
              <button class="small ghost" aria-label=${`${d.name}: ${t("Kopieren")}`} title=${t("Neues Display mit allen Einstellungen von diesem")} @click=${() => this.duplicateDisplay(d)}>${anyIcon("mdi:content-copy")}${t("Kopieren")}</button>
            </div>
          </article>`;
        })}
      </div>
      ${this.star
        ? html`<p class="star">
            <span>${t("Gefällt dir Ambiframe? Ein Stern auf GitHub hilft anderen, es zu finden.")}</span>
            <a href=${REPO_URL} target="_blank" rel="noopener" @click=${this.dropStar}>${t("Stern geben")}</a>
            <button class="icon" title=${t("Nicht mehr zeigen")} aria-label=${t("Nicht mehr zeigen")} @click=${this.dropStar}>${iconSvg("close")}</button>
          </p>`
        : nothing}
    </div>`;
  }

  private dropStar = (): void => {
    this.star = false;
    void starDone(this.hass!);
  };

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

  /** Schritt wechseln; bei „Aussehen“ und „Bewegung“ zeigt die Vorschau eine Seite mit Inhalt – auf einem Foto unterscheiden sich Stile kaum */
  private goStep(step: Step): void {
    this.step = step;
    this.pageIdx = 0;
    this.bulk = null;
    this.bulkEdit = false;
    if (step === "aussehen" || step === "bewegung") {
      const list = this.previewPages();
      this.pageIdx = list.reduce((best, e, i) => (this.styleWeight(e.page) > this.styleWeight(list[best].page) ? i : best), 0);
    }
    this.renderRoot.querySelector(".content")?.scrollTo?.({ top: 0 });
  }

  private openDisplay(id: string): void {
    this.displayId = id;
    this.view = "display";
    this.goStep(id === ALL ? "aussehen" : "inhalte");
    this.hoverTheme = "";
    this.hoverColor = undefined;
    this.openEvent = "";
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
      ${tv
        ? nothing
        : html`<h2>${t("Was darf man hier?")}</h2>
            <af-touch-editor .hass=${this.hass} .config=${this.draft} .display=${d} .highlight=${this.findKey} .mutate=${(fn: (c: AmbiframeConfig) => void) => this.mutate(fn)} .toAll=${this.openControl}></af-touch-editor>`}
      ${!this.isSaved(d.id)
        ? html`<p class="muted">${t("Nach dem Speichern erscheint hier der QR-Code, mit dem du das Gerät verbindest.")}</p>`
        : html`<div class="howto">
        <b>${t("Gerät verbinden")}</b>
        <af-connect .hass=${this.hass} .displayId=${d.id} .name=${d.name} ?many=${this.draft!.displays.length > 1}>${this.renderCardReload(d)}</af-connect>
      </div>`}
    `;
  }

  /** Nach Rückfrage löschen; bis zum Speichern lässt es sich mit „Rückgängig“ zurückholen */
  /** Kopie anlegen und gleich ihren Namen zeigen */
  private duplicateDisplay(d: DisplayConfig): void {
    let id = "";
    this.mutate((c) => (id = copyDisplay(c, d.id)));
    this.openDisplay(id);
    this.goStep("ort");
    const extra = d.watchdog ? ` ${t("Die Überwachung stellst du für das neue Gerät selbst ein.")}` : "";
    this.showNote({ kind: "ok", text: t("Kopie angelegt – gib ihr einen Namen und speichere.") + extra });
  }

  private deleteDisplay(d: DisplayConfig): void {
    const question = t("„{name}“ löschen? Geräte, die es zeigen, fragen danach, welches Display sie zeigen sollen. Bis zum Speichern lässt sich das rückgängig machen.", { name: d.name });
    if (!confirm(question)) return;
    this.mutate((c) => removeDisplay(c, d.id));
    this.view = "overview";
  }

  /** Geteilte Seite, Stil oder Moment übernehmen (Galerie, Datei, Text) */
  private async importShared(text: string, name?: string): Promise<void> {
    const fail = (err: unknown) => this.showNote({ kind: "error", text: t("Import fehlgeschlagen: {error}", { error: errText(err) }) });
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

  private renderCardReload(d: DisplayConfig) {
    return html`<label class="check" slot="ipad">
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
    </label>`;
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
    const profile = PROFILES.find((p) => p.id === d.profile);
    const at = ((this.pageIdx % Math.max(1, d.playlist.length)) + d.playlist.length) % Math.max(1, d.playlist.length);
    // Beim Suchen fehlen Zeilen dazwischen – sortieren geht dann nicht
    const seeking = d.playlist.length >= SEARCH_FROM && !!this.pageQuery.trim();
    const hit = d.playlist.map((e) => !seeking || pageMatches(this.pageQuery, pageOf(e.page)));
    return html`
      <p class="muted">${t("Die Seiten laufen nacheinander. Antippen zeigt eine Seite in der Vorschau und öffnet ihre Einstellungen, Ziehen ändert die Reihenfolge.")}</p>
      ${d.playlist.length
        ? html`<div class="adder bulkpick"><button aria-haspopup="dialog" @click=${() => (this.dayOpen = true)}>${iconSvg("play")} ${t("Ein Tag im Zeitraffer")}</button>
            <button aria-haspopup="dialog" @click=${() => (this.statsOpen = true)}>${iconSvg("chart")} ${t("Seitenstatistik")}</button></div>`
        : nothing}
      ${this.renderPageSearch(d.playlist.length, hit.filter(Boolean).length)}
      <ol class="playlist sort" @dragstart=${this.mouseDrag} @dragover=${this.mouseDrag} @drop=${this.mouseDrag} @dragend=${this.mouseDrag}>
        ${d.playlist.map((e, i) => {
          if (!hit[i]) return nothing;
          const p = pageOf(e.page);
          const when = whenOf(e.show_if);
          return html`<li
            class="${at === i ? "on" : ""} ${this.dragOver === i ? "over" : ""}"
            data-i=${i}
            draggable=${seeking ? "false" : "true"}
            @click=${() => (this.pageIdx = i)}
          >
            ${this.grip(i, seeking)}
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
              <button class="small ghost ${this.findKey === "page-edit" ? "find" : ""}" aria-label=${`${t("Seite bearbeiten")}: ${p?.name ?? e.page}`} title=${t("Kacheln der Seite anordnen und einstellen")} @click=${() => this.openPage(e.page)}>${t("Seite bearbeiten")}</button>
              ${this.rowMenuFor(`p:${i}`, p?.name ?? e.page, [
                ...this.moveItems(i, d.playlist.length, seeking),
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
              <option value="custom" ?selected=${when === "custom"}>${t("eigene Bedingung …")}</option>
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
            ${this.condOpen === i || (at === i && when === "custom")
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
        <button class="primary" @click=${() => (this.pageWizard = true)}>${iconSvg("plus")} ${t("Seite hinzufügen")}</button>
        ${profile
          ? html`<button class="ghost" @click=${() => this.mutateDisplay((x) => (x.playlist = profilePlaylist(profile, c.pages, usesPhotos(c))))}>
              ${t("Vorschlag für „{name}“ übernehmen", { name: t(profile.name) })}
            </button>`
          : nothing}
        ${d.playlist.length > 1
          ? html`<button class="ghost" @click=${() => (this.openDisplay(ALL), this.goStep("inhalte"), (this.bulk = c.pages.filter((p) => d.playlist.some((e) => e.page === p.id)).map((p) => p.id)))}>${t("Mehrere Seiten auf einmal ändern")}</button>`
          : nothing}
      </div>
      <h2>${t("Laufband")}</h2>
      <p class="muted">
        ${t("Zuhause: {on} von {n} Zeilen an · Nachrichten: {news}", {
          on: (c.design.home_ticker ?? []).filter((l) => l.enabled !== false && (!l.displays?.length || l.displays.includes(d.id))).length,
          n: (c.design.home_ticker ?? []).length,
          news: c.design.news_band?.enabled ? t("an") : t("aus"),
        })}
      </p>
      ${this.form(
        [...TICKER_KEYS.map((k) => displayFields(c).find((f) => f.key === k)!), ...DISPLAY_DESIGN_FIELDS.filter(isBandLook)].filter(Boolean),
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

  /** Suchfeld über einer langen Seitenliste, mit der Zahl der Treffer */
  private renderPageSearch(total: number, hits: number) {
    if (total < SEARCH_FROM) return nothing;
    return html`<div class="pagesearch">
      ${anyIcon("mdi:magnify")}
      <input type="search" placeholder=${t("Seite suchen: Name oder Kachel")} aria-label=${t("Seite suchen: Name oder Kachel")} .value=${this.pageQuery} @input=${(e: Event) => (this.pageQuery = (e.target as HTMLInputElement).value)} />
      <span class="muted" role="status">${this.pageQuery.trim() ? (hits ? t("{n} von {of}", { n: hits, of: total }) : t("Nichts gefunden")) : ""}</span>
    </div>`;
  }

  /** Bibliothek: alle Seiten, wer sie zeigt, neue aus Vorlage */
  private renderLibrary() {
    const c = this.draft!;
    const at = ((this.pageIdx % Math.max(1, c.pages.length)) + c.pages.length) % Math.max(1, c.pages.length);
    if (this.bulk && this.bulkEdit) return this.renderBulk();
    const picked = this.bulk;
    const others = otherOrder(c);
    const usersOf = (p: PageConfig) => c.displays.filter((d) => d.playlist.some((e) => e.page === p.id) || d.night?.page === p.id).map((d) => d.name);
    const seeking = c.pages.length >= SEARCH_FROM && !!this.pageQuery.trim();
    const found = new Set(c.pages.filter((p) => !seeking || pageMatches(this.pageQuery, p, usersOf(p))).map((p) => p.id));
    const pick = (id: string) => (this.bulk = picked!.includes(id) ? picked!.filter((x) => x !== id) : [...picked!, id]);
    return html`
      <p class="muted">${t("Jede Seite gibt es nur einmal – die Displays wählen in „Inhalte“, welche sie zeigen. Ziehen ändert die Reihenfolge auf allen Displays.")}</p>
      ${picked || !others.length
        ? nothing
        : html`<div class="order">
            <p>${t("Andere Reihenfolge als in dieser Liste: {names}.", { names: others.map((d) => d.name).join(", ") })} ${t("Alle angleichen an:")}</p>
            <div class="adder bulkpick">
              ${others.map((d) => html`<button @click=${() => this.mutate((x) => alignOrder(x, d.id))}>${d.name}</button>`)}
              <button @click=${() => this.mutate((x) => alignOrder(x))}>${t("diese Liste")}</button>
            </div>
          </div>`}
      ${picked
        ? html`<div class="adder bulkpick">
            <button ?disabled=${!found.size} @click=${() => (this.bulk = [...new Set([...(seeking ? picked : []), ...found])])}>${seeking ? t("Alle Treffer dazu") : t("Alle")}</button>
            ${c.displays.map((d) => html`<button @click=${() => (this.bulk = c.pages.filter((p) => d.playlist.some((e) => e.page === p.id)).map((p) => p.id))}>${d.name}</button>`)}
            ${c.pages.some((p) => p.background?.type === "photo")
              ? html`<button @click=${() => (this.bulk = c.pages.filter((p) => p.background?.type === "photo").map((p) => p.id))}>${t("Seiten mit Fotos")}</button>`
              : nothing}
            <button @click=${() => (this.bulk = [])}>${t("Keine")}</button>
          </div>`
        : c.pages.length > 1
          ? html`<div class="adder bulkpick"><button @click=${() => (this.bulk = [])}>${t("Mehrere Seiten auf einmal ändern")}</button></div>`
          : nothing}
      ${this.renderPageSearch(c.pages.length, found.size)}
      <ol class="playlist lib ${picked ? "" : "sort"}" @dragstart=${this.mouseDrag} @dragover=${this.mouseDrag} @drop=${this.mouseDrag} @dragend=${this.mouseDrag}>
        ${c.pages.map((p, i) => {
          if (!found.has(p.id)) return nothing;
          if (picked) {
            const on = picked.includes(p.id);
            return html`<li class=${on ? "on" : ""}>
              <label class="pickrow">
                <input type="checkbox" .checked=${on} @change=${() => ((this.pageIdx = i), pick(p.id))} />
                <span class="what"><b>${p.name}</b><span class="types">${this.widgetTags(p)}</span></span>
              </label>
            </li>`;
          }
          const users = usersOf(p);
          return html`<li class="${at === i ? "on" : ""} ${this.dragOver === i ? "over" : ""}" data-i=${i} draggable=${seeking ? "false" : "true"} @click=${() => (this.pageIdx = i)}>
            ${this.grip(i, seeking)}
            <div class="what">
              <button class="rowname" aria-current=${at === i ? "true" : "false"}>${p.name}</button>
              <span class="types">${this.widgetTags(p)}</span>
            </div>
            <span class="muted users">${users.length ? users.join(", ") : t("von keinem Display gezeigt")}</span>
            <span class="btns" @click=${(ev: Event) => ev.stopPropagation()}>
              <button class="small ghost ${this.findKey === "page-edit" ? "find" : ""}" aria-label=${`${t("Seite bearbeiten")}: ${p.name}`} title=${t("Kacheln der Seite anordnen und einstellen")} @click=${() => this.openPage(p.id)}>${t("Seite bearbeiten")}</button>
              ${this.rowMenuFor(`s:${p.id}`, p.name, this.moveItems(i, c.pages.length, seeking))}
            </span>
          </li>`;
        })}
      </ol>
      ${picked
        ? html`<div class="bulkbar">
            <b role="status">${t("Gewählt: {n}", { n: picked.length })}</b>
            <button @click=${() => (this.bulk = null)}>${t("Abbrechen")}</button>
            <button class="primary" ?disabled=${!picked.length} @click=${() => this.openBulk()}>${t("Ändern …")}</button>
          </div>`
        : html`<div class="adder">
              <button class="primary" @click=${() => (this.pageWizard = true)}>${iconSvg("plus")} ${t("Neue Seite")}</button>
            </div>
            ${this.renderFixedTiles()}`}
    `;
  }

  private openBulk(): void {
    this.bulkEdit = true;
    this.pageIdx = Math.max(0, this.draft!.pages.findIndex((p) => this.bulk!.includes(p.id)));
    this.renderRoot.querySelector(".content")?.scrollTo?.({ top: 0 });
  }

  /** Formular für die gewählten Seiten; die Vorschau links zeigt die angetippte davon */
  private renderBulk() {
    const c = this.draft!;
    const pages = c.pages.filter((p) => this.bulk!.includes(p.id));
    return html`
      <div class="adder bulkpick">
        <button @click=${() => (this.bulkEdit = false)}>${iconSvg("back")} ${t("Auswahl")}</button>
        <button @click=${() => ((this.bulk = null), (this.bulkEdit = false))}>${t("Fertig")}</button>
      </div>
      <h2>${t("Gewählte Seiten ändern ({n})", { n: pages.length })}</h2>
      <p class="muted">${t("Nur was du anfasst, ändert sich – auf allen gewählten Seiten. Antippen zeigt eine Seite in der Vorschau.")}</p>
      <div class="adder bulkpick">
        ${pages.map((p) => {
          const i = c.pages.indexOf(p);
          return html`<button class=${this.pageIdx === i ? "on" : ""} aria-pressed=${this.pageIdx === i ? "true" : "false"} @click=${() => (this.pageIdx = i)}>${p.name}</button>`;
        })}
      </div>
      <af-bulk-pages .hass=${this.hass} .config=${c} .ids=${pages.map((p) => p.id)} .mutate=${(fn: (c: AmbiframeConfig) => void, key?: string) => this.mutate(fn, key)}></af-bulk-pages>
    `;
  }

  /** Feste Kacheln: welche es gibt, wo sie stehen, und die vier üblichen zum Anlegen */
  private renderFixedTiles() {
    const c = this.draft!;
    const tiles = c.fixed ?? [];
    const first = c.pages.find((p) => p.palette !== "night" && p.background?.type !== "photo") ?? c.pages[0];
    const add = (type: string) => {
      let id = "";
      this.mutate((d) => (id = addFixed(d, type, this.hass)));
      this.openPage(first.id, id);
    };
    return html`<h2 class=${this.findKey === "fixed" ? "find" : ""}>${t("Feste Kacheln")}</h2>
      <p class="muted">${t("Stehen auf jeder Seite an derselben Stelle und bleiben beim Seitenwechsel ruhig stehen. Im Seiteneditor ist ihr Platz gesperrt; wo schon etwas steht, rückt die Seite zusammen.")}</p>
      ${tiles.length
        ? html`<ol class="playlist lib">
            ${tiles.map((w) => {
              const name = t(WIDGETS[w.type]?.name ?? w.type);
              const where = w.displays?.length ? c.displays.filter((d) => w.displays!.includes(d.id)).map((d) => d.name).join(", ") : t("alle Displays");
              return html`<li>
                <span class="num">${anyIcon(WIDGETS[w.type]?.icon)}</span>
                <div class="what"><button class="rowname" @click=${() => this.openPage(first.id, w.id)}>${name}</button><span class="types muted wrap">${reachText(fixedReach(c, w), c.pages.length)}</span></div>
                <span class="muted users">${where}</span>
                <button class="small ghost" aria-label=${`${t("Bearbeiten")}: ${name}`} @click=${() => this.openPage(first.id, w.id)}>${t("Bearbeiten")}</button>
              </li>`;
            })}
          </ol>`
        : nothing}
      ${first
        ? html`<div class="adder">${["clock", "date", "weather", "infoline"].map((type) => html`<button @click=${() => add(type)}>${iconSvg("plus")} ${t(WIDGETS[type].name)}</button>`)}</div>
            <p class="muted">${t("Jede andere Kachel: auf einer Seite anklicken und „Auf allen Seiten zeigen“ ankreuzen.")}</p>`
        : nothing}`;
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

  /** Neue Seite: Assistent für „Inhalte“ und die Bibliothek (der Seiteneditor hat denselben) */
  private renderPageWizard() {
    if (!this.pageWizard || !this.draft) return nothing;
    const close = () => (this.pageWizard = false);
    return html`<af-page-wizard
      .hass=${this.hass}
      .config=${this.draft}
      .displayId=${this.all ? "" : this.displayId}
      existing
      @page-wizard-close=${close}
      @page-wizard-existing=${(e: CustomEvent<string>) => {
        close();
        this.mutateDisplay((x) => x.playlist.push({ page: e.detail }));
        this.pageIdx = (this.display?.playlist.length ?? 1) - 1;
      }}
      @page-wizard-done=${(e: CustomEvent<{ result: NewPage; edit: boolean }>) => {
        close();
        let id = "";
        this.mutate((c) => (id = applyPage(c, e.detail.result)));
        const at = this.all ? this.draft!.pages.length - 1 : (this.display?.playlist.findIndex((x) => x.page === id) ?? -1);
        if (at >= 0) this.pageIdx = at;
        this.showNote({ kind: "ok", text: t("„{name}“ ist angelegt. Mit „Speichern“ kommt sie aufs Display.", { name: e.detail.result.name }) });
        if (e.detail.edit) this.openPage(id);
      }}
    ></af-page-wizard>`;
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
    const chosen = d?.design?.palette ?? c.design.palette;
    const palette = chosen === "stil" ? undefined : chosen;
    const wish = d?.design?.motif ?? c.design.motif;
    const motif = wish === "dye" ? undefined : wish;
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
      <button class="small ghost compare" aria-haspopup="dialog" @click=${() => ((this.hoverTheme = ""), (this.compareOpen = true))}>${t("Zwei Stile vergleichen")}</button>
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
        [paletteName(palette), cover ? t("passend zum Cover") : "", photoCol ? t("passend zum Foto") : ""].filter(Boolean).join(" · "),
        html`${this.originRow(d?.design?.palette ?? d?.design?.motif ?? d?.design?.cover_colors ?? d?.design?.photo_colors, () =>
          this.mutateDisplay((x) => (delete x.design?.palette, delete x.design?.tone, delete x.design?.motif, delete x.design?.cover_colors, delete x.design?.photo_colors)),
        )}
          ${palettePicker({
            theme,
            mode: this.lookMode,
            value: { palette, tone: d?.design?.tone ?? c.design.tone, cover_colors: cover, photo_colors: photoCol, motif },
            // „wie entworfen“ nur hier, obwohl alle Displays eine Palette bzw. ein anderes Bild haben
            set: (x) =>
              this.setDesigns({
                ...x,
                ...("palette" in x && !x.palette && d && c.design.palette ? { palette: "stil" } : {}),
                ...("motif" in x && !x.motif && d && c.design.motif ? { motif: "dye" } : {}),
              }),
            peek: (x) => (this.hoverColor = x),
          })}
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
          <p class="muted">${t("Wie die Karten der Kacheln aussehen – einzelne Kacheln stellst du beim Bearbeiten einer Seite ein.")}</p>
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
      ${this.fold("look:own", "Eigene Farben und CSS", (d ?? c).design?.colors || (d ?? c).design?.css ? t("eigene Farben gesetzt") : t("keine"), this.renderOwnColors())}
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
      this.look = { error: errText(e) };
    }
  }

  private applyLook(): void {
    const l = this.look;
    if (!l?.theme) return;
    const c = this.draft!;
    const d = this.all ? undefined : this.display;
    this.setTop("theme", l.theme);
    this.setDesign("accent", l.accent);
    this.setDesign("ambient", { ...((this.all ? c.design.ambient : d?.design?.ambient) ?? {}), type: !l.ambient || l.ambient === "none" ? "signature" : (l.ambient as AmbientKind) });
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
              <b>${t(THEME_DEFS.find((x) => x.id === l.theme)?.name ?? l.theme)}</b> · ${t(ambientName(!l.ambient || l.ambient === "none" ? "signature" : l.ambient))}
              ${l.reason ? html`<small>${l.reason}</small>` : nothing}
            </div>
            <button class="small" @click=${() => this.applyLook()}>${t("Übernehmen")}</button>
            <button class="small ghost" @click=${() => (this.look = undefined)}>✕</button>
          </div>`
        : nothing}
    </div>`;
  }

  /* ───────── Bewegung: alles, was sich bewegt, an einer Stelle ───────── */

  /** Zuletzt gewählte Hintergrund-Animation: Aus- und wieder Einschalten bringt sie zurück */
  private lastAmbient?: AmbientKind;

  private renderBewegung() {
    const c = this.draft!;
    const d = this.all ? undefined : this.display;
    const own = (this.all ? c.design.ambient : d?.design?.ambient) ?? {};
    const chosen = d?.design?.ambient?.type ?? c.design.ambient?.type ?? "signature";
    const strength = d?.design?.ambient?.strength ?? c.design.ambient?.strength ?? 1;
    const set = (type: AmbientKind) => this.setDesign("ambient", { ...own, type });
    const theme = d?.theme ?? c.design.theme;
    const mode = this.lookMode;
    const life = lifeOf(theme);
    const mine = (d?.design?.motif ?? c.design.motif) === "none" ? undefined : sceneOf(theme);
    // Ohne eigenes Bild zeigt „passend zum Stil“ die Signatur
    const amb = chosen === "scene" && !mine ? "signature" : chosen;
    // abgeschaffte Effekte stehen in alten Konfigs, zeigen aber nichts – also „Aus“
    const on = AMBIENT_OPTIONS.some(([id]) => id === amb && id !== "none");
    const picture = isScene(amb) ? amb : amb === "scene" ? mine : undefined;
    const still = motionOf({ ...c.design, ...d?.design, theme }, undefined, theme).idle === "off";
    const design = { ...c.design, ...d?.design };
    const look = sceneLook(theme, mode, sourceOf(design.palette, theme, mode, design.tone));
    return html`
      <p class="muted">${t("Seitenwechsel, Zahlen, Hintergrund, Fotos und Momente – alles, was sich bewegt, an einer Stelle. Die Vorschau spielt jede Wahl gleich ab.")}</p>
      <label class="bg-life" data-key="ambient">
        <span class="switch"><input type="checkbox" .checked=${on} @change=${(e: Event) => {
          if ((e.target as HTMLInputElement).checked) return set(this.lastAmbient ?? "signature");
          this.lastAmbient = chosen;
          set("none");
        }} /><span></span></span>
        <span class="txt"
          ><b>${t("Hintergrund-Animation")}</b>
          <small>${!on ? t("Aus – der Hintergrund steht still.") : picture ? t(SCENES[picture][1]) : amb !== "signature" ? t(ambientName(amb)) : life ? t(life.hint) : t("Dieser Stil bleibt ganz still.")}</small></span
        >
      </label>
      ${life
        ? html`${this.originRow(d?.design?.ambient, () => this.mutateDisplay((x) => delete x.design?.ambient))}
            ${on && still ? html`<p class="hint">${t("Steht gerade still, weil unter Stimmung „Still“ oder „Stillstehen“ gewählt ist.")}</p>` : nothing}
            <div class="scns" style=${look}>
              <button type="button" class="scn ${amb === "signature" ? "on" : ""}" aria-pressed=${amb === "signature" ? "true" : "false"} title=${t(life.hint)} @click=${() => set("signature")}>
                <span class="scn-pic lit" aria-hidden="true"></span><b>${t("Signatur des Stils")}</b><small>${t("Leises Licht, kaum zu merken")}</small>
              </button>
              ${mine ? sceneTile(mine, amb === "scene", () => set("scene"), mode, t("Passend zum Stil"), t("{name} – wechselt mit dem Stil", { name: t(SCENES[mine][0]) }), strength) : nothing}
              ${isScene(amb) ? sceneTile(amb, true, () => set(amb), mode, undefined, t("Bleibt bei jedem Stil"), strength) : nothing}
            </div>
            <div class="group" data-key="design.ambient.strength">
              <span class="glabel">${t("Wie deutlich?")}</span>
              <div class="seg">${STRENGTHS.map(([n, name]) => html`<button class=${strength === n ? "on" : ""} aria-pressed=${strength === n ? "true" : "false"} @click=${() => this.setDesign("ambient", { ...own, strength: n })}>${t(name)}</button>`)}</div>
              <p class="muted small">${t("Jede Stufe bewegt sich deutlich weiter und schneller als die davor.")}</p>
            </div>
            ${this.fold("look:scenes", "Alle bewegten Bilder", t("{n} Bilder, jedes in den Farben deines Stils", { n: Object.keys(SCENES).length }), () => html`<div style=${look}>${sceneGallery(amb, set, mode)}</div>`)}
            ${this.fold(
              "look:ambient",
              "Lichtstimmung, Tempo und Farbe",
              picture || amb === "signature" ? "" : t(ambientName(amb)),
              html`<p class="muted">${t("Nachts automatisch aus. Je Seite änderbar.")}</p>
                ${AMBIENT_GROUPS.map(
                  ([group, kinds]) => html`<div class="group">
                    <span class="glabel">${t(group)}</span>
                    <div class="chips">${kinds.map((k) => html`<button class="chip ${amb === k ? "on" : ""}" @click=${() => set(k)}>${t(ambientName(k))}</button>`)}</div>
                  </div>`,
                )}
                ${this.lookForm("ambient")}`,
            )}`
        : nothing}
      ${this.renderMotion()}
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
        ? this.fold("move:events", "Je Moment", String(c.events.length), () => html`<div class="motion-list">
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
          </div>`)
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
            <button class="small ghost" @click=${() => this.openPage(p.id)}>${t("Seite bearbeiten")}</button>`,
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
    this.setDesigns({ [key]: value });
  }

  private setDesigns(change: object): void {
    const apply = (design: Record<string, unknown>) => {
      for (const [key, value] of Object.entries(change))
        if (value === undefined) delete design[key];
        else design[key] = value;
    };
    if (this.all) this.forAll(Object.keys(change), (c) => apply(c.design as Record<string, unknown>));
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
    return html`<details open>
        <summary>${t("Eigene Farben · Dunkel")}</summary>
        ${this.form(colorFields("dark"), target, set)}
      </details>
      <details open>
        <summary>${t("Eigene Farben · Hell")}</summary>
        ${this.form(colorFields("light"), target, set)}
      </details>
      ${own
        ? html`<p><button class="small ghost" @click=${() => (d ? this.mutateDisplay((x) => delete x.design?.colors) : this.mutate((cc) => delete cc.design.colors))}>
            ${t("Eigene Farben zurücksetzen")}
          </button></p>`
        : nothing}
      <details open>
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
        this.showNote({ kind: "error", text: t("Import fehlgeschlagen: {error}", { error: errText(err) }) });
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

  /** Die ganze Konfiguration als YAML – ansehen, ändern, übernehmen (Technik für alle) */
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
      this.summaryNote = t("Fertig: „{headline}“", { headline: s.headline });
    } catch (err) {
      this.summaryNote = errText(err);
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
      ${this.formAll(allDisplayFields(c).tickers.filter((f) => f.key === "home_ticker"))}
      ${this.form(HOME_TICKER_FIELDS, c, set)}
      <h2>${t("Nachrichten-Laufband")}</h2>
      ${this.form(NEWS_BAND_FIELDS, c, set)}
      ${c.design.news_band?.enabled ? this.formAll(allDisplayFields(c).tickers.filter((f) => f.key === "ticker")) : nothing}
      <h2>${t("Auf welchen Seiten")}</h2>
      <p class="muted">${t("Für jede Seite einzeln – z. B. keine Laufbänder über Webcams, Fotos oder Videos. Dieselbe Einstellung steht auch bei der Seite selbst.")}</p>
      ${this.form(
        c.pages.map((p) => ({ ...PAGE_FIELDS.find((f) => f.key === "tickers")!, key: p.id, label: p.name, help: undefined }) as Field),
        Object.fromEntries(c.pages.map((p) => [p.id, p.tickers])),
        (v) =>
          this.mutate((cc) => {
            for (const p of cc.pages) {
              if (v[p.id]) p.tickers = v[p.id];
              else delete p.tickers;
            }
          }),
      )}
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
      <div class="adder">
        <button class="primary" @click=${() => (this.momentWizard = true)}>${iconSvg("plus")} ${t("Neuer Moment")}</button>
      </div>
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

  /** Ein Moment als Satz: Wenn … dann … */
  private sentence(ev: EventConfig, short = false): string {
    return momentSentence(this.hass, ev, this.draft?.pages, short);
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
    return [`${n.duration ?? 30} s`, t(INFO_LOOK_OPTIONS.find(([id]) => id === n.layout)?.[1] ?? "wie alle Momente"), where].join(" · ");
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

  /** Neuer Moment: Assistent – aussuchen, anpassen, ansehen */
  private renderMomentWizard() {
    if (!this.momentWizard || !this.draft) return nothing;
    const close = () => (this.momentWizard = false);
    return html`<af-moment-wizard
      .hass=${this.hass}
      .config=${this.draft}
      .displayId=${this.all ? "" : this.displayId}
      @moment-wizard-close=${close}
      @moment-wizard-done=${(e: CustomEvent<{ result: NewMoment; edit: boolean }>) => {
        close();
        let id = "";
        this.mutate((c) => (id = applyMoment(c, e.detail.result)));
        this.openEvent = e.detail.edit ? id : "";
        this.momentTab = "wann";
        this.showNote({ kind: "ok", text: t("„{name}“ ist angelegt. Mit „Speichern“ kommt der Moment auf deine Displays.", { name: e.detail.result.event.name || e.detail.result.event.title }) });
        // Er steht ganz unten in der Liste
        void this.updateComplete.then(() => {
          const row = [...this.renderRoot.querySelectorAll<HTMLElement>(".moments > .moment")].pop();
          row?.scrollIntoView?.({ block: e.detail.edit ? "start" : "center" });
          row?.querySelector<HTMLElement>(".btns button")?.focus({ preventScroll: true });
        });
      }}
    ></af-moment-wizard>`;
  }

  /* ───────── Technik (Display) bzw. Fotos & KI (alle) ───────── */

  /** Alle Seiten mit Fotos als Hintergrund: Anordnung, Rahmen, Ken Burns … – dieselben Felder wie in der Seite selbst */
  private renderFrames() {
    const pages = this.draft!.pages.filter((p) => p.background?.type === "photo");
    if (!pages.length) return html`<p class="muted">${t("Noch keine Seite zeigt Fotos. Lege unter „Seiten“ eine mit der Vorlage „Bilderrahmen“ an.")}</p>`;
    return pages.map(
      (p) => html`${pages.length > 1 ? html`<h4>${p.name}</h4>` : nothing}
        ${this.form(FRAME_FIELDS, p, (v) =>
          this.mutate((c) => {
            const page = c.pages.find((x) => x.id === p.id);
            if (page) Object.assign(page, v, { widgets: page.widgets, id: page.id });
          }),
        )}`,
    );
  }

  private renderTechnik() {
    const c = this.draft!;
    if (this.all)
      return html`
        <details open><summary>${t("Fotos")}</summary>${this.form(DESIGN_FIELDS, c, (v) => this.mutate((cc) => (cc.photos = (v as AmbiframeConfig).photos)))}<af-hidden-photos .hass=${this.hass} .config=${c}></af-hidden-photos></details>
        <details open><summary>${t("Bilderrahmen")}</summary>${this.renderFrames()}</details>
        <details open>
          <summary>${t("KI-Zusammenfassung")}</summary>
          ${this.form(SUMMARY_FIELDS, c, (v) => this.mutate((cc) => (cc.summary = (v as AmbiframeConfig).summary)))}
          ${c.summary?.enabled
            ? html`<p><button class="small ghost" @click=${() => void this.generateSummary()}>${t("Jetzt erstellen")}</button> <span class="muted">${this.summaryNote}</span></p>`
            : nothing}
        </details>
        <details><summary>${t("Für Fortgeschrittene: YAML")}</summary>${this.renderYaml()}</details>
      `;
    const d = this.display!;
    return html`
      <p class="muted">${t("Einmal einrichten und vergessen: Bedienung, Neustart, Ton und Videostream.")}</p>
      <details open><summary>${t("Display")}</summary>${this.form(displayFields(c).filter((f) => !ELSEWHERE.has(f.key) && !f.key.startsWith("night.")), d, (v) => this.replaceDisplay(v))}</details>
      <details open><summary>${t("Anwesenheit und Helligkeit")}</summary>${this.form(displayPresenceFields(c), d, (v) => this.replaceDisplay(v))}</details>
      <details open><summary>${t("Ohne Verbindung")}</summary>${this.form(DISPLAY_OFFLINE_FIELDS, d, (v) => this.replaceDisplay(v))}</details>
      <details open><summary>${t("Töne")}</summary>${this.form(DISPLAY_SOUND_FIELDS, d, (v) => this.replaceDisplay(v))}</details>
      <details open><summary>${t("Videostream")}</summary>${this.form(DISPLAY_STREAM_FIELDS, d, (v) => this.replaceDisplay(v))}</details>
    `;
  }

  /** Reiter „Gerät“ für alle Displays zusammen */
  private renderAllDevices() {
    return html`
      <p class="muted">${t("Eine Änderung hier gilt für alle vorhandenen Displays. Wo sie sich unterscheiden, steht „verschieden“, bis du etwas auswählst.")}</p>
      ${allDisplayFields(this.draft!).device.map(([name, fields]) => html`<details open><summary>${t(name)}</summary>${this.formAll(fields)}</details>`)}
      <p class="muted">${t("Raum, Neustart-Taste, HA-App, Dashboard in Fully und Videostream gehören zu einem bestimmten Gerät. Sie stehen beim einzelnen Display unter Gerät.")}</p>
    `;
  }

  /** Ein Formular über alle Displays – geschrieben wird nur, was man anfasst */
  private formAll(own: Field[]) {
    const { fields, value } = bulkForm(this.draft!.displays, own, "Gilt für {n} der {of} Displays.");
    return this.form(fields, value, (v) => {
      for (const [key, x] of changedValues(fields, value, v)) {
        const f = own.find((o) => o.key === key);
        if (f && x !== MIXED) this.mutate((c) => (c.displays = setEach(c.displays, f, x)), `all:${key}`);
      }
    });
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
    const all = this.all ? ALL_STEPS : DISPLAY_STEPS;
    // „Technik“ eines Displays liegt im Reiter „Gerät“
    const step: Step = !this.all && this.step === "technik" ? "ort" : this.step;
    const idx = Math.max(0, all.findIndex(([s]) => s === step));
    const body =
      step === "ort" && d
        ? html`${this.renderOrt(d)}
              <h2>${t("Technik")}</h2>
              ${this.renderTechnik()}
              <div class="display-end">
              <button class="ghost" @click=${() => this.duplicateDisplay(d)}>${anyIcon("mdi:content-copy")}<span>${t("Display kopieren")}</span></button>
              <button class="ghost danger delete-display" @click=${() => this.deleteDisplay(d)}>${anyIcon("mdi:delete-outline")}<span>${t("Display löschen …")}</span></button>
              </div>`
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
                : step === "steuerung"
                ? html`<af-touch-editor .hass=${this.hass} .config=${this.draft} .highlight=${this.findKey} .mutate=${(fn: (c: AmbiframeConfig) => void) => this.mutate(fn)}></af-touch-editor>
                    <h2>${t("So reagieren die Displays")}</h2>
                    ${this.formAll(allDisplayFields(this.draft!).touch)}
                    <af-pin-editor .hass=${this.hass} .config=${this.draft} .highlight=${this.findKey} .mutate=${(fn: (c: AmbiframeConfig) => void) => this.mutate(fn)}></af-pin-editor>`
                : step === "ort"
                  ? this.renderAllDevices()
                  : this.renderTechnik();
    return html`<div class="workspace ${this.previewHidden ? "nopreview" : ""}">
      <div class="tabs">
        <div class="tablist" role="tablist" aria-label=${this.all ? t("Alle Displays") : d!.name} @keydown=${tabKeys}>
          ${all.map(
            ([s, name, q]) => html`<button
              role="tab"
              id=${`tab-${s}`}
              aria-controls="tabpanel"
              aria-selected=${step === s ? "true" : "false"}
              tabindex=${step === s ? "0" : "-1"}
              class="tab ${step === s ? "on" : ""}"
              title=${t(q)}
              @click=${() => this.goStep(s)}
            >
              ${anyIcon(STEP_ICON[s])}<span>${t(name)}</span>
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
          <p class="lead">${t(all[idx][2])}</p>
          ${body}
        </div>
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

  private openControl = (): void => {
    this.openDisplay(ALL);
    this.goStep("steuerung");
  };

  /** „Zeigen“ bei einem Hinweis: an die passende Stelle im Studio */
  private goTo(go?: HealthGo): void {
    if (!go) return;
    if (go.tab === "seiten" && go.pageId) return this.openPage(go.pageId, go.widgetId);
    if (go.tab === "ereignisse") {
      this.openDisplay(ALL);
      this.step = "momente";
      this.openEvent = go.eventId ?? "";
      return;
    }
    if (go.touch) return this.openControl();
    if (go.tab === "wiedergabe") {
      this.openDisplay(go.displayId ?? this.draft?.displays[0]?.id ?? ALL);
      this.step = "inhalte";
      this.findKey = "";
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
  /** „Später“: in dieser Sitzung nicht noch einmal fragen – es geht jederzeit in der Kachel */
  private placeAsked = false;
  private placeChoice?: HolidayPlace;

  /** Feiertage ohne Land und Region: einmal nachfragen, egal auf welchem Weg die Seite dazukam */
  private renderPlace() {
    const c = this.draft;
    if (!c || c.holidays || this.placeAsked || c.setup_complete === false || !c.pages.some((p) => p.widgets?.some((w) => w.type === "holidays"))) return nothing;
    const close = (save: boolean) => {
      const place = this.renderRoot.querySelector<AfHolidayPlace>("dialog.place af-holiday-place")?.place;
      this.placeAsked = true;
      if (save && place) this.mutate((cc) => (cc.holidays = place));
      this.requestUpdate();
    };
    return html`<dialog class="place" aria-labelledby="place-title" ${ref((el) => el && !(el as HTMLDialogElement).open && queueMicrotask(() => el.isConnected && (el as HTMLDialogElement).showModal?.()))}
      @holiday-place=${(e: CustomEvent<HolidayPlace>) => (e.stopPropagation(), (this.placeChoice = e.detail))} @cancel=${() => close(false)}>
      <h2 id="place-title">${t("Welche Feiertage gelten bei dir?")}</h2>
      <p>${t("Feiertage und Schulferien hängen von Land und Region ab. Du kannst das später in der Kachel „Feiertage“ ändern.")}</p>
      <af-holiday-place .hass=${this.hass} .value=${this.placeChoice}></af-holiday-place>
      <div class="btns"><button class="ghost" @click=${() => close(false)}>${t("Später")}</button><button class="primary" @click=${() => close(true)}>${t("Übernehmen")}</button></div>
    </dialog>`;
  }

  /* ───────── Einrichten ───────── */

  /** Solange der erste Start nicht abgeschlossen ist, richtet der Assistent das vorhandene Display ein, danach immer ein neues */
  private openSetup(): void {
    this.setup = this.draft?.setup_complete === false ? "first" : "display";
  }

  private saveSetup = async (config: AmbiframeConfig): Promise<string> => {
    this.mutate((c) => replaceConfig(c, config));
    const error = await this.save(true);
    // Nicht gespeichert: Entwurf wie vorher, der Assistent bleibt offen
    if (error) {
      this.undo();
      this.future = [];
      this.syncUndo();
    } else pauseSetup(false);
    return error;
  };

  private renderWizard() {
    if (!this.setup || !this.draft) return nothing;
    return html`<af-wizard
      .hass=${this.hass}
      .config=${this.draft}
      .mode=${this.setup}
      .unsaved=${this.dirty}
      .save=${this.saveSetup}
      @wizard-done=${(e: CustomEvent<{ displayId: string; linked: boolean }>) => {
        if (this.setup === "first") {
          showFirstSteps(true);
          this.showSteps = true;
        }
        this.setup = "";
        void this.loadStatus();
        if (this.showSteps || e.detail.linked) return void (this.view = "overview");
        this.openDisplay(e.detail.displayId);
        this.goStep("ort");
      }}
      @wizard-close=${() => {
        if (this.setup === "first") pauseSetup(true);
        this.setup = "";
      }}
    ></af-wizard>`;
  }

  /** Einrichtung zwischendurch geschlossen */
  private renderResume() {
    if (this.setup) return nothing;
    const first = this.draft!.setup_complete === false;
    if (!first && !readProgress("display")) return nothing;
    return html`<section class="setupcard">
      <span class="ic big">${iconSvg("sparkle")}</span>
      <div>
        <h2>${first ? t("Einrichtung fortsetzen") : t("Neues Display fertig einrichten")}</h2>
        <span class="muted">${readProgress(first ? "first" : "display") ? t("Deine Antworten sind noch da. Es dauert nur ein paar Minuten.") : t("Es dauert nur ein paar Minuten.")}</span>
      </div>
      <div class="btns">
        <button class="ghost" @click=${() => this.dropSetup(first)}>${t("Nicht mehr zeigen")}</button>
        <button class="primary" @click=${() => (this.setup = first ? "first" : "display")}>${t("Fortsetzen")}</button>
      </div>
    </section>`;
  }

  private dropSetup(first: boolean): void {
    clearProgress(first ? "first" : "display");
    this.requestUpdate();
    if (!first) return;
    pauseSetup(false);
    const alone = !this.dirty;
    this.mutate((c) => (c.setup_complete = true));
    // Andere offene Änderungen nicht ungefragt mitspeichern
    if (alone) void this.save();
  }

  /** Kurze Liste nach der ersten Einrichtung – erledigt sich von selbst */
  private renderFirstSteps() {
    const c = this.draft!;
    if (!this.showSteps || c.setup_complete === false) return nothing;
    const first = c.displays[0];
    const own = !!(c.photos.icloud || c.photos.google || (c.photos.folder && this.photoHealth?.folder));
    const list: [boolean, string, string, () => void][] = [
      [Object.values(this.status).some((s) => s.online || s.last_seen), t("Gerät verbinden"), t("Tablet, iPad oder Fernseher"), () => (this.openDisplay(first.id), this.goStep("ort"))],
      [own && usesPhotos(c), t("Eigene Fotos zeigen"), t("Aus iCloud, Google Fotos oder Home Assistant"), () => (this.openDisplay(ALL), this.goStep("technik"))],
    ];
    if (c.events.length) list.push([Object.keys(this.momentLast).length > 0, t("Einen Moment ausprobieren"), t("Zum Beispiel die Klingel"), () => (this.openDisplay(ALL), this.goStep("momente"))]);
    if (controlAreas(this.hass).length) list.push([c.displays.some((d) => d.touch === "control"), t("Licht und Heizung antippen"), t("Räume direkt am Display bedienen"), () => (this.openDisplay(first.id), this.goStep("ort"))]);
    const open = list.filter(([done]) => !done).length;
    if (!open) return nothing;
    return html`<section class="firststeps" aria-labelledby="firststeps">
      <header>
        <h2 id="firststeps">${t("Erste Schritte")}</h2>
        <span class="muted">${t("{n} von {all} erledigt", { n: list.length - open, all: list.length })}</span>
        <button class="ghost small" @click=${() => {
          showFirstSteps(false);
          this.showSteps = false;
        }}>${t("Ausblenden")}</button>
      </header>
      <ul>
        ${list.map(
          ([done, name, hint, go]) => html`<li class=${done ? "done" : ""}>
            <button ?disabled=${done} @click=${go}><i aria-hidden="true">${done ? iconSvg("check") : nothing}</i><span><b>${name}</b><small>${done ? t("Erledigt") : hint}</small></span></button>
          </li>`,
        )}
      </ul>
    </section>`;
  }

  /** Seite gestalten: Seitenliste, Raster und Eigenschaften – Änderungen landen im selben Entwurf */
  private renderPageView() {
    const back = this.backView === "display" ? (this.all ? t("Alle Displays") : (this.display?.name ?? t("Zurück"))) : t("Übersicht");
    return html`<div class="pageview">
      <div class="pagehead">
        <button class="back" @click=${() => (this.view = this.backView)}>${iconSvg("back")} ${back}</button>
        <span class="muted">${t("Seite bearbeiten – Kacheln anordnen und einstellen")}</span>
      </div>
      <af-page-editor
        .hass=${this.hass}
        .config=${this.draft}
        .pageId=${this.editPage}
        .displayId=${(this.all ? this.draft?.displays[0]?.id : this.displayId) ?? ""}
        @change=${(e: CustomEvent<{ fn: (c: AmbiframeConfig) => void; coalesce: string }>) => this.mutate(e.detail.fn, e.detail.coalesce)}
        @change-end=${() => (this.coalesceKey = "")}
        @note=${(e: CustomEvent<Note>) => this.showNote(e.detail)}
      ></af-page-editor>
    </div>`;
  }

  private changesLabel(): string {
    const n = countChanges(this.changes());
    return n === 1 ? t("1 Änderung") : n ? t("{n} Änderungen", { n }) : t("Änderungen");
  }

  /** Leiste unter dem Kopf: Beim letzten Mal ist etwas ungespeichert geblieben */
  private renderOffer(kept: DraftBackup) {
    const when = new Date(kept.at).toLocaleString(locale(), { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
    return html`<div class="offer" role="status">
      ${anyIcon("mdi:content-save-alert-outline")}
      <span><b>${t("Nicht gespeicherte Änderungen gefunden")}</b> ${t("Stand: {when}.", { when })}${kept.base !== fingerprint(this.base) ? ` ${t("Seitdem wurde anderswo gespeichert.")}` : ""}</span>
      <button class="ghost" @click=${() => (dropDraft(), (this.offer = undefined))}>${t("Verwerfen")}</button>
      <button class="primary" @click=${() => this.resume(kept)}>${t("Weitermachen")}</button>
    </div>`;
  }

  render() {
    if (!this.draft) return html`<div class="loading">${t("Lädt …")}</div>`;
    // auf einer Seite, die aus einem Display geöffnet wurde, bleibt das Display im Wechsler gewählt
    const inDisplay = this.view === "display" || (this.view === "page" && this.backView === "display");
    return html`<div class="app" @holiday-place=${(e: CustomEvent<HolidayPlace>) => this.mutate((c) => (c.holidays = e.detail), "holidays")}>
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
                ${this.dirty ? html`<button role="menuitem" class="phone" @click=${() => (this.changesOpen = true)}>${anyIcon("mdi:format-list-bulleted")}<span>${this.changesLabel()}</span></button>` : nothing}
                <button role="menuitem" @click=${() => this.openSetup()}>${anyIcon("mdi:auto-fix")}<span>${t("Einrichtungsassistent")}</span><small>${t("Ein weiteres Display Schritt für Schritt – vorhandene bleiben, wie sie sind")}</small></button>
                <button role="menuitem" @click=${() => (this.view = "gallery")}>${anyIcon("mdi:image-multiple-outline")}<span>${t("Galerie")}</span><small>${t("Seiten, Stile und Momente teilen und übernehmen")}</small></button>
                <button role="menuitem" @click=${() => (this.view = "status")}>${anyIcon("mdi:heart-pulse")}<span>${t("Zustand")}</span><small>${t("Geräte, Akku, Fehler, Selbstheilung")}</small></button>
                <button role="menuitem" @click=${() => (this.view = "versions")}>${anyIcon("mdi:history")}<span>${t("Verlauf")}</span><small>${t("Frühere Fassungen ansehen und zurückholen")}</small></button>
                <button role="menuitem" @click=${() => (this.reportOpen = true)}>${anyIcon("mdi:bug-outline")}<span>${t("Fehler melden")}</span><small>${t("Fertiger Bericht ohne private Daten")}</small></button>
                ${this.dirty ? html`<button role="menuitem" class="danger" @click=${() => this.discard()}>${anyIcon("mdi:undo-variant")}<span>${t("Verwerfen")}</span><small>${t("Alle ungespeicherten Änderungen zurücknehmen")}</small></button>` : nothing}
              </div>`
            : nothing}
        </span>
        ${this.dirty ? html`<button class="ghost changes" title=${t("Ansehen, was du geändert hast")} aria-haspopup="dialog" @click=${() => (this.changesOpen = true)}>${this.changesLabel()}</button>` : nothing}
        ${this.dirty || this.saving
          ? html`<button class="primary save" ?disabled=${this.saving} @click=${() => this.save()}>${this.saving ? t("Speichert …") : t("Speichern")}</button>`
          : html`<span class="saved" role="status">${iconSvg("check")}<span class="hl">${t("Gespeichert")}</span></span>`}
      </div>
      ${this.note ? html`<div class="note ${this.note.kind}" role=${this.note.kind === "error" ? "alert" : "status"}>
            ${iconSvg(this.note.kind === "error" ? "warning" : "check")}<span>${this.note.text}</span>
            <button class="icon" aria-label=${t("Schließen")} @click=${() => (this.note = null)}>${iconSvg("close")}</button>
          </div>` : nothing}
      ${this.newVersion
        ? html`<div class="offer" role="status">
            ${anyIcon("mdi:update")}
            <span><b>${t("Ambiframe wurde aktualisiert.")}</b> ${t("Dieses Fenster zeigt noch die alte Fassung. Neue Einstellungen fehlen hier.")}</span>
            <button
              class="primary"
              @click=${async () => {
                if (this.dirty) await this.save();
                if (!this.dirty) await this.reloadFresh();
              }}
            >
              ${this.dirty ? t("Speichern und neue Fassung laden") : t("Neue Fassung laden")}
            </button>
          </div>`
        : nothing}
      ${this.offer ? this.renderOffer(this.offer) : nothing}
      ${this.searchOpen ? this.renderSearchOverlay() : nothing}
      ${this.dayOpen && this.display ? html`<af-day-view .hass=${this.hass} .config=${this.draft} display=${this.display.id} @close=${() => (this.dayOpen = false)}></af-day-view>` : nothing}
      ${this.statsOpen && this.display
        ? html`<af-stats-view
            .hass=${this.hass}
            .config=${this.draft}
            display=${this.display.id}
            @open-page=${(e: CustomEvent<string>) => {
              this.statsOpen = false;
              this.openPage(e.detail);
            }}
            @close=${() => (this.statsOpen = false)}
          ></af-stats-view>`
        : nothing}
      ${this.reportOpen ? html`<af-bug-report .hass=${this.hass} @close=${() => (this.reportOpen = false)}></af-bug-report>` : nothing}
      ${this.compareOpen && this.previewDisplay
        ? html`<af-style-compare
            .hass=${this.hass}
            .config=${this.draft}
            .withTheme=${this.withTheme}
            display=${this.previewDisplay.id}
            ?portrait=${!this.all && this.previewDisplay.orientation === "portrait"}
            theme=${normalizeTheme((this.all ? undefined : this.display?.theme) ?? this.draft!.design.theme).theme}
            page=${this.currentPage() ?? ""}
            .mode=${this.previewMode === "light" || this.previewMode === "dark" ? this.previewMode : undefined}
            @close=${() => (this.compareOpen = false)}
            @pick=${(e: CustomEvent<string>) => {
              this.compareOpen = false;
              this.setTop("theme", e.detail);
            }}
          ></af-style-compare>`
        : nothing}
      ${this.changesOpen
        ? html`<af-changes
            .changes=${this.changes()}
            .conflict=${!!this.external}
            @close=${() => (this.changesOpen = false)}
            @go=${(e: CustomEvent<NonNullable<Change["go"]>>) => this.goToChange(e.detail)}
            @discard=${() => this.discard()}
            @save=${() => {
              this.changesOpen = false;
              void this.save();
            }}
          ></af-changes>`
        : nothing}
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
                @report=${() => (this.reportOpen = true)}
              ></af-status-view>`
            : this.renderDisplay()}
      ${this.renderWizard()}
      ${this.renderPageWizard()}${this.renderMomentWizard()}
      ${this.renderPlace()}
    </div>`;
  }

  static styles = [styleThumbCss, paletteCss, sceneGalleryCss, css`
    :host {
      display: block;
      height: 100%;
      /* vererbt sich in alle Rollbereiche und Unterelemente – sonst weiße Leisten im dunklen Studio */
      scrollbar-color: color-mix(in srgb, currentColor 30%, transparent) transparent;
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
    .bar .save,
    .bar .changes {
      min-height: 40px;
      white-space: nowrap;
    }
    .offer {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px 12px;
      padding: 10px 16px;
      border-bottom: 1px solid var(--s-line);
      background: color-mix(in srgb, var(--s-warn) 14%, var(--s-bg));
    }
    .offer span {
      flex: 1 1 260px;
    }
    .offer .ic {
      flex: none;
      width: 22px;
      height: 22px;
      color: var(--s-warn);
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
    /* aus der Suche: hier geht es weiter */
    button.small.find {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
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
    .setupcard {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 16px;
      margin-bottom: 16px;
      padding: 16px 20px;
      border: 1px solid var(--s-acc);
      border-radius: 14px;
      background: color-mix(in srgb, var(--s-acc) 8%, var(--s-card));
    }
    .setupcard > div:not(.btns) {
      flex: 1 1 240px;
    }
    .setupcard .btns {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .setupcard h2,
    .firststeps h2 {
      margin: 0;
      font-size: 17px;
    }
    .firststeps {
      margin-bottom: 16px;
      padding: 16px 20px;
      border: 1px solid var(--s-line);
      border-radius: 14px;
      background: var(--s-card);
    }
    .firststeps header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px 12px;
    }
    .firststeps header .muted {
      flex: 1;
    }
    .firststeps ul {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 4px 16px;
      margin: 8px 0 0;
      padding: 0;
      list-style: none;
    }
    .firststeps li button {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      padding: 8px 0;
      border: 0;
      background: none;
      text-align: left;
    }
    .firststeps li button:disabled {
      opacity: 1;
      cursor: default;
    }
    .firststeps li small {
      display: block;
      color: var(--s-mute);
    }
    .firststeps li i {
      flex: none;
      display: grid;
      place-items: center;
      width: 26px;
      height: 26px;
      border: 2px solid var(--s-line);
      border-radius: 50%;
    }
    .firststeps li.done i {
      border-color: transparent;
      background: var(--s-acc);
      color: var(--s-on-acc);
    }
    .firststeps li.done b {
      font-weight: 400;
      color: var(--s-mute);
    }
    .star {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 0 8px;
      margin: 24px 0 0;
      font-size: 13px;
      text-align: center;
      color: var(--s-mute);
    }
    .star a {
      padding: 8px 0;
      color: inherit;
    }
    .star button {
      border: 0;
      background: none;
      padding: 8px;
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
    }
    .mini af-display {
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
    .howto .check {
      display: flex;
      gap: 8px;
      align-items: flex-start;
      margin-top: 8px;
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
    .pagesearch {
      display: flex;
      align-items: center;
      gap: 10px;
      margin: 0 0 12px;
      padding: 0 14px;
      border: 1px solid var(--s-line);
      border-radius: 12px;
      background: var(--s-card);
    }
    .pagesearch:focus-within {
      border-color: var(--s-acc);
    }
    .pagesearch .ic {
      flex: none;
      width: 18px;
      height: 18px;
      color: var(--s-mute);
    }
    .pagesearch input {
      flex: 1;
      min-width: 0;
      min-height: 44px;
      padding: 0;
      border: 0;
      outline: 0;
      background: none;
    }
    .pagesearch .muted {
      white-space: nowrap;
      font-size: 13px;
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
    .playlist.sort li {
      grid-template-columns: 40px minmax(0, 1fr) auto;
    }
    .playlist.lib.sort li {
      grid-template-columns: 40px minmax(0, 1fr) auto auto;
    }
    .sort .num {
      display: inline-flex;
      align-items: center;
      font-size: 13px;
    }
    .sort .num .ic {
      width: 20px;
      height: 20px;
      margin-left: -4px;
    }
    .sort li:hover .num .ic {
      color: var(--s-ink);
    }
    .order {
      margin: 0 0 16px;
      padding: 12px 14px;
      border: 1px solid var(--s-line);
      border-radius: 12px;
      font-size: 14px;
    }
    .order p {
      margin: 0;
    }
    .order .bulkpick {
      margin: 10px 0 0;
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
    .types.wrap {
      white-space: normal;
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
    .bulkpick {
      margin: 0 0 12px;
    }
    .bulkpick button {
      padding: 6px 12px;
      font-size: 13px;
    }
    .bulkpick .on {
      border-color: var(--s-acc);
    }
    .pickrow {
      grid-column: 1 / -1;
      display: grid;
      grid-template-columns: 28px minmax(0, 1fr);
      gap: 8px;
      align-items: center;
      cursor: pointer;
    }
    .pickrow input {
      width: 18px;
      height: 18px;
      margin: 0 auto;
      accent-color: var(--s-acc);
    }
    /* bleibt beim Blättern durch viele Seiten erreichbar */
    .bulkbar {
      position: sticky;
      bottom: 12px;
      z-index: 2;
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 12px;
      padding: 10px 12px;
      border: 1px solid var(--s-acc);
      border-radius: 14px;
      background: var(--s-card);
      box-shadow: 0 10px 30px #0006;
    }
    .bulkbar b {
      margin-right: auto;
    }
    .adder + .moments {
      margin-top: 16px;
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
    .display-end {
      margin-top: 24px;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .display-end button {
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
    /* Signatur: weiches Licht statt einer Zeichnung */
    .scn-pic.lit {
      background: radial-gradient(60% 70% at 30% 30%, color-mix(in srgb, var(--af-accent) 34%, transparent), transparent), var(--scn-art, none) center / cover, var(--af-bg);
    }
    /* Hintergrund-Animation: ein Schalter, darunter in einem Satz, was man sieht */
    .bg-life {
      display: flex;
      align-items: center;
      gap: 14px;
      margin: 0 0 12px;
      padding: 14px 16px;
      border: 1px solid var(--s-line);
      border-radius: 12px;
      cursor: pointer;
    }
    .bg-life .switch {
      flex: none;
    }
    .bg-life small {
      display: block;
      margin-top: 2px;
      font-size: 14px;
      opacity: 0.72;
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
      .bar .changes,
      .bar .hist.undo,
      .bar .hist.redo {
        display: none;
      }
      .menu button[class].phone {
        display: grid;
      }
      /* Neben „Speichern“ ragte das Menü links aus dem Bild */
      .bar {
        position: relative;
      }
      .bar > .rel {
        position: static;
      }
      .bar > .rel > .menu {
        right: 8px;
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
    dialog.place {
      width: min(460px, calc(100vw - 32px));
      box-sizing: border-box;
      padding: 24px;
      border: 1px solid var(--s-line);
      border-radius: 18px;
      background: var(--s-card);
      color: var(--s-ink);
      box-shadow: 0 24px 70px rgba(0, 0, 0, 0.45);
    }
    dialog.place::backdrop {
      background: rgba(0, 0, 0, 0.45);
    }
    dialog.place h2 {
      margin: 0 0 8px;
      font-size: 20px;
      font-weight: 600;
    }
    dialog.place p {
      margin: 0 0 18px;
      line-height: 1.5;
      color: var(--s-mute);
    }
    dialog.place .btns {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      margin-top: 20px;
    }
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
