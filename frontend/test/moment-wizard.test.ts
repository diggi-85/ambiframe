// @vitest-environment happy-dom
// Assistent „Neuer Moment“: jede Vorlage löst wirklich aus, Geräte und Knopf ziehen gemeinsam um, Vorschau bleibt stumm
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../src/editor/moment-wizard";
import { MOMENT_GROUPS, applyMoment, draftMoment, missingInMoment, momentTemplate, statesOf, suitedMoments, withDevices, withTrigger } from "../src/editor/moment-recipes";
import { MOMENT_TEMPLATES, momentDevices } from "../src/editor/suggest";
import { endsRun, triggered } from "../src/events";
import { checkConditions } from "../src/util";
import type { AmbiframeConfig, EventConfig, Hass, HassEntity } from "../src/types";

(globalThis as Record<string, unknown>).__WB_VERSION__ = "test";
if (typeof globalThis.localStorage === "undefined") {
  const data = new Map<string, string>();
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v), removeItem: (k: string) => void data.delete(k) } });
}
vi.setConfig({ testTimeout: 20_000 });

type El = HTMLElement & Record<string, any>;
const st = (entity_id: string, state: string, attributes: Record<string, unknown> = {}) => ({ entity_id, state, attributes, last_changed: "", last_updated: "" }) as HassEntity;
const hassOf = (...list: HassEntity[]) =>
  ({
    language: "de",
    states: Object.fromEntries(list.map((s) => [s.entity_id, s])),
    areas: { kueche: { area_id: "kueche", name: "Küche" }, bad: { area_id: "bad", name: "Bad" } },
    entities: { "binary_sensor.fenster_kueche": { area_id: "kueche" }, "climate.kueche": { area_id: "kueche" }, "binary_sensor.fenster_bad": { area_id: "bad" }, "climate.bad": { area_id: "bad" } },
    callWS: vi.fn(async () => ({})),
    callService: vi.fn(),
    connection: { subscribeMessage: vi.fn(async () => () => {}) },
  }) as unknown as Hass;
const window_ = { device_class: "window" };
const full = () =>
  hassOf(
    st("binary_sensor.haustuer_klingel", "off", { friendly_name: "Klingel" }),
    st("binary_sensor.haustuer_bewegung", "off", { device_class: "motion" }),
    st("camera.haustuer", "idle"),
    st("sensor.waschmaschine_leistung", "3", { unit_of_measurement: "W" }),
    st("input_boolean.waschmaschine_running", "on", { friendly_name: "Waschmaschine" }),
    st("input_boolean.trockner_running", "off", { friendly_name: "Trockner" }),
    st("media_player.bad", "idle"),
    st("calendar.geburtstage", "off", { friendly_name: "Geburtstage" }),
    st("binary_sensor.nina_warnung", "off"),
    st("person.anna", "not_home", { friendly_name: "Anna" }),
    st("input_boolean.nachtruhe", "off"),
    st("binary_sensor.muell_morgen", "off"),
    st("binary_sensor.fenster_kueche", "off", { ...window_, friendly_name: "Fenster Küche" }),
    st("binary_sensor.fenster_bad", "on", { ...window_, friendly_name: "Fenster Bad" }),
    st("binary_sensor.regen", "off"),
    st("weather.home", "sunny"),
    st("binary_sensor.strom_guenstig", "off"),
    st("binary_sensor.briefkasten", "off"),
    st("climate.kueche", "heat", { hvac_modes: ["off", "heat"] }),
    st("climate.bad", "heat", { hvac_modes: ["off", "heat"] }),
    st("cover.markise", "open", { device_class: "awning", friendly_name: "Markise" }),
    st("cover.kueche", "open", { device_class: "shutter", friendly_name: "Rollladen Küche" }),
    st("cover.bad", "open", { device_class: "shutter", friendly_name: "Rollladen Bad" }),
    st("cover.garage", "open", { device_class: "garage", friendly_name: "Garage" }),
    st("sun.sun", "above_horizon"),
  );
const page = (id: string) => ({ id, name: id, duration: 30, background: { type: "none" }, palette: "normal", widgets: [] });
const display = (id: string, name: string, events: "all" | string[] = "all") => ({ id, name, playlist: [{ page: "a" }], night: {}, control: { enabled: false, dashboard: "/", idle: 60 }, events });
const config = (): AmbiframeConfig =>
  ({ version: 1, design: { theme: "ruhig" }, photos: { placeholder: "samples" }, pages: [page("a"), page("b")], displays: [display("kueche", "Küche"), display("flur", "Flur", ["alt"])], events: [{ id: "alt", kind: "info", enabled: true, entity: "binary_sensor.alt", to: "on", title: "Alt", where: "" }] }) as unknown as AmbiframeConfig;
