// @vitest-environment happy-dom
/** Mehrere Seiten auf einmal: ungleiche Werte bleiben, bis man sie anfasst – und nur passende Seiten ändern sich */
import { describe, expect, it, vi } from "vitest";
import { PAGE_FIELDS } from "../src/editor/schemas";
import { allDisplayFields } from "../src/panel/all-displays";
import { AfBulkPages, applyBulk, bulkForm, changedValues, MIXED, setEach, showOn } from "../src/panel/bulk-pages";
import type { AmbiframeConfig, PageConfig } from "../src/types";

const page = (id: string, more: Partial<PageConfig> = {}): PageConfig => ({ id, name: id, duration: 30, background: { type: "none" }, palette: "normal", widgets: [], ...more });
const config = (): AmbiframeConfig =>
  ({
    pages: [page("a"), page("b", { duration: 60, kids: true }), page("c", { background: { type: "photo", layout: "mat" } }), page("d", { background: { type: "camera", entity: "camera.hof" } })],
    displays: [
      { id: "k", name: "Küche", playlist: [{ page: "a" }, { page: "b", duration: 12 }, { page: "d", follows: "b" }] },
      { id: "l", name: "Flur", playlist: [{ page: "c" }] },
    ],
    events: [],
    design: {},
  }) as unknown as AmbiframeConfig;
const pick = (...keys: string[]) => PAGE_FIELDS.filter((f) => keys.includes(f.key));

describe("Mehrere Seiten auf einmal ändern", () => {
  it("zeigt gleiche Werte, ungleiche als „verschieden“ und lässt weg, was auf keine passt", () => {
    const c = config();
    const { fields, value } = bulkForm(c.pages.slice(0, 2), pick("duration", "kids", "tickers", "palette", "background.layout"));
    expect(fields.map((f) => f.key)).toEqual(["duration", "palette", "kids"].sort((x, y) => PAGE_FIELDS.findIndex((f) => f.key === x) - PAGE_FIELDS.findIndex((f) => f.key === y)).flatMap((k) => (k === "duration" ? ["duration", "tickers"] : [k])));
    expect(value).toEqual({ kids: MIXED, palette: "normal" });
    expect(fields.find((f) => f.key === "duration")).toMatchObject({ placeholder: "verschieden" });
    expect(bulkForm(c.pages, pick("background.layout")).fields[0].help).toContain("1 der 4");
  });

  it("Kamera steht nur zur Wahl, wo alle schon eine haben", () => {
    const ids = (pages: PageConfig[]) => (bulkForm(pages, pick("background.type")).fields[0] as any).options.map((o: [string]) => o[0]);
    const c = config();
    expect(ids(c.pages)).not.toContain("camera");
    expect(ids([c.pages[3]])).toContain("camera");
  });

  it("schreibt nur auf gewählte, passende Seiten – „verschieden“ und eine leere Dauer nie", () => {
    const c = config();
    const all = c.pages.map((p) => p.id);
    applyBulk(c, all, "kids", MIXED);
    applyBulk(c, all, "duration", undefined);
    expect(c).toEqual(config());
    applyBulk(c, all, "background.layout", "collage");
    expect(c.pages.map((p) => p.background.layout)).toEqual([undefined, undefined, "collage", undefined]);
    applyBulk(c, ["a", "b"], "duration", 45);
    applyBulk(c, all, "kids", false);
    expect(c.pages.map((p) => p.duration)).toEqual([45, 45, 30, 30]);
    expect(c.pages.some((p) => "kids" in p)).toBe(false);
  });

  it("Alle Displays: ungleiche Werte heißen „verschieden“, geändert wird nur, wo die Einstellung passt", () => {
    const c = { pages: [], displays: [{ id: "k", touch: "control", touch_idle: 60, nav: false }, { id: "l", touch: "details" }, { id: "tv", profile: "tv" }] } as unknown as AmbiframeConfig;
    const own = allDisplayFields(c).touch;
    const { fields, value } = bulkForm(c.displays, own, "Gilt für {n} der {of} Displays.");
    const idle = fields.find((f) => f.key === "touch_idle")!;
    expect(idle).toMatchObject({ placeholder: "verschieden", help: expect.stringContaining("2 der 3 Displays") });
    expect(value.nav).toBe(MIXED);
    expect(fields.some((f) => f.key === "voice.speak")).toBe(false); // nirgends eingeschaltet
    const [[key, v], ...more] = changedValues(fields, value, { ...value, touch_idle: 90 });
    expect([key, v, more.length]).toEqual(["touch_idle", 90, 0]);
    expect(setEach(c.displays, own.find((f) => f.key === key)!, v).map((d) => d.touch_idle)).toEqual([90, 90, undefined]);
    // Zwischenüberschriften bleiben auch bei Auswahllisten stehen
    const rest = bulkForm(c.displays, allDisplayFields(c).device[0][1]).fields;
    expect(rest.find((f) => f.key === "orientation")?.group).toBe("Bildschirm");
  });

  it("stellt Seiten auf ein Display oder nimmt sie dort weg – eine bleibt immer", () => {
    const c = config();
    expect(showOn(c, "l", ["a", "c"], true)).toBe(true);
    expect(c.displays[1].playlist).toEqual([{ page: "c" }, { page: "a" }]);
    expect(showOn(c, "k", ["a", "b"], false)).toBe(true);
    expect(c.displays[0].playlist).toEqual([{ page: "d" }]); // „immer direkt nach b“ zeigt sonst ins Leere
    expect(showOn(c, "k", ["d"], false)).toBe(false);
    expect(c.displays[0].playlist).toHaveLength(1);
  });

  it("jede Einstellung ist ein eigener Schritt für ↶, unberührte bleiben unberührt", async () => {
    const c = config();
    const el = new AfBulkPages();
    const mutate = vi.fn((fn: (d: AmbiframeConfig) => void, _key?: string) => fn(c));
    Object.assign(el, { config: c, ids: ["a", "b"], mutate });
    document.body.append(el);
    await el.updateComplete;
    const form = el.shadowRoot!.querySelector("af-form") as any;
    form.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { ...form.value, tickers: "none" } } }));
    expect(mutate).toHaveBeenCalledTimes(1);
    expect(mutate.mock.calls[0][1]).toBe("bulk:tickers:a,b");
    expect(c.pages.map((p) => [p.tickers, p.duration, p.kids])).toEqual([["none", 30, undefined], ["none", 60, true], [undefined, 30, undefined], [undefined, 30, undefined]]);
  });
});
