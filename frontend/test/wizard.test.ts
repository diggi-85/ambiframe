// Einrichtungsassistent ehrlich: bietet nur an, was es in HA gibt, und wählt Unverfügbares nicht vor
// @vitest-environment happy-dom
import { afterAll, describe, expect, it } from "vitest";
import "../src/editor/wizard";
import type { AmbiframeConfig, Hass } from "../src/types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type W = HTMLElement & Record<string, any>;

const state = (entity_id: string, s: string, attributes: Record<string, unknown> = {}) => [entity_id, { entity_id, state: s, attributes, last_changed: "", last_updated: "" }];
const hass = (...states: ReturnType<typeof state>[]) => ({ states: Object.fromEntries(states), language: "de", callWS: async () => [] }) as unknown as Hass;
const config = (): AmbiframeConfig =>
  ({
    version: 1,
    design: { theme: "ruhig", mode: "dark" },
    photos: {},
    pages: [{ id: "start", name: "Start", duration: 30, background: { type: "none" }, show_if: [], widgets: [] }],
    displays: [{ id: "kueche", name: "Küche", playlist: [{ page: "start" }], night: {}, control: { enabled: true, dashboard: "/", idle: 60 }, events: "all" }],
    events: [],
  }) as unknown as AmbiframeConfig;

async function mount(h: Hass): Promise<W> {
  const el = document.createElement("af-wizard") as W;
  el.hass = h;
  el.config = config();
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}

describe("Assistent: nur, was es gibt", () => {
  it("ohne Klingel ein ehrlicher Satz statt leerem Schalter; Unverfügbares nicht vorausgewählt", async () => {
    const el = await mount(hass(state("binary_sensor.flur_bewegung", "unavailable", { device_class: "motion" }), state("binary_sensor.garten_bewegung", "off", { device_class: "motion" })));
    expect(el.doorbell.on).toBe(false);
    expect(el.motion.entity).toBe("binary_sensor.garten_bewegung");
    el.step = 3; // events
    await el.updateComplete;
    const text = el.shadowRoot!.textContent!;
    expect(text).toContain("Keine Klingel in Home Assistant gefunden");
    expect(text).toContain("(nicht verfügbar)");
  });

  it("Anwesenheit und Raumlicht nur mit passenden Sensoren, von sich aus aus – gewählt landen sie im Display", async () => {
    const leer = await mount(hass());
    leer.step = 5; // device
    await leer.updateComplete;
    expect(leer.shadowRoot!.textContent).not.toContain("Im Raum");

    const el = await mount(hass(state("binary_sensor.kueche_praesenz", "on", { device_class: "occupancy" }), state("sensor.kueche_lux", "120", { device_class: "illuminance" })));
    el.step = 5;
    await el.updateComplete;
    expect(el.shadowRoot!.textContent).toContain("Ruhen, wenn niemand da ist");
    expect(el.build().config.displays[0].presence).toBeUndefined();
    el.presence = "binary_sensor.kueche_praesenz";
    el.lux = "sensor.kueche_lux";
    const d = el.build().config.displays[0];
    expect(d.presence).toEqual({ entities: ["binary_sensor.kueche_praesenz"] });
    expect(d.brightness).toEqual({ entity: "sensor.kueche_lux" });
  });
});

