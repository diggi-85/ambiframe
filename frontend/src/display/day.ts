// Ein Tag am Stück gerechnet: Welche Seite steht wann auf dem Display? Dieselben Regeln wie AfDisplay.step() und
// checkSlots() – test/day.test.ts lässt beide nebeneinander laufen, damit sie nicht auseinandergehen.
import { holidayPageIdle } from "../holidays";
import { t } from "../i18n";
import type { AmbiframeConfig, Condition, Hass, PageConfig, PlaylistItem } from "../types";
import { checkCondition, checkConditions, nameOf, startOfDay, weekdayShort } from "../util";
import { isScene } from "./photo-scenes";
import type { Past } from "./time-travel";
import type { WhyKind } from "./why";

export const WEEKDAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"] as const;
export const NIGHT_PAGE = "__nacht";
export const DAY = 864e5;
/** shortcut: Videoseiten „bis zum Ende“ dauern so lange wie ihr Video – das kennt nur das Display; hier ein üblicher Wert */
const VIDEO_MS = 2 * 60e3;

export const weekdayNames = (days: readonly string[]): string => days.map((w) => weekdayShort(new Date(2024, 0, 7 + WEEKDAYS.indexOf(w as (typeof WEEKDAYS)[number])))).join(", ");

/** Home Assistant im Lauf des Tages */
export interface World {
  hass(at: number): Hass;
  /** Wann der Zustand von `at` wirklich galt */
  real(at: number): number;
  /** Zeitpunkte, zu denen sich die Entität änderte */
  changes(id: string): number[];
}

/** Alles bleibt den ganzen Tag, wie es gerade ist */
export const frozenWorld = (hass: Hass): World => ({ hass: () => hass, real: (at) => at, changes: () => [] });

/** Bis jetzt der heutige Tag, danach der gestrige zur selben Uhrzeit */
export const pastWorld = (past: Past, live: Hass, ids: string[], now: number): World => {
  const real = (at: number) => (at > now ? at - DAY : at);
  const today = startOfDay(new Date(now)).getTime();
  // Beim Sprung von jetzt nach gestern kann sich alles ändern
  const changes = (id: string) => [...past.times(id).map((x) => (x < today ? x + DAY : x)), now + 1];
  const stops = [...new Set([now + 1, ...ids.flatMap(changes)])].sort((a, b) => a - b);
  // Zwischen zwei Änderungen ist alles gleich – nur dort neu zusammensetzen
  let from = Infinity;
  let to = -Infinity;
  let last = live;
  return {
    real,
    changes,
    hass: (at) => {
      if (at >= from && at < to) return last;
      const i = stops.findIndex((x) => x > at);
      from = i < 0 ? stops[stops.length - 1] : (stops[i - 1] ?? -Infinity);
      to = i < 0 ? Infinity : stops[i];
      return (last = past.hass(real(at), live));
    },
  };
};

export interface DayStep {
  at: number;
  end: number;
  page: string;
  why: WhyKind;
}

type Shown = { last: number; day: string; count: number; seen?: string };

