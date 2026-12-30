// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { AfScene } from "../src/display/scene";
import { DRAW, HOLE_SHAPES } from "../src/display/scene-draw";
import { stage } from "../src/display/scene-kit";
import { AMBIENT_OPTIONS } from "../src/editor/fields/shared";
import { SCENES, SCENE_GROUPS, SCENE_OF, sceneOf } from "../src/scenes";
import { sourceOf } from "../src/editor/palette-picker";
import { toHsl } from "../src/recolor";
import { THEME_DEFS, pageLook } from "../src/styles";

const kinds = Object.keys(SCENES);
const SIZES = [[1280, 800], [820, 1180], [1600, 740], [390, 844], [1920, 1080]];

describe("Bewegte Bilder", () => {
  it("jeder Stil hat sein eigenes, keins kommt zweimal vor – nur E-Ink hat keins", () => {
    const base = THEME_DEFS.filter((d) => !d.still).map((d) => d.id);
    for (const id of base) expect(sceneOf(id), id).toBeTruthy();
    expect(sceneOf("eink")).toBeUndefined();
    const used = Object.values(SCENE_OF);
    expect(new Set(used).size).toBe(used.length);
    expect([...used].sort()).toEqual([...kinds].sort());
  });

  it("jedes ist gezeichnet, steht genau einmal in der Galerie und hat einen freien Namen; Python kennt dieselben", () => {
    expect(Object.keys(DRAW).sort()).toEqual([...kinds].sort());
    expect(SCENE_GROUPS.flatMap(([, list]) => list).sort()).toEqual([...kinds].sort());
    expect(new Set(AMBIENT_OPTIONS.map(([id]) => id)).size).toBe(AMBIENT_OPTIONS.length);
    const py = readFileSync("../custom_components/ambiframe/const.py", "utf8");
    const tuple = (name: string) => [...py.split(`${name}: Final = (`)[1].split("\n)")[0].matchAll(/"(\w+)"/g)].map((m) => m[1]);
    expect(tuple("SCENES").sort()).toEqual([...kinds].sort());
    expect(tuple("AMBIENTS").filter((k) => kinds.includes(k))).toEqual([]);
  });

  it("zeichnet in jeder Größe gültige Zahlen und bewegt nur, was der Grafikchip allein kann", () => {
    for (const kind of kinds)
      for (const [w, h] of SIZES) {
        const out = DRAW[kind](stage(w, h), { dark: true });
        expect(out, `${kind} ${w}×${h}`).not.toMatch(/NaN|undefined|Infinity|\[object/);
        expect((out.match(/<i /g) ?? []).length, kind).toBe((out.match(/<\/i>/g) ?? []).length);
        expect(out, kind).toContain("animation:");
        expect(out, kind).toContain("var(--ls)"); // Tempo folgt der Stärke
        expect(out, kind).not.toMatch(/<animate|filter:|stroke-dashoffset/);
      }
    const css = String(AfScene.styles);
    for (const [, body] of css.matchAll(/@keyframes \w+ \{([\s\S]*?)\n    \}/g)) for (const [, prop] of body.matchAll(/^\s+([a-z-]+):/gm)) expect(["transform", "opacity"]).toContain(prop);
    // jede benutzte Bewegung gibt es auch
    const known = new Set([...css.matchAll(/@keyframes (\w+)/g)].map((m) => m[1]));
    for (const kind of kinds) for (const [, name] of DRAW[kind](stage(1280, 800), { dark: false }).matchAll(/animation:(\w+)/g)) expect(known.has(name), `${kind}: ${name}`).toBe(true);
  });

  it("Papierschnitt: Alle Bögen folgen den gewählten Farben, nicht nur Karten und Schrift", () => {
    for (const mode of ["light", "dark"] as const) {
      const look = (src: object) => Object.fromEntries(pageLook("papierschnitt", mode, src).split(";").map((x) => x.split(/:(.*)/s).map((y) => y.trim())));
      const [own, dyed] = [look({}), look(sourceOf("eigen", "papierschnitt", mode, "#3060c0"))];
      const hue = (c: string) => toHsl(c)!.h;
      for (const name of ["--af-paper-sheet", "--af-paper-3", "--af-paper-hole"]) {
        expect(own[name], name).toBeTruthy();
        expect(Math.abs(hue(dyed[name]) - hue(own[name])), `${mode} ${name} ${own[name]} → ${dyed[name]}`).toBeGreaterThan(20);
      }
    }
  });

  it("Papierschnitt: Auch ganz verformt ragt keine Öffnung über die nächstgrößere", () => {
    for (const corner of HOLE_SHAPES)
      for (let i = 1; i < corner.length; i++) {
        const [outer, inner] = [corner[i - 1], corner[i]];
        const most = 1.5; // Stärke „deutlich“
        expect(inner.max * (1 + inner.breath * most)).toBeLessThan(outer.min * (1 - outer.breath * most));
      }
  });

  it("drei Stärken: jede läuft weiter und schneller; die eigene Farbe kommt nicht als HTML an", async () => {
    const style = async (props: object) => {
      const el = Object.assign(new AfScene(), { kind: "cutout", ...props });
      document.body.append(el);
      await el.updateComplete;
      const all = el.renderRoot.querySelector<HTMLElement>(".all")!;
      const out = { ls: +/--ls:([\d.]+)/.exec(all.getAttribute("style")!)![1], amp: +/--amp:([\d.]+)/.exec(all.getAttribute("style")!)![1], html: all.innerHTML };
      el.remove();
      return out;
    };
    const [a, b, c] = [await style({ strength: 1 }), await style({ strength: 2 }), await style({ strength: 3 })];
    for (const [x, y] of [[a, b], [b, c]]) expect(y.amp / y.ls / (x.amp / x.ls)).toBeGreaterThan(1.9);
    expect((await style({ tint: "<b>rot</b>" })).html).not.toContain("rot");
  });
});
