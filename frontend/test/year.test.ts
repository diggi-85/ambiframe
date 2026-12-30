// @vitest-environment happy-dom
// „Unser Jahr als Bild“: Zeitraum, Zähler, Tageswerte, Worte – und dass eine Abfrage am Tag reicht
import { afterEach, describe, expect, it, vi } from "vitest";
import type { Hass } from "../src/types";
import { flatSources, forgetYear, loadYear, scaled, warmthColor, yearFacts, yearMeters, yearSpan, yearTitle, yearValues, type YearData } from "../src/year";

const day = (y: number, m: number, d: number) => new Date(y, m - 1, d);
const at = (y: number, m: number, d: number) => day(y, m, d).getTime();
afterEach(forgetYear);

describe("Zeitraum", () => {
  it("zeigt im Januar noch das letzte Jahr, danach das laufende", () => {
    expect(yearSpan(day(2027, 1, 4))).toEqual({ from: day(2026, 1, 1), to: day(2027, 1, 1) });
    expect(yearSpan(day(2027, 2, 1))).toEqual({ from: day(2027, 1, 1), to: day(2028, 1, 1) });
    expect(yearSpan(day(2027, 6, 1), "last")).toEqual({ from: day(2026, 1, 1), to: day(2027, 1, 1) });
    expect(yearSpan(day(2027, 3, 15), "rolling")).toEqual({ from: day(2026, 3, 15), to: day(2027, 3, 15) });
  });
  it("nennt ein oder zwei Jahre", () => {
    const d = (from: Date, to: Date) => ({ from, to }) as YearData;
    expect([yearTitle(d(day(2026, 1, 1), day(2027, 1, 1))), yearTitle(d(day(2026, 3, 15), day(2027, 3, 15)))]).toEqual(["2026", "2026/27"]);
  });
});

describe("Zähler", () => {
  const grid = [{ type: "grid", flow_from: [{ stat_energy_from: "s.netz_1" }, { stat_energy_from: "s.netz_2" }], flow_to: [{ stat_energy_to: "s.ein" }] }];
  it("rechnet den Verbrauch wie das Energie-Dashboard, in alter und neuer Form der Netz-Zähler", () => {
    const rest = [{ type: "solar", stat_energy_from: "s.pv" }, { type: "battery", stat_energy_from: "s.akku_raus", stat_energy_to: "s.akku_rein" }];
    const want = { plus: ["s.netz_1", "s.netz_2", "s.pv", "s.akku_raus"], minus: ["s.ein", "s.akku_rein"] };
    expect(yearMeters({}, [...grid, ...rest]).power).toEqual(want);
    expect(yearMeters({}, [...flatSources(grid), ...rest]).power).toEqual(want);
  });
  it("nimmt eigene Sensoren, lässt Abgewähltes weg und erfindet ohne Netz-Zähler keinen Verbrauch", () => {
    expect(yearMeters({ power: "s.haus", temperature: "s.aussen", parts: ["warmth", "power"] }, grid)).toEqual({ warmth: { plus: ["s.aussen"], minus: [] }, sun: { plus: [], minus: [] }, power: { plus: ["s.haus"], minus: [] } });
    expect(yearMeters({}, [{ type: "solar", stat_energy_from: "s.pv" }]).power.plus).toEqual([]);
  });
});

describe("Tageswerte", () => {
  it("ordnet nach dem Datum, lässt Lücken leer und verrutscht nicht bei der Zeitumstellung", () => {
    const rows = { a: [{ start: at(2026, 3, 28), change: 5 }, { start: at(2026, 3, 30), change: 7 }, { start: at(2025, 12, 31), change: 99 }], b: [{ start: at(2026, 3, 30), change: 2 }, { start: at(2026, 3, 29), change: 1 }] };
    expect(yearValues(rows, { plus: ["a"], minus: ["b"] }, day(2026, 3, 28), 4)).toEqual([5, null, 5, null]);
  });
  it("ein einzelner Ausreißer macht die anderen Tage nicht flach", () => {
    const list = [...Array(99).fill(10), 5000];
    expect(scaled(list)!.slice(-2)).toEqual([1, 1]);
    expect(scaled([1, 2, 4])).toEqual([0.25, 0.5, 1]);
    expect(scaled([0, 0])).toEqual([0, 0]);
  });
  it("wird von kalt nach warm von Blau zu Rot, auch außerhalb der Skala", () => {
    const [cold, hot] = [warmthColor(-30), warmthColor(45)];
    expect(cold[2]).toBeGreaterThan(cold[0]);
    expect(hot[0]).toBeGreaterThan(hot[2]);
    expect(warmthColor(4)).not.toEqual(warmthColor(5));
  });
});

describe("Laden", () => {
  const hassWith = (callWS: unknown) => ({ states: { "s.aussen": { attributes: { unit_of_measurement: "°F" } } }, callWS }) as unknown as Hass;
  const now = new Date(2026, 2, 3, 12);

  it("fragt je Tag nur einmal und nennt die Summen", async () => {
    const callWS = vi.fn(async (msg: { type: string }) =>
      msg.type === "energy/get_prefs"
        ? { energy_sources: [{ type: "grid", stat_energy_from: "s.netz" }] }
        : { "s.netz": [{ start: at(2026, 1, 1), change: 8 }, { start: at(2026, 1, 2), change: 12 }], "s.aussen": [{ start: at(2026, 1, 1), mean: -3 }, { start: at(2026, 1, 2), mean: 1 }] },
    );
    const hass = hassWith(callWS);
    const [d] = await Promise.all([loadYear(hass, { temperature: "s.aussen" }, now), loadYear(hass, { temperature: "s.aussen" }, now)]);
    await loadYear(hass, { temperature: "s.aussen" }, new Date(2026, 2, 4, 0, 5)); // kurz nach Mitternacht: gestern ist noch nicht fertig
    expect(callWS).toHaveBeenCalledTimes(2);
    expect(callWS.mock.calls[1][0]).toMatchObject({ period: "day", units: { energy: "kWh", temperature: "°C" }, end_time: day(2026, 3, 3).toISOString() });
    expect(d.values.warmth).toHaveLength(61);
    expect(yearFacts(d, false, false).map((f) => f.text)).toEqual(["Wärme -3° bis 1°", "Strom 20 kWh"]);
    expect(yearFacts(d, true, true)[0].text).toContain("34°"); // Fahrenheit
  });

  it("kommt ohne Energie-Dashboard aus und versucht es nach einem Fehler neu", async () => {
    const callWS = vi.fn(async (msg: { type: string }) => {
      if (msg.type === "energy/get_prefs") throw { code: "not_found" };
      throw new Error("weg");
    });
    const empty = await loadYear(hassWith(callWS), {}, now);
    expect(yearFacts(empty, false, false)).toEqual([]);
    for (let i = 0; i < 2; i++) await expect(loadYear(hassWith(callWS), { temperature: "s.aussen" }, now)).rejects.toThrow("weg");
  });
});
