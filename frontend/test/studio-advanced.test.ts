// @vitest-environment happy-dom
// Studio: YAML, eigene Stile, Hinweise „Zeigen“, Rückgängig-Schritte, Tastenkürzel
import { starDone, starHint } from "../src/panel/star-hint";
import { describe, expect, it, vi } from "vitest";
import { dump } from "js-yaml";
import { dashboardEdit } from "../src/editor/schemas";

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
  design: { theme: "ruhig" },
  photos: { folder: "", placeholder: "samples", credit: true },
  displays: [{ id: "kueche", name: "Küche", playlist: [{ page: "a" }], control: { enabled: false, dashboard: "", idle: 60 }, events: "all" }],
  pages: [{ id: "a", name: "A", duration: 30, background: { type: "none" }, palette: "normal", widgets: [] }],
  events: [{ id: "klingel", kind: "alarm", entity: "binary_sensor.klingel", to: "on", title: "Klingel", enabled: true }],
});

type El = HTMLElement & Record<string, any>;
const mount = async () => {
  await import("../src/panel/studio");
  const saved: unknown[] = [];
  const el = document.createElement("ambiframe-studio") as El;
  el.hass = {
    language: "de",
    states: {},
    callWS: vi.fn(async (msg: { type: string; config?: unknown }) => {
      if (msg.type === "ambiframe/config") return config();
      if (msg.type === "ambiframe/config/save") saved.push(msg.config);
      return {};
    }),
    connection: { subscribeMessage: vi.fn() },
    callService: vi.fn(),
  };
  document.body.append(el);
  await vi.waitFor(() => expect(el.draft).toBeTruthy());
  return { el, saved };
};

// Der erste Test lädt das ganze Studio – unter Last dauert das länger als 5 s
vi.setConfig({ testTimeout: 20_000 });

describe("Studio: YAML", () => {
  it("übernimmt gültiges YAML in den Entwurf, ohne zu speichern", async () => {
    const { el, saved } = await mount();
    el.yaml = dump({ ...config(), design: { theme: "editorial" } });
    el.openDisplay("__all");
    el.step = "technik";
    await el.updateComplete;
    const btn = [...el.shadowRoot!.querySelectorAll("button")].find((b: HTMLButtonElement) => b.textContent!.includes("In den Entwurf übernehmen")) as HTMLButtonElement;
    btn.click();
    expect(el.draft.design.theme).toBe("editorial");
    expect(el.dirty).toBe(true);
    expect(saved).toEqual([]);
  });

  it("lehnt YAML ab, das keine Ambiframe-Konfiguration ist, und lässt den Entwurf unverändert", async () => {
    const { el } = await mount();
    const before = JSON.stringify(el.draft);
    el.yaml = "nur: text";
    el.openDisplay("__all");
    el.step = "technik";
    await el.updateComplete;
    ([...el.shadowRoot!.querySelectorAll("button")].find((b: HTMLButtonElement) => b.textContent!.includes("In den Entwurf übernehmen")) as HTMLButtonElement).click();
    expect(JSON.stringify(el.draft)).toBe(before);
    expect(el.note.kind).toBe("error");
  });
});

describe("Studio: Rückgängig", () => {
  it("fasst aufeinanderfolgende Eingaben im selben Formular zu einem Schritt zusammen", async () => {
    const { el } = await mount();
    el.formKey = "form-name";
    el.mutateDisplay((d: { name: string }) => (d.name = "K"));
    el.mutateDisplay((d: { name: string }) => (d.name = "Kü"));
    el.formKey = "";
    el.undo();
    expect(el.draft.displays[0].name).toBe("Küche");
    expect(el.canUndo).toBe(false);
  });

  it("macht einzelne Änderungen ohne Formular einzeln rückgängig", async () => {
    const { el } = await mount();
    el.mutate((c: any) => (c.design.theme = "papier"));
    el.mutate((c: any) => (c.design.theme = "galerie"));
    el.undo();
    expect(el.draft.design.theme).toBe("papier");
  });

  it("speichert mit ⌘S bzw. Strg+S und wiederholt mit Strg+Y", async () => {
    const { el, saved } = await mount();
    el.mutate((c: any) => (c.design.theme = "papier"));
    el.undo();
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "y", ctrlKey: true }));
    expect(el.draft.design.theme).toBe("papier");
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "s", ctrlKey: true }));
    await vi.waitFor(() => expect(saved).toHaveLength(1));
  });
});

