// @vitest-environment happy-dom
// Studio (Prototyp): liest die bestehende Konfiguration, ändert nur das Gewählte und speichert im bisherigen Format
import { SCENES } from "../src/scenes";
import { t } from "../src/i18n";
import { describe, expect, it, vi } from "vitest";
import { PALETTES } from "../src/styles";

if (typeof globalThis.localStorage === "undefined") {
  const data = new Map<string, string>();
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, String(v)), removeItem: (k: string) => void data.delete(k) },
  });
}
(globalThis as Record<string, unknown>).__WB_VERSION__ = "test";

const config = () => ({
  version: 1,
  design: { theme: "ruhig", evening: "sun" },
  photos: { folder: "", bing: false, credit: true },
  displays: [
    { id: "kueche", name: "Küche", playlist: [{ page: "a" }, { page: "b" }], control: { enabled: false, dashboard: "", idle: 60 }, events: "all" },
    { id: "flur", name: "Flur", playlist: [{ page: "a" }], control: { enabled: false, dashboard: "", idle: 60 }, events: "all" },
  ],
  pages: [
    { id: "a", name: "A", duration: 30, background: { type: "none" }, palette: "normal", widgets: [] },
    { id: "b", name: "B", duration: 30, background: { type: "none" }, palette: "normal", widgets: [] },
  ],
  events: [
    { id: "klingel", kind: "alarm", entity: "binary_sensor.klingel", to: "on", title: "Klingel", enabled: true },
    { id: "musik", kind: "media", entities: ["media_player.kueche"], enabled: true, title: "" },
  ],
  sounds: [],
});

describe("Studio", () => {
  it("arbeitet mit der bestehenden Konfiguration und speichert nur, was geändert wurde", async () => {
    await import("../src/panel/studio");
    const saved: unknown[] = [];
    const hass = {
      states: {},
      callWS: vi.fn(async (msg: { type: string; config?: unknown }) => {
        if (msg.type === "ambiframe/config") return config();
        if (msg.type === "ambiframe/config/save") saved.push(msg.config);
        return {};
      }),
      connection: { subscribeMessage: vi.fn() },
      callService: vi.fn(),
    };
    const el = document.createElement("ambiframe-studio") as HTMLElement & Record<string, any>;
    el.hass = hass;
    document.body.append(el);
    await vi.waitFor(() => expect(el.draft).toBeTruthy());
    await el.updateComplete;
    // Übersicht: „Alle Displays“ und beide Displays
    expect(el.shadowRoot!.querySelector(".allcard")).toBeTruthy();
    expect(el.shadowRoot!.querySelectorAll(".dcard").length).toBe(2);

    // Eigener Stil für die Küche, global unverändert
    el.openDisplay("kueche");
    el.setTop("theme", "boho");
    // Moment „Musik“ nur auf diesem Display aus
    el.toggleEvent("musik", false);
    // „Alle Displays“: Atmosphäre für alle
    el.openDisplay("__all");
    el.setDesign("ambient", { type: "snow" });
    await el.save();

    const out = saved[0] as ReturnType<typeof config>;
    const before = config();
    expect(out.displays[0]).toMatchObject({ theme: "boho", events: ["klingel"] });
    expect(out.displays[1]).toEqual(before.displays[1]);
    expect(out.design).toMatchObject({ theme: "ruhig", ambient: { type: "snow" } });
    expect(out.pages).toEqual(before.pages);
    expect(out.events).toEqual(before.events);
    el.remove();
  });

  it("hat unter den Momenten die Tonbibliothek „Eigene Töne“", async () => {
    await import("../src/panel/studio");
    const hass = {
      states: {},
      callWS: vi.fn(async (msg: { type: string }) => (msg.type === "ambiframe/config" ? config() : {})),
      connection: { subscribeMessage: vi.fn() },
      callService: vi.fn(),
    };
    const el = document.createElement("ambiframe-studio") as HTMLElement & Record<string, any>;
    el.hass = hass;
    document.body.append(el);
    await vi.waitFor(() => expect(el.draft).toBeTruthy());
    el.openDisplay("kueche");
    el.step = "momente";
    await el.updateComplete;
    const lib = el.shadowRoot!.querySelector("af-sound-library") as HTMLElement & { updateComplete: Promise<unknown> };
    expect(lib).toBeTruthy();
    await lib.updateComplete;
    // „+ Ton hinzufügen“ landet in der Konfiguration
    [...lib.shadowRoot!.querySelectorAll("button")].at(-1)!.click();
    expect(el.draft.sounds).toHaveLength(1);
    expect(el.draft.sounds[0]).toMatchObject({ id: "ton", url: "" });
    el.remove();
  });
});

