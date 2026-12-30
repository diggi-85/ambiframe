// Fotos in Szene: was wann zu sehen ist – reine Rechnung, gezeichnet wird in photo-stage.ts
import type { PageConfig, Photo } from "../types";
import type { Luma } from "./cover";
import type { Rect } from "./photo-layout";

export const SCENES = ["live", "gallery", "prints", "float", "journey", "story"] as const;
export type Scene = (typeof SCENES)[number];
export type Pace = PageConfig["background"]["pace"];

export const isScene = (layout?: string): layout is Scene => SCENES.includes(layout as Scene);
type Layout = PageConfig["background"]["layout"];
/** Was bei „Zufällig“ vorkommen kann */
export const MIXABLE = [...SCENES, "mat", "collage", "row"] as const;
/** Anordnung für dieses Mal; bei „mix“ nur aus den gewählten und nie zweimal hintereinander dieselbe */
export const layoutFor = (bg: PageConfig["background"], last?: Layout, rnd = Math.random()): Layout => {
  if (bg.layout !== "mix") return bg.layout;
  const wanted = MIXABLE.filter((x) => !bg.mix?.length || bg.mix.includes(x));
  const pool = wanted.length > 1 ? wanted.filter((x) => x !== last) : wanted;
  return pool[Math.floor(rnd * pool.length)] ?? "float";
};

/** So lange steht ein Bild ungefähr (s) */
const BEAT: Record<Scene, number> = { live: 6, gallery: 9, prints: 7, float: 12, journey: 11, story: 8 };
const beatOf = (scene: Scene, pace: Pace): number => BEAT[scene] * (pace === "calm" ? 1.5 : pace === "lively" ? 0.65 : 1);
/** Mit weniger Fotos lohnt sich die Inszenierung nicht – dann schwebt eines */
export const NEEDS: Record<Scene, number> = { live: 4, gallery: 3, prints: 3, float: 2, journey: 1, story: 3 };

/** Wie viele Fotos in die Zeit der Seite passen – höchstens so viele, wie ein Tablet gut im Speicher hält */
export const photosFor = (scene: Scene, secs: number, pace?: Pace, lite = false): number => {
  if (scene === "journey") return 1;
  const fit = Math.round(secs / beatOf(scene, pace)) + (scene === "live" ? 5 : scene === "prints" ? 1 : 0);
  return Math.max(scene === "live" ? 6 : NEEDS[scene], Math.min(lite ? 6 : scene === "live" ? 10 : 7, fit));
};
/** Dauer eines Schritts in s: Wand, Stapel, Folge und Reise gehen in der Zeit der Seite genau auf (n Fotos, titled: vorneweg ein Titel) */
export const stepSecs = (scene: Scene, secs: number, n: number, pace?: Pace, titled = false): number =>
  scene === "live"
    ? beatOf(scene, pace)
    : scene === "journey"
      ? Math.max(5, Math.min(beatOf(scene, pace), secs / 4))
      : Math.max(3, secs / (scene === "prints" ? n - 1 : titled ? n + 1 : n));

export const aspectOf = (p: Photo): number => (p.w && p.h ? p.w / p.h : 1.5);
export const isTall = (p: Photo): boolean => aspectOf(p) < 0.91;

/** Lebende Collage: Spalten mit Zeilen, jede Zeile mit gleich breiten Bildern (Zahlen = Anteile) */
type Column = [width: number, rows: [height: number, cells: number][]];
const WIDE: Column[][] = [
  [[600, [[400, 1], [190, 2]]], [548, [[260, 1], [330, 2]]]],
  [[1, [[340, 2], [250, 3]]]],
  [[440, [[1, 1]]], [440, [[1, 1]]], [250, [[1, 1], [1, 1]]]],
  [[772, [[1, 1]]], [376, [[1, 1], [1, 1]]]],
];
const TALL: Column[][] = [[[1, [[450, 1], [250, 2], [250, 2]]]], [[1, [[460, 1], [510, 2]]]], [[1, [[1, 2], [1, 2]]]], [[1, [[1, 1], [1, 1], [1, 1]]]]];

const share = (parts: number[], size: number, gap: number): [at: number, len: number][] => {
  const unit = (size - gap * (parts.length - 1)) / parts.reduce((a, b) => a + b, 0);
  let at = 0;
  return parts.map((p) => {
    const r: [number, number] = [at, p * unit];
    at += p * unit + gap;
    return r;
  });
};
const split = (columns: Column[], w: number, h: number, gap: number): Rect[] => {
  const cols = share(columns.map((c) => c[0]), w, gap);
  return columns.flatMap(([, rows], i) => {
    const ys = share(rows.map((r) => r[0]), h, gap);
    return rows.flatMap(([, n], k) => share(Array(n).fill(1), cols[i][1], gap).map(([x, width]) => ({ left: cols[i][0] + x, top: ys[k][0], width, height: ys[k][1] })));
  });
};

