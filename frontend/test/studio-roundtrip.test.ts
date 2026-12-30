// @vitest-environment happy-dom
// Studio 2.0: eine bestehende Konfiguration durch jede Ansicht schicken – danach muss sie unverändert sein
import { describe, expect, it, vi } from "vitest";

if (typeof globalThis.localStorage === "undefined") {
  const data = new Map<string, string>();
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, String(v)), removeItem: (k: string) => void data.delete(k) },
  });
}
(globalThis as Record<string, unknown>).__WB_VERSION__ = "test";

type El = HTMLElement & Record<string, any>;

/** Ältere Konfiguration mit möglichst vielen Formen: Text-Listen, eigene Werte je Display, Bedingungen, alle Arten von Momenten */
const config = () => ({
  version: 1,
  voice_pages: true,
  design: {
    theme: "ruhig",
    mode: "auto",
    palette: "wald",
    ambient: { type: "snow", strength: 2 },
    chart_motion: "soft",
    transition: { type: "fade", duration: 1.5 },
    news_band: { enabled: true, feeds: ["tagesschau"], mix: true },
    home_ticker: [{ kind: "music", entities: ["media_player.wohnzimmer"] }, { kind: "entity", entity: "binary_sensor.fenster", enabled: false }],
  },
  photos: { folder: "", placeholder: "samples", credit: true },
  displays: [
    {
      id: "kueche",
      name: "Küche",
      theme: "editorial",
      design: { card_style: "glass", motion: { duration: 0.8 } },
      transition: { type: "blur" },
      playlist: [{ page: "a", duration: 20 }, { page: "b", show_if: [{ condition: "time", after: "06:00", before: "10:00" }] }],
      night: { page: "b" },
      photos: { placeholder_mix: false },
      control: { enabled: true, dashboard: "/lovelace/0", idle: 60 },
      ticker: false,
      events: ["klingel", "musik"],
    },
    { id: "flur", name: "Flur", playlist: [{ page: "a" }], control: { enabled: false, dashboard: "", idle: 60 }, events: "all" },
  ],
  pages: [
    {
      id: "a",
      name: "A",
      duration: 30,
      background: { type: "none" },
      palette: "normal",
      widgets: [
        { id: "w1", type: "clock", x: 0, y: 0, w: 6, h: 3, options: { seconds: true } },
        { id: "w2", type: "news", x: 0, y: 3, w: 6, h: 3, options: { sources: ["tagesschau"] }, show_if: [{ condition: "state", entity: "input_boolean.x", state: "on" }] },
      ],
    },
    { id: "b", name: "B", duration: 30, background: { type: "none" }, palette: "normal", widgets: [] },
  ],
  events: [
    { id: "klingel", kind: "alarm", entity: "binary_sensor.klingel", to: "on", title: "Klingel", enabled: true, sound: "gong", quiet: { after: "22:00", before: "06:00" } },
    { id: "kamera", kind: "live", entity: "binary_sensor.bewegung", to: "on", camera: "camera.einfahrt", enabled: true, title: "" },
    { id: "musik", kind: "media", entities: ["media_player.kueche"], enabled: true, title: "", style: "mini" },
    { id: "weiter", kind: "control", entity: "input_button.weiter", to: "*", action: "next", enabled: false, title: "" },
  ],
  sounds: [],
  fixed: [{ id: "fest_clock", type: "clock", x: 9, y: 0, w: 3, h: 1, options: {}, displays: ["kueche"], private: true }],
});

/** Schlüssel aller Felder, die irgendwo zu sehen waren – je Display bzw. „__all“ */
const seen = new Map<string, Set<string>>();
let here = "";

/** Alle Formulare – auch in Schatten-Bäumen – fertig rendern und „Mehr“ aufklappen */
const settle = async (root: ParentNode): Promise<void> => {
  for (let round = 0; round < 4; round++) {
    const forms: El[] = [];
    const walk = (n: ParentNode) =>
      n.querySelectorAll("*").forEach((e) => {
        if (e.tagName === "AF-FORM") forms.push(e as El);
        if ((e as El).shadowRoot) walk((e as El).shadowRoot!);
      });
    walk(root);
    forms.forEach((f) => (f.more = true));
    await Promise.all(forms.map((f) => f.updateComplete));
    for (const f of forms) f.shadowRoot?.querySelectorAll<HTMLElement>(".field[data-key]").forEach((x) => seen.get(here)?.add(x.dataset.key!));
  }
};

