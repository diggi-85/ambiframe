// Was ist im Entwurf anders als gespeichert? Seiten, Displays, Momente, feste Kacheln und das Gemeinsame,
// jede Einstellung mit ihrem Namen aus den Formularen und „vorher → nachher“.
import { fieldsOfDisplay, GLOBAL_FIELDS } from "./change-fields";
import { getPath, type Field } from "../editor/form";
import { ACTION_FORM, ALIGN_FIELDS, EVENT_MOTION_FIELDS, PAGE_FIELDS, PAGE_MOTION_FIELDS, TILE_MOTION_FIELDS, WIDGET_FIELDS, WIDGET_LOOK_FIELDS, eventFields } from "../editor/schemas";
import { t, tParts } from "../i18n";
import type { AmbiframeConfig, DisplayConfig, Hass, PageConfig, WidgetConfig } from "../types";
import { nameOf } from "../util";
import { WIDGETS } from "../widgets/registry";
import { changeText } from "./versions-view";

export interface Detail {
  label: string;
  /** fehlen beide, lässt sich der Wert nicht in einem Wort sagen (Listen, Bedingungen) oder er ist privat (Adressen) */
  from?: string;
  to?: string;
}

export interface Change {
  title: string;
  kind: "added" | "removed" | "changed";
  details: Detail[];
  /** Wohin ein Klick führt; fehlt bei Gelöschtem */
  go?: { page?: string; tile?: string; display?: string; event?: string; step?: string };
}

type Obj = Record<string, any>;
const plain = (x: unknown): x is Obj => !!x && typeof x === "object" && !Array.isArray(x);
const same = (a: unknown, b: unknown): boolean => JSON.stringify(a) === JSON.stringify(b);

/** Pfade, an denen sich zwei Objekte unterscheiden; Listen zählen als ein Wert, die Reihenfolge der Schlüssel zählt nicht */
export const paths = (a: unknown, b: unknown, at = ""): string[] => {
  if (same(a, b)) return [];
  if ((plain(a) || a === undefined) && (plain(b) || b === undefined))
    return [...new Set([...Object.keys(a ?? {}), ...Object.keys(b ?? {})])].flatMap((k) => paths((a as Obj)?.[k], (b as Obj)?.[k], at ? `${at}.${k}` : k));
  return [at];
};

/** Adressen und Zugangsdaten gehören nicht in eine Übersicht, die man auch mal jemandem zeigt */
const PRIVATE = /url|link|icloud|google|token|passw|ssid|address|latitude|longitude/i;

const say = (f: Field, v: unknown, all: Obj, hass?: Hass): string | undefined => {
  if (PRIVATE.test(f.key) || (typeof v === "string" && /^https?:/.test(v))) return undefined;
  if (Array.isArray(v)) return t("{n} ausgewählt", { n: v.length });
  if (f.type === "boolean") return (v ?? f.default ?? false) ? t("an") : t("aus");
  if (f.type === "select") {
    const options = (typeof f.options === "function" ? f.options(all) : f.options) as [unknown, string][];
    const hit = options.find(([id]) => id === v);
    return hit ? tParts(hit[1]) : v === undefined ? t("Standard") : String(v);
  }
  if (v === undefined) return "placeholder" in f && f.placeholder && f.type !== "entity" ? t(f.placeholder) : f.type === "multi" || f.type === "entities" ? t("{n} ausgewählt", { n: 0 }) : t("leer");
  if (f.type === "entity") return nameOf(hass, String(v));
  if (!["text", "number", "color", "icon"].includes(f.type)) return undefined;
  const s = String(v);
  return s.length > 40 ? `${s.slice(0, 38)}…` : s;
};

const covers = (f: Field, path: string): boolean => !!f.label && (path === f.key || path.startsWith(`${f.key}.`));

/** Geänderte Stellen mit den Namen ihrer Felder; was kein Feld kennt, fehlt */
const named = (fields: Field[], found: string[], a: Obj, b: Obj, hass?: Hass): Detail[] =>
  [...new Set(found.map((p) => fields.find((f) => covers(f, p))?.key))].flatMap((key) => {
    // Gleicher Schlüssel mehrfach (je nach Art): das Feld nehmen, das hier zu sehen ist
    const list = fields.filter((f) => f.key === key && f.label);
    if (!list.length) return [];
    const f = list.find((x) => !x.when || x.when(b)) ?? list[0];
    const [from, to] = [say(f, getPath(a, f.key), a, hass), say(f, getPath(b, f.key), b, hass)];
    return from === undefined || to === undefined || from === to ? [{ label: t(f.label) }] : [{ label: t(f.label), from, to }];
  });

