// @vitest-environment happy-dom
// Kacheln, die ihre Größe verstehen: Stufe aus der Größe, Option gewinnt, heutige Größen bleiben „normal“, Bento-Vorlage
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { load } from "js-yaml";
import { describe, expect, it, vi } from "vitest";
import { cellRect, gridFor, layoutOf, type Orientation } from "../src/display/grid";
import { PAGE_TEMPLATES, WIDGET_FIELDS } from "../src/editor/schemas";
import { DENSITY_LIMITS, densityOf } from "../src/widgets/base";
import { loadTiles, WIDGETS } from "../src/widgets/registry";
import type { Hass, HassEntity, WidgetConfig } from "../src/types";

await loadTiles(); // Kacheln, die sonst erst mit ihrer Seite kommen

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type El = HTMLElement & Record<string, any>;

const ent = (entity_id: string, state: string, attributes: Record<string, unknown> = {}): HassEntity =>
  ({ entity_id, state, attributes, last_changed: new Date().toISOString(), last_updated: new Date().toISOString() }) as HassEntity;
const hassOf = (list: HassEntity[]): Hass =>
  ({ states: Object.fromEntries(list.map((s) => [s.entity_id, s])), callWS: vi.fn(async () => ({})), language: "de", locale: { language: "de" } }) as unknown as Hass;
const mount = async (tag: string, hass: Hass, options: Record<string, unknown>): Promise<El> => {
  const el = document.createElement(tag) as El;
  el.hass = hass;
  el.options = options;
  document.body.append(el);
  await el.updateComplete;
  return el;
};
const text = (el: El) => (el.shadowRoot?.textContent ?? "").replace(/\s+/g, " ").trim();

describe("Stufe aus der Größe", () => {
  const L = { compact: [200, 150] as [number, number], full: [700, 400] as [number, number] };
  it("klein → kompakt, mittel → normal, groß in beiden Richtungen → ausführlich", () => {
    expect(densityOf(180, 300, L)).toBe("compact");
    expect(densityOf(400, 120, L)).toBe("compact");
    expect(densityOf(400, 300, L)).toBe("normal");
    expect(densityOf(800, 300, L)).toBe("normal");
    expect(densityOf(800, 450, L)).toBe("full");
  });
  it("unbekannte Größe bleibt normal, ohne Grenze keine Stufe", () => {
    expect(densityOf(0, 0, L)).toBe("normal");
    expect(densityOf(10, 10, {})).toBe("normal");
    expect(densityOf(2000, 2000, { compact: [100, 100] })).toBe("normal");
  });
  it("eine gesetzte Option gewinnt über die Größe", () => {
    expect(densityOf(180, 100, L, "full")).toBe("full");
    expect(densityOf(900, 900, L, "compact")).toBe("compact");
    expect(densityOf(900, 900, L, "normal")).toBe("normal");
    expect(densityOf(180, 100, L, "unsinn")).toBe("compact");
  });
});

/** Feste Darstellung gewählt – dann gilt die Stufe nicht */
const fixed = (w: WidgetConfig) => (w.type === "weather" && w.options?.variant != null) || (w.type === "value" && w.options?.style != null);

