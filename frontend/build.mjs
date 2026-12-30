// Bündelt das Frontend zu custom_components/ambiframe/frontend/ambiframe.js und kopiert die Schriften.
import { build, context } from "esbuild";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { litFix } from "./tools/lit-fix.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, "..", "custom_components", "ambiframe", "frontend");
const watch = process.argv.includes("--watch");

// Variable Schriften lokal ausliefern: kein Google-Abruf, funktioniert auch ohne Internet
// Liste gemeinsam mit dem Frontend in src/fonts.json
const fonts = JSON.parse(readFileSync(join(root, "src", "fonts.json"), "utf8"));
const fontDir = join(out, "fonts");
rmSync(fontDir, { recursive: true, force: true });
mkdirSync(fontDir, { recursive: true });
for (const { pkg, file } of fonts) {
  cpSync(join(root, "node_modules", pkg, "files", file), join(fontDir, file));
}

// Versionsstempel: Displays vergleichen ihn mit dem Server und laden nach einem Update selbst neu
const version = new Date().toISOString();
writeFileSync(join(out, "version.json"), JSON.stringify({ version }) + "\n");

// Teilpakete (Studio, Kacheln, gemeinsamer Code) liegen neben ambiframe.js, damit ./fonts und ./sounds relativ passen.
// Der Hash im Namen sorgt dafür, dass kein Browser eine alte Fassung aus dem Zwischenspeicher nimmt.
for (const f of readdirSync(out)) if (/^(chunk|studio|scene|i18n-[a-z]+|tiles-[a-z]+)-.*\.js$/.test(f)) rmSync(join(out, f));

const options = {
  define: { __WB_VERSION__: JSON.stringify(version) },
  entryPoints: { ambiframe: join(root, "src", "main.ts") },
  outdir: out,
  entryNames: "[name]",
  splitting: true,
  bundle: true,
  format: "esm",
  target: "es2021",
  minify: !watch,
  sourcemap: watch ? "inline" : false,
  legalComments: "none", // stattdessen alle Lizenztexte gesammelt in THIRD_PARTY_LICENSES.txt
  metafile: true,
  plugins: [litFix],
  logLevel: "info",
};

/** Lizenztexte aller mitgelieferten Pakete (gebündelter Code laut esbuild + Schriften) – MIT, BSD und OFL verlangen das. */
function writeLicenses(...metas) {
  const pkgs = new Set(fonts.map((f) => f.pkg));
  for (const meta of metas)
    for (const input of Object.keys(meta.inputs)) {
      const m = input.match(/node_modules\/((?:@[^/]+\/)?[^/]+)\//);
      if (m) pkgs.add(m[1]);
    }
  const parts = [...pkgs].sort().map((pkg) => {
    const dir = join(root, "node_modules", pkg);
    const { version, license, main } = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
    const file = readdirSync(dir).find((f) => /^licen[cs]e/i.test(f));
    // Ohne eigene Datei (qrcode-generator) steht der Hinweis im Kopf des Quelltexts
    const text = file
      ? readFileSync(join(dir, file), "utf8")
      : readFileSync(join(dir, main ?? "index.js"), "utf8").split("\n").filter((l) => l.startsWith("//")).slice(0, 20).join("\n");
    if (!/copyright|license/i.test(text)) throw new Error(`Kein Lizenztext für ${pkg}`);
    return `${"=".repeat(78)}\n${pkg} ${version} (${license})\n${"=".repeat(78)}\n\n${text.trim()}\n`;
  });
  writeFileSync(join(out, "THIRD_PARTY_LICENSES.txt"), `Ambiframe bundles the following third-party software and fonts.\n\n${parts.join("\n")}`);
}

// Kleine Dashboard-Karte (lädt das große Bündel erst bei Bedarf), siehe src/card.ts
const card = {
  ...options,
  define: {},
  entryPoints: [join(root, "src", "card.ts")],
  outfile: join(out, "ambiframe-card.js"),
  outdir: undefined,
  splitting: false,
};

if (watch) {
  const ctx = await context(options);
  await ctx.watch();
  await (await context(card)).watch();
} else {
  writeLicenses((await build(options)).metafile, (await build(card)).metafile);
}
