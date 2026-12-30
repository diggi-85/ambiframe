// @vitest-environment happy-dom
// Räume bedienen und „Nur ansehen“: was ein Raum vorschlägt, welche Befehle rausgehen und was in welcher Stufe gesperrt ist
import { render } from "lit";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import "./focus-shim";
import "../src/display/display";
import "../src/display/page";
import { perRow, spans } from "../src/display/controls";
import "../src/panel/touch-editor";
import { guessTrigger, momentFrom, MOMENT_TEMPLATES } from "../src/editor/suggest";
import { activePlayer, canMove, controlAreas, countText, countUse, coverAction, dimAction, foundIn, heatMode, lightAction, nextTemp, reached, relight, replacementFor, rowsOf, sceneIcon, suggestRoom, useRanks, vacuumAreas } from "../src/rooms";
import { iconSvg } from "../src/icons";
import type { AmbiframeConfig, DisplayConfig, EventConfig, Hass, WidgetConfig } from "../src/types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type El = HTMLElement & Record<string, any>;

const calls: unknown[][] = [];
type Row = [id: string, state: string, attributes?: Record<string, unknown>, entry?: Record<string, unknown>];
const DIM = { supported_color_modes: ["brightness"] };
const ROWS: Row[] = [
  ["light.decke", "off", { friendly_name: "Küche Decke", entity_id: ["light.spot1"], ...DIM }],
  ["light.spot1", "off", { friendly_name: "Küche Spot 1", ...DIM }],
  ["light.theke", "on", { friendly_name: "Küche Theke", brightness: 128, ...DIM }],
  ["light.dose", "on", { friendly_name: "Küche Dose", supported_color_modes: ["onoff"] }],
  ["light.led", "on", { friendly_name: "Status-LED" }, { entity_category: "config" }],
  ["light.weg", "on", { friendly_name: "Versteckt" }, { hidden: true }],
  ["cover.fenster", "open", { friendly_name: "Rollladen", device_class: "shutter", supported_features: 15 }, { device_id: "motor" }],
  ["cover.fenster_langsam", "open", { friendly_name: "Rollladen langsam", device_class: "shutter", supported_features: 15 }, { device_id: "motor" }],
  ["cover.links", "closed", { friendly_name: "Rollladen links", device_class: "blind", supported_features: 3 }],
  ["cover.markise", "open", { friendly_name: "Markise", device_class: "awning", supported_features: 11 }],
  ["cover.garage", "closed", { friendly_name: "Garage", device_class: "garage", supported_features: 3 }],
  ["cover.unbekannt", "closed", { friendly_name: "Irgendwas", supported_features: 3 }],
  ["cover.haube", "closed", { friendly_name: "Haube", device_class: "door", supported_features: 3 }, { device_id: "auto" }],
  ["cover.autofenster", "closed", { friendly_name: "Autofenster", device_class: "awning", supported_features: 3 }, { device_id: "auto" }],
  ["climate.heizung", "off", { friendly_name: "Heizung", hvac_modes: ["off", "auto", "heat"], temperature: 20, current_temperature: 19.5, min_temp: 5, max_temp: 25, target_temp_step: 0.1 }],
  ["scene.abend", "unknown", { friendly_name: "Abend" }],
  ["vacuum.unten", "docked", { friendly_name: "Sauger", supported_features: 8212 }],
  ["todo.einkauf", "1", {}],
  ["switch.lampe", "off", { friendly_name: "Stehlampe" }],
  ["switch.truhe", "on", { friendly_name: "Kühltruhe" }],
  ["fan.decke", "on", { friendly_name: "Ventilator", supported_features: 49, percentage: 33, percentage_step: 33.3 }],
  ["media_player.tv", "on", { friendly_name: "TV", supported_features: 1024 }],
  ["media_player.box", "playing", { friendly_name: "Box", supported_features: 16389, volume_level: 0.2, media_title: "Lied" }],
  ["binary_sensor.fenster", "off", { friendly_name: "Fenster", device_class: "window" }],
  ["weather.zuhause", "sunny", {}, { area_id: null }],
  ["sun.sun", "above_horizon", {}, { area_id: null }],
];
const makeHass = (): Hass =>
  ({
    states: Object.fromEntries(ROWS.map(([id, state, attributes = {}]) => [id, { entity_id: id, state, attributes: { ...attributes }, last_changed: "", last_updated: "" }])),
    entities: Object.fromEntries(ROWS.map(([id, , , entry]) => [id, { entity_id: id, area_id: "kueche", ...entry }])),
    devices: {},
    areas: { kueche: { area_id: "kueche", name: "Küche" }, leer: { area_id: "leer", name: "Leer" } },
    language: "de",
    connection: { subscribeMessage: async () => () => undefined },
    callWS: async () => [],
    callService: async (...a: unknown[]) => void calls.push(a),
  }) as unknown as Hass;

const TILES: WidgetConfig[] = [
  { id: "k", type: "hometiles", x: 0, y: 0, w: 4, h: 4, options: { entities: ["light.dose"] } },
  { id: "c", type: "covers", x: 4, y: 0, w: 4, h: 4, options: { covers: [{ entity: "cover.fenster" }] } },
  { id: "r", type: "rooms", x: 8, y: 0, w: 4, h: 4, options: { rooms: [{ name: "Küche", temperature: "climate.heizung" }, { name: "Bad", climate: "climate.fremd" }] } },
] as unknown as WidgetConfig[];
const WIND = { id: "wind", kind: "info", enabled: true, title: "Es wird windig", where: "", answers: [{ action: "perform", perform: "cover.close_cover", entity: "cover.markise", name: "Markise einfahren" }, { action: "perform", perform: "cover.open_cover", entity: "cover.garage", name: "Garage" }, { action: "toggle", entity: "light.dose", name: "Zu viel" }] } as unknown as EventConfig;

async function mount(display: Partial<DisplayConfig>, preview = false): Promise<El> {
  const el = document.createElement("af-display") as El;
  el.setAttribute("display-id", "test");
  el.preview = preview;
  el.config = {
    version: 1,
    design: { theme: "signature", evening: "off", mode: "dark" },
    photos: { folder: "", bing: false, credit: false },
    pages: [{ id: "start", name: "start", duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: TILES }],
    rooms: [{ id: "kueche", name: "Küche", entities: ["light.theke", "light.dose", "cover.fenster", "cover.links", "climate.heizung", "scene.abend"] }, { id: "flur", name: "Flur", entities: ["light.decke"] }],
    displays: [{ id: "test", name: "Test", playlist: [{ page: "start" }], night: {}, control: { enabled: true, dashboard: "/", idle: 60 }, events: "all", ...display }],
    events: [WIND],
  } as unknown as AmbiframeConfig;
  el.hass = makeHass();
  document.body.appendChild(el);
  await el.updateComplete;
  await new Promise((r) => setTimeout(r));
  await el.updateComplete;
  el.changedAt = 0;
  return el;
}
const tick = async (el: El) => {
  await new Promise((r) => setTimeout(r));
  await el.updateComplete;
};
const stage = (el: El) => el.shadowRoot!.querySelector<HTMLElement>(".stage")!;
const detail = async (el: El): Promise<El | null> => {
  await tick(el);
  const d = el.shadowRoot!.querySelector("af-detail") as El | null;
  await d?.updateComplete;
  return d;
};
const sheet = async (el: El): Promise<El> => {
  const c = (await detail(el))!.shadowRoot!.querySelector("af-controls") as El;
  await c.updateComplete;
  return c;
};
const press = (c: El, kind: string, label: string) => {
  const b = [...c.shadowRoot!.querySelectorAll<HTMLElement>(`[data-kind=${kind}] .keys button`)].find((x) => (x.getAttribute("aria-label") ?? x.textContent!.trim()) === label);
  b!.click();
};

