// Neue Seite: was es gibt, was der Assistent dazu fragt und was da sein muss, damit die Seite nicht leer bleibt.
// Die Seite selbst baut die Vorlage (PAGE_TEMPLATES), die Fragen sind die vorhandenen Felder der Kacheln.
import type { AmbiframeConfig, Condition, Hass, HolidayPlace, PageConfig } from "../types";
import { t } from "../i18n";
import type { Field } from "./form";
import { getPath } from "./form";
import { DESIGN_FIELDS, PAGE_FIELDS, PAGE_TEMPLATES, SUMMARY_FIELDS, WIDGET_FIELDS, slug, uniqueId } from "./schemas";

/** Tageszeiten für „Wann?“ – im Assistenten und in der Wiedergabe dieselben */
export const WHEN: { id: string; name: string; show_if: Condition[] }[] = [
  { id: "always", name: "immer", show_if: [] },
  { id: "morning", name: "nur morgens", show_if: [{ condition: "time", after: "05:00", before: "11:00" }] },
  { id: "day", name: "nur tagsüber", show_if: [{ condition: "time", after: "08:00", before: "18:00" }] },
  { id: "evening", name: "nur abends", show_if: [{ condition: "time", after: "17:00", before: "23:00" }] },
];
export const whenOf = (show_if?: Condition[]): string =>
  !show_if?.length ? "always" : (WHEN.find((w) => JSON.stringify(w.show_if) === JSON.stringify(show_if))?.id ?? "custom");

/** Werte außerhalb der Seite, die manche Seiten brauchen */
export type Extra = "photos" | "summary" | "holidays";

export interface Recipe {
  /** Vorlage aus PAGE_TEMPLATES */
  id: string;
  title: string;
  hint: string;
  icon: string;
  /** Fragen: Felder einer Kachel (über ihre ID) oder der Seite („page“) */
  asks?: [string, string[]][];
  /** Eines davon muss gefüllt sein: „kachel.option“ oder „background.entity“ */
  must?: string[];
  /** Was fehlt, wenn nichts davon da ist */
  why?: string;
  extra?: Extra;
}

