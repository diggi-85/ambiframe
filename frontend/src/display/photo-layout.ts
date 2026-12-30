// Bilderrahmen: Anordnung mehrerer Fotos ohne Beschnitt, Infos in einer Zeile darunter, Ort und Datum
import { css } from "lit";
import { lang } from "../i18n";
import type { Photo, WidgetConfig } from "../types";
import { BASE, cellRect, type Grid, type Orientation, type Pos } from "./grid";

export interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Ein bis vier Fotos (Seitenverhältnisse Breite/Höhe) in eine Fläche w×h legen, ohne eines zu beschneiden: Es gewinnt die
 * Aufteilung mit der größten Bildfläche. row = alle in einer Reihe (hochkant untereinander), nie ein großes mit zwei kleinen.
 */
export const arrange = (aspects: number[], w: number, h: number, gap: number, row = false): Rect[] => {
  const n = aspects.length;
  const options: Rect[][] = [];
  const line = (): Rect[] => {
    const hh = Math.min(h, (w - gap * (n - 1)) / aspects.reduce((s, a) => s + a, 0));
    let x = 0;
    return aspects.map((a) => {
      const r = { left: x, top: 0, width: a * hh, height: hh };
      x += r.width + gap;
      return r;
    });
  };
  const stack = (): Rect[] => {
    const ww = Math.min(w, (h - gap * (n - 1)) / aspects.reduce((s, a) => s + 1 / a, 0));
    let y = 0;
    return aspects.map((a) => {
      const r = { left: 0, top: y, width: ww, height: ww / a };
      y += r.height + gap;
      return r;
    });
  };
  if (!row || w >= h) options.push(line());
  if (!row || w < h) options.push(stack());
  if (n === 3 && !row)
    for (const big of [0, 1, 2]) {
      const [b, c] = [0, 1, 2].filter((i) => i !== big);
      const [A, B, C] = [aspects[big], aspects[b], aspects[c]];
      const put = (x: Rect, y: Rect, z: Rect): void => {
        const out: Rect[] = [];
        out[big] = x;
        out[b] = y;
        out[c] = z;
        options.push(out);
      };
      // großes links, zwei rechts übereinander: beide Spalten gleich hoch
      const k = 1 / (1 / B + 1 / C);
      const H = Math.min(h, (w - gap + gap * k) / (A + k));
      const side = (H - gap) * k;
      if (side > 0) {
        const left = A * H + gap;
        put({ left: 0, top: 0, width: A * H, height: H }, { left, top: 0, width: side, height: side / B }, { left, top: side / B + gap, width: side, height: side / C });
      }
      // großes oben, zwei darunter nebeneinander: beide Zeilen gleich breit
      const W = Math.min(w, (h - gap + gap / (B + C)) / (1 / A + 1 / (B + C)));
      const low = (W - gap) / (B + C);
      if (low > 0) {
        const top = W / A + gap;
        put({ left: 0, top: 0, width: W, height: W / A }, { left: 0, top, width: B * low, height: low }, { left: B * low + gap, top, width: C * low, height: low });
      }
    }
  // vier: zwei Zeilen zu zweit, beide gleich breit
  if (n === 4 && !row) {
    const [a, b] = [aspects[0] + aspects[1], aspects[2] + aspects[3]];
    // Breite W aus: (W - gap) / a + gap + (W - gap) / b = h
    const W = Math.min(w, gap + (h - gap) / (1 / a + 1 / b));
    const [h1, h2] = [(W - gap) / a, (W - gap) / b];
    if (h1 > 0)
      options.push([
        { left: 0, top: 0, width: aspects[0] * h1, height: h1 },
        { left: aspects[0] * h1 + gap, top: 0, width: aspects[1] * h1, height: h1 },
        { left: 0, top: h1 + gap, width: aspects[2] * h2, height: h2 },
        { left: aspects[2] * h2 + gap, top: h1 + gap, width: aspects[3] * h2, height: h2 },
      ]);
  }
  const area = (rs: Rect[]) => rs.reduce((s, r) => s + r.width * r.height, 0);
  // gleich gut: die erste – so bleibt die Reihenfolge der Fotos erhalten
  const best = options.reduce((a, b) => (area(b) > area(a) * 1.001 ? b : a));
  const dx = (w - Math.max(...best.map((r) => r.left + r.width))) / 2;
  const dy = (h - Math.max(...best.map((r) => r.top + r.height))) / 2;
  return best.map((r) => ({ ...r, left: r.left + dx, top: r.top + dy }));
};

