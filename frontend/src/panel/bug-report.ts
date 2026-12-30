/** Dialog „Fehler melden“: fertiger Bericht ohne Privates (ambiframe/bugreport), zum Kopieren – verschickt wird nichts */
import { LitElement, css, html, nothing } from "lit";
import { t } from "../i18n";
import { iconSvg } from "../icons";
import type { Hass } from "../types";
import { define } from "../widgets/base";
import { dialogCss, openModal } from "./dialog-css";
import { REPO_URL } from "./star-hint";

interface Report {
  text: string;
  version: string;
  ha: string;
}

/** Formular auf GitHub; in der Adresse stehen nur die beiden Fassungen */
export const issueUrl = (r: Report): string => `${REPO_URL}/issues/new?${new URLSearchParams({ template: "bug.yml", version: r.version, ha: r.ha })}`;

export class AfBugReport extends LitElement {
  static properties = { hass: { attribute: false }, report: { state: true }, error: { state: true }, copied: { state: true } };
  hass?: Hass;
  private report?: Report;
  private error = "";
  /** null = noch nicht versucht */
  private copied: boolean | null = null;

  static styles = [dialogCss, css`
    dialog {
      width: min(720px, calc(100vw - 24px));
    }
    textarea {
      display: block;
      width: 100%;
      height: min(38vh, 340px);
      box-sizing: border-box;
      margin-bottom: 14px;
      padding: 12px 14px;
      border: 1px solid var(--s-line);
      border-radius: 10px;
      background: var(--s-bg);
      color: var(--s-ink);
      font: 12.5px/1.55 ui-monospace, SFMono-Regular, Menlo, monospace;
      resize: vertical;
    }
    ol {
      margin: 0;
      padding-left: 20px;
      line-height: 1.6;
    }
    .dfoot {
      align-items: center;
    }
    .dfoot span {
      flex: 1;
      min-width: 160px;
      color: var(--s-mute);
    }
    a {
      display: inline-flex;
      align-items: center;
      min-height: 40px;
      box-sizing: border-box;
      padding: 8px 16px;
      border: 1px solid var(--s-line);
      border-radius: 10px;
      color: inherit;
      text-decoration: none;
    }
  `];

  connectedCallback(): void {
    super.connectedCallback();
    void this.updateComplete.then(async () => {
      try {
        this.report = await this.hass!.callWS<Report>({ type: "ambiframe/bugreport" });
      } catch {
        // Studio schon neu, Server noch nicht neu gestartet
        this.error = t("Den Bericht gibt es nach einem Neustart von Home Assistant.");
      }
    });
  }

  private async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.report!.text);
      this.copied = true;
    } catch {
      // Über http gibt es keine Zwischenablage für Webseiten – der alte Weg über die Auswahl geht auch dort
      this.renderRoot.querySelector("textarea")!.select();
      this.copied = !!document.execCommand?.("copy");
    }
  }

  private renderBody(r: Report) {
    return html`<div class="dbody">
        <p>${t("Dieser Bericht hilft beim Finden des Fehlers. Darin stehen Fassungen, Anzahlen, Stil und Sprache, die Art der Geräte mit Bildschirmgröße und Fehlermeldungen des Browsers. Namen, Entitäten, Adressen und eigene Texte fehlen. Von selbst wird nichts verschickt.")}</p>
        <textarea readonly aria-label=${t("Bericht")} .value=${r.text}></textarea>
        <ol>
          <li>${t("Bericht kopieren.")}</li>
          <li>${t("Formular auf GitHub öffnen und kurz beschreiben, was passiert. Dafür brauchst du dort ein kostenloses Konto.")}</li>
          <li>${t("Den Bericht unten bei „Diagnostics · Diagnose“ einfügen. Was du absendest, ist öffentlich.")}</li>
        </ol>
      </div>
      <div class="dfoot">
        <span role="status">${this.copied === null ? nothing : this.copied ? t("Kopiert.") : t("Der Text ist markiert – bitte selbst kopieren.")}</span>
        <button class="primary" @click=${this.copy}>${t("Bericht kopieren")}</button>
        <a href=${issueUrl(r)} target="_blank" rel="noopener noreferrer">${t("Formular öffnen")}</a>
      </div>`;
  }

  render() {
    return html`<dialog aria-labelledby="br" ${openModal()} @close=${() => this.dispatchEvent(new CustomEvent("close"))}>
      <div class="dhead">
        <h2 id="br">${t("Fehler melden")}</h2>
        <button class="x" aria-label=${t("Schließen")} @click=${() => this.renderRoot.querySelector("dialog")?.close()}>${iconSvg("close")}</button>
      </div>
      ${this.report ? this.renderBody(this.report) : html`<div class="dbody"><p role=${this.error ? "alert" : "status"}>${this.error || t("Lädt …")}</p></div>`}
    </dialog>`;
  }
}

define("af-bug-report", AfBugReport);
