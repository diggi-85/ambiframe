// @vitest-environment happy-dom
// Ein Tag am Stück: Die Rechnung für den Zeitraffer muss dasselbe ergeben wie das echte Display
import { afterEach, describe, expect, it, vi } from "vitest";
import { DAY, dayEntities, frozenWorld, pastWorld, simulateDay, whyNever, type World } from "../src/display/day";
import { Past } from "../src/display/time-travel";
import type { AmbiframeConfig, DisplayConfig, Hass, HassEntity } from "../src/types";

const data = new Map<string, string>();
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  value: { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, String(v)), removeItem: (k: string) => void data.delete(k) },
});
(globalThis as Record<string, unknown>).__WB_VERSION__ = "test";
vi.mock("../src/sound", () => ({ SOUNDS: [], playSound: vi.fn(async () => undefined), stopSound: vi.fn() }));

const hassOf = (states: HassEntity[]): Hass =>
  ({ states: Object.fromEntries(states.map((s) => [s.entity_id, s])), language: "de", connection: { subscribeMessage: async () => () => undefined }, callWS: async () => [], callService: async () => undefined }) as unknown as Hass;
const page = (id: string, duration: number, more = {}) => ({ id, name: id.toUpperCase(), duration, background: { type: "none" }, palette: "normal", widgets: [], ...more });
const config = (pages: unknown[], playlist: unknown[], display: Partial<DisplayConfig> = {}) =>
  ({
    version: 1,
    design: { theme: "ruhig", evening: "off", mode: "dark" },
    photos: { folder: "", bing: false, credit: false },
    pages,
    displays: [{ id: "test", name: "Test", playlist, night: {}, control: { enabled: false, dashboard: "", idle: 60 }, events: "all", ...display }],
    events: [],
  }) as unknown as AmbiframeConfig;

const at = (h: number, m = 0, s = 0) => new Date(2026, 11, 16, h, m, s).getTime(); // Mittwoch

/** Zustände mit Änderungen: [Zeit, Entität, Zustand] */
const worldOf = (changes: [number, string, string][]): World => {
  const cache = new Map<string, Hass>();
  return {
    real: (x) => x,
    changes: (id) => changes.filter((c) => c[1] === id).map((c) => c[0]),
    hass: (x) => {
      const past = changes.filter((c) => c[0] <= x);
      const key = String(past.length);
      if (!cache.has(key)) {
        const now = new Map(past.map(([when, id, state]) => [id, { entity_id: id, state, attributes: {}, last_changed: new Date(when).toISOString(), last_updated: new Date(when).toISOString() }]));
        cache.set(key, hassOf([...now.values()] as HassEntity[]));
      }
      return cache.get(key)!;
    },
  };
};

/** Dasselbe auf dem echten Display mit gestellter Uhr */
const real = async (cfg: AmbiframeConfig, world: World, from: number, to: number, ids: string[]): Promise<[number, string][]> => {
  vi.useFakeTimers();
  vi.setSystemTime(from);
  await import("../src/display/display");
  const el = document.createElement("af-display") as any;
  el.setAttribute("display-id", "test");
  el.loadPhoto = async () => null;
  const seen: [number, string][] = [];
  const show = el.show.bind(el);
  el.show = (p: { id: string }, ...rest: unknown[]) => {
    if (seen.at(-1)?.[1] !== p.id) seen.push([Date.now(), p.id]);
    return show(p, ...rest);
  };
  el.config = cfg;
  el.hass = world.hass(from);
  document.body.append(el);
  await vi.advanceTimersByTimeAsync(0);
  for (const stop of [...new Set([...ids.flatMap((id) => world.changes(id)), to])].filter((x) => x > from).sort((a, b) => a - b)) {
    await vi.advanceTimersByTimeAsync(stop - Date.now());
    el.hass = world.hass(stop);
    await vi.advanceTimersByTimeAsync(0);
  }
  el.remove();
  return seen.filter(([when]) => when < to);
};

