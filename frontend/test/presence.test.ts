// Haus-Logik: Anwesenheit, Helligkeit nach Raumlicht, Momente auf mehreren Displays, letzte gute Werte
import { describe, expect, it } from "vitest";
import { isPresent, luxLevel, spreadDelay, StaleStates, WAVE_MAX_S } from "../src/display/presence";
import type { AmbiframeConfig, DisplayConfig, EventConfig, Hass } from "../src/types";

const hass = (states: Record<string, string>): Hass =>
  ({ states: Object.fromEntries(Object.entries(states).map(([id, state]) => [id, { entity_id: id, state, attributes: {}, last_changed: "", last_updated: "" }])) }) as unknown as Hass;

const display = (id: string, extra: Partial<DisplayConfig> = {}): DisplayConfig =>
  ({ id, name: id, playlist: [{ page: "p" }], night: {}, control: { enabled: true, dashboard: "/", idle: 60 }, events: "all", ...extra }) as DisplayConfig;

const config = (...displays: DisplayConfig[]): AmbiframeConfig => ({ displays, events: [], pages: [] }) as unknown as AmbiframeConfig;
const ev = (extra: Partial<EventConfig> = {}): EventConfig => ({ id: "m", kind: "info", enabled: true, title: "T", where: "", ...extra }) as EventConfig;

describe("Anwesenheit", () => {
  it("an, zu Hause, Zahl > 0 und Unbekanntes zählen als da – aus, 0 und fehlende Entitäten nicht", () => {
    const h = hass({ "binary_sensor.a": "on", "binary_sensor.b": "off", "person.x": "home", "sensor.n": "2", "sensor.z": "0", "binary_sensor.u": "unavailable" });
    expect(isPresent(h, ["binary_sensor.a"])).toBe(true);
    expect(isPresent(h, ["binary_sensor.b", "sensor.z", "binary_sensor.fehlt"])).toBe(false);
    expect(isPresent(h, ["person.x"])).toBe(true);
    expect(isPresent(h, ["sensor.n"])).toBe(true);
    expect(isPresent(h, ["binary_sensor.u"])).toBe(true);
    expect(isPresent(h, [])).toBe(false);
  });
});

describe("Helligkeit nach Raumlicht", () => {
  it("logarithmisch zwischen dunkel und hell, begrenzt auf min/max", () => {
    expect(luxLevel(0)).toBe(0.2);
    expect(luxLevel(5)).toBe(0.2);
    expect(luxLevel(300)).toBe(1);
    expect(luxLevel(10000)).toBe(1);
    // Mitte auf der Log-Skala: √(5·300) ≈ 38,7 lx → halbe Strecke
    expect(luxLevel(38.73)).toBeCloseTo(0.6, 2);
    expect(luxLevel(1, { min: 40, max: 80 })).toBe(0.4);
    expect(luxLevel(1000, { min: 40, max: 80 })).toBe(0.8);
  });
});

describe("Momente auf mehreren Displays", () => {
  const h = hass({ "binary_sensor.kueche": "on", "binary_sensor.flur": "off" });
  const cfg = config(display("kueche", { presence: { entities: ["binary_sensor.kueche"] } }), display("flur", { presence: { entities: ["binary_sensor.flur"] } }), display("bad"));

  it("überall: sofort", () => {
    expect(spreadDelay(cfg, "flur", ev(), h)).toBe(0);
  });

  it("nur wo jemand ist: dort sofort, sonst gar nicht – ist nirgends jemand, überall", () => {
    expect(spreadDelay(cfg, "kueche", ev({ target: "present" }), h)).toBe(0);
    expect(spreadDelay(cfg, "flur", ev({ target: "present" }), h)).toBeNull();
    expect(spreadDelay(cfg, "bad", ev({ target: "present" }), h)).toBeNull();
    const leer = hass({ "binary_sensor.kueche": "off", "binary_sensor.flur": "off" });
    expect(spreadDelay(cfg, "flur", ev({ target: "present" }), leer)).toBe(0);
    expect(spreadDelay(cfg, "bad", ev({ target: "present" }), leer)).toBe(0);
  });

  it("nacheinander: in der Reihenfolge der Displays, nur über die, die den Moment zeigen, höchstens 55 s", () => {
    expect(spreadDelay(cfg, "kueche", ev({ target: "wave" }), h)).toBe(0);
    expect(spreadDelay(cfg, "flur", ev({ target: "wave", wave_delay: 10 }), h)).toBe(10);
    expect(spreadDelay(cfg, "bad", ev({ target: "wave", wave_delay: 30 }), h)).toBe(WAVE_MAX_S);
    // Küche zeigt den Moment nicht → Flur ist der erste
    const ohne = config({ ...cfg.displays[0], events: [] }, cfg.displays[1], cfg.displays[2]);
    expect(spreadDelay(ohne, "flur", ev({ target: "wave" }), h)).toBe(0);
    // Benachrichtigung: gilt auf allen Ziel-Displays, unabhängig von deren Momente-Liste
    expect(spreadDelay(ohne, "flur", ev({ id: "notify-1", target: "wave", displays: ["kueche", "flur"] }), h)).toBe(6);
  });
});

describe("Letzte gute Werte", () => {
  it("ersetzt nur Nicht-Verfügbares durch den letzten guten Wert, sonst dasselbe Objekt", () => {
    const s = new StaleStates();
    const a = hass({ "sensor.t": "21.5", "sensor.neu": "unknown" });
    s.remember(a);
    expect(s.patch(a)).toBe(a);
    const b = hass({ "sensor.t": "unavailable", "sensor.neu": "unavailable" });
    s.remember(b, a);
    const p = s.patch(b)!;
    expect(p.states["sensor.t"].state).toBe("21.5");
    expect(p.states["sensor.neu"].state).toBe("unavailable");
    expect(b.states["sensor.t"].state).toBe("unavailable");
  });
});
