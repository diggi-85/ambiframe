/** Familienseiten: Stundenplan, Essensplan, Aufgaben mit Sternen – Logik und gemeinsamer Stand aller Displays */
import type { ReactiveController, ReactiveControllerHost } from "lit";
import { addDays, COLORS, isoDay, weekNumber } from "./calendar";
import type { HolidayData } from "./holidays";
import { t } from "./i18n";
import { keepLive } from "./live";
import type { AmbiframeConfig, Hass, WidgetConfig } from "./types";

/** Mit Komma getrennt, ohne Ränder; Lücken bleiben erhalten (freie Stunde) */
const split = (s: unknown): string[] => String(s ?? "").split(",").map((x) => x.trim());
export const words = (s: unknown): string[] => split(s).filter(Boolean);
const find = (table: [RegExp, string][], text: string, fallback: string): string => table.find(([re]) => re.test(text))?.[1] ?? fallback;

/* ───────── Stand vom Server ───────── */

export interface FamilyData {
  meals: Record<string, string>;
  /** Tag → Kind → Aufgabe → Sterne, die es gab */
  done: Record<string, Record<string, Record<string, number>>>;
  stars: Record<string, number>;
  log: { at: string; kid: string; stars: number; text: string }[];
}
let data: FamilyData | undefined;
let stop: (() => void) | undefined;
const watchers = new Set<() => void>();
const tell = (): void => watchers.forEach((fn) => fn());
export const familyData = (): FamilyData | undefined => data;

/** Hängt ein Element an den gemeinsamen Stand: ein Abo je Display, egal wie viele Kacheln */
export class FamilyLink implements ReactiveController {
  constructor(private readonly host: ReactiveControllerHost & { hass?: Hass }) {
    host.addController(this);
  }
  private changed = (): void => this.host.requestUpdate();
  hostConnected(): void {
    watchers.add(this.changed);
  }
  hostUpdate(): void {
    if (stop || !this.host.hass) return;
    stop = keepLive<FamilyData>(this.host.hass, (msg) => ((data = msg), tell()), { type: "ambiframe/family/subscribe" });
  }
  hostDisconnected(): void {
    watchers.delete(this.changed);
    if (watchers.size) return;
    stop?.();
    stop = undefined;
  }
}

/** Sofort zeigen, dann speichern; lehnt der Server ab, gilt wieder der alte Stand */
const change = async (hass: Hass, next: FamilyData, msg: Record<string, unknown>): Promise<void> => {
  const before = data;
  data = next;
  tell();
  try {
    await hass.callWS(msg);
  } catch (err) {
    if (data === next) data = before;
    tell();
    throw err;
  }
};
const now = (): FamilyData => data ?? { meals: {}, done: {}, stars: {}, log: [] };

export const setMeal = (hass: Hass, day: Date, text: string): Promise<void> => {
  const meals = { ...now().meals, [isoDay(day)]: text };
  if (!text) delete meals[isoDay(day)];
  return change(hass, { ...now(), meals }, { type: "ambiframe/family/meal", day: isoDay(day), text });
};

export interface Tick {
  day: Date;
  kid: string;
  task: string;
  on: boolean;
  stars: number;
  pin?: string;
}
export const setTick = (hass: Hass, { day, kid, task, on, stars, pin }: Tick): Promise<void> => {
  const d = now();
  const key = isoDay(day);
  const mine = { ...d.done[key]?.[kid] };
  if (on === task in mine) return Promise.resolve();
  // Sonst brächte Weg- und wieder Abhaken eingelöste Sterne ein zweites Mal
  if (!on && (d.stars[kid] ?? 0) < mine[task]) return Promise.reject(new Error(t("Diese Sterne sind schon eingelöst.")));
  const worth = on ? stars : -mine[task];
  if (on) mine[task] = stars;
  else delete mine[task];
  const next = { ...d, done: { ...d.done, [key]: { ...d.done[key], [kid]: mine } }, stars: { ...d.stars, [kid]: Math.max(0, (d.stars[kid] ?? 0) + worth) } };
  return change(hass, next, { type: "ambiframe/family/tick", day: key, kid, task, on, stars, ...(pin && { pin }) });
};
export const changeStars = (hass: Hass, kid: string, stars: number, text: string, pin?: string): Promise<void> =>
  change(hass, { ...now(), stars: { ...now().stars, [kid]: Math.max(0, (now().stars[kid] ?? 0) + stars) } }, { type: "ambiframe/family/stars", kid, stars, text, ...(pin && { pin }) });