const draft = (id: string, hass: Hass | undefined = full()) => draftMoment(hass, momentTemplate(id), config());
/** Zustandswechsel, wie HA ihn meldet: von etwas anderem auf den gewünschten Zustand */
const fires = (hass: Hass, ev: EventConfig): boolean => {
  const now = hass.states[ev.entity!];
  const other = ev.from ?? statesOf(hass, ev.entity!).find((s) => s !== ev.to) ?? "vorher";
  const isEvent = ev.entity!.startsWith("event.");
  const to = isEvent ? new Date().toISOString() : ev.to === "*" ? "neu" : ev.to!;
  const next = { ...now, state: to };
  return triggered(ev, { ...now, state: isEvent ? "2026-01-01T00:00:00Z" : other }, next) && checkConditions({ ...hass, states: { ...hass.states, [ev.entity!]: next } } as Hass, ev.show_if, {});
};

describe("Vorlagen", () => {
  it("jede Vorlage steht genau einmal im Assistenten", () => {
    expect(MOMENT_GROUPS.flatMap((g) => g.ids).sort()).toEqual(MOMENT_TEMPLATES.map((m) => m.id).sort());
  });

  it.each(MOMENT_TEMPLATES.filter((m) => !["musik", "eigen", "taste"].includes(m.id)).map((m) => m.id))("%s: vollständig, und der Auslöser löst wirklich aus", (id) => {
    const hass = full();
    const ev = draft(id, hass);
    expect(missingInMoment(momentTemplate(id), ev, hass, config())).toBe("");
    expect(fires(hass, ev)).toBe(true);
  });

  it("Klingel als Ereignis-Entität meldet sich bei jedem Klingeln", () => {
    const hass = hassOf(st("event.haustuer_klingel", "2026-01-01T00:00:00Z", { event_types: ["ring"] }));
    const ev = draft("klingel", hass);
    expect(ev).toMatchObject({ entity: "event.haustuer_klingel", to: "*" });
    expect(fires(hass, ev)).toBe(true);
  });

  it("Wäsche: nie der Leistungssensor; ein Status-Sensor mit „fertig“ zählt", () => {
    expect(draft("waesche")).toMatchObject({ entity: "input_boolean.waschmaschine_running", from: "on", to: "off" });
    expect(draft("waesche", hassOf(st("sensor.waschmaschine_leistung", "3", { unit_of_measurement: "W" }))).entity).toBeUndefined();
    const hass = hassOf(st("sensor.waschmaschine_status", "run", { options: ["ready", "run", "finished"] }));
    const ev = draft("waesche", hass);
    expect([ev.to, ev.from]).toEqual(["finished", undefined]);
    expect(fires(hass, ev)).toBe(true);
  });

  it("Helfer „Waschmaschine fertig“ geht an, statt aus", () => {
    expect(draft("waesche", hassOf(st("input_boolean.waschmaschine_fertig", "off")))).toMatchObject({ to: "on", name: "Waschmaschine fertig" });
  });

  it("Müll: Sensoren, die Tage zählen, melden sich bei 1 – alle Tonnen zusammen", () => {
    const hass = hassOf(st("sensor.muell_biotonne_tage", "3"), st("sensor.muell_papiertonne_tage", "9"));
    const ev = draft("muell", hass);
    expect(ev).toMatchObject({ entity: "sensor.muell_biotonne_tage", entities: ["sensor.muell_papiertonne_tage"], to: "1" });
    expect([missingInMoment(momentTemplate("muell"), ev, hass, config()), fires(hass, ev)]).toEqual(["", true]);
  });

  it("Regen: nicht die Batterie des Regenmelders", () => {
    const hass = hassOf(st("binary_sensor.regensensor_batterie", "off", { device_class: "battery" }), st("binary_sensor.regensensor_verbindung", "on"), st("binary_sensor.regensensor_rain", "off"), st("cover.markise", "open", { device_class: "awning" }));
    expect(draft("markise", hass).entity).toBe("binary_sensor.regensensor_rain");
    delete hass.states["binary_sensor.regensensor_rain"];
    expect(missingInMoment(momentTemplate("markise"), draft("markise", hass), hass, config())).toContain("fehlen");
  });

  it("Fenster bei Regen: nur mit offenem Fenster, in beide Richtungen", () => {
    const hass = full();
    const ev = draft("fenster", hass);
    const raining = { ...hass, states: { ...hass.states, "binary_sensor.regen": st("binary_sensor.regen", "on") } } as Hass;
    expect(checkConditions(raining, ev.show_if, {})).toBe(true);
    const closed = { ...raining, states: { ...raining.states, "binary_sensor.fenster_bad": st("binary_sensor.fenster_bad", "off") } } as Hass;
    expect(checkConditions(closed, ev.show_if, {})).toBe(false);
    // Fenster geht auf, ohne Regen
    expect([ev.entities, checkConditions(hass, ev.show_if, {})]).toEqual([["binary_sensor.fenster_kueche", "binary_sensor.fenster_bad"], false]);
    delete hass.states["binary_sensor.regen"];
    expect(draft("fenster", hass)).toMatchObject({ entity: "weather.home", to: "rainy" });
  });

  it("anderes Gerät: Auslöser, Bedingung und Knopf ziehen gemeinsam um, Titel bleibt", () => {
    const hass = full();
    const ev = { ...draft("heizung", hass), title: "Zu!" };
    expect(ev).toMatchObject({ entity: "binary_sensor.fenster_kueche", answers: [{ entity: "climate.kueche" }] });
    const next = withDevices(hass, momentTemplate("heizung"), ev, ["binary_sensor.fenster_bad"]);
    expect(next).toMatchObject({ title: "Zu!", entity: "binary_sensor.fenster_bad", where: "Bad", show_if: [{ entity: "climate.bad" }], answers: [{ entity: "climate.bad" }] });
    const none = withDevices(hass, momentTemplate("rolladen"), draft("rolladen", hass), []);
    expect(missingInMoment(momentTemplate("rolladen"), none, hass, config())).toBe("Wähle mindestens ein Gerät.");
  });
});

