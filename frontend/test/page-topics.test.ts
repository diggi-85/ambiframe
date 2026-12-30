import { describe, expect, it } from "vitest";
import { fitting, topicOf } from "../src/page-topics";

const w = (type: string, size = 12, options = {}) => ({ id: type, type, x: 0, y: 0, w: size, h: 4, options });
const page = (id: string, widgets: unknown[] = [], extra = {}) => ({ id, name: id, duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets, ...extra }) as any;
const hass = (states: Record<string, [state: string, attributes?: object]>) => ({ states: Object.fromEntries(Object.entries(states).map(([id, [state, attributes = {}]]) => [id, { entity_id: id, state, attributes }])) }) as any;

describe("Seitenauswahl: Thema und Piktogramm", () => {
  it("die größte Kachel, die etwas aussagt, entscheidet; Uhr und Text nie", () => {
    expect(topicOf(undefined, page("a", [w("clock", 12), w("weather", 6)]))).toEqual({ topic: "weather", icon: "partly" });
    expect(topicOf(undefined, page("b", [w("camera", 12), w("job", 4)]))).toEqual({ topic: "home", icon: "printer" });
    expect(topicOf(undefined, page("c", [w("clock")], { background: { type: "camera" } })).topic).toBe("cameras");
    expect(topicOf(undefined, page("d", [], { background: { type: "photo" } }))).toEqual({ topic: "photos", icon: "image" });
    expect(topicOf(undefined, page("e", [w("clock"), w("text")]))).toEqual({ topic: "photos", icon: "clock" });
    expect(topicOf(undefined, page("f"))).toEqual({ topic: "home", icon: "page" });
  });

  it("reine Werte-Seiten: nach dem, was die Sensoren messen", () => {
    const h = hass({ "sensor.zaehler": ["3", { device_class: "energy" }], "sensor.bad": ["21", { device_class: "temperature" }] });
    expect(topicOf(h, page("a", [w("list", 6, { items: [{ entity: "sensor.zaehler" }] })])).topic).toBe("energy");
    expect(topicOf(h, page("b", [w("value", 6, { entity: "sensor.bad" })]))).toEqual({ topic: "home", icon: "thermo" });
  });

  it("die eigene Wahl geht vor, ein unbekanntes Thema nicht", () => {
    expect(topicOf(undefined, page("a", [w("weather")], { topic: "travel" }))).toEqual({ topic: "travel", icon: "car" });
    expect(topicOf(undefined, page("a", [w("weather")], { icon: "mdi:sailing", topic: "quatsch" }))).toEqual({ topic: "weather", icon: "mdi:sailing" });
  });
});

describe("Seitenauswahl: Jetzt passend", () => {
  const on = [{ condition: "state", entity: "binary_sensor.wama", state: "on" }] as any;
  const list = [
    page("wetter"),
    page("musik", [w("media")]),
    page("waesche", [w("appliances", 12, { items: [{ name: "Waschmaschine", running: "binary_sensor.wama", progress: "sensor.wama" }] })]),
    page("warnung", [], { boost_if: on }),
    page("auto"),
    page("zitat"),
  ];
  const choices = list.map((p) => ({ page: p, when: [p.id === "waesche" ? on : []] }));
  const h = hass({ "binary_sensor.wama": ["on"], "sensor.wama": ["45"], "media_player.kueche": ["playing"] });

  it("erst Wichtiges, dann Musik, zuletzt Gewähltes und erfüllte Bedingungen – höchstens vier, nie die gezeigte Seite", () => {
    expect(fitting(h, choices, ["auto", "wetter", "zitat"], "wetter").map((f) => [f.page.id, f.why])).toEqual([
      ["warnung", "gerade wichtig"],
      ["musik", "läuft gerade"],
      ["auto", "zuletzt gewählt"],
      ["zitat", "zuletzt gewählt"],
    ]);
    const wash = fitting(h, choices, [], "musik").find((f) => f.page.id === "waesche")!;
    expect(wash.text).toBe("Waschmaschine läuft · 45 %");
  });

  it("ohne Anlass bleibt die Reihe leer", () => {
    expect(fitting(hass({ "binary_sensor.wama": ["off"] }), choices, [], "wetter")).toEqual([]);
  });
});