describe("Studio: eigene Stile", () => {
  it("speichert den aktuellen Stil unter einem Namen und wendet ihn später wieder an", async () => {
    const { el } = await mount();
    el.mutate((c: any) => (c.design.theme = "artdeco"));
    el.presetName = "Abend";
    el.openDisplay("__all");
    el.step = "aussehen";
    await el.updateComplete;
    ([...el.shadowRoot!.querySelectorAll("button")].find((b: HTMLButtonElement) => b.textContent!.includes("Aktuellen Stil speichern")) as HTMLButtonElement).click();
    expect(el.draft.design.presets[0]).toMatchObject({ name: "Abend", design: { theme: "artdeco" } });
    el.mutate((c: any) => (c.design.theme = "ruhig"));
    await el.updateComplete;
    ([...el.shadowRoot!.querySelectorAll("button")].find((b: HTMLButtonElement) => b.textContent!.trim() === "Anwenden") as HTMLButtonElement).click();
    expect(el.draft.design.theme).toBe("artdeco");
    expect(el.draft.design.presets).toHaveLength(1); // Anwenden löscht die gespeicherten Stile nicht
  });

  it("Variante mit eigenem Akzent, und auf einem Display gilt Anwenden nur dort", async () => {
    const { el } = await mount();
    el.mutate((c: any) => (c.design.theme = "artdeco"));
    el.openDisplay("__all");
    el.step = "aussehen";
    el.variantAccent = "#336699";
    el.presetName = "Blau";
    await el.updateComplete;
    const btn = (text: string) => [...el.shadowRoot!.querySelectorAll("button")].find((b: HTMLButtonElement) => b.textContent!.trim() === text) as HTMLButtonElement;
    btn("Variante anlegen").click();
    expect(el.draft.design.presets[0]).toMatchObject({ name: "Blau", design: { theme: "artdeco", accent: "#336699" } });
    expect(el.draft.design.accent).toBe("#336699");
    el.mutate((c: any) => {
      c.design.theme = "ruhig";
      delete c.design.accent;
    });
    el.openDisplay("kueche");
    el.step = "aussehen";
    await el.updateComplete;
    btn("Hier anwenden").click();
    const d = el.draft.displays[0];
    expect([d.theme, d.design.accent]).toEqual(["artdeco", "#336699"]);
    expect([el.draft.design.theme, el.draft.design.accent]).toEqual(["ruhig", undefined]);
  });
});

describe("Studio: Hinweise „Zeigen“", () => {
  it("führt zur richtigen Stelle", async () => {
    const { el } = await mount();
    el.goTo({ tab: "seiten", pageId: "a" });
    expect([el.view, el.editPage]).toEqual(["page", "a"]);
    el.goTo({ tab: "ereignisse", eventId: "klingel" });
    expect([el.view, el.displayId, el.step, el.openEvent]).toEqual(["display", "__all", "momente", "klingel"]);
    el.goTo({ tab: "wiedergabe", displayId: "kueche" });
    expect([el.displayId, el.step]).toEqual(["kueche", "inhalte"]);
    el.goTo({ tab: "design" });
    expect([el.displayId, el.step]).toEqual(["__all", "technik"]);
  });
});

describe("Studio: Änderungen von anderswo", () => {
  const withPush = async () => {
    const r = await mount();
    const sub = r.el.hass.connection.subscribeMessage as ReturnType<typeof vi.fn>;
    await vi.waitFor(() => expect(sub).toHaveBeenCalled());
    const push = sub.mock.calls[0][0] as (m: unknown) => void;
    return { ...r, push };
  };

  it("übernimmt einen neueren Stand still, solange hier nichts offen ist", async () => {
    const { el, push } = await withPush();
    push({ config: config() }); // derselbe Stand (z. B. Echo des eigenen Speicherns) → nichts tun
    expect(el.draft.design.theme).toBe("ruhig");
    push({ config: { ...config(), design: { theme: "editorial" } } });
    expect(el.draft.design.theme).toBe("editorial");
    expect(el.dirty).toBe(false);
  });

  it("überschreibt fremde Änderungen nur nach Rückfrage", async () => {
    const { el, push, saved } = await withPush();
    el.mutate((c: { design: { theme: string } }) => (c.design.theme = "papier"));
    push({ config: { ...config(), pages: [...config().pages, { id: "neu", name: "Neu", duration: 30, background: { type: "none" }, palette: "normal", widgets: [] }] } });
    expect(el.draft.design.theme).toBe("papier"); // eigene Änderung bleibt
    await el.save(); // erster Klick warnt nur
    expect(saved).toEqual([]);
    await el.save(); // zweiter Klick überschreibt – ohne confirm(), das manche Browser unterdrücken
    expect(saved).toHaveLength(1);
  });
});

describe("Studio: Dashboard beim Verlassen", () => {
  it("listet die Dashboards aus HA und behält eine eigene Adresse", async () => {
    const { dashboardOptions, dashboardsOf } = await import("../src/editor/schemas");
    const { formContext } = await import("../src/editor/form");
    const hass = {
      panels: {
        lovelace: { url_path: "lovelace", title: null, component_name: "lovelace" },
        "dashboard-kueche": { url_path: "dashboard-kueche", title: "Küche", component_name: "lovelace" },
        map: { url_path: "map", title: "Karte", component_name: "map" },
      },
    } as never;
    formContext.dashboards = dashboardsOf(hass);
    expect(formContext.dashboards).toEqual([
      ["/dashboard-kueche", "Küche"],
      ["/lovelace", "Übersicht"],
    ]);
    const opts = dashboardOptions("/lovelace/flur");
    expect(opts[0]).toEqual(["/", "Standard-Dashboard von Home Assistant"]);
    expect(opts.at(-1)).toEqual(["/lovelace/flur", "/lovelace/flur"]); // eigene Ansicht bleibt wählbar
    expect(dashboardOptions("/dashboard-kueche")).toHaveLength(3);
  });
});