describe("Studio: Seiteneditor und Rückgängig", () => {
  it("gestaltet eine Seite im Studio, macht Änderungen rückgängig und wiederholt sie", async () => {
    await import("../src/panel/studio");
    const hass = {
      states: {},
      callWS: vi.fn(async (msg: { type: string }) => (msg.type === "ambiframe/config" ? config() : {})),
      connection: { subscribeMessage: vi.fn() },
      callService: vi.fn(),
    };
    const el = document.createElement("ambiframe-studio") as HTMLElement & Record<string, any>;
    el.hass = hass;
    document.body.append(el);
    await vi.waitFor(() => expect(el.draft).toBeTruthy());
    el.openDisplay("kueche");
    el.step = "inhalte";
    el.openPage("a");
    await el.updateComplete;
    const editor = el.shadowRoot!.querySelector("af-page-editor") as HTMLElement & Record<string, any>;
    expect(editor).toBeTruthy();
    expect(editor.pageId).toBe("a");
    await editor.updateComplete;
    // Widget hinzufügen wie über die Leiste – landet im Entwurf des Studios
    editor.addWidget("clock");
    expect(el.draft.pages[0].widgets).toHaveLength(1);
    expect(el.dirty).toBe(true);
    el.undo();
    expect(el.draft.pages[0].widgets).toHaveLength(0);
    expect(el.dirty).toBe(false);
    el.redo();
    expect(el.draft.pages[0].widgets).toHaveLength(1);
    // Während des Speicherns weiter geändert: das bleibt offen, bis man noch einmal speichert
    const saving = el.save();
    editor.addWidget("clock");
    await saving;
    expect(el.dirty).toBe(true);
    await el.save();
    expect(el.dirty).toBe(false);
    // Zurück an die Stelle, von der man kam
    el.view = el.backView;
    expect(el.view).toBe("display");
    el.remove();
  });
});

describe("Studio: Momente ohne Auslöser", () => {
  it("erkennt fehlende Auslöser und schlägt passende vor", async () => {
    const { needsTrigger } = await import("../src/panel/studio");
    const { guessTrigger } = await import("../src/editor/suggest");
    expect(needsTrigger({ id: "w", kind: "info", enabled: true, title: "" } as never)).toBe(true);
    expect(needsTrigger({ id: "m", kind: "media", entities: [], enabled: true, title: "" } as never)).toBe(true);
    expect(needsTrigger({ id: "k", kind: "alarm", entity: "binary_sensor.x", enabled: true, title: "" } as never)).toBe(false);
    const hass = {
      states: Object.fromEntries(
        ["binary_sensor.nina_warning_musterstadt_1", "binary_sensor.haustuer_klingel", "media_player.kueche", "media_player.bad", "camera.haustuer"].map((id) => [id, { entity_id: id, state: "off", attributes: {} }]),
      ),
    } as never;
    expect(guessTrigger(hass, "warnung").entity).toBe("binary_sensor.nina_warning_musterstadt_1");
    expect(guessTrigger(hass, "klingel")).toMatchObject({ entity: "binary_sensor.haustuer_klingel", camera: "camera.haustuer" });
    expect(guessTrigger(hass, "musik").entities).toEqual(["media_player.kueche", "media_player.bad"]);
    expect(guessTrigger(hass, "geburtstag").entity).toBeUndefined();
  });

  it("speichert nicht, solange ein Auslöser fehlt, und zeigt den Moment", async () => {
    await import("../src/panel/studio");
    const saved: unknown[] = [];
    const hass = {
      states: {},
      callWS: vi.fn(async (msg: { type: string; config?: unknown }) => {
        if (msg.type === "ambiframe/config") return config();
        if (msg.type === "ambiframe/config/save") saved.push(msg.config);
        return {};
      }),
      connection: { subscribeMessage: vi.fn() },
    };
    vi.stubGlobal("alert", vi.fn());
    const el = document.createElement("ambiframe-studio") as HTMLElement & Record<string, any>;
    el.hass = hass;
    document.body.append(el);
    await vi.waitFor(() => expect(el.draft).toBeTruthy());
    el.openDisplay("__all");
    el.mutate((c: { events: unknown[] }) => c.events.push({ id: "warnung", name: "Wetterwarnung", enabled: true, kind: "info", to: "on", title: "Wetterwarnung", where: "" }));
    await el.save();
    expect(saved).toHaveLength(0);
    expect(el.step).toBe("momente");
    expect(el.openEvent).toBe("warnung");
    el.remove();
    vi.unstubAllGlobals();
  });

});

