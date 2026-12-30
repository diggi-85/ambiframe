// Sammelt alle Texte, die übersetzt werden müssen: t("…")-Aufrufe und Beschriftungen der Editor-Formulare
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const SRC = join(__dirname, "..", "src");

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : p.endsWith(".ts") && !p.endsWith("i18n-en.ts") ? [p] : [];
  });

const STR = String.raw`"((?:[^"\\\n]|\\.)*)"`;
const unescape = (s: string) => s.replace(/\\n/g, "\n").replace(/\\"/g, '"').replace(/\\\\/g, "\\");

/** HA-Domänen und Aktionsnamen, die in Listen wie [x, "y"] auftauchen, aber kein Text sind */
const CODE_WORDS = new Set(
  "binary_sensor camera climate counter device_tracker image input_button more_info on perform person sensor waste weather calendar light switch cover media_player vacuum lawn_mower script scene input_boolean input_number number event headline zone light dark landscape portrait tap_action hold_action live alarm media".split(" "),
);

/** Texte, die nicht übersetzt werden: Code, Beispiele, Links, reine Zahlen */
const isCode = (s: string) =>
  CODE_WORDS.has(s) ||
  !/[A-Za-zÄÖÜäöüß]{2,}/.test(s) || /^(https?:|\/|\{\{|mdi:|media-source:|#)/.test(s) || /^[a-z_]+\.[a-z0-9_.…*]+$/.test(s) || /^[A-Z]{2,}$/.test(s);

export const collectKeys = (): Set<string> => {
  const keys = new Set<string>();
  const add = (s: string) => {
    const v = unescape(s);
    if (v && !isCode(v)) keys.add(v);
  };
  for (const file of files(SRC)) {
    const src = readFileSync(file, "utf8");
    for (const m of src.matchAll(new RegExp(String.raw`\bt\(\s*` + STR, "g"))) {
      const v = unescape(m[1]);
      if (v.includes(" ")) keys.add(v);
      else add(m[1]);
    }
    // t({ a: "…", b: "…" }[x]) – Werte des Objekts
    for (const m of src.matchAll(/\bt\(\{([^}]*)\}\[/g)) for (const v of m[1].matchAll(new RegExp(STR, "g"))) add(v[1]);
    const form = /editor[\\/](fields[\\/]\w+|form|profiles)\.ts$|panel[\\/]editor\.ts$|registry\.ts$|styles\.ts$|sound\.ts$|widgets[\\/](media|news)\.ts$|touch-editor\.ts$/.test(file);
    // Reiter des Editors: ["seiten", "Seiten"]
    if (/panel[\\/]editor\.ts$/.test(file)) for (const m of src.matchAll(new RegExp(String.raw`\["[a-z]+", ` + STR + String.raw`\]`, "g"))) add(m[1]);
    if (form) {
      for (const m of src.matchAll(new RegExp(String.raw`\b(label|help|addLabel|autoLabel|name|short|hint): ` + STR, "g"))) add(m[2]);
      for (const m of src.matchAll(new RegExp(String.raw`placeholder: ` + STR, "g"))) add(m[1]);
      // Optionen und Vorschläge: [wert, "Beschriftung"]
      for (const m of src.matchAll(new RegExp(String.raw`\[\s*(?:undefined|true|false|-?[\d.]+|"[^"\n]*")\s*,\s*` + STR + String.raw`\s*\]`, "g"))) add(m[1]);
      // itemLabel-Rückfallwerte: ?? "Entität"
      for (const m of src.matchAll(new RegExp(String.raw`itemLabel:[^\n]*?(?:\?\?|\|\|) ` + STR, "g"))) add(m[1]);
    }
  }
  // Wetterbegriffe, Saugerzustände, Warnstufen, Bewertungen, Zusammenfassungs-Titel (werden über Tabellen übersetzt)
  const tables: [string, RegExp][] = [
    ["panel/touch-editor.ts", /\btext: "([^"]+)"/g],
    ["editor/page-recipes.ts", /\b(?:label|title|hint|why|name): "([^"]+)"/g],
    ["editor/suggest.ts", /\b(?:name|title|hint|why|only): "([^"]+)"/g],
    ["editor/moment-recipes.ts", /\blabel: "([^"]+)"/g],
    ["editor/moment-wizard.ts", /\b(?:label|name|hint): "([^"]+)"/g],
    ["editor/moment-text.ts", /^\s+[a-z_]+: "([^"]+)",$/gm],
    ["display/controls.ts", /\b[a-z]+: "([^"]+)"(?=[,\s][^\n]*\};$)/gm],
    ["icons.ts", /\["\w+", "([^"]+)"\]/g],
    ["widgets/life.ts", /^\s+[a-z]+: "([^"]+)",$/gm],
    ["widgets/life.ts", /\[[\d]+|Infinity, "([^"]+)", "/g],
    ["widgets/life.ts", /\[-?[\dInfinity]+, "([^"]+)",/g],
    ["widgets/life.ts", /^\s+[a-z]+: \["([^"]+)", "/gm],
    ["widgets/summary.ts", /(?:morning|midday|evening): "([^"]+)"/g],
    // Studio: Titel der Gruppen, Reiter mit Untertitel, Palettengruppen; Zusätze der Schriften
    ["panel/studio.ts", /this\.(?:f|globalF)old\(\s*"[^"]+",\s*"([^"]+)"/g],
    ["panel/studio.ts", /^ {2}\["[a-z]+", "([^"]+)", "/gm],
    ["panel/studio.ts", /^ {2}\["[a-z]+", "[^"]+", "([^"]+)"\],$/gm],
    ["styles.ts", /^ {2}\["([^"]+)", \["/gm],
    ["scenes.ts", /^ {2}\w+: \["([^"]+)", "/gm],
    ["scenes.ts", /^ {2}\w+: \["[^"]+", "([^"]+)"\]/gm],
    ["scenes.ts", /^ {2}\["([^"]+)", \["/gm],
    ["editor/scene-gallery.ts", /^ {2}\[\d, "([^"]+)"\]/gm],
    ["editor/fields/shared.ts", /=== "serif" \? "([^"]+)"/g],
    ["editor/fields/shared.ts", /=== "serif" \? "[^"]+" : "([^"]+)"/g],
    // Gründe für den Notfallmodus
    ["panel/display-panel.ts", /enterSafe\("([^"]+)"/g],
    ["panel/display-panel.ts", /if \(this\.(?:urlSafe|forcedSafe)\) return "([^"]+)"/g],
    // Fehler vom Server – errText() übersetzt sie
    ["../../custom_components/ambiframe/websocket.py", /send_error\(\s*msg\["id"\],\s*"\w+",\s*"([^"]+)"/g],
    ["../../custom_components/ambiframe/store.py", /raise HomeAssistantError\("([^"]+)"\)/g],
  ];
  for (const [file, re] of tables) {
    const src = readFileSync(join(SRC, file), "utf8");
    for (const m of src.matchAll(re)) if (m[1]) add(m[1]);
  }
  return keys;
};
