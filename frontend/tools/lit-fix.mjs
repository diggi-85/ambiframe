// Lit 3.3.3 lässt beim Entfernen eines Listeneintrags (repeat) dessen End-Platzhalter im DOM liegen – auf einem Display,
// das nie neu lädt, einer je Seitenwechsel. Entfällt, sobald Lit das selbst behebt: dann bricht der Bau hier ab.
import { readFile } from "node:fs/promises";

const BUG = "o._$AR(),o._$AA.remove()";

export const litFix = {
  name: "lit-fix",
  setup(b) {
    b.onLoad({ filter: /lit-html[\\/]directive-helpers\.js$/ }, async ({ path }) => {
      const src = await readFile(path, "utf8");
      if (src.split(BUG).length !== 2) throw new Error("lit-fix passt nicht mehr zu dieser Lit-Version – prüfen, ob removePart beide Platzhalter entfernt");
      return { contents: src.replace(BUG, `${BUG},o._$AB?.remove()`), loader: "js" };
    });
  },
};
