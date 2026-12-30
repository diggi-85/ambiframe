// @vitest-environment happy-dom
// @vitest-environment-options {"url": "http://localhost:8123/ambiframe-wohnzimmer"}
// Vollbild-Panel/Karte: Neu-Einhängen (Dashboard-Wechsel, Bildschirm an, App im Vordergrund) ist kein Neustart
import { describe, expect, it, vi } from "vitest";

// Node ab Version 25 hat ein eigenes, ohne Datei leeres localStorage, das das der Testumgebung verdeckt
if (typeof globalThis.localStorage === "undefined") {
  const data = new Map<string, string>();
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (k: string) => data.get(k) ?? null,
      setItem: (k: string, v: string) => void data.set(k, String(v)),
      removeItem: (k: string) => void data.delete(k),
      clear: () => data.clear(),
      key: (i: number) => [...data.keys()][i] ?? null,
      get length() {
        return data.size;
      },
    },
  });
}

// Beim Build setzt esbuild die Version ein – im Test von Hand, dann erst das Panel laden
(globalThis as Record<string, unknown>).__WB_VERSION__ = "test";
await import("../src/panel/display-panel");

const hass = {
  states: {},
  language: "de",
  connection: { subscribeMessage: async () => () => undefined },
  callWS: async () => ({}),
  callService: async () => undefined,
};

describe("Neustart-Erkennung", () => {
  it("zählt Neuladungen und mehrfaches Ein- und Aushängen der Karte nie als Absturz", async () => {
    localStorage.clear();
    for (let i = 0; i < 6; i++) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const el = document.createElement("ambiframe-display-panel") as HTMLElement & Record<string, any>;
      el.hass = hass;
      document.body.appendChild(el);
      await el.updateComplete;
      expect(el.autoSafe, `Durchgang ${i + 1}`).toBeFalsy();
      el.remove();
    }
    expect(localStorage.getItem("ambiframe-starts")).toBeNull(); // es wird gar nicht mehr mitgezählt
  });
});

describe("In der Dashboard-Karte", () => {
  it("lädt nie von selbst neu, sondern bietet einen Knopf an – außer mit auto_reload", async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const el = document.createElement("ambiframe-display-panel") as HTMLElement & Record<string, any>;
    el.hass = hass;
    el.inCard = true;
    el.autoReload = false;
    document.body.appendChild(el);
    await el.updateComplete;
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("{}"));
    el.reloadWhenIdle("Neue Version installiert");
    await el.updateComplete;
    expect(fetchSpy).not.toHaveBeenCalled(); // vor jedem Neuladen wird das Bündel frisch geholt – hier also gar nicht
    expect(el.shadowRoot!.querySelector(".reload-offer")?.textContent).toContain("Neue Version installiert");
    el.autoReload = true;
    Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); // Bildschirm aus: wartet nur
    el.reloadWhenIdle("x");
    expect(fetchSpy).not.toHaveBeenCalled();
    delete (document as unknown as Record<string, unknown>).hidden;
    fetchSpy.mockRestore();
    el.remove();
  });
});

describe("In der Dashboard-Karte: Einstellung aus dem Studio", () => {
  it("folgt „iPad/HA-App: selbst neu laden“ des Displays, auto_reload in der Karte hat Vorrang", async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const el = document.createElement("ambiframe-display-panel") as HTMLElement & Record<string, any>;
    el.hass = hass;
    el.inCard = true;
    document.body.appendChild(el);
    await el.updateComplete;
    const offer = async () => {
      el.reloadOffer = "";
      Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); // erlaubt: wartet nur aufs Aufwachen
      el.reloadWhenIdle("x");
      delete (document as unknown as Record<string, unknown>).hidden;
      await el.updateComplete;
      return !!el.reloadOffer;
    };
    const cfg = (card_reload?: boolean) => ({ version: 1, design: {}, photos: {}, displays: [{ id: "ipad", name: "iPad", playlist: [], card_reload }], pages: [], events: [] });
    el.displayId = "ipad";
    el.config = cfg(undefined);
    expect(await offer()).toBe(true); // ab Werk: nur Hinweis
    el.config = cfg(true);
    expect(await offer()).toBe(false); // im Studio erlaubt
    el.autoReload = false;
    expect(await offer()).toBe(true); // Karte sagt nein – Vorrang
    el.autoReload = true;
    el.config = cfg(false);
    expect(await offer()).toBe(false); // Karte sagt ja – Vorrang
    el.remove();
  });
});

