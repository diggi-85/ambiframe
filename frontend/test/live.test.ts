// @vitest-environment happy-dom
// Live-Daten nach einem HA-Neustart: Die Verbindung steht wieder, bevor Wetter und Ambiframe geladen sind
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ForecastStore } from "../src/data";
import { keepLive, LIVE_RETRY_MS } from "../src/live";
import { templateCondition } from "../src/template";
import type { Hass } from "../src/types";

/** HA-Verbindung wie home-assistant-js-websocket: Nummern beginnen nach jedem Wiederverbinden von vorn */
const fakeHa = () => {
  let id = 0;
  const ready: (() => void)[] = [];
  const subs = new Map<number, { type: string; push: (m: unknown) => void }>();
  const ha = {
    loaded: true,
    subs,
    stopped: [] as number[],
    restart(loaded: boolean) {
      id = 0;
      subs.clear();
      ha.loaded = loaded;
      ready.forEach((cb) => cb());
    },
    push: (type: string, m: unknown) => [...subs.values()].filter((s) => s.type === type).forEach((s) => s.push(m)),
    hass: {
      states: {},
      connection: {
        subscribeMessage: async (push: (m: unknown) => void, m: { type: string }, options?: { resubscribe?: boolean }) => {
          expect(options?.resubscribe).toBe(false); // sonst erneuert HA zusätzlich selbst
          const mine = ++id;
          if (!ha.loaded) throw { code: "unknown_command", message: "Unknown command." };
          subs.set(mine, { type: m.type, push });
          return () => (ha.stopped.push(mine), subs.delete(mine));
        },
        addEventListener: (_e: string, cb: () => void) => void ready.push(cb),
        removeEventListener: (_e: string, cb: () => void) => void ready.splice(ready.indexOf(cb), 1),
      },
    } as unknown as Hass,
  };
  return ha;
};
const settle = () => vi.advanceTimersByTimeAsync(0);

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

describe("keepLive", () => {
  it("versucht es nach einem Neustart weiter, bis HA so weit ist, und bestellt nie fremde Abos ab", async () => {
    const ha = fakeHa();
    const got: unknown[] = [];
    const stop = keepLive(ha.hass, (m) => got.push(m), { type: "x" });
    await settle();
    ha.restart(false);
    await settle();
    expect(ha.subs.size).toBe(0);
    ha.loaded = true;
    await vi.advanceTimersByTimeAsync(LIVE_RETRY_MS);
    ha.push("x", 1);
    expect(got).toEqual([1]);
    expect(ha.stopped).toEqual([]);
    stop();
    expect(ha.stopped).toEqual([2]); // nur das eigene, aktuelle
    ha.restart(true);
    await vi.advanceTimersByTimeAsync(LIVE_RETRY_MS * 2);
    expect(ha.subs.size).toBe(0);
  });

  it("räumt auf, wenn schon vor der Antwort abbestellt wurde", async () => {
    const ha = fakeHa();
    keepLive(ha.hass, () => undefined, { type: "x" })();
    await settle();
    expect(ha.subs.size).toBe(0);
  });
});

describe("Nach einem Neustart", () => {
  it("rechnen Bedingungen mit Vorlage weiter; bis dahin gilt der letzte Wert", async () => {
    const ha = fakeHa();
    const on = () => templateCondition(ha.hass, "{{ is_state('light.a', 'on') }}");
    expect(on()).toBe(false);
    await settle();
    ha.push("ambiframe/template/subscribe", { result: true });
    expect(on()).toBe(true);
    ha.restart(false);
    await settle();
    expect(on()).toBe(true);
    ha.loaded = true;
    await vi.advanceTimersByTimeAsync(LIVE_RETRY_MS);
    ha.push("ambiframe/template/subscribe", { result: false });
    expect(on()).toBe(false);
  });

  it("kommt das Wetter wieder, auch wenn es später lädt; ohne Display wird es abbestellt", async () => {
    const ha = fakeHa();
    ha.loaded = false;
    const store = new ForecastStore();
    store.setHass(ha.hass);
    expect(store.get("weather.home", "daily")).toBeUndefined();
    await settle();
    ha.loaded = true;
    await vi.advanceTimersByTimeAsync(LIVE_RETRY_MS);
    ha.push("weather/subscribe_forecast", { forecast: [{ datetime: "2026-12-25", temperature: 3 }] });
    expect(store.get("weather.home", "daily")).toHaveLength(1);
    store.dispose();
    expect(ha.subs.size).toBe(0);
  });
});
