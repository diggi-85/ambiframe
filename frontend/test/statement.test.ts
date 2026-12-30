// @vitest-environment happy-dom
// Das Wichtigste zuerst und die Fernansicht: welche Aussage gewinnt, wann eine Seite aus der Ferne spricht
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { farMain, farOf, importantOf } from "../src/statement";
import type { Hass, PageConfig, WidgetConfig } from "../src/types";

const at = (h: number, m = 0, day = 0) => new Date(2026, 9, 30 + day, h, m);
const s = (entity_id: string, state: string, attributes = {}, changed = at(8)) => ({ entity_id, state, attributes, last_changed: changed.toISOString(), last_updated: changed.toISOString() });
const hassOf = (...list: ReturnType<typeof s>[]) => ({ states: Object.fromEntries(list.map((x) => [x.entity_id, x])), language: "de" }) as unknown as Hass;
const hour = (h: number, condition: string, pp = 0) => ({ datetime: at(h).toISOString(), temperature: 12, condition, precipitation_probability: pp });
const w = (type: string, options = {}, box: Partial<WidgetConfig> = {}) => ({ id: type, type, x: 0, y: 0, w: 12, h: 7, options, ...box }) as WidgetConfig;
const page = (widgets: WidgetConfig[], more: Partial<PageConfig> = {}) => ({ id: "p", name: "P", duration: 20, background: { type: "none" }, palette: "normal", widgets, ...more }) as PageConfig;

const window_ = s("binary_sensor.kueche", "on", { device_class: "window", friendly_name: "Küchenfenster" });
const bin = s("sensor.waste_collection_schedule_biotonne_tage", "1", { friendly_name: "Biotonne" });
const sky = s("weather.home", "cloudy", { temperature: 12.4 });

beforeEach(() => void vi.useFakeTimers({ now: at(17) }));
afterEach(() => void vi.useRealTimers());

describe("Das Wichtigste zuerst", () => {
  it("Fenster bei Regen geht vor Müll, Müll vor Terminen später am Tag", () => {
    const events = [{ start: at(20).toISOString(), end: at(21).toISOString(), summary: "Chor", calendar: "calendar.a" }];
    const list = importantOf(hassOf(window_, bin, sky), { hourly: [hour(18, "rainy", 80)], events });
    expect(list.slice(0, 3).map((x) => x.topic)).toEqual(["window", "waste", "rain"]);
    expect(list[0]).toMatchObject({ text: "Küchenfenster schließen", sub: "Regen ab 18 Uhr" });
    expect(list[1].text).toBe("Biotonne rausstellen");
    expect(list.at(-1)!.topic).toBe("event");
  });

  it("offenes Fenster ohne Regen ist nichts Wichtiges", () => {
    expect(importantOf(hassOf(window_, sky), { hourly: [hour(18, "sunny")] })).toEqual([]);
  });

  it("Rauch schlägt alles, ausgenommene Melder und abgeschaltete Themen fehlen", () => {
    const smoke = s("binary_sensor.rauch", "on", { device_class: "smoke", friendly_name: "Flur" });
    const wet = s("binary_sensor.pflanze", "on", { device_class: "moisture" });
    expect(importantOf(hassOf(bin, smoke, wet), { exclude: ["binary_sensor.pflanze"] }).map((x) => x.topic)).toEqual(["danger", "waste"]);
    expect(importantOf(hassOf(bin), { off: ["waste"] })).toEqual([]);
  });

  it("Gäste-Modus: weder Termine noch das offene Schloss", () => {
    vi.setSystemTime(at(23));
    const events = [{ start: at(23, 30).toISOString(), end: at(23, 45).toISOString(), summary: "Privat", calendar: "calendar.a" }];
    const hass = hassOf(s("lock.haustuer", "unlocked", { friendly_name: "Haustür" }));
    expect(importantOf(hass, { events }).map((x) => x.topic)).toEqual(["lock", "event"]);
    expect(importantOf(hass, { events, discreet: true })).toEqual([]);
  });

  it("fertig meldet nur, was zur Endzeit aufgehört hat – nicht nach einem HA-Neustart", () => {
    const config = { pages: [page([w("appliances", { items: [{ name: "Waschmaschine", running: "binary_sensor.wm", end: "sensor.ende" }] })])] } as never;
    const end = (h: number, m: number) => s("sensor.ende", at(h, m).toISOString(), { device_class: "timestamp" });
    const off = s("binary_sensor.wm", "off", {}, at(16, 45));
    expect(importantOf(hassOf(off, end(16, 40)), { config })[0]).toMatchObject({ topic: "done", text: "Waschmaschine ist fertig" });
    expect(importantOf(hassOf(off, end(9, 0)), { config })).toEqual([]);
  });
});