describe("Studio: Stil-Auswahl", () => {
  it("führt jeden wählbaren Stil in genau einer Gruppe", async () => {
    const { themeGroups } = await import("../src/panel/studio");
    const { THEMES } = await import("../src/styles");
    const ids = themeGroups().flatMap(([, list]) => list);
    expect([...ids].sort()).toEqual(THEMES.map((x) => x.id as string).sort());
    expect(new Set(ids).size).toBe(ids.length);
    // Filter teilen die Stile vollständig auf
    const tiles = themeGroups("tiles").flatMap(([, list]) => list);
    const plain = themeGroups("plain").flatMap(([, list]) => list);
    expect(tiles).toContain("bauhaus");
    expect(plain).toContain("editorial");
    expect([...tiles, ...plain].sort()).toEqual([...ids].sort());
  });
});

describe("Studio: Wiedergabe sortieren", () => {
  it("verschiebt einen Eintrag an die gezogene Stelle und lässt Unsinn in Ruhe", async () => {
    const { el } = await mount();
    el.mutate((c: { pages: unknown[]; displays: { playlist: { page: string }[] }[] }) => {
      c.pages.push({ id: "b", name: "B", duration: 30, background: { type: "none" }, palette: "normal", widgets: [] }, { id: "c", name: "C", duration: 30, background: { type: "none" }, palette: "normal", widgets: [] });
      c.displays[0].playlist = [{ page: "a" }, { page: "b" }, { page: "c" }];
    });
    el.openDisplay("kueche");
    const order = () => el.draft.displays[0].playlist.map((e: { page: string }) => e.page);
    el.movePlaylist(0, 2);
    expect(order()).toEqual(["b", "c", "a"]);
    el.movePlaylist(5, 0);
    el.movePlaylist(NaN, 1);
    expect(order()).toEqual(["b", "c", "a"]);
  });
});

describe("Studio: Formulare zeigen alles", () => {
  it("jedes passende Feld steht da, lange Hilfe erst über (?)", async () => {
    const { el } = await mount();
    el.openDisplay("kueche");
    el.step = "technik";
    await el.updateComplete;
    const form = [...el.shadowRoot!.querySelectorAll("af-form")].find((f) => (f as El).fields.length > 8) as El;
    await form.updateComplete;
    const all = form.fields.filter((f: { when?: (v: object) => boolean }) => !f.when || f.when(form.value));
    expect(form.shadowRoot!.querySelectorAll(".field").length).toBe(all.length);
    const helps = form.shadowRoot!.querySelectorAll(".help").length;
    (form.shadowRoot!.querySelector("button.info") as HTMLButtonElement).click();
    await form.updateComplete;
    expect(form.shadowRoot!.querySelectorAll(".help").length).toBe(helps + 1);
  });
});

describe("Studio: neue Fassung nach einem Update", () => {
  it("lädt nie von selbst neu, sondern zeigt einen Knopf – und gar nichts bei gleicher Fassung", async () => {
    const { el } = await mount();
    const reload = vi.fn(async () => undefined);
    el.reloadFresh = reload;
    const version = (v: string) => vi.stubGlobal("fetch", vi.fn(async () => ({ ok: true, json: async () => ({ version: v }) })));
    (globalThis as Record<string, unknown>).__WB_VERSION__ = "alt";
    try {
      version("alt");
      await el.checkVersion();
      expect(reload).not.toHaveBeenCalled();
      version("neu");
      el.dirty = true;
      await el.checkVersion();
      expect(reload).not.toHaveBeenCalled();
      expect(el.newVersion).toBe(true); // Knopf statt Datenverlust
      el.dirty = false;
      el.newVersion = false;
      await el.checkVersion();
      expect(reload).not.toHaveBeenCalled(); // Neuladen träfe ganz HA – nur über den Knopf
      expect(el.newVersion).toBe(true);
    } finally {
      (globalThis as Record<string, unknown>).__WB_VERSION__ = "test";
      vi.unstubAllGlobals();
    }
  });
});

describe("Studio: Wiedergabe per Finger sortieren", () => {
  it("findet den Eintrag unter dem Finger – darüber der erste, darunter der letzte", async () => {
    const { dropIndex } = await import("../src/panel/studio");
    const rows = [
      { top: 100, bottom: 160 },
      { top: 168, bottom: 228 },
      { top: 236, bottom: 296 },
    ];
    expect(dropIndex(130, rows)).toBe(0);
    expect(dropIndex(250, rows)).toBe(2);
    expect(dropIndex(20, rows)).toBe(0);
    expect(dropIndex(900, rows)).toBe(2);
    expect(dropIndex(164, rows)).toBe(1); // in der Lücke: der nächste Eintrag
    expect(dropIndex(50, [])).toBe(0);
  });
});

