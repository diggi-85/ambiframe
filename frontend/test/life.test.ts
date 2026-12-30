// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import { MOTION_MOODS } from "../src/panel/studio-guide";
import { skyAt } from "../src/display/life";
import { THEME_DEFS, lifeOf, turnedFields } from "../src/styles";
import { morphFrom, AfPage } from "../src/display/page";
import { staying } from "../src/display/page-transitions";
import type { PageConfig } from "../src/types";

describe("Signatur im Hintergrund", () => {
  it("jeder Stil und jede Jahreszeit hat eine, nur E-Ink nicht", () => {
    for (const d of THEME_DEFS) expect(!!lifeOf(d.id), d.id).toBe(!d.still);
  });

  it("die Stimmungen rühren den Schalter nicht an", () => {
    for (const m of MOTION_MOODS) expect(Object.keys(m.set)).not.toContain("ambient");
  });

  const show = async (type: string, page: Partial<PageConfig> = {}, design = {}, ctx = {}, what = ".life") => {
    const el = new AfPage() as AfPage & Record<string, unknown>;
    el.page = { id: "a", name: "A", duration: 30, widgets: [], ...page } as PageConfig;
    el.ctx = { config: { design: { theme: "signature", ...design }, pages: [], displays: [] }, theme: "signature", ambient: { type, strength: 1, speed: "slow" }, ...ctx } as never;
    el.grid = { w: 1280, h: 800, cols: 12, rows: 8, gap: 16, pad: 40 } as never;
    document.body.append(el);
    await el.updateComplete;
    const has = !!el.renderRoot.querySelector(what);
    el.remove();
    return has;
  };

  it("an, aus, je Seite aus und wieder an", async () => {
    expect(await show("signature")).toBe(true);
    expect(await show("none")).toBe(false);
    expect(await show("signature", { background: { type: "none", ambient: "none" } })).toBe(false);
    expect(await show("none", { background: { type: "none", ambient: "signature" } })).toBe(true);
  });

  it("Grafik schonen: das Motiv bleibt da, steht aber", async () => {
    expect(await show("signature", {}, {}, { saver: true }, ".life.rest")).toBe(true);
    expect(await show("signature", {}, {}, {}, ".life.rest")).toBe(false);
  });

  it("nachts und bei „Still“ bewegt sich nichts", async () => {
    expect(await show("signature", { palette: "night" })).toBe(false);
    expect(await show("signature", {}, { chart_motion: "off" })).toBe(false);
  });
});

