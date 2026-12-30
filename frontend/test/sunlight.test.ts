// @vitest-environment happy-dom
// Sonne & Tageslicht: Rechnung (Nacht, Zeitumstellung, Polarkreis), Wissenswertes, Ort und Schalter der Kachel
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { WIDGET_FIELDS } from "../src/editor/schemas";
import type { Hass } from "../src/types";
import { sunTimes } from "../src/widgets/plus";
import { dayLength, nightLength, sunFacts, sunHeight } from "../src/widgets/sunlight";
import "../src/widgets/plus";

// Erwartet werden Uhrzeiten in Berlin, auch wenn der Rechner in einer anderen Zeitzone läuft (GitHub: UTC)
process.env.TZ = "Europe/Berlin";

const BERLIN = [52.52, 13.405] as const;
const TROMSO = [69.65, 18.96] as const;
const H = 3600e3;
const NOW = new Date(2026, 11, 30, 11, 10);

const hass = (...more: [string, Record<string, unknown>][]): Hass =>
  ({ states: Object.fromEntries([["zone.home", { latitude: 52.52, longitude: 13.405 }] as [string, Record<string, unknown>], ...more].map(([entity_id, attributes]) => [entity_id, { entity_id, state: "home", attributes, last_changed: "", last_updated: "" }])) }) as unknown as Hass;
const mount = async (tag: string, options: Record<string, unknown> = {}, h: Hass | undefined = hass()) => {
  const el = document.createElement(tag) as HTMLElement & { hass?: Hass; options: unknown; updateComplete: Promise<boolean> };
  Object.assign(el, { hass: h, options });
  document.body.append(el);
  await el.updateComplete;
  const $ = (q: string) => [...el.shadowRoot!.querySelectorAll(q)].map((x) => (x.textContent ?? "").replace(/\s+/g, " ").trim());
  return { $, text: $(".label, .body, .calm, .grid").join(" ") };
};

beforeEach(() => vi.useFakeTimers({ now: NOW, toFake: ["Date"] }));
afterEach(() => {
  vi.useRealTimers();
  document.body.replaceChildren();
});

describe("Rechnung", () => {
  it("Nacht reicht vom Untergang bis zum Aufgang am nächsten Tag, auch über die Zeitumstellung", () => {
    const d = new Date(2027, 2, 27, 12);
    const [a, b] = [sunTimes(d, ...BERLIN)!, sunTimes(new Date(2027, 2, 28, 12), ...BERLIN)!];
    expect(nightLength(d, ...BERLIN)).toBe(b.rise.getTime() - a.set.getTime());
    expect(nightLength(d, ...BERLIN) / H).toBeCloseTo(11.4, 0);
  });

  it("unterscheidet Polartag und Polarnacht", () => {
    expect([dayLength(new Date(2027, 5, 21, 12), ...TROMSO), nightLength(new Date(2027, 5, 21, 12), ...TROMSO)]).toEqual([24 * H, 0]);
    expect([dayLength(new Date(2026, 11, 21, 12), ...TROMSO), nightLength(new Date(2026, 11, 21, 12), ...TROMSO)]).toEqual([0, 24 * H]);
  });

  it("die Sonne steht bei Auf- und Untergang am Horizont", () => {
    const s = sunTimes(NOW, ...BERLIN)!;
    for (const d of [s.rise, s.set]) expect(sunHeight(d.getTime(), ...BERLIN)).toBeCloseTo(-0.833, 1);
    expect(sunHeight(new Date(2027, 5, 21, 13, 8).getTime(), ...BERLIN)).toBeCloseTo(60.9, 0);
  });
});