describe("Bestand: heutige Kachelgrößen bleiben „normal“", () => {
  const root = join(__dirname, "..", "..");
  const pages: { name: string; widgets: WidgetConfig[] }[] = [];
  // Im öffentlichen Repository fehlen die eigene Konfiguration und die Entwicklungsseite
  for (const f of readdirSync(join(root, "examples")).filter((x) => x.endsWith(".yaml")).map((x) => `examples/${x}`)) {
    const cfg = load(readFileSync(join(root, f), "utf8")) as { pages?: { id: string; widgets?: WidgetConfig[] }[] };
    for (const p of cfg.pages ?? []) pages.push({ name: `${f}:${p.id}`, widgets: p.widgets ?? [] });
  }
  const hass = hassOf([ent("weather.home", "sunny"), ent("calendar.familie", "off"), ent("person.anna", "home"), ent("sensor.t", "21", { device_class: "temperature" })]);
  for (const tp of PAGE_TEMPLATES) if (!["bento", "wetter"].includes(tp.id)) pages.push({ name: `Vorlage ${tp.id}`, widgets: tp.build(hass).widgets });
  // Testseiten der Entwicklungsumgebung (nur quer – dort stehen sie allein auf der Seite)
  const mock = ["frontend/demo/mock.js", "frontend/dev/mock.js"].filter((x) => existsSync(join(root, x))).map((x) => readFileSync(join(root, x), "utf8")).join("\n");
  for (const m of mock.matchAll(/\{ id: "(\w+)", type: "(\w+)", x: ([\d.]+), y: ([\d.]+), w: ([\d.]+), h: ([\d.]+), options: \{([^}]*)\}/g))
    pages.push({ name: `mock ${m[1]}`, widgets: [{ id: m[1], type: m[2], x: +m[3], y: +m[4], w: +m[5], h: +m[6], options: /variant:|style:/.test(m[7]) ? { variant: "x", style: "x" } : {} }] });

  const screens: [Orientation, number | undefined][] = [
    ["landscape", undefined],
    ["landscape", 4 / 3],
    ["landscape", 16 / 10],
    ["landscape", 16 / 9],
    ["portrait", undefined],
    ["portrait", 3 / 4],
    ["portrait", 9 / 16],
  ];
  it("in allen Vorlagen, Beispielen und Testseiten, quer und hoch, frei und als Karte", () => {
    const off: string[] = [];
    let checked = 0;
    for (const p of pages)
      for (const [orientation, aspect] of screens) {
        if (orientation === "portrait" && p.name.startsWith("mock")) continue;
        const grid = gridFor(orientation, aspect);
        const pos = layoutOf(p.widgets, orientation);
        for (const w of p.widgets) {
          const limits = DENSITY_LIMITS[w.type];
          if (!limits || fixed(w) || !pos[w.id]) continue;
          const r = cellRect(grid, pos[w.id]);
          for (const pad of [0, 40]) {
            checked++;
            const d = densityOf(r.width - 2 * pad, r.height - 2 * pad, limits);
            // Termine über die ganze Seite sollen ausführlich sein: großes Kalenderblatt, Schrift nach Inhalt
            if (d !== "normal" && !(w.type === "agenda" && d === "full")) off.push(`${p.name} ${w.id} (${w.type}) ${orientation} ${aspect ?? ""} pad ${pad}: ${Math.round(r.width)}×${Math.round(r.height)} → ${d}`);
          }
        }
      }
    expect(checked).toBeGreaterThan(20);
    expect(off).toEqual([]);
  });
});

describe("Kompakt zeigt das Wesentliche", () => {
  it("Wetter: nur Symbol und Temperatur; feste Darstellung gewinnt", async () => {
    const hass = hassOf([ent("weather.home", "rainy", { temperature: 12.4, humidity: 80, wind_speed: 10 })]);
    const el = await mount("af-weather", hass, { entity: "weather.home", density: "compact" });
    expect(text(el)).toBe("12°");
    expect(el.getAttribute("density")).toBe("compact");
    const normal = await mount("af-weather", hass, { entity: "weather.home" });
    expect(text(normal)).toContain("Luftfeuchte");
    const card = await mount("af-weather", hass, { entity: "weather.home", variant: "line", density: "compact" });
    expect(text(card)).toContain("Regen");
    expect(card.hasAttribute("density")).toBe(false);
  });
  it("Wert: Zahl und Einheit ohne Namen – nicht bei gewählter Darstellung", async () => {
    const hass = hassOf([ent("sensor.co2", "612", { unit_of_measurement: "ppm", friendly_name: "CO₂ Wohnzimmer" })]);
    const el = await mount("af-value", hass, { entity: "sensor.co2", decimals: 0, density: "compact" });
    expect(text(el)).toBe("612 ppm");
    const card = await mount("af-value", hass, { entity: "sensor.co2", decimals: 0, style: "card", density: "compact" });
    expect(text(card)).toContain("CO₂ Wohnzimmer");
  });
  it("Raumklima: Räume als kompakte Liste", async () => {
    const hass = hassOf([ent("sensor.t1", "21.5"), ent("sensor.h1", "48"), ent("sensor.t2", "15")]);
    const el = await mount("af-rooms", hass, { density: "compact", rooms: [{ name: "Bad", temperature: "sensor.t1", humidity: "sensor.h1" }, { name: "Keller", temperature: "sensor.t2" }] });
    const rows = [...el.shadowRoot!.querySelectorAll(".cr")];
    expect(rows.map((r) => [...r.children].map((c) => c.textContent).join(" "))).toEqual(["Bad 48 % 21,5°", "Keller 15,0°"]);
    expect(rows[1].classList.contains("cold")).toBe(true);
    expect(el.shadowRoot!.querySelector(".grid")).toBeNull();
  });
  it("Personen: ohne Ort", async () => {
    const hass = hassOf([ent("person.anna", "home", { friendly_name: "Anna" })]);
    const el = await mount("af-persons", hass, { density: "compact", persons: [{ entity: "person.anna" }] });
    expect(el.shadowRoot!.querySelector(".b")).toBeNull();
    expect(text(el)).toContain("Anna");
  });
  it("Studio: Feld „Darstellung nach Größe“ bei den Kacheln mit Stufen", () => {
    for (const type of Object.keys(DENSITY_LIMITS)) expect(WIDGET_FIELDS[type].some((f) => f.key === "density"), type).toBe(true);
    const weather = WIDGET_FIELDS.weather.find((f) => f.key === "density")!;
    expect(weather.when!({})).toBe(true);
    expect(weather.when!({ variant: "card" })).toBe(false);
    const values = (type: string) => (WIDGET_FIELDS[type].find((f) => f.key === "density") as { options: [unknown, string][] }).options.map((o) => o[0]);
    expect(values("weather")).toEqual([undefined, "compact", "normal", "full"]);
    expect(values("price")).toEqual([undefined, "compact", "normal"]);
  });
});