describe("Bewegte Bilder", () => {
  const colors = (s: string) => [...new Set([...s.matchAll(/(?:#|%23)([0-9a-f]{6})/gi)].map((m) => m[1].toLowerCase()))].sort();

  const show = async (page: Partial<PageConfig> = {}, design = {}, ctx = {}, theme = "papierschnitt", type = "scene") => {
    await import("../src/display/scene");
    const el = new AfPage() as AfPage & Record<string, unknown>;
    el.page = { id: "a", name: "A", duration: 30, widgets: [], ...page } as PageConfig;
    el.ctx = { config: { design: { theme, ...design }, pages: [], displays: [] }, theme, ambient: { type, strength: 3, speed: "slow" }, ...ctx } as never;
    el.grid = { w: 1280, h: 800, cols: 12, rows: 8, gap: 16, pad: 40 } as never;
    document.body.append(el);
    await el.updateComplete;
    const root = el.renderRoot.querySelector<HTMLElement>(".root")!;
    const scene = root.querySelector<HTMLElement & { kind: string; rest: boolean }>("af-scene");
    el.remove();
    return { root, scene, kind: scene?.kind, moving: root.classList.contains("moving"), life: !!root.querySelector(".life") };
  };

  it("passend zum Stil: ersetzt die Figuren; ohne Bild läuft die Signatur, nachts und bei „Still“ gar nichts", async () => {
    expect(await show()).toMatchObject({ kind: "cutout", moving: true, life: false });
    expect(await show({}, {}, {}, "swiss")).toMatchObject({ kind: "columns", moving: false, life: false }); // kein Figurenbild darunter
    for (const x of [await show({}, { motif: "none" }), await show({ background: { type: "color", color: "#123456" } })]) expect(x).toMatchObject({ moving: false, life: true, scene: null });
    for (const x of [await show({ palette: "night" }), await show({}, { chart_motion: "off" }), await show({}, {}, { still: true })]) expect(x).toMatchObject({ moving: false, life: false, scene: null });
    expect((await show({}, {}, { saver: true })).scene!.rest).toBe(true);
  });

  it("ein bestimmtes Bild läuft in jedem Stil, auch „ohne Bild“ und nur auf einer Seite", async () => {
    expect(await show({}, {}, {}, "swiss", "cutout")).toMatchObject({ kind: "cutout", life: false });
    expect(await show({}, { motif: "none" }, {}, "papierschnitt", "gauge")).toMatchObject({ kind: "gauge", moving: true });
    expect(await show({ background: { type: "none", ambient: "enso" } as never }, {}, {}, "swiss", "none")).toMatchObject({ kind: "enso" });
    expect(await show({ background: { type: "none", ambient: "none" } })).toMatchObject({ scene: null, life: false });
  });

  it("Farbfeld: auch die Farben selbst ziehen weiter", async () => {
    const f = await show({}, {}, {}, "farbfeld");
    expect(f.kind).toBe("fields");
    expect(f.root.getAttribute("style")).toContain("--af-field-fade");
  });

  it("Sonne und Mond: nach Auf- und Untergang, über Mitternacht hinweg und ohne sun.sun", () => {
    const sun = { attributes: { next_rising: "2026-12-29T07:30:00Z", next_setting: "2026-12-28T15:30:00Z" } };
    const at = (iso: string) => skyAt(sun, Date.parse(iso));
    expect(at("2026-12-28T11:30:00Z")).toEqual({ night: false, p: 0.5 });
    expect(at("2026-12-28T23:30:00Z")).toEqual({ night: true, p: 0.5 });
    expect(at("2026-12-29T03:30:00Z")).toEqual({ night: true, p: 0.75 });
    expect(skyAt(undefined, new Date(2026, 5, 1, 12).getTime())).toEqual({ night: false, p: 0.5 });
  });

  it("Farbfeld: dieselben fünf Farben, nach zweieinhalb Stunden wieder am Anfang", () => {
    const at = (n: number) => turnedFields("farbfeld", "dark", {}, n * 18e5);
    expect(new Set([0, 1, 2, 3, 4].map(at)).size).toBe(5);
    expect(at(5)).toBe(at(0));
    expect(colors(at(3))).toEqual(colors(at(0)));
    expect(turnedFields("papierschnitt", "dark", {}, 0)).toBe("");
    // deutlich: schon nach drei Minuten das nächste Feld
    expect(turnedFields("farbfeld", "dark", {}, 18e4, 3)).toBe(at(1));
  });
});

describe("Verwandeln", () => {
  it("rechnet Mitte auf Mitte und verzerrt nicht", () => {
    expect(morphFrom({ x: 0, y: 0, w: 100, h: 50 }, { x: 0, y: 0, w: 100, h: 50 })).toBeUndefined();
    expect(morphFrom({ x: 0, y: 0, w: 100, h: 50 }, { x: 200, y: 100, w: 200, h: 200 })).toBe("translate(-250.0px, -175.0px) scale(0.250)");
  });
});

it("Weniger Bewegung: eigene Dauer der Seitenwechsel gilt nur ohne diese Einstellung", async () => {
  const { readFileSync } = await import("node:fs");
  const css = readFileSync("src/display/page-transitions.ts", "utf8");
  const start = css.indexOf("@media (prefers-reduced-motion: no-preference) {");
  const end = css.indexOf("/* Kaskade:", start);
  const rules = [...css.matchAll(/\.layer:is\(\.t-/g)].map((m) => m.index);
  expect(rules.length).toBeGreaterThan(0);
  for (const i of rules) expect(i > start && i < end).toBe(true);
});

it("Seiten mit verschiedenem Stil teilen keine stehenden Kacheln", () => {
  const w = [{ id: "u", type: "clock", x: 0, y: 0, w: 4, h: 2 }];
  const page = (id: string, theme?: string) => ({ id, name: id, widgets: w, theme }) as unknown as PageConfig;
  expect(staying(page("a"), page("b"), "landscape")?.next.size).toBe(1);
  expect(staying(page("a"), page("b", "liquid"), "landscape")).toBeUndefined();
});
