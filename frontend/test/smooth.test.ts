// @vitest-environment happy-dom
// Grafik schonen: nur, wenn das Gerät ruckelt und es ohne Bewegung wirklich besser läuft
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { deviceHealth } from "../src/display/health";
import { helps, Smooth } from "../src/display/smooth";

describe("Grafik schonen", () => {
  let fps: number;
  let still: number;
  let d: { saver: boolean } & Record<string, unknown>;

  beforeEach(() => {
    const store = new Map<string, string>();
    vi.stubGlobal("localStorage", { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) });
    vi.useFakeTimers({ now: 1e12 });
    d = { addController: () => undefined, saver: false, preview: false, busy: false, isConnected: true, currentPageId: "a", updateComplete: Promise.resolve(true), display: {} };
    vi.stubGlobal("requestAnimationFrame", (f: (t: number) => void) => setTimeout(() => f(performance.now()), 1000 / (d.saver ? still : fps)));
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  const page = async (s: Smooth) => {
    s.watch();
    await vi.advanceTimersByTimeAsync(20e3);
  };

  it("30-Hz-Bildschirm ist kein schwaches Gerät", () => {
    expect(helps(30, 30)).toBe(false);
    expect(helps(22, 55)).toBe(true);
    expect(helps(58, 60)).toBe(false);
  });

  it("ruckelt es auf zwei Seiten und hilft Stillstand, bleibt es dabei – auch nach dem Neuladen", async () => {
    [fps, still] = [20, 60];
    const s = new Smooth(d as never);
    await page(s);
    expect(d.saver).toBe(false); // einmal kann Zufall sein
    await page(s);
    expect(d.saver).toBe(true);
    d.saver = false;
    new Smooth(d as never);
    expect(d.saver).toBe(true);
    // nach einer Woche wird neu entschieden
    vi.setSystemTime(1e12 + 8 * 86400e3);
    new Smooth(d as never);
    expect(d.saver).toBe(false);
  });

  it("hilft Stillstand nicht, bewegt sich weiter alles; gemessen wird höchstens alle fünf Minuten", async () => {
    [fps, still] = [30, 30];
    const s = new Smooth(d as never);
    await page(s);
    expect(d.saver).toBe(false);
    expect((await deviceHealth()).fps).toBe(30);
    fps = 20;
    await page(s);
    expect((await deviceHealth()).fps).toBe(30);
  });

  it("Bildschirm aus, Klingel oder eigene Wahl: nichts wird gemessen oder umgestellt", async () => {
    [fps, still] = [20, 60];
    const s = new Smooth(d as never);
    d.busy = true;
    await page(s);
    d.busy = false;
    d.display = { lite: false };
    await page(s);
    await page(s);
    expect(d.saver).toBe(false);
    d.display = {};
    vi.stubGlobal("requestAnimationFrame", () => 0); // zeichnet nichts
    await page(s);
    await page(s);
    expect(d.saver).toBe(false);
  });
});