describe("Vorlage Bento", () => {
  const tp = PAGE_TEMPLATES.find((p) => p.id === "bento")!;
  const full = hassOf([
    ent("weather.home", "sunny"),
    ent("calendar.familie", "off"),
    ent("calendar.abfall", "off"),
    ent("person.anna", "home"),
    ent("person.ben", "not_home"),
    ent("sensor.wohnzimmer_temperatur", "21", { device_class: "temperature", friendly_name: "Wohnzimmer Temperatur" }),
    ent("sensor.bad_temperatur", "23", { device_class: "temperature", friendly_name: "Bad Temperatur" }),
    ent("sensor.pv_leistung", "1200", { device_class: "power", friendly_name: "PV Leistung" }),
    ent("sensor.electricity_price_home", "0.31", { unit_of_measurement: "EUR/kWh", attribution: "Data provided by Tibber" }),
  ]);
  const check = (widgets: WidgetConfig[]) => {
    const cells = new Set<string>();
    for (const w of widgets) {
      expect(WIDGETS[w.type], w.type).toBeDefined();
      expect(w.x >= 0 && w.y >= 0 && w.x + w.w <= 12 && w.y + w.h <= 8 && w.w > 0 && w.h > 0, `${w.id} im Raster`).toBe(true);
      for (let x = w.x; x < w.x + w.w; x += 0.5)
        for (let y = w.y; y < w.y + w.h; y += 0.5) {
          const key = `${x},${y}`;
          expect(cells.has(key), `${w.id} überlappt bei ${key}`).toBe(false);
          cells.add(key);
        }
      expect(new Set(widgets.map((x) => x.id)).size).toBe(widgets.length);
    }
    return cells.size;
  };
  it("mit allen Entitäten: alle Kacheln, ohne Überlappung, füllt das Raster", () => {
    const page = tp.build(full);
    expect(page.widgets.map((w) => w.type).sort()).toEqual(["agenda", "calendar", "clock", "persons", "power", "price", "rooms", "weather"]);
    expect(check(page.widgets)).toBe(12 * 8 * 4);
    expect(page.widgets.find((w) => w.type === "agenda")!.options.calendars).toEqual(["calendar.familie"]);
    expect(page.widgets.find((w) => w.type === "rooms")!.options.rooms[0].name).toBe("Wohnzimmer");
  });
  it("nutzt die automatischen Stufen: kleine Kacheln kompakt, Wetter ausführlich", () => {
    const g = gridFor("landscape");
    const stage = (type: string) => {
      const w = tp.build(full).widgets.find((x) => x.type === type)!;
      const r = cellRect(g, w);
      return densityOf(r.width, r.height, DENSITY_LIMITS[type], w.options.density);
    };
    expect(stage("weather")).toBe("full");
    expect(stage("price")).toBe("compact");
    expect(stage("power")).toBe("compact");
    expect(stage("persons")).toBe("compact");
    expect(stage("rooms")).toBe("compact");
    expect(stage("agenda")).toBe("normal");
  });
  it("ohne passende Entität keine leere Kachel", () => {
    expect(tp.build(undefined).widgets.map((w) => w.type)).toEqual(["clock"]);
    expect(tp.build(undefined).widgets[0]).toMatchObject({ x: 0, y: 0, w: 12, h: 8 });
    const some = tp.build(hassOf([ent("weather.home", "sunny"), ent("person.anna", "home")]));
    expect(some.widgets.map((w) => w.type)).toEqual(["clock", "weather", "persons"]);
    check(some.widgets);
    for (const w of some.widgets) expect(Object.values(w.options).every((v) => v !== undefined && !(Array.isArray(v) && !v.length)), w.id).toBe(true);
  });
});