/** Jede Einstellung, die die Suche anbietet, muss als Feld erscheinen – außer sie hängt von einer Bedingung ab */
const unreachable = (el: El, id: string, conditional: Set<string>): string[] =>
  (el.settingsIndex() as { key: string }[]).map((e) => e.key).filter((k) => !seen.get(id)!.has(k) && !conditional.has(k));

const visitAll = async (el: El): Promise<number> => {
  let views = 0;
  const show = async () => {
    el.requestUpdate();
    await el.updateComplete;
    await settle(el.shadowRoot!);
    views++;
  };
  for (const id of ["__all", ...el.draft.displays.map((d: { id: string }) => d.id)]) {
    el.openDisplay(id);
    here = id;
    seen.set(id, new Set());
    const steps = id === "__all" ? ["aussehen", "bewegung", "momente", "laufband", "inhalte", "steuerung", "ort", "technik"] : ["inhalte", "aussehen", "bewegung", "momente", "ort"];
    for (const step of steps) {
      el.step = step;
      if (step === "aussehen") for (const g of ["color", "tiles", "type", "photos", "own", "presets"]) el.openFolds.add(`look:${g}`);
      if (step === "bewegung") {
        for (const g of ["look:ambient", "look:motion", "look:transition", "move:photos", "move:moments", "move:events", "move:pages"]) el.openFolds.add(g);
        for (const p of el.draft.pages) el.openFolds.add(`move:page:${p.id}`);
      }
      await show();
      if (step === "momente")
        for (const ev of el.draft.events) {
          el.openEvent = ev.id;
          for (const tab of ["wann", "was", "wie"]) {
            el.momentTab = tab;
            await show();
          }
        }
    }
  }
  for (const p of el.draft.pages) {
    here = "";
    el.openPage(p.id);
    await show();
    const pe = el.shadowRoot!.querySelector("af-page-editor") as El;
    for (const w of [...p.widgets, ...(el.draft.fixed ?? [])]) {
      pe.widgetId = w.id;
      await pe.updateComplete;
      pe.shadowRoot!.querySelectorAll("details").forEach((d) => (d.open = true));
      await settle(pe.shadowRoot!);
      views++;
    }
  }
  return views;
};