describe("Studio: Einstellung suchen", () => {
  it("findet Einstellungen über alle Schritte und springt hin", async () => {
    const { el } = await mount();
    el.openDisplay("__all");
    await el.updateComplete;
    el.settingQuery = "tempo";
    const hits = el.settingMatches();
    expect(hits.length).toBeGreaterThan(0);
    // beide Laufband-Tempos – und das Tempo der Animation unter „Aussehen“ ebenso
    expect(hits.filter((h: { step: string }) => h.step === "laufband").map((h: { key: string }) => h.key).sort()).toEqual(["design.home_ticker_speed", "design.news_band.speed"]);
    el.settingQuery = "Bewegung"; // alles, was sich bewegt, steht im Reiter „Bewegung“ – in einer zugeklappten Gruppe
    const motion = el.settingMatches().find((h: { step: string }) => h.step === "bewegung");
    expect(motion).toBeDefined();
    el.goToSetting(motion);
    await el.updateComplete;
    expect(el.step).toBe("bewegung");
    // die Gruppe mit der Einstellung steht offen
    expect([...el.openFolds].some((f: string) => f.startsWith("look:") || f.startsWith("move:"))).toBe(true);
    expect(el.findKey).toBe(motion.key);
    expect(el.settingQuery).toBe("");
    el.settingQuery = "x";
    expect(el.settingMatches()).toEqual([]); // erst ab zwei Zeichen
  });
});

describe("Studio: Dashboard und Seiten finden", () => {
  it("führt bei „Dashboard“, „Kacheln“ und „bearbeiten“ zu den Seiten, der Knopf leuchtet kurz auf", async () => {
    const { el } = await mount();
    el.openDisplay("kueche");
    for (const q of ["Dashboard", "kacheln", "bearbeiten", "Dashboard bearbeiten", "seiten gestalten"]) {
      el.settingQuery = q;
      expect(el.settingMatches().map((h: { key: string }) => h.key), q).toContain("page-edit");
    }
    el.settingQuery = "dashboard";
    expect(el.settingMatches().map((h: { key: string }) => h.key)).toEqual(expect.arrayContaining(["touch", "control.dashboard"]));
    el.goToSetting(el.settingMatches().find((h: { key: string }) => h.key === "page-edit"));
    await el.updateComplete;
    expect(el.step).toBe("inhalte");
    expect(el.shadowRoot!.querySelector("button.find")?.textContent).toBe("Seite bearbeiten");
    el.remove();
  });
  it("verlinkt das gewählte Dashboard im Bearbeiten-Modus, das Standard-Dashboard nur zum Öffnen", () => {
    expect(dashboardEdit("/kueche/licht")?.href).toBe("/kueche/licht?edit=1");
    expect(dashboardEdit("/kueche?kiosk")?.href).toBe("/kueche?kiosk&edit=1");
    for (const p of [undefined, "", "/"]) expect(dashboardEdit(p)?.href).toBe("/");
    for (const p of ["https://example.com/x", "//example.com", "javascript:alert(1)"]) expect(dashboardEdit(p)).toBeUndefined();
  });
});

describe("Studio: Display löschen", () => {
  it("löscht nach Rückfrage, räumt Verweise auf und lässt sich bis zum Speichern rückgängig machen", async () => {
    const { el, saved } = await mount();
    el.mutate((c: Record<string, any>) => {
      c.displays.push({ ...c.displays[0], id: "flur", name: "Flur" });
      c.events[0].displays = ["kueche", "flur"]; // Moment auf beiden → nur noch Flur
      c.events.push({ ...c.events[0], id: "nur_kueche", displays: ["kueche"] }); // nur Küche → bleibt eingeschränkt
    });
    el.openDisplay("kueche");
    el.step = "ort";
    await el.updateComplete;
    const button = el.shadowRoot!.querySelector("button.delete-display") as HTMLButtonElement;
    expect(button).toBeTruthy();

    const confirm = vi.fn(() => false);
    vi.stubGlobal("confirm", confirm);
    button.click();
    expect(el.draft.displays.map((d: { id: string }) => d.id)).toEqual(["kueche", "flur"]); // abgelehnt → nichts passiert

    confirm.mockReturnValue(true);
    button.click();
    expect(el.draft.displays.map((d: { id: string }) => d.id)).toEqual(["flur"]);
    expect(el.draft.events[0].displays).toEqual(["flur"]);
    expect(el.draft.events[1].displays).toEqual(["kueche"]);
    expect(el.view).toBe("overview");

    el.undo();
    expect(el.draft.displays.map((d: { id: string }) => d.id)).toEqual(["kueche", "flur"]);
    expect(saved).toEqual([]); // gespeichert wird erst mit „Speichern“
    vi.unstubAllGlobals();
  });
});