afterEach(() => {
  document.body.innerHTML = "";
  calls.length = 0;
  vi.useRealTimers();
});

describe("Räume aus Home Assistant", () => {
  const hass = makeHass();
  it("schlägt vor, was man bedienen will: ohne Status-LEDs, Verstecktes, Fahrzeug, doppelte Motoren und Gruppenmitglieder", () => {
    expect(foundIn(hass, "kueche")).not.toEqual(expect.arrayContaining(["light.led"]));
    for (const id of ["light.weg", "cover.haube", "cover.autofenster", "vacuum.unten"]) expect(foundIn(hass, "kueche")).not.toContain(id);
    const r = suggestRoom(hass, "kueche");
    expect([...r.entities].sort()).toEqual(["climate.heizung", "cover.fenster", "cover.links", "cover.markise", "fan.decke", "light.decke", "light.dose", "light.theke", "scene.abend"]);
    expect([...r.skip!].sort()).toEqual(["cover.fenster_langsam", "cover.garage", "cover.unbekannt", "light.spot1", "media_player.box", "media_player.tv", "switch.lampe", "switch.truhe"]);
    expect(controlAreas(hass)).toEqual([{ id: "kueche", name: "Küche" }]);
  });
  it("eine Szene ohne Bereich gehört in den Raum ihrer Lampen – außer sie schaltet mehrere Räume", () => {
    const h = makeHass();
    const scene = (id: string, entity_id?: string[]) => (h.states[id] = { entity_id: id, state: "unknown", attributes: { friendly_name: id, entity_id } } as any);
    scene("scene.kerzen", ["light.theke", "light.decke"]);
    scene("scene.haus", ["light.theke", "light.woanders"]);
    scene("scene.leer");
    const found = foundIn(h, "kueche");
    expect(found).toContain("scene.kerzen");
    expect(found).not.toContain("scene.haus");
    expect(found).not.toContain("scene.leer");
    expect(suggestRoom(h, "kueche").entities).toContain("scene.kerzen");
  });
  it("Rollläden fahren gemeinsam, Markise und Garage immer für sich", () => {
    const rows = rowsOf(hass, ["cover.fenster", "cover.markise", "cover.links", "cover.garage", "light.theke", "cover.gibtsnicht"]);
    expect(rows.map((r) => r.ids)).toEqual([["light.theke"], ["cover.fenster", "cover.links"], ["cover.markise"], ["cover.garage"]]);
  });
  it("zählt Rollläden und Markisen, Tore stehen mit Namen da", () => {
    expect(countText(hass, ["light.theke", "cover.fenster", "cover.links", "cover.markise", "cover.garage"])).toBe("1 Lampe · 2 Rollläden · 1 Markise · Garage");
  });
  it("dimmt nur, was brennt; ist alles aus, gehen die dimmbaren an", () => {
    expect(dimAction(hass, ["light.theke", "light.decke", "light.dose"], 40)!.data).toEqual({ entity_id: ["light.theke"], brightness_pct: 40 });
    expect(dimAction(hass, ["light.decke", "light.spot1"], 40)!.data!.entity_id).toEqual(["light.decke", "light.spot1"]);
    const dead = makeHass();
    dead.states["light.theke"].state = "unavailable";
    expect(lightAction(dead, ["light.theke", "light.dose"], true)!.data!.entity_id).toEqual(["light.dose"]);
  });
  it("Stopp geht nur an Antriebe, die es können", () => {
    expect(canMove(hass, ["cover.fenster", "cover.links"], "stop")).toEqual(["cover.fenster"]);
    expect(coverAction(hass, ["cover.links"], "stop")).toBeUndefined();
  });
  it("Heizung: mindestens halbe Grad, in den Grenzen des Geräts", () => {
    const s = hass.states["climate.heizung"];
    expect(nextTemp(s, 20, 1)).toBe(20.5);
    expect(nextTemp(s, 25, 1)).toBe(25);
    expect(nextTemp(s, 20.3, -1)).toBe(20);
    expect(heatMode(s)).toBe("heat");
  });
  it("„reagiert nicht“ nur, wenn es sicher ist", () => {
    const s = (state: string, attributes = {}) => ({ state, attributes }) as never;
    expect(reached("cover.close_cover", s("open"))).toBe(false);
    expect(reached("cover.close_cover", s("closing"))).toBe(true);
    expect(reached("cover.close_cover", s("open", { assumed_state: true }))).toBeUndefined();
    expect(reached("climate.set_temperature", s("heat"))).toBeUndefined();
  });
});

describe("Steckdosen, Ventilator, Musik", () => {
  const hass = makeHass();
  it("Steckdosen und Player sind im neuen Raum aus, der Ventilator an", () => {
    const r = suggestRoom(hass, "kueche");
    expect(r.entities).toContain("fan.decke");
    for (const id of ["switch.lampe", "switch.truhe", "media_player.tv", "media_player.box"]) expect([r.entities.includes(id), r.skip!.includes(id)]).toEqual([false, true]);
  });
  it("was spielt, geht vor dem, was nur an ist", () => {
    expect(activePlayer(hass, ["media_player.tv", "media_player.box"])).toBe("media_player.box");
    expect(activePlayer(hass, ["media_player.fehlt"])).toBeUndefined();
  });
  it("der Balken des Stils folgt dem Schieberegler schon beim Ziehen, geschaltet wird erst beim Loslassen", async () => {
    const el = await mount({ touch: "control", room: "kueche" });
    el.config = { ...el.config, rooms: [{ id: "kueche", name: "Küche", entities: ["light.regler"] }] };
    el.hass = { ...el.hass!, states: { ...el.hass!.states, "light.regler": { entity_id: "light.regler", state: "on", attributes: { friendly_name: "Regler", brightness: 128, supported_color_modes: ["brightness"], color_mode: "brightness" } } } } as never;
    await el.updateComplete;
    el.openRoom();
    const c = await sheet(el);
    const slide = c.shadowRoot!.querySelector<HTMLElement>(".slide")!;
    const input = slide.querySelector("input")!;
    expect(slide.style.getPropertyValue("--v")).toBe("0.5");
    input.value = "80";
    input.dispatchEvent(new Event("input"));
    expect(slide.style.getPropertyValue("--v")).toBe("0.8");
    await c.updateComplete;
    expect(c.shadowRoot!.querySelector(".big.num")!.textContent).toBe("80 %");
    // länger festgehalten, als ein geschalteter Wert gilt: Zahl und Regler bleiben unter dem Finger
    const now = vi.spyOn(Date, "now").mockReturnValue(Date.now() + 5000);
    c.requestUpdate();
    await c.updateComplete;
    now.mockRestore();
    expect([c.shadowRoot!.querySelector(".big.num")!.textContent, input.value]).toEqual(["80 %", "80"]);
    expect(calls.length).toBe(0);
    input.dispatchEvent(new Event("change"));
    await tick(el);
    expect(calls.length).toBe(1);
  });
  it("mehrere Steckdosen lassen sich nur einzeln schalten, Musik und Ventilator haben je eine Zeile", async () => {
    const el = await mount({ touch: "control", room: "kueche" });
    el.config = { ...el.config, rooms: [{ id: "kueche", name: "Küche", entities: ["switch.lampe", "switch.truhe", "fan.decke", "media_player.tv", "media_player.box"] }] };
    await el.updateComplete;
    el.openRoom();
    const c = await sheet(el);
    expect(c.shadowRoot!.querySelectorAll("[data-kind=switch] .keys button").length).toBe(0);
    c.shadowRoot!.querySelector<HTMLElement>("[data-kind=switch] .head")!.click();
    await c.updateComplete;
    c.shadowRoot!.querySelectorAll<HTMLElement>("[data-kind=switch].sub")[0].querySelector<HTMLElement>(".pow button")!.click();
    press(c, "fan", "Schneller");
    press(c, "media", "Lauter");
    press(c, "media", "Pause");
    await tick(el);
    expect(calls).toEqual([
      ["switch", "turn_on", { entity_id: ["switch.lampe"] }],
      ["fan", "set_percentage", { entity_id: ["fan.decke"], percentage: 66 }],
      ["media_player", "volume_set", { volume_level: 0.23, entity_id: "media_player.box" }],
      ["media_player", "media_pause", { entity_id: "media_player.box" }],
    ]);
  });
});