export const RECIPES: { label: string; items: Recipe[] }[] = [
  {
    label: "Dein Tag",
    items: [
      { id: "wetter", title: "Wetter", hint: "Jetzt und die nächsten Tage", icon: "mdi:weather-partly-cloudy", asks: [["wetter", ["entity"]]], must: ["wetter.entity"], why: "Dafür fehlt ein Wetterdienst in Home Assistant." },
      { id: "sonne", title: "Sonne & Tageslicht", hint: "Aufgang und Untergang, wie lang Tag und Nacht sind und wie es weitergeht", icon: "mdi:weather-sunny", asks: [["sonne", ["times", "day", "night", "path", "facts", "fact_list", "outlook", "days", "place"]]] },
      { id: "termine", title: "Termine", hint: "Was in den nächsten Tagen ansteht", icon: "mdi:calendar", asks: [["termine", ["calendars", "days"]]], must: ["termine.calendars"], why: "Dafür fehlt ein Kalender in Home Assistant." },
      { id: "kalender", title: "Kalender", hint: "Monat oder Woche, eine Farbe je Person, zum Blättern und Eintragen", icon: "mdi:calendar-month", asks: [["kalender", ["view", "calendars", "people", "add"]]], must: ["kalender.calendars"], why: "Dafür fehlt ein Kalender in Home Assistant." },
      { id: "tagesvorschau", title: "Tagesvorschau", hint: "Termine, Wetter und Müll von heute auf einen Blick", icon: "mdi:calendar-today-outline", asks: [["vorschau", ["calendars", "weather"]]], must: ["vorschau.calendars", "vorschau.weather"], why: "Dafür fehlt ein Kalender oder ein Wetterdienst in Home Assistant." },
      { id: "liste", title: "Einkaufsliste", hint: "Oder jede andere Liste, zum Abhaken", icon: "mdi:format-list-checks", asks: [["liste", ["entity", "check"]]], must: ["liste.entity"], why: "Dafür fehlt eine Liste in Home Assistant." },
      { id: "countdown", title: "Countdown", hint: "Noch so viele Tage bis Urlaub oder Geburtstag", icon: "mdi:calendar-clock", asks: [["countdown", ["items"]]], must: ["countdown.items"], why: "Trag ein Ereignis mit Datum ein." },
      { id: "stundenplan", title: "Stundenplan", hint: "Welche Stunden heute dran sind und was in die Tasche muss", icon: "mdi:school-outline", asks: [["plan", ["children", "times", "week_ab"]]], must: ["plan.children"], why: "Trag ein Kind mit seinen Fächern ein." },
      { id: "essensplan", title: "Essensplan", hint: "Was es diese Woche gibt, am Display eingetragen", icon: "mdi:silverware-fork-knife", asks: [["essen", ["view", "edit", "calendar"]]] },
      { id: "aufgaben", title: "Aufgaben mit Sternen", hint: "Kinder haken ab, sammeln Sterne und sparen auf eine Belohnung", icon: "mdi:star-check-outline", asks: [["aufgaben", ["kids", "tasks", "rewards"]]], must: ["aufgaben.kids"], why: "Trag ein Kind ein." },
      { id: "feiertage", title: "Feiertage", hint: "Nächster Feiertag, Ferien und „Heute ist …“", icon: "mdi:calendar-star", extra: "holidays" },
      { id: "morgen", title: "Guten Morgen", hint: "Eine KI fasst deinen Tag in wenigen Sätzen zusammen", icon: "mdi:creation-outline", asks: [["wetter", ["entity"]]], extra: "summary" },
      { id: "abend", title: "Tagesrückblick", hint: "Am Abend: was heute war, von einer KI geschrieben", icon: "mdi:weather-night", asks: [["heute", ["rows"]]], extra: "summary" },
    ],
  },
  {
    label: "Dein Zuhause",
    items: [
      { id: "bento", title: "Alles auf einen Blick", hint: "Uhr, Wetter, Termine und Räume als Kacheln", icon: "mdi:view-dashboard-outline" },
      { id: "mein-zuhause", title: "Mein Zuhause", hint: "Lichter, Schlösser und Schalter, zum Antippen", icon: "mdi:lightbulb-group", asks: [["geraete", ["entities", "only_on"]]], must: ["geraete.entities"], why: "Dafür fehlen Lichter oder Schalter in Home Assistant." },
      { id: "personen", title: "Wer ist zuhause?", hint: "Deine Familie und wo sie gerade ist", icon: "mdi:account", asks: [["personen", ["persons"]]], must: ["personen.persons"], why: "Dafür fehlen Personen in Home Assistant." },
      { id: "raumklima", title: "Raumklima", hint: "Temperatur und Luftfeuchte je Raum, mit Tipp zum Lüften", icon: "mdi:home-thermometer-outline", asks: [["raumklima", ["rooms"]]], must: ["raumklima.rooms"], why: "Dafür fehlen Temperatursensoren in Home Assistant." },
      { id: "haushalt", title: "Haushaltsgeräte", hint: "Was gerade läuft: Waschmaschine, Trockner und Co.", icon: "mdi:washing-machine", asks: [["geraete", ["items"]]], must: ["geraete.items"], why: "Kein Gerät gefunden, das meldet, ob es läuft. Du kannst es hier selbst auswählen." },
      { id: "muell", title: "Müll", hint: "Welche Tonne als Nächstes rausmuss", icon: "mdi:trash-can", asks: [["muell", ["bins", "entity"]]], must: ["muell.bins", "muell.entity"], why: "Kein Müllkalender gefunden. Du kannst die Tonnen hier selbst auswählen." },
      { id: "energie", title: "Energiefluss", hint: "Sonne, Netz, Akku und Haus in Bewegung", icon: "mdi:solar-power", asks: [["fluss", ["solar", "grid", "battery", "car"]]], must: ["fluss.solar", "fluss.grid"], why: "Kein Sensor für Solar- oder Netzleistung gefunden. Du kannst ihn hier selbst auswählen." },
      { id: "verbrauch", title: "Verbrauch", hint: "Strom, Gas und Wasser von gestern, mit Kosten und Vergleich", icon: "mdi:chart-box-outline", asks: [["bilanz", ["energy", "gas.entity", "water.entity", "period"]]], must: ["bilanz.energy", "bilanz.gas", "bilanz.water"], why: "Kein Zähler für Strom, Gas oder Wasser gefunden. Du kannst ihn hier selbst auswählen." },
      { id: "jahr", title: "Unser Jahr als Bild", hint: "Jeder Tag ein feiner Strich aus Wärme, Sonne und Strom, am Jahresende als Poster", icon: "mdi:chart-timeline-variant-shimmer", asks: [["jahr", ["temperature", "sun", "power", "shape", "span"]]] },
      { id: "rolllaeden", title: "Rollläden", hint: "Was offen ist und wie weit", icon: "mdi:window-shutter", asks: [["rolllaeden", ["covers"]]], must: ["rolllaeden.covers"], why: "Dafür fehlen Rollläden in Home Assistant." },
      { id: "startzeit", title: "Beste Startzeit", hint: "Wann Waschmaschine und Co. am günstigsten laufen", icon: "mdi:clock-start", asks: [["start", ["items", "from", "to"]]], must: ["start.items"], why: "Kein Gerät mit Leistungsmessung gefunden. Du kannst Dauer und Verbrauch hier selbst eintragen." },
      { id: "akkus", title: "Akkus und Batterien", hint: "Welche Batterie als Nächstes leer ist, mit Datum", icon: "mdi:battery-heart-variant", asks: [["akkus", ["part", "forecast"]]] },
      { id: "anders", title: "Heute ist etwas anders", hint: "Erscheint nur, wenn im Haus etwas vom Üblichen abweicht", icon: "mdi:chart-bell-curve", asks: [["anders", ["exclude"]]] },
      { id: "auto", title: "Auto", hint: "Akku, Reichweite und wo es steht", icon: "mdi:car-electric", asks: [["auto", ["battery", "range", "location", "charging", "lock"]]], must: ["auto.battery", "auto.range"], why: "Kein Auto gefunden. Du kannst seine Sensoren hier selbst auswählen." },
      { id: "weg", title: "Weg zur Arbeit", hint: "Fahrzeit jetzt und wann du los musst", icon: "mdi:car-clock", asks: [["weg", ["routes"]]], must: ["weg.routes"], why: "Kein Sensor für Reisezeiten gefunden, zum Beispiel von Waze. Du kannst ihn hier selbst auswählen." },
      { id: "kamera", title: "Kamera", hint: "Livebild oder Webcam über die ganze Fläche", icon: "mdi:cctv", asks: [["page", ["background.entity", "background.url", "background.name"]]], must: ["background.entity", "background.url"], why: "Keine Kamera gefunden. Ein Webcam-Link geht auch." },
      { id: "mitteilungen", title: "Mitteilungen", hint: "Was Home Assistant dir zuletzt gemeldet hat", icon: "mdi:bell-outline" },
    ],
  },
  {
    label: "Fotos und Musik",
    items: [
      { id: "foto", title: "Bilderrahmen", hint: "Deine Fotos, mit Uhr und Wetter", icon: "mdi:image-outline", asks: [["page", ["background.layout", "background.mix", "background.pace", "background.frame", "background.photo_motion", "background.quiz"]]], extra: "photos" },
      { id: "musik-vollbild", title: "Musik im Vollbild", hint: "Cover als Hintergrund, nur solange etwas läuft", icon: "mdi:music", asks: [["musik", ["entities", "variant", "next"]]], must: ["musik.entities"], why: "Dafür fehlt ein Abspielgerät in Home Assistant." },
      { id: "musik", title: "Musik mit großem Cover", hint: "Ruhiger Hintergrund, nur solange etwas läuft", icon: "mdi:album", asks: [["musik", ["entities", "variant", "next"]]], must: ["musik.entities"], why: "Dafür fehlt ein Abspielgerät in Home Assistant." },
    ],
  },
  {
    label: "Nachrichten und Wissen",
    items: [
      { id: "news", title: "Nachrichten", hint: "Große Meldung mit Bild, unten das Laufband", icon: "mdi:newspaper-variant-outline", asks: [["aufmacher", ["feeds"]]], must: ["aufmacher.feeds"], why: "Wähle mindestens eine Quelle." },
      { id: "tagesschau100", title: "Video-Nachrichten", hint: "tagesschau, heute, ein Livestream, YouTube oder deine Adresse", icon: "mdi:television-play", asks: [["video", ["source", "address", "layout"]]] },
      { id: "artikel", title: "Artikel des Tages", hint: "Jeden Tag etwas Neues aus Wikipedia", icon: "mdi:book-open-page-variant-outline" },
      { id: "zitat", title: "Zitat", hint: "Ein Gedanke für den Tag", icon: "mdi:format-quote-close" },
    ],
  },
  {
    label: "Uhren und Ruhiges",
    items: [
      { id: "standby", title: "Uhr mit Wetter", hint: "Große Uhr, Datum und das Wetter daneben", icon: "mdi:clock-outline", asks: [["karte", ["entity"]]], must: ["karte.entity"], why: "Dafür fehlt ein Wetterdienst in Home Assistant." },
      { id: "fern_uhr", title: "Große Uhr", hint: "Quer durch den Raum lesbar", icon: "mdi:clock-digital" },
      { id: "wortuhr", title: "Wortuhr", hint: "Die Zeit in Worten", icon: "mdi:format-text", asks: [["wortuhr", ["face"]]] },
      { id: "fern_wert", title: "Ein großer Wert", hint: "Zum Beispiel die Temperatur draußen", icon: "mdi:numeric", asks: [["wert", ["entity", "attribute", "name", "unit"]]], must: ["wert.entity"], why: "Wähle, welcher Wert groß dastehen soll." },
      { id: "fern_satz", title: "Ein großer Satz", hint: "Dein eigener Text über die ganze Seite", icon: "mdi:format-title", asks: [["satz", ["text"]]], must: ["satz.text"], why: "Schreib deinen Satz." },
      { id: "schlagzeile", title: "Nächster Termin, ganz groß", hint: "Ohne Kalender ein Gruß zur Tageszeit", icon: "mdi:calendar-star", asks: [["schlagzeile", ["text", "subtitle"]]] },
      { id: "kinder", title: "Für Kinder", hint: "Uhr lesen lernen, Tagesablauf und Wetter", icon: "mdi:baby-face-outline", asks: [["wetter", ["entity"]]] },
    ],
  },
  {
    label: "Selbst gestalten",
    items: [
      { id: "leer", title: "Leere Seite", hint: "Du setzt jede Kachel selbst", icon: "mdi:plus" },
      { id: "info", title: "Kopfzeile und Uhr", hint: "Ein Anfang, darunter ist Platz für deine Kacheln", icon: "mdi:page-layout-header", asks: [["titel", ["text"]]] },
    ],
  },
];