describe("Studio: iPad-Dashboard anlegen", () => {
  const setup = async (existing: string[], opts: { failSave?: boolean; panels?: Record<string, unknown> } = {}) => {
    const { el } = await mount();
    const calls: Record<string, unknown>[] = [];
    const orig = el.hass.callWS;
    el.hass = {
      ...el.hass,
      panels: opts.panels ?? {},
      callWS: vi.fn(async (msg: Record<string, unknown>) => {
        calls.push(msg);
        if (msg.type === "lovelace/dashboards/list") return existing.map((url_path) => ({ url_path }));
        if (msg.type === "lovelace/dashboards/create") return { id: "neu123" };
        if (msg.type === "lovelace/config/save" && opts.failSave) throw new Error("kaputt");
        if (String(msg.type).startsWith("lovelace/")) return {};
        return orig(msg);
      }),
    };
    el.openDisplay("kueche");
    el.step = "ort";
    await el.updateComplete;
    const box = (): any => el.shadowRoot!.querySelector("af-connect");
    await vi.waitFor(() => expect(box().ipad?.state).toMatch(/missing|exists/));
    await box().updateComplete;
    return { el, calls, box, button: () => box()?.shadowRoot!.querySelector(".ipad button") as HTMLButtonElement | null };
  };

  it("legt das Dashboard nur auf Klick an – mit der Karte für genau dieses Display", async () => {
    const { calls, box, button } = await setup([]);
    expect(calls.some((c) => c.type === "lovelace/dashboards/create")).toBe(false); // nur nachsehen, nichts anlegen
    button()!.click();
    await vi.waitFor(() => expect(box().ipad?.state).toBe("created"));
    const create = calls.find((c) => c.type === "lovelace/dashboards/create")!;
    expect(create).toMatchObject({ url_path: "ambiframe-kueche", title: "Ambiframe Küche", require_admin: false, mode: "storage" });
    const save = calls.find((c) => c.type === "lovelace/config/save")!;
    expect(save.url_path).toBe("ambiframe-kueche");
    expect(JSON.stringify(save.config)).toContain('"type":"custom:ambiframe-card","display":"kueche"');
    expect(JSON.stringify(save.config)).not.toContain("auto_reload"); // folgt der Einstellung im Studio
  });

  it("fasst ein vorhandenes Dashboard nie an", async () => {
    const { calls, box, button } = await setup(["ambiframe-kueche"]);
    expect(box().ipad.state).toBe("exists");
    expect(button()).toBeNull();
    expect(box().shadowRoot!.querySelector(".ipad a")?.getAttribute("href")).toBe("/ambiframe-kueche");
    expect(calls.some((c) => c.type === "lovelace/dashboards/create" || c.type === "lovelace/config/save")).toBe(false);
  });

  it("verlangt bei einem neuen Display erst das Speichern; Unterstriche werden zu Bindestrichen", async () => {
    const { el } = await setup([]);
    el.mutate((c: { displays: { id: string; name: string }[] }) => c.displays.push({ ...c.displays[0], id: "flur_oben", name: "Flur oben" }));
    el.openDisplay("flur_oben");
    el.step = "ort";
    await el.updateComplete;
    // Verbinden (QR-Code, iPad-Dashboard) erst, wenn Home Assistant das Display kennt
    expect(el.shadowRoot!.querySelector("af-connect")).toBeNull();
    expect(new (customElements.get("af-connect") as any)().ipadUrl("flur_oben")).toBe("ambiframe-flur-oben");
  });

  it("räumt ein halb angelegtes Dashboard wieder weg, wenn das Befüllen scheitert", async () => {
    const { calls, box, button } = await setup([], { failSave: true });
    button()!.click();
    await vi.waitFor(() => expect(box().ipad?.state).toBe("error"));
    expect(box().ipad.msg).toContain("kaputt");
    expect(calls.find((c) => c.type === "lovelace/dashboards/delete")).toMatchObject({ dashboard_id: "neu123" });
  });

  it("meldet eine von einer anderen Seite belegte Adresse, statt es zu versuchen", async () => {
    const { calls, box, button } = await setup([], { panels: { "ambiframe-kueche": {} } });
    button()!.click();
    await vi.waitFor(() => expect(box().ipad?.state).toBe("error"));
    expect(calls.some((c) => c.type === "lovelace/dashboards/create")).toBe(false);
  });

  it("hat den Schalter „selbst neu laden“ direkt im Kasten – an = true, aus = Schlüssel weg", async () => {
    const { el } = await setup([]);
    const box = el.shadowRoot!.querySelector("af-connect input[type=checkbox]") as HTMLInputElement;
    box.checked = true;
    box.dispatchEvent(new Event("change"));
    expect(el.draft.displays[0].card_reload).toBe(true);
    box.checked = false;
    box.dispatchEvent(new Event("change"));
    expect("card_reload" in el.draft.displays[0]).toBe(false);
  });
});

describe("Studio: fertige Schriften", () => {
  it("setzt nur die vorhandenen Schrift-Felder und lässt sich zurücknehmen", async () => {
    const { el } = await mount();
    el.openDisplay("__all");
    el.step = "aussehen";
    el.openFolds.add("look:type");
    el.requestUpdate();
    await el.updateComplete;
    const chip = (name: string) => [...el.shadowRoot!.querySelectorAll<HTMLButtonElement>("button.chip")].find((b) => b.textContent!.trim() === name)!;
    chip("Klassisch").click();
    await el.updateComplete;
    expect(el.draft.design.fonts).toEqual({ display: "fraunces", text: "fraunces" });
    expect(chip("Klassisch").classList.contains("on")).toBe(true);
    chip("Schrift des Stils").click();
    await el.updateComplete;
    expect(el.draft.design.fonts).toBeUndefined();
  });
});

