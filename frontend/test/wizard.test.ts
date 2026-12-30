// Einrichtungsassistent ehrlich: bietet nur an, was es in HA gibt, und wählt Unverfügbares nicht vor
// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from "vitest";
import "../src/editor/wizard";
import type { AmbiframeConfig, Hass } from "../src/types";

// Node ab Version 25 hat ein eigenes, ohne Datei leeres localStorage, das das der Testumgebung verdeckt
if (typeof globalThis.localStorage === "undefined") {
  const data = new Map<string, string>();
  const storage = {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, String(v)),
    removeItem: (k: string) => void data.delete(k),
    clear: () => data.clear(),
    key: (i: number) => [...data.keys()][i] ?? null,
    get length() {
      return data.size;
    },
  };
  Object.defineProperty(globalThis, "localStorage", { value: storage, configurable: true });
}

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

/** Unterseite von „Passt das so?“ öffnen */
const open = async (el: W, sub = "") => {
  el.go("review", sub);
  await el.updateComplete;
};

beforeEach(() => localStorage.clear());

async function mount(h: Hass, more: Record<string, unknown> = {}): Promise<W> {
  const el = document.createElement("af-wizard") as W;
  el.hass = h;
  el.config = config();
  Object.assign(el, more);
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}

describe("Assistent: nur, was es gibt", () => {
  it("ohne Klingel ein ehrlicher Satz statt leerem Schalter; Unverfügbares nicht vorausgewählt", async () => {
    const el = await mount(hass(state("binary_sensor.flur_bewegung", "unavailable", { device_class: "motion" }), state("binary_sensor.garten_bewegung", "off", { device_class: "motion" })));
    expect(el.doorbell.on).toBe(false);
    expect(el.motion.entity).toBe("binary_sensor.garten_bewegung");
    await open(el, "moments");
    const text = el.shadowRoot!.textContent!;
    expect(text).toContain("Keine Klingel in Home Assistant gefunden");
    el.motion = { ...el.motion, on: true };
    await el.updateComplete;
    expect(el.shadowRoot!.textContent).toContain("(nicht verfügbar)");
  });

  it("Anwesenheit und Raumlicht nur mit passenden Sensoren, von sich aus aus – gewählt landen sie im Display", async () => {
    const leer = await mount(hass());
    await open(leer, "device");
    expect(leer.shadowRoot!.textContent).not.toContain("Im Raum");

    const el = await mount(hass(state("binary_sensor.kueche_praesenz", "on", { device_class: "occupancy" }), state("sensor.kueche_lux", "120", { device_class: "illuminance" })));
    await open(el, "device");
    expect(el.shadowRoot!.textContent).toContain("Ruhen, wenn niemand da ist");
    expect(el.build().config.displays[0].presence).toBeUndefined();
    el.presence = "binary_sensor.kueche_praesenz";
    el.lux = "sensor.kueche_lux";
    const d = el.build().config.displays[0];
    expect(d.presence).toEqual({ entities: ["binary_sensor.kueche_praesenz"], idle: "dim" });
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

  it("Raum gewählt: Name und Profil sind eingestellt – abgedunkelt wird nur auf Wunsch", async () => {
    const el = await mount(home());
    el.pickRoom("Küche");
    const d = el.build().config.displays[0];
    expect(d).toMatchObject({ name: "Küche", profile: "kitchen" });
    expect(d.presence).toBeUndefined();
    expect(d.brightness).toBeUndefined();
    // Von Hand gewählte Sensoren gehören zum Raum: im nächsten bleibt nichts hängen
    el.presence = "binary_sensor.kueche_praesenz";
    el.lux = "sensor.kueche_lux";
    el.pickRoom("Flur");
    expect(el.build().config.displays[0]).toMatchObject({ name: "Flur", profile: "hallway" });
    expect(el.build().config.displays[0].presence).toBeUndefined();
    expect(el.build().config.displays[0].brightness).toBeUndefined();
  });

  it("„Was darf man hier?“: Bedienen bringt den Raum mit, „eigene Schalter“ lässt keinen alten Wert stehen", async () => {
    const h = home() as Hass & { areas: Record<string, { area_id: string; name: string }> };
    const areas = h.areas;
    const el = await mount(h);
    el.config.displays[0].touch = "details";
    el.pickRoom("Küche");
    expect(el.build().config.displays[0].touch).toBe("details");
    expect(el.build().config.rooms).toBeUndefined();
    el.touch = "control";
    const c = el.build().config;
    const id = Object.values(areas).find((a) => a.name === "Küche")!.area_id;
    expect([c.displays[0].touch, c.displays[0].room, c.rooms.map((r: { id: string }) => r.id)]).toEqual(["control", id, [id]]);
    expect("voice" in c.displays[0]).toBe(false);
    el.voice = true;
    expect(el.build().config.displays[0].voice).toEqual({ enabled: true });
    expect(el.build().config.voice_pages).toBe(true); // „Zeig mir das Wetter“ gehört dazu
    el.touch = "details";
    expect("voice" in el.build().config.displays[0]).toBe(false);
    el.touch = undefined;
    expect("touch" in el.build().config.displays[0]).toBe(false);
    await open(el, "device");
    expect(el.shadowRoot!.querySelectorAll(".touch .choice").length).toBe(4);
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
    await open(el, "moments");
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
    await open(el);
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
    el.step = "style";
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

  it("Bewegter Hintergrund: von sich aus aus, passend zum Stil oder frei gewählt, in drei Stärken", async () => {
    const el = await mount(hass());
    el.go("style");
    el.theme = "eink";
    await el.updateComplete;
    const box = () => [...el.shadowRoot!.querySelectorAll("label.check")].find((x) => x.textContent!.includes("Bewegter Hintergrund"))?.querySelector("input");
    expect(box()).toBeUndefined();
    el.theme = "swiss";
    await el.updateComplete;
    expect(el.build().config.design.ambient).toBeUndefined();
    box()!.click();
    await el.updateComplete;
    expect(el.build().config.design.ambient).toEqual({ type: "scene", strength: 1 });
    (el.shadowRoot!.querySelectorAll(".strength button")[2] as HTMLElement).click();
    [...el.shadowRoot!.querySelectorAll<HTMLElement>("button.scn")].find((x) => x.textContent!.includes("Tuschekreis"))!.click();
    expect(el.build().config.design.ambient).toEqual({ type: "enso", strength: 3 });
  });

  it("Escape geht zurück statt zu schließen; der Fortschritt hat Worte", async () => {
    const el = await mount(hass());
    let closed = 0;
    el.addEventListener("wizard-close", () => closed++);
    const esc = () => el.shadowRoot!.querySelector("dialog")!.dispatchEvent(new Event("cancel", { cancelable: true }));
    await open(el, "pages");
    expect(el.shadowRoot!.querySelector(".where")!.textContent).toBe("Schritt 4 von 5: Überblick");
    esc();
    expect([el.step, el.sub]).toEqual(["review", ""]);
    esc();
    expect(el.step).toBe("style");
    el.step = "welcome";
    esc(); // ganz vorn: schließen, die Antworten bleiben gemerkt
    expect([el.step, closed]).toEqual(["welcome", 1]);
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
    await open(el, "moments");
    expect(el.shadowRoot!.textContent).toContain("Waschmaschine keller");
  });
});

describe("Assistent: speichern, verbinden, weitermachen", () => {
  const rooms = (...names: string[]) => {
    const h = hass(state("light.a", "on"), state("light.b", "on")) as Record<string, any>;
    h.areas = Object.fromEntries(names.map((name, i) => [`r${i}`, { area_id: `r${i}`, name }]));
    h.entities = Object.fromEntries(names.map((_, i) => [`light.${"ab"[i]}`, { entity_id: `light.${"ab"[i]}`, area_id: `r${i}` }]));
    return h as unknown as Hass;
  };

  it("speichert erst, verbindet dann – und baut danach nichts mehr neu", async () => {
    const saved: AmbiframeConfig[] = [];
    const el = await mount(rooms("Küche", "Flur"), { mode: "display", save: async (c: AmbiframeConfig) => (saved.push(structuredClone(c)), "") });
    el.pickRoom("Flur");
    await el.store();
    expect([el.step, saved.length, saved[0].displays.length]).toEqual(["connect", 1, 2]);
    // Der gespeicherte Stand kommt zurück: kein drittes Display, kein zweites Speichern
    el.config = structuredClone(saved[0]);
    await el.updateComplete;
    expect((el.shadowRoot!.querySelector("af-display") as W).config.displays).toHaveLength(2);
    const connect = el.shadowRoot!.querySelector("af-connect") as W;
    expect([connect.name, connect.displayId]).toEqual(["Flur", saved[0].displays[1].id]);
    let done: unknown;
    el.addEventListener("wizard-done", (e: Event) => (done = (e as CustomEvent).detail));
    el.back(); // Escape: kein Weg zurück in alte Antworten, sondern fertig
    expect(done).toEqual({ displayId: saved[0].displays[1].id, linked: false });
    expect(saved).toHaveLength(1);
  });

  it("scheitert das Speichern, bleibt der Überblick mit dem Grund stehen", async () => {
    const el = await mount(hass(), { save: async () => "Speichern fehlgeschlagen: kaputt" });
    await open(el);
    await el.store();
    await el.updateComplete;
    expect([el.step, el.saved]).toEqual(["review", undefined]);
    expect(el.shadowRoot!.querySelector("[role=alert]")!.textContent).toContain("kaputt");
  });

  it("weiteres Display: alles andere bleibt, wie es ist – ein eigener Stil gilt nur dort", async () => {
    const el = await mount(rooms("Küche", "Flur"), { mode: "display" });
    const before = config();
    el.pickRoom("Küche");
    const same = el.build().config;
    expect(same.displays[1].name).toBe("Küche 2");
    expect(same.displays[1].theme).toBeUndefined();
    el.themePicked = true;
    el.theme = "bauhaus";
    const c = el.build().config;
    expect(c.displays[1].theme).toBe("bauhaus");
    expect([c.design, c.photos, c.events, c.displays[0]]).toEqual([before.design, before.photos, before.events, before.displays[0]]);
    await open(el);
    const text = el.shadowRoot!.textContent!;
    expect(text).toContain("gelten für alle Displays");
    expect(el.shadowRoot!.querySelector("[data-part=moments]")).toBeNull();
  });

  it("Laufband: aus, bis man es wählt; die übrigen Einstellungen des Bands bleiben", async () => {
    const el = await mount(hass());
    expect(el.build().config.design).not.toHaveProperty("news_band"); // nichts gewählt = nichts eingetragen
    await open(el, "ticker");
    const choice = (n: number) => (el.shadowRoot!.querySelectorAll(".choice")[n] as HTMLElement).click();
    choice(1);
    expect(el.build().config.design.news_band).toEqual({ enabled: true, flow: "fade" });
    choice(2);
    expect(JSON.parse(JSON.stringify(el.build().config.design.news_band))).toEqual({ enabled: true });
    el.config = { ...el.config, design: { ...el.config.design, news_band: { enabled: true, feeds: [{ value: "bbc" }], flow: "fade" } } };
    choice(0);
    expect(el.build().config.design.news_band).toEqual({ enabled: false, feeds: [{ value: "bbc" }], flow: "fade" });
  });

  it("ein Display namens „Ambiframe“ bekommt nicht die Kennung des Hauptgeräts in HA", async () => {
    const el = await mount(hass(), { mode: "display" });
    el.name = "Ambiframe";
    expect(el.build().config.displays.at(-1)).toMatchObject({ id: "ambiframe_2", name: "Ambiframe" });
  });

  it("ein Raum ohne bekannte Vorgabe übernimmt nicht die des vorherigen", async () => {
    const el = await mount(rooms("Schlafzimmer", "Werkstatt"));
    el.pickRoom("Schlafzimmer");
    expect(el.profileId).toBe("bedroom");
    el.pickRoom("Werkstatt");
    expect(el.profileId).toBe("kitchen");
  });

  it("Fernseher: eigene Vorgabe ohne Bedienung; zurück auf Tablet gilt wieder der Raum", async () => {
    const el = await mount(rooms("Flur"));
    el.pickRoom("Flur");
    el.pickDevice("tv");
    expect(el.build().config.displays[0]).toMatchObject({ profile: "tv", name: "Flur", control: { enabled: false } });
    el.pickDevice("ipad");
    expect(el.profileId).toBe("hallway");
  });

  it("ein selbst getippter Name bleibt, egal was man danach antippt", async () => {
    const el = await mount(hass());
    el.step = "place";
    await el.updateComplete;
    const input = el.shadowRoot!.querySelector(".field input") as HTMLInputElement;
    input.value = "Flur oben";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    [...el.shadowRoot!.querySelectorAll(".choice")].filter((x) => /Schlafzimmer|Fernseher/.test(x.querySelector("b")!.textContent!)).forEach((x) => (x as HTMLElement).click());
    expect([el.device, el.name]).toEqual(["tv", "Flur oben"]);
  });

  it("Bildschirmschoner gibt es nur am Tablet – beim Wechsel aufs iPad bleibt er nicht heimlich stehen", async () => {
    const el = await mount(rooms("Flur"));
    el.pickRoom("Flur");
    el.control = "screensaver";
    el.pickDevice("ipad");
    expect(el.build().config.displays[0].control.mode).not.toBe("screensaver");
  });

  it("offene Studio-Änderungen werden vor dem Speichern genannt", async () => {
    const el = await mount(hass(), { unsaved: true });
    await open(el);
    expect(el.shadowRoot!.textContent).toContain("werden mitgespeichert");
  });

  it("weitermachen: „Nur eigene Schalter“ bleibt gewählt", async () => {
    const el = await mount(rooms("Küche"));
    el.pickRoom("Küche");
    el.config.displays[0].touch = "details";
    el.touch = undefined;
    el.go("review");
    await el.updateComplete;
    el.remove();
    const again = await mount(rooms("Küche"));
    expect([again.step, again.touch]).toEqual(["review", undefined]);
  });

  it("ohne Räume in Home Assistant geht es trotzdem gleich weiter", async () => {
    const el = await mount(hass());
    el.step = "place";
    await el.updateComplete;
    expect(el.name).toBe("Küche");
    expect((el.shadowRoot!.querySelector("footer .primary") as HTMLButtonElement).disabled).toBe(false);
  });

  it("Klingel heißt Klingel: „Monitoring“ und „Building“ zählen nicht", async () => {
    const no = await mount(hass(state("binary_sensor.server_monitoring", "on"), state("binary_sensor.building_alarm", "off")));
    expect(no.doorbell.entity).toBe("");
    const yes = await mount(hass(state("binary_sensor.front_door_ding", "off")));
    expect(yes.doorbell.entity).toBe("binary_sensor.front_door_ding");
  });

  it("Tür und Akku der Waschmaschine melden nicht „fertig“", async () => {
    const el = await mount(hass(state("binary_sensor.waschmaschine_tuer", "off", { device_class: "door" }), state("binary_sensor.waschmaschine_laeuft", "off", { device_class: "running" })));
    await open(el, "moments");
    expect([...el.shadowRoot!.querySelectorAll(".check")].filter((x) => /waschmaschine/i.test(x.textContent!))).toHaveLength(1);
  });

  it("geschlossen heißt gemerkt – ohne Fotolink, ohne Gelöschtes; „Von vorn“ räumt auf", async () => {
    const el = await mount(rooms("Küche", "Flur"));
    el.pickRoom("Flur");
    el.photos = { ...el.photos, icloud: "https://example.test/geheim" };
    el.motion = { ...el.motion, on: true, entity: "binary_sensor.weg" };
    el.go("style");
    await el.updateComplete;
    el.remove();
    expect(JSON.stringify(localStorage)).not.toContain("geheim");
    const again = await mount(rooms("Küche", "Flur"));
    expect([again.step, again.name, again.resumed]).toEqual(["style", "Flur", true]);
    expect(again.motion).toMatchObject({ on: false, entity: "" });
    // Raum gelöscht: zurück zur Ortswahl
    again.remove();
    const gone = await mount(rooms("Küche"));
    expect([gone.step, gone.room]).toEqual(["place", ""]);
    gone.restart();
    await gone.updateComplete;
    expect([gone.step, gone.resumed, gone.name]).toEqual(["welcome", false, ""]);
  });
});

describe("Verbinden", () => {
  const connect = async (online: () => boolean, more: Record<string, unknown> = {}) => {
    const calls: Record<string, any>[] = [];
    const el = document.createElement("af-connect") as W;
    Object.assign(el, { displayId: "kueche", name: "Küche", kind: "tablet", live: true, ...more });
    el.hass = { language: "de", states: {}, callWS: async (m: Record<string, unknown>) => (calls.push(m), m.type === "ambiframe/displays/status" ? { kueche: { online: online(), clients: online() ? [{ name: "Tablet" }] : [] } } : {}) };
    let connected = 0;
    el.addEventListener("connected", () => connected++);
    document.body.appendChild(el);
    await vi.advanceTimersByTimeAsync(0);
    return { el, calls, count: () => connected, tests: () => calls.filter((c) => c.type === "ambiframe/display/test") };
  };
  const timers = async (run: () => Promise<void>) => {
    vi.useFakeTimers();
    try {
      await run();
    } finally {
      vi.useRealTimers();
    }
  };

  it("wartet, erkennt das Gerät und begrüßt es einmal – ohne Ton", () =>
    timers(async () => {
      let on = false;
      const { el, count, tests } = await connect(() => on);
      expect(el.shadowRoot!.textContent).toContain("Warte auf");
      on = true;
      await vi.advanceTimersByTimeAsync(20000);
      expect(el.shadowRoot!.textContent).toContain("ist verbunden");
      expect([count(), tests().length]).toEqual([1, 1]);
      expect(tests()[0].event.sound).toBeUndefined();
      el.remove();
    }));

  it("schon verbunden: kein Gruß; geschlossen: keine Abfragen mehr", () =>
    timers(async () => {
      const { el, calls, count, tests } = await connect(() => true);
      await vi.advanceTimersByTimeAsync(10000);
      expect([count(), tests().length]).toEqual([1, 0]);
      el.remove();
      const n = calls.length;
      await vi.advanceTimersByTimeAsync(10000);
      expect(calls.length).toBe(n);
    }));

  it("nach zwei Minuten geht die Hilfe von selbst auf", () =>
    timers(async () => {
      const { el } = await connect(() => false);
      const help = () => (el.shadowRoot!.querySelector("details") as HTMLDetailsElement).open;
      expect(help()).toBe(false);
      await vi.advanceTimersByTimeAsync(121000);
      expect(help()).toBe(true);
      el.remove();
    }));
});
