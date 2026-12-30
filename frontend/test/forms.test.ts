// Formen je Stil (widgets/forms.ts): eindeutig, wählbar, nachts leise – und auf allen Flächen lesbar
import { describe, expect, it } from "vitest";
import { COMPOSITION, contrastOn, nightTokens, onPhotoVars, THEME_DEFS } from "../src/styles";
import { DAY_FORMS, FORMS, formOf, heat, HOUR_FORMS, hourStep, ROOM_FORMS, ROOMS, roomFormOf, TODAY_FORMS, warmth } from "../src/widgets/forms";

const def = (id: string) => THEME_DEFS.find((t) => t.id === id)!;

describe("Formen je Stil", () => {
  it("jede Kombination gibt es nur einmal, und jeder Stil steht in den Listen", () => {
    const seen = Object.values(FORMS).map((f) => f.join("/"));
    expect(new Set(seen).size).toBe(seen.length);
    for (const [id, [h, d, t]] of Object.entries(FORMS)) {
      expect(def(id), id).toBeTruthy();
      expect(HOUR_FORMS).toContain(h);
      expect(DAY_FORMS).toContain(d);
      expect(TODAY_FORMS).toContain(t);
    }
    for (const id of ["farbfeld", "papierschnitt", "sternkarte"]) expect(COMPOSITION[id], id).toBeTruthy();
  });

  it("eigene Wahl vor Stil, nachts die Grundform, Unbekanntes fällt auf den Stil zurück", () => {
    expect(formOf("hours", { theme: "swiss" })).toBe("table");
    expect(formOf("hours", { theme: "swiss" }, "beads")).toBe("beads");
    expect(formOf("hours", { theme: "swiss", night: true })).toBe("curve");
    expect(formOf("days", { theme: "swiss" }, "pins")).toBe("menu"); // Form der Stunden, bei Tagen ungültig
    expect(formOf("today", { theme: "gold" })).toBe(formOf("today", { theme: "ruhig" })); // zusammengelegter Stil
    expect(formOf("hours", { theme: "saison-weihnachten" })).toBe(formOf("hours", { theme: "saisonal" }));
    expect(formOf("hours", { theme: "gibtsnicht" })).toBe("curve");
  });

  it("zeigt nur so viele Stunden, wie nebeneinander passen", () => {
    expect(hourStep("columns", 12, 700)).toBe(1);
    expect(hourStep("table", 12, 700)).toBe(2);
    expect(hourStep("table", 24, 320)).toBe(8);
  });

  it("Räume: eigene Form je Stil, ab sechs Räumen und nachts die Zeilen", () => {
    for (const [id, f] of Object.entries(ROOMS)) {
      expect(def(id), id).toBeTruthy();
      expect(ROOM_FORMS).toContain(f);
    }
    expect(roomFormOf({ theme: "rams" }, 3)).toBe("fader");
    expect(roomFormOf({ theme: "rams" }, 3, "houses")).toBe("houses");
    expect(roomFormOf({ theme: "rams" }, 3, "gibtsnicht")).toBe("fader");
    expect(roomFormOf({ theme: "rams" }, 6, "houses")).toBe("rows");
    expect(roomFormOf({ theme: "rams", night: true }, 3)).toBe("rows");
    expect(roomFormOf({ theme: "boho" }, 3)).toBe("rows");
  });

  it("dieselbe Temperatur hat dieselbe Farbe, auch in Fahrenheit", () => {
    expect(warmth(20)).toBe(warmth(68, "°F"));
    expect(warmth(-20)).toBe(heat(0));
    expect(warmth(45)).toBe(heat(1));
  });
});

