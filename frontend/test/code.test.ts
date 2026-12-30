// Prüft den Code selbst: Ballast, der liegen geblieben ist, und Fehler, die erst im Dauerbetrieb auffallen
import { build } from "esbuild";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { EN } from "../src/i18n-en";
// @ts-expect-error – Bauwerkzeug ohne Typen
import { litFix } from "../tools/lit-fix.mjs";
import { collectKeys } from "./i18n-keys";

const ROOT = join(__dirname, "..");
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? (f === "visual" ? [] : walk(p)) : /\.(ts|mjs|js)$/.test(f) ? [p] : [];
  });
const read = (dir: string) => Object.fromEntries(walk(join(ROOT, dir)).map((p) => [relative(ROOT, p), readFileSync(p, "utf8")]));
const src = read("src");
const others = { ...read("test"), ...read("tools"), "demo/main.js": readFileSync(join(ROOT, "demo/main.js"), "utf8") };
const bare = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|\s)\/\/.*$/gm, "$1");
const code = Object.fromEntries(Object.entries(src).map(([f, s]) => [f, bare(s)]));
const words = (s: string) => new Set(s.match(/[\w-]+/g));
const find = (check: (s: string, file: string) => (string | false | undefined)[]) =>
  Object.entries(code).flatMap(([f, s]) => check(s, f).filter(Boolean).map((x) => `${f}: ${x}`));

