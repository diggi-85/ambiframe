// Rundum-Bild: ein Bogen aus Einzelbildern (Dateiname endet auf „-360-<Spalten>x<Zeilen>“). Dreht sich beim Erscheinen und zu einer neuen Ansicht.
import { define } from "./base";

/** Spalten und Zeilen aus dem Dateinamen, z. B. „/local/auto-360-8x10.webp“ → [8, 10] */
export const sheetOf = (src: unknown): [number, number] | undefined => {
  const m = /-360-(\d{1,2})x(\d{1,2})\.\w+(?:[?#].*)?$/.exec(String(src ?? ""));
  return m && +m[1] && +m[2] ? [+m[1], +m[2]] : undefined;
};

/** Weg von einem Einzelbild zum anderen, immer die kürzere Richtung */
export const turnWay = (from: number, to: number, count: number): number => {
  const d = (((to - from) % count) + count) % count;
  return d > count / 2 ? d - count : d;
};

export interface TurnScene {
  src: string;
  /** Einzelbild, auf dem das Auto stehen bleibt (ab 0) */
  frame: number;
  lively: boolean;
}

const ROUND_MS = 7000;

// in den Tests ohne Browser gibt es HTMLElement nicht
const Base = globalThis.HTMLElement ?? (class {} as typeof HTMLElement);

export class AfTurntable extends Base {
  private now?: TurnScene;
  private at?: number;
  private raf = 0;
  private wait = 0;
  private run = 0;
  private sheet?: ImageBitmap;

  set scene(next: TurnScene) {
    const old = this.now;
    this.now = next;
    if (old?.src !== next.src) this.at = undefined;
    if (this.isConnected && (old?.src !== next.src || old.frame !== next.frame || (old.lively && !next.lively))) void this.go();
  }

  connectedCallback(): void {
    if (this.now) void this.go();
  }

  disconnectedCallback(): void {
    this.halt();
    this.at = undefined;
  }

  private halt(): void {
    this.run++;
    cancelAnimationFrame(this.raf);
    clearTimeout(this.wait);
    // der ausgepackte Bogen braucht viel Speicher – nur halten, solange gedreht wird
    this.sheet?.close();
    this.sheet = undefined;
    this.removeAttribute("turning");
  }

  private async go(): Promise<void> {
    this.halt();
    const run = this.run;
    const { src, frame, lively } = this.now!;
    const grid = sheetOf(src);
    if (!grid) return;
    const count = grid[0] * grid[1];
    const to = Math.min(Math.max(0, frame), count - 1);
    const moves = lively && !document.hidden && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const first = this.at === undefined;
    const from = first ? 0 : this.at!;
    const way = first && !to ? count : turnWay(from, to, count);
    this.toggleAttribute("turning", moves && !!way && (!first || !!to));
    const img = new Image();
    img.src = src;
    try {
      await img.decode();
      const sheet = await createImageBitmap(img);
      if (run !== this.run) return sheet.close();
      this.sheet = sheet;
    } catch {
      return this.removeAttribute("turning");
    }
    if (!moves || !way) {
      this.draw(to, grid);
      return this.halt();
    }
    this.draw(from, grid);
    // erst drehen, wenn der Seitenwechsel vorbei ist
    this.wait = window.setTimeout(() => {
      const ms = Math.max(900, (Math.abs(way) / count) * ROUND_MS);
      const start = performance.now();
      const step = () => {
        const p = Math.min(1, (performance.now() - start) / ms);
        const n = Math.round(from + (way * (1 - Math.cos(Math.PI * p))) / 2);
        this.draw(((n % count) + count) % count, grid);
        if (p < 1) this.raf = requestAnimationFrame(step);
        else this.halt();
      };
      step();
    }, first ? 1200 : 0);
  }

  private draw(n: number, [cols, rows]: [number, number]): void {
    const s = this.sheet!;
    const [w, h] = [Math.floor(s.width / cols), Math.floor(s.height / rows)];
    let c = this.querySelector("canvas");
    if (c && this.at === n && c.width === w) return;
    if (!c) this.append((c = document.createElement("canvas")));
    if (c.width !== w || c.height !== h) Object.assign(c, { width: w, height: h });
    this.at = n;
    const g = c.getContext("2d")!;
    g.clearRect(0, 0, w, h);
    g.drawImage(s, (n % cols) * w, Math.floor(n / cols) * h, w, h, 0, 0, w, h);
  }
}
define("af-turntable", AfTurntable);
