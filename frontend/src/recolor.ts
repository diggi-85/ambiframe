/**
 * Einen Stil umfärben – für Cover, Foto, Tagesverlauf, Paletten und eigene Farben: Jeder feste Farbwert, auch in gemalten
 * Hintergründen (Verläufe, SVG), bekommt den neuen Farbton. Helligkeit und Abstufung bleiben, damit bleiben auch Charakter und
 * Kontraste des Stils. Grautöne, Schwarz und Weiß (Schatten, Glanz) sind nicht gemeint.
 */
import { hexOf, rgbToHsl, type Hsl } from "./display/cover";

type Rgb = [number, number, number];

export const luminance = ([r, g, b]: number[]) => {
  const f = (x: number) => ((x /= 255) <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};

/** Jede feste Farbe in einem Wert: #hex, %23hex (in SVG-Adressen), rgb()/rgba() */
const LITERAL = /(#|%23)([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![0-9a-z])|rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*([,/][^)]*)?\)/gi;
const wide = (h: string) => (h.length < 6 ? [...h].map((c) => c + c).join("") : h);
const rgbOf = (h: string): Rgb => [0, 2, 4].map((i) => parseInt(wide(h).slice(i, i + 2), 16)) as Rgb;
/** Buntheit 0–1: ab hier ist es eine Farbe und kein Grau */
const chroma = (c: Rgb) => (Math.max(...c) - Math.min(...c)) / 255;
export const COLORED = 0.03;

/** Alle festen Farben eines Wertes (für Tests und die Frage „malt der Stil in Farbe?“) */
export const literals = (value: string): Rgb[] =>
  [...value.matchAll(LITERAL)].map((m) => (m[2] ? rgbOf(m[2]) : ([m[3], m[4], m[5]].map(Number) as Rgb)));
export const isColored = (value?: string, min = COLORED): boolean => !!value && literals(value).some((c) => chroma(c) >= min);

export const toHsl = (hex: string): Hsl | undefined => {
  const c = literals(hex)[0];
  return c && rgbToHsl(...c);
};

export interface Dye {
  /** Farbfamilien des Stils und ihr neuer Ton; jede Farbe geht mit der nächstgelegenen (bis 45° entfernt) */
  map: [from: string | undefined, to: Hsl | undefined][];
  /** Töne für weitere Farbfamilien, die der Stil mitbringt */
  more: Hsl[];
  /** Feste Zuordnung (Hintergrund, Karte, Akzent) – gilt auch dort, wo die Farbe in einem Bild vorkommt */
  swap?: [from: string | undefined, to: string | undefined][];
  /** Helligkeit anpassen, wenn der neue Grund heller oder dunkler ist */
  light?: (lum: number) => number;
  /** Dunkles Gelb entschlammen (deep), Wert = Farbton des Grundes; fehlt = die Farben sind gewählt und bleiben */
  deep?: number;
}

/**
 * Gelb leuchtet nur hell. Dunkel wird es Schlamm und Oliv – darum rückt es dort zu warmem Braunrot, Gelbgrün zu
 * Flaschengrün, beide etwas ruhiger. Je heller die Farbe, desto weniger; helle Töne bleiben, wie sie sind.
 * lead: Farbton des Grundes – neben Gelb bleibt auch der gelbgrüne Nachbar warm.
 */
export const deep = (c: Hsl, lum: number, lead = c.h): Hsl => {
  const k = Math.max(0, Math.min(1, (0.45 - lum) / 0.2));
  if (!k || c.h < 20 || c.h > 145) return c;
  const to = c.h < 62 || (c.h < 92 && lead >= 20 && lead < 62) ? 20 + (c.h - 20) * 0.19 : 138 + (c.h - 62) * 0.084;
  return { ...c, h: c.h + (to - c.h) * k, s: c.s * (1 - 0.35 * k * Math.sin((Math.PI * (c.h - 20)) / 125)) };
};

/** Farbton und Sättigung neu, wahrgenommene Helligkeit wie vorher */
export const sameLight = (h: number, s: number, lum: number): Rgb => {
  let [lo, hi, best] = [0, 1, [0, 0, 0] as Rgb];
  for (let i = 0; i < 12; i++) {
    const l = (lo + hi) / 2;
    best = rgbOf(hexOf({ h, s, l }).slice(1));
    if (luminance(best) < lum) lo = l;
    else hi = l;
  }
  return best;
};
export const hexRgb = (c: Rgb) => c.map((v) => v.toString(16).padStart(2, "0")).join("");
export const turn = (from: number, to: number) => ((to - from + 540) % 360) - 180;

export const recolor = (tokens: Record<string, string>, dye: Dye): Record<string, string> => {
  const swap = new Map((dye.swap ?? []).flatMap(([a, b]) => {
    const [from, to] = [a && literals(a)[0], b && literals(b)[0]];
    return from && to ? [[from.join(), to] as [string, Rgb]] : [];
  }));
  const families = dye.map.flatMap(([from, to]) => (to && isColored(from) ? [{ from: toHsl(from!)!, to }] : []));
  const more = [...dye.more];
  const one = (c: Rgb): Rgb => {
    const fixed = swap.get(c.join());
    if (fixed) return fixed;
    if (chroma(c) < COLORED) return c;
    const x = rgbToHsl(...c);
    const near = families.map((f) => ({ f, d: Math.abs(turn(f.from.h, x.h)) })).sort((a, b) => a.d - b.d)[0];
    let f = near?.f;
    if ((!f || near.d >= 45) && more.length) families.push((f = { from: x, to: more.shift()! }));
    if (!f) return c;
    // Nachbartöne bleiben Nachbarn, rücken aber zusammen; blasse Vorlagen machen auch den Stil blasser
    const lum = luminance(c);
    const to = dye.light ? dye.light(lum) : lum;
    const plain = { h: (f.to.h + turn(f.from.h, x.h) * 0.4 + 360) % 360, s: Math.min(1, x.s * Math.min(1.35, f.to.s / (f.from.s || 1)), f.to.s * 1.15), l: 0 };
    let { h, s: sat } = dye.deep === undefined ? plain : deep(plain, to, dye.deep);
    // Bei gleicher Helligkeit wird ein sanftes Orange sonst zu grellem Türkis: höchstens wenig bunter als die Vorlage
    const most = chroma(c) * 1.2;
    while (sat > 0.02 && chroma(sameLight(h, sat, to)) > most) sat *= 0.92;
    return sameLight(h, sat, to);
  };
  const dyed = (value: string) =>
    value.replace(LITERAL, (_, mark: string | undefined, h: string, r: string, g: string, b: string, a: string | undefined) =>
      mark ? `${mark}${hexRgb(one(rgbOf(h)))}${h.length === 8 ? h.slice(6) : h.length === 4 ? h[3] + h[3] : ""}` : `rgb${a ? "a" : ""}(${one([r, g, b].map(Number) as Rgb).join(", ")}${a ?? ""})`,
    );
  return Object.fromEntries(Object.entries(tokens).map(([k, v]) => [k, dyed(String(v))]));
};