describe("Ballast", () => {
  let graph: Record<string, string[]>;
  let loaded: Set<string>;
  beforeAll(async () => {
    const r = await build({
      absWorkingDir: ROOT, entryPoints: ["src/main.ts", "src/card.ts"], outdir: "x", write: false, metafile: true, bundle: true, splitting: true, format: "esm",
      define: { __WB_VERSION__: '""' }, plugins: [litFix], logLevel: "error",
    });
    const files = Object.entries(r.metafile.inputs).filter(([f]) => f.startsWith("src/"));
    loaded = new Set(files.map(([f]) => f));
    // nur feste Importe: was erst bei Bedarf kommt, macht keinen Kreis
    graph = Object.fromEntries(files.map(([f, x]) => [f, x.imports.filter((i) => i.kind === "import-statement" && i.path.startsWith("src/")).map((i) => i.path)]));
  });

  it("jede Datei wird gebraucht", () => {
    const onlyTypes = ["src/env.d.ts", "src/types.ts"];
    expect(Object.keys(src).filter((f) => !loaded.has(f) && !onlyTypes.includes(f))).toEqual([]);
  });

  it("keine Datei lädt sich im Kreis", () => {
    const done = new Set<string>();
    const circles: string[] = [];
    const visit = (f: string, path: string[]): void => {
      if (path.includes(f)) return void circles.push([...path.slice(path.indexOf(f)), f].join(" → "));
      if (done.has(f)) return;
      for (const x of graph[f] ?? []) visit(x, [...path, f]);
      done.add(f);
    };
    Object.keys(graph).forEach((f) => visit(f, []));
    expect(circles).toEqual([]);
  });

  it("Kachelpakete bleiben aus dem Start heraus", () => {
    const start = new Set<string>();
    const visit = (f: string): void => {
      if (start.has(f)) return;
      start.add(f);
      (graph[f] ?? []).forEach(visit);
    };
    visit("src/main.ts");
    const packed = Object.keys(graph).filter((f) => f.startsWith("src/widgets/tiles-")).flatMap((f) => [f, ...graph[f]]);
    expect(packed.length).toBeGreaterThan(20);
    expect(packed.filter((f) => start.has(f))).toEqual([]);
  });

  it("alles Exportierte hat einen Nutzer", () => {
    const seen = new Map<string, number>();
    for (const s of [...Object.values(code), ...Object.values(others).map(bare)]) for (const w of s.match(/[\w$]+/g) ?? []) seen.set(w, (seen.get(w) ?? 0) + 1);
    expect(find((s) => [...s.matchAll(/^export (?:async )?(?:const|let|function|class|type|interface) (\w+)/gm)].map((m) => seen.get(m[1])! < 2 && m[1]))).toEqual([]);
  });

  it("keine Übersetzung ohne Text", () => {
    const keys = collectKeys();
    const all = [...Object.values(src), readFileSync(join(ROOT, "src/fonts.json"), "utf8")].join("\n").replace(/\\"/g, '"').replace(/\\n/g, "\n");
    const texts = Object.entries(src).filter(([f]) => /i18n-(en|fr|nl)\.ts$/.test(f)).map(([, s]) => s.replace(/\\"/g, '"').replace(/\\n/g, "\n"));
    const inCode = (k: string) => all.split(k).length - 1 > texts.reduce((n, s) => n + s.split(k).length - 1, 0);
    expect(Object.keys(EN).filter((k) => !keys.has(k) && !inCode(k))).toEqual([]);
  });

  it("keine CSS-Klasse, die niemand vergibt", () => {
    const css = /css`[\s\S]*?`/g;
    const html = Object.values(code).join("\n").replace(css, "");
    const known = words(html);
    // zusammengesetzte Klassen wie m-${art}
    const starts = new Set([...html.matchAll(/([\w-]+)\$\{/g)].map((m) => m[1]));
    const built = (c: string) => [...c].some((_, i) => starts.has(c.slice(0, i)));
    const rules = (s: string) => (s.match(css) ?? []).join("\n").replace(/\{[^{}]*\}/g, "{}");
    expect(find((s) => [...new Set([...rules(s).matchAll(/\.([a-z][\w-]*)/g)].map((m) => m[1]))].map((c) => !known.has(c) && !built(c) && `.${c}`))).toEqual([]);
  });
});

describe("Fehler im Dauerbetrieb", () => {
  it("wer am Fenster oder an der Seite lauscht oder einen Takt startet, räumt wieder auf", () => {
    expect(
      find((s) => [
        ...[...s.matchAll(/\b(?:window|document|visualViewport|matchMedia\([^\n]*?\))\??\.addEventListener\(\s*"([\w-]+)"([^\n]*)/g)].map((m) => !s.includes(`removeEventListener("${m[1]}"`) && !/once: true/.test(m[2]) && `lauscht auf ${m[1]}`),
        /setInterval\(/.test(s) && !/clearInterval\(/.test(s) && "setInterval ohne clearInterval",
        /new (Resize|Intersection|Mutation)Observer/.test(s) && !/\.(disconnect|unobserve)\(/.test(s) && "Observer ohne disconnect",
      ]),
    ).toEqual([]);
  });

  it("nichts zum Suchen von Fehlern vergessen, kein fremdes HTML", () => {
    // card.ts baut seine Karte ohne Lit, scene.ts zeichnet als Text; beides ist fester Text ohne Werte aus der Konfiguration (moving-pictures.test.ts)
    expect(find((s, f) => [...s.matchAll(/\bdebugger\b|console\.log|unsafeHTML\(|\beval\(|new Function|innerHTML\s*=/g)].map((m) => !["src/card.ts", "src/display/scene.ts"].includes(f) && m[0]))).toEqual([]);
  });

  it("eine Schrift je Stil: Kacheln und Display nehmen nur die des Stils", () => {
    const own = ["src/display/safe.ts"]; // Notfallmodus: ohne Stil und ohne Netz
    expect(find((s, f) => /^src\/(display|widgets)\//.test(f) && !own.includes(f) ? [...s.matchAll(/font-family:\s*([^;}\n]+)/g)].map((m) => !/^(var\(|inherit)/.test(m[1]) && m[1]) : [])).toEqual([]);
  });

  it("kein Element überschreibt remove() – sonst lässt es sich nicht mehr entfernen", () => {
    expect(find((s) => [...s.matchAll(/^  (?:private |async )*remove\(/gm)].map((m) => m[0].trim()))).toEqual([]);
  });
});
