// @vitest-environment happy-dom
// Assistent „Neue Seite“: jede Vorlage, volles und leeres Zuhause, abbrechen und zurücknehmen
import { afterEach, describe, expect, it, vi } from "vitest";
import "../src/editor/page-wizard";
import { RECIPES, applyPage, buildPage, fieldsFor, isFilled, missingFor, suited, type NewPage } from "../src/editor/page-recipes";
import { PAGE_TEMPLATES } from "../src/editor/schemas";
import { WIDGETS } from "../src/widgets/registry";
import type { AmbiframeConfig, Hass } from "../src/types";

(globalThis as Record<string, unknown>).__WB_VERSION__ = "test";
if (typeof globalThis.localStorage === "undefined") {
  const data = new Map<string, string>();
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v), removeItem: (k: string) => void data.delete(k) } });
}
vi.setConfig({ testTimeout: 20_000 });

type El = HTMLElement & Record<string, any>;
const st = (entity_id: string, state: string, attributes: Record<string, unknown> = {}) => ({ entity_id, state, attributes, last_changed: "", last_updated: "" });
const hassOf = (...list: ReturnType<typeof st>[]) =>
  ({ language: "de", states: Object.fromEntries(list.map((s) => [s.entity_id, s])), callWS: vi.fn(async () => ({})), callService: vi.fn(), connection: { subscribeMessage: vi.fn(async () => () => {}) } }) as unknown as Hass;
const full = () =>
  hassOf(
    st("weather.home", "sunny", { temperature: 14 }),
    st("calendar.familie", "off"),
    st("calendar.muell", "off"),
    st("todo.einkauf", "2"),
    st("light.kueche", "on", { friendly_name: "Küche" }),
    st("person.anna", "home"),
    st("sensor.bad_temperatur", "21", { device_class: "temperature", friendly_name: "Bad Temperatur" }),
    st("binary_sensor.waschmaschine", "on", { friendly_name: "Waschmaschine" }),
    st("binary_sensor.waschmaschine_tuer", "off"),
    st("sensor.waschmaschine_leistung", "0", { device_class: "power" }),
    st("sensor.pv_leistung", "1200", { device_class: "power" }),
    st("sensor.gaszaehler", "812", { device_class: "gas" }),
    st("cover.bad", "open"),
    st("sensor.e_auto_akku", "64", { device_class: "battery" }),
    st("sensor.e_auto_reichweite", "280", { unit_of_measurement: "km" }),
    st("sensor.handy_akku", "50", { device_class: "battery" }),
    st("sensor.weg_arbeit", "24", { unit_of_measurement: "min", distance: 12 }),
    st("camera.tuer", "idle"),
    st("media_player.bad", "idle"),
    st("ai_task.ki", "ok"),
  );
const config = (): AmbiframeConfig =>
  ({
    version: 1,
    design: { theme: "ruhig" },
    photos: { placeholder: "samples" },
    pages: [{ id: "a", name: "A", duration: 30, background: { type: "none" }, palette: "normal", widgets: [] }, { id: "b", name: "B", duration: 30, background: { type: "none" }, palette: "normal", widgets: [] }],
    displays: [{ id: "kueche", name: "Küche", playlist: [{ page: "a" }], night: {}, control: { enabled: false, dashboard: "/", idle: 60 }, events: "all" }, { id: "flur", name: "Flur", playlist: [{ page: "a" }], night: {}, control: { enabled: false, dashboard: "/", idle: 60 }, events: "all" }],
    events: [],
  }) as unknown as AmbiframeConfig;
const all = RECIPES.flatMap((g) => g.items);

afterEach(() => document.body.replaceChildren());