describe("Namen und Symbole in der Steuerung", () => {
  it("Symbol nach dem Namen: das Genauere zuerst, Unbekanntes funkelt, jedes ist gezeichnet", () => {
    const pairs: [string, string][] = [
      ["Filmabend", "film"], ["Abendessen", "food"], ["Essen", "food"], ["Vergessen", "sparkle"], ["Kochlicht Morgens", "dawn"], ["Kochlicht Tageslicht", "sun"], ["Kochlicht Abends", "moon"],
      ["Kochlicht", "food"], ["Alles aus", "power"], ["Alle Lichter aus", "power"], ["Ausflug", "sparkle"], ["Gute Nacht", "moon"], ["Nachlauf", "timer"], ["Abgleichen", "reload"], ["Gemütlich", "sofa"],
      ["Licht", "bulb"], ["Rollläden zu", "shutter"], ["Movie night", "film"], ["Tout éteindre", "power"], ["Goedenacht", "moon"], ["Petit déjeuner", "food"], ["Zauberwald", "sparkle"],
    ];
    expect(pairs.map(([name]) => [name, sceneIcon(name)])).toEqual(pairs);
    const info = document.createElement("div");
    const draw = (name: string) => (render(iconSvg(name), info), info.querySelector("svg")!.innerHTML);
    const missing = draw("gibt-es-nicht");
    expect([...new Set(pairs.map(([, i]) => i))].filter((i) => draw(i) === missing)).toEqual([]);
  });

  it("heißt ein Gerät wie der Raum, steht da, was es ist – einzeln in der Lampenliste bleibt der Name", async () => {
    const h = makeHass();
    for (const [id, state, attributes] of [
      ["light.k", "on", {}], ["light.k2", "off", { friendly_name: "Küche Theke" }], ["cover.k", "open", { device_class: "shutter", supported_features: 15 }], ["cover.m", "open", { device_class: "awning", supported_features: 11 }],
      ["cover.g", "closed", { device_class: "garage", supported_features: 3 }], ["fan.k", "on", { supported_features: 0 }], ["switch.k", "off", {}], ["script.k", "off", { friendly_name: "Küche Nachlauf" }],
    ] as [string, string, Record<string, unknown>][])
      h.states[id] = { entity_id: id, state, attributes: { friendly_name: "küche", ...attributes }, last_changed: "", last_updated: "" };
    const names = async (...entities: string[]) => {
      const el = await mount({ touch: "control", room: "kueche" });
      el.hass = h;
      el.config = { ...el.config, rooms: [{ id: "kueche", name: "Küche", entities }] };
      await el.updateComplete;
      el.openRoom();
      const c = await sheet(el);
      const read = () => [...c.shadowRoot!.querySelectorAll(".row .tx b")].map((b) => b.textContent!.trim());
      return { c, read };
    };
    expect((await names("light.k", "cover.k", "fan.k", "switch.k")).read().sort()).toEqual(["Licht", "Rollladen", "Steckdose", "Ventilator"]);
    expect((await names("cover.m", "cover.g")).read().sort()).toEqual(["Markise", "küche"]);
    const group = await names("light.k", "light.k2", "script.k");
    group.c.shadowRoot!.querySelector<HTMLElement>("[data-kind=light] button.head")!.click();
    await group.c.updateComplete;
    expect(group.read()).toEqual(["Licht", "küche", "Theke"]);
    expect(group.c.shadowRoot!.querySelectorAll(".own button").length).toBe(0); // ein Skript des Raums gehört nicht zum Ventilator
  });
});

describe("Ventilator mit Stufen und eigenen Skripten", () => {
  const open = async (level: number, runs = false) => {
    const el = await mount({ touch: "control", room: "kueche" });
    const h = makeHass();
    const add = (id: string, state: string, attributes: Record<string, unknown>) => (h.states[id] = { entity_id: id, state, attributes, last_changed: new Date(Date.now() - 60e3).toISOString(), last_updated: "" });
    add("fan.abzug", level ? "on" : "off", { friendly_name: "Abzug", supported_features: 49, percentage: level * 25, percentage_step: 25 });
    add("script.licht", "off", { friendly_name: "Abzug Licht" });
    add("script.nachlauf", runs ? "on" : "off", { friendly_name: "Abzug nachlaufen" });
    add("script.fremd", "off", { friendly_name: "Abzugshauben zählen" });
    el.hass = h;
    el.config = { ...el.config, rooms: [{ id: "kueche", name: "Küche", entities: ["fan.abzug", "script.licht", "script.nachlauf", "script.fremd"] }] };
    await el.updateComplete;
    el.openRoom();
    const c = await sheet(el);
    const row = c.shadowRoot!.querySelector<HTMLElement>("[data-kind=fan]")!;
    const slide = async (v: number) => {
      const i = row.querySelector("input")!;
      i.value = String(v);
      i.dispatchEvent(new Event("change"));
      await c.updateComplete;
    };
    return { el, c, row, slide, state: () => row.querySelector("small")!.textContent, own: [...row.querySelectorAll<HTMLElement>(".own button")] };
  };
  it("aus: Regler steht schon da und stellt jede Stufe direkt; 0 schaltet aus", async () => {
    const { el, slide, state, row } = await open(0);
    expect(state()).toBe("aus");
    expect(row.querySelector("input")!.max).toBe("4");
    await slide(3);
    expect(state()).toBe("Stufe 3");
    await slide(0);
    expect(state()).toBe("aus");
    await tick(el);
    expect(calls).toEqual([
      ["fan", "set_percentage", { entity_id: ["fan.abzug"], percentage: 75 }],
      ["fan", "turn_off", { entity_id: ["fan.abzug"] }],
    ]);
  });
  it("beim Ziehen steht die neue Stufe schon da, geschaltet wird erst beim Loslassen", async () => {
    const { c, row, state } = await open(1);
    const i = row.querySelector("input")!;
    for (const v of ["2", "3"]) {
      i.value = v;
      i.dispatchEvent(new Event("input"));
    }
    await c.updateComplete;
    expect([state(), calls.length]).toEqual(["Stufe 3", 0]);
  });
  it("An beginnt bei Stufe 1, schnelles Plus zählt weiter und endet bei der höchsten", async () => {
    const { el, c, state } = await open(0);
    press(c, "fan", "An");
    await c.updateComplete;
    for (let i = 0; i < 3; i++) {
      press(c, "fan", "Schneller");
      await c.updateComplete;
    }
    expect(state()).toBe("Stufe 4");
    expect(c.shadowRoot!.querySelector<HTMLButtonElement>("[data-kind=fan] [aria-label=Schneller]")!.disabled).toBe(true);
    await tick(el);
    expect(calls.map((x) => (x as [string, string, { percentage?: number }])[2].percentage)).toEqual([25, 50, 75, 100]);
  });
  it("Skripte mit dem Namen des Geräts stehen bei ihm; ein laufendes leuchtet und wird abgebrochen", async () => {
    const { el, c, own } = await open(2, true);
    expect(own.map((b) => b.textContent!.trim())).toEqual(["Licht", "Nachlaufen"]);
    expect([...c.shadowRoot!.querySelectorAll(".scenes:not(.own) button")].map((b) => b.textContent!.trim())).toEqual(["Abzugshauben zählen"]);
    expect(own.map((b) => b.getAttribute("aria-pressed"))).toEqual(["false", "true"]);
    own[0].click();
    own[1].click();
    await tick(el);
    expect(calls).toEqual([
      ["script", "turn_on", { entity_id: ["script.licht"] }],
      ["script", "turn_off", { entity_id: ["script.nachlauf"] }],
    ]);
  });
});