describe("Studio: Vorschau „Nacht“", () => {
  it("zeigt ohne eigene Nachtseite die eingebaute Nachtseite, sonst die eigene", async () => {
    const { el } = await mount();
    el.openDisplay("kueche");
    expect(el.currentPage()).toBe("a");
    el.previewMode = "night";
    expect(el.currentPage()).toBe("__nacht");
    el.draft.displays[0].night = { page: "a" };
    expect(el.currentPage()).toBe("a");
    el.remove();
  });
});

describe("Studio: Seiten für alle Displays sortieren", () => {
  it("zieht eine Zeile auf eine andere und ändert Liste und Displays in einem Schritt; Fremdes bleibt draußen", async () => {
    const { el } = await mount();
    const page = (id: string) => ({ id, name: id.toUpperCase(), duration: 30, background: { type: "none" }, palette: "normal", widgets: [] });
    el.mutate((c: any) => {
      c.pages = ["a", "b", "c"].map(page);
      c.displays[0].playlist = [{ page: "a" }, { page: "b" }, { page: "c" }];
    });
    el.openDisplay("__all");
    el.goStep("inhalte");
    await el.updateComplete;
    const rows = () => [...el.shadowRoot!.querySelectorAll<HTMLElement>(".playlist.sort > li")];
    const drag = (type: string, row: HTMLElement) => row.dispatchEvent(new Event(type, { bubbles: true, cancelable: true }));
    const order = () => [el.draft.pages.map((p: { id: string }) => p.id).join(""), el.draft.displays[0].playlist.map((e: { page: string }) => e.page).join("")];
    drag("drop", rows()[2]); // eine Datei von anderswo
    expect(order()).toEqual(["abc", "abc"]);
    const steps = el.history.length;
    drag("dragstart", rows()[2]);
    drag("dragover", rows()[0]);
    await el.updateComplete;
    expect(rows()[0].classList.contains("over")).toBe(true);
    drag("drop", rows()[0]);
    drag("dragend", rows()[2]);
    expect(order()).toEqual(["cab", "cab"]);
    expect(el.history.length).toBe(steps + 1);
    expect(el.shadowRoot!.querySelector(".order")).toBeNull();
    // weicht ein Display ab, steht es da – ein Klick gleicht an
    el.mutate((c: any) => c.displays[0].playlist.reverse());
    await el.updateComplete;
    const box = el.shadowRoot!.querySelector(".order")!;
    expect(box.textContent).toContain(el.draft.displays[0].name);
    box.querySelector("button")!.click();
    expect(order()).toEqual(["bac", "bac"]);
  });
});

describe("Studio: ⋯-Menü in Inhalte und Momente", () => {
  const openMenu = async (el: El, row: Element) => {
    (row.querySelector('[aria-haspopup="menu"]') as HTMLButtonElement).click();
    await el.updateComplete;
    return [...row.querySelectorAll<HTMLButtonElement>('[role="menu"] [role="menuitem"]')];
  };

  it("Inhalte: Entfernen über das Menü nimmt die Seite aus der Liste, Escape schließt das Menü", async () => {
    const { el } = await mount();
    el.openDisplay("kueche");
    el.step = "inhalte";
    await el.updateComplete;
    const row = el.shadowRoot!.querySelector(".playlist li")!;
    let items = await openMenu(el, row);
    expect(items.map((b) => b.textContent!.trim())).toEqual(["Nach oben", "Nach unten", "Ganz nach oben", "Ganz nach unten", "Bedingung …", "Regeln …", "Entfernen"]);
    expect(items[0].disabled && items[1].disabled).toBe(true); // nur eine Seite
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    await el.updateComplete;
    expect(row.querySelector('[role="menu"]')).toBeNull();
    items = await openMenu(el, row);
    items.find((b) => b.textContent!.includes("Entfernen"))!.click();
    expect(el.draft.displays[0].playlist).toEqual([]);
    el.remove();
  });

  it("Momente: Löschen über das Menü entfernt den Moment mit Hinweis zum Zurückholen", async () => {
    const { el } = await mount();
    el.openDisplay("kueche");
    el.step = "momente";
    await el.updateComplete;
    const row = el.shadowRoot!.querySelector(".moment .sentence")!;
    expect(row.querySelector(".kind")!.textContent).toBe("Vollbild");
    const items = await openMenu(el, row);
    expect(items.map((b) => b.querySelector("span")!.textContent)).toEqual(["Jetzt auf „Küche“ zeigen", "Teilen", "Löschen"]);
    items[2].click();
    expect(el.draft.events).toEqual([]);
    expect(el.note.text).toContain("zurückholen");
    el.remove();
  });
});

