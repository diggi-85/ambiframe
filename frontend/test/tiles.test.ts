// @vitest-environment happy-dom
// Kachelpakete: Seltene Kacheln kommen erst, wenn eine Seite sie zeigt
import { afterEach, describe, expect, it, vi } from "vitest";
import "../src/display/display";
import { loadTiles, tilesFailed, tilesReady, WIDGETS } from "../src/widgets/registry";

type El = HTMLElement & Record<string, any>;
const tile = (type: string) => ({ id: type, type, x: 0, y: 0, w: 4, h: 4, options: {}, show_if: [] });
const page = (id: string, ...types: string[]) => ({ id, name: id, duration: 60, background: { type: "none" }, palette: "normal", show_if: [], widgets: types.map(tile) });
const layersOf = (el: El) => el.layers.filter((l: any) => !l.leaving).map((l: any) => l.page.id);

const display = async (...pages: object[]) => {
  const el = document.createElement("af-display") as El;
  el.hass = { language: "de", states: {}, callWS: async () => ({}), callService: async () => {}, connection: { subscribeMessage: async () => () => {} } };
  el.config = { design: { theme: "signature" }, pages, events: [], displays: [{ id: "a", name: "A", playlist: pages.map((p: any) => ({ page: p.id, show_if: [] })), events: "all", control: {} }] };
  el.displayId = "a";
  document.body.append(el);
  await el.updateComplete;
  return el;
};

afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
});

// Die Reihenfolge zählt: Ein geladenes Paket bleibt geladen
describe("Kachelpakete", () => {
  it("die erste Seite wartet auf ihre Kacheln und holt nur, was sie braucht", async () => {
    expect([tilesReady(["clock", "weather", "rooms", "camera"]), tilesReady(["clock", "timer"])]).toEqual([true, false]);
    const el = await display(page("eins", "clock", "timer"), page("zwei", "pixel"));
    expect(layersOf(el)).toEqual([]);
    await vi.waitFor(() => expect(layersOf(el)).toEqual(["eins"]));
    expect([tilesReady(["timer"]), tilesReady(["pixel"])]).toEqual([true, false]);
  });

  it("danach kommen im Hintergrund die übrigen Seiten dran – was keine Seite zeigt, nie", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    const el = await display(page("eins", "clock"), page("zwei", "pixel"));
    expect(layersOf(el)).toEqual(["eins"]); // alles fest dabei: ohne Warten
    vi.advanceTimersByTime(3100);
    vi.useRealTimers();
    await vi.waitFor(() => expect(tilesReady(["pixel"])).toBe(true));
    expect(tilesReady(["chores"])).toBe(false);
  });

  it("jede Kachel steckt in dem Paket, das bei ihr eingetragen ist", async () => {
    const packs = [...new Set(Object.values(WIDGETS).map((w) => w.pack))];
    for (const pack of packs) {
      const mine = Object.entries(WIDGETS).filter(([, w]) => w.pack === pack);
      const was = tilesReady([mine[0][0]]);
      if (!was) expect(mine.filter(([, w]) => customElements.get(w.tag)).map(([type]) => type)).toEqual([]);
      await loadTiles([mine[0][0]]);
      expect(mine.filter(([, w]) => !customElements.get(w.tag)).map(([type]) => type)).toEqual([]);
    }
    expect([tilesReady(Object.keys(WIDGETS)), await tilesFailed()]).toEqual([true, false]);
    expect(customElements.get("af-far")).toBeTruthy(); // Fernansicht kommt mit „Das Wichtigste“
  });
});

describe("Paket lässt sich nicht laden", () => {
  afterEach(() => {
    vi.doUnmock("../src/widgets/tiles-show");
    vi.resetModules();
  });

  it("die Seite kommt trotzdem, das Display weiß Bescheid und versucht es nicht bei jeder Änderung neu", async () => {
    vi.resetModules();
    const asked = vi.fn();
    vi.doMock("../src/widgets/tiles-show", () => {
      asked();
      throw new Error("404");
    });
    const reg = await import("../src/widgets/registry");
    await reg.loadTiles(["clock", "chart"]);
    expect(reg.tilesReady(["chart"])).toBe(false);
    await reg.loadTiles(["chart"]);
    expect(asked).toHaveBeenCalledTimes(1);
    // einmal in der Minute sieht das Display nach: erst noch einmal holen, neu laden nur, wenn das nichts hilft
    expect(await reg.tilesFailed()).toBe(true);
    expect(asked).toHaveBeenCalledTimes(2);
    vi.doUnmock("../src/widgets/tiles-show");
    expect(await reg.tilesFailed()).toBe(false);
    expect(reg.tilesReady(["chart"])).toBe(true);
  });
});