/** Aufteilung für diese Fotos: tall = welche Felder hochkant sind; at rechnet sie auf eine Fläche um */
export interface LivePlan {
  tall: boolean[];
  at: (w: number, h: number) => Rect[];
}
const GAP = 18;
/** Es gewinnt die Aufteilung, in der die meisten Fotos ihr Format behalten; mindestens eines bleibt zum Tauschen übrig */
export const livePlan = (photos: Photo[], w: number, h: number): LivePlan => {
  const tall = photos.filter(isTall).length;
  const plans = (w >= h ? WIDE : TALL)
    .map((c): LivePlan => ({ tall: split(c, w, h, GAP).map((r) => r.width < r.height), at: (ww, hh) => split(c, ww, hh, GAP) }))
    .filter((p) => p.tall.length < photos.length);
  const fit = (p: LivePlan) => {
    const need = p.tall.filter(Boolean).length;
    return (Math.min(need, tall) + Math.min(p.tall.length - need, photos.length - tall)) / p.tall.length;
  };
  return plans.reduce((a, b) => (fit(b) > fit(a) || (fit(b) === fit(a) && b.tall.length > a.tall.length) ? b : a));
};
/** Welches Foto in welchem Feld steht: je Schritt tauscht ein Feld, nie steht ein Foto doppelt */
export const liveState = (photos: Photo[], tall: boolean[], step: number): number[] => {
  const shown = tall.map(() => -1);
  let queue = photos.map((_, i) => i);
  const take = (slot: number) => {
    const free = queue.filter((i) => !shown.includes(i));
    const next = free.find((i) => isTall(photos[i]) === tall[slot]) ?? free[0];
    shown[slot] = next;
    queue = [...queue.filter((i) => i !== next), next];
  };
  tall.forEach((_, i) => take(i));
  // erst die geraden, dann die ungeraden Felder: nie tauschen zwei Nachbarn nacheinander
  const order = [...tall.keys()].sort((a, b) => (a % 2) - (b % 2) || a - b);
  for (let s = 0; s < step; s++) take(order[s % order.length]);
  return shown;
};

/** An der Wand entlang und wieder zurück */
export const pingPong = (step: number, n: number): number => {
  if (n < 2) return 0;
  const k = step % (2 * n - 2);
  return k < n ? k : 2 * n - 2 - k;
};
/** Folge mit Titel (lead = 1): laufende Nummer des Bildes – der Titel steht schon über dem ersten, dort wechselt es nicht */
export const storyImage = (step: number, n: number, lead: 0 | 1): number => Math.floor(step / (n + lead)) * n + Math.max(0, (step % (n + lead)) - lead);

/** Zwei Stellen mit den meisten Einzelheiten (Anteile 0…1), nicht nebeneinander – ohne Messung die Drittelpunkte */
export const details = (l?: Luma | null): { x: number; y: number }[] => {
  if (!l) return [{ x: 0.34, y: 0.4 }, { x: 0.68, y: 0.58 }];
  const busy = (cx: number, cy: number): number => {
    let sum = 0;
    for (let y = Math.floor((cy - 0.18) * l.h); y < (cy + 0.18) * l.h - 1; y++)
      for (let x = Math.floor((cx - 0.18) * l.w); x < (cx + 0.18) * l.w - 1; x++) {
        const i = y * l.w + x;
        sum += Math.abs(l.data[i + 1] - l.data[i]) + Math.abs(l.data[i + l.w] - l.data[i]);
      }
    return sum;
  };
  const spots = [0.28, 0.5, 0.72].flatMap((y) => [0.24, 0.41, 0.59, 0.76].map((x) => ({ x, y, v: busy(x, y) }))).sort((a, b) => b.v - a.v);
  const second = spots.find((s) => Math.hypot(s.x - spots[0].x, s.y - spots[0].y) > 0.3)!;
  return [spots[0], second].map(({ x, y }) => ({ x, y }));
};
/** Blick auf einen Punkt des Bildes (Anteile), das bei z = 1 bw×bh groß ist: nie über den Bildrand hinaus */
export const lookAt = (x: number, y: number, z: number, bw: number, bh: number, w: number, h: number): string => {
  const to = (p: number, size: number, view: number) => Math.max(view - size * z, Math.min(0, view / 2 - p * size * z)).toFixed(1);
  return `translate(${to(x, bw, w)}px,${to(y, bh, h)}px) scale(${z.toFixed(3)})`;
};