/** … und eine Zeile „Weitere Einstellungen“ für alles ohne Feld */
const fieldChanges = (fields: Field[], a: Obj, b: Obj, hass?: Hass, skip: string[] = []): Detail[] => {
  const found = paths(a, b).filter((p) => !skip.some((k) => p === k || p.startsWith(`${k}.`)));
  return [...named(fields, found, a, b, hass), ...(found.some((p) => !fields.some((f) => covers(f, p))) ? [{ label: t("Weitere Einstellungen") }] : [])];
};

const TILE_SKIP = ["id", "type", "x", "y", "w", "h", "portrait"];
const underOptions = (f: Field): Field => ({ ...f, key: `options.${f.key}`, when: undefined, ...(f.type === "select" && typeof f.options === "function" && { options: (v: Obj) => (f.options as (v: Obj) => [string | undefined, string][])(v.options ?? {}) }) }) as Field;

const tileChanges = (a: WidgetConfig, b: WidgetConfig, hass?: Hass): Detail[] => {
  const visible = (WIDGET_FIELDS[b.type] ?? []).filter((f) => !f.when || f.when(b.options ?? {}));
  const fields: Field[] = [
    ...[...visible, ...(WIDGET_FIELDS[b.type] ?? []), ...ALIGN_FIELDS].map(underOptions),
    ...WIDGET_LOOK_FIELDS,
    ...TILE_MOTION_FIELDS,
    ...ACTION_FORM,
    { key: "show_if", label: "Nur anzeigen wenn …", type: "conditions" },
    { key: "displays", label: "Displays", type: "conditions" },
    { key: "private", label: "Privat", type: "boolean" },
  ];
  const size = (w: WidgetConfig) => `${w.w} × ${w.h}`;
  return [
    ...(a.x !== b.x || a.y !== b.y ? [{ label: t("Platz") }] : []),
    ...(size(a) !== size(b) ? [{ label: t("Größe"), from: size(a), to: size(b) }] : []),
    ...(same(a.portrait, b.portrait) ? [] : [{ label: t("Platz im Hochformat") }]),
    ...fieldChanges(fields, a, b, hass, TILE_SKIP),
  ];
};

const tileName = (w: WidgetConfig): string => t(WIDGETS[w.type]?.name ?? w.type);

const pageChanges = (a: PageConfig, b: PageConfig, hass?: Hass): Detail[] => {
  const old = new Map((a.widgets ?? []).map((w) => [w.id, w]));
  const now = new Set((b.widgets ?? []).map((w) => w.id));
  return [
    ...fieldChanges([...PAGE_FIELDS, ...PAGE_MOTION_FIELDS], a, b, hass, ["id", "widgets"]),
    ...(b.widgets ?? []).flatMap((w): Detail[] => {
      const before = old.get(w.id);
      if (!before) return [{ label: t("Kachel „{name}“ neu", { name: tileName(w) }) }];
      return tileChanges(before, w, hass).map((d) => ({ ...d, label: `${tileName(w)}: ${d.label}` }));
    }),
    ...(a.widgets ?? []).filter((w) => !now.has(w.id)).map((w) => ({ label: t("Kachel „{name}“ gelöscht", { name: tileName(w) }) })),
  ];
};

const displayChanges = (a: DisplayConfig, b: DisplayConfig, config: AmbiframeConfig, pageName: (id: string) => string, hass?: Hass): Detail[] => {
  const ids = (d: DisplayConfig) => (d.playlist ?? []).map((e) => e.page);
  const [was, is] = [ids(a), ids(b)];
  // je Seite so oft, wie sie auf der einen Seite mehr vorkommt
  const more = (x: string[], y: string[]) => [...new Set(x)].filter((id) => x.filter((i) => i === id).length > y.filter((i) => i === id).length);
  const names = (list: string[]) => list.map(pageName).join(", ");
  const [plus, minus] = [more(is, was), more(was, is)];
  const kept = (d: DisplayConfig) => ids(d).filter((id) => !plus.includes(id) && !minus.includes(id));
  const rules = (d: DisplayConfig) => new Map((d.playlist ?? []).map((e) => [e.page, e]));
  const [ra, rb] = [rules(a), rules(b)];
  const changed = [...new Set(kept(b))].filter((id) => paths(ra.get(id), rb.get(id)).length);
  return [
    ...(plus.length ? [{ label: t("Seiten dazu: {list}", { list: names(plus) }) }] : []),
    ...(minus.length ? [{ label: t("Seiten entfernt: {list}", { list: names(minus) }) }] : []),
    ...(kept(a).join() !== kept(b).join() ? [{ label: t("Reihenfolge der Seiten") }] : []),
    ...(changed.length ? [{ label: t("Wann und wie oft: {list}", { list: names(changed) }) }] : []),
    ...fieldChanges(fieldsOfDisplay(config), a, b, hass, ["id", "playlist"]),
  ];
};