describe("Assistent: füllt aus, was HA schon weiß", () => {
  // Küche mit Melder und Lux, dazu Kalender, Personen, Strom, Warnung – und ein toter Player
  const home = () => {
    const h = hass(
      state("weather.zuhause", "sunny"),
      state("binary_sensor.flur_praesenz", "on", { device_class: "occupancy" }),
      state("binary_sensor.kueche_praesenz", "off", { device_class: "occupancy", friendly_name: "Küche Präsenz" }),
      state("sensor.kueche_lux", "80", { device_class: "illuminance" }),
      state("light.flur", "on"),
      state("light.kueche", "on"),
      state("light.keller", "off"),
      state("calendar.muell", "off"),
      state("calendar.familie", "off", { friendly_name: "Familie" }),
      state("person.a", "home", { friendly_name: "Person A" }),
      state("sensor.pv_leistung", "1200", { device_class: "power" }),
      state("sensor.pv_prognose", "5000", { device_class: "power" }),
      state("binary_sensor.dwd_warnung", "off"),
      state("media_player.bad", "unavailable"),
    ) as Record<string, any>;
    h.areas = { k: { area_id: "k", name: "Küche" }, f: { area_id: "f", name: "Flur" } };
    h.entities = Object.fromEntries(Object.keys(h.states).map((id) => [id, { entity_id: id, area_id: id.includes("kueche") ? "k" : id.includes("flur") ? "f" : null }]));
    return h as unknown as Hass;
  };

  it("Raum gewählt: Name, Profil, Anwesenheit und Raumlicht sind eingestellt", async () => {
    const el = await mount(home());
    el.pickRoom("Küche");
    const d = el.build().config.displays[0];
    expect(d).toMatchObject({ name: "Küche", profile: "kitchen", presence: { entities: ["binary_sensor.kueche_praesenz"] }, brightness: { entity: "sensor.kueche_lux" } });
    // Anderer Raum ohne Lichtsensor: der alte bleibt nicht hängen
    el.pickRoom("Flur");
    expect(el.build().config.displays[0]).toMatchObject({ name: "Flur", profile: "hallway", presence: { entities: ["binary_sensor.flur_praesenz"] } });
    expect(el.build().config.displays[0].brightness).toBeUndefined();
  });

  it("bietet fertige Seiten nur mit passenden Geräten an und füllt sie", async () => {
    const el = await mount(home());
    el.pickRoom("Küche");
    const offered = el.offers().map((o: { id: string }) => o.id);
    expect(offered).toEqual(expect.arrayContaining(["tagesvorschau", "energie", "personen", "mein-zuhause", "news"]));
    // toter Player, keine Kamera, keine KI
    for (const id of ["musik", "kamera", "morgen"]) expect(offered).not.toContain(id);
    expect([...el.extras]).toEqual(expect.arrayContaining(["tagesvorschau", "energie", "personen"]));
    el.extras = new Set([...el.extras, "mein-zuhause"]);
    const { config: c } = el.build();
    const widget = (page: string, id: string) => c.pages.find((p: { id: string }) => p.id === page).widgets.find((w: { id: string }) => w.id === id).options;
    expect(widget("energie", "fluss")).toEqual({ solar: "sensor.pv_leistung" });
    expect(widget("tagesvorschau", "vorschau").calendars).toEqual(["calendar.familie"]);
    expect(widget("mein-zuhause", "geraete").entities[0]).toBe("light.kueche");
    expect(c.displays[0].playlist.map((p: { page: string }) => p.page)).toEqual(expect.arrayContaining(["energie", "personen"]));
    const leer = await mount(hass());
    expect(leer.offers().map((o: { id: string }) => o.id)).toEqual(["news"]);
  });

  it("weitere Momente: eindeutige an, Geschmackssache aus, ohne Auslöser gar nicht", async () => {
    const el = await mount(home());
    el.step = 3;
    await el.updateComplete;
    const text = el.shadowRoot!.textContent!;
    expect(text).toContain("Wetterwarnung");
    expect(text).toContain("Willkommen zuhause");
    expect(text).not.toContain("Musik läuft");
    expect(text).not.toContain("Müll morgen"); // „bin“ in binary_sensor zählt nicht
    expect([...el.moments]).toEqual(["warnung"]);
    expect(el.build().config.events).toEqual([expect.objectContaining({ id: "warnung", entity: "binary_sensor.dwd_warnung", kind: "info" })]);
  });

  it("zeigt am Ende eine echte Vorschau und baut sie nicht bei jedem Zustand neu", async () => {
    const el = await mount(home());
    el.step = 6;
    await el.updateComplete;
    const preview = el.shadowRoot!.querySelector("af-display") as W;
    const before = preview.config;
    el.hass = { ...el.hass };
    await el.updateComplete;
    expect(preview.config).toBe(before);
  });
});

