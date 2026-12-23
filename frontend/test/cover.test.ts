// Cover-Farben und Kachel-Stile: Farbanalyse, abgeleitete Stilwerte, automatische Kacheln
import { describe, expect, it } from "vitest";
import { calmest, coverTokens, paletteFromPixels, type Luma } from "../src/display/cover";
import { boxed, fillGaps, smartShift } from "../src/display/page";
import type { WidgetConfig } from "../src/types";

const pixels = (...colors: [number, number, number, number][]) => colors.flatMap(([r, g, b, n]) => Array.from({ length: n }, () => [r, g, b, 255]).flat());

describe("Cover-Farben", () => {
  it("findet die prägenden Farbtöne, kräftigste zuerst", () => {
    const pal = paletteFromPixels(pixels([200, 30, 30, 60], [30, 60, 200, 30], [0, 0, 0, 200], [250, 250, 250, 100]));
    expect(pal).toHaveLength(3);
    expect(Math.round(pal[0].h)).toBe(0); // rot
    expect(Math.round(pal[1].h)).toBe(229); // blau
  });

  it("kommt mit Graustufen-Covern zurecht", () => {
    const pal = paletteFromPixels(pixels([120, 120, 120, 50]));
    expect(pal).toHaveLength(3);
    expect(pal[0].s).toBe(0);
  });

  it("hält Akzent lesbar: hell im Dunkeln, dunkel im Hellen", () => {
    const pal = paletteFromPixels(pixels([20, 120, 40, 50]));
    expect(coverTokens(pal, "dark")["--af-accent"]).toMatch(/ 70% \/ 1\)$/);
    expect(coverTokens(pal, "light")["--af-accent"]).toMatch(/ 38% \/ 1\)$/);
    expect(coverTokens(pal, "dark")["--af-bg"]).toMatch(/ 7% \/ 1\)$/);
  });
});

describe("Kachel-Stile", () => {
  const w = (type: string, extra: Partial<WidgetConfig> = {}) => ({ id: "x", type, x: 0, y: 0, w: 4, h: 2, options: {}, ...extra }) as WidgetConfig;
  it("setzt Widgets ohne eigene Fläche automatisch in Kacheln", () => {
    expect(boxed(w("rooms"), true)).toBe(true);
    expect(boxed(w("clock"), true)).toBe(false);
    expect(boxed(w("wordclock"), true)).toBe(false);
    expect(boxed(w("weather", { options: { variant: "card" } }), true)).toBe(false);
    expect(boxed(w("rooms"), false)).toBe(false);
  });
  it("lässt sich pro Widget ein- und ausschalten", () => {
    expect(boxed(w("rooms", { look: { card: false } }), true)).toBe(false);
    expect(boxed(w("clock", { look: { card: true } }), false)).toBe(true);
  });
});

describe("Wetter, Tagesverlauf und Paletten", () => {
  it("bietet keine kräftigen oder Wetter-Effekte mehr an – alte Werte zeigen still nichts", async () => {
    const { AMBIENT_OPTIONS } = await import("../src/editor/schemas");
    const { FX } = await import("../src/display/effects");
    const { AfAmbient } = await import("../src/display/ambient");
    const gone = ["weather", "raindrops", "wind", "clouds", "bubbles", "matrix", "warp", "mystify", "logo", "pipes", "snow", "stars", "fireflies", "leaves", "blossoms"];
    expect(AMBIENT_OPTIONS.map(([id]) => id).filter((id) => gone.includes(id))).toEqual([]);
    for (const k of ["weather", "raindrops", "wind", "clouds", "bubbles", "matrix", "warp", "mystify", "logo", "pipes"]) {
      expect(FX[k]).toBeUndefined();
      const el = Object.assign(new AfAmbient(), { type: k });
      expect(el.render()).toBe((await import("lit")).nothing);
    }
    // Jahreszeiten-Stile und Anlässe behalten ihre Effekte
    for (const k of ["fireflies", "leaves", "blossoms", "confetti", "fireworks", "hearts"]) expect(FX[k]).toBeDefined();
  });

  it("wandert über den Tag durch die Farbtöne", async () => {
    const { dayHue } = await import("../src/styles");
    const at = (h: number, m = 0) => dayHue(new Date(2026, 9, 23, h, m));
    expect(Math.round(at(7))).toBe(25); // Morgen orange
    expect(Math.round(at(13))).toBe(195); // Mittag Himmelblau
    expect(Math.round(at(19))).toBe(320); // Dämmerung violett
    // weicher Übergang dazwischen, ohne Sprung über den ganzen Farbkreis
    expect(at(18)).toBeGreaterThan(320 - 180);
    expect(at(23, 59)).toBeGreaterThan(230);
  });

  it("hat für jede Palette hell und dunkel alle Farben", async () => {
    const { PALETTES } = await import("../src/styles");
    for (const p of Object.values(PALETTES)) for (const m of [p.dark, p.light]) expect(Object.keys(m).sort()).toEqual(["accent", "alert", "bg", "card", "cold", "good", "ink"]);
  });
});

import { hexOf } from "../src/display/cover";

