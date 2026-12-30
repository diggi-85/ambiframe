// Feste Kacheln: stehen auf allen Seiten an derselben Stelle (config.fixed). Die Regeln, wo sie wegbleiben und wann eine
// Seite für sie zusammenrückt, stehen nur hier – Display, Seiteneditor und Studio fragen dieselbe Funktion.
import type { AmbiframeConfig, FixedTile, PageConfig, WidgetConfig } from "../types";
import { BASE, cellRect, layoutOf, snap, type Grid, type Orientation, type Pos } from "./grid";

/** Warum eine feste Kachel hier fehlt: abgeschaltet oder Nacht, die Seite zeigt dasselbe selbst, Fotos im Rahmen, kein Platz */
export type Absence = "off" | "own" | "frame" | "full";
/** Platz an den Rändern, den die Seite freigibt (px der Bühne) */
export type Room = Record<"left" | "top" | "right" | "bottom", number>;

/** Mehr als ein Drittel gibt eine Seite nie ab – dann bleibt die feste Kachel dort weg */
const LIMIT = 0.34;

/** Feste Kacheln dieses Displays; discreet = Gäste- oder Kinder-Modus */
export const fixedFor = (config: AmbiframeConfig | undefined, display?: string, discreet = false): FixedTile[] =>
  (config?.fixed ?? []).filter((w) => (!w.displays?.length || w.displays.includes(display ?? "")) && !(discreet && w.private));

/** Platz im Raster; hoch ohne eigene Angabe an derselben Kante wie quer – die Zellen sind in beiden gleich groß */
export const fixedPos = (w: WidgetConfig, o: Orientation): Pos => {
  if (o === "landscape") return { x: w.x, y: w.y, w: w.w, h: w.h };
  if (w.portrait) return w.portrait;
  const [L, P] = [BASE.landscape, BASE.portrait];
  const width = Math.min(w.w, P.cols);
  const spread = (at: number, free: number, room: number) => (free > 0 ? snap((at / free) * room) : 0);
  return { x: spread(w.x, L.cols - w.w, P.cols - width), y: spread(w.y, L.rows - w.h, P.rows - w.h), w: width, h: w.h };
};

/** Zeigen beide dasselbe? Gestaltung zählt nicht, nur worum es geht (Uhr bleibt Uhr, aber jeder Sensor ist ein eigener) */
const ABOUT = ["entity", "entities", "items", "rooms", "calendars", "text", "url", "feeds", "timezone", "card"];
const about = (w: WidgetConfig) => JSON.stringify([w.type, ...ABOUT.map((k) => w.options?.[k] || null)]);

export const sameTopic = (a: WidgetConfig, b: WidgetConfig): boolean => about(a) === about(b);

/** Raster der Seite, nachdem sie Platz gemacht hat, und seine Verschiebung */
export const within = (g: Grid, r: Room) => ({ g: { ...g, w: g.w - r.left - r.right, h: g.h - r.top - r.bottom }, dx: r.left, dy: r.top });

type Rect = ReturnType<typeof cellRect>;
export const meets = (a: Rect, b: Rect): boolean =>
  a.left < b.left + b.width - 1 && b.left < a.left + a.width - 1 && a.top < b.top + b.height - 1 && b.top < a.top + a.height - 1;

/**
 * Welche festen Kacheln stehen auf dieser Seite, und wie weit rückt sie dafür zusammen? Gerechnet wird mit allen Kacheln der
 * Seite, auch gerade ausgeblendeten – sonst spränge sie, wenn eine dazukommt. framed = Fotos im Passepartout, Collage …
 */
export const standing = (
  tiles: FixedTile[],
  page: PageConfig,
  g: Grid,
  o: Orientation,
  { framed = false, shown = page.widgets ?? [] }: { framed?: boolean; shown?: WidgetConfig[] } = {},
): { away: Record<string, Absence>; room?: Room } => {
  const none: Absence | undefined = page.no_fixed || page.palette === "night" ? "off" : framed ? "frame" : undefined;
  const topics = new Set(shown.map(about));
  const away: Record<string, Absence> = {};
  for (const w of tiles) {
    const why = none ?? (topics.has(about(w)) ? "own" : undefined);
    if (why) away[w.id] = why;
  }
  const cells = Object.values(layoutOf(page.widgets ?? [], o));
  const room: Room = { left: 0, top: 0, right: 0, bottom: 0 };
  // Jede Runde gibt die Seite mehr Platz ab oder eine Kachel bleibt weg – das endet immer
  for (;;) {
    const inner = within(g, room);
    const hit = tiles.find((w) => {
      const r = cellRect(g, fixedPos(w, o));
      return !away[w.id] && cells.some((c) => {
        const p = cellRect(inner.g, c);
        return meets(r, { ...p, left: p.left + inner.dx, top: p.top + inner.dy });
      });
    });
    if (!hit) break;
    const r = cellRect(g, fixedPos(hit, o));
    const best = (
      [
        ["top", r.top + r.height + g.gap - g.padY, room.bottom, g.h],
        ["bottom", g.h - r.top + g.gap - g.padY, room.top, g.h],
        ["left", r.left + r.width + g.gap - g.padX, room.right, g.w],
        ["right", g.w - r.left + g.gap - g.padX, room.left, g.w],
      ] as [keyof Room, number, number, number][]
    )
      .filter(([side, need, opposite, size]) => need > room[side] && need + opposite <= size * LIMIT)
      .sort((a, b) => (a[1] - room[a[0]]) / a[3] - (b[1] - room[b[0]]) / b[3])[0];
    if (best) room[best[0]] = best[1];
    else away[hit.id] = "full";
  }
  return { away, room: Object.values(room).some(Boolean) ? room : undefined };
};