/** Zeilen, die Uhr und Infos unter den Bildern belegen */
export const STRIP: Record<Orientation, number> = { landscape: 2, portrait: 3 };

/**
 * Kacheln in die Zeile unter den Bildern legen: die größte links, bis zu zwei weitere übereinander daneben; „Das Wichtigste“
 * unter Ort und Datum. undefined = passt nicht (zu viele oder zu hohe Kacheln) – dann bleiben alle, wo sie sind, und das Foto füllt die Seite.
 */
export const stripLayout = (widgets: WidgetConfig[], o: Orientation, g: Grid): Record<string, Pos> | undefined => {
  const y = g.rows - STRIP[o];
  const rest = widgets.filter((w) => w.type !== "important");
  const hint = widgets.filter((w) => w.type === "important");
  if (rest.length > 3 || hint.length > 1 || rest.some((w) => w.h > 2)) return undefined;
  const out: Record<string, Pos> = {};
  const [big, ...small] = [...rest].sort((a, b) => b.w * b.h - a.w * a.h || a.y - b.y);
  const wide = o === "landscape" ? 3.5 : 4;
  if (big) out[big.id] = { x: 0, y, w: wide, h: 2 };
  small.sort((a, b) => a.y - b.y || a.x - b.x).forEach((w, i) => (out[w.id] = { x: wide, y: y + i, w: 8 - wide, h: 1 }));
  if (hint[0]) out[hint[0].id] = o === "portrait" ? { x: 4, y: y + 2, w: 4, h: 1 } : { x: 8, y: y + 1, w: 4, h: 1 };
  return out;
};

/** In der Zeile sitzt alles um eine gemeinsame Mittellinie: obere Kachel unten, untere oben, die große mittig */
export const stripAlign = (w: WidgetConfig, pos: Pos, g: Grid, o: Orientation): WidgetConfig => {
  const upper = pos.y === g.rows - STRIP[o];
  const align = w.type === "important" ? (o === "landscape" ? "right" : "left") : w.options?.align;
  return { ...w, options: { ...w.options, align, valign: pos.h > 1 ? "center" : upper ? "end" : "start" } };
};

/** Was dauerhaft über der Seite liegt: die Musik (Maße samt Abstand zum Rand, w = 0: keine) und die Laufbänder unten */
export interface Busy {
  w: number;
  h: number;
  top: boolean;
  left: boolean;
  dock: number;
  /** Um so viel ist das Laufband höher als in normaler Größe – die Kacheln rücken zusammen */
  lift?: number;
}

/** Fläche der Bilder und Lage der Zeile darunter (Raster g, verschoben um dx/dy) */
export interface Frame {
  pics: Rect;
  g: Grid;
  dx: number;
  dy: number;
  /** Aufteilung der Zeile: neben einem großen Cover ist es so eng wie hochkant */
  o: Orientation;
}

/**
 * Der Musik Platz machen: entweder ein Streifen oben oder unten über die ganze Breite oder eine Spalte daneben –
 * es gewinnt, was die Bilder größer lässt (im Zweifel der Streifen, dann bleiben sie in der Mitte).
 */
export const frameOf = (g: Grid, o: Orientation, busy: Busy | undefined, aspects: number[], pad: number, gap: number, row = false): Frame => {
  const make = (cut: "none" | "band" | "side"): Frame => {
    const b = busy?.w && cut !== "none" ? busy : undefined;
    const band = cut === "band" && b ? b.h : 0;
    const side = cut === "side" && b ? b.w + 24 : 0;
    // Zeile: 20 px Luft zur Musik, 10 px zu den Laufbändern; der Rand des Rasters zählt mit
    const dy = -Math.max(0, band && !b!.top ? band + 20 - g.padY : 0, busy?.dock ? busy.dock + 10 - g.padY : 0);
    const narrow = side && !b!.top ? side - g.padX : 0;
    const so = narrow > 0 ? "portrait" : o;
    const top = band && b!.top ? Math.max(pad, band + (pad > 40 ? 34 : 18)) : pad;
    const left = side && b!.left ? Math.max(pad, side) : pad;
    const right = side && !b!.left ? Math.max(pad, side) : pad;
    const bottom = cellRect(g, { x: 0, y: g.rows - STRIP[so], w: 1, h: 1 }).top + dy - gap;
    return { pics: { left, top, width: g.w - left - right, height: Math.max(80, bottom - top) }, o: so, g: narrow > 0 ? { ...g, w: g.w - narrow, cols: BASE.portrait.cols } : g, dx: narrow > 0 && b!.left ? narrow : 0, dy };
  };
  if (!busy?.w) return make("none");
  const size = ({ pics }: Frame) => arrange(aspects, pics.width, pics.height, 18, row).reduce((s, r) => s + r.width * r.height, 0);
  const [band, side] = [make("band"), make("side")];
  return side.pics.width > 240 && size(side) > size(band) * 1.2 ? side : band;
};

