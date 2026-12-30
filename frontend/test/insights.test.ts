// @vitest-environment happy-dom
// Was der Verlauf verrät: Akku-Datum, Abweichungen, beste Startzeit
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { bestStart, forgetInsights, groupUnusual, insight, type UnusualItem } from "../src/insights";
import { batteryOverview, untilText } from "../src/util";
import { loadTiles } from "../src/widgets/registry";
import { priceCache } from "../src/widgets/energy";

await loadTiles(); // Kacheln, die sonst erst mit ihrer Seite kommen

const NOW = new Date(2026, 9, 30, 9, 30).getTime();
const inDays = (d: number) => new Date(NOW + d * 864e5).toISOString();
const st = (entity_id: string, state: string, attributes: Record<string, unknown> = {}) => ({ entity_id, state, attributes, last_changed: new Date(NOW - 20 * 60e3).toISOString(), last_updated: "" });
const hassOf = (list: ReturnType<typeof st>[], answer: (msg: any) => unknown = () => ({})) =>
  ({ language: "de", states: Object.fromEntries(list.map((s) => [s.entity_id, s])), callWS: vi.fn(async (msg: any) => answer(msg)), callService: vi.fn() }) as any;
const battery = (id: string, level: number) => st(`sensor.${id}`, String(level), { device_class: "battery", unit_of_measurement: "%", friendly_name: id });
const mount = async (tag: string, hass: any, options: object) => {
  const el = document.createElement(tag) as any;
  Object.assign(el, { hass, options });
  document.body.append(el);
  for (let i = 0; i < 6; i++) await new Promise((r) => queueMicrotask(() => r(0))), await el.updateComplete;
  return el.renderRoot.textContent.replace(/\s+/g, " ").trim() as string;
};

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"], now: NOW });
  forgetInsights();
  priceCache.homes = {};
  priceCache.at = 0;
});
afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
});

describe("Akku-Vorhersage", () => {
  it("wird mit der Entfernung ungenauer", () => {
    expect(untilText({ until: new Date(inDays(1)) } as any)).toMatch(/Tag/);
    expect(untilText({ until: new Date(inDays(30)) } as any)).toContain("29. November");
    expect(untilText({ until: new Date(inDays(200)) } as any)).toContain("Mai");
    expect(untilText({ far: true } as any)).toMatch(/über ein Jahr/);
    expect(untilText({} as any)).toBe("");
    expect(untilText({ until: new Date(inDays(30)) } as any, true)).toBe("bis 29. Nov.");
    expect(untilText({ far: true } as any, true)).toBe("über 1 Jahr");
  });

  it("nimmt Zubehör auf, das bald leer ist, und sortiert nach Dringlichkeit", () => {
    const hass = hassOf([battery("melder", 40), battery("fernbedienung", 12), battery("taster", 60)]);
    const f = { "sensor.melder": { until: inDays(5) }, "sensor.fernbedienung": { until: inDays(25) }, "sensor.taster": { until: inDays(300) } };
    expect(batteryOverview(hass, {}, f).low.map((x) => x.id)).toEqual(["sensor.melder", "sensor.fernbedienung"]);
    expect(batteryOverview(hass, { weeks: 1 }, f).low.map((x) => x.id)).toEqual(["sensor.melder", "sensor.fernbedienung"]);
    expect(batteryOverview(hass, {}).low.map((x) => x.id)).toEqual(["sensor.fernbedienung"]);
  });

  it("kennt die Integration den Befehl nicht, bleibt es bei Prozent", async () => {
    const hass = hassOf([battery("fernbedienung", 12)], () => Promise.reject({ code: "unknown_command" }));
    expect(await mount("af-batteries", hass, { part: "low" })).toContain("12 %");
    expect(insight(hass, "batteries", () => undefined)).toBeUndefined();
    expect(hass.callWS).toHaveBeenCalledTimes(1);
  });

  it("aus heißt aus: dann wird auch nichts gefragt", async () => {
    const hass = hassOf([battery("fernbedienung", 12)]);
    await mount("af-batteries", hass, { part: "low", forecast: false });
    expect(hass.callWS).not.toHaveBeenCalled();
  });
});

