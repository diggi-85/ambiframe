/** Kalender: Zeitraum laden, Termine auf Tage und Wochenzeilen verteilen, Farben, eintragen und löschen */
import { isAllDay, type CalEvent } from "./data";
import { localDay } from "./holidays";
import type { Hass } from "./types";
import { parseDate, startOfDay } from "./util";

/** Farbe für einen Kalender oder für Wörter im Titel (Personen) */
export interface CalColor {
  name?: string;
  color?: string;
  calendar?: string;
  /** mit Komma getrennt; eines davon im Titel genügt */
  words?: string;
}

/** Tage zählen, nicht Stunden – sonst verrutscht die Woche der Zeitumstellung */
export const addDays = (d: Date, n: number): Date => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const isoDay = (d: Date): string => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const startOf = (e: CalEvent): Date => (isAllDay(e) ? localDay(e.start) : (parseDate(e.start) ?? new Date(NaN)));
export const endOf = (e: CalEvent): Date => (isAllDay(e) ? localDay(e.end || e.start) : (parseDate(e.end) ?? startOf(e)));

/** Erster und letzter Tag eines Termins – das Ende zählt nicht mehr dazu (ganztägig bis „18.“ = letzter Tag der 17.) */
export const daysOf = (e: CalEvent): [Date, Date] => {
  const first = startOfDay(startOf(e));
  const last = startOfDay(isAllDay(e) ? addDays(endOf(e), -1) : new Date(endOf(e).getTime() - 1));
  return [first, last < first ? first : last];
};
export const isOver = (e: CalEvent, now: Date): boolean => endOf(e).getTime() <= now.getTime() && startOf(e).getTime() < now.getTime();

const WEEKDAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
/** Erster Tag der Woche: Einstellung des HA-Benutzers, sonst die Sprache, sonst Montag */
export const firstWeekday = (hass: Hass | undefined, lang: string): number => {
  const own = WEEKDAYS.indexOf(hass?.locale?.first_weekday ?? "");
  if (own >= 0) return own;
  const l = new Intl.Locale(lang) as Intl.Locale & { getWeekInfo?: () => { firstDay: number }; weekInfo?: { firstDay: number } };
  return (l.getWeekInfo?.() ?? l.weekInfo)?.firstDay === 7 ? 0 : 1;
};
export const weekStart = (d: Date, first: number): Date => addDays(d, -((d.getDay() - first + 7) % 7));
/** Alle Tage der Monatsansicht: ganze Wochen, vier bis sechs */
export const monthDays = (month: Date, first: number): Date[] => {
  const from = weekStart(new Date(month.getFullYear(), month.getMonth(), 1), first);
  const end = new Date(month.getFullYear(), month.getMonth() + 1, 1);
  const out: Date[] = [];
  for (let d = from; d < end || out.length % 7; d = addDays(d, 1)) out.push(d);
  return out;
};
/** Kalenderwoche nach ISO: die des Donnerstags */
export const weekNumber = (d: Date): number => {
  const thu = addDays(d, 3 - ((d.getDay() + 6) % 7));
  return 1 + Math.round((weekStart(thu, 1).getTime() - weekStart(new Date(thu.getFullYear(), 0, 4), 1).getTime()) / (7 * 864e5));
};

/** Reihenfolge am Tag: mehrtägig, ganztägig, dann nach Uhrzeit */
const order = (a: CalEvent, b: CalEvent): number => {
  const [a0, a1] = daysOf(a);
  const [b0, b1] = daysOf(b);
  return Number(b1 > b0) - Number(a1 > a0) || Number(isAllDay(b)) - Number(isAllDay(a)) || startOf(a).getTime() - startOf(b).getTime() || a.summary.localeCompare(b.summary);
};
export const eventsOn = (events: CalEvent[], day: Date): CalEvent[] =>
  events
    .filter((e) => {
      const [a, b] = daysOf(e);
      return a <= day && day <= b;
    })
    .sort(order);

