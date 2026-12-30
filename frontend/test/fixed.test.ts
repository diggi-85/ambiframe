// @vitest-environment happy-dom
/** Feste Kacheln: wo sie stehen, wann eine Seite zusammenrückt, und was der Editor daraus macht */
import { describe, expect, it } from "vitest";
import { fixedFor, fixedPos, meets, standing, within } from "../src/display/fixed";
import { BASE, cellRect } from "../src/display/grid";
import { addFixed, dropOwn, fixedReach, release, standFixed } from "../src/editor/fixed-tiles";
import type { AmbiframeConfig, FixedTile, PageConfig, WidgetConfig } from "../src/types";

const tile = (id: string, type: string, x: number, y: number, w: number, h: number, options = {}): WidgetConfig => ({ id, type, x, y, w, h, options });
const page = (id: string, widgets: WidgetConfig[], more: Partial<PageConfig> = {}): PageConfig => ({ id, name: id, duration: 30, background: { type: "none" }, palette: "normal", widgets, ...more });
const clock: FixedTile = tile("fest_clock", "clock", 9, 0, 3, 1);
const g = BASE.landscape;
const on = (p: PageConfig, tiles = [clock], o: "landscape" | "portrait" = "landscape", framed = false) => standing(tiles, p, BASE[o], o, { framed });

