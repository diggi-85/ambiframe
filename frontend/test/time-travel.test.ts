// @vitest-environment happy-dom
// @vitest-environment-options {"url": "http://localhost:8123/ambiframe"}
// Zeitreise: Verlauf als Zustände, was mitreist, Ziehen, Rückkehr ins Jetzt
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Past, TRAVELS, entitiesOf, type HistoryRow } from "../src/display/time-travel";
import "../src/display/display";
import { displayFields } from "../src/editor/schemas";
import type { AmbiframeConfig, DisplayConfig, Hass, HassEntity } from "../src/types";
import { WIDGETS } from "../src/widgets/registry";

type El = HTMLElement & Record<string, any>;
const NOW = new Date("2026-06-10T15:00:00").getTime();
const H = 3600e3;
const ent = (entity_id: string, state: string, attributes: Record<string, unknown> = {}): HassEntity => ({ entity_id, state, attributes, last_changed: new Date(NOW).toISOString(), last_updated: new Date(NOW).toISOString() });
const row = (hoursAgo: number, s: string, a?: Record<string, unknown>): HistoryRow => ({ s, a, lu: (NOW - hoursAgo * H) / 1000 });

const states = [
  ent("person.anna", "not_home", { friendly_name: "Anna", latitude: 50 }),
  ent("binary_sensor.bad", "off", { friendly_name: "Badfenster", device_class: "window" }),
  ent("weather.home", "sunny", { temperature: 24 }),
  ent("light.flur", "on", { friendly_name: "Flur", brightness: 80 }),
  ent("sensor.strom", "300", { unit_of_measurement: "W" }),
  ent("sensor.neu", "5"),
];
const rows: Record<string, HistoryRow[]> = {
  "person.anna": [row(24, "home"), row(6, "not_home")],
  "binary_sensor.bad": [row(24, "off"), row(10, "on"), row(9, "off")],
  "weather.home": [row(24, "cloudy", { temperature: 12 }), row(12, "cloudy", { temperature: 8 }), row(2, "sunny", { temperature: 24 })],
  "light.flur": [row(24, "off"), row(8, "on")],
  "sensor.strom": [row(24, "100"), row(5, "300")],
};
const asked: any[] = [];
let fail = false;
const hass = (): Hass =>
  ({
    states: Object.fromEntries(states.map((s) => [s.entity_id, s])),
    language: "de",
    connection: { subscribeMessage: async () => () => undefined },
    callWS: async (m: any) => {
      if (m.type !== "history/history_during_period") return [];
      asked.push(m);
      if (fail) throw new Error("weg");
      return Object.fromEntries(m.entity_ids.filter((id: string) => rows[id]).map((id: string) => [id, rows[id]]));
    },
    callService: vi.fn(async () => undefined),
  }) as unknown as Hass;

const widgets = [
  { id: "uhr", type: "clock", x: 0, y: 0, w: 6, h: 2, options: {} },
  { id: "strom", type: "value", x: 0, y: 2, w: 3, h: 2, options: { entity: "sensor.strom" } },
  { id: "wetter", type: "weather", x: 6, y: 0, w: 4, h: 6, options: { entity: "weather.home" } },
];
const config = (display: Partial<DisplayConfig> = {}): AmbiframeConfig =>
  ({
    version: 1,
    design: { theme: "ruhig", evening: "off", mode: "dark" },
    photos: { folder: "", bing: false, credit: false },
    pages: ["start", "zwei"].map((id) => ({ id, name: id, duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets })),
    displays: [{ id: "test", name: "Test", playlist: [{ page: "start" }, { page: "zwei" }], night: {}, control: { enabled: true }, events: "all", ...display }],
    events: [],
  }) as unknown as AmbiframeConfig;

const mount = async (display: Partial<DisplayConfig> = {}): Promise<El> => {
  const el = document.createElement("af-display") as El;
  el.config = config(display);
  el.displayId = "test";
  el.hass = hass();
  document.body.append(el);
  await vi.advanceTimersByTimeAsync(50);
  await el.updateComplete;
  return el;
};
const travel = async (display: Partial<DisplayConfig> = {}): Promise<El> => {
  const el = await mount(display);
  el.time.open();
  await vi.advanceTimersByTimeAsync(20);
  await el.updateComplete;
  return el;
};
const back = async (el: El, hours: number) => {
  el.time.go(NOW - hours * H);
  await el.updateComplete;
};
const bar = (el: El) => el.renderRoot.querySelector(".qtime")?.textContent.replace(/\s+/g, " ").trim();
const tile = (el: El, id: string) => [...el.renderRoot.querySelectorAll("af-page")].at(-1)!.shadowRoot.querySelector(`[data-widget="${id}"]`);

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(NOW);
  asked.length = 0;
  fail = false;
});
afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
});

