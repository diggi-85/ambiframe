// Baut die Live-Demo nach demo/dist (npm run demo; vorher npm run build – Schriften, Töne, Fotos und Lizenzen kommen von dort).
import { build } from "esbuild";
import { cpSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { litFix } from "../tools/lit-fix.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const dist = join(here, "dist");
const ready = join(here, "..", "..", "custom_components", "ambiframe", "frontend");

rmSync(dist, { recursive: true, force: true });
await build({
  entryPoints: [join(here, "main.js")],
  outdir: dist,
  bundle: true,
  splitting: true, // Studio erst auf Klick
  format: "esm",
  target: "es2022",
  minify: true,
  legalComments: "none",
  loader: { ".yaml": "text" },
  define: { __WB_VERSION__: '"dev"' }, // keine Suche nach Updates
  logLevel: "info",
  plugins: [litFix],
});
for (const x of ["fonts", "sounds", "photos", "car", "THIRD_PARTY_LICENSES.txt"]) cpSync(join(ready, x), join(dist, x), { recursive: true });
cpSync(join(here, "dashboard.html"), join(dist, "dashboard.html"));
cpSync(join(here, "..", "..", "docs", "brand", "icon.svg"), join(dist, "icon.svg"));