const clock = (rows: [number, string][]) => rows.map(([when, id]) => `${new Date(when).toTimeString().slice(0, 8)} ${id}`);

afterEach(() => {
  document.body.innerHTML = "";
  vi.useRealTimers();
});

describe("Ein Tag im Zeitraffer", () => {
  it("zeigt dieselben Seiten zur selben Zeit wie das echte Display", async () => {
    const cfg = config(
      [
        page("uhr", 20),
        page("wetter", 30, { boost_if: [{ condition: "state", entity: "binary_sensor.regen", state: "on" }] }),
        page("fotos", 15, { background: { type: "photo", photo_count: 3 } }),
        page("nachrichten", 40),
        page("geraet", 25, { show_if: [{ condition: "state", entity: "sensor.waschen", state: "run" }] }),
        page("morgens", 20),
        page("selten", 20),
        page("neu", 20),
        page("danach", 10),
        page("sonntag", 20),
        page("zweimal", 20),
        page("abstand", 20),
        page("frisch", 20),
        page("nacht", 60),
      ],
      [
        { page: "uhr" },
        { page: "wetter", duration: 22 },
        { page: "fotos" },
        { page: "nachrichten", at: ["*:00", "08:30"] },
        { page: "geraet" },
        { page: "morgens", show_if: [{ condition: "time", after: "07:00", before: "08:10" }] },
        { page: "selten", every: 3 },
        { page: "neu", new_if: "sensor.folge" },
        { page: "danach", follows: "neu" },
        { page: "sonntag", weekdays: ["sun"] },
        { page: "zweimal", per_day: 2 },
        { page: "abstand", gap: 25 },
        { page: "frisch", show_if: [{ condition: "changed", entity: "sensor.folge", minutes: 12 }] },
        { page: "gibtsnicht" },
      ],
      { night: { entity: "binary_sensor.nacht", page: "nacht" } },
    );
    const from = at(6, 41, 10);
    const world = worldOf([
      [at(1), "binary_sensor.nacht", "on"],
      [at(1), "binary_sensor.regen", "off"],
      [at(1), "sensor.waschen", "stop"],
      [at(5), "sensor.folge", "1"],
      [at(6, 50, 3), "binary_sensor.nacht", "off"],
      [at(7, 21, 7), "sensor.waschen", "run"],
      [at(7, 44, 13), "sensor.folge", "2"],
      [at(8, 5, 1), "binary_sensor.regen", "on"],
      [at(8, 20, 9), "binary_sensor.regen", "off"],
      [at(8, 31, 4), "sensor.waschen", "stop"],
      [at(9, 12, 33), "binary_sensor.nacht", "on"],
      [at(9, 17, 21), "binary_sensor.nacht", "off"],
    ]);
    const to = at(9, 40);
    const ids = dayEntities(cfg, "test");
    expect(ids).toEqual({ plain: ["binary_sensor.nacht", "binary_sensor.regen", "sensor.waschen", "sensor.folge"], attrs: [] });
    const steps = simulateDay(cfg, "test", world, from, to);
    const got = clock(steps.map((s) => [s.at, s.page]));
    expect(got.length).toBeGreaterThan(300);
    expect(new Set(steps.map((s) => s.page))).toEqual(new Set(["nacht", "uhr", "wetter", "fotos", "nachrichten", "geraet", "morgens", "selten", "neu", "danach", "zweimal", "abstand", "frisch"]));
    expect(got).toEqual(clock(await real(cfg, world, from, to, ids.plain)));
  });

  it("nimmt für die Zeit nach jetzt den gestrigen Zustand", () => {
    const now = at(12);
    const live = hassOf([{ entity_id: "binary_sensor.nacht", state: "off", attributes: {}, last_changed: "", last_updated: "" } as HassEntity]);
    const sec = (x: number) => x / 1000;
    // gestern 22 Uhr an, heute 6:30 aus
    const past = new Past(live, { "binary_sensor.nacht": [{ s: "off", lu: sec(now - DAY) }, { s: "on", lu: sec(at(22) - DAY) }, { s: "off", lu: sec(at(6, 30)) }] });
    const cfg = config([page("a", 30), page("b", 30)], [{ page: "a" }, { page: "b" }], { night: { entity: "binary_sensor.nacht" } });
    const steps = simulateDay(cfg, "test", pastWorld(past, live, ["binary_sensor.nacht"], now), at(0), at(24));
    const night = steps.filter((s) => s.page === "__nacht").map((s) => [s.at, s.end]);
    expect(night).toEqual([[at(0), at(6, 30)], [at(22), at(24)]]);
    expect(steps).toHaveLength(2 + 15.5 * 120);
  });

  it("sagt, warum eine Seite gar nicht kommt, und hängt nicht, wenn keine passt", () => {
    const hass = hassOf([{ entity_id: "sensor.x", state: "aus", attributes: { friendly_name: "Trockner" }, last_changed: "", last_updated: "" } as unknown as HassEntity]);
    const cfg = config([page("a", 30)], [{ page: "a", show_if: [{ condition: "state", entity: "sensor.x", state: "an" }] }, { page: "a", weekdays: ["sun"] }, { page: "weg" }]);
    const world = frozenWorld(hass);
    expect(simulateDay(cfg, "test", world, at(0), at(24))).toEqual([]);
    expect(cfg.displays[0].playlist.map((it) => whyNever(cfg, "test", it, world, at(12)))).toEqual(["Bedingung nicht erfüllt (Trockner)", expect.stringMatching(/^nur So/), "die Seite gibt es nicht mehr"]);
  });
});

