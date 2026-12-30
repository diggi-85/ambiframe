// Grafik schonen (display.lite): Zeichnet das Gerät ruckelig, stehen Hintergrund und Pulse still – sie sind das Einzige,
// was sonst ständig neu gezeichnet wird. Automatisch nur, wenn es hilft: verglichen wird mit und ohne Bewegung, ein
// 30-Hz-Fernseher bleibt also, wie er ist. Der Browser verrät über http weder Speicher noch Grafikchip, deshalb gemessen.
import type { ReactiveController } from "lit";
import { readLocal, writeLocal } from "../util";
import type { AfDisplay } from "./display";
import { setFps } from "./health";

const KEY = "ambiframe-saver";
/** So lange gilt ein Ergebnis, dann wird neu gemessen – eine neue Fassung oder ein Neustart des Geräts kann es ändern */
const KEEP_MS = 7 * 86400e3;
/** Nach dem Seitenwechsel erst zur Ruhe kommen lassen; danach höchstens alle paar Minuten messen */
const SETTLE_MS = 8000;
const EVERY_MS = 5 * 60e3;

/** Bilder je Sekunde; undefined, wenn währenddessen nichts gezeichnet wurde (Bildschirm aus) */
export const frameRate = (ms = 2000): Promise<number | undefined> =>
  new Promise((done) => {
    let n = 0;
    let from = 0;
    const giveUp = window.setTimeout(() => done(undefined), ms * 3);
    const frame = (at: number): void => {
      from ||= at;
      if (at - from < ms) {
        n++;
        requestAnimationFrame(frame);
        return;
      }
      clearTimeout(giveUp);
      done((n * 1000) / (at - from));
    };
    requestAnimationFrame(frame);
  });

/** Ruckelt es mit Bewegung, und läuft es ohne deutlich besser? */
export const helps = (moving: number, still: number): boolean => moving < 40 && still > moving * 1.3;

export class Smooth implements ReactiveController {
  private timer?: number;
  private last = 0;
  private hits = 0;

  constructor(private readonly d: AfDisplay) {
    d.addController(this);
    d.saver = Date.now() - Number(readLocal(KEY) ?? 0) < KEEP_MS;
  }

  hostDisconnected(): void {
    clearTimeout(this.timer);
  }

  /** Nach jedem Seitenwechsel aufgerufen */
  watch(): void {
    clearTimeout(this.timer);
    const d = this.d;
    if (d.preview || d.streamMode || d.eink || d.saver || d.display?.lite !== undefined || Date.now() - this.last < EVERY_MS) return;
    this.timer = window.setTimeout(() => void this.check(), SETTLE_MS);
  }

  private async check(): Promise<void> {
    const d = this.d;
    const page = d.currentPageId;
    const disturbed = () => d.busy || document.hidden || !d.isConnected || d.currentPageId !== page;
    if (disturbed()) return;
    const moving = await frameRate();
    if (moving === undefined || disturbed()) return;
    this.last = Date.now();
    setFps(moving);
    if (moving >= 40) {
      this.hits = 0;
      return;
    }
    d.saver = true;
    await d.updateComplete;
    const still = await frameRate();
    // Zweimal hintereinander, damit ein einzelner Ruckler (Update im Hintergrund) nichts festlegt
    const good = still !== undefined && !disturbed() && helps(moving, still);
    this.hits = good ? this.hits + 1 : 0;
    d.saver = this.hits >= 2;
    if (d.saver) {
      setFps(still!);
      writeLocal(KEY, String(Date.now()));
    } else if (good) this.last = 0; // Verdacht: schon auf der nächsten Seite noch einmal
  }
}