describe("Zurücknehmen und Alles aus", () => {
  it("macht nur an, was an war – auch hinter einer Gruppe, so hell wie vorher", () => {
    const hass = makeHass();
    hass.states["light.decke"].state = "on";
    hass.states["light.decke"].attributes.entity_id = ["light.spot1", "light.theke"];
    expect(relight(hass, ["light.decke", "light.dose"]).map((a) => a.data)).toEqual([{ entity_id: ["light.theke"], brightness: 128 }, { entity_id: ["light.dose"] }]);
  });
  it("„Licht aus“ bietet Rückgängig an", async () => {
    const el = await mount({ touch: "control", room: "kueche" });
    el.openRoom();
    press(await sheet(el), "light", "Aus");
    await tick(el);
    calls.length = 0;
    el.shadowRoot!.querySelector<HTMLElement>(".toast button")!.click();
    await tick(el);
    expect(calls).toEqual([["light", "turn_on", { entity_id: ["light.theke"], brightness: 128 }], ["light", "turn_on", { entity_id: ["light.dose"] }]]);
    expect([el.toast, !!el.detail]).toEqual([undefined, true]);
  });
  it("„Alles aus“ fragt nach und schaltet genau die gezählten Lampen", async () => {
    const el = await mount({ touch: "control", room: "kueche" });
    el.openRoom("gibt-es-nicht");
    const d = (await detail(el))!;
    expect(d.shadowRoot!.querySelector(".house")!.textContent).toContain("2 Lampen an");
    d.shadowRoot!.querySelector<HTMLElement>(".house button")!.click();
    await tick(el);
    expect(calls).toEqual([]);
    el.shadowRoot!.querySelector<HTMLElement>(".ask button:not(.no)")!.click();
    await tick(el);
    expect(calls).toEqual([["light", "turn_off", { entity_id: ["light.theke", "light.dose"] }]]);
  });
});

describe("Kinder, Gäste, Nacht", () => {
  const buttons = async (mode: string, ev: Partial<EventConfig> = {}) => {
    const el = await mount({ touch: "control", room: "kueche" });
    if (mode) el[mode](true);
    el.openNotice({ ...WIND, ...ev }, new Date());
    await el.updateComplete;
    return el.shadowRoot!.querySelectorAll(".notice [data-do]").length;
  };
  it("Knöpfe am Hinweis: Kinder nie, Gäste nur mit Haken", async () => {
    expect([await buttons(""), await buttons("setGuest"), await buttons("setGuest", { guest_answers: true }), await buttons("setKids", { guest_answers: true })]).toEqual([2, 0, 2, 0]);
  });
  it("Kinder kommen weder an die Türknöpfe noch zum Dashboard", async () => {
    const el = await mount({ touch: "control", room: "kueche" });
    el.setKids(true);
    await el.updateComplete;
    stage(el).click();
    expect([el.controlOpen, !!el.detail]).toEqual([false, false]);
    const box = document.createElement("div");
    render(el.moments.answers({ ...WIND, kind: "alarm" }), box);
    expect(box.querySelectorAll("button").length).toBe(0);
  });
  it("Knöpfe an der Klingel: Gäste behalten sie, außer man nimmt den Haken weg", async () => {
    const el = await mount({ touch: "control", room: "kueche" });
    el.setGuest(true);
    const count = (ev: Partial<EventConfig>) => {
      const box = document.createElement("div");
      render(el.moments.answers({ ...WIND, kind: "alarm", ...ev }), box);
      return box.querySelectorAll("button").length;
    };
    expect([count({}), count({ guest_answers: false })]).toEqual([3, 0]);
  });
  it("nachts nur Licht und Rollläden, der Rest auf Wunsch", async () => {
    const el = await mount({ touch: "control", room: "kueche" });
    el.openRoom();
    const c = await sheet(el);
    c.night = true;
    await c.updateComplete;
    const kinds = () => [...c.shadowRoot!.querySelectorAll<HTMLElement>(".row")].map((r) => r.dataset.kind);
    expect([kinds(), !!c.shadowRoot!.querySelector(".scenes")]).toEqual([["light", "cover"], false]);
    c.shadowRoot!.querySelector<HTMLElement>(".more")!.click();
    await c.updateComplete;
    expect(kinds()).toContain("climate");
  });
});

describe("Hinweise mit passendem Knopf", () => {
  const make = (id: string, hass = makeHass(), events: EventConfig[] = []) => momentFrom(hass, MOMENT_TEMPLATES.find((m) => m.id === id)!, id, events);
  it("Fenster und Heizung aus demselben Raum, nur wenn sie läuft", () => {
    expect(make("heizung")).toMatchObject({ entity: "binary_sensor.fenster", where: "Küche", show_if: [{ condition: "not_state", entity: "climate.heizung" }], answers: [{ perform: "climate.set_hvac_mode", entity: "climate.heizung", data: { hvac_mode: "off" } }] });
  });
  it("Markise des Hauses, nie das Autofenster; ohne Regenmelder zählt das Wetter", () => {
    expect(make("markise")).toMatchObject({ entity: "weather.zuhause", to: "rainy", answers: [{ entity: "cover.markise" }] });
    const hass = makeHass();
    delete hass.states["cover.markise"];
    expect(guessTrigger(hass, "markise")).toEqual({});
  });
  it("Rollläden ohne Tore und Auto, Garage für sich", () => {
    expect(make("rolladen").answers![0].data!.entity_id).toEqual(["cover.fenster", "cover.fenster_langsam", "cover.links"]);
    expect(make("garage").answers![0].entity).toBe("cover.garage");
  });
});