/** Nur für Tests */
export const resetFamily = (d?: FamilyData): void => {
  data = d;
  stop?.();
  stop = undefined;
  tell();
};

/* ───────── Stundenplan ───────── */

export const WEEK = ["su", "mo", "tu", "we", "th", "fr", "sa"] as const;
export type Child = { name?: string; color?: string; person?: string; bring?: string } & { [d in (typeof WEEK)[number]]?: string };

export interface Lesson {
  subject: string;
  /** erste und letzte Stunde (0 = erste); Doppelstunden sind eine Zeile */
  from: number;
  to: number;
  start?: number;
  end?: number;
}
/** „08:00“, „8.00“ → Minuten */
export const minutesOf = (s: string): number | undefined => {
  const m = /^(\d{1,2})[:.](\d{2})$/.exec(s.trim());
  return m && Number(m[1]) < 24 && Number(m[2]) < 60 ? Number(m[1]) * 60 + Number(m[2]) : undefined;
};
export const clockOf = (min: number): Date => new Date(2024, 0, 1, 0, min);

export interface TimetableOptions {
  children?: Child[];
  times?: string;
  length?: number;
  week_ab?: "even" | "odd";
  next_from?: string;
  school_free?: boolean;
}
/** Fächer eines Tages; „Kunst/Musik“ wechselt wöchentlich, „-“ und Lücken sind frei */
const subjects = (c: Child, day: Date, ab?: "even" | "odd"): string[] =>
  split(c[WEEK[day.getDay()]]).map((s) => {
    const parts = s.split("/").map((x) => x.trim());
    const one = ab && parts.length > 1 ? parts[weekNumber(day) % 2 === (ab === "even" ? 0 : 1) ? 0 : 1] : s;
    return /^[-–]?$/.test(one) ? "" : one;
  });
export const lessonsOn = (c: Child, day: Date, o: TimetableOptions): Lesson[] => {
  const starts = words(o.times).map(minutesOf);
  const length = Number(o.length) || 45;
  const out: Lesson[] = [];
  subjects(c, day, o.week_ab).forEach((subject, i) => {
    if (!subject) return;
    const start = starts[i];
    const end = start === undefined ? undefined : start + length;
    const last = out.at(-1);
    if (last && last.subject === subject && last.to === i - 1) Object.assign(last, { to: i, end: end ?? last.end });
    else out.push({ subject, from: i, to: i, start, end });
  });
  return out;
};

/** Gesetzlicher Feiertag oder Ferien – nur wenn unter Feiertage ein Land gewählt ist */
export const schoolFree = (day: Date, h: HolidayData | null | undefined): string | undefined => {
  const key = isoDay(day);
  return h?.school.find((s) => s.start <= key && key <= s.end)?.name ?? h?.days.find((d) => d.public && d.date === key)?.name;
};

/** Der Tag, der auf dem Plan steht: heute, bis alle fertig sind, dann der nächste Schultag */
export const planDay = (o: TimetableOptions, at: Date, h?: HolidayData | null): { day?: Date; free?: string } => {
  const kids = o.children ?? [];
  const today = new Date(at.getFullYear(), at.getMonth(), at.getDate());
  const closed = (d: Date) => (o.school_free === false ? undefined : schoolFree(d, h));
  const school = (d: Date) => !closed(d) && kids.some((c) => lessonsOn(c, d, o).length);
  const ends = kids.flatMap((c) => lessonsOn(c, today, o).map((l) => l.end ?? 0));
  const over = minutesOf(String(o.next_from ?? "")) ?? (Math.max(0, ...ends) || 14 * 60);
  const first = at.getHours() * 60 + at.getMinutes() >= over ? addDays(today, 1) : today;
  // zehn Wochen: über die Sommerferien hinweg
  const i = Array.from({ length: 70 }, (_, n) => n).findIndex((n) => school(addDays(first, n)));
  return { day: i < 0 ? undefined : addDays(first, i), free: i > 4 ? closed(first) || closed(addDays(first, 1)) || "" : undefined };
};

/** „Sport: Turnbeutel, Schwimmen: Badesachen“ → was an diesem Tag in die Tasche muss */
export const bringFor = (c: Child, lessons: Lesson[]): string[] =>
  words(c.bring).flatMap((p) => {
    const [subject, ...thing] = p.split(":");
    return thing.length && lessons.some((l) => l.subject.toLowerCase().includes(subject.trim().toLowerCase())) ? [thing.join(":").trim()] : [];
  });

