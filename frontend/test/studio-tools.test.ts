// @vitest-environment happy-dom
// Studio: Seiten suchen, Display kopieren, Aussehen einer Kachel übertragen
import { describe, expect, it, vi } from "vitest";
import { pageMatches } from "../src/editor/page-search";
import { lookTargets, spreadLook } from "../src/editor/tile-look";
import type { AmbiframeConfig, WidgetConfig } from "../src/types";

(globalThis as Record<string, unknown>).__WB_VERSION__ = "test";
vi.setConfig({ testTimeout: 20_000 });

const tile = (id: string, type: string, options = {}, look?: Record<string, unknown>): WidgetConfig => ({ id, type, x: 0, y: 0, w: 4, h: 2, options, ...(look ? { look } : {}) }) as WidgetConfig;
const page = (id: string, name: string, widgets: WidgetConfig[] = [], more = {}) => ({ id, name, duration: 30, background: { type: "none" }, palette: "normal", widgets, ...more });
const config = (pages: unknown[], more = {}) =>
  ({ version: 1, design: { theme: "ruhig" }, photos: { folder: "", placeholder: "samples", credit: true }, displays: [], events: [], pages, ...more }) as unknown as AmbiframeConfig;

describe("Seiten suchen", () => {
  const p = page("a", "Garten am Abend", [tile("u", "clock"), tile("w", "weather")], { background: { type: "photo" } }) as never;
  it("findet nach Name, Kachel, Hintergrund und Display – alle Wörter müssen passen", () => {
    expect(pageMatches("garten", p)).toBe(true);
    expect(pageMatches("  UHR abend ", p)).toBe(true);
    expect(pageMatches("foto", p)).toBe(true);
    expect(pageMatches("garten musik", p)).toBe(false);
    expect(pageMatches("küche", p)).toBe(false);
    expect(pageMatches("küche", p, ["Küche"])).toBe(true);
    expect(pageMatches("", undefined)).toBe(true);
  });
});

describe("Aussehen übertragen", () => {
  it("überträgt genau die Darstellung – Inhalt, Größe und Bewegung bleiben", () => {
    const from = tile("u", "clock", { align: "center", seconds: true }, { size: 120, motion: "off" });
    const to = tile("u2", "clock", { valign: "end", seconds: false }, { ink: "#fff", motion: "soft" });
    const c = config([page("a", "A", [from, tile("x", "date")]), page("b", "B", [to])], { fixed: [tile("f", "clock")] });
    expect(lookTargets(c, from)).toHaveLength(2);
    spreadLook(c, from);
    expect(to.options).toEqual({ align: "center", seconds: false });
    expect(to.look).toEqual({ size: 120, motion: "soft" });
    expect(c.fixed![0].look).toEqual({ size: 120 });
    expect(c.pages[0].widgets[1].look).toBeUndefined();
    expect(from.look).toEqual({ size: 120, motion: "off" });
    expect(lookTargets(c, from)).toEqual([]);
  });

  it("setzt andere zurück, wenn die Vorlage nichts Eigenes hat, und lässt Nachtseiten in Ruhe", () => {
    const from = tile("u", "clock");
    const to = tile("u2", "clock", { align: "end" }, { size: 80 });
    const night = tile("n", "clock", {}, { size: 200 });
    const c = config([page("a", "A", [from]), page("b", "B", [to]), page("n", "Nacht", [night], { palette: "night" })]);
    spreadLook(c, from);
    expect(to).toEqual(tile("u2", "clock"));
    expect(night.look).toEqual({ size: 200 });
  });

  it("nimmt die Form nur mit, wo es dieselbe Auswahl gibt", () => {
    const from = tile("a", "weather", { variant: "hourly", form: "columns" });
    const same = tile("b", "weather", { variant: "hourly" });
    const other = tile("c", "weather", { variant: "daily", form: "menu" });
    const c = config([page("a", "A", [from, same, other])]);
    spreadLook(c, from);
    expect(same.options.form).toBe("columns");
    expect(other.options.form).toBe("menu");
  });
});