describe("Raum am Display", () => {
  beforeAll(() => localStorage.setItem("ambiframe-intro", "1")); // sonst zeigt die erste Berührung die Gesten
  it("freie Stelle öffnet den eigenen Raum, Tasten schalten den ganzen Raum", async () => {
    const el = await mount({ touch: "control", room: "kueche" });
    stage(el).click();
    const c = await sheet(el);
    expect(el.controlOpen).toBe(false);
    press(c, "light", "Aus");
    press(c, "cover", "Zu");
    press(c, "climate", "Einschalten");
    c.shadowRoot!.querySelector<HTMLElement>(".scenes button")!.click();
    await tick(el);
    expect(calls).toEqual([
      ["light", "turn_off", { entity_id: ["light.theke", "light.dose"] }],
      ["cover", "close_cover", { entity_id: ["cover.fenster", "cover.links"] }],
      ["climate", "set_hvac_mode", { entity_id: ["climate.heizung"], hvac_mode: "heat" }],
      ["scene", "turn_on", { entity_id: ["scene.abend"] }],
    ]);
  });
  it("Musik-Pille und -Karte liegen nicht über dem Raum", async () => {
    const el = await mount({ touch: "control", room: "kueche" });
    const covered = () => el.shadowRoot!.querySelector(".stage")!.classList.contains("sheet");
    expect(covered()).toBe(false);
    el.openRoom();
    await el.updateComplete;
    expect(covered()).toBe(true);
    el.closeDetail();
    await el.updateComplete;
    expect(covered()).toBe(false);
  });
  it("schnelle Tipper beim Dimmen zählen alle", async () => {
    const el = await mount({ touch: "control", room: "kueche" });
    el.openRoom();
    const c = await sheet(el);
    press(c, "light", "Heller");
    await c.updateComplete;
    press(c, "light", "Heller");
    await tick(el);
    expect(calls.map((x) => (x[2] as Record<string, unknown>).brightness_pct)).toEqual([60, 70]);
  });
  it("meldet, wenn ein Gerät nicht reagiert", async () => {
    const el = await mount({ touch: "control", room: "kueche" });
    el.openRoom();
    const c = await sheet(el);
    vi.useFakeTimers();
    press(c, "cover", "Zu");
    await vi.advanceTimersByTimeAsync(8200);
    await c.updateComplete;
    expect(c.shadowRoot!.querySelector("[data-kind=cover] .bad")!.textContent).toBe("Rollladen: reagiert nicht");
  });
  it("Räume wechselt man über die Liste, nie durch Wischen", async () => {
    const el = await mount({ touch: "control", room: "kueche" });
    el.openRoom();
    const d = (await detail(el))!;
    d.dispatchEvent(Object.assign(new Event("pointerdown"), { clientX: 500, clientY: 100 }));
    d.dispatchEvent(Object.assign(new Event("pointerup"), { clientX: 100, clientY: 100 }));
    expect(d.index).toBe(0);
    d.shadowRoot!.querySelector<HTMLElement>(".pick")!.click();
    await d.updateComplete;
    const list = d.shadowRoot!.querySelectorAll<HTMLElement>(".rlist > button");
    expect([...list].map((b) => b.querySelector("b")!.textContent)).toEqual(["Küche", "Flur"]);
    list[1].click();
    await d.updateComplete;
    expect(d.shadowRoot!.querySelector("h2")!.textContent).toBe("Flur");
  });
  it("die Räume stehen nebeneinander: ein Tipp wechselt", async () => {
    const el = await mount({ touch: "control", room: "kueche" });
    el.openRoom();
    const d = (await detail(el))!;
    const tabs = () => [...d.shadowRoot!.querySelectorAll<HTMLElement>(".tabs > *")].map((x) => `${x.localName} ${x.textContent}`);
    expect(tabs()).toEqual(["h2 Küche", "button Flur"]);
    d.shadowRoot!.querySelector<HTMLElement>(".tabs button")!.click();
    await d.updateComplete;
    expect(tabs()).toEqual(["button Küche", "h2 Flur"]);
  });
  it("brennt nur ein Teil, schaltet der Knopf aus; „Alle an“ steht beim Aufklappen", async () => {
    const el = await mount({ touch: "control", room: "kueche" });
    el.config = { ...el.config, rooms: [{ id: "kueche", name: "Küche", entities: ["light.theke", "light.decke"] }] };
    await el.updateComplete;
    el.openRoom();
    const c = await sheet(el);
    expect(c.shadowRoot!.querySelector("[data-kind=light] .pow button")!.getAttribute("aria-label")).toBe("Aus");
    c.shadowRoot!.querySelector<HTMLElement>("[data-kind=light] .head")!.click();
    await c.updateComplete;
    c.shadowRoot!.querySelector<HTMLElement>(".subs .scenes button")!.click();
    await tick(el);
    expect(calls).toEqual([["light", "turn_on", { entity_id: ["light.theke", "light.decke"] }]]);
  });
  it("der Hintergrund der Seite bleibt stehen – außer nachts, bei Kamera oder auf Wunsch", async () => {
    const ground = async (display: Partial<DisplayConfig>, type = "none") => {
      const el = await mount({ touch: "control", room: "kueche", ...display });
      el.layers = el.layers.map((l: { page: object }) => ({ ...l, page: { ...l.page, background: { type } } }));
      el.openRoom();
      const over = (await detail(el))!.classList.contains("over");
      expect(!!el.shadowRoot!.querySelector("af-page[quiet]")).toBe(over);
      el.remove();
      return over;
    };
    expect([await ground({}), await ground({}, "color"), await ground({}, "camera"), await ground({ touch_ground: "plain" }), await ground({ night: { entity: "light.theke" } } as never)]).toEqual([true, true, false, false, false]);
  });
  it("Kacheln: jede Reihe geht auf, Licht und Musik sind breiter", () => {
    const kinds = ["light", "climate", "cover", "media", "fan", "switch", "vacuum", "cover", "cover"] as const;
    for (const portrait of [false, true]) for (let n = 1; n <= kinds.length; n++) {
      const rows = spans(kinds.slice(0, n) as never, portrait);
      expect(rows.flat().length).toBe(n);
      for (const r of rows) expect([r.reduce((a, b) => a + b, 0), Math.min(...r) >= 6]).toEqual([24, true]);
    }
    expect([1, 5, 7, 8, 15].map((n) => perRow(n))).toEqual([1, 5, 7, 4, 5]);
    // lange Namen: höchstens vier nebeneinander, sonst fehlt ihnen der Platz
    expect([4, 5, 7].map((n) => perRow(n, false, true))).toEqual([4, 3, 4]);
    expect(spans(["light", "climate", "cover"])).toEqual([[10, 7, 7]]);
    expect(spans(["light", "climate", "cover"], true)).toEqual([[24], [12, 12]]);
  });
  it("Garage fragt nach, Vorschau schaltet nichts", async () => {
    const el = await mount({ touch: "control" });
    el.config = { ...el.config, rooms: [{ id: "x", name: "X", entities: ["cover.garage"] }] };
    await el.updateComplete;
    el.openRoom();
    press(await sheet(el), "cover", "Auf");
    await tick(el);
    expect(calls).toEqual([]);
    expect(el.shadowRoot!.querySelector(".ask h2")!.textContent).toBe("Garage – wirklich?");
    const pre = await mount({ touch: "control", room: "kueche" }, true);
    stage(pre).click();
    press(await sheet(pre), "light", "Aus");
    await tick(pre);
    expect([calls, pre.toast.text]).toEqual([[], "Nur Vorschau – hier wird nichts geschaltet"]);
  });
  it("Gäste und Kinder steuern nicht, das Schnellmenü zeigt dann keine Räume", async () => {
    const el = await mount({ touch: "control", room: "kueche" });
    const inMenu = async () => {
      el.quickMenu.open();
      await el.updateComplete;
      const has = el.shadowRoot!.querySelector(".qmenu")!.textContent!.includes("Licht & Räume");
      el.quickMenu.close();
      return has;
    };
    expect(await inMenu()).toBe(true);
    el.setGuest(true);
    expect(await inMenu()).toBe(false);
    el.openRoom();
    expect(el.detail).toBeUndefined();
  });
  it("Räume-Kachel öffnet den ganzen Raum, unbekannte Heizung nur sich selbst", async () => {
    const el = await mount({ touch: "control" });
    const tile = document.createElement("af-rooms") as El;
    Object.assign(tile, { hass: el.hass, options: TILES[2].options });
    document.body.appendChild(tile);
    await tile.updateComplete;
    const open = (i: number) => {
      el.closeDetail();
      el.openDetail(new CustomEvent("af-detail", { detail: { widget: TILES[2], el: tile, path: [tile.shadowRoot!.querySelector(`[data-room="${i}"]`)!] } }));
      return el.detail.items.map((x: WidgetConfig) => x.options.title);
    };
    expect(open(0)).toEqual(["Küche", "Flur"]);
    expect(open(1)).toEqual(["Bad"]);
  });
});

