// Späte Zeitgeber (Foto, Seitenwechsel) zeichnen nicht mehr neu, wenn die Testumgebung weg ist
import { afterAll } from "vitest";

afterAll(async () => {
  if (typeof document === "undefined") return;
  document.body.replaceChildren();
  const display = customElements.get("af-display");
  if (display) display.prototype.requestUpdate = () => undefined;
  await new Promise((r) => setTimeout(r, 50));
});