export interface Bar {
  e: CalEvent;
  /** Spalte 0–6 und wie viele Tage breit */
  col: number;
  span: number;
  lane: number;
  /** geht über den Rand der Woche hinaus */
  before: boolean;
  after: boolean;
}
/** Termine einer Woche in Zeilen legen: Mehrtägige liegen quer über ihren Tagen, nichts überdeckt sich */
export const weekBars = (events: CalEvent[], from: Date): Bar[] => {
  const to = addDays(from, 6);
  const taken: boolean[][] = [];
  return events
    .map((e) => ({ e, days: daysOf(e) }))
    .filter(({ days: [a, b] }) => a <= to && b >= from)
    .sort((x, y) => order(x.e, y.e))
    .map(({ e, days: [a, b] }) => {
      const at = (d: Date) => Math.round((d.getTime() - from.getTime()) / 864e5);
      const col = Math.max(0, at(a));
      const span = Math.min(6, at(b)) - col + 1;
      const free = (lane: number) => !(taken[lane] ??= []).slice(col, col + span).some(Boolean);
      let lane = 0;
      while (!free(lane)) lane++;
      for (let i = col; i < col + span; i++) taken[lane][i] = true;
      return { e, col, span, lane, before: a < from, after: b > to };
    });
};

/** Ruhige Farben, die auf hellen und dunklen Stilen lesbar bleiben; die erste ist die Akzentfarbe des Stils */
export const COLORS = ["var(--af-accent)", "#5b8fd9", "#d9785f", "#57a88a", "#a582c9", "#c99b3f", "#4fa3bd", "#c7709a"];
const hit = (words: string | undefined, text: string): boolean =>
  !!words &&
  words
    .split(",")
    .map((w) => w.trim().toLowerCase())
    .some((w) => w && text.toLowerCase().includes(w));
/** Farbe eines Termins: erst Wörter im Titel (Person), dann der Kalender, sonst je Kalender eine */
export const colorOf = (e: Pick<CalEvent, "summary" | "calendar">, people: CalColor[] = [], calendars: string[] = []): string => {
  // selbst gewählte Farben vergibt die Reihe nicht noch einmal
  const free = COLORS.filter((c) => !people.some((p) => p.color?.toLowerCase() === c));
  const own = (i: number) => people[i].color || free[people.slice(0, i).filter((p) => !p.color).length % free.length];
  const word = people.findIndex((p) => hit(p.words, e.summary) && (!p.calendar || p.calendar === e.calendar));
  if (word >= 0) return own(word);
  const cal = people.findIndex((p) => !p.words?.trim() && p.calendar === e.calendar);
  if (cal >= 0) return own(cal);
  const next = people.filter((p) => !p.color).length;
  return free[(calendars.length > 1 || people.length ? next + Math.max(0, calendars.indexOf(e.calendar)) : 0) % free.length];
};
export const legendOf = (people: CalColor[] = [], calendars: string[] = [], name: (id: string) => string): { name: string; color: string }[] => [
  ...people.map((p) => ({ name: p.name || (p.calendar ? name(p.calendar) : (p.words ?? "")), color: colorOf({ summary: p.words?.split(",")[0].trim() ?? "", calendar: p.calendar ?? "" }, people, calendars) })),
  ...(calendars.length > 1 || people.length ? calendars.filter((c) => !people.some((p) => p.calendar === c && !p.words?.trim())).map((c) => ({ name: name(c), color: colorOf({ summary: "", calendar: c }, people, calendars) })) : []),
];

/* ───────── Laden ───────── */

const CACHE_MS = 10 * 60e3;
/** So lange steht ein eben eingetragener Termin auch dann da, wenn der Kalender ihn noch nicht liefert */
const FRESH_MS = 5 * 60e3;
const cache = new Map<string, { at: number; events: CalEvent[]; pending?: Promise<CalEvent[]> }>();
const watchers = new Set<() => void>();
let fresh: { e: CalEvent; until: number }[] = [];
let gone: { e: CalEvent; until: number }[] = [];

/** Neu laden, sobald am Display etwas eingetragen oder gelöscht wurde; gibt die Abmeldung zurück */
export const watchEvents = (fn: () => void): (() => void) => {
  watchers.add(fn);
  return () => watchers.delete(fn);
};
const same = (a: CalEvent, b: CalEvent): boolean => a.calendar === b.calendar && a.summary === b.summary && startOf(a).getTime() === startOf(b).getTime();
/** Eben Eingetragenes dazu, eben Gelöschtes weg */
export const withRecent = (events: CalEvent[], calendars: string[]): CalEvent[] => {
  const now = Date.now();
  fresh = fresh.filter((f) => f.until > now);
  gone = gone.filter((f) => f.until > now);
  return [...events.filter((e) => !gone.some((g) => same(g.e, e))), ...fresh.filter((f) => calendars.includes(f.e.calendar) && !events.some((e) => same(e, f.e))).map((f) => f.e)];
};
const changed = (): void => {
  cache.clear();
  watchers.forEach((fn) => fn());
};