describe("Verlauf als Zustände", () => {
  const past = new Past(hass(), { ...rows, "sensor.neu": [] });
  const at = (id: string, hoursAgo: number) => past.state(id, NOW - hoursAgo * H);

  it("gilt ab der Änderung bis zur nächsten, vor dem ersten Eintrag und ohne Aufzeichnung unbekannt", () => {
    expect([at("light.flur", 9)?.state, at("light.flur", 8)?.state, at("light.flur", 0)?.state]).toEqual(["off", "on", "on"]);
    expect(at("light.flur", 30)?.state).toBe("unknown");
    expect(at("sensor.neu", 3)?.state).toBe("unknown");
    expect(at("light.flur", 7)?.last_changed).toBe(new Date(NOW - 8 * H).toISOString());
  });

  it("erfindet nichts: Helligkeit und Ort von heute fallen weg, Name und Einheit bleiben", () => {
    expect(at("light.flur", 7)?.attributes).toEqual({ friendly_name: "Flur" });
    expect(at("person.anna", 7)?.attributes).toEqual({ friendly_name: "Anna" });
    expect(at("weather.home", 7)?.attributes.temperature).toBe(8);
  });

  it("gleicher Zustand ist dasselbe Objekt – die Kachel zeichnet nicht neu", () => {
    expect(at("light.flur", 7)).toBe(at("light.flur", 1));
    expect(at("light.flur", 9)).not.toBe(at("light.flur", 7));
  });

  it("schalten geht in der Vergangenheit nicht", async () => {
    const live = hass();
    await past.hass(NOW - H, live).callService("light", "turn_off");
    expect(live.callService).not.toHaveBeenCalled();
  });

  it("Zeiträume: jemand da, etwas offen – angrenzende werden eins", () => {
    expect(past.spans(["binary_sensor.bad"], "on", NOW - 24 * H, NOW)).toEqual([[NOW - 10 * H, NOW - 9 * H]]);
    expect(past.spans(["person.anna", "light.flur"], "home", NOW - 24 * H, NOW)).toEqual([[NOW - 24 * H, NOW - 6 * H]]);
  });
});

it("jede mitreisende Kachel gibt es; nur deren Entitäten werden geholt", () => {
  for (const type of TRAVELS) expect(WIDGETS[type], type).toBeTruthy();
  expect(entitiesOf(widgets as never, hass())).toEqual(["sensor.strom"]);
  expect(entitiesOf([{ ...widgets[0], type: "status", options: { lights: "auto" } }] as never, hass())).toEqual(["light.flur"]);
  expect(entitiesOf([{ ...widgets[0], type: "status", options: { windows: "auto" } }] as never, hass())).toEqual(["binary_sensor.bad"]);
});

