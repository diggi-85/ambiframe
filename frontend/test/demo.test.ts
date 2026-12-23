// Live-Demo (demo/): Seitenrunde passt zur Beispielkonfiguration, und nichts kommt von fremden Servern
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { load } from "js-yaml";
import { expect, it } from "vitest";

const root = join(__dirname, "..", "..");
const text = (file: string) => readFileSync(join(root, file), "utf8");

it("jede Seite der Demo-Runde gibt es", async () => {
  const path = "../demo/mock.js";
  const { demoConfig } = (await import(/* @vite-ignore */ path)) as { demoConfig: (raw: unknown) => { pages: { id: string }[]; events: { id: string }[] } };
  const config = demoConfig(load(text("examples/beispiel.yaml")));
  const round = JSON.parse(/const ROUND = (\[.*\]);/.exec(text("frontend/demo/main.js"))![1]) as string[];
  const pages = config.pages.map((p) => p.id);
  expect(round.filter((id) => !pages.includes(id))).toEqual([]);
  expect(config.events.map((e) => e.id)).toContain("klingel");
});

it("die Demo-Daten nennen keine fremde Adresse", () => {
  const urls = text("frontend/demo/mock.js").match(/https?:\/\/[^\s"'`)]+/g) ?? [];
  expect(urls.filter((u) => !/^https?:\/\/(www\.w3|example)\.org\//.test(u))).toEqual([]);
});

it("der 30-Sekunden-Tag nutzt nur Seiten, Knöpfe und Schalter, die es gibt", () => {
  const main = text("frontend/demo/main.js");
  const html = text("frontend/demo/index.html");
  const round = JSON.parse(/const ROUND = (\[.*\]);/.exec(main)![1]) as string[];
  const day = main.slice(main.indexOf("const DAY = ["), main.indexOf("const DAY_MS"));
  for (const [, page] of day.matchAll(/showPage\("(\w+)"\)/g)) expect(round).toContain(page);
  for (const [, id] of day.matchAll(/mock\.set\("([\w.]+)"/g)) expect(text("frontend/demo/mock.js")).toContain(`"${id}"`);
  for (const [, id] of html.matchAll(/data-do="(\w+)"/g)) expect(main).toMatch(new RegExp(`^  ${id}:`, "m"));
  // Antippen öffnet das mitgelieferte Beispiel-Dashboard, keine 404-Seite
  expect(main).toContain("dist/dashboard.html");
  expect(text("frontend/demo/build.mjs")).toContain("dashboard.html");
});