describe("Studio 2.0: alte Konfiguration bleibt, wie sie ist", () => {
  it("geht durch jede Ansicht, jeden Moment-Schritt und jedes Widget, ohne etwas zu verändern", async () => {
    await import("../src/panel/studio");
    const saved: unknown[] = [];
    const el = document.createElement("ambiframe-studio") as El;
    el.hass = {
      language: "de",
      states: {},
      callWS: vi.fn(async (msg: { type: string; config?: unknown }) => {
        if (msg.type === "ambiframe/config") return config();
        if (msg.type === "ambiframe/pin") return { length: 4 }; // ohne gesetzte PIN zeigt das Studio ihre Einstellungen nicht
        if (msg.type === "ambiframe/config/save") saved.push(msg.config);
        return {};
      }),
      connection: { subscribeMessage: vi.fn() },
      callService: vi.fn(),
    };
    document.body.append(el);
    await vi.waitFor(() => expect(el.draft).toBeTruthy());
    expect(el.draft).toEqual(config());

    const views = await visitAll(el);
    // Felder mit Bedingung (when) erscheinen nur in passenden Fällen – alle anderen müssen auftauchen
    const schemas = await import("../src/editor/schemas");
    const c = el.draft;
    const lists = [
      schemas.LOOK_FIELDS, schemas.MOTION_FIELDS, schemas.DISPLAY_DESIGN_FIELDS, schemas.displayFields(c), schemas.eventFields(c), schemas.HOME_TICKER_FIELDS,
      schemas.NEWS_BAND_FIELDS, schemas.DESIGN_FIELDS, schemas.SUMMARY_FIELDS, schemas.DISPLAY_PHOTO_FIELDS, schemas.DISPLAY_SOUND_FIELDS, schemas.DISPLAY_STREAM_FIELDS,
      schemas.DESIGN_MOMENT_FIELDS, schemas.EVENT_MOTION_FIELDS, schemas.PAGE_MOTION_FIELDS, schemas.TILE_MOTION_FIELDS, schemas.displayPresenceFields(c), schemas.DISPLAY_OFFLINE_FIELDS, schemas.NOTIFY_FIELDS,
    ];
    const conditional = new Set(lists.flat().filter((f) => f.when).map((f) => f.key));
    for (const id of ["__all", "kueche"]) {
      el.openDisplay(id);
      expect({ id, missing: unreachable(el, id, conditional) }).toEqual({ id, missing: [] });
    }
    // Was ein einzelnes Display einstellen kann, gibt es auch für alle zusammen – außer es gehört zu genau einem Gerät
    const { ONE_DEVICE } = await import("../src/panel/all-displays");
    const keys = (id: string): string[] => (el.openDisplay(id), el.settingsIndex().map((e: { key: string }) => e.key));
    const all = new Set(keys("__all"));
    const cards = ["touch", "voice.enabled", "control.dashboard"]; // Auswahl, Knöpfe und Liste unter „Bedienung“
    expect(keys("kueche").filter((k) => !all.has(k) && !all.has(`design.${k}`) && !ONE_DEVICE.has(k) && !cards.includes(k))).toEqual([]);
    expect(views).toBeGreaterThan(30);
    expect(el.dirty).toBe(false);
    expect(el.draft).toEqual(config());
    expect(saved).toEqual([]);
    // Reiter „Gerät“ für alle: schreibt nur die angefasste Einstellung, und zwar auf jedes Display
    el.openDisplay("__all");
    el.goStep("ort");
    await el.updateComplete;
    const form = [...el.shadowRoot!.querySelectorAll("af-form")].find((f) => (f as El).fields.some((x: { key: string }) => x.key === "sound.volume")) as El;
    form.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { ...form.value, sound: { volume: 40 } } } }));
    expect(el.draft).toEqual({ ...config(), displays: config().displays.map((d) => ({ ...d, sound: { volume: 40 } })) });
    el.remove();
  }, 30000);
});

describe("Uhrzeiten der Wiedergabeliste", () => {
  it("liest Eingaben großzügig und verwirft Unsinn", async () => {
    const { parseTimes } = await import("../src/panel/studio");
    expect(parseTimes("7:30, *:00; 12.15 25:00 abc 07:30")).toEqual(["07:30", "*:00", "12:15"]);
    expect(parseTimes("")).toEqual([]);
  });
});

describe("Regeln der Wiedergabeliste", () => {
  it("fasst sie für die Zeile kurz zusammen", async () => {
    const { rulesText } = await import("../src/panel/studio");
    expect(rulesText({ page: "x" }, (id) => id)).toBe("");
    const s = rulesText({ page: "x", gap: 30, per_day: 1, weekdays: ["mon"], new_if: "sensor.a", follows: "energie" }, () => "Energie");
    expect(s).toContain("30");
    expect(s).toContain("1×");
    expect(s).toContain("Energie");
    expect(s.split(" · ")).toHaveLength(5);
  });
});

describe("Vorlage Tagesrückblick", () => {
  it("nimmt Zahlen-Sensoren mit „heute“ im Namen als Startwerte", async () => {
    const { dailyValues, PAGE_TEMPLATES } = await import("../src/editor/schemas");
    const s = (entity_id: string, state: string, name = "") => ({ entity_id, state, attributes: { friendly_name: name }, last_changed: "", last_updated: "" });
    const hass = { states: { a: s("sensor.strom_heute", "7.4"), b: s("sensor.x", "3", "Solar Today"), c: s("sensor.text_heute", "abc"), d: s("sensor.temp", "20") } } as never;
    expect(dailyValues(hass)).toEqual(["sensor.strom_heute", "sensor.x"]);
    const page = PAGE_TEMPLATES.find((p) => p.id === "abend")!.build(hass);
    expect(page.widgets.map((w) => w.type)).toEqual(["summary", "list", "weather"]);
  });
});