describe("Wissenswertes", () => {
  it("nennt längsten Tag und längste Nacht am richtigen Datum, auf der Südhalbkugel umgekehrt", () => {
    const f = sunFacts(NOW, ...BERLIN);
    expect([f.longest.value, f.longest.sub]).toEqual(["21. Juni", "16:50 h · in 173 Tagen"]);
    expect([f.night.value, f.night.sub]).toEqual(["21. Dezember", "16:22 h · vor 9 Tagen"]);
    expect([f.trend.value, f.trend.sub]).toEqual(["+4 min", "mehr Tageslicht"]);
    const south = sunFacts(NOW, -33.87, 151.21);
    expect([south.longest.value, south.night.value, south.trend.sub]).toEqual(["22. Dezember", "21. Juni", "weniger Tageslicht"]);
  });

  it("lässt weg, was es am Ort nicht gibt", () => {
    expect(Object.keys(sunFacts(NOW, -0.18, -78.47))).not.toContain("longest");
    const dark = sunFacts(NOW, ...TROMSO);
    expect(dark.since).toBeUndefined();
    expect(dark.night.value).toBe("21. Dezember");
    expect(dark.noon).toBeUndefined();
  });

  it("stimmt auch, wenn Auf- oder Untergang jenseits von Mitternacht liegen", () => {
    const at = (hours: number, utc: number, lat: number, lon: number) => sunFacts(new Date(utc + hours * H), lat, lon);
    // Sydney, 30.12. um 19:30 UTC: seit einer knappen Stunde hell, noch gut 13 Stunden bis zum Untergang
    const sydney = at(19.5, Date.UTC(2026, 11, 30), -33.87, 151.21);
    expect(sydney.left.label).toBe("Noch hell");
    expect(sydney.left.value).toMatch(/^13:\d\d h$/);
    // Der Untergang rückt über Mitternacht (Ortszeit des Displays): „nach 00:00“, nicht „vor 23:00“
    expect(sunFacts(new Date(2027, 4, 1, 12), 52.52, -37).evening.value).toBe("nach 00:00");
  });

  it("das Studio bietet genau diese Fakten an", () => {
    const f = WIDGET_FIELDS.sunlight.find((x) => x.key === "fact_list") as unknown as { options: () => [string, string][] };
    expect(f.options().map(([id]) => id)).toEqual(Object.keys(sunFacts(NOW, ...BERLIN)));
  });
});

describe("Kachel", () => {
  it("zeigt alles, solange nichts ausgeschaltet ist", async () => {
    const { $ } = await mount("af-sunlight");
    expect($(".f")).toEqual(["Aufgang08:17", "Untergang16:00", "Tag7:43 h", "Nacht16:17 h"]);
    expect($(".say")[0]).toMatch(/^In 30 Tagen\+1:10 hmehr Tageslicht07:53 – 16:46$/);
    expect([$(".pic").length, $(".orb").length, $(".fact").length, $(".plot").length]).toEqual([1, 1, 3, 1]);
  });

  it.each([
    ["times", ".rise, .set"],
    ["day", ".f.day"],
    ["night", ".f.night"],
    ["path", ".pic"],
    ["facts", ".fact"],
    ["outlook", ".out"],
  ])("%s lässt sich ausschalten, der Rest bleibt", async (key, gone) => {
    const { $ } = await mount("af-sunlight", { [key]: false });
    expect($(gone)).toEqual([]);
    for (const other of [".rise, .set", ".f.day", ".f.night", ".pic", ".fact", ".out"].filter((q) => q !== gone)) expect($(other).length, other).toBeGreaterThan(0);
  });

  it("alles aus sagt es, statt leer zu bleiben", async () => {
    expect((await mount("af-sunlight", { times: false, day: false, night: false, path: false, facts: false, outlook: false })).text).toContain("ausgeschaltet");
  });

  it("nur die gewählten Fakten; mehr als drei wechseln jede Minute", async () => {
    expect((await mount("af-sunlight", { fact_list: ["longest", "night"] })).$(".fact .k")).toEqual(["Längster Tag", "Längste Nacht"]);
    const first = (await mount("af-sunlight")).$(".fact .k");
    vi.setSystemTime(NOW.getTime() + 60e3);
    expect((await mount("af-sunlight")).$(".fact .k")).not.toEqual(first);
  });

  it("rechnet für das Zuhause, eine Person oder eigene Koordinaten", async () => {
    const h = hass(["person.anna", { latitude: 38.72, longitude: -9.14, friendly_name: "Anna" }], ["person.ben", { friendly_name: "Ben" }]);
    const rise = async (o: Record<string, unknown>) => (await mount("af-sunlight", o, h)).$(".rise b")[0];
    const home = await rise({});
    expect(await rise({ place: "person.anna" })).toBe("08:54");
    expect((await mount("af-sunlight", { place: "person.anna" }, h)).text).toContain("· Anna");
    // ohne Ortung zählt das Zuhause
    expect(await rise({ place: "person.ben" })).toBe(home);
    expect(await rise({ latitude: 59.91, longitude: 10.75 })).toBe("09:19");
    expect((await mount("af-sunlight", {}, { states: {} } as unknown as Hass)).text).toContain("Kein Ort");
  });

  it("Polarnacht: sagt, dass die Sonne nicht aufgeht", async () => {
    const { $ } = await mount("af-sunlight", { latitude: TROMSO[0], longitude: TROMSO[1] });
    expect($(".f")).toEqual(["Die Sonnegeht nicht auf", "Tag0 min", "Nacht24:00 h"]);
    expect($(".below").length).toBe(1);
  });

  it("Sonne & Mond zeigt nie „60 min“", async () => {
    for (let i = 0; i < 40; i++) {
      vi.setSystemTime(new Date(2027, 0, 1 + i * 4, 12));
      expect((await mount("af-sky")).text).not.toContain("60 min");
    }
  });
});