describe("Display kopieren", () => {
  it("nimmt alles mit und trägt die Kopie überall ein, wo das Original steht", async () => {
    const { copyDisplay } = await import("../src/panel/studio");
    const d = { id: "kueche", name: "Küche", theme: "papier", playlist: [{ page: "a", show_if: [{ condition: "display", displays: ["kueche"] }] }], watchdog: { button: "button.neustart", notify: 10 } };
    const c = config([page("a", "A", [{ ...tile("u", "clock"), show_if: [{ condition: "display", displays: ["kueche", "flur"] }] } as never])], {
      displays: [d, { id: "flur", name: "Flur", playlist: [] }],
      events: [{ id: "e", displays: ["kueche"] }, { id: "f", displays: [] }, { id: "g", displays: ["flur"] }],
      fixed: [{ ...tile("f", "clock"), displays: ["kueche"] }],
      design: { theme: "ruhig", home_ticker: [{ entity: "sensor.a", displays: ["kueche"] }] },
    });
    const id = copyDisplay(c, "kueche");
    expect(c.displays.map((x) => x.id)).toEqual(["kueche", id, "flur"]);
    const copy = c.displays[1];
    expect(copy).toMatchObject({ name: "Küche (Kopie)", theme: "papier" });
    expect(copy.watchdog).toBeUndefined();
    expect(c.displays[0].watchdog).toEqual(d.watchdog);
    expect((copy.playlist[0].show_if![0] as { displays: string[] }).displays).toEqual(["kueche", id]);
    expect(copy.playlist).not.toBe(c.displays[0].playlist);
    expect(c.events.map((e) => e.displays)).toEqual([["kueche", id], [], ["flur"]]);
    expect(c.fixed![0].displays).toEqual(["kueche", id]);
    expect(c.design.home_ticker![0].displays).toEqual(["kueche", id]);
    expect((c.pages[0].widgets[0].show_if![0] as { displays: string[] }).displays).toEqual(["kueche", "flur", id]);
    const second = copyDisplay(c, "kueche");
    expect(c.displays.find((x) => x.id === second)!.name).toBe("Küche (Kopie 2)");
  });
});

describe("Suche im Studio", () => {
  it("zeigt nur Treffer, behält ihre Nummer und sperrt das Sortieren", async () => {
    await import("../src/panel/studio");
    const pages = Array.from({ length: 12 }, (_, i) => page(`p${i}`, i % 4 === 3 ? `Garten ${i}` : `Seite ${i}`));
    const el = document.createElement("ambiframe-studio") as any;
    const server = config(pages, { displays: [{ id: "kueche", name: "Küche", playlist: pages.map((p) => ({ page: p.id })), control: { enabled: false, dashboard: "", idle: 60 }, events: "all" }] });
    el.hass = { language: "de", states: {}, user: { is_admin: true, name: "x" }, callWS: async (m: { type: string }) => (m.type === "ambiframe/config" ? structuredClone(server) : {}), connection: { subscribeMessage: async () => () => undefined }, callService: vi.fn() };
    document.body.append(el);
    await vi.waitFor(() => expect(el.draft).toBeTruthy());
    el.openDisplay("kueche");
    await el.updateComplete;
    const rows = () => [...el.shadowRoot.querySelectorAll(".playlist > li")] as HTMLElement[];
    expect([rows().length, rows()[0].getAttribute("draggable")]).toEqual([12, "true"]);
    el.pageQuery = "garten";
    await el.updateComplete;
    expect(rows().map((r) => r.querySelector(".num")!.textContent)).toEqual(["4", "8", "12"]);
    expect(rows()[0].getAttribute("draggable")).toBe("false");
    el.openDisplay("__all");
    el.goStep("inhalte");
    el.bulk = ["p0"];
    await el.updateComplete;
    (el.shadowRoot.querySelector(".bulkpick button") as HTMLButtonElement).click();
    expect(el.bulk).toEqual(["p0", "p3", "p7", "p11"]);
    el.remove();
  });
});