describe("Am Display", () => {
  it("fragt den Verlauf einmal ab, Messwerte in Attributen mit Attributen", async () => {
    await travel();
    expect(asked.map((m) => [m.no_attributes, m.entity_ids.sort()])).toEqual([
      [true, ["binary_sensor.bad", "person.anna", "sensor.strom"]],
      [false, ["weather.home"]],
    ]);
  });

  it("zeigt, wer da war, was offen stand und wie warm es war; Uhr und Werte laufen mit", async () => {
    const el = await travel();
    expect(bar(el)).toMatch(/Jetzt.*Niemand da.*Alles zu.*24° draußen/);
    expect(tile(el, "uhr").classList.contains("present")).toBe(false);
    await back(el, 9.5);
    expect(bar(el)).toMatch(/05:30 ?Heute.*Anna da.*Badfenster offen.*8° draußen/);
    const clock = tile(el, "uhr").firstElementChild;
    await clock.updateComplete;
    expect(clock.shadowRoot.textContent.replace(/\s/g, "")).toContain("05:30");
    const value = tile(el, "strom").firstElementChild;
    expect(value.hass.states["sensor.strom"].state).toBe("100");
    expect(tile(el, "wetter").classList.contains("present")).toBe(true);
    expect(tile(el, "wetter").firstElementChild.hass.states["weather.home"].state).toBe("sunny");
    await back(el, 0);
    expect(tile(el, "strom").firstElementChild.hass.states["sensor.strom"].state).toBe("300");
    expect(tile(el, "wetter").classList.contains("present")).toBe(false);
  });

  it("behauptet nichts, was der Verlauf nicht weiß", async () => {
    const anna = rows["person.anna"];
    const bad = rows["binary_sensor.bad"];
    rows["person.anna"] = [row(6, "home")];
    rows["binary_sensor.bad"] = [row(24, "unavailable"), row(6, "off")];
    try {
      const el = await travel();
      await back(el, 9.5);
      expect(bar(el)).not.toMatch(/Niemand da|Alles zu/);
      expect(bar(el)).toMatch(/8° draußen/);
      await back(el, 5);
      expect(bar(el)).toMatch(/Anna da.*Alles zu/);
    } finally {
      rows["person.anna"] = anna;
      rows["binary_sensor.bad"] = bad;
    }
  });

  it("zeigt die Kacheln statt der Fernansicht – die kennt nur das Jetzt", async () => {
    const el = await travel();
    const page = () => el.renderRoot.querySelector("af-page") as any;
    expect(page().far).toBe(false);
    el.time.close();
    await el.updateComplete;
    expect(page().far).toBe(true);
  });

  it("bleibt in den Grenzen des Strahls", async () => {
    const el = await travel();
    await back(el, 100);
    expect(Math.abs(el.time.moment.at - (NOW - 24 * H))).toBeLessThan(1000);
    await back(el, -5);
    expect(el.time.moment).toBeUndefined();
  });

  it("kehrt zurück: nach einer Minute Ruhe, daneben getippt, bei Seitenwechsel und wenn es klingelt", async () => {
    const el = await travel();
    await back(el, 3);
    await vi.advanceTimersByTimeAsync(50e3);
    await back(el, 4);
    await vi.advanceTimersByTimeAsync(50e3);
    expect(el.time.on).toBe(true);
    await vi.advanceTimersByTimeAsync(12e3);
    expect(el.time.on).toBe(false);
    // danach geht es normal weiter; frisch gewechselt zählt ein Tipp noch nicht
    el.showPage("start");
    await vi.advanceTimersByTimeAsync(2000);

    const again = async () => (el.time.open(), await vi.advanceTimersByTimeAsync(20), await el.updateComplete);
    await again();
    el.renderRoot.querySelector(".qtime .tfacts").click();
    expect(el.time.on).toBe(true);
    el.renderRoot.querySelector(".stage").click();
    expect(el.time.on).toBe(false);

    await again();
    el.showPage("zwei");
    await vi.advanceTimersByTimeAsync(50);
    expect([el.currentPageId, el.time.on]).toEqual(["zwei", false]);

    await again();
    el.alarm = { ev: { id: "k", kind: "doorbell", title: "Klingel" }, at: new Date() };
    await el.updateComplete;
    expect(el.time.on).toBe(false);
  });

  it("die Seite blättert dabei nicht weiter", async () => {
    const el = await travel();
    for (let i = 1; i < 4; i++) {
      await vi.advanceTimersByTimeAsync(40e3);
      await back(el, i);
    }
    expect([el.currentPageId, el.time.on]).toEqual(["start", true]);
  });

  it("ohne Verlauf sagt sie es und nichts bewegt sich", async () => {
    fail = true;
    const el = await travel();
    await back(el, 5);
    expect(bar(el)).toContain("Der Verlauf lässt sich gerade nicht laden");
    expect(el.time.moment).toBeUndefined();
  });

  it("nicht für Gäste, Kinder, „nur ansehen“, Fernseher, nachts – und abschaltbar", async () => {
    const el = await mount();
    expect(el.time.allowed).toBe(true);
    for (const k of ["guest", "kids", "night"]) {
      el[k] = true;
      expect(el.time.allowed, k).toBe(false);
      el[k] = false;
    }
    for (const d of [{ touch: "view" }, { profile: "tv" }, { travel_hours: 0 }] as Partial<DisplayConfig>[]) {
      const x = await mount(d);
      expect(x.time.allowed, JSON.stringify(d)).toBe(false);
      x.time.open();
      expect(x.time.on).toBe(false);
    }
  });

  it("steht im Schnellmenü und im Studio", async () => {
    const el = await mount();
    el.quickMenu.open();
    await el.updateComplete;
    const btn = [...el.renderRoot.querySelectorAll(".qmenu button")].find((b: any) => b.textContent.includes("Zeitreise")) as HTMLElement;
    btn.click();
    expect([el.menu, el.time.on]).toEqual([false, true]);
    expect(displayFields(config()).some((f) => f.key === "travel_hours")).toBe(true);
  });
});