/** Einträge einer Liste mit IDs vergleichen: neu, geändert, gelöscht – dazu, ob nur die Reihenfolge anders ist */
const listChanges = <T extends { id: string }>(was: T[] = [], is: T[] = [], title: (x: T, kind: Change["kind"]) => string, details: (a: T, b: T) => Detail[], go: (x: T) => Change["go"], order: string): Change[] => {
  const [before, after] = [new Map(was.map((x) => [x.id, x])), new Map(is.map((x) => [x.id, x]))];
  const kept = (list: T[]) => list.map((x) => x.id).filter((id) => before.has(id) && after.has(id)).join("\n");
  return [
    ...is.flatMap((x): Change[] => {
      const old = before.get(x.id);
      if (!old) return [{ title: title(x, "added"), kind: "added", details: [], go: go(x) }];
      const found = same(old, x) ? [] : details(old, x);
      return found.length ? [{ title: title(x, "changed"), kind: "changed", details: found, go: go(x) }] : [];
    }),
    ...was.filter((x) => !after.has(x.id)).map((x): Change => ({ title: title(x, "removed"), kind: "removed", details: [] })),
    ...(kept(was) !== kept(is) ? [{ title: order, kind: "changed" as const, details: [] }] : []),
  ];
};

/** Gemeinsames ohne eigenes Formularfeld */
const OTHER: Record<string, [string, string]> = {
  rooms: ["Räume und Geräte zum Bedienen", "steuerung"],
  templates: ["Eigene Vorlagen", "inhalte"],
  holidays: ["Feiertage", "inhalte"],
  sounds: ["Eigene Töne", "technik"],
};

export const configChanges = (a: AmbiframeConfig, b: AmbiframeConfig, hass?: Hass): Change[] => {
  const pageName = (id: string) => (b.pages.find((p) => p.id === id) ?? a.pages.find((p) => p.id === id))?.name ?? id;
  const out: Change[] = [
    ...listChanges(a.pages, b.pages, (p, k) => changeText(["pages", k, p.name]), (x, y) => pageChanges(x, y, hass), (p) => ({ page: p.id }), t("Reihenfolge der Seiten")),
    ...listChanges(a.displays, b.displays, (d, k) => changeText(["displays", k, d.name]), (x, y) => displayChanges(x, y, b, pageName, hass), (d) => ({ display: d.id }), t("Reihenfolge der Displays")),
    ...listChanges(
      a.events,
      b.events,
      (e, k) => changeText(["events", k, e.name || e.title || e.id]),
      (x, y) => fieldChanges([...eventFields(b), ...EVENT_MOTION_FIELDS], x, y, hass, ["id"]),
      (e) => ({ event: e.id }),
      t("Reihenfolge der Momente"),
    ),
    ...listChanges(
      a.fixed,
      b.fixed,
      (w, k) => `${t("Feste Kachel „{name}“", { name: tileName(w) })} ${k === "added" ? t("neu") : k === "removed" ? t("entfernt") : t("geändert")}`,
      (x, y) => tileChanges(x, y, hass),
      (w) => ({ page: b.pages[0]?.id, tile: w.id }),
      t("Reihenfolge der festen Kacheln"),
    ),
  ];
  // Alles Gemeinsame: nach dem Reiter geordnet, in dem man es einstellt
  const shared = (c: AmbiframeConfig) => Object.fromEntries(Object.entries(c).filter(([k]) => !["pages", "displays", "events", "fixed", "version", "setup_complete", ...Object.keys(OTHER)].includes(k)));
  const [sa, sb] = [shared(a), shared(b)];
  let open = paths(sa, sb);
  for (const g of GLOBAL_FIELDS) {
    const mine = open.filter((p) => g.fields.some((f) => covers(f, p)));
    open = open.filter((p) => !mine.includes(p));
    if (mine.length) out.push({ title: t("Alle Displays: {what}", { what: t(g.name) }), kind: "changed", details: named(g.fields, mine, sa, sb, hass), go: { step: g.step } });
  }
  for (const [key, [name, step]] of Object.entries(OTHER)) if (paths((a as unknown as Obj)[key], (b as unknown as Obj)[key]).length) out.push({ title: t("Alle Displays: {what}", { what: t(name) }), kind: "changed", details: [], go: { step } });
  if (open.length) out.push({ title: t("Weitere Einstellungen geändert"), kind: "changed", details: [] });
  return out;
};

/** So viele Änderungen sind es – etwas Neues oder Gelöschtes zählt einmal, Geändertes je Einstellung */
export const countChanges = (list: Change[]): number => list.reduce((n, c) => n + Math.max(1, c.details.length), 0);