describe("Heute ist etwas anders", () => {
  const item = (area: string, kind: UnusualItem["kind"], value: number, usual: number): UnusualItem => ({ id: area, kind, area, value, usual, unit: kind === "humidity" ? "%" : "°C" });

  it("fasst dasselbe in drei Räumen zusammen, zwei und Gegenläufiges nicht", () => {
    const wet = ["Bad", "Flur", "Küche"].map((a) => item(a, "humidity", 70, 60));
    expect(groupUnusual([wet[0], item("Keller", "temperature", 12, 18), wet[1], wet[2]]).map((g) => g.items.length)).toEqual([3, 1]);
    expect(groupUnusual([wet[0], wet[1], item("Keller", "humidity", 40, 60)]).map((g) => [g.items.length, g.above])).toEqual([[1, true], [1, true], [1, false]]);
  });

  it("zeigt Abweichung, Ruhe und Lernphase", async () => {
    const say = async (answer: unknown) => (forgetInsights(), mount("af-unusual", hassOf([], () => answer), {}));
    expect(await say({ checked: 9, items: [item("Keller", "humidity", 71, 62)] })).toMatch(/Keller feuchter als sonst 71 % ?sonst etwa 62 %/);
    expect(await say({ checked: 9, items: [{ ...item("Küche", "open", 190, 45), name: "Fenster" }] })).toMatch(/Fenster ungewöhnlich lange offen 3:10 h ?sonst höchstens 45 min/);
    expect(await say({ checked: 9, items: [] })).toContain("Alles wie immer");
    expect(await say({ checked: 0, items: [] })).toContain("Lernt noch");
  });
});

describe("Beste Startzeit", () => {
  const run = { minutes: 90, kwh: 1.2 };
  const hour = (at: number) => new Date(at).getHours();

  it("fester Preis ohne Sonne: jederzeit gleich, also sofort", () => {
    const p = bestStart(run, { now: NOW, price: () => 0.37, hours: [7, 22] })!;
    expect(p.same).toBe(true);
    expect(p.start.getTime()).toBe(NOW);
    expect(p.cost).toBeCloseTo(0.444, 3);
  });

  it("wartet auf den günstigen Preis und rechnet die Ersparnis", () => {
    const p = bestStart(run, { now: NOW, price: (at) => (hour(at) === 13 || hour(at) === 14 ? 0.1 : 0.4), hours: [7, 22] })!;
    expect([hour(p.start.getTime()), p.same]).toEqual([13, false]);
    expect(p.first - p.cost).toBeCloseTo(0.36, 2);
  });

  it("nutzt die eigene Sonne; der Hunger am Anfang zählt mit", () => {
    const sun = (at: number) => (hour(at) === 12 ? 3000 : 0);
    const p = bestStart({ ...run, shape: [0.8, 0.2, 0, 0, 0, 0, 0, 0, 0, 0] }, { now: NOW, price: () => 0.37, sun, hours: [7, 22] })!;
    expect(hour(p.start.getTime())).toBe(12);
    expect(p.sun).toBeGreaterThan(0.4);
  });

  it("hält die erlaubte Zeit ein, auch über Mitternacht, und rät nie über bekannte Preise hinaus", () => {
    const night = bestStart(run, { now: NOW, price: (at) => (hour(at) < 5 ? 0.1 : 0.4), hours: [22, 6] })!;
    expect(hour(night.start.getTime())).toBe(0);
    expect(bestStart(run, { now: NOW, price: () => 0.3, hours: [7, 8] })).toBeUndefined();
    const until = NOW + 3 * 3600e3;
    const p = bestStart(run, { now: NOW, price: (at) => (at < until ? 0.4 : undefined), hours: [7, 22] })!;
    expect(p.end.getTime()).toBeLessThanOrEqual(until + 10 * 60e3);
  });

  const washer = { name: "Waschmaschine", power: "sensor.w" };
  const learned = (msg: any) => (msg.type === "ambiframe/insights" ? { "sensor.w": { runs: 9, minutes: 95, kwh: 1.28 } } : {});

  it("jede Wohnung mit ihrem Tarif: bei zwei Tibber-Verträgen wird nicht geraten", async () => {
    const prices = Array.from({ length: 40 }, (_, i) => ({ start: new Date(NOW - 9.5 * 3600e3 + i * 3600e3), price: 0.3 }));
    priceCache.homes = { EG: prices, OG: prices };
    priceCache.at = NOW;
    expect(await mount("af-best-start", hassOf([], learned), { items: [washer] })).toContain("Der Tarif fehlt");
    expect(await mount("af-best-start", hassOf([], learned), { items: [{ ...washer, home: "EG" }] })).toMatch(/jetzt.*fertig um 11:05/);
    expect(await mount("af-best-start", hassOf([], learned), { items: [{ ...washer, price: 0.37 }] })).toMatch(/etwa 47 ct, egal wann/);
  });

  it("läuft es, steht da das Ende; ohne beobachteten Lauf steht das ehrlich da", async () => {
    const on = hassOf([st("input_boolean.w", "on")], learned);
    expect(await mount("af-best-start", on, { items: [{ ...washer, price: 0.37, running: "input_boolean.w" }] })).toMatch(/läuft.*fertig etwa 10:45/);
    forgetInsights();
    expect(await mount("af-best-start", hassOf([], () => ({ "sensor.w": { runs: 0 } })), { items: [{ ...washer, price: 0.37 }] })).toContain("Noch kein Lauf beobachtet");
  });
});