describe("Feste Kacheln", () => {
  it("stehen frei, wo Platz ist – die Seite bleibt, wie sie ist", () => {
    expect(on(page("a", [tile("w", "weather", 0, 0, 6, 8)]))).toEqual({ away: {}, room: undefined });
  });

  it("lassen die Seite zusammenrücken, wo schon etwas steht, und liegen dann auf nichts mehr", () => {
    const full = page("a", [tile("w", "weather", 0, 0, 12, 4), tile("n", "news", 0, 4, 12, 4)]);
    const { away, room } = on(full);
    expect(away).toEqual({});
    expect(room?.top).toBeGreaterThan(0);
    const { g: inner, dx, dy } = within(g, room!);
    const r = cellRect(g, fixedPos(clock, "landscape"));
    for (const w of full.widgets) {
      const c = cellRect(inner, w);
      expect(meets(r, { ...c, left: c.left + dx, top: c.top + dy })).toBe(false);
      expect(c.top + dy + c.height).toBeLessThanOrEqual(g.h - g.padY + 1);
    }
  });

  it("mehrere zugleich: Rand für Rand, nie mehr als ein Drittel – sonst bleibt eine weg", () => {
    const full = page("a", [tile("w", "weather", 0, 0, 12, 8)]);
    const date: FixedTile = tile("fest_date", "date", 0, 7, 12, 1);
    const both = on(full, [clock, date]);
    expect(both.away).toEqual({});
    expect(both.room!.top).toBeGreaterThan(0);
    expect(both.room!.bottom).toBeGreaterThan(0);
    const huge: FixedTile = tile("fest_map", "map", 3, 2, 6, 4);
    expect(on(full, [huge])).toEqual({ away: { fest_map: "full" }, room: undefined });
  });

  it("weichen der eigenen Kachel der Seite, der Nacht, dem Schalter und gerahmten Fotos", () => {
    expect(on(page("a", [tile("u", "clock", 0, 0, 6, 3, { size: "large" })])).away).toEqual({ fest_clock: "own" });
    expect(on(page("a", [], { palette: "night" })).away).toEqual({ fest_clock: "off" });
    expect(on(page("a", [], { no_fixed: true })).away).toEqual({ fest_clock: "off" });
    expect(on(page("a", []), [clock], "landscape", true).away).toEqual({ fest_clock: "frame" });
    // ein anderer Sensor ist nicht dasselbe
    const value: FixedTile = tile("fest_value", "value", 9, 0, 3, 1, { entity: "sensor.aussen" });
    expect(on(page("a", [tile("v", "value", 0, 0, 3, 2, { entity: "sensor.innen" })]), [value]).away).toEqual({});
  });

  it("bleiben hochkant in derselben Ecke", () => {
    expect(fixedPos(clock, "portrait")).toEqual({ x: 5, y: 0, w: 3, h: 1 });
    expect(fixedPos(tile("x", "date", 0, 7, 12, 1), "portrait")).toEqual({ x: 0, y: 11, w: 8, h: 1 });
  });

  it("nur auf den gewählten Displays, private nicht für Gäste", () => {
    const c = { fixed: [{ ...clock, displays: ["kueche"] }, { ...tile("p", "agenda", 0, 0, 3, 3), private: true }] } as unknown as AmbiframeConfig;
    expect(fixedFor(c, "kueche").map((w) => w.id)).toEqual(["fest_clock", "p"]);
    expect(fixedFor(c, "buero").map((w) => w.id)).toEqual(["p"]);
    expect(fixedFor(c, "kueche", true).map((w) => w.id)).toEqual(["fest_clock"]);
  });

  it("Editor: fest machen, zählen, doppelte entfernen, zurückholen", () => {
    const d = { pages: [page("a", [tile("clock", "clock", 9, 0, 3, 1), tile("w", "weather", 0, 0, 6, 4)]), page("b", [tile("uhr", "clock", 0, 0, 3, 1)]), page("c", [tile("n", "news", 0, 0, 12, 8)])], displays: [], events: [] } as unknown as AmbiframeConfig;
    const id = standFixed(d, "a", "clock");
    expect(id).toBe("fest_clock");
    expect(d.pages[0].widgets.map((w) => w.id)).toEqual(["w"]);
    const reach = fixedReach(d, d.fixed![0]);
    expect(reach).toMatchObject({ shown: 2, close: 1, own: ["b"] });
    dropOwn(d, d.fixed![0], reach.own);
    expect(d.pages[1].widgets).toEqual([]);
    expect(fixedReach(d, d.fixed![0]).shown).toBe(3);
    expect(release(d, "c", id)).toBe("clock");
    expect("fixed" in d).toBe(false);
    expect(d.pages[2].widgets.map((w) => w.id)).toEqual(["n", "clock"]);
    expect(addFixed(d, "date")).toBe("fest_date");
  });

  it("Seiteneditor: nichts lässt sich auf die Sperrfläche schieben, neue Kacheln meiden sie", async () => {
    await import("../src/editor/page-editor");
    const config = { version: 1, design: { theme: "signature" }, displays: [{ id: "k", name: "K", playlist: [{ page: "a" }], events: "all" }], events: [], pages: [page("a", [tile("w", "weather", 0, 0, 6, 4)])], fixed: [clock] } as unknown as AmbiframeConfig;
    const el = document.createElement("af-page-editor") as any;
    Object.assign(el, { config, pageId: "a", displayId: "k", hass: { states: {}, language: "de" } });
    el.addEventListener("change", (e: CustomEvent) => {
      e.detail.fn(config);
      el.config = { ...config };
    });
    const w = () => config.pages[0].widgets[0];
    el.onMove(new CustomEvent("move", { detail: { moves: [{ id: "w", x: 6, y: 0, w: 6, h: 4 }], done: false } }));
    expect(w().x).toBe(0); // dort steht die Uhr
    el.onMove(new CustomEvent("move", { detail: { moves: [{ id: "w", x: 6, y: 1, w: 6, h: 4 }], done: false } }));
    expect(w()).toMatchObject({ x: 6, y: 1 });
    for (let i = 0; i < 4; i++) el.addWidget("date");
    const zone = cellRect(g, fixedPos(clock, "landscape"));
    expect(config.pages[0].widgets.some((x) => meets(zone, cellRect(g, x)))).toBe(false);
    // die feste selbst lässt sich verschieben und löschen
    el.onMove(new CustomEvent("move", { detail: { moves: [{ id: "fest_clock", x: 0, y: 7, w: 3, h: 1 }], done: false } }));
    expect(config.fixed![0]).toMatchObject({ x: 0, y: 7 });
    el.widgetId = "fest_clock";
    el.removeWidget();
    expect("fixed" in config).toBe(false);
  });
});