describe("Katalog", () => {
  it("führt jede Vorlage genau einmal", () => {
    expect(all.map((r) => r.id).sort()).toEqual(PAGE_TEMPLATES.map((x) => x.id).sort());
  });

  it.each(all.map((r) => [r.id, r] as const))("%s: Fragen passen zu den Kacheln, volles Zuhause füllt die Seite", (_id, r) => {
    for (const hass of [full(), hassOf(), undefined]) {
      const page = buildPage(r, hass);
      for (const w of page.widgets) expect(WIDGETS[w.type]).toBeTruthy();
      for (const [id, keys] of r.asks ?? []) {
        const type = id === "page" ? "page" : page.widgets.find((x) => x.id === id)?.type;
        expect(type, `${r.id}: Kachel ${id}`).toBeTruthy();
        // „muell“ fragt je nach Fund Tonnen oder Kalender
        expect(fieldsFor(type!, keys).length).toBeGreaterThanOrEqual(r.id === "muell" ? 1 : keys.length);
      }
    }
    expect(missingFor(r, buildPage(r, full()), full(), config())).toBe("");
  });

  it("leeres Zuhause: was Geräte braucht, sagt es, statt eine leere Seite anzulegen", () => {
    const empty = all.filter((r) => missingFor(r, buildPage(r, hassOf()), hassOf(), config())).map((r) => r.id);
    expect(empty).toEqual(expect.arrayContaining(["wetter", "termine", "tagesvorschau", "liste", "morgen", "abend", "mein-zuhause", "personen", "raumklima", "haushalt", "muell", "energie", "rolllaeden", "auto", "weg", "kamera", "musik", "standby"]));
    for (const r of all) if (r.must && r.id !== "morgen") expect(!!r.why).toBe(true);
  });

  it("findet nur Eindeutiges: Handy-Akku ist kein Auto, die Gerätetür keine Waschmaschine", () => {
    const of = (id: string) => buildPage(all.find((r) => r.id === id)!, full()).widgets.find((w) => ["car", "appliances"].includes(w.type))!.options;
    expect(of("auto")).toEqual({ battery: "sensor.e_auto_akku", range: "sensor.e_auto_reichweite" });
    expect(of("haushalt").items.map((x: { running: string }) => x.running)).toEqual(["binary_sensor.waschmaschine"]);
    const usage = (hass: Hass) => buildPage(all.find((r) => r.id === "verbrauch")!, hass).widgets[0].options;
    expect([usage(full()), usage(hassOf())]).toEqual([{ energy: ["gas"] }, { energy: [] }]);
    expect(isFilled(all.find((r) => r.id === "auto")!, buildPage(all.find((r) => r.id === "auto")!, hassOf(st("sensor.handy_akku", "50", { device_class: "battery" }))))).toBe(false);
  });

  it("schlägt vor, was da ist und noch keine Seite zeigt", () => {
    const c = config();
    expect(suited(full(), c).map((r) => r.id)).toContain("wetter");
    applyPage(c, { name: "Wetter", page: buildPage(all[0], full()), displays: [], when: "always" });
    expect(suited(full(), c, 99).map((r) => r.id)).not.toContain("wetter");
    expect(suited(hassOf(), config())).toEqual([]);
  });
});

describe("Anlegen", () => {
  const morning = (displays: string[]): NewPage => ({ name: "Vorschau", page: buildPage(all.find((r) => r.id === "tagesvorschau")!, full()), displays, when: "morning" });

  it("die Tageszeit steht in der Wiedergabe jedes Displays – ohne Display bei der Seite", () => {
    const c = config();
    const id = applyPage(c, morning(["kueche", "flur"]));
    expect(c.pages.at(-1)!.show_if).toBeUndefined();
    for (const d of c.displays) expect(d.playlist.at(-1)).toEqual({ page: id, show_if: [{ condition: "time", after: "05:00", before: "11:00" }] });
    const lib = config();
    applyPage(lib, morning([]));
    expect(lib.pages.at(-1)!.show_if).toHaveLength(1);
    expect(lib.displays.map((d) => d.playlist.length)).toEqual([1, 1]);
  });
});