describe("Auslöser und Prüfung", () => {
  it("der Zustand passt immer zum Gerät", () => {
    const hass = hassOf(st("person.anna", "home"), st("lock.tuer", "locked"), st("button.x", "2026"), st("sensor.temp", "21", { unit_of_measurement: "°C" }), st("sensor.modus", "auto"));
    const to = (id: string) => withTrigger(hass, { ...draft("eigen", hass), event_types: ["x"] } as EventConfig, id).to;
    expect([to("person.anna"), to("lock.tuer"), to("button.x"), to("binary_sensor.y"), to("sensor.modus")]).toEqual(["home", "unlocked", "*", "on", ""]);
    expect(withTrigger(hass, { ...draft("eigen", hass), event_types: ["x"] } as EventConfig, "button.x").event_types).toBeUndefined();
    const own = { ...draft("eigen", hass), title: "Hallo" };
    const says = (id: string) => missingInMoment(momentTemplate("eigen"), withTrigger(hass, own, id), hass, config());
    expect(says("sensor.temp")).toContain("wobei");
    // Ein Tageszähler ist ein gültiger Auslöser
    expect(missingInMoment(momentTemplate("eigen"), { ...own, entity: "sensor.temp", to: "21" }, hass, config())).toBe("");
    // Drehrad mit Aktions-Sensor: jede Meldung zählt
    expect(withTrigger(hass, draft("taste", hass), "sensor.modus").to).toBe("*");
    expect(says("sensor.modus")).toContain("wobei");
    expect(says("person.anna")).toBe("");
  });

  it("leeres Zuhause: nichts vorgeschlagen, alles sagt, was fehlt", () => {
    const hass = hassOf();
    expect(suitedMoments(hass, [])).toEqual([]);
    for (const m of MOMENT_TEMPLATES) expect(missingInMoment(m, draftMoment(hass, m, config()), hass, config()), m.id).not.toBe("");
  });

  it("schlägt vor, was da ist, und nichts doppelt", () => {
    const hass = full();
    const ids = (events: EventConfig[]) => suitedMoments(hass, events, 99).map((s) => s.template.id);
    expect(ids([])).toEqual(expect.arrayContaining(["klingel", "bewegung", "waesche", "fenster", "heizung", "markise", "garage", "rolladen", "musik"]));
    // Garage und Rollläden hören beide auf die Sonne, sind aber verschiedene Momente
    const now = ids([draft("klingel"), draft("garage"), draft("musik")]);
    expect(now).not.toEqual(expect.arrayContaining(["klingel"]));
    expect([now.includes("garage"), now.includes("rolladen"), now.includes("musik")]).toEqual([false, true, false]);
    // Waschmaschine versorgt → der Trockner ist dran
    expect(suitedMoments(hass, [draft("waesche")], 99).find((s) => s.template.id === "waesche")?.entity).toBe("input_boolean.trockner_running");
  });
});

