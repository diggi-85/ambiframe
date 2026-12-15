// Panel „ambiframe“ in der HA-Seitenleiste: zeigt das Studio. Seiteneditor, Momente, Aussehen, Technik, YAML und
// der Einrichtungsassistent sind dort – der frühere Experten-Editor ist darin aufgegangen.
import { LitElement, css, html } from "lit";
import { t } from "../i18n";
import type { Hass } from "../types";
import { define } from "../widgets/base";

class AmbiframePanel extends LitElement {
  static properties = {
    hass: { attribute: false },
    narrow: { attribute: false },
    route: { attribute: false },
    panel: { attribute: false },
  };

  hass?: Hass;
  narrow = false;
  private failed = false;

  // Das Studio ist ein eigenes Teilpaket – Displays laden es so nie mit
  connectedCallback(): void {
    super.connectedCallback();
    import("./studio").catch(() => {
      this.failed = true;
      this.requestUpdate();
    });
  }

  render() {
    if (this.failed) return html`<p class="failed">${t("Das Studio konnte nicht geladen werden – bitte die Seite neu laden.")}</p>`;
    return html`<ambiframe-studio .hass=${this.hass} .narrow=${this.narrow}></ambiframe-studio>`;
  }

  static styles = css`
    :host {
      display: block;
      height: 100vh;
    }
    .failed {
      padding: 24px;
    }
  `;
}

define("ambiframe-panel", AmbiframePanel);