/** Nach dem Anlegen gleich in den Seiteneditor – eine leere Seite bringt sonst nichts */
export const NEEDS_EDITOR = new Set(["leer", "info"]);

export type DraftPage = Omit<PageConfig, "id" | "name">;
export const buildPage = (r: Recipe, hass?: Hass): DraftPage => PAGE_TEMPLATES.find((x) => x.id === r.id)!.build(hass);

const filled = (v: unknown): boolean => (Array.isArray(v) ? v.length > 0 : v !== undefined && v !== "" && v !== null);
/** Hat die Seite, was sie braucht? */
export const isFilled = (r: Recipe, page: DraftPage): boolean =>
  !r.must ||
  r.must.some((path) => {
    if (path.startsWith("background.")) return filled(getPath(page, path));
    const [widget, key] = path.split(".");
    return filled(page.widgets.find((x) => x.id === widget)?.options?.[key]);
  });

/** KI-Seiten brauchen eine KI in Home Assistant – ist die Zusammenfassung schon an, ist alles da */
export const hasAi = (hass: Hass | undefined, config: AmbiframeConfig): boolean => !!config.summary?.enabled || Object.keys(hass?.states ?? {}).some((id) => id.startsWith("ai_task."));

/** Warum die Seite noch leer bliebe – leer = alles da */
export const missingFor = (r: Recipe, page: DraftPage, hass: Hass | undefined, config: AmbiframeConfig): string =>
  r.extra === "summary" && !hasAi(hass, config) ? t("Dafür fehlt eine KI in Home Assistant, zum Beispiel Gemini.") : isFilled(r, page) ? "" : t(r.why!);

