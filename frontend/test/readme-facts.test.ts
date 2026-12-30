// README-Zahlen kommen aus dem Code: jede Angabe wie „38 styles“ / „38 Stile“ muss stimmen, sonst schlägt der Test fehl
// (und deploy.sh rollt nicht aus). So veraltet die Store-Seite nie wieder still.
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import fonts from "../src/fonts.json";
import { LANGS } from "../src/i18n";
import { AMBIENT_OPTIONS, TRANSITION_OPTIONS } from "../src/editor/schemas";
import { SCENES } from "../src/scenes";
import { THEMES } from "../src/styles";
import { WIDGETS } from "../src/widgets/registry";

const FACTS: { name: string; count: number; en: RegExp; de: RegExp }[] = [
  { name: "Stile", count: THEMES.length, en: /(\d+) styles\b/gi, de: /(\d+) Stile\b/g },
  { name: "Widgets", count: Object.keys(WIDGETS).length, en: /(\d+) widgets\b/gi, de: /(\d+) Widgets\b/g },
  { name: "Animationen", count: AMBIENT_OPTIONS.filter(([id]) => !["none", "signature", "scene"].includes(id) && !(id in SCENES)).length, en: /(\d+) (?:calm )?ambient animations\b/gi, de: /(\d+) (?:ruhige )?Hintergrund-Animationen\b/g },
  { name: "Bewegte Bilder", count: Object.keys(SCENES).length, en: /(\d+) moving pictures\b/gi, de: /(\d+) bewegte Bilder\b/g },
  { name: "Seitenwechsel", count: TRANSITION_OPTIONS.filter(([id]) => id !== "random").length, en: /(\d+) page transitions\b/gi, de: /(\d+) Seitenwechsel\b/g },
  { name: "Schriften", count: (fonts as unknown[]).length, en: /(\d+) fonts\b/gi, de: /(\d+) Schriften\b/g },
  { name: "Sprachen", count: LANGS.length, en: /(\d+) languages\b/gi, de: /(\d+) Sprachen\b/g },
];

const read = (f: string) => readFileSync(new URL(`../../${f}`, import.meta.url), "utf8");

describe("README-Zahlen stimmen mit dem Code überein", () => {
  for (const [file, lang] of [["README.md", "en"], ["README.de.md", "de"]] as const) {
    it(file, () => {
      const text = read(file);
      for (const f of FACTS) {
        const found = [...text.matchAll(f[lang])].map((m) => Number(m[1]));
        expect(found.length, `${file}: „${f.name}“ wird nirgends genannt`).toBeGreaterThan(0);
        expect(found, `${file}: ${f.name}`).toEqual(found.map(() => f.count));
      }
    });
  }
});

describe("README-Bilder liegen im Repo", () => {
  for (const file of ["README.md", "README.de.md"]) {
    it(file, () => {
      const paths = [...read(file).matchAll(/raw\.githubusercontent\.com\/diggi-85\/ambiframe\/main\/(docs\/[^\s"')]+)/g)].map((m) => m[1]);
      expect(paths.length).toBeGreaterThan(10);
      expect(paths.filter((p) => !existsSync(new URL(`../../${p}`, import.meta.url)))).toEqual([]);
    });
  }
});

it("die versprochene Mindestversion von Home Assistant ist die älteste, die wirklich getestet wird", () => {
  const [oldest] = read(".github/workflows/ci.yml").match(/(?<=ha: ")[\d.]+/g)!;
  expect(JSON.parse(read("hacs.json")).homeassistant).toBe(`${oldest}.0`);
  for (const file of ["README.md", "README.de.md"]) expect(read(file), file).toContain(`Assistant-${oldest}%2B`);
});