const choose = async (el: El, id: string) => {
  el.renderRoot.querySelector(`[data-recipe="${id}"]`).click();
  await el.updateComplete;
};

describe("Assistent", () => {
  const mount = async (hass = full()) => {
    const el = document.createElement("af-page-wizard") as El;
    Object.assign(el, { hass, config: config(), displayId: "kueche", existing: true });
    document.body.append(el);
    await el.updateComplete;
    return el;
  };

  it("zeigt vorhandene Seiten, die hier noch nicht laufen, und findet nach Text", async () => {
    const el = await mount();
    const picked = vi.fn();
    el.addEventListener("page-wizard-existing", (e: Event) => picked((e as CustomEvent).detail));
    const b = [...el.renderRoot.querySelectorAll(".card")].filter((x: Element) => !(x as HTMLElement).dataset.recipe) as HTMLElement[];
    expect(b.map((x) => x.querySelector("b")!.textContent)).toEqual(["B"]);
    b[0].click();
    expect(picked).toHaveBeenCalledWith("b");
    el.find = "tonne";
    await el.updateComplete;
    expect([...el.renderRoot.querySelectorAll("[data-recipe]")].map((x: any) => x.dataset.recipe)).toEqual(["muell"]);
  });

  it("gesperrt, bis das Nötige gewählt ist; danach kommt genau das heraus", async () => {
    const el = await mount(hassOf());
    await choose(el, "wetter");
    const go = () => el.renderRoot.querySelector("button.primary") as HTMLButtonElement;
    expect(go().disabled).toBe(true);
    expect(el.renderRoot.textContent).toContain("Dafür fehlt ein Wetterdienst");
    el.setWidget("wetter", { entity: "weather.neu" });
    await el.updateComplete;
    const done = vi.fn();
    el.addEventListener("page-wizard-done", (e: Event) => done((e as CustomEvent).detail));
    go().click();
    expect(done.mock.calls[0][0].result).toMatchObject({ name: "Wetter", displays: ["kueche"], when: "always" });
    expect(done.mock.calls[0][0].result.page.widgets.find((w: any) => w.type === "weather").options.entity).toBe("weather.neu");
  });

  it("gleiche Werte ziehen mit: Quellen des Laufbands, Player in der Musik-Bedingung", async () => {
    const el = await mount();
    await choose(el, "news");
    el.setWidget("aufmacher", { ...el.page.widgets[0].options, feeds: ["https://example.org/feed"] });
    expect(el.page.widgets[1].options.feeds).toEqual(["https://example.org/feed"]);
    el.back();
    await el.updateComplete;
    await choose(el, "musik");
    el.setWidget("musik", { ...el.page.widgets[0].options, entities: ["media_player.neu"] });
    expect(JSON.stringify(el.page.show_if)).toContain("media_player.neu");
    expect(JSON.stringify(el.page.show_if)).not.toContain("media_player.bad");
  });
});

