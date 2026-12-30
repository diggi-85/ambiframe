// Werkzeug für die bewegten Bilder: Maße, Ebenen, Bewegungen und die organische Form

export interface Stage {
  /** Breite und Höhe in Zeichnungseinheiten (Fläche immer wie 1280 × 800) */
  W: number;
  H: number;
  /** Eine Ebene: Lage und Größe in Zeichnungseinheiten, darin eine Zeichnung mit denselben Maßen oder weitere Ebenen */
  box(x: number, y: number, w: number, h: number, move: string, svg: string): string;
  /** Weg hin und zurück: x/y in Einheiten, r in Grad – wächst mit der Stärke */
  sway(seconds: number, by: { x?: number; y?: number; r?: number }): string;
  /** nahtlos immer weiter; steps = in Schritten statt gleitend */
  pass(seconds: number, x: number, y: number, steps?: number): string;
}

const n = (v: number) => +v.toFixed(2);
const back = "ease-in-out var(--at) infinite alternate";

export const stage = (w: number, h: number): Stage => {
  const u = Math.sqrt((w * h) / (1280 * 800));
  return {
    W: w / u,
    H: h / u,
    box: (x, y, bw, bh, move, svg) => `<i style="left:${n(x * u)}px;top:${n(y * u)}px;width:${n(bw * u)}px;height:${n(bh * u)}px;${move}">${!svg || svg.startsWith("<i") ? svg : `<svg viewBox="0 0 ${n(bw)} ${n(bh)}">${svg}</svg>`}</i>`,
    sway: (s, { x = 0, y = 0, r = 0 }) => `animation:sway calc(${s}s * var(--ls)) ${back};--x:calc(${n(x * u)}px * var(--amp));--y:calc(${n(y * u)}px * var(--amp));--r:calc(${r}deg * var(--amp))`,
    pass: (s, x, y, steps) => `animation:pass calc(${s}s * var(--ls)) ${steps ? `steps(${steps})` : "linear"} var(--at) infinite;--x:${n(x * u)}px;--y:${n(y * u)}px`,
  };
};

export const turn = (seconds: number, reverse = false): string => `animation:turn calc(${seconds}s * var(--ls)) linear var(--at) infinite${reverse ? " reverse" : ""}`;
/** Atmen in Breite und Höhe gegeneinander; fx/fy = Grundform (1 = rund) */
export const stretch = (seconds: number, sx: number, sy = sx, fx = 1, fy = 1): string =>
  `animation:stretch calc(${seconds}s * var(--ls)) ${back};--fx:${fx};--fy:${fy};--sx:calc(${sx} * var(--amp));--sy:calc(${sy} * var(--amp))`;
export const beat = (seconds: number, from: number, to: number, shift = 0): string => `animation:beat calc(${seconds}s * var(--ls)) ease-in-out calc(var(--at) - ${shift}s) infinite alternate;--o:${from};--p:${to}`;

export interface Contour {
  d: string;
  min: number;
  max: number;
}
/** Geschlossene, weiche Form um (c, c): Halbmesser R, darauf Wellen [Anzahl, Höhe als Anteil von R, Verschiebung] */
export const contour = (R: number, waves: [number, number, number][], c = 0): Contour => {
  const N = 120;
  const r = Array.from({ length: N }, (_, i) => R * (1 + waves.reduce((s, [k, a, f]) => s + a * Math.sin((k * i * 2 * Math.PI) / N + f), 0)));
  const at = (i: number): [number, number] => [c + r[i % N] * Math.cos((i * 2 * Math.PI) / N), c + r[i % N] * Math.sin((i * 2 * Math.PI) / N)];
  const mid = (i: number) => {
    const [a, b] = [at(i), at(i + 1)];
    return `${n((a[0] + b[0]) / 2)} ${n((a[1] + b[1]) / 2)}`;
  };
  return { d: `M${mid(0)}${Array.from({ length: N }, (_, i) => `Q${at(i + 1).map(n).join(" ")} ${mid(i + 1)}`).join("")}Z`, min: Math.min(...r), max: Math.max(...r) };
};