export const fieldsFor = (type: string, keys: string[]): Field[] => keys.flatMap((k) => (type === "page" ? PAGE_FIELDS : (WIDGET_FIELDS[type] ?? [])).filter((f) => f.key === k));
export const EXTRA_FIELDS: Partial<Record<Extra, Field[]>> = {
  photos: DESIGN_FIELDS.filter((f) => ["photos.folder", "photos.icloud", "photos.google"].includes(f.key)),
  summary: SUMMARY_FIELDS.filter((f) => f.key === "summary.enabled"),
};

/** Passt zu diesem Zuhause: alles Nötige ist da, und noch keine Seite zeigt es */
export const suited = (hass: Hass | undefined, config: AmbiframeConfig, max = 4): Recipe[] => {
  const used = new Set(config.pages.flatMap((p) => p.widgets.map((x) => x.type)));
  return RECIPES.flatMap((g) => g.items)
    .filter((r) => {
      // Was auch ohne Geräte gefüllt ist (Nachrichten, Countdown), ist kein Fund
      if (!r.must || r.id.startsWith("fern_") || isFilled(r, buildPage(r))) return false;
      const page = buildPage(r, hass);
      const main = r.must[0].split(".")[0];
      const type = page.widgets.find((x) => x.id === main)?.type;
      const known = type ? used.has(type) : config.pages.some((p) => p.background.type === page.background.type);
      return !known && isFilled(r, page);
    })
    .slice(0, max);
};

