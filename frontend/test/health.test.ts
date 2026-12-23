// @vitest-environment happy-dom
// @vitest-environment-options {"url": "http://localhost:8123/ambiframe"}
// Gerätezustand: Protokoll übersteht Neuladen, ist begrenzt, Bericht enthält Bildschirm und Kamera-Pannen
import { describe, expect, it, vi } from "vitest";
// Node ab Version 25 verdeckt das localStorage der Testumgebung (wie in display.test.ts)
if (typeof globalThis.localStorage === "undefined") {
  const data = new Map<string, string>();
  Object.defineProperty(globalThis, "localStorage", {
    value: { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, String(v)), removeItem: (k: string) => void data.delete(k), clear: () => data.clear() },
    configurable: true,
  });
}
import { countStall, deviceHealth, healthLog, logHealth, logStart, markAlive, markReload, reloadRhythm, type HealthLog } from "../src/display/health";

describe("Gerätezustand", () => {
  it("führt ein begrenztes Protokoll und meldet Pannen und Bildschirm", async () => {
    localStorage.clear();
    for (let i = 0; i < 40; i++) logHealth("error", `Fehler ${i}`);
    logHealth("heal", "Verbindung zu Home Assistant verloren");
    expect(healthLog()).toHaveLength(30);
    expect(healthLog().at(-1)).toMatchObject({ kind: "heal" });
    countStall();
    const h = await deviceHealth();
    expect(h.stalls).toBe(1);
    expect(h.screen).toMatch(/^\d+×\d+@/);
    expect(h.log).toHaveLength(15);
  });
});

describe("Warum neu gestartet?", () => {
  const last = () => healthLog().at(-1)!;
  it("eigener Grund, abgestürzt, neu eingehängt", () => {
    localStorage.clear();
    // Erster Start dieser Seite, letztes Lebenszeichen ohne ordentliches Verlassen → Absturz
    markAlive();
    logStart();
    expect(last()).toMatchObject({ kind: "start", cause: "crash" });
    // Zweiter Start in derselben Seite → nur neu eingehängt
    logStart();
    expect(last().cause).toBe("mount");
    // Von Ambiframe selbst neu geladen → Grund steht da, gilt nicht als „von außen“
    markReload("Neue Version installiert");
    logStart();
    expect(last().text).toContain("Neue Version installiert");
    expect(last().cause).toBeUndefined();
  });

  it("ordentlich verlassen und wieder geöffnet zählt als „von außen“", async () => {
    vi.resetModules();
    const fresh = await import("../src/display/health");
    fresh.markAlive(true);
    fresh.logStart();
    expect(last().cause).toBe("outside");
  });

  it("erkennt den Takt nur bei gleichmäßigen Abständen", () => {
    const at = (...min: number[]): HealthLog[] => min.map((m) => ({ at: m * 60e3, kind: "start", text: "", cause: "outside" }));
    expect(reloadRhythm(at(0, 100, 201, 300))).toBe(100);
    expect(reloadRhythm(at(0, 100, 130, 300))).toBeUndefined();
    expect(reloadRhythm(at(0, 1, 2, 3))).toBeUndefined(); // jemand tippt mehrmals auf „Neu laden“
    expect(reloadRhythm(at(0, 60, 120))).toBeUndefined();
  });
});