describe("Verbinden mit älterem Server", () => {
  it("versucht es ohne fully_settings erneut, wenn HA das Feld noch nicht kennt", async () => {
    const w = window as unknown as Record<string, unknown>;
    w.fully = { getDeviceId: () => "abc", getStringSetting: (k: string) => `wert-${k}` };
    const sent: Record<string, unknown>[] = [];
    const subscribeMessage = vi.fn(async (_cb: unknown, m: Record<string, unknown>) => {
      sent.push(m);
      if ("fully_settings" in m) throw { code: "invalid_format", message: "extra keys not allowed" };
      return () => undefined;
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const el = document.createElement("ambiframe-display-panel") as HTMLElement & Record<string, any>;
    el.hass = { ...hass, connection: { subscribeMessage } };
    el.displayId = "kueche";
    el.connectDisplay();
    await new Promise((r) => setTimeout(r));
    expect(sent.map((m) => "fully_settings" in m)).toEqual([true, false]);
    el.disconnectDisplay();
    delete w.fully;
  });
});

describe("Karte lässt die Dashboard-Seite in Ruhe", () => {
  it("schreibt bei der Display-Wahl die Adresse nicht um", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const el = document.createElement("ambiframe-display-panel") as HTMLElement & Record<string, any>;
    const before = location.href;
    el.inCard = true;
    el.choose("kueche");
    expect(location.href).toBe(before);
    expect(el.displayId).toBe("kueche");
  });
});

describe("Nach einem HA-Neustart", () => {
  it("neue Version: lädt erst neu, wenn HA fertig gestartet und erreichbar ist – sonst später noch einmal", async () => {
    vi.useFakeTimers();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const el = document.createElement("ambiframe-display-panel") as HTMLElement & Record<string, any>;
    let up = false;
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(async (url) => new Response("{}", { status: up || !String(url).includes("version.json") ? 200 : 502 }));
    el.hass = { ...hass, config: { state: "STARTING" } };
    document.body.appendChild(el);
    const reload = vi.fn();
    el.reloadNow = reload;
    el.checkVersion("neu");
    await vi.advanceTimersByTimeAsync(9000);
    expect(fetchSpy).not.toHaveBeenCalled(); // HA startet noch
    el.hass = { ...hass, config: { state: "RUNNING" } };
    await vi.advanceTimersByTimeAsync(10e3);
    expect(fetchSpy).toHaveBeenCalled(); // läuft laut letztem Stand, antwortet aber nicht
    expect(reload).not.toHaveBeenCalled();
    expect(sessionStorage.getItem("ambiframe-reloaded-for")).toBeNull();
    up = true;
    el.checkVersion("neu"); // Herzschlag meldet dieselbe Version noch einmal
    await vi.advanceTimersByTimeAsync(10e3);
    expect(reload).toHaveBeenCalledTimes(1);
    el.remove();
    fetchSpy.mockRestore();
    vi.useRealTimers();
  });

  it("Selbstheilung: HA antwortet, aber die Verbindung bleibt weg → lädt trotzdem neu", async () => {
    vi.useFakeTimers();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const el = document.createElement("ambiframe-display-panel") as HTMLElement & Record<string, any>;
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(async () => new Response("{}"));
    el.hass = { ...hass, config: { state: "STARTING" }, connection: { ...hass.connection, connected: false } };
    document.body.appendChild(el);
    const reload = vi.fn();
    el.reloadNow = reload;
    await vi.advanceTimersByTimeAsync(5 * 60e3);
    expect(reload).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(2 * 60e3);
    expect(reload).toHaveBeenCalled();
    el.remove();
    fetchSpy.mockRestore();
    vi.useRealTimers();
  });

  it("Selbstheilung: Bildschirm aus, die Verbindung reißt jede Minute kurz ab → das ist kein langer Ausfall", async () => {
    vi.useFakeTimers();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const el = document.createElement("ambiframe-display-panel") as HTMLElement & Record<string, any>;
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(async () => new Response("{}"));
    // Android bündelt die Zeitgeber: geprüft wird immer genau in dem Moment, in dem die Verbindung weg ist
    el.hass = { ...hass, connection: { ...hass.connection, connected: false } };
    document.body.appendChild(el);
    const reload = vi.fn();
    el.reloadWhenIdle = reload;
    for (let i = 0; i < 15; i++) {
      await vi.advanceTimersByTimeAsync(60e3);
      el.onCommand({ command: "hello", version: "test" }); // gleich darauf wieder verbunden
    }
    expect(reload).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(7 * 60e3); // jetzt wirklich weg
    expect(reload).toHaveBeenCalled();
    el.remove();
    fetchSpy.mockRestore();
    vi.useRealTimers();
  });

  it("meldet sich neu an, wenn HA das Gerät nicht mehr kennt – ohne die Seite neu zu laden", async () => {
    const types: string[] = [];
    let known: boolean | undefined = true;
    const cfg = { version: 1, design: {}, photos: {}, displays: [{ id: "ipad", name: "iPad", playlist: [] }], pages: [], events: [] };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const el = document.createElement("ambiframe-display-panel") as HTMLElement & Record<string, any>;
    el.hass = {
      ...hass,
      connection: {
        subscribeMessage: async (cb: (m: unknown) => void, m: { type: string }) => {
          types.push(m.type);
          if (m.type === "ambiframe/config/subscribe") cb({ config: cfg });
          return () => Promise.reject(new Error("not_found")); // das alte Abo kennt HA nicht mehr
        },
      },
      callWS: async (m: { type: string }) => (m.type === "ambiframe/display/report" ? { version: "test", known } : {}),
    };
    document.body.appendChild(el);
    const settle = () => new Promise((r) => setTimeout(r, 20));
    await settle();
    const count = (type: string) => types.filter((x) => x === type).length;
    const before = el.disp;
    expect([count("ambiframe/config/subscribe"), count("ambiframe/display/connect")]).toEqual([1, 1]);
    for (known of [true, undefined]) await el.report(); // angemeldet bzw. älterer Server: nichts tun
    await settle();
    expect(count("ambiframe/display/connect")).toBe(1);
    known = false;
    await el.report();
    known = true;
    await settle();
    expect(count("ambiframe/display/connect")).toBe(2);
    expect(el.disp).not.toBe(before);
    // Ausgehängt, während noch gebündelte Änderungen warten: Die alte Ansicht darf sich nicht wieder anmelden
    for (let n = 0; n < 3; n++) ((el.hass = { ...el.hass, n }), await el.updateComplete);
    el.remove();
    await new Promise((r) => setTimeout(r, 300));
    el.hass = { ...el.hass, n: 9 };
    await settle();
    expect([count("ambiframe/config/subscribe"), count("ambiframe/display/connect")]).toEqual([1, 2]);
    // Wieder eingehängt: meldet sich von selbst an
    document.body.appendChild(el);
    await settle();
    expect([count("ambiframe/config/subscribe"), count("ambiframe/display/connect")]).toEqual([2, 3]);
    el.remove();
  });
});

describe("Viele Änderungen im Haus", () => {
  it("eine einzelne kommt sofort an, ein Schwall gebündelt – der letzte Stand immer", async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const el = document.createElement("ambiframe-display-panel") as HTMLElement & Record<string, any>;
    el.hass = hass;
    document.body.appendChild(el);
    const page = { id: "a", name: "A", duration: 30, widgets: [], background: { type: "none" } };
    el.displayId = "d";
    el.config = { version: 1, design: { theme: "signature" }, photos: {}, displays: [{ id: "d", name: "D", playlist: [{ page: "a" }] }], pages: [page], events: [] };
    await el.updateComplete;
    const disp = el.shadowRoot!.querySelector("af-display") as HTMLElement & { hass: { n?: number } };
    const next = async (n: number) => ((el.hass = { ...hass, n }), await el.updateComplete);
    await new Promise((r) => setTimeout(r, 260));
    await next(1);
    expect(disp.hass.n).toBe(1);
    for (let n = 2; n < 30; n++) await next(n);
    expect(disp.hass.n).toBe(1);
    await new Promise((r) => setTimeout(r, 300));
    expect(disp.hass.n).toBe(29);
    el.remove();
  });

  it("ein kurzer Impuls der Klingel geht nicht im Bündeln unter", async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const el = document.createElement("ambiframe-display-panel") as HTMLElement & Record<string, any>;
    const at = (state: string) => ({ ...hass, states: { ...hass.states, "binary_sensor.klingel": { entity_id: "binary_sensor.klingel", state, attributes: {} } } });
    el.hass = at("off");
    document.body.appendChild(el);
    const events = [{ id: "klingel", kind: "alarm", enabled: true, title: "Es klingelt", entity: "binary_sensor.klingel", to: "on" }];
    el.displayId = "d";
    el.config = { version: 1, design: { theme: "signature" }, photos: {}, displays: [{ id: "d", name: "D", events: "all", playlist: [{ page: "a" }] }], pages: [{ id: "a", name: "A", duration: 30, widgets: [], background: { type: "none" } }], events };
    await el.updateComplete;
    const seen: string[] = [];
    const disp = el.shadowRoot!.querySelector("af-display") as HTMLElement & { hass: { states: Record<string, { state: string }> } };
    for (const state of ["off", "on", "off"]) {
      el.hass = at(state);
      await el.updateComplete;
      seen.push(disp.hass.states["binary_sensor.klingel"].state);
    }
    expect(seen).toEqual(["off", "on", "off"]);
    el.remove();
  });
});
