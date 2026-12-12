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
  el.setAdvanced(true);
  for (const id of ["__all", ...el.draft.displays.map((d: { id: string }) => d.id)]) {
    el.openDisplay(id);
    here = id;
    seen.set(id, new Set());
    const steps = id === "__all" ? ["aussehen", "momente", "laufband", "inhalte", "technik"] : ["inhalte", "aussehen", "momente", "ort"];
    for (const step of steps) {
      el.step = step;
      if (step === "aussehen") for (const g of ["color", "tiles", "ambient", "motion", "type", "photos", "own", "presets"]) el.openFolds.add(`look:${g}`);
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
    for (const w of p.widgets) {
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
    ];
    const conditional = new Set(lists.flat().filter((f) => f.when).map((f) => f.key));
    for (const id of ["__all", "kueche"]) {
      el.openDisplay(id);
      expect({ id, missing: unreachable(el, id, conditional) }).toEqual({ id, missing: [] });
    }
    expect(views).toBeGreaterThan(30);
    expect(el.dirty).toBe(false);
    expect(el.draft).toEqual(config());
    expect(saved).toEqual([]);
    el.setAdvanced(false);
    el.remove();
  }, 30000);
});
