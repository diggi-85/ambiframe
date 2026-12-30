// Regeln für alle Stile: vollständige Farben, nur mitgelieferte Schriften in vorhandenen Stärken, Zahlen aus der
// Titelschrift, und Frontend und Backend kennen dieselben Werte
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { FONTS } from "../src/fonts";
import { CARD_STYLES, CARD_TOKENS, MERGED_THEMES, THEME_DEFS, THEMES, haThemeLook, haThemeName, liquidCard, sunLight } from "../src/styles";
import { themeGroups } from "../src/panel/studio";
import { AMBIENT_OPTIONS, PLACEHOLDER_OPTIONS } from "../src/editor/schemas";

const constPy = readFileSync(new URL("../../custom_components/ambiframe/const.py", import.meta.url), "utf8");
const pyTuple = (name: string): string[] => {
  const m = new RegExp(`^${name}: Final = \\(([\\s\\S]*?)\\)`, "m").exec(constPy);
  if (!m) throw new Error(`${name} fehlt in const.py`);
  return [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
};
const REQUIRED = ["bg", "ink", "ink-2", "ink-3", "line", "surface", "accent", "accent-soft", "cold", "alert", "good"];
const fontOf = (stack?: string) => FONTS.find((f) => stack?.startsWith(`"Ambiframe ${f.name.replace(/ \(.*\)$/, "")}"`));

describe.each(THEME_DEFS.map((t) => [t.id, t] as const))("Stil %s", (_id, t) => {
  it("hat alle Pflichtfarben in hell und dunkel", () => {
    for (const mode of [t.dark, t.light]) for (const key of REQUIRED) expect(mode[key], key).toBeTruthy();
  });

  it("nutzt nur mitgelieferte Schriften (oder Systemschriften mit mitgeliefertem Rückfall)", () => {
    for (const stack of [t.shared.display, t.shared.sans]) {
      if (fontOf(stack)) continue;
      // Systemschriften: Monospace ist überall da; sonst muss eine mitgelieferte Schrift einspringen
      expect(/monospace|"Ambiframe /.test(stack ?? ""), stack).toBe(true);
    }
  });

  it("verlangt keine Strichstärke, die die Titelschrift nicht hat", () => {
    const f = fontOf(t.shared.display);
    const weight = Number(t.shared["clock-weight"] ?? 300);
    if (!f) return;
    const [lo, hi = lo] = f.weight.split(" ").map(Number);
    expect(weight).toBeGreaterThanOrEqual(lo);
    expect(weight).toBeLessThanOrEqual(hi);
  });
});

describe("Stile insgesamt", () => {
  it("Backend und Frontend kennen dieselben wählbaren Stile", () => {
    expect(pyTuple("THEMES").sort()).toEqual(THEMES.map((t) => t.id).sort());
  });

  it("Jahreszeiten-Fassungen sind nicht wählbar und stehen nicht im Backend", () => {
    expect(THEMES.some((t) => t.id.startsWith("saison-"))).toBe(false);
    expect(pyTuple("THEMES").some((id) => id.startsWith("saison-"))).toBe(false);
  });

  it("jede Animation der Auswahl ist im Backend erlaubt", () => {
    const allowed = new Set([...pyTuple("AMBIENTS"), ...pyTuple("SCENES")]);
    for (const [id] of AMBIENT_OPTIONS) if (id) expect(allowed.has(id as string), String(id)).toBe(true);
  });

  it("jeder Stil benutzt nur eine Schrift – für Uhr, Titel, Werte und Texte", async () => {
    const { themeTokens } = await import("../src/styles");
    const css = themeTokens.map(String).join("\n");
    const blocks = [...css.matchAll(/--af-display: ([^;]+);[\s\S]*?--af-sans: ([^;]+);/g)];
    expect(blocks.length).toBeGreaterThan(THEMES.length);
    for (const [, display, sans] of blocks) expect(sans).toBe(display);
  });

  it("Platzhalter-Quellen und Kartenstile stimmen mit dem Backend überein", () => {
    expect(PLACEHOLDER_OPTIONS.map(([id]) => id).sort()).toEqual(pyTuple("PLACEHOLDERS").sort());
    expect(pyTuple("CARD_STYLES").sort()).toEqual(["glass", "none", "outline", "solid"]);
  });
});

describe("Zusammengelegte Stile", () => {
  it("zeigt Gold als Ruhig und Minimal als Klar, Weißgold als Ruhig in hell", async () => {
    const { normalizeTheme } = await import("../src/styles");
    expect(normalizeTheme("gold")).toEqual({ theme: "ruhig", light: false });
    expect(normalizeTheme("minimal")).toEqual({ theme: "klar", light: false });
    expect(normalizeTheme("weissgold")).toEqual({ theme: "ruhig", light: true });
    expect(normalizeTheme("gibtsnicht").theme).toBe("signature");
    // entfernte Stile → nächster Verwandter
    expect(normalizeTheme("glanz").theme).toBe("glass");
    expect(normalizeTheme("pastell").theme).toBe("wohnapp");
    expect(normalizeTheme("weihnachten").theme).toBe("saisonal");
  });
});

describe("Ränder pro Stil", () => {
  it("gibt Display und Seiteneditor dasselbe Raster", async () => {
    const { airOf, withAir } = await import("../src/styles");
    expect(airOf("lobby")).toBeGreaterThan(1);
    expect(airOf("leitsystem")).toBeLessThan(1);
    expect(airOf("ruhig")).toBe(1);
    expect(airOf("gold")).toBe(1); // zusammengelegt → Ruhig
    const g = { padX: 40, padY: 20, gap: 16, w: 1280 };
    expect(withAir(g, 1)).toBe(g);
    expect(withAir(g, 1.5)).toEqual({ padX: 60, padY: 30, gap: 16, w: 1280 });
    expect(withAir(g, 0)).toEqual({ padX: 0, padY: 0, gap: 0, w: 1280 });
  });
});

describe("Lesbarkeit aller Stile", () => {
  it("hält in hell und dunkel die Mindestkontraste für Zweittext, leisen Text und Akzent ein", async () => {
    const { THEME_DEFS, MIN_CONTRAST, worstContrast } = await import("../src/styles");
    const fails: string[] = [];
    for (const t of THEME_DEFS)
      for (const mode of ["dark", "light"] as const) {
        const v = t[mode];
        const ink = worstContrast(v.ink, v.bg, v.card); // auch auf der Karte, nicht nur auf dem Hintergrund
        if (ink == null) continue; // Hintergrund als Verlauf – nicht messbar
        for (const [key, min] of Object.entries(MIN_CONTRAST)) {
          const c = worstContrast(v[key], v.bg, v.card);
          if (c != null && c < Math.min(min, ink * 0.92) - 0.01) fails.push(`${t.id} ${mode} ${key} ${c.toFixed(2)}`);
        }
      }
    expect(fails).toEqual([]);
  });

  it("misst Kontraste wie WCAG – auch für halbdurchsichtige Farben", async () => {
    const { contrastOn } = await import("../src/styles");
    expect(contrastOn("#000000", "#ffffff")).toBeCloseTo(21, 0);
    expect(contrastOn("rgba(0, 0, 0, 0)", "#ffffff")).toBeCloseTo(1, 5);
    expect(contrastOn("linear-gradient(red, blue)", "#fff")).toBeNull();
  });
});

describe("Helle Stile auf Fotos", () => {
  it("nehmen die Flächen ihrer dunklen Fassung, eigene Einstellungen bleiben", async () => {
    const { onPhotoVars, worstContrast } = await import("../src/styles");
    for (const t of THEME_DEFS) {
      expect(onPhotoVars(t.id, () => false)).toContain(`--af-bg:${t.dark.bg};`);
      const c = worstContrast("#ffffff", t.dark.bg, t.dark.card);
      if (c != null) expect(c, t.id).toBeGreaterThan(4.5);
    }
    expect(onPhotoVars("bauhaus", (n) => n === "--af-card")).not.toContain("--af-card:");
    expect(onPhotoVars("gibtsnicht", () => false)).toBe("");
  });
});

describe("Bewegung von Zahlen, Balken und Diagrammen", () => {
  it("eigene Wahl vor alter Abschaltung vor Vorgabe des Stils", async () => {
    const { chartMotion, CHART_ANIMS } = await import("../src/styles");
    expect(chartMotion({ chart_motion: "spring", count_up: false }, "galerie")).toBe("spring");
    expect(chartMotion({ count_up: false }, "verspielt")).toBe("off");
    expect(chartMotion({}, "verspielt")).toBe("spring");
    expect(chartMotion({}, "galerie")).toBe("fade");
    expect(chartMotion(undefined, "standard")).toBe("soft");
    expect(CHART_ANIMS.off.bar).toBe("none");
    expect(CHART_ANIMS.soft.bar).toBeUndefined();
  });
});


describe("Umleitung alter Stile", () => {
  it("ist im Frontend und in const.py gleich und zeigt nur auf vorhandene Stile", () => {
    const m = /^MERGED_THEMES: Final = \{([\s\S]*?)\}/m.exec(constPy);
    expect(m, "MERGED_THEMES fehlt in const.py").toBeTruthy();
    const py = Object.fromEntries([...m![1].matchAll(/"([^"]+)": "([^"]+)"/g)].map((x) => [x[1], x[2]]));
    expect(py).toEqual(MERGED_THEMES);
    for (const to of Object.values(MERGED_THEMES)) expect(THEMES.some((x) => x.id === to), to).toBe(true);
  });
});

describe("Hemma-Stile", () => {
  const themes = {
    themes: {
      Hemma: {
        "hemma-color-teal": "#00C3D0",
        "accent-color": "var(--hemma-color-teal)",
        "hemma-color-green": "#30D158",
        modes: { light: { "hemma-color-red": "#FF4245" }, dark: {} },
      },
    },
  };

  it("folgen dem Hemma-Theme und lösen Verweise auf", () => {
    expect(haThemeLook(themes, "Hemma", "dark").colors).toEqual({ accent: "#00C3D0", good: "#30D158" });
  });

  it("dunkeln auf hellem Grund ab und nehmen Werte des Modus", () => {
    const c = haThemeLook(themes, "Hemma", "light").colors;
    expect(c.accent).toBe("color-mix(in srgb, #00C3D0 62%, #000)");
    expect(c.alert).toContain("#FF4245");
  });

  it("ohne Hemma bleibt alles beim Stil", () => {
    expect(haThemeLook(undefined, "Hemma", "dark").colors).toEqual({});
    expect(haThemeLook({ themes: {} }, "Hemma", "light").colors).toEqual({});
  });
});

describe("Wie mein HA-Theme", () => {
  const themes = {
    theme: "Nacht",
    themes: {
      Nacht: {
        "primary-background-color": "rgb(40,40,40)",
        "primary-text-color": "#ffffff",
        "ha-card-background": "rgba(0,0,0,0.4)",
        "primary-color": "#00c0e8",
        "warning-color": "#FF9230",
        "primary-font-family": '"Inter", sans-serif',
        "ha-card-border-radius": "28px",
        "error-color": "linear-gradient(red, blue)",
      },
      NurAkzent: { "accent-color": "#ff00aa", "primary-text-color": "#111" },
    },
  };

  it("übernimmt Hintergrund, Schrift und Karten gemeinsam – und dunkelt dann nicht ab", () => {
    const l = haThemeLook(themes, "Nacht", "light");
    expect(l.colors).toEqual({ bg: "rgb(40,40,40)", ink: "#ffffff", card: "rgba(0,0,0,0.4)", accent: "#00c0e8" });
    expect(l).toMatchObject({ warn: "#FF9230", font: '"Inter", sans-serif', radius: "28px" });
  });

  it("ohne Hintergrund keine Schriftfarbe (sonst womöglich hell auf hell), Verläufe zählen nicht als Farbe", () => {
    expect(haThemeLook(themes, "NurAkzent", "dark").colors).toEqual({ accent: "#ff00aa" });
    expect(haThemeLook(themes, "Nacht", "dark").colors.alert).toBeUndefined();
  });

  it("nimmt das gewählte oder das in HA aktive Theme; Hemma-Stile immer Hemma", () => {
    expect(haThemeName("ha_theme", "NurAkzent", themes)).toBe("NurAkzent");
    expect(haThemeName("ha_theme", undefined, themes)).toBe("Nacht");
    expect(haThemeName("hemma_schlicht", "NurAkzent", themes)).toBe("Hemma");
    expect(haThemeName("glass", "NurAkzent", themes)).toBeUndefined();
  });
});

describe("Analog", () => {
  it("ist wählbar und steht in genau einer Stil-Gruppe", () => {
    expect(THEMES.some((t) => t.id === "analog")).toBe(true);
    expect(themeGroups().filter(([, ids]) => ids.includes("analog")).map(([g]) => g)).toEqual(["Spezial"]);
  });

  it("hat Papierkorn, Karten ohne Schatten und Glas", () => {
    const t = THEME_DEFS.find((x) => x.id === "analog")!;
    for (const m of [t.dark, t.light]) {
      expect(m["bg-art"]).toContain("feTurbulence");
      expect(m["card-shadow"]).toBe("none");
      expect(m["card-filter"]).toBe("none");
    }
  });
});

describe("Liquid Glass", () => {
  it("Licht kommt mittags von oben, morgens von links, abends von rechts, nachts von oben", () => {
    expect(sunLight(180, 60)).toEqual({ angle: 180, x: 0, y: 1 });
    expect(sunLight(90, 5).angle).toBeLessThan(180);
    expect(sunLight(270, 5).angle).toBeGreaterThan(180);
    expect(sunLight(90, -10)).toEqual({ angle: 180, x: 0, y: 1 });
    expect(sunLight(undefined, undefined)).toEqual({ angle: 180, x: 0, y: 1 });
    // in 15°-Schritten: kleine Sonnenbewegungen ändern nichts
    expect(sunLight(120, 20)).toEqual(sunLight(121, 20.3));
    expect(sunLight(100, 10).angle % 15).toBe(0);
  });

  it("setzt Lichtkante und Sättigung nur bei Milchglas-Karten", () => {
    const glass = THEME_DEFS.find((x) => x.id === "glass")!.dark;
    const v = liquidCard(glass["card-filter"], glass["card-shadow"], "dark", sunLight(180, 60));
    expect(v["--af-card-filter"]).toBe("blur(26px) saturate(1.25) saturate(1.05)");
    expect(v["--af-card-shadow"]).toMatch(/^inset 0px 1.5px 0 rgba\(255, 255, 255, 0.36\)/);
    // äußerer Schatten des Stils bleibt, seine feste Lichtkante weicht der wandernden
    expect(v["--af-card-shadow"]).toContain("0 20px 50px rgba(0, 0, 30, 0.3)");
    expect(v["--af-card-shadow"]).not.toContain("inset 0 1px 0");
    expect(liquidCard("blur(22px)", "none", "light", sunLight(90, 10))["--af-card-shadow"]).not.toContain("none");
    expect(liquidCard("none", "none", "dark", sunLight(180, 60))).toEqual({});
    expect(liquidCard(undefined, undefined, "dark", sunLight(180, 60))).toEqual({});
  });
});

describe("Seitenwechsel und Momente je Stil", () => {
  it("jeder Stil hat einen Auftritt, alte Namen folgen dem Nachfolger, unbekannt steigt auf", async () => {
    const { themeMoment, themeTransition } = await import("../src/styles");
    expect(themeMoment("fallblatt")).toBe("flap");
    expect(themeMoment("roehre")).toBe("glow");
    expect(themeMoment("gibtsnicht")).toBe("rise");
    expect(themeTransition("papier")).toEqual({ type: "page", duration: 1.8 });
    expect(themeTransition("signature")).toEqual({ type: "morph", duration: 2 });
    expect(themeTransition("gibtsnicht")).toEqual({});
    for (const t of THEMES) expect(typeof themeMoment(t.id)).toBe("string");
  });

  it("neue Stile: Nachtwache bleibt immer dunkel, Röhre glimmt in beiden Modi", () => {
    const nw = THEME_DEFS.find((t) => t.id === "nachtwache")!;
    expect(nw.light.bg).toBe("#000000");
    expect(nw.dark.ink).toBe(nw.light.ink);
    const roehre = THEME_DEFS.find((t) => t.id === "roehre")!;
    expect(roehre.dark.glow).toBeTruthy();
    expect(roehre.light.glow).toBeTruthy();
  });
});

it("„ohne Fläche“ und „nur Umriss“ lassen auch vom Glanz des Stils nichts stehen", () => {
  for (const style of ["none", "outline"] as const) for (const token of CARD_TOKENS) expect(CARD_STYLES[style][token], `${style} ${token}`).toBeTruthy();
});