describe("Stufen: was darf man hier?", () => {
  const state = async (touch?: DisplayConfig["touch"]) => {
    const el = await mount({ touch });
    const page = el.shadowRoot!.querySelector("af-page") as El;
    await page.updateComplete;
    const opens = [...page.shadowRoot!.querySelectorAll<HTMLElement>(".cell.opens")].map((c) => c.dataset.widget);
    el.openNotice(WIND, new Date());
    await el.updateComplete;
    const buttons = [...el.shadowRoot!.querySelectorAll<HTMLElement>(".notice [data-do]")].map((b) => b.textContent!.trim());
    el.closeNotice();
    await el.updateComplete;
    el.changedAt = 0;
    stage(el).click();
    return { inert: page.hasAttribute("inert"), opens, buttons, dashboard: el.controlOpen };
  };
  const both = ["Markise einfahren", "Garage"];
  it("ohne Angabe wie bisher", async () => expect(await state()).toEqual({ inert: false, opens: [], buttons: both, dashboard: true }));
  it("details öffnet keine reinen Bedienkacheln", async () => expect(await state("details")).toEqual({ inert: false, opens: [], buttons: both, dashboard: true }));
  it("control öffnet Rollläden und Räume", async () => expect(await state("control")).toEqual({ inert: false, opens: ["c", "r"], buttons: both, dashboard: true }));
  it("view sperrt alles, auch was direkt am Display ankommt", async () => {
    expect(await state("view")).toEqual({ inert: true, opens: [], buttons: [], dashboard: false });
    const el = await mount({ touch: "view" });
    await el.onAction(new CustomEvent("af-action", { detail: { action: { action: "toggle", entity: "light.dose" } } }));
    expect(calls).toEqual([]);
  });
});

describe("Knöpfe am Hinweis", () => {
  const notice = async () => {
    const el = await mount({});
    el.openNotice(WIND, new Date());
    await el.updateComplete;
    return el;
  };
  const btn = (el: El, i: number) => el.shadowRoot!.querySelector<HTMLElement>(`[data-do="${i}"]`)!;
  it("führt aus und erledigt den Hinweis – aber nicht im allerersten Moment", async () => {
    const el = await notice();
    btn(el, 0).click();
    await tick(el);
    expect([calls.length, !!el.notice]).toEqual([0, true]);
    el.changedAt = 0;
    btn(el, 0).click();
    await tick(el);
    expect(calls).toEqual([["cover", "close_cover", { entity_id: "cover.markise" }]]);
    // offen war die Markise: der Hinweis bleibt, bis sie wirklich drin ist
    expect(el.notice.wait).toBeTruthy();
    const h = el.hass as Hass;
    el.hass = { ...h, states: { ...h.states, "cover.markise": { ...h.states["cover.markise"], state: "closed", attributes: { ...h.states["cover.markise"].attributes, current_position: 0 } } } };
    await tick(el);
    expect(el.notice.closed).toBe(true);
  });
  it("Garage fragt nach; abgebrochen bleibt der Hinweis stehen", async () => {
    const el = await notice();
    el.changedAt = 0;
    btn(el, 1).click();
    await tick(el);
    el.shadowRoot!.querySelector<HTMLElement>(".ask .no")!.click();
    await tick(el);
    expect([calls.length, !!el.notice]).toEqual([0, true]);
  });
});

describe("Studio: Was darf man hier?", () => {
  it("umbenanntes Gerät: genau ein Kandidat wird als Ersatz vorgeschlagen", () => {
    const hass = makeHass();
    const r = { id: "kueche", name: "Küche", entities: ["light.alt", "light.theke", "light.decke"], skip: ["light.spot1"] };
    expect(replacementFor(hass, r, "light.alt")).toBe("light.dose");
    expect(replacementFor(hass, { ...r, skip: [] }, "light.alt")).toBeUndefined();
  });
  it("„Bedienen“ erkennt den Raum am Namen; neue Geräte sind aus und als neu markiert", async () => {
    const config = { pages: [], displays: [{ id: "d", name: "Küche" }] } as unknown as AmbiframeConfig;
    const el = document.createElement("af-touch-editor") as El;
    const show = async () => {
      Object.assign(el, { config: { ...config }, display: { ...config.displays[0] } });
      await el.updateComplete;
    };
    Object.assign(el, { hass: makeHass(), mutate: (fn: (c: AmbiframeConfig) => void) => fn(config) });
    Object.assign(el, { config, display: config.displays[0] });
    document.body.appendChild(el);
    await el.updateComplete;
    el.shadowRoot!.querySelectorAll<HTMLElement>(".card")[3].click();
    expect([config.displays[0].touch, config.displays[0].room, config.rooms!.map((r) => r.id)]).toEqual(["control", "kueche", ["kueche"]]);
    config.rooms![0].entities = config.rooms![0].entities.filter((x) => x !== "light.dose");
    await show();
    const dev = () => el.shadowRoot!.querySelector<HTMLElement>('.dev[title="light.dose"]')!;
    expect([dev().getAttribute("aria-pressed"), dev().querySelector("em")!.textContent]).toEqual(["false", "neu"]);
    dev().click();
    expect(config.rooms![0].entities).toContain("light.dose");
    await show();
    dev().click();
    expect(config.rooms![0].skip).toContain("light.dose");
    // Sprechen: wird gespeichert, warnt wegen der PIN und verschwindet beim Ausschalten ganz
    const form = (value: object) => [...el.shadowRoot!.querySelectorAll("af-form")].at(-1)!.dispatchEvent(new CustomEvent("value-changed", { detail: { value } }));
    const warned = () => /gilt die PIN nicht/.test(el.shadowRoot!.textContent!);
    expect(warned()).toBe(false);
    form({ voice: { enabled: true, pipeline: "p" } });
    expect(config.displays[0].voice).toEqual({ enabled: true, pipeline: "p" });
    await show();
    expect(warned()).toBe(true);
    form({});
    expect("voice" in config.displays[0]).toBe(false);
    await show();
    // Karte „Nur eigene Schalter“ schreibt nichts in die Konfiguration
    el.shadowRoot!.querySelectorAll<HTMLElement>(".card")[1].click();
    expect("touch" in config.displays[0]).toBe(false);
  });
});