export const simulateDay = (config: AmbiframeConfig, displayId: string, world: World, from: number, to: number): DayStep[] => {
  const d = config.displays.find((x) => x.id === displayId);
  const out: DayStep[] = [];
  if (!d) return out;
  const list = d.playlist;
  const pages = new Map(config.pages.map((p) => [p.id, p]));
  const orientation = d.orientation === "landscape" || d.orientation === "portrait" ? d.orientation : undefined;

  let idx = -1;
  let boosted = false;
  let photosLeft = 0;
  let chainFrom: string | undefined;
  let cur: string | undefined;
  const passes = new Map<number, number>();
  const shown = new Map<number, Shown>();
  const queue: number[] = [];

  const ok = (at: number, conds?: Condition[]) => checkConditions(world.hass(at), conds, { display: d.id, orientation, at: world.real(at) });
  const fits = (at: number, item: PlaylistItem, page?: PageConfig): page is PageConfig => !!page && ok(at, item.show_if) && ok(at, page.show_if);
  const sig = (at: number, id: string) => {
    const e = world.hass(at).states[id];
    return e ? `${e.state}|${e.last_changed}` : "";
  };
  const blocked = (at: number, i: number): boolean => {
    const item = list[i];
    const day = new Date(at);
    if (item.weekdays?.length && !item.weekdays.includes(WEEKDAYS[day.getDay()])) return true;
    const page = pages.get(item.page);
    if (page && holidayPageIdle(world.hass(at), page)) return true;
    const s = shown.get(i);
    if (!s) return false;
    if (item.gap && at - s.last < item.gap * 60e3) return true;
    if (item.per_day && s.day === day.toDateString() && s.count >= item.per_day) return true;
    return !!item.new_if && !!world.hass(at).states[item.new_if] && s.seen === sig(at, item.new_if);
  };
  const mark = (at: number, i: number) => {
    const day = new Date(at).toDateString();
    const s = shown.get(i);
    shown.set(i, { last: at, day, count: s?.day === day ? s.count + 1 : 1, seen: list[i].new_if ? sig(at, list[i].new_if!) : undefined });
    chainFrom = list[i].page;
  };
  const night = (at: number) => !!d.night?.entity && world.hass(at).states[d.night.entity]?.state === "on";

  /** Seite zeigen; Ergebnis: wann von selbst weitergeblättert wird */
  const show = (at: number, page: PageConfig | undefined, why: WhyKind, seconds?: number): number => {
    const id = page?.id ?? NIGHT_PAGE;
    const bg = page?.background;
    if (id !== cur) photosLeft = bg?.type === "photo" && !isScene(bg.layout) ? (bg.photo_count ?? 1) - 1 : 0;
    cur = id;
    const last = out.at(-1);
    if (last) last.end = at;
    if (last?.page !== id) out.push({ at, end: to, page: id, why });
    if (why === "night") return Infinity;
    const video = page!.widgets.some((w) => w.type === "newsvideo" && w.options?.until_end);
    return at + (video ? VIDEO_MS : (seconds ?? page!.duration ?? 30) * 1000);
  };
  const showSlot = (at: number): number | undefined => {
    for (let i = queue.shift(); i !== undefined; i = queue.shift()) {
      const page = pages.get(list[i].page);
      if (!page) continue;
      mark(at, i);
      return show(at, page, "slot", list[i].duration);
    }
    return undefined;
  };
  const turn = (at: number): number => {
    if (night(at)) return show(at, pages.get(d.night?.page ?? ""), "night");
    const slot = showSlot(at);
    if (slot !== undefined) return slot;
    const same = photosLeft > 0 ? pages.get(cur ?? "") : undefined;
    if (same && ok(at, same.show_if)) {
      photosLeft--;
      return show(at, same, "list", list[idx]?.page === same.id ? list[idx].duration : undefined);
    }
    const before = chainFrom;
    chainFrom = undefined;
    if (before) {
      const j = list.findIndex((it, i) => it.follows === before && fits(at, it, pages.get(it.page)) && !blocked(at, i));
      if (j >= 0) {
        const next = show(at, pages.get(list[j].page), "chain", list[j].duration);
        mark(at, j);
        return next;
      }
    }
    if (!boosted) {
      const hit = list.find((it) => {
        const page = pages.get(it.page);
        return !!page?.boost_if?.length && page.id !== cur && fits(at, it, page) && ok(at, page.boost_if);
      });
      if (hit) {
        boosted = true;
        return show(at, pages.get(hit.page), "boost", hit.duration);
      }
    }
    boosted = false;
    for (let n = 0; n < list.length; n++) {
      idx = (idx + 1) % list.length;
      const item = list[idx];
      const page = pages.get(item.page);
      if (item.at?.length || item.follows || !fits(at, item, page) || blocked(at, idx)) continue;
      if ((item.every ?? 1) > 1) {
        const n = passes.get(idx) ?? 0;
        passes.set(idx, n + 1);
        if (n % item.every!) continue;
      }
      mark(at, idx);
      return show(at, page, "list", item.duration);
    }
    return at + 60e3;
  };

  // Feste Uhrzeiten und Wechsel zwischen Tag und Nacht unterbrechen die laufende Seite
  const slots = new Map<number, number[]>();
  if (list.some((it) => it.at?.length))
    for (let m = Math.ceil(from / 60e3) * 60e3; m < to; m += 60e3) {
      const when = new Date(m);
      const mm = String(when.getMinutes()).padStart(2, "0");
      const due = list.flatMap((it, i) => (it.at?.some((x) => x === `*:${mm}` || x === `${String(when.getHours()).padStart(2, "0")}:${mm}`) ? [i] : []));
      if (due.length) slots.set(m, due);
    }
  const cuts = [...new Set([...slots.keys(), ...(d.night?.entity ? world.changes(d.night.entity) : [])])].filter((x) => x >= from && x < to).sort((a, b) => a - b);

  let dark = night(from);
  let next = turn(from);
  while (next < to || cuts.length) {
    const cut = cuts[0] ?? Infinity;
    if (cut > next) {
      if (next >= to) break;
      next = turn(next);
      continue;
    }
    cuts.shift();
    if (night(cut) !== dark) {
      dark = !dark;
      idx = -1;
      next = turn(cut);
    }
    if (dark) continue;
    const due = (slots.get(cut) ?? []).filter((i) => fits(cut, list[i], pages.get(list[i].page)) && !blocked(cut, i));
    const waiting = queue.length > 0;
    queue.push(...due);
    if (due.length && !waiting) next = showSlot(cut) ?? next;
  }
  return out;
};

