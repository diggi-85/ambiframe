// Feiertage: Daten vom Server (ambiframe/holidays) für Kachel, Laufband und Wiedergabe – einmal geholt, von allen gelesen
import { lang, t } from "./i18n";
import type { Hass, HolidayPlace, PageConfig } from "./types";
import { dayDiff } from "./days";

export interface HolidayDay {
  id: string;
  icon: string;
  name: string;
  text: string;
  date: string;
  /** gesetzlich frei – sonst ein besonderer Tag wie Muttertag */
  public: boolean;
}
export interface ActionDay {
  icon: string;
  name: string;
  text: string;
  source?: string;
}
export interface HolidayData {
  day: string;
  country: string;
  region: string | null;
  days: HolidayDay[];
  bridges: { date: string; start: string; end: string; days: number }[];
  school: { name: string; start: string; end: string }[];
  today: ActionDay[];
}

/** Datum ohne Uhrzeit in Ortszeit – new Date("2027-01-01") wäre UTC und in Amerika der Vortag */
export const localDay = (iso: string): Date => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};
export const daysTo = (iso: string): number => dayDiff(localDay(iso));

const REFRESH_MS = 60 * 60e3;
const RETRY_MS = 5 * 60e3;
type Entry = { at: number; day: string; data: HolidayData | null; busy?: boolean };
const cache = new Map<string, Entry>();
const watchers = new Set<() => void>();

/** Land und Region der Konfiguration, die gerade läuft (setzt das Display) – ohne gilt die gespeicherte auf dem Server */
let current: HolidayPlace | undefined;
export const usePlace = (place?: HolidayPlace): void => void (current = place);

/** Neu zeichnen, sobald neue Daten da sind; gibt die Abmeldung zurück */
export const watchHolidays = (fn: () => void): (() => void) => {
  watchers.add(fn);
  return () => watchers.delete(fn);
};

/**
 * Letzter Stand – holt im Hintergrund nach, wenn er fehlt, älter als eine Stunde oder von gestern ist.
 * undefined = noch nicht geladen, null = kein unterstütztes Land gewählt.
 */
export const holidayData = (hass: Hass | undefined, place = current): HolidayData | null | undefined => {
  const key = [lang(), place?.country, place?.region].join("|");
  const e = cache.get(key);
  const today = new Date().toDateString();
  const age = e ? Date.now() - e.at : Infinity;
  if (hass && !e?.busy && (age > REFRESH_MS || (e!.day !== today && age > RETRY_MS))) {
    cache.set(key, { at: Date.now(), day: e?.day ?? "", data: e?.data as HolidayData | null, busy: true });
    void hass
      .callWS<HolidayData | null>({ type: "ambiframe/holidays", language: lang(), ...(place && { place }) })
      .then(
        (data) => cache.set(key, { at: Date.now(), day: today, data }),
        // nicht erreichbar: alten Stand behalten, in fünf Minuten wieder
        () => (e ? cache.set(key, { ...e, at: Date.now() - REFRESH_MS + RETRY_MS }) : cache.set(key, { at: Date.now(), day: "", data: undefined as unknown as null })),
      )
      .then(() => watchers.forEach((fn) => fn()));
  }
  return e ? e.data : undefined;
};
/** Gesetzliche Feiertage je Tag (JJJJ-MM-TT → Name) für den Kalender */
export const holidayNames = (hass: Hass | undefined): Map<string, string> => new Map((holidayData(hass)?.days ?? []).filter((d) => d.public).map((d) => [d.date, d.name]));

/** Nur für Tests */
export const resetHolidays = (): void => cache.clear();

export interface HolidayOptions {
  /** fehlt = nur wenn es etwas gibt · always = jeden Tag · near = nur rund um Feiertage */
  show?: "always" | "near";
  /** So viele Tage vorher steht der Feiertag groß da (Standard 3) */
  lead?: number;
  special?: boolean;
  action?: boolean;
  school?: boolean;
  bridges?: boolean;
  texts?: boolean;
}

/** Was die Kachel heute zeigt: das Wichtigere groß, das andere daneben */
export const holidayView = (data: HolidayData, o: HolidayOptions = {}) => {
  const days = data.days.filter((d) => daysTo(d.date) >= 0 && (o.special !== false || d.public));
  // Aktionstage gelten nur an dem Tag, für den sie geholt wurden
  const action = o.action === false || daysTo(data.day) !== 0 ? [] : data.today;
  const next = days[0];
  const lead = next && daysTo(next.date) <= (o.lead ?? 3);
  const hero: "day" | "action" | undefined = next && (lead || !action.length) ? "day" : action.length ? "action" : undefined;
  const school = o.school === false ? undefined : data.school.find((s) => daysTo(s.end) >= 0);
  const bridge = o.bridges === false ? undefined : data.bridges.find((b) => daysTo(b.date) > 0);
  return { hero, next, action, rest: hero === "day" ? days.slice(1) : days, school, bridge };
};

const NEAR_DAYS = 14;
const SOON_DAYS = 7;

/** Gibt es heute etwas zu zeigen? Danach richtet sich, ob die Seite im Durchlauf drankommt. */
export const holidaysDue = (data: HolidayData | null | undefined, o: HolidayOptions = {}): boolean => {
  if (!data) return false;
  if (o.show === "always") return true;
  const { next, action, school } = holidayView(data, o);
  if (o.show === "near") return data.days.some((d) => d.public && daysTo(d.date) >= 0 && daysTo(d.date) <= NEAR_DAYS);
  return action.length > 0 || (!!next && daysTo(next.date) <= SOON_DAYS) || (!!school && daysTo(school.start) <= SOON_DAYS);
};

/** Beiwerk neben der Feiertags-Kachel – macht aus der Seite keine andere */
const SIDE = new Set(["clock", "date", "infoline", "text"]);

/** Feiertagsseite ohne Neuigkeit heute: im Durchlauf überspringen (gezielt aufgerufen erscheint sie trotzdem) */
export const holidayPageIdle = (hass: Hass | undefined, page: PageConfig): boolean => {
  const tiles = page.widgets?.filter((w) => w.type === "holidays") ?? [];
  if (!tiles.length || page.widgets.some((w) => w.type !== "holidays" && !SIDE.has(w.type))) return false;
  const data = holidayData(hass);
  return !tiles.some((w) => holidaysDue(data, w.options as HolidayOptions));
};

/** Zeilen fürs Laufband: heute, morgen und der Aktionstag */
export const holidayLines = (data: HolidayData | null | undefined, o: HolidayOptions = {}): { icon: string; text: string; info: string }[] => {
  if (!data) return [];
  const { action } = holidayView(data, o);
  const on = (n: number) => data.days.filter((d) => daysTo(d.date) === n && (o.special !== false || d.public));
  return [
    ...on(0).map((d) => ({ icon: "mdi:calendar-star", text: t("Heute: {name}", { name: d.name }), info: d.text })),
    ...on(1).map((d) => ({ icon: "mdi:calendar-star", text: d.public ? t("Morgen ist Feiertag: {name}", { name: d.name }) : t("Morgen: {name}", { name: d.name }), info: d.text })),
    ...action.slice(0, 1).map((a) => ({ icon: "mdi:calendar-star", text: t("Heute ist: {name}", { name: a.name }), info: a.text })),
  ];
};
