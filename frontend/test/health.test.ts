// @vitest-environment happy-dom
// @vitest-environment-options {"url": "http://localhost:8123/ambiframe"}
// Gerätezustand: Protokoll übersteht Neuladen, ist begrenzt, Bericht enthält Bildschirm und Kamera-Pannen
import { describe, expect, it } from "vitest";
// Node ab Version 25 verdeckt das localStorage der Testumgebung (wie in display.test.ts)
if (typeof globalThis.localStorage === "undefined") {
  const data = new Map<string, string>();
  Object.defineProperty(globalThis, "localStorage", {
    value: { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, String(v)), removeItem: (k: string) => void data.delete(k), clear: () => data.clear() },
    configurable: true,
  });
}
import { countStall, deviceHealth, healthLog, logHealth } from "../src/display/health";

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