/** Alle Termine von `from` bis vor `to` (Tage) – zehn Minuten gemerkt, bei Fehlern der letzte Stand */
export const loadSpan = (hass: Hass, calendars: string[], from: Date, to: Date): Promise<CalEvent[]> => {
  const key = `${[...calendars].sort().join()}|${isoDay(from)}|${isoDay(to)}`;
  const old = cache.get(key);
  if (old?.pending) return old.pending;
  if (old && Date.now() - old.at < CACHE_MS) return Promise.resolve(withRecent(old.events, calendars));
  const pending = hass
    .callWS<{ response: Record<string, { events: Omit<CalEvent, "calendar">[] }> }>({
      type: "call_service",
      domain: "calendar",
      service: "get_events",
      target: { entity_id: calendars },
      service_data: { start_date_time: from.toISOString(), end_date_time: to.toISOString() },
      return_response: true,
    })
    .then((res) => Object.entries(res.response ?? {}).flatMap(([calendar, r]) => r.events.map((e) => ({ ...e, summary: e.summary ?? "", calendar }))))
    .then(
      (events) => (cache.set(key, { at: Date.now(), events }), events),
      // nicht erreichbar: alten Stand behalten, in einer Minute wieder
      () => (cache.set(key, { at: Date.now() - CACHE_MS + 60e3, events: old?.events ?? [] }), old?.events ?? []),
    )
    .then((events) => withRecent(events, calendars));
  if (cache.size > 40) cache.clear();
  cache.set(key, { at: old?.at ?? 0, events: old?.events ?? [], pending });
  return pending;
};

/* ───────── Eintragen und löschen ───────── */

const CREATE = 1;
const DELETE = 2;
const can = (hass: Hass | undefined, id: string, bit: number): boolean => {
  const s = hass?.states[id];
  return !!s && s.state !== "unavailable" && !!(Number(s.attributes.supported_features ?? 0) & bit);
};
export const writable = (hass: Hass | undefined, ids: string[]): string[] => ids.filter((id) => can(hass, id, CREATE));
export const deletable = (hass: Hass | undefined, id: string): boolean => !!hass?.callApi && can(hass, id, DELETE);

export interface NewEvent {
  calendar: string;
  summary: string;
  start: Date;
  /** Minuten; 0 = ganztägig */
  minutes: number;
}
export const addEvent = async (hass: Hass, n: NewEvent): Promise<void> => {
  const allDay = !n.minutes;
  const start = allDay ? isoDay(n.start) : n.start.toISOString();
  const end = allDay ? isoDay(addDays(n.start, 1)) : new Date(n.start.getTime() + n.minutes * 60e3).toISOString();
  await hass.callWS({ type: "calendar/event/create", entity_id: n.calendar, event: { summary: n.summary, dtstart: start, dtend: end } });
  fresh.push({ e: { calendar: n.calendar, summary: n.summary, start, end }, until: Date.now() + FRESH_MS });
  changed();
};

type RestEvent = { uid?: string; recurrence_id?: string | null; summary: string; start: { date?: string; dateTime?: string } };
/** Löschen braucht die Kennung – die nennt nur die Kalender-Schnittstelle von HA. Bei Serien nur diesen einen Termin. */
export const removeEvent = async (hass: Hass, e: CalEvent): Promise<boolean> => {
  const [first, last] = daysOf(e);
  const q = `start=${encodeURIComponent(first.toISOString())}&end=${encodeURIComponent(addDays(last, 1).toISOString())}`;
  const list = await hass.callApi!<RestEvent[]>("GET", `calendars/${e.calendar}?${q}`);
  const it = list.find((x) => same({ calendar: e.calendar, summary: x.summary, start: x.start.dateTime ?? x.start.date ?? "", end: "" }, e));
  if (!it?.uid) return false;
  await hass.callWS({ type: "calendar/event/delete", entity_id: e.calendar, uid: it.uid, ...(it.recurrence_id && { recurrence_id: it.recurrence_id }) });
  fresh = fresh.filter((f) => !same(f.e, e));
  gone.push({ e, until: Date.now() + FRESH_MS });
  changed();
  return true;
};
/** Nur für Tests */
export const resetEvents = (): void => {
  cache.clear();
  fresh = [];
  gone = [];
};
