// @vitest-environment happy-dom
import { BIN_COLORS, binColor } from "../src/icons";
import { currencySign, energyGroups, vsTone } from "../src/widgets/extras";
import { afterEach, describe, expect, it, vi } from "vitest";
import { dayAverage, profileFacts, vsAverage } from "../src/widgets/extras";

describe("Energie-Bilanz", () => {
  it("bildet den Ø erst ab 3 Tagen", () => {
    expect(dayAverage([1, null, 2])).toBeNull();
    expect(dayAverage([1, 2, 3, null])).toBe(2);
  });
  it("vergleicht mit dem Ø: über, unter, gleich", () => {
    expect(vsAverage(11.2, 10)).toEqual({ dir: "up", pct: 12 });
    expect(vsAverage(9, 10)).toEqual({ dir: "down", pct: 10 });
    expect(vsAverage(10.3, 10)).toEqual({ dir: "same", pct: 3 });
    expect(vsAverage(5, null)).toBeNull();
  });
  it("findet Spitzenstunde und Grundlast nachts", () => {
    const use = Array(24).fill(0.3);
    use[2] = 0.15;
    use[18] = 1.4;
    use[23] = null;
    const f = profileFacts(use);
    expect(f.peak).toEqual({ hour: 18, kwh: 1.4 });
    expect(f.base).toBeCloseTo(150);
  });
});

import { humidityAdvice } from "../src/widgets/home";
describe("Raumklima", () => {
  it("bewertet die Luftfeuchte", () => {
    expect(humidityAdvice(67)?.tone).toBe("bad");
    expect(humidityAdvice(61)?.tone).toBe("warn");
    expect(humidityAdvice(50)?.tone).toBe("good");
    expect(humidityAdvice(30)?.tone).toBe("dry");
    expect(humidityAdvice(null)).toBeNull();
  });
});

import { kwhFactor, slotValues } from "../src/widgets/extras";
describe("Energie-Bilanz: Stunden", () => {
  it("rechnet Wh und MWh in kWh um", () => {
    expect(kwhFactor("Wh")).toBe(0.001);
    expect(kwhFactor("MWh")).toBe(1000);
    expect(kwhFactor("kWh")).toBe(1);
  });
  it("legt Stunden nach der Uhrzeit ab – auch am Tag der Zeitumstellung", () => {
    const day = new Date(2026, 9, 25); // letzter Sonntag im Oktober
    const next = new Date(2026, 9, 26);
    const rows = [];
    for (let t = day.getTime(); t < next.getTime(); t += 3600e3) rows.push({ start: t, change: 1 });
    const out = slotValues(rows, day, false);
    expect(out).toHaveLength(24);
    expect(out.reduce<number>((a, v) => a + (v ?? 0), 0)).toBe(rows.length); // nichts geht verloren
    if (rows.length === 25) expect(out[2]).toBe(2); // die doppelte Stunde 2–3 Uhr
    expect(slotValues([{ start: new Date(2026, 9, 25, 5).getTime(), change: 500 }], day, false, kwhFactor("Wh"))[5]).toBe(0.5);
  });
});

import { sourceLogo, warningLines } from "../src/util";
describe("Warnungen", () => {
  it("zeigen das Logo ihrer Quelle", () => {
    expect(sourceLogo("dwd")).toContain("dwd_weather_warnings");
    expect(sourceLogo("nina")).toContain("/nina/");
    expect(sourceLogo(undefined)).toBeUndefined();
    const hass = { states: { "sensor.dwd": { entity_id: "sensor.dwd", state: "1", attributes: { warning_count: 1, warning_1_headline: "Frost", warning_1_level: 2 } } } } as never;
    expect(warningLines(hass)[0].logo).toContain("dwd_weather_warnings");
  });
});

describe("Farbe des Vergleichs", () => {
  it("mehr Verbrauch warnt, mehr Sonne ist gut", () => {
    expect([vsTone("up", false), vsTone("down", false), vsTone("up", true), vsTone("down", true), vsTone("same", true)]).toEqual(["up", "down", "down", "up", ""]);
  });
});

describe("Farbe der Tonne", () => {
  it("versteht deutsche, englische, französische und niederländische Namen", () => {
    for (const n of ["Biotonne", "Organic waste", "GFT"]) expect(binColor(n)).toBe(BIN_COLORS.bio);
    for (const n of ["Gelber Sack", "Recycling", "Poubelle jaune"]) expect(binColor(n)).toBe(BIN_COLORS.gelb);
    for (const n of ["Altpapier", "Blue bin (recycling)", "Oud papier"]) expect(binColor(n)).toBe(BIN_COLORS.papier);
    expect(binColor("Garbage")).toBe(BIN_COLORS.rest);
  });
});

