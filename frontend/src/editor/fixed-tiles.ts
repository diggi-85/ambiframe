// Feste Kacheln im Studio: aus einer Kachel eine feste machen, zurück, und die Rechnung, auf welchen Seiten sie steht.
import { fixedFor, sameTopic, standing } from "../display/fixed";
import { BASE } from "../display/grid";
import { t } from "../i18n";
import type { AmbiframeConfig, FixedTile, Hass, WidgetConfig } from "../types";
import { allTiles } from "../util";
import { WIDGETS } from "../widgets/registry";
import { formContext, type Field } from "./form";
import { defaultOptions, uniqueId } from "./schemas";

export const FIXED_FIELDS: Field[] = [
  { key: "displays", label: "Nur auf diesen Displays", type: "multi", options: () => formContext.displays, help: "Nichts gewählt = auf allen" },
  { key: "private", label: "Im Gäste- und Kinder-Modus ausblenden", type: "boolean" },
];

const idFor = (d: AmbiframeConfig, type: string) => uniqueId(`fest_${type}`, allTiles(d).map((w) => w.id));

/** Kachel der Seite wird fest; Ergebnis: ihre neue Kennung */
export const standFixed = (d: AmbiframeConfig, page: string, id: string): string => {
  const p = d.pages.find((x) => x.id === page);
  const w = p?.widgets.find((x) => x.id === id);
  if (!p || !w) return "";
  p.widgets = p.widgets.filter((x) => x !== w);
  const tile: FixedTile = { ...w, id: idFor(d, w.type) };
  (d.fixed ??= []).push(tile);
  return tile.id;
};

/** Feste Kacheln löschen; ohne eine steht auch keine leere Liste in der Konfiguration */
export const dropFixed = (d: AmbiframeConfig, ids: string[]): void => {
  const rest = (d.fixed ?? []).filter((w) => !ids.includes(w.id));
  if (rest.length) d.fixed = rest;
  else delete d.fixed;
};

/** Feste Kachel steht wieder nur auf dieser Seite */
export const release = (d: AmbiframeConfig, page: string, id: string): string => {
  const p = d.pages.find((x) => x.id === page);
  const w = d.fixed?.find((x) => x.id === id);
  if (!p || !w) return "";
  dropFixed(d, [id]);
  const { displays: _d, private: _p, portrait, ...tile } = w;
  const next: WidgetConfig = { ...tile, id: uniqueId(w.type, p.widgets.map((x) => x.id)) };
  // eine eigene Hochkant-Anordnung hat die Seite nur ganz oder gar nicht
  if (portrait && p.widgets.every((x) => x.portrait)) next.portrait = portrait;
  p.widgets.push(next);
  return next.id;
};

/** Neue feste Kachel oben rechts, in der üblichen Größe */
export const addFixed = (d: AmbiframeConfig, type: string, hass?: Hass): string => {
  const [w, h] = WIDGETS[type].size;
  const id = idFor(d, type);
  (d.fixed ??= []).push({ id, type, x: 12 - w, y: 0, w, h, options: { ...defaultOptions(type, hass), align: "end" } });
  return id;
};

export interface Reach {
  /** steht dort frei; close = die Seite rückt dafür zusammen */
  shown: number;
  close: number;
  /** Seiten, die dieselbe Kachel selbst haben */
  own: string[];
  frame: number;
  full: number;
}

/** Auf welchen Seiten die feste Kachel steht (quer gerechnet), zusammen mit den anderen festen */
export const fixedReach = (d: AmbiframeConfig, w: FixedTile, display?: string): Reach => {
  const all = fixedFor(d, w.displays?.length ? w.displays[0] : display);
  const reach: Reach = { shown: 0, close: 0, own: [], frame: 0, full: 0 };
  for (const p of d.pages) {
    const { away, room } = standing(all, p, BASE.landscape, "landscape", { framed: p.background?.type === "photo" && !!p.background.layout });
    const why = away[w.id];
    if (!why) reach.shown++;
    if (!why && room) reach.close++;
    if (why === "own") reach.own.push(p.id);
    if (why === "frame") reach.frame++;
    if (why === "full") reach.full++;
  }
  return reach;
};

export const reachText = (r: Reach, pages: number): string =>
  [
    t("Steht auf {n} von {of} Seiten", { n: r.shown, of: pages }),
    r.close && t("{n} davon rücken für sie zusammen", { n: r.close }),
    r.own.length && t("{n} zeigen dasselbe selbst", { n: r.own.length }),
    r.full && t("auf {n} ist kein Platz", { n: r.full }),
    r.frame && t("{n} mit gerahmten Fotos bleiben frei", { n: r.frame }),
  ]
    .filter(Boolean)
    .join(" · ");

/** Auf diesen Seiten die eigene Kachel entfernen – die feste übernimmt */
export const dropOwn = (d: AmbiframeConfig, w: FixedTile, pages: string[]): void => {
  for (const p of d.pages.filter((x) => pages.includes(x.id))) p.widgets = p.widgets.filter((x) => !sameTopic(x, w));
};