describe("Assistent: Ort vor Stil", () => {
  const photo = { id: "foto", name: "Foto", duration: 30, background: { type: "photo" }, show_if: [], widgets: [] };
  it("das Profil schlägt Stil und Textgröße vor, die eigene Wahl bleibt", async () => {
    const el = await mount(hass());
    el.pickProfile("hallway");
    expect(el.build().config.design.theme).toBe("klartext");
    expect(el.build().config.displays[0].text_size).toBe("large");
    el.step = 1;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll(".grid")[0].querySelectorAll(".choice.pic")).toHaveLength(6);
    expect(el.shadowRoot!.querySelector(".choice.pic")!.textContent).toContain("Vorschlag für");
    (el.shadowRoot!.querySelectorAll(".choice.pic")[2] as HTMLElement).click();
    const mine = el.theme;
    el.pickProfile("kitchen");
    expect(el.theme).toBe(mine);
    el.distance = "normal";
    expect(el.build().config.displays[0].text_size).toBeUndefined();
  });

  it("Escape geht zurück statt zu schließen; der Fortschritt hat Worte", async () => {
    const el = await mount(hass());
    let closed = 0;
    el.addEventListener("wizard-close", () => closed++);
    el.step = 2;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".where")!.textContent).toBe("Schritt 3 von 7: Inhalte");
    el.shadowRoot!.querySelector("dialog")!.dispatchEvent(new Event("cancel", { cancelable: true }));
    expect(el.step).toBe(1);
    el.step = 0;
    el.shadowRoot!.querySelector("dialog")!.dispatchEvent(new Event("cancel", { cancelable: true }));
    expect([el.step, closed]).toEqual([0, 0]);
  });

  it("Fotos: nur das Feld der gewählten Quelle zählt", async () => {
    const el = await mount(hass());
    el.config = { ...config(), pages: [photo] };
    el.photos = { ...el.photos, icloud: "https://example.test/a", google: "https://example.test/b" };
    el.source = "google";
    expect(el.build().config.photos).toMatchObject({ google: "https://example.test/b" });
    expect(el.build().config.photos.icloud).toBeUndefined();
  });

  it("Fotos sind aus, bis man sich dafür entscheidet – und lassen sich wieder abwählen", async () => {
    const el = document.createElement("af-wizard") as W;
    const w = (type: string) => ({ id: type, type, x: 0, y: 0, w: 1, h: 1, options: {} });
    const standby = { ...photo, id: "standby", name: "StandBy", background: { type: "none" }, widgets: ["clock", "date", "weather"].map(w) };
    el.hass = hass();
    el.config = { ...config(), pages: [standby, photo] };
    document.body.appendChild(el);
    await el.updateComplete;
    const list = () => el.build().config.displays[0].playlist.map((p: { page: string }) => p.page);
    expect(el.source).toBe("none");
    expect(list()).toContain("standby");
    expect(list()).not.toContain("foto");
    el.pickSource("samples");
    expect(list()).toContain("foto");
    el.pickProfile("hallway");
    expect(list()).toContain("foto");
    el.pickSource("none");
    expect(list()).not.toContain("foto");
  });

  it("Pixel-Tafel ist nie ungefragt dabei; Namen ohne friendly_name sind lesbar", async () => {
    const el = document.createElement("af-wizard") as W;
    const w = (type: string) => ({ id: type, type, x: 0, y: 0, w: 1, h: 1, options: {} });
    el.hass = hass(state("input_boolean.waschmaschine_keller", "off"));
    el.config = { ...config(), pages: [photo, { ...photo, id: "standby", name: "StandBy", background: { type: "none" }, widgets: ["clock", "date", "weather"].map(w) }, { ...photo, id: "pixel", name: "Pixel", background: { type: "none" }, widgets: ["clock", "date", "weather", "pixel"].map(w) }] };
    document.body.appendChild(el);
    await el.updateComplete;
    expect([...el.pages]).toEqual(["standby"]);
    el.step = 3;
    await el.updateComplete;
    expect(el.shadowRoot!.textContent).toContain("Waschmaschine keller");
  });
});

// Späte Zeitgeber (Foto, Seitenwechsel) zeichnen nicht mehr neu, wenn die Testumgebung weg ist
afterAll(async () => {
  document.body.replaceChildren();
  const display = customElements.get("af-display");
  if (display) display.prototype.requestUpdate = () => undefined;
  await new Promise((r) => setTimeout(r, 50));
});