/** Warum eine Seite den ganzen Tag nicht kommt – so genau, wie es sich von außen sagen lässt */
export const whyNever = (config: AmbiframeConfig, displayId: string, item: PlaylistItem, world: World, at: number, idle = t("kommt heute nicht an die Reihe")): string => {
  const page = config.pages.find((p) => p.id === item.page);
  const hass = world.hass(at);
  if (!page) return t("die Seite gibt es nicht mehr");
  if (item.weekdays?.length && !item.weekdays.includes(WEEKDAYS[new Date(at).getDay()])) return t("nur {days}", { days: weekdayNames(item.weekdays) });
  if (holidayPageIdle(hass, page)) return t("heute kein besonderer Tag");
  if (item.follows) return t("kommt nur direkt nach „{page}“", { page: config.pages.find((p) => p.id === item.follows)?.name ?? item.follows });
  const failed = [...(item.show_if ?? []), ...(page.show_if ?? [])].filter((c) => !checkCondition(hass, c, { display: displayId, at: world.real(at) }));
  if (!failed.length) return idle;
  const names = failed.map((c) => ("entity" in c && c.entity ? nameOf(hass, c.entity) : c.condition === "time" ? t("Uhrzeit") : "")).filter(Boolean);
  return names.length ? t("Bedingung nicht erfüllt ({names})", { names: [...new Set(names)].join(", ") }) : t("Bedingung nicht erfüllt");
};

/** Entitäten, von denen der Ablauf abhängt; attrs = ihr Verlauf braucht auch die Attribute */
export const dayEntities = (config: AmbiframeConfig, displayId: string): { plain: string[]; attrs: string[] } => {
  const d = config.displays.find((x) => x.id === displayId);
  const plain = new Set<string>(d?.night?.entity ? [d.night.entity] : []);
  const attrs = new Set<string>();
  const walk = (conds?: Condition[]): void =>
    conds?.forEach((c) => {
      if ("conditions" in c) walk(c.conditions);
      if ("entities" in c) c.entities?.forEach((id) => plain.add(id));
      if ("entity" in c && c.entity) (("attribute" in c && c.attribute) || c.entity.startsWith("calendar.") ? attrs : plain).add(c.entity);
    });
  for (const item of d?.playlist ?? []) {
    const page = config.pages.find((p) => p.id === item.page);
    if (item.new_if) plain.add(item.new_if);
    [item.show_if, page?.show_if, page?.boost_if].forEach(walk);
  }
  return { plain: [...plain].filter((id) => !attrs.has(id)), attrs: [...attrs] };
};