export interface NewPage {
  name: string;
  page: DraftPage;
  /** Displays, auf denen sie läuft – leer = nur in der Bibliothek */
  displays: string[];
  when: string;
  photos?: AmbiframeConfig["photos"];
  summary?: AmbiframeConfig["summary"];
  holidays?: HolidayPlace;
}

/** Alles auf einmal eintragen – ein Schritt „Rückgängig“ nimmt es wieder weg. Gibt die ID der neuen Seite zurück. */
export const applyPage = (c: AmbiframeConfig, n: NewPage): string => {
  const id = uniqueId(slug(n.name), c.pages.map((p) => p.id));
  const page = structuredClone(n.page);
  const show_if = structuredClone(WHEN.find((w) => w.id === n.when)?.show_if ?? []);
  // Die Tageszeit gehört zur Wiedergabe des Displays; läuft die Seite nirgends, merkt sie sich die Seite selbst
  if (n.when !== "custom") {
    delete page.show_if;
    if (show_if.length && !n.displays.length) page.show_if = show_if;
  }
  c.pages.push({ id, name: n.name, ...page } as PageConfig);
  for (const d of c.displays) if (n.displays.includes(d.id)) d.playlist.push({ page: id, ...(n.when !== "custom" && show_if.length && { show_if }) });
  if (n.photos) c.photos = structuredClone(n.photos);
  if (n.summary) c.summary = structuredClone(n.summary);
  if (n.holidays) c.holidays = n.holidays;
  return id;
};