describe("Studio: Moment auf einem echten Display", () => {
  const item = (el: El, text: string) => [...el.shadowRoot!.querySelectorAll("[role=menuitem]")].find((b: Element) => b.textContent!.includes(text)) as HTMLButtonElement;
  const open = async (el: El) => {
    el.openDisplay("__all");
    el.step = "momente";
    el.rowMenu = "m:klingel";
    await el.updateComplete;
  };

  it("schickt den Entwurf an das Display, aber nur wenn es verbunden ist", async () => {
    const { el } = await mount();
    el.status = {};
    await open(el);
    expect(item(el, "Jetzt auf „Küche“ zeigen").disabled).toBe(true);
    el.status = { kueche: { clients: [{ name: "Tablet" }] } };
    await el.updateComplete;
    item(el, "Jetzt auf „Küche“ zeigen").click();
    await vi.waitFor(() => expect(el.note?.kind).toBe("ok"));
    expect(el.hass.callWS).toHaveBeenCalledWith({ type: "ambiframe/display/test", display_id: "kueche", event: expect.objectContaining({ id: "klingel" }) });
  });

  it("sagt auf einem alten Server, dass ein Neustart fehlt", async () => {
    const { el } = await mount();
    el.hass.callWS = vi.fn().mockRejectedValue({ code: "unknown_command" });
    await el.showOnDisplay(el.draft.events[0], el.draft.displays[0]);
    expect(el.note).toMatchObject({ kind: "error", text: expect.stringContaining("Neustart") });
  });

  it("zeigt, wann ein Moment zuletzt kam", async () => {
    const { el } = await mount();
    el.momentLast = { klingel: Date.now() - 5 * 60e3 };
    await open(el);
    expect(el.shadowRoot!.textContent).toContain("Zuletzt vor 5 min");
  });
});

describe("Studio: Bedienung mit Tastatur und Vorlesen", () => {
  it("jede Beschriftung im Formular gehört zu ihrem Feld, der Hilfeknopf nicht", async () => {
    const { el } = await mount();
    el.openDisplay("kueche");
    el.step = "ort";
    await el.updateComplete;
    let checked = 0;
    for (const form of el.shadowRoot!.querySelectorAll("af-form") as Iterable<El>) {
      await form.updateComplete;
      for (const label of form.shadowRoot!.querySelectorAll(".lbl > label") as Iterable<HTMLLabelElement>) {
        expect(label.querySelector("button")).toBeNull();
        const field = label.closest(".field")!;
        const native = field.querySelector(".ctl")!.querySelector("input, select, textarea");
        if (!native || field.querySelector("ha-entity-picker, .item")) continue;
        expect(native.id).toBe(label.htmlFor);
        checked++;
      }
    }
    expect(checked).toBeGreaterThan(5);
    el.remove();
  });

  it("Pfeiltasten wechseln den Reiter, der Bereich darunter nennt ihn", async () => {
    const { el } = await mount();
    el.openDisplay("kueche");
    await el.updateComplete;
    const tab = el.shadowRoot!.querySelector(".tablist [aria-selected=true]")!;
    tab.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    await el.updateComplete;
    expect(el.step).toBe("aussehen");
    expect(el.shadowRoot!.querySelector("#tabpanel")!.getAttribute("aria-labelledby")).toBe("tab-aussehen");
    el.remove();
  });
});

