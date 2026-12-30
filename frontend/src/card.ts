// Kleiner Einstieg für Dashboards: Karte „Ambiframe“. Sie lädt die eigentliche Anzeige erst, wenn sie gebraucht wird –
// so kann z. B. der Kiosk-Modus der HA-App (iPad) ein normales Dashboard öffnen und zeigt trotzdem Ambiframe im Vollbild.
//   type: custom:ambiframe-card
//   display: wohnzimmer
//   auto_reload: true   # optional: nach Updates und zur Selbstheilung selbst neu laden (lädt ganz HA neu) –
//                       # fehlt es, gilt „iPad/HA-App: selbst neu laden“ des Displays im Studio (Standard aus)

interface CardConfig {
  display?: string;
  auto_reload?: boolean;
}

// Gleiche Adresse wie das Panel (inkl. ?v=…), damit das Bündel nur einmal geladen wird
const BUNDLE = new URL(`ambiframe.js${new URL(import.meta.url).search}`, import.meta.url).href;

type Panel = HTMLElement & { hass?: unknown; display?: string; inCard?: boolean; autoReload?: boolean };

// Eigene kleine Übersetzung: die Wörterbücher lädt erst die Anzeige
const german = (): boolean => (document.documentElement.lang || navigator.language).startsWith("de");

class AmbiframeCard extends HTMLElement {
  private config: CardConfig = {};
  private current?: unknown;
  private panel?: Panel;
  private editing = false;

  setConfig(config: CardConfig): void {
    this.config = config ?? {};
    if (this.panel) {
      this.panel.display = this.config.display;
      this.panel.autoReload = this.config.auto_reload;
    }
    this.render();
  }

  set hass(hass: unknown) {
    this.current = hass;
    if (this.panel) this.panel.hass = hass;
    else this.render();
  }

  // Im Bearbeiten-Modus nur ein Platzhalter – sonst läge die Vollbild-Anzeige über dem Dashboard-Editor
  set editMode(on: boolean) {
    this.setEditing(on);
  }

  set preview(on: boolean) {
    this.setEditing(on);
  }

  private setEditing(on: boolean): void {
    if (on === this.editing) return;
    this.editing = on;
    this.panel?.remove();
    this.panel = undefined;
    this.render();
  }

  // Formular im Karten-Editor statt YAML
  static getConfigForm() {
    const labels: Record<string, string> = german()
      ? { display: "Display (ID, leer = auf dem Gerät wählen) – „selbst neu laden“ stellst du im Studio unter Gerät ein" }
      : { display: "Display (ID, empty = choose on the device) – set “reload by itself” in the Studio under Device" };
    return {
      schema: [{ name: "display", selector: { text: {} } }],
      computeLabel: (s: { name: string }) => labels[s.name],
    };
  }

  static getStubConfig(): CardConfig {
    return {};
  }

  getCardSize(): number {
    return 8;
  }

  private render(): void {
    if (!this.current) return;
    if (this.editing) {
      this.innerHTML = "";
      const box = document.createElement("ha-card");
      box.style.cssText = "padding:24px;text-align:center;color:var(--secondary-text-color)";
      box.textContent = `Ambiframe${this.config.display ? ` · ${this.config.display}` : ""} – ${german() ? "Vollbild außerhalb des Bearbeitens" : "full screen once you leave edit mode"}`;
      this.append(box);
      return;
    }
    if (this.panel) return;
    this.innerHTML = "";
    void import(/* @vite-ignore */ BUNDLE).then(() => {
      if (this.panel || this.editing) return;
      const panel = document.createElement("ambiframe-display-panel") as Panel;
      panel.display = this.config.display;
      // Auf einem Dashboard träfe ein Neuladen ganz HA – nur wenn die Karte es ausdrücklich erlaubt
      panel.inCard = true;
      panel.autoReload = this.config.auto_reload;
      panel.hass = this.current;
      this.panel = panel;
      this.append(panel);
    });
  }
}

if (!customElements.get("ambiframe-card")) customElements.define("ambiframe-card", AmbiframeCard);

const w = window as unknown as { customCards?: { type: string; name: string; description: string }[] };
w.customCards = w.customCards ?? [];
if (!w.customCards.some((c) => c.type === "ambiframe-card")) {
  w.customCards.push({
    type: "ambiframe-card",
    name: "Ambiframe",
    description: "Ambiframe im Vollbild – z. B. für den Kiosk-Modus der HA-App auf dem iPad",
  });
}
