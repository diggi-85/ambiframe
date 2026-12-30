// Farben folgen: jeder Stil färbt sich mit Cover, Foto, Palette und eigener Farbe – ganz, lesbar und nur, wenn man es will
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { hexRgb, literals, recolor, toHsl, turn } from "../src/recolor";
import { contrastOn as contrast, hasMotif, PALETTE_GROUPS, PALETTES, THEME_DEFS, tint, tonesOf } from "../src/styles";

const MODES = ["light", "dark"] as const;
const follows = THEME_DEFS.filter((d) => !d.still);
const near = (hex: string, h: number, by: number) => Math.abs(turn(toHsl(hex)!.h, h)) <= by;

describe("Stile folgen den Farben", () => {
  it("ohne Farbquelle ändert sich nichts, E-Ink bleibt immer schwarz-weiß", () => {
    for (const d of THEME_DEFS) for (const m of MODES) expect(tint(d.id, m, {})).toEqual({});
    for (const d of THEME_DEFS.filter((x) => x.still)) for (const m of MODES) expect(tint(d.id, m, { tones: tonesOf({ h: 0, s: 0.8, l: 0.5 }), set: PALETTES.ozean[m] })).toEqual({});
  });

  it.each([0, 45, 140, 215, 290])("jeder Stil nimmt den Farbton %i an – Grund, Akzent und Bild im Hintergrund", (h) => {
    for (const d of follows)
      for (const m of MODES) {
        const t = { ...d[m], ...tint(d.id, m, { tones: tonesOf({ h, s: 0.7, l: 0.5 }) }) } as Record<string, string>;
        const at = `${d.id} ${m} ${h}`;
        expect(near(t.accent, h, 42), `${at} Akzent ${t.accent}`).toBe(true);
        for (const c of literals(t["bg-art"] ?? "")) {
          const x = toHsl(`#${hexRgb(c)}`);
          if (x && x.s > 0.25 && x.l > 0.12 && x.l < 0.92) expect(Math.abs(turn(x.h, h)) <= 60, `${at} Bild ${hexRgb(c)}`).toBe(true);
        }
      }
  });

  it("Schrift und Akzent bleiben in jeder Palette lesbar", () => {
    for (const d of follows)
      for (const m of MODES)
        for (const [id, p] of Object.entries(PALETTES)) {
          const t = tint(d.id, m, { set: p[m] });
          expect(contrast(p[m].ink!, t.bg ?? d[m].bg), `${d.id} ${m} ${id} Schrift`).toBeGreaterThanOrEqual(4.5);
          expect(contrast(t.accent ?? d[m].accent, t.bg ?? d[m].bg), `${d.id} ${m} ${id} Akzent`).toBeGreaterThanOrEqual(3);
        }
  });

  it("sanfte Töne bleiben sanft: aus hellem Orange wird kein grelles Türkis", () => {
    const colorful = (v: string) => literals(v).map((c) => (Math.max(...c) - Math.min(...c)) / 255)[0];
    for (const to of ["#0c7f7f", "#14806a", "#2a45c9", "#c0203f"]) {
      const { x } = recolor({ x: "#f0b394" }, { map: [["#b5452a", toHsl(to)]], more: [] });
      expect(colorful(x), `${to} → ${x}`).toBeLessThanOrEqual(colorful("#f0b394") * 1.2 + 0.01);
      expect(colorful(x), `${to} → ${x}`).toBeGreaterThan(0.1);
    }
  });

  it("Gelb wird nie zu Schlamm: kein dunkler Grund in Oliv, und mit zweitem Ton trägt der die Fläche", () => {
    const olive = (hex: string) => {
      const x = toHsl(hex)!;
      return x.s > 0.2 && x.h > 42 && x.h < 115;
    };
    for (const d of follows.filter((x) => x.id !== "roehre"))
      for (const h of [30, 45, 55, 70, 90]) {
        const t = { ...d.dark, ...tint(d.id, "dark", { tones: tonesOf({ h, s: 0.7, l: 0.5 }) }) } as Record<string, string>;
        for (const k of ["bg", "card", "paper-1", "paper-2", "paper-3"]) if (t[k]?.startsWith("#")) expect(olive(t[k]), `${d.id} ${h} ${k} ${t[k]}`).toBe(false);
      }
    const t = tint("papierschnitt", "dark", { tones: [{ h: 50, s: 0.8, l: 0.6 }, { h: 215, s: 0.6, l: 0.4 }, { h: 10, s: 0.5, l: 0.4 }] });
    expect(near(t.bg, 215, 20), `Grund ${t.bg}`).toBe(true);
    expect(near(t.accent, 50, 20), `Akzent ${t.accent}`).toBe(true);
  });

  it("Bild im Hintergrund: gefärbt, wie der Stil oder keins", () => {
    const tones = tonesOf({ h: 350, s: 0.7, l: 0.5 });
    expect(hasMotif("papierschnitt")).toBe(true);
    expect(tint("papierschnitt", "light", { tones })["bg-art"]).toBeTruthy();
    expect(tint("papierschnitt", "light", { tones, motif: "style" })["bg-art"]).toBeUndefined();
    expect(tint("papierschnitt", "light", { tones, motif: "none" })["bg-art"]).toBe("none");
    expect(tint("papierschnitt", "light", { set: { art: "#2255cc" } })["bg-art"]).toBeTruthy();
  });
});

describe("Paletten", () => {
  it("stehen vollständig in den Gruppen und sind auch dem Server bekannt", () => {
    expect(PALETTE_GROUPS.flatMap(([, ids]) => ids).sort()).toEqual(Object.keys(PALETTES).sort());
    const py = /^PALETTES: Final = \(([\s\S]*?)^\)/m.exec(readFileSync("../custom_components/ambiframe/const.py", "utf8"))![1];
    expect([...py.matchAll(/"([^"]+)"/g)].map((m) => m[1]).sort()).toEqual([...Object.keys(PALETTES), "eigen", "stil", "tagesverlauf"].sort());
  });
});