describe("Studio: Einrichten", () => {
  const wizard = (el: any) => el.shadowRoot!.querySelector("af-wizard");

  it("weiteres Display: gescheitertes Speichern lässt den Entwurf, wie er war", async () => {
    localStorage.clear();
    const { el } = await mount();
    const before = JSON.stringify(el.draft);
    const orig = el.hass.callWS;
    el.hass = { ...el.hass, callWS: async (m: { type: string }) => (m.type === "ambiframe/config/save" ? Promise.reject(new Error("kaputt")) : orig(m)) };
    el.openSetup();
    await el.updateComplete;
    expect(wizard(el).mode).toBe("display");
    const next = structuredClone(el.draft);
    next.displays.push({ ...next.displays[0], id: "neu", name: "Neu" });
    expect(await wizard(el).save(next)).toContain("kaputt");
    expect(JSON.stringify(el.draft)).toBe(before);
    expect([el.dirty, el.future.length]).toEqual([false, 0]);
    el.remove();
  });

  it("anderswo geändert: erst der Hinweis, beim zweiten Mal wird gespeichert", async () => {
    localStorage.clear();
    const { el } = await mount();
    el.mutate((c: { displays: { name: string }[] }) => (c.displays[0].name = "Offen"));
    el.external = "{}";
    el.openSetup();
    await el.updateComplete;
    expect(wizard(el).unsaved).toBe(true);
    const next = structuredClone(el.draft);
    next.displays.push({ ...next.displays[0], id: "neu", name: "Neu" });
    expect(await wizard(el).save(next)).toContain("anderswo geändert");
    expect([el.draft.displays.length, el.draft.displays[0].name]).toEqual([1, "Offen"]);
    expect(await wizard(el).save(next)).toBe("");
    expect(el.draft.displays).toHaveLength(2);
    el.remove();
  });

  it("weiteres Display gespeichert: ein Schritt zum Zurücknehmen, danach die Seite „Gerät“", async () => {
    localStorage.clear();
    const { el } = await mount();
    el.openSetup();
    await el.updateComplete;
    const next = structuredClone(el.draft);
    next.displays.push({ ...next.displays[0], id: "neu", name: "Neu" });
    expect(await wizard(el).save(next)).toBe("");
    await el.updateComplete;
    expect([el.dirty, el.draft.displays.length, !!wizard(el)]).toEqual([false, 2, true]);
    wizard(el).dispatchEvent(new CustomEvent("wizard-done", { detail: { displayId: "neu", linked: false } }));
    await el.updateComplete;
    expect([el.view, el.displayId, el.step, !!wizard(el)]).toEqual(["display", "neu", "ort", false]);
    el.remove();
  });

  it("erster Start: schließen ändert nichts, die Übersicht bietet „Fortsetzen“; bestehende Nutzer sehen nichts davon", async () => {
    localStorage.clear();
    const { el } = await mount();
    const text = () => el.shadowRoot!.textContent!;
    expect(text()).not.toContain("Einrichtung fortsetzen");
    expect(text()).not.toContain("Erste Schritte");
    el.draft = { ...el.draft, setup_complete: false };
    const before = JSON.stringify(el.draft);
    el.openSetup();
    await el.updateComplete;
    expect(wizard(el).mode).toBe("first");
    wizard(el).dispatchEvent(new CustomEvent("wizard-close"));
    await el.updateComplete;
    expect(JSON.stringify(el.draft)).toBe(before);
    expect(text()).toContain("Einrichtung fortsetzen");
    // „+ Display hinzufügen“ legt trotzdem ein neues an und überschreibt nie das vorhandene
    (el.shadowRoot!.querySelector("button.primary:not(.setupcard *)") as HTMLElement).click();
    expect(el.setup).toBe("display");
    el.setup = "";
    await el.updateComplete;
    wizard(el)?.remove();
    // Abgeschlossen: „Erste Schritte“, bis man sie ausblendet
    el.draft = { ...el.draft, setup_complete: true };
    el.setup = "first";
    await el.updateComplete;
    wizard(el).dispatchEvent(new CustomEvent("wizard-done", { detail: { displayId: "kueche", linked: true } }));
    await el.updateComplete;
    expect(text()).toContain("Erste Schritte");
    (el.shadowRoot!.querySelector(".firststeps header button") as HTMLElement).click();
    await el.updateComplete;
    expect(text()).not.toContain("Erste Schritte");
    el.remove();
  });
});

describe("Studio: Bitte um einen Stern", () => {
  const DAY = 864e5;
  const start = new Date(2026, 0, 1, 12).getTime();
  const fake = (value?: unknown) => {
    const store = { value };
    const callWS = vi.fn(async (m: { type: string; value?: unknown }) => (m.type === "frontend/set_user_data" ? void (store.value = m.value) : { value: store.value ?? null }));
    return { store, hass: { callWS } as never };
  };

  it("kommt erst nach drei Wochen und nur an drei Tagen, danach nie wieder", async () => {
    const { hass } = fake();
    const on = (day: number) => starHint(hass, start + day * DAY);
    expect([await on(0), await on(20), await on(21), await on(21), await on(30), await on(31), await on(32), await on(400)]).toEqual([false, false, true, true, true, true, false, false]);
  });

  it("weggeklickt bleibt weg; ohne Speicher kommt sie gar nicht", async () => {
    const { hass } = fake({ since: start, days: 1, last: new Date(start + 21 * DAY).toDateString() });
    await starDone(hass);
    expect([await starHint(hass, start + 21 * DAY), await starHint(hass, start + 99 * DAY)]).toEqual([false, false]);
    expect(await starHint({ callWS: vi.fn().mockRejectedValue({ code: "unknown_command" }) } as never, start)).toBe(false);
  });

  it("steht unten in der Übersicht, × nimmt sie weg", async () => {
    const { el } = await mount();
    expect(el.shadowRoot!.querySelector(".star")).toBeNull();
    el.star = true;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".overview")!.lastElementChild!.className).toBe("star");
    (el.shadowRoot!.querySelector(".star button") as HTMLElement).click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".star")).toBeNull();
    expect(el.hass.callWS).toHaveBeenCalledWith(expect.objectContaining({ type: "frontend/set_user_data", value: { since: 0, days: 3 } }));
    el.remove();
  });
});

describe("Studio: Momente in Alltagssprache", () => {
  it("nennt Zustände, wie man sie sagt", async () => {
    const { el } = await mount();
    el.hass = { ...el.hass, states: { "sensor.wama": { state: "run", attributes: { friendly_name: "Waschmaschine" } }, "binary_sensor.tuer": { state: "on", attributes: { friendly_name: "Terrassentür", device_class: "door" } } } };
    const says = (entity: string, to: string) => el.sentence({ id: "x", kind: "info", entity, to }, true);
    expect(says("sensor.wama", "run")).toBe("Wenn Waschmaschine läuft");
    expect(says("binary_sensor.tuer", "on")).toBe("Wenn Terrassentür aufgeht");
    expect(says("binary_sensor.haustuer_klingel", "on")).toBe("Wenn haustuer klingel auslöst");
    el.remove();
  });
});