/** Ort und Aufnahmezeit als zwei Zeilen („Norderney“, „August 2023 · vor 3 Jahren“); undefined = nichts bekannt */
export const photoCaption = (photo: Photo, now = new Date()): { title: string; sub: string } | undefined => {
  const all = [photo, ...(photo.more ?? [])];
  const place = photo.place && all.every((p) => p.place === photo.place) ? photo.place : "";
  const m = photo.taken?.match(/^(\d{4})-(\d\d)-(\d\d)$/);
  let when = "";
  let ago = "";
  if (m) {
    const [y, mo, d] = [Number(m[1]), Number(m[2]) - 1, Number(m[3])];
    const date = new Date(y, mo, d);
    const sameDay = all.every((p) => p.taken === photo.taken);
    const sameMonth = all.every((p) => p.taken?.slice(0, 7) === photo.taken!.slice(0, 7));
    if (sameMonth) {
      // mehrere Fotos eines Tages: der ganze Tag, sonst reicht der Monat
      when = new Intl.DateTimeFormat(lang(), { ...(sameDay && all.length > 1 ? { day: "numeric" } : {}), month: "long", year: "numeric" }).format(date);
      const years = now.getFullYear() - y - (now.getMonth() < mo || (now.getMonth() === mo && now.getDate() < d) ? 1 : 0);
      if (years > 0) ago = new Intl.RelativeTimeFormat(lang()).format(-years, "year");
    }
  }
  if (place) return { title: place, sub: [when, ago].filter(Boolean).join(" · ") };
  return when ? { title: when, sub: ago } : undefined;
};

/**
 * Langsames Zoomen/Schwenken je Foto in wechselnder Richtung (rein, raus, Schwenk, zur anderen Ecke) – fest je Bild,
 * damit es beim Neuzeichnen nicht springt. Stärke: soft halb, strong 1,8-fach; off = steht.
 */
export const kenBurns = (url: string, motion?: string): string => {
  if (motion === "off") return "--af-photo-motion:none";
  const k = motion === "soft" ? 0.5 : motion === "strong" ? 1.8 : 1;
  let h = 0;
  for (const c of url) h = (h * 31 + c.charCodeAt(0)) | 0;
  const v = [
    [0.02, 0, 0, 0.12, -1.2, -0.8],
    [0.12, 1, 0.6, 0.02, 0, 0],
    [0.08, -2, 0, 0.08, 2, 0],
    [0.02, 0, 0, 0.12, 1.2, 0.8],
  ][Math.abs(h) % 4];
  const t = (s: number, x: number, y: number) => `scale(${(1 + s * k).toFixed(3)}) translate(${(x * k).toFixed(2)}%,${(y * k).toFixed(2)}%)`;
  return `--kb-a:${t(v[0], v[1], v[2])};--kb-b:${t(v[3], v[4], v[5])}`;
};

/** Fotos tönen (design.photo_tint) – für Seite und Bühne */
export const tintStyles = css`
  /* Fotos tönen: Ebenen über dem Foto, die sich mit ihm mischen (nur CSS, folgt Palette und Hell/Dunkel) */
  .tint {
    position: absolute;
    inset: var(--af-photo-inset, 0);
    pointer-events: none;
  }
  /* E-Ink zeigt Graustufen – keine Farbe zurück ins Foto */
  :host-context([eink]) .tint {
    display: none;
  }
  .tint i {
    position: absolute;
    inset: 0;
  }
  .tint.accent i:first-child {
    background: var(--af-accent);
    mix-blend-mode: color;
    opacity: 0.28;
  }
  /* Duoton: entsättigen, Lichter in Akzentfarbe, Schatten in Hintergrundfarbe – dunkel genug für weiße Schrift */
  .tint.duotone i:nth-child(1) {
    background: #808080;
    mix-blend-mode: saturation;
    opacity: 0.88;
  }
  .tint.duotone i:nth-child(2) {
    background: color-mix(in srgb, var(--af-accent) 70%, #fff);
    mix-blend-mode: multiply;
  }
  .tint.duotone i:nth-child(3) {
    background: color-mix(in srgb, var(--af-bg) 35%, #000);
    mix-blend-mode: lighten;
  }
`;