describe("Studio", () => {
  const studio = async () => {
    await import("../src/panel/studio");
    const el = document.createElement("ambiframe-studio") as El;
    const hass = full() as any;
    hass.callWS = vi.fn(async (m: { type: string }) => (m.type === "ambiframe/config" ? config() : {}));
    el.hass = hass;
    document.body.append(el);
    await vi.waitFor(() => expect(el.draft).toBeTruthy());
    return el;
  };
  const wizard = (root: El) => root.shadowRoot!.querySelector("af-page-wizard") as El;
  const press = async (el: El, text: string) => {
    ([...el.shadowRoot!.querySelectorAll("button")].find((b) => b.textContent!.trim() === text) as HTMLElement).click();
    await el.updateComplete;
  };

  it("Inhalte, Bibliothek und Seiteneditor öffnen denselben Assistenten", async () => {
    const el = await studio();
    el.openDisplay("kueche");
    el.step = "inhalte";
    await el.updateComplete;
    await press(el, "Seite hinzufügen");
    expect(wizard(el).displayId).toBe("kueche");
    el.pageWizard = false;
    el.openDisplay("__all");
    el.step = "inhalte";
    await el.updateComplete;
    await press(el, "Neue Seite");
    expect(wizard(el).displayId).toBe("");
    el.pageWizard = false;
    el.openPage("a");
    await el.updateComplete;
    const ed = el.shadowRoot!.querySelector("af-page-editor") as El;
    await ed.updateComplete;
    await press(ed, "+ Neu");
    expect(wizard(ed)).toBeTruthy();
  });

  it("Abbrechen ändert nichts, einmal „Rückgängig“ nimmt alles zurück", async () => {
    const el = await studio();
    el.openDisplay("kueche");
    el.pageWizard = true;
    await el.updateComplete;
    const before = JSON.stringify(el.draft);
    await wizard(el).updateComplete;
    await choose(wizard(el), "foto");
    wizard(el).dispatchEvent(new CustomEvent("page-wizard-close"));
    await el.updateComplete;
    expect(wizard(el)).toBeNull();
    expect(JSON.stringify(el.draft)).toBe(before);
    expect(el.dirty).toBe(false);

    el.pageWizard = true;
    await el.updateComplete;
    await wizard(el).updateComplete;
    await choose(wizard(el), "foto");
    wizard(el).photos = { placeholder: "samples", folder: "media-source://test" };
    wizard(el).displays = new Set(["kueche", "flur"]);
    wizard(el).done(false);
    expect(el.draft.pages).toHaveLength(3);
    expect(el.draft.photos.folder).toBe("media-source://test");
    expect(el.draft.displays.map((d: any) => d.playlist.length)).toEqual([2, 2]);
    el.undo();
    expect(JSON.stringify(el.draft)).toBe(before);
  });
});

describe("Seiteneditor: Seite und Kachel gleich aufgebaut", () => {
  it("jedes Seitenfeld kommt genau einmal vor", async () => {
    const { PAGE_LOOK, PAGE_MAIN, PAGE_WHEN } = await import("../src/editor/page-editor");
    const { PAGE_FIELDS } = await import("../src/editor/schemas");
    expect([...PAGE_MAIN, ...PAGE_WHEN, ...PAGE_LOOK].map((f) => f.key).sort()).toEqual(PAGE_FIELDS.map((f) => f.key).sort());
  });

  it("alles zu sehen, erst Inhalt, dann Sichtbarkeit und Darstellung; ein Feld ändern lässt den Rest stehen", async () => {
    const el = document.createElement("af-page-editor") as El;
    const c = config();
    c.pages[0] = { ...c.pages[0], background: { type: "photo" }, show_if: [{ condition: "state", entity: "sun.sun", state: "above_horizon" }], widgets: [{ id: "u", type: "clock", x: 0, y: 0, w: 4, h: 2, options: {} }] } as any;
    Object.assign(el, { hass: full(), config: c, pageId: "a", displayId: "kueche" });
    document.body.append(el);
    await el.updateComplete;
    const parts = () => [...el.renderRoot.querySelectorAll(".inspector > *")].map((x: any) => (x.localName === "af-form" ? "Inhalt" : x.localName === "details" ? x.querySelector("summary").textContent.trim().match(/^(Sichtbarkeit|Darstellung|Antippen)/)![0] : "")).filter(Boolean);
    expect(parts()).toEqual(["Inhalt", "Sichtbarkeit", "Darstellung"]);
    const form = el.renderRoot.querySelector(".inspector > af-form") as El;
    await form.updateComplete;
    expect(form.renderRoot.querySelectorAll(".field").length).toBe(form.fields.filter((f: { when?: (v: object) => boolean }) => !f.when || f.when(form.value)).length);
    const got = vi.fn();
    el.addEventListener("config-changed", (e: Event) => got((e as CustomEvent).detail));
    const before = structuredClone(el.config.pages[0]);
    form.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { ...before, duration: 55 } } }));
    await el.updateComplete;
    expect({ ...el.config.pages[0], ...(got.mock.calls.at(-1)?.[0]?.config ?? got.mock.calls.at(-1)?.[0])?.pages?.[0] }).toMatchObject({ show_if: before.show_if, background: before.background });
    el.widgetId = "u";
    await el.updateComplete;
    expect(parts()).toEqual(["Inhalt", "Sichtbarkeit", "Darstellung", "Antippen"]);
  });
});