describe("Fernansicht", () => {
  const wm = s("binary_sensor.wm", "on");
  const items = [
    { name: "Trockner", running: "binary_sensor.tr", end: "sensor.b" },
    { name: "Waschmaschine", running: "binary_sensor.wm", end: "sensor.a" },
  ];

  it("Wäsche: das früheste Ende steht groß, die anderen darunter", () => {
    const hass = hassOf(wm, s("binary_sensor.tr", "on"), s("sensor.a", at(17, 45).toISOString()), s("sensor.b", at(18, 17).toISOString()));
    expect(farOf(hass, w("appliances", { items }))).toMatchObject({
      big: "17:45",
      text: "Waschmaschine fertig",
      runs: [{ name: "Waschmaschine", machine: "washer" }, { name: "Trockner", machine: "dryer", end: at(18, 17) }],
    });
    // Steckdose mit Messung: Leistung und Kosten bleiben Nebensache, auch wenn es sonst nichts zu sagen gibt
    const plug = [{ name: "Waschmaschine", running: "binary_sensor.wm", power: "sensor.watt", cost: "sensor.euro" }];
    const plain = hassOf(s("binary_sensor.wm", "on"), s("sensor.watt", "34.6"), s("sensor.euro", "0.89"));
    expect(farOf(plain, w("appliances", { items: plug }))).toMatchObject({ big: undefined, text: "Waschmaschine läuft", runs: [{ machine: "washer", facts: "35 W · bisher 0,89 €" }] });
  });

  it("Wetter: Temperatur groß, Regen vor der Bewölkung", () => {
    expect(farOf(hassOf(sky), w("weather", { entity: "weather.home" }), { hourly: [hour(18, "cloudy"), hour(19, "rainy", 70)] })).toMatchObject({ big: "12°", text: "Regen ab 19 Uhr" });
  });

  it("Tag: nächster Termin, dann die Tonne – ohne beides eine ruhige Aussage", () => {
    const events = [
      { start: at(8).toISOString(), end: at(9).toISOString(), summary: "Vorbei", calendar: "c" },
      { start: at(18, 30).toISOString(), end: at(19).toISOString(), summary: "Zahnarzt", calendar: "c" },
    ];
    expect(farOf(hassOf(bin), w("today"), { events })).toMatchObject({ text: "18:30 Zahnarzt", sub: "Biotonne rausstellen" });
    expect(farOf(hassOf(), w("today"))!.text).toBe("Heute steht nichts an");
  });

  it("gilt von selbst nur, wenn sonst nur Beiwerk auf der Seite steht", () => {
    const hass = hassOf(sky, wm);
    const weather = w("weather", { entity: "weather.home" });
    const small = w("clock", {}, { w: 3, h: 1 });
    expect(farMain(hass, page([weather, small]))?.type).toBe("weather");
    expect(farMain(hass, page([weather, w("clock", {}, { w: 7, h: 3 })]))).toBeUndefined();
    expect(farMain(hass, page([weather, w("rooms")]))).toBeUndefined();
    expect(farMain(hass, page([weather, w("rooms")], { distance: "far" }))?.type).toBe("weather");
    expect(farMain(hass, page([weather], { distance: "near" }))).toBeUndefined();
    expect(farMain(hass, page([weather], { background: { type: "photo" } }))).toBeUndefined();
    expect(farMain(hass, page([weather], { palette: "night" }))).toBeUndefined();
  });

  it("ohne Daten bleibt die Seite, wie sie ist", () => {
    expect(farMain(hassOf(), page([w("weather", { entity: "weather.weg" })]))).toBeUndefined();
    expect(farMain(hassOf(s("binary_sensor.wm", "off")), page([w("appliances", { items })]))).toBeUndefined();
  });
});

describe("Ausgebaute Stile", () => {
  it("jede Komposition gehört zu einem Stil, den es gibt; „Empfohlen“ zeigt vorn nur ausgebaute", async () => {
    const { COMPOSITION, THEME_DEFS } = await import("../src/styles");
    const { RECOMMENDED, themeGroups } = await import("../src/editor/style-thumb");
    const front = themeGroups().find(([g]) => g === RECOMMENDED)![1].slice(0, 6);
    for (const id of Object.keys(COMPOSITION)) {
      expect(THEME_DEFS.some((x) => x.id === id && (!x.hidden || id.startsWith("saison-")))).toBe(true);
    }
    for (const id of front) expect(COMPOSITION[id]).toBeTruthy();
  });

  it("Räume: Zeilen mit Skala, die Marke steht bei der Temperatur; Farbflächen bleiben Spalten", async () => {
    await import("../src/widgets/registry");
    const rooms = [{ name: "Küche", temperature: "sensor.t" }];
    for (const [theme, rows] of [["signature", true], ["bauhaus", false]] as const) {
      const el = document.createElement("af-rooms") as HTMLElement & Record<string, unknown>;
      Object.assign(el, { hass: hassOf(s("sensor.t", "20", { unit_of_measurement: "°C" })), options: { rooms }, ctx: { theme } });
      document.body.appendChild(el);
      await el.updateComplete;
      expect(el.hasAttribute("rows")).toBe(rows);
      const p = Number((el.shadowRoot!.querySelector(".scale i, .scale") as HTMLElement | null)?.closest('[style*="--p"]')?.getAttribute("style")?.match(/--p:\s*([\d.]+)/)?.[1]);
      if (rows) {
        expect(p).toBeGreaterThan(0);
        expect(p).toBeLessThan(100);
      }
      el.remove();
    }
  });

  it("Räume: eine eingestellte Spaltenzahl geht vor", async () => {
    await import("../src/widgets/registry");
    for (const [options, comp] of [[{ rooms: [] }, "band"], [{ rooms: [], columns: 2 }, ""]] as const) {
      const el = document.createElement("af-rooms") as HTMLElement & Record<string, unknown>;
      Object.assign(el, { hass: hassOf(), options, ctx: { theme: "klartext" } });
      document.body.appendChild(el);
      await el.updateComplete;
      expect(el.getAttribute("comp")).toBe(comp);
      el.remove();
    }
  });
});