describe("Studio: Steuerung für alle Displays", () => {
  it("Stufe je Display, Räume und ein Dashboard für alle; Fernseher bleiben unberührt", async () => {
    const config = { pages: [], displays: [{ id: "a", name: "Küche", control: { dashboard: "/eins", idle: 30 } }, { id: "b", name: "Flur" }, { id: "tv", name: "TV", stream: { enabled: true } }] } as unknown as AmbiframeConfig;
    const el = document.createElement("af-touch-editor") as El;
    Object.assign(el, { hass: makeHass(), config, mutate: (fn: (c: AmbiframeConfig) => void) => fn(config) });
    document.body.appendChild(el);
    await el.updateComplete;
    const selects = [...el.shadowRoot!.querySelectorAll<HTMLSelectElement>(".level select")];
    expect(selects.length).toBe(2);
    selects[0].value = "control";
    selects[0].dispatchEvent(new Event("change"));
    expect([config.displays[0].touch, config.displays[0].room, config.displays[1].touch]).toEqual(["control", "kueche", undefined]);
    const form = (key: string) => [...el.shadowRoot!.querySelectorAll<HTMLElement & { fields: { key: string }[] }>("af-form")].find((f) => f.fields[0]?.key === key)!;
    form("control.dashboard").dispatchEvent(new CustomEvent("value-changed", { detail: { value: { control: { dashboard: "/neu" } } } }));
    expect(config.displays.map((d) => d.control?.dashboard)).toEqual(["/neu", "/neu", undefined]);
    // Mikrofon je Display: nur wo Bedienen erlaubt ist; aus nimmt den Knopf weg, behält aber den gewählten Assistenten
    el.requestUpdate();
    await el.updateComplete;
    const mic = () => [...el.shadowRoot!.querySelectorAll<HTMLElement>(".voice .dev")];
    expect(mic().map((b) => [b.textContent!.trim(), b.getAttribute("aria-pressed")])).toEqual([["Küche", "false"]]);
    mic()[0].click();
    expect(config.displays[0].voice).toEqual({ enabled: true });
    el.requestUpdate();
    await el.updateComplete;
    mic()[0].click();
    expect("voice" in config.displays[0]).toBe(false);
    config.displays[0].voice = { enabled: true, pipeline: "p" };
    el.requestUpdate();
    await el.updateComplete;
    mic()[0].click();
    expect(config.displays[0].voice).toEqual({ pipeline: "p" });
    // Seiten per Sprache: aus heißt kein Eintrag
    form("voice_pages").dispatchEvent(new CustomEvent("value-changed", { detail: { value: { voice_pages: true } } }));
    expect(config.voice_pages).toBe(true);
    form("voice_pages").dispatchEvent(new CustomEvent("value-changed", { detail: { value: { voice_pages: false } } }));
    expect("voice_pages" in config).toBe(false);
    expect(config.displays[0].control?.idle).toBe(30);
    el.remove();
  });
});

describe("Heizung mit zwei Grenzen und Voreinstellungen, Szenen für das ganze Haus, Fokus", () => {
  const open = async (change: (h: Hass) => void, entities: string[]) => {
    const el = await mount({ touch: "control", room: "kueche" });
    el.config = { ...el.config, rooms: [{ id: "kueche", name: "Küche", entities }] };
    const h = makeHass();
    change(h);
    el.hass = h;
    await el.updateComplete;
    el.openRoom();
    return { el, c: await sheet(el) };
  };
  it("stellt beide Grenzen gemeinsam und lässt sie sich nicht überholen", async () => {
    const { c } = await open((h) => {
      h.states["climate.heizung"].state = "heat_cool";
      Object.assign(h.states["climate.heizung"].attributes, { temperature: null, target_temp_low: 20, target_temp_high: 21, target_temp_step: 0.5, supported_features: 2 });
    }, ["climate.heizung"]);
    press(c, "climate", "Heizen ab: Wärmer");
    await c.updateComplete;
    press(c, "climate", "Heizen ab: Wärmer"); // 21 wäre die obere Grenze
    press(c, "climate", "Kühlen ab: Wärmer");
    await tick(c);
    expect(calls).toEqual([
      ["climate", "set_temperature", { entity_id: ["climate.heizung"], target_temp_low: 20.5, target_temp_high: 21 }],
      ["climate", "set_temperature", { entity_id: ["climate.heizung"], target_temp_low: 20.5, target_temp_high: 21.5 }],
    ]);
  });
  it("Voreinstellungen stehen erst nach dem Aufklappen da, in den Worten von HA", async () => {
    const { c } = await open((h) => {
      Object.assign(h.states["climate.heizung"].attributes, { supported_features: 17, preset_modes: ["none", "eco"], preset_mode: "eco" });
      h.formatEntityAttributeValue = (_s, _a, v) => `HA:${v}`;
    }, ["climate.heizung"]);
    expect(c.shadowRoot!.querySelector(".presets")).toBeNull();
    expect(c.shadowRoot!.querySelector("[data-kind=climate] small")!.textContent).toContain("HA:eco");
    c.shadowRoot!.querySelector<HTMLElement>("[data-kind=climate] button.head")!.click();
    await c.updateComplete;
    const b = [...c.shadowRoot!.querySelectorAll<HTMLElement>(".presets button")];
    expect(b.map((x) => [x.textContent, x.getAttribute("aria-pressed")])).toEqual([["Keine", "false"], ["HA:eco", "true"]]);
    b[0].click();
    await tick(c);
    expect(calls).toEqual([["climate", "set_preset_mode", { entity_id: ["climate.heizung"], preset_mode: "none" }]]);
  });
  it("eine Szene über mehrere Räume fragt erst nach, eine im Raum nicht", async () => {
    const { el, c } = await open((h) => {
      (h.entities as any)["light.woanders"] = { entity_id: "light.woanders", area_id: "flur" };
      h.states["scene.abend"].attributes.entity_id = ["light.theke", "light.woanders"];
      h.states["scene.kerzen"] = { entity_id: "scene.kerzen", state: "unknown", attributes: { friendly_name: "Kerzen", entity_id: ["light.theke"] } } as any;
    }, ["scene.kerzen", "scene.abend"]);
    const [here, house] = [...c.shadowRoot!.querySelectorAll<HTMLElement>(".scenes button")];
    here.click();
    house.click();
    await tick(el);
    expect(calls).toEqual([["scene", "turn_on", { entity_id: ["scene.kerzen"] }]]);
    expect(el.ask.text).toContain("Abend");
    el.ask.answer(true);
    await tick(el);
    expect(calls).toHaveLength(2);
  });
  it("der Fokus geht mit in den Raum, Escape schließt", async () => {
    const { el } = await open(() => undefined, ["light.theke"]);
    const d = (await detail(el))!;
    expect(el.shadowRoot!.activeElement).toBe(d);
    expect([d.getAttribute("role"), d.getAttribute("aria-label")]).toEqual(["dialog", "Küche"]);
    d.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await tick(el);
    expect(el.detail).toBeUndefined();
  });
});