/** Jedes Fach behält seine Farbe, über alle Kinder und Tage */
export const subjectColors = (kids: Child[]): Map<string, string> => {
  const all = kids.flatMap((c) => WEEK.flatMap((d) => split(c[d]).flatMap((s) => s.split("/")))).map((s) => s.trim());
  const names = [...new Set(all.filter((s) => s && !/^[-–]$/.test(s)))];
  return new Map(names.map((n, i) => [n, COLORS[1 + (i % (COLORS.length - 1))]]));
};

const SUBJECTS: [RegExp, string][] = [
  [/schwimm|swim|zwem|natation|piscine/i, "swim"],
  [/sport|turnen|gym|\beps\b|\bpe\b/i, "ball"],
  [/mathe|rechn|math|wiskun|reken|calcul/i, "math"],
  [/musi|muzi|chor|band|orchester/i, "music"],
  [/kunst|\bart|werken|zeichn|textil|dessin|handvaard/i, "palette"],
  [/chemi|physi|nawi|naturwiss|scien|technik|natuurk/i, "flask"],
  [/bio|natur|garten/i, "leaf"],
  [/erdkunde|geogra|sachunt|sachkunde|politik|gesellsch|aardrijk|heimat/i, "globe"],
  [/gesch|hist/i, "clock"],
  [/informat|comput|medien/i, "tablet"],
  [/mittag|mensa|lunch|cantine/i, "food"],
  [/deutsch|englis|französ|franç|latein|spanis|neder|duits|frans|lesen|lecture|taal|read|allemand|anglais/i, "book"],
];
export const subjectIcon = (s: string): string => find(SUBJECTS, s, "pencil");

/* ───────── Essensplan ───────── */

const MEALS: [RegExp, string][] = [
  [/pizza|flammk|quiche|tarte/i, "pizza"],
  [/nudel|pasta|spag|lasagn|penne|noodle|pâtes|carbonara|bolog|spätz|maultasch|gnocchi/i, "pasta"],
  [/supp|eintopf|soup|stew|curry|chili|risotto|reis|rice|riz|rijst|potage|bowl/i, "soup"],
  [/fisch|lachs|fish|salmon|sushi|poisson|saumon|\bvis|zalm|garnele/i, "fish"],
  [/burger|döner|sandwich|brot|toast|wrap|brood|tacos?/i, "burger"],
  [/ei\b|eier|omel|pfannk|pancake|crêpe|egg|œuf|pannenk|kaiserschm|waffel/i, "egg"],
  [/salat|gemüse|salad|veg|salade|légume|groente|spinat|brokkoli/i, "leaf"],
  [/huhn|hähn|schnitzel|steak|braten|fleisch|chicken|meat|poulet|viande|\bkip|gulasch|grill|frikad|wurst|würst/i, "meat"],
];
export const mealIcon = (s: string): string => find(MEALS, s, "food");

/** Was es oft gab, zuerst – Tippen grenzt ein */
export const mealIdeas = (meals: Record<string, string>, typed = ""): string[] => {
  const count = new Map<string, { text: string; n: number }>();
  // von alt nach neu: die letzte Schreibweise gewinnt
  for (const [, text] of Object.entries(meals).sort(([a], [b]) => a.localeCompare(b))) {
    const key = text.toLowerCase();
    count.set(key, { text, n: (count.get(key)?.n ?? 0) + 1 });
  }
  const t = typed.trim().toLowerCase();
  return [...count.entries()].filter(([k]) => k !== t && k.includes(t)).sort(([, a], [, b]) => b.n - a.n).map(([, v]) => v.text);
};

/* ───────── Aufgaben und Sterne ───────── */

export interface Kid {
  name?: string;
  color?: string;
  person?: string;
}
export interface Task {
  name?: string;
  icon?: string;
  /** Namen mit Komma; leer = alle */
  kids?: string;
  days?: "school" | "weekend" | (typeof WEEK)[number];
  /** wechselt wöchentlich unter den Kindern */
  turn?: boolean;
  stars?: number;
}
export interface Reward {
  name?: string;
  stars?: number;
}
const same = (a: string, b?: string): boolean => a.toLowerCase() === b?.trim().toLowerCase();