describe("Zwei Stile vergleichen", () => {
  it("zeigt dieselbe Seite links im jetzigen, rechts in einem anderen Stil und übernimmt auf Klick", async () => {
    await import("../src/panel/studio");
    const el = document.createElement("ambiframe-studio") as any;
    const server = config([page("foto", "Fotos", [tile("u", "clock")], { background: { type: "photo" } }), page("eigen", "Eigener Stil", [tile("u", "clock")], { theme: "klar" }), page("w", "Uhr", [tile("u", "clock")])], {
      displays: [{ id: "kueche", name: "Küche", playlist: [{ page: "w" }], control: { enabled: false, dashboard: "", idle: 60 }, events: "all" }],
    });
    el.hass = { language: "de", states: {}, user: { is_admin: true, name: "x" }, callWS: async (m: { type: string }) => (m.type === "ambiframe/config" ? structuredClone(server) : {}), connection: { subscribeMessage: async () => () => undefined }, callService: vi.fn() };
    document.body.append(el);
    await vi.waitFor(() => expect(el.draft).toBeTruthy());
    el.openDisplay("kueche");
    el.goStep("aussehen");
    await el.updateComplete;
    (el.shadowRoot.querySelector("button.compare") as HTMLButtonElement).click();
    await el.updateComplete;
    const view = el.shadowRoot.querySelector("af-style-compare") as any;
    await view.updateComplete;
    const screens = () => [...view.shadowRoot.querySelectorAll("af-display")] as any[];
    expect(screens().map((s) => s.fixedPage)).toEqual(["w", "w"]);
    const theme = (s: any) => s.config.displays[0].theme;
    expect(theme(screens()[0])).toBe("ruhig");
    expect(theme(screens()[1])).not.toBe("ruhig");
    // Fotoseiten und Seiten mit eigenem Stil zeigen keinen Unterschied
    expect(view.pages.map((p: { id: string }) => p.id)).toEqual(["w"]);
    const before = screens()[0].config;
    (view.shadowRoot.querySelectorAll(".pick button")[3] as HTMLButtonElement).click();
    await view.updateComplete;
    expect(screens()[0].config).toBe(before);
    const wanted = theme(screens()[1]);
    (view.shadowRoot.querySelectorAll("button.take")[1] as HTMLButtonElement).click();
    expect([el.draft.displays[0].theme, el.compareOpen]).toEqual([wanted, false]);
    el.remove();
  });
});

describe("Seitenstatistik", () => {
  const open = async (callWS: () => Promise<unknown>) => {
    await import("../src/panel/stats-view");
    const el = document.createElement("af-stats-view") as any;
    el.hass = { states: {}, language: "de", callWS };
    el.config = {
      pages: [{ id: "a", name: "Wetter" }, { id: "b", name: "Musik" }, { id: "c", name: "Müll" }],
      displays: [{ id: "d", playlist: [{ page: "a" }, { page: "b" }, { page: "c", weekdays: [] , show_if: [{ condition: "state", entity: "sensor.x", state: "an" }] }] }],
    };
    el.display = "d";
    document.body.append(el);
    await vi.waitFor(() => expect(el.shadowRoot.querySelector(".seg, [role=alert]")).not.toBeNull());
    return el;
  };

  it("zeigt Häufiges zuerst, nennt nie Gelaufenes mit Grund und lässt gelöschte Seiten weg", async () => {
    const callWS = vi.fn(async () => ({ since: "2026-12-21", displays: { d: { a: [3, 60], b: [9, 7200], weg: [99, 1] } } }));
    const el = await open(callWS);
    expect([...el.shadowRoot.querySelectorAll("li.row")].map((r: any) => r.textContent.replace(/\s+/g, " ").trim())).toEqual(["Musik 9× 2 h", "Wetter 3× 60 s"]);
    expect(el.shadowRoot.querySelector(".never").textContent).toContain("Müll");
    expect(el.shadowRoot.querySelector(".never").textContent).toContain("Bedingung nicht erfüllt");
    const opened = vi.fn();
    el.addEventListener("open-page", (e: CustomEvent) => opened(e.detail));
    el.shadowRoot.querySelector(".never button").click();
    expect(opened).toHaveBeenCalledWith("c");
    el.shadowRoot.querySelectorAll(".seg button")[2].click();
    expect(callWS).toHaveBeenLastCalledWith({ type: "ambiframe/stats", days: 30 });
  });

  it("erklärt einen älteren Server", async () => {
    const el = await open(() => Promise.reject(new Error("unknown_command")));
    expect(el.shadowRoot.querySelector("[role=alert]").textContent).toContain("Neustart");
  });
});

describe("Fehler melden", () => {
  it("zeigt den ganzen Bericht; in der Adresse stehen nur die Fassungen", async () => {
    const { issueUrl } = await import("../src/panel/bug-report");
    const report = { text: "Ambiframe 1.4.0\nTiles: clock 1", version: "1.4.0", ha: "2026.12.3" };
    const el = document.createElement("af-bug-report") as any;
    el.hass = { states: {}, language: "de", callWS: async () => report };
    document.body.append(el);
    await vi.waitFor(() => expect(el.shadowRoot.querySelector("textarea")).not.toBeNull());
    expect(el.shadowRoot.querySelector("textarea").value).toBe(report.text);
    const url = new URL(el.shadowRoot.querySelector("a").href);
    expect(url.href).toBe(issueUrl(report));
    expect([...url.searchParams.keys()]).toEqual(["template", "version", "ha"]);
  });
});