describe("Eintragen", () => {
  it("nur auf den gewählten Displays, auch wenn dort eine Liste gilt", () => {
    const c = config();
    const id = applyMoment(c, { event: draft("klingel"), displays: ["flur"] });
    expect(c.displays.map((d) => d.events)).toEqual([["alt"], ["alt", id]]);
    const all = config();
    const second = applyMoment(all, { event: { ...draft("klingel"), id: "alt" }, displays: ["kueche", "flur"] });
    expect(second).not.toBe("alt");
    expect(all.displays.map((d) => d.events)).toEqual(["all", ["alt", second]]);
  });
});

describe("Assistent", () => {
  const seen: EventConfig[] = [];
  beforeEach(() => {
    seen.length = 0;
    const proto = customElements.get("af-display")!.prototype as { testEvent: (ev: EventConfig) => void };
    vi.spyOn(proto, "testEvent").mockImplementation((ev) => void seen.push(ev));
  });
  afterEach(() => {
    document.body.replaceChildren();
    vi.restoreAllMocks();
  });
  const mount = async (hass = full()) => {
    const el = document.createElement("af-moment-wizard") as El;
    Object.assign(el, { hass, config: config() });
    document.body.append(el);
    await el.updateComplete;
    return el;
  };
  const open = async (el: El, id: string) => {
    el.shadowRoot!.querySelector<HTMLElement>(`[data-recipe=${id}]`)!.click();
    await el.updateComplete;
  };
  const primary = (el: El) => el.shadowRoot!.querySelector<HTMLButtonElement>("footer .primary")!;

  it("aussuchen, ansehen, anlegen – die Vorschau zeigt sich von selbst, ohne Ton und ohne Knöpfe", async () => {
    const el = await mount();
    const before = JSON.stringify(el.config);
    const done = vi.fn();
    el.addEventListener("moment-wizard-done", (e) => done((e as CustomEvent).detail));
    await open(el, "klingel");
    expect(el.shadowRoot!.querySelector(".says")!.textContent).toBe("Wenn Klingel auslöst, dann Vollbild mit Ton.");
    await vi.waitFor(() => expect(seen).toHaveLength(1), { timeout: 3000 });
    expect(seen[0]).toMatchObject({ kind: "alarm", title: "Es klingelt" });
    expect(seen[0].sound).toBeUndefined();
    expect(el.shadowRoot!.querySelector(".preview")!.hasAttribute("inert")).toBe(true);
    primary(el).click();
    expect(done.mock.calls[0][0]).toMatchObject({ edit: false, result: { displays: ["kueche", "flur"], event: { sound: "gong", entity: "binary_sensor.haustuer_klingel" } } });
    expect(JSON.stringify(el.config)).toBe(before);
  });

  it("Eigener Moment: erst Gerät und Titel, dann anlegen", async () => {
    const el = await mount();
    await open(el, "eigen");
    expect(primary(el).disabled).toBe(true);
    el.setEntity("person.anna");
    el.set({ ...el.ev, title: "Hallo" });
    await el.updateComplete;
    expect(primary(el).disabled).toBe(false);
    expect(el.shadowRoot!.querySelector(".says")!.textContent).toBe("Wenn Anna nach Hause kommt, dann Hinweis.");
  });

  it("Trockner statt Waschmaschine: der Titel zieht mit, ein eigener bleibt", async () => {
    const el = await mount();
    await open(el, "waesche");
    el.setEntity("input_boolean.trockner_running");
    expect(el.ev.title).toBe("Trockner fertig");
    el.set({ ...el.ev, title: "Meiner" });
    el.setEntity("input_boolean.waschmaschine_running");
    expect(el.ev.title).toBe("Meiner");
  });

  it("alle Vorlagen lassen sich öffnen, auch in einem leeren Zuhause", async () => {
    for (const hass of [full(), hassOf()]) {
      const el = await mount(hass);
      for (const m of MOMENT_TEMPLATES) {
        await open(el, m.id);
        expect(el.shadowRoot!.querySelector("h2")!.textContent).toBe(m.name);
        el.back();
        await el.updateComplete;
      }
      expect(momentDevices(hass, "eigen")).toEqual([]);
      el.remove();
    }
  });
});

describe("Hinweis", () => {
  it("nennt die Dauer nur, wenn etwas fertig wurde", () => {
    const ends = (id: string) => endsRun(draft(id));
    expect([ends("waesche"), ends("heizung"), ends("zuhause"), ends("rolladen"), ends("post")]).toEqual([true, false, false, false, false]);
    // Unbekannte Endzustände bleiben, wie sie waren
    expect(endsRun({ ...draft("eigen"), to: "standby" })).toBe(true);
  });
});