describe("Strom, Gas und Wasser aus dem Energie-Dashboard", () => {
  const ALL = { energy: ["power", "gas", "water"] };
  const gas = { type: "gas", stat_energy_from: "sensor.gas", stat_cost: null };
  const rows = (g: ReturnType<typeof energyGroups>) => g.map((x) => [x.label, ...x.rows.map((r) => [r.name, r.unit, r.ids, r.costs])]);

  it("versteht das Netz in alter und neuer Form; zwei Tarife zählen zusammen, HA kennt die Kosten", () => {
    const old = [{ type: "grid", flow_from: [{ stat_energy_from: "sensor.ht", stat_cost: "sensor.ht_kosten" }, { stat_energy_from: "sensor.nt", stat_cost: null }], flow_to: [{ stat_energy_to: "sensor.einspeisung" }] }];
    const flat = [
      { type: "grid", stat_energy_from: "sensor.ht", stat_energy_to: "sensor.einspeisung", stat_cost: "sensor.ht_kosten" },
      { type: "grid", stat_energy_from: "sensor.nt", stat_energy_to: null, stat_cost: null },
    ];
    const want = [["Strom", ["Aus dem Netz", "kWh", ["sensor.ht", "sensor.nt"], ["sensor.ht_kosten", "sensor.nt_cost"]], ["Eingespeist", "kWh", ["sensor.einspeisung"], []]]];
    for (const s of [old, flat]) expect(rows(energyGroups(s, { "sensor.nt": "sensor.nt_cost" }, ALL))).toEqual(want);
  });

  it("nimmt nur, was gewählt ist; eigene Zähler gehen vor", () => {
    const s = [{ type: "grid", stat_energy_from: "sensor.netz" }, gas, { type: "water", stat_energy_from: "sensor.wasser" }];
    expect(energyGroups(s, {}, { energy: ["water"] }).map((g) => g.label)).toEqual(["Wasser"]);
    expect(energyGroups(s, {}, {})).toEqual([]);
    expect(rows(energyGroups(s, {}, { energy: ["gas"], gas: { entity: "sensor.eigener", cost: "sensor.gas_kosten" } }))).toEqual([["Gas", ["Verbrauch", "m³", ["sensor.eigener"], ["sensor.gas_kosten"]]]]);
  });

  it("Einheiten: Gas in m³ oder kWh, Wasser in Litern, in den USA ft³ und Gallonen", () => {
    const one = (...a: Parameters<typeof energyGroups>) => (({ unit, factor, per }) => [unit, factor, per])(energyGroups(...a)[0].rows[0]);
    expect(one([gas], {}, ALL)).toEqual(["m³", 1, 1]);
    expect(one([gas], {}, { ...ALL, gas: { kwh: 10.8 } })).toEqual(["kWh", 10.8, 10.8]);
    expect(one([gas], {}, { ...ALL, gas: { kwh: 10.8 } }, true, () => true)).toEqual(["kWh", 1, 1]); // zählt schon in kWh
    expect(one([], {}, { water: { entity: "sensor.w" } })).toEqual(["L", 1000, 1]);
    expect(one([], {}, { water: { entity: "sensor.w" } }, false)).toEqual(["gal", 264.172, 1]);
  });

  it("Währung kommt aus Home Assistant", () => {
    const of = (currency?: string) => currencySign({ config: { currency } } as never);
    expect([of(), of("EUR"), of("GBP"), of("quatsch!")]).toEqual(["€", "€", "£", "quatsch!"]);
  });

  type El = HTMLElement & Record<string, any>;
  afterEach(() => {
    document.body.replaceChildren();
    vi.useRealTimers();
  });
  const day: Record<string, number> = { "sensor.netz": 6, "sensor.pv": 5, "sensor.einspeisung": 3, "sensor.gas": 4, "sensor.wasser": 0.2864, "sensor.netz_kosten": 1.92, "sensor.yaml": 9 };
  const tile = async (options: object, sources?: object[]) => {
    vi.useFakeTimers({ now: new Date(2026, 9, 14, 9), toFake: ["Date"] });
    const asked: Record<string, any>[] = [];
    const el = document.createElement("af-balance") as El;
    el.options = options;
    el.hass = {
      language: "de",
      states: { "sensor.gas": { state: "1", attributes: { unit_of_measurement: "m³" } }, "sensor.yaml": { state: "1", attributes: { unit_of_measurement: "Wh" } } },
      callWS: async (msg: Record<string, any>) => {
        asked.push(msg);
        // so antwortet HA, wenn nie ein Energie-Dashboard eingerichtet wurde
        if (!sources && msg.type.startsWith("energy/")) throw { code: "not_found", message: "No prefs" };
        if (msg.type === "energy/get_prefs") return { energy_sources: sources };
        if (msg.type === "energy/info") return { cost_sensors: { "sensor.netz": "sensor.netz_kosten" } };
        if (msg.type === "recorder/statistic_during_period") return { change: day[msg.statistic_id] };
        return Object.fromEntries((msg.statistic_ids ?? []).map((id: string) => [id, Array.from({ length: 7 }, (_, i) => ({ start: new Date(2026, 9, 6 + i).getTime(), change: day[id] / 2 }))]));
      },
    };
    document.body.append(el);
    await vi.waitFor(async () => {
      await el.updateComplete;
      expect(el.groups).toBeTruthy();
    });
    await el.updateComplete;
    return { asked, text: () => el.shadowRoot!.textContent!.replace(/\s+/g, " ") };
  };

  it("zeigt Mengen, Kosten und den Anteil der Sonne ohne das Eingespeiste", async () => {
    const { text } = await tile({ ...ALL, water: { entity: "sensor.wasser", price: 4.5 }, gas: { kwh: 10 } }, [
      { type: "grid", stat_energy_from: "sensor.netz", stat_energy_to: "sensor.einspeisung" },
      { type: "solar", stat_energy_from: "sensor.pv" },
      gas,
    ]);
    expect(text()).toContain("Gestern 6,0 kWhStrom · 100 % mehr als sonst · 1,92 €");
    expect(text()).toContain("6,00kWh1,92 €");
    expect(text()).toContain("Solar deckte 25 % vom Verbrauch"); // (5 − 3) von 6 + 2
    expect(text()).toContain("40,0kWh");
    expect(text()).toContain("286L1,29 €");
    expect(text()).toContain("▲ 100 % über Ø");
  });

  it("mit Akku lässt sich der Anteil der Sonne nicht sagen", async () => {
    const { text } = await tile(ALL, [{ type: "grid", stat_energy_from: "sensor.netz" }, { type: "solar", stat_energy_from: "sensor.pv" }, { type: "battery", stat_energy_from: "sensor.akku", stat_energy_to: "sensor.akku_laden" }]);
    expect(text()).toContain("Solar");
    expect(text()).not.toContain("vom Verbrauch");
  });

  it("eigene Gruppen bleiben, wie sie sind, und ersetzen den Strom", async () => {
    const groups = [{ label: "Meins", rows: [{ name: "Haus", entity: "sensor.yaml" }] }];
    const alone = await tile({ groups }, []);
    expect(alone.asked.map((m) => m.type)).not.toContain("energy/get_prefs");
    expect(alone.asked.some((m) => "units" in m)).toBe(false);
    expect(alone.text()).toContain("9,00Wh");
    const both = await tile({ ...ALL, groups }, [{ type: "grid", stat_energy_from: "sensor.netz" }, gas]);
    expect(both.text()).toContain("Meins");
    expect(both.text()).toContain("Gas");
    expect(both.text()).not.toContain("Aus dem Netz");
  });

  it("ohne Energie-Dashboard: eigene Zähler und Gruppen erscheinen trotzdem", async () => {
    expect((await tile(ALL)).text()).toContain("Im Energie-Dashboard von Home Assistant ist dafür noch nichts eingetragen.");
    const { text } = await tile({ ...ALL, water: { entity: "sensor.wasser", price: 4.5 }, groups: [{ label: "Meins", rows: [{ name: "Haus", entity: "sensor.yaml" }] }] });
    expect(text()).toContain("286L1,29 €");
    expect(text()).toContain("9,00Wh");
  });

  it("sagt, wenn im Energie-Dashboard nichts steht", async () => {
    expect((await tile(ALL, [])).text()).toContain("Im Energie-Dashboard von Home Assistant ist dafür noch nichts eingetragen.");
  });
});
