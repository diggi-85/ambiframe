// Späte Zeitgeber (Foto, Seitenwechsel) zeichnen nicht mehr neu, wenn die Testumgebung weg ist
import { afterAll } from "vitest";

// Ohne „language“ im Test folgt die Oberfläche dem Browser (dort en-US): Eine alte Ansicht, die spät noch einmal zeichnet, stellte dann alle Texte auf Englisch
if (typeof document !== "undefined") Object.defineProperty(navigator, "language", { configurable: true, value: "de-DE" });

afterAll(async () => {
  if (typeof document === "undefined") return;
  document.body.replaceChildren();
  const display = customElements.get("af-display");
  if (display) display.prototype.requestUpdate = () => undefined;
  await new Promise((r) => setTimeout(r, 50));
});