describe("Ansicht dazu", () => {
  it("fasst die Runde zu Bändern zusammen, feste Uhrzeiten bleiben einzeln", async () => {
    const { dayRows } = await import("../src/panel/day-view");
    const step = (h: number, m: number, id: string, why = "list") => ({ at: at(h, m), end: at(h, m + 1), page: id, why }) as never;
    const rows = dayRows([step(6, 0, "b"), step(6, 20, "a"), step(6, 40, "b"), step(7, 0, "n", "slot"), step(7, 30, "n", "slot"), step(9, 0, "b")], ["a", "b", "n"]);
    expect(rows.map((r) => [r.page, r.count, r.bands.length])).toEqual([["a", 1, 1], ["b", 3, 2], ["n", 2, 2]]);
    expect(rows[1].bands[0]).toEqual([at(6), at(6, 41)]);
  });

  it("rechnet mit dem Verlauf, springt zur nächsten Zeit einer Seite und nennt, was nicht kommt", async () => {
    await import("../src/panel/day-view");
    const cfg = config([page("a", 30), page("b", 30), page("c", 30)], [{ page: "a" }, { page: "b", at: ["12:00"] }, { page: "c", show_if: [{ condition: "state", entity: "sensor.x", state: "an" }] }]);
    const el = document.createElement("af-day-view") as any;
    const callWS = vi.fn(async () => ({}));
    el.hass = { ...hassOf([]), callWS };
    el.config = cfg;
    el.display = "test";
    document.body.append(el);
    await vi.waitFor(() => expect(el.shadowRoot.querySelectorAll(".rows .row")).toHaveLength(2));
    // Ohne Entitäten keine Anfrage: HA weist eine leere Liste ab
    expect(callWS).toHaveBeenCalledTimes(1);
    expect(callWS).toHaveBeenCalledWith(expect.objectContaining({ type: "history/history_during_period", entity_ids: ["sensor.x"] }));
    expect(el.shadowRoot.querySelector(".never").textContent).toContain("C");
    (el.shadowRoot.querySelectorAll(".rows button")[1] as HTMLButtonElement).click();
    await el.updateComplete;
    expect(el.shadowRoot.querySelector(".time").textContent).toBe("12:00");
    expect(el.shadowRoot.querySelector("af-display").fixedPage).toBe("b");
  });
});