describe("Nach der Gegenprüfung", () => {
  it("Wetter, Haushalt und Tagesvorschau zeigen ihre Kachel, nicht nur einen großen Satz", async () => {
    const { farMain } = await import("../src/statement");
    for (const r of all.filter((x) => !x.id.startsWith("fern_"))) expect(farMain(full(), { id: "x", name: "x", ...buildPage(r, full()), show_if: [] } as any)?.type, r.id).toBeUndefined();
  });

  it("die Zeile „Sichtbarkeit“ sagt die Wahrheit und steht offen", async () => {
    const row = async (page: object, entry: object = {}) => {
      const el = document.createElement("af-page-editor") as El;
      const c = config();
      Object.assign(c.pages[0], page);
      Object.assign(c.displays[0].playlist[0], entry);
      Object.assign(el, { hass: full(), config: c, pageId: "a", displayId: "kueche" });
      document.body.append(el);
      await el.updateComplete;
      const d = el.renderRoot.querySelector(".inspector > details") as HTMLDetailsElement;
      return [d.querySelector("small")!.textContent!.replace(/<!--.*?-->|\?lit\$\d+\$/g, "").trim(), d.hasAttribute("open")];
    };
    expect(await row({})).toEqual(["immer", true]);
    expect(await row({ private: true, kids: true })).toEqual(["Für Kinder · Privat", true]);
    expect(await row({ boost_if: [{ condition: "state", entity: "sun.sun", state: "x" }] })).toEqual(["manchmal öfter", true]);
    expect(await row({}, { show_if: [{ condition: "time", after: "05:00", before: "11:00" }] })).toEqual(["auf „Küche“ nur morgens", true]);
  });

  it("Vorschaubilder nehmen keine Berührung an", async () => {
    const el = document.createElement("af-page-wizard") as El;
    Object.assign(el, { hass: full(), config: config(), displayId: "kueche" });
    document.body.append(el);
    await el.updateComplete;
    const previews = [...el.renderRoot.querySelectorAll("af-display")] as HTMLElement[];
    expect(previews.length).toBeGreaterThan(0);
    for (const p of previews) expect(p.closest("[inert]")).toBeTruthy();
  });

  it("Alles ist zu sehen und geordnet: unter Gerät steht jedes Feld genau einmal, mit Überschriften", async () => {
    const { displayFields } = await import("../src/editor/schemas");
    const el = document.createElement("af-form") as El;
    Object.assign(el, { hass: full(), fields: displayFields(config()), value: { id: "k" } });
    document.body.append(el);
    await el.updateComplete;
    const all = el.fields.filter((f: { when?: (v: object) => boolean }) => !f.when || f.when(el.value));
    const shown = () => [...el.renderRoot.querySelectorAll(".field")].map((x) => (x as HTMLElement).dataset.key);
    expect(shown().length).toBe(all.length);
    expect(el.renderRoot.querySelectorAll("h4").length).toBeGreaterThanOrEqual(4);
    // Ein eingestelltes Feld bleibt an seinem Platz – sonst spränge es beim Tippen nach oben
    const before = shown();
    el.value = { id: "k", history_hours: 5, watchdog: { button: "button.x" } };
    await el.updateComplete;
    expect(shown().filter((k) => before.includes(k))).toEqual(before);
  });
});