describe("Lesbarkeit auf den Flächen der neuen Formen", () => {
  it("Farbfeld: Schrift und Akzent auf allen Feldern und Temperaturen", () => {
    const fails: string[] = [];
    for (const mode of ["dark", "light"] as const) {
      const v = def("farbfeld")[mode];
      for (const k of Object.keys(v).filter((x) => /^(field|heat)-\d$/.test(x))) {
        for (const [fg, min] of [["heat-ink", 7], ["ink-2", 5], ["ink-3", 4.5], ["accent-text", 4.5], ["accent", 3]] as const) {
          const c = contrastOn(v[fg] ?? v.accent, v[k])!;
          if (c < min) fails.push(`${mode} ${fg} auf ${k} ${c.toFixed(2)}`);
        }
      }
    }
    expect(fails).toEqual([]);
  });

  it("Papierschnitt: Schrift auf allen Bögen", () => {
    const fails: string[] = [];
    for (const mode of ["dark", "light"] as const) {
      const v = def("papierschnitt")[mode];
      for (const k of ["paper-1", "paper-2", "paper-3"])
        for (const [fg, min] of [["ink", 4.5], ["ink-2", 4.5], ["ink-3", 3.6]] as const) {
          const c = contrastOn(v[fg], v[k])!;
          if (c < min) fails.push(`${mode} ${fg} auf ${k} ${c.toFixed(2)}`);
        }
    }
    expect(fails).toEqual([]);
  });

  it("auf Fotos nehmen Felder und Bögen die dunkle Fassung, weiße Schrift bleibt lesbar", () => {
    const vars = onPhotoVars("farbfeld", () => false) + onPhotoVars("papierschnitt", () => false);
    for (const [id, keys] of [["farbfeld", ["field-1", "field-5", "heat-0", "heat-5"]], ["papierschnitt", ["paper-1", "paper-2", "paper-3"]]] as const)
      for (const k of keys) {
        expect(vars).toContain(`--af-${k}:${def(id).dark[k]};`);
        expect(contrastOn("#ffffff", def(id).dark[k]), `${id} ${k}`).toBeGreaterThan(4.5);
      }
  });

  it("auf Fotos lösen sich Schilder mit der weißen Schrift neu auf (sonst Schwarz auf Schwarz)", () => {
    expect(onPhotoVars("leitsystem", () => false)).toContain("--af-f-bw-on:var(--af-ink);");
  });
  it("nachts leuchten weder Kacheln noch Pillen noch Farbfelder", () => {
    const css = String(nightTokens);
    for (const k of ["tile-on", "tile-on-ink", "tile-ic", "tile-ic-ink", "chip"]) expect(css, k).toMatch(new RegExp(`--af-${k}: rgba?\\(var\\(--af-night-rgb`));
    for (const k of Object.keys(def("farbfeld").light).filter((x) => /^field-\d$/.test(x))) expect(css, k).toContain(`--af-${k}: initial;`);
  });
  it("Röhre und Nachtwache bleiben auch in der hellen Fassung ohne weiße Kacheln", () => {
    for (const id of ["roehre", "nachtwache"]) expect(def(id).light["tile-on"]).toBe("var(--af-ink)");
  });

  it("großes Feld der Tagesvorschau: heller Text auf beiden Enden des Verlaufs", () => {
    const fails: string[] = [];
    for (const t of THEME_DEFS) {
      const ink = t.shared["f-on-lead"] ?? "#ffffff";
      for (const c of t.shared["f-lead"]?.match(/#[0-9a-f]{6}/g) ?? []) if (contrastOn(ink, c)! < 4.5) fails.push(`${t.id} ${c} ${contrastOn(ink, c)!.toFixed(2)}`);
    }
    expect(fails).toEqual([]);
  });

  it("Daheim: weiße Schrift auf jeder Raumfarbe", () => {
    const s = def("daheim").shared;
    for (let k = 0; k < 6; k++) expect(contrastOn("#ffffff", s[`heat-${k}`]!), `heat-${k}`).toBeGreaterThan(4.5);
  });

  it("eingeschaltete Kacheln: Schrift auf der Fläche des Stils", () => {
    const fails: string[] = [];
    for (const t of THEME_DEFS)
      for (const mode of ["dark", "light"] as const) {
        const v = t[mode];
        const own = v["tile-on"] === "var(--af-ink)";
        const c = own ? contrastOn(v.bg, v.ink) : contrastOn("#1c1c1e", "#f0f0f0");
        if (c != null && c < 4.5 && t.id !== "nachtwache") fails.push(`${t.id} ${mode} ${c.toFixed(2)}`);
      }
    expect(fails).toEqual([]);
  });
});