describe("Look zum Foto", () => {
  it("Fotofarben gehen als #rrggbb an Gemini", () => {
    expect(hexOf({ h: 0, s: 1, l: 0.5 })).toBe("#ff0000");
    expect(hexOf({ h: 120, s: 1, l: 0.25 })).toBe("#008000");
    expect(hexOf({ h: 0, s: 0, l: 1 })).toBe("#ffffff");
  });
});

import { MDI_MAP, PATHS } from "../src/icons";

describe("Icon-Familie", () => {
  it("jedes zugeordnete HA-Symbol hat eine eigene Linien-Zeichnung", () => {
    expect(Object.entries(MDI_MAP).filter(([, v]) => !PATHS[v])).toEqual([]);
  });
});

describe("Ausgeblendete Kachel gibt ihren Platz frei", () => {
  // Seite „heute“: Musik (nur wenn etwas läuft) über der Liste „Modi“, links die Termine
  const layout = { termine: { x: 0, y: 1, w: 7, h: 7 }, musik: { x: 8, y: 1, w: 4, h: 3 }, modi: { x: 8, y: 4, w: 4, h: 4 } };
  it("die Kachel darunter wächst nach oben in die Lücke", () => {
    const out = fillGaps(layout, ["termine", "modi"]);
    expect(out.modi).toEqual({ x: 8, y: 1, w: 4, h: 7 });
    expect(out.termine).toEqual(layout.termine);
  });
  it("alles sichtbar: nichts ändert sich", () => {
    expect(fillGaps(layout, ["termine", "musik", "modi"])).toEqual(layout);
  });
  it("andere Spaltenbreite: kein Wachsen", () => {
    expect(fillGaps({ ...layout, modi: { x: 8, y: 4, w: 3, h: 4 } }, ["termine", "modi"]).modi).toEqual({ x: 8, y: 4, w: 3, h: 4 });
  });
  it("steht in der Lücke eine Alternative, bleibt alles", () => {
    const alt = { ...layout, ruhe: { x: 8, y: 1, w: 4, h: 3 } };
    expect(fillGaps(alt, ["termine", "modi", "ruhe"]).modi).toEqual(layout.modi);
  });
  it("ohne Nachbarn darunter wächst die Kachel darüber bzw. daneben", () => {
    expect(fillGaps({ a: { x: 0, y: 0, w: 6, h: 4 }, b: { x: 0, y: 4, w: 6, h: 4 } }, ["a"]).a).toEqual({ x: 0, y: 0, w: 6, h: 8 });
    expect(fillGaps({ a: { x: 0, y: 0, w: 6, h: 8 }, b: { x: 6, y: 0, w: 6, h: 8 } }, ["a"]).a).toEqual({ x: 0, y: 0, w: 12, h: 8 });
  });
});

describe("Infos dort, wo das Foto ruhig ist", () => {
  // 32×32 Helligkeit: unruhiges Schachbrett, nur oben rechts ein ruhiger, dunkler Himmel
  const luma = (calm: (x: number, y: number) => boolean, aspect = 1280 / 800): Luma => ({
    w: 32,
    h: 32,
    aspect,
    data: Array.from({ length: 32 * 32 }, (_, i) => {
      const [x, y] = [i % 32, Math.floor(i / 32)];
      return calm(x, y) ? 0.2 : (x + y) % 2 ? 0.9 : 0.2;
    }),
  });
  const quiet = (x: number, y: number) => x >= 16 && y < 16;
  const quarters = [
    { x: 0, y: 0.5, w: 0.5, h: 0.5 },
    { x: 0, y: 0, w: 0.5, h: 0.5 },
    { x: 0.5, y: 0, w: 0.5, h: 0.5 },
  ];

  it("wählt die ruhigste Region aus den Helligkeitswerten", () => {
    expect(calmest(luma(quiet), 1280 / 800, quarters)).toBe(2);
  });

  it("bleibt, wo der Block steht, wenn es dort schon ruhig genug ist", () => {
    expect(calmest(luma(() => true), 1280 / 800, quarters)).toBe(0);
    expect(calmest(luma((x, y) => quiet(x, y) || (x < 16 && y >= 16)), 1280 / 800, quarters)).toBe(0);
  });

  it("rückt die Kachelgruppe als Block und spiegelt den Verlauf mit", () => {
    const g = { w: 1280, h: 800, padX: 56, padY: 48, gap: 16, cols: 12, rows: 8 };
    // Bilderrahmen: Uhr + Datum unten links
    const layout = { uhr: { x: 0, y: 5, w: 4, h: 2 }, datum: { x: 0, y: 7, w: 4, h: 1 } };
    const s = smartShift(layout, ["uhr", "datum"], g, luma(quiet), true)!;
    expect(s.flipX && s.flipY).toBe(true);
    expect(s.dx).toBeGreaterThan(0);
    expect(s.dy).toBeLessThan(0);
    // zu groß (mehr als die halbe Fläche) oder ohne Kacheln: nichts tun
    expect(smartShift({ a: { x: 0, y: 0, w: 12, h: 5 } }, ["a"], g, luma(quiet), false)).toBeUndefined();
    expect(smartShift(layout, [], g, luma(quiet), false)).toBeUndefined();
    expect(smartShift(layout, ["uhr", "datum"], g, luma(() => true), false)).toBeUndefined();
  });
});