describe("Saugroboter in einzelne Räume schicken", () => {
  const withRooms = (mapping?: Record<string, string[]>, features = 24596): Hass => {
    const h = makeHass();
    h.states["vacuum.unten"].attributes.supported_features = features;
    h.states["script.sauger_nur_flur"] = { entity_id: "script.sauger_nur_flur", state: "off", attributes: { friendly_name: "Sauger nur Flur" } } as never;
    h.callWS = (async (m: { type: string }) => (m.type === "config/entity_registry/get" ? { options: mapping ? { vacuum: { area_mapping: mapping } } : {} } : [])) as never;
    return h;
  };
  const MAP = { kueche: ["2"], leer: ["3", "4"], weg: ["9"], ohne: [] as string[] };
  it("kennt nur Räume, die in HA zugeordnet sind", async () => {
    expect(await vacuumAreas(withRooms(MAP), "vacuum.unten")).toEqual([{ id: "kueche", name: "Küche" }, { id: "leer", name: "Leer" }]);
    expect(await vacuumAreas(withRooms(), "vacuum.unten")).toEqual([]);
    expect(await vacuumAreas(withRooms(MAP, 8212), "vacuum.unten")).toBeUndefined();
  });
  const open = async (h: Hass) => {
    const el = await mount({ touch: "control", room: "kueche" });
    el.config = { ...el.config, rooms: [{ id: "kueche", name: "Küche", entities: ["vacuum.unten", "script.sauger_nur_flur"] }] };
    el.hass = h;
    await el.updateComplete;
    el.openRoom();
    const c = await sheet(el);
    await tick(c);
    return { el, c };
  };
  it("mehrere antippen, dann einmal starten – in der Reihenfolge des Antippens", async () => {
    const { c } = await open(withRooms(MAP));
    press(c, "vacuum", "Räume");
    await c.updateComplete;
    const go = () => c.shadowRoot!.querySelector<HTMLButtonElement>(".go button")!;
    expect(go().disabled).toBe(true);
    const [kueche, leer] = [...c.shadowRoot!.querySelectorAll<HTMLElement>(".presets button")];
    leer.click();
    kueche.click();
    await c.updateComplete;
    expect(go().textContent).toContain("2 Räume saugen");
    go().click();
    await tick(c);
    expect(calls).toEqual([["vacuum", "clean_area", { entity_id: ["vacuum.unten"], cleaning_area_id: ["leer", "kueche"] }]]);
    expect(c.shadowRoot!.querySelector(".go")).toBeNull();
  });
  it("ohne Zuordnung bleibt es bei den bisherigen Tasten; Skripte mit seinem Namen stehen auf seiner Kachel", async () => {
    const { c } = await open(withRooms());
    expect([...c.shadowRoot!.querySelectorAll(".keys button")].map((b) => b.getAttribute("aria-label"))).toEqual(["Saugen"]);
    expect(c.shadowRoot!.querySelector("[data-kind=vacuum] .own")!.textContent).toContain("Nur Flur");
  });
  it("das Studio sagt, wo die Zuordnung fehlt", async () => {
    const ed = document.createElement("af-touch-editor") as El;
    const d = { id: "test", name: "Test", touch: "control", room: "kueche", playlist: [] };
    Object.assign(ed, { hass: withRooms(), config: { displays: [d], pages: [], events: [], design: {}, rooms: [{ id: "kueche", name: "Küche", entities: ["vacuum.unten"] }] }, display: d, mutate: () => undefined });
    document.body.appendChild(ed);
    await tick(ed);
    await tick(ed);
    expect(ed.shadowRoot!.textContent).toContain("Sauger kann einzelne Räume saugen");
    ed.remove();
  });
});

/** Eigener Speicher je Test – auf Wunsch einer, der das Schreiben verweigert */
const memory = (setItem?: () => void) => {
  beforeEach(() => {
    const data = new Map<string, string>();
    vi.stubGlobal("localStorage", { getItem: (k: string) => data.get(k) ?? null, setItem: setItem ?? ((k: string, v: string) => void data.set(k, v)) });
  });
  afterEach(() => void vi.unstubAllGlobals());
};

describe("Einführung in die Gesten", () => {
  const intro = async (el: El) => (await el.updateComplete, el.shadowRoot!.querySelector<HTMLElement>(".qintro:not(.leaving)"));
  const gestures = async (el: El) => [...((await intro(el))?.querySelectorAll(".qgest > div") ?? [])].map((x) => `${x.querySelector("b")!.textContent}: ${x.querySelector("small")!.textContent}`);
  describe("mit Speicher", () => {
    memory();
    it("erscheint bei der ersten Berührung einer freien Stelle, danach nie wieder von selbst", async () => {
      const el = await mount({ touch: "control", room: "kueche" });
      expect(await intro(el)).toBeNull();
      stage(el).click();
      expect(await gestures(el)).toEqual([
        "Kachel antippen: Kameras, Musik, Nachrichten und Rollläden öffnen sich groß",
        "Freie Stelle antippen: Öffnet Küche: Licht, Rollläden und mehr",
        "Lange drücken: Seite wählen, anhalten und mehr",
        "Zur Seite wischen: Schiebt Hinweise, Kamera und Musik weg",
      ]);
      expect(el.detail).toBeUndefined();
      (await intro(el))!.querySelector<HTMLElement>(".qok")!.click();
      expect(await intro(el)).toBeNull();
      stage(el).click();
      expect((await detail(el))?.shadowRoot!.querySelector("af-controls")).toBeTruthy();
    });
    it("verspricht nur, was das Display darf, und ist im Schnellmenü wieder zu finden", async () => {
      const el = await mount({});
      stage(el).click();
      expect((await gestures(el)).map((x) => x.split(":")[0])).toEqual(["Freie Stelle antippen", "Lange drücken", "Zur Seite wischen"]);
      el.quickMenu.close();
      el.quickMenu.open();
      await el.quickMenu.run("intro");
      expect((await gestures(el)).length).toBe(3);
    });
    it("nicht für Gäste, Fernseher, Vorschau, „Nur ansehen“ oder abgeschaltet – und dann auch nicht als gesehen gemerkt", async () => {
      for (const [d, preview] of [[{ touch: "view" }], [{ profile: "tv" }], [{ intro: false }], [{ control: { enabled: false } }], [{}, true]] as [Partial<DisplayConfig>, boolean?][]) {
        const el = await mount(d, preview);
        stage(el).click();
        expect([d, !!(await intro(el))]).toEqual([d, false]);
        el.remove();
      }
      const el = await mount({});
      el.setGuest(true);
      stage(el).click();
      expect(await intro(el)).toBeNull();
      el.setGuest(false);
      el.closeControl();
      stage(el).click();
      expect(await intro(el)).not.toBeNull();
    });
  });
  describe("Gerät merkt sich nichts", () => {
    memory(() => { throw new Error("voll"); });
    it("lieber nie als bei jedem Tippen", async () => {
      const el = await mount({ touch: "control", room: "kueche" });
      stage(el).click();
      expect(await intro(el)).toBeNull();
      expect(await detail(el)).toBeTruthy();
    });
  });
});

describe("Oft Benutztes zuerst", () => {
  memory();
  const DAY = 864e5;
  it("zählt je Display, einmal je Minute, und vergisst mit der Zeit", () => {
    const at = 1e12;
    for (let i = 0; i < 8; i++) countUse("a", ["light.theke"], at + i * 1000);
    expect(useRanks("a", at)(["light.theke"])).toBe(0); // achtmal heller gedrückt ist einmal benutzt
    for (let i = 1; i < 8; i++) countUse("a", ["light.theke"], at + i * 3600e3);
    expect(useRanks("a", at + DAY)(["light.theke", "light.dose"])).toBe(2);
    expect(useRanks("b", at + DAY)(["light.theke"])).toBe(0);
    expect(useRanks("a", at + 60 * DAY)(["light.theke"])).toBe(0);
  });
  const kinds = async (order?: "used") => {
    const el = await mount({ touch: "control", room: "kueche", ...(order ? { touch_order: order } : {}) });
    el.openRoom();
    const c = await sheet(el);
    return { c, order: () => [...c.shadowRoot!.querySelectorAll<HTMLElement>(".tile")].map((x) => x.dataset.kind) };
  };
  const use = (n: number, id: string) => {
    for (let i = n; i > 0; i--) countUse("test", [id], Date.now() - i * 3600e3);
  };
  it("stellt es nach vorn, aber nur auf Wunsch", async () => {
    use(9, "cover.fenster");
    expect((await kinds()).order()).toEqual(["light", "climate", "cover"]);
    document.body.innerHTML = "";
    expect((await kinds("used")).order()).toEqual(["cover", "light", "climate"]);
  });
  it("unter dem Finger rückt nichts, solange der Raum offen ist", async () => {
    const { c, order } = await kinds("used");
    use(9, "climate.heizung");
    press(c, "climate", "Einschalten");
    c.requestUpdate();
    await tick(c);
    expect(order()).toEqual(["light", "climate", "cover"]);
  });
});