/** Aufgaben eines Kindes an diesem Tag */
export const tasksOf = (tasks: Task[], kids: Kid[], kid: Kid, day: Date): Task[] =>
  tasks.filter((x) => {
    if (!x.name?.trim()) return false;
    const wd = day.getDay();
    const free = wd === 0 || wd === 6;
    if (x.days === "school" ? free : x.days === "weekend" ? !free : x.days && x.days !== WEEK[wd]) return false;
    const list = words(x.kids);
    const who = list.length ? kids.filter((k) => list.some((n) => same(n, k.name))) : kids;
    return x.turn && who.length > 1 ? who[weekCount(day) % who.length] === kid : who.includes(kid);
  });
/** Laufende Wochen seit Montag, 22.12.2025 – anders als die Kalenderwoche ohne Sprung zum Jahreswechsel (53 → 1) */
const weekCount = (d: Date): number => Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2025, 11, 22)) / 6048e5);

/**
 * Welche Kinder nur einen neuen Namen haben: gleiche Kachel, gleicher Platz, der alte Name ist weg, der neue war noch
 * nicht da. Ihre Aufgaben („Für: Mia“) ziehen im Entwurf gleich mit um, die Sterne beim Speichern auf dem Server.
 */
export const followRenames = (before: AmbiframeConfig, draft: AmbiframeConfig): [string, string][] => {
  const tiles = (c: AmbiframeConfig) => new Map<string, WidgetConfig>([...c.pages.map((p) => [p.id, p.widgets] as const), ["", c.fixed ?? []] as const].flatMap(([page, list]) => list.filter((w) => w.type === "chores").map((w) => [`${page}/${w.id}`, w] as const)));
  const names = (w?: WidgetConfig) => ((w?.options.kids ?? []) as Kid[]).map((k) => k.name?.trim() ?? "");
  const old = tiles(before);
  const all = new Map<string, string>();
  for (const [key, w] of tiles(draft)) {
    const [was, is] = [names(old.get(key)), names(w)];
    if (was.length !== is.length) continue;
    const moved = was.flatMap((name, i): [string, string][] => (name && is[i] && !is.includes(name) && !was.includes(is[i]) ? [[name, is[i]]] : []));
    for (const [from, to] of moved) {
      if (!all.has(from)) all.set(from, to);
      for (const x of (w.options.tasks ?? []) as Task[]) if (words(x.kids).some((n) => same(n, from))) x.kids = words(x.kids).map((n) => (same(n, from) ? to : n)).join(", ");
    }
  }
  return [...all];
};
export const worth = (x: Task): number => Math.max(0, Math.min(20, Math.round(Number(x.stars ?? 1)) || 0));
export const isDone = (d: FamilyData | undefined, day: Date, kid: Kid, x: Task): boolean => x.name!.trim() in (d?.done[isoDay(day)]?.[kid.name?.trim() ?? ""] ?? {});
export const starsOf = (d: FamilyData | undefined, kid: Kid): number => d?.stars[kid.name?.trim() ?? ""] ?? 0;
/** Die nächste Belohnung, für die es noch nicht reicht – sonst die größte */
export const nextReward = (rewards: Reward[], stars: number): Reward | undefined => {
  const list = rewards.filter((r) => r.name && Number(r.stars) > 0).sort((a, b) => Number(a.stars) - Number(b.stars));
  return list.find((r) => Number(r.stars) > stars) ?? list.at(-1);
};

const TASKS: [RegExp, string][] = [
  [/zähne|teeth|dents|tanden/i, "brush"],
  [/bett|\bbed|\blit\b/i, "bed"],
  [/müll|tonne|rubbish|trash|poubelle|vuilnis|afval/i, "bin"],
  [/hund|katze|füttern|gassi|\bdog|\bcat|\bpet|chien|chat|hond|\bkat\b|hamster|kaninch/i, "paw"],
  [/ranzen|schultasche|rucksack|\bbag|cartable|\btas\b/i, "backpack"],
  [/hausauf|lernen|homework|devoirs|huiswerk/i, "pencil"],
  [/lesen|\bread|lire|lezen/i, "book"],
  [/tisch|spül|geschirr|dish|table|vaisselle|tafel|afwas|kochen|cook/i, "food"],
  [/blume|gieß|pflanz|plant|flower|garten|fleur/i, "flower"],
  [/klavier|üben|gitarre|flöte|piano|practi|musi|muzi/i, "music"],
  [/wäsche|laundry|linge|\bwas\b/i, "washer"],
  [/zimmer|aufräum|tidy|room|ranger|opruim|saug|putz|clean/i, "sparkle"],
];
export const taskIcon = (x: Task): string => x.icon || find(TASKS, x.name ?? "", "check");