describe("Studio: Farben", () => {
  it("Farben: Paletten als Bilder, „Folgt von selbst“ und eigene Farbe – gleiche Werte wie bisher", async () => {
    await import("../src/panel/studio");
    const hass = {
      language: "de",
      states: {},
      callWS: vi.fn(async (msg: { type: string }) => (msg.type === "ambiframe/config" ? config() : {})),
      connection: { subscribeMessage: vi.fn() },
      callService: vi.fn(),
    };
    const el = document.createElement("ambiframe-studio") as HTMLElement & Record<string, any>;
    el.hass = hass;
    document.body.append(el);
    await vi.waitFor(() => expect(el.draft).toBeTruthy());
    el.openDisplay("__all");
    el.step = "aussehen";
    el.openFolds.add("look:color");
    el.requestUpdate();
    await el.updateComplete;
    const root = el.shadowRoot!;
    const cards = (row: string) => [...root.querySelectorAll<HTMLButtonElement>(`.${row} .pal`)];
    const named = (row: string, name: string) => cards(row).find((b) => [...b.children].find((x) => x.tagName === "B")!.textContent === name)!;
    const on = (row: string) => cards(row).filter((b) => b.classList.contains("on")).map((b) => [...b.children].find((x) => x.tagName === "B")!.textContent);
    // „Farben des Stils“, „Eigene Farbe“, dann alle Paletten in Gruppen – jede als Bild
    expect(cards("palettes")).toHaveLength(2 + Object.keys(PALETTES).length);
    expect(cards("palettes").every((b) => b.querySelector(".sthumb"))).toBe(true);
    named("palettes", "Nordisch").click();
    expect(el.draft.design.palette).toBe("nordisch");
    // Tagesverlauf ist weiter ein Wert der Palette und ersetzt sie; noch einmal nimmt ihn zurück
    named("auto-colors", "Tagesverlauf").click();
    await el.updateComplete;
    expect(el.draft.design.palette).toBe("tagesverlauf");
    expect(on("palettes")).toEqual([]);
    expect(on("auto-colors")).toEqual(["Tagesverlauf"]);
    named("auto-colors", "Cover").click();
    expect(el.draft.design).toMatchObject({ palette: "tagesverlauf", cover_colors: true });
    named("palettes", "Farben des Stils").click();
    expect(el.draft.design.palette).toBeUndefined();
    expect(el.draft.design.cover_colors).toBe(true);
    // Foto-Farben: eigener Schalter, unabhängig von der Palette
    await el.updateComplete;
    named("auto-colors", "Foto").click();
    expect(el.draft.design.photo_colors).toBe(true);
    // Eigene Farbe: ein Ton für den ganzen Stil
    named("palettes", "Eigene Farbe").click();
    await el.updateComplete;
    expect(el.draft.design).toMatchObject({ palette: "eigen", tone: expect.stringMatching(/^#[0-9a-f]{6}$/) });
    expect(on("palettes")).toEqual(["Eigene Farbe"]);
    expect(root.querySelector('.tone input[type="color"]')).toBeTruthy();
    // Maus über einer Palette: nur ansehen, nichts übernehmen
    named("palettes", "Ozean").dispatchEvent(new MouseEvent("mouseenter"));
    expect(el.previewConfig().design).toMatchObject({ palette: "ozean", cover_colors: false });
    expect(el.draft.design.palette).toBe("eigen");
    named("palettes", "Ozean").dispatchEvent(new MouseEvent("mouseleave"));
    // Ein Display darf „wie entworfen“ bleiben, auch wenn alle anderen eine Palette haben
    el.openDisplay(el.draft.displays[0].id);
    el.step = "aussehen";
    await el.updateComplete;
    named("palettes", "Farben des Stils").click();
    await el.updateComplete;
    expect(el.draft.displays[0].design.palette).toBe("stil");
    expect(el.draft.design.palette).toBe("eigen");
    expect(on("palettes")).toEqual(["Farben des Stils"]);
    el.remove();
  });
});

describe("Studio: Bewegung auf einem Display", () => {
  it("zeigt Fotos, Momente und Seiten direkt dort – eine Änderung ändert den gemeinsamen Wert", async () => {
    await import("../src/panel/studio");
    const hass = {
      states: {},
      callWS: vi.fn(async (msg: { type: string }) => (msg.type === "ambiframe/config" ? config() : {})),
      connection: { subscribeMessage: vi.fn() },
      callService: vi.fn(),
    };
    const el = document.createElement("ambiframe-studio") as HTMLElement & Record<string, any>;
    el.hass = hass;
    document.body.append(el);
    await vi.waitFor(() => expect(el.draft).toBeTruthy());
    el.openDisplay("kueche");
    el.step = "bewegung";
    await el.updateComplete;
    const folds = [...el.shadowRoot!.querySelectorAll("details.fold")];
    const title = (x: Element) => x.querySelector("summary b")!.textContent!.replace(/<!--.*?-->|\?lit\$\d+\$/g, "").trim();
    // Alle Einstellungen stehen offen; zu sind nur Listen, die sie je Seite oder Moment wiederholen
    const de = (x: Element) => [t("Je Moment"), t("Seiten und Kacheln"), t("Alle bewegten Bilder")].includes(title(x));
    expect(folds.filter((x) => !x.hasAttribute("open")).every(de)).toBe(true);
    const fold = folds.find((x) => title(x) === t("Momente erscheinen"))!;
    const form = fold.querySelector("af-form")! as HTMLElement & { value: any };
    form.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { ...form.value, design: { ...form.value.design, moments: { enter: "fade" } } } } }));
    expect(el.draft.design.moments).toEqual({ enter: "fade" });
    expect(el.draft.displays[0]).toEqual(config().displays[0]);
    // Bewegte Bilder: Galerie, „passend zum Stil“ vorn, Stärke als drei Knöpfe – gilt für dieses Display
    const text = (x: Element) => x.textContent!.replace(/\s+/g, " ").trim();
    const tiles = () => [...el.shadowRoot!.querySelectorAll<HTMLElement>("button.scn")];
    const design = () => el.draft.displays[0].design.ambient;
    expect(tiles()).toHaveLength(2); // Signatur und passend zum Stil; die Galerie wird erst beim Aufklappen gezeichnet
    tiles()[1].click();
    await el.updateComplete;
    expect(design()).toEqual({ type: "scene" });
    [...el.shadowRoot!.querySelectorAll<HTMLElement>(".seg button")].find((x) => text(x) === t("deutlich"))!.click();
    await el.updateComplete;
    expect(design()).toEqual({ type: "scene", strength: 3 });
    el.openFolds.add("look:scenes");
    el.requestUpdate();
    await el.updateComplete;
    expect(tiles()).toHaveLength(2 + Object.keys(SCENES).length);
    tiles().find((x) => text(x).startsWith(t(SCENES.gauge[0])))!.click();
    await el.updateComplete;
    expect(design()).toEqual({ type: "gauge", strength: 3 });
    // Aus und wieder an: dieselbe Animation kommt zurück
    for (const type of ["none", "gauge"]) {
      el.shadowRoot!.querySelector<HTMLInputElement>(".bg-life input")!.click();
      await el.updateComplete;
      expect(design()).toEqual({ type, strength: 3 });
    }
    // das gewählte steht jetzt oben dabei und bleibt beim Wechsel des Stils
    el.mutateDisplay((d: any) => (d.theme = "sternkarte"));
    await el.updateComplete;
    expect(tiles()[2].classList.contains("on")).toBe(true);
    // die Suche findet es, und die Vorschau zeigt dafür eine Seite, auf der man es sieht – keine Fotoseite
    el.settingQuery = t("Papierschnitt");
    expect(el.settingMatches()[0]).toMatchObject({ step: "bewegung", key: "ambient" });
    el.settingQuery = "";
    el.mutate((c: any) => {
      c.pages = [{ id: "f", name: "F", duration: 30, background: { type: "photo" }, widgets: [] }, { id: "w", name: "W", duration: 30, widgets: [{ id: "x", type: "clock", x: 1, y: 1, w: 4, h: 2 }] }];
      c.displays[0].playlist = [{ page: "f" }, { page: "w" }];
    });
    el.goStep("bewegung");
    expect(el.currentPage()).toBe("w");
    // E-Ink bewegt sich nie: nichts zum Aussuchen
    el.mutateDisplay((d: any) => (d.theme = "eink"));
    await el.updateComplete;
    expect(tiles()).toHaveLength(0);
    el.remove();
  });
});
