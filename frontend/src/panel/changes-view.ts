/** Dialog „Änderungen“: was der Entwurf gegenüber dem gespeicherten Stand ändert, mit Speichern und Verwerfen */
import { LitElement, css, html, nothing } from "lit";
import { t } from "../i18n";
import { iconSvg } from "../icons";
import { define } from "../widgets/base";
import type { Change } from "./changes";
import { dialogCss, openModal } from "./dialog-css";

/** Mehr Zeilen je Eintrag erst auf Wunsch */
const FEW = 6;

export class AfChanges extends LitElement {
  static properties = { changes: { attribute: false }, conflict: { type: Boolean }, open: { state: true } };
  changes: Change[] = [];
  /** Auf dem Server liegt inzwischen etwas Neueres */
  conflict = false;
  private open = new Set<Change>();

  static styles = [dialogCss, css`
    ul {
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .change {
      padding: 12px 0;
      border-top: 1px solid var(--s-line);
    }
    .change:first-child {
      border-top: 0;
    }
    .title {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 600;
    }
    .title::before {
      content: "";
      flex: none;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--s-warn);
    }
    .added .title::before {
      background: var(--s-ok);
    }
    .removed .title::before {
      background: var(--s-bad);
    }
    .title span {
      flex: 1;
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .title button {
      min-height: 32px;
      padding: 4px 12px;
      font-size: 13px;
      font-weight: 400;
    }
    .details {
      margin: 6px 0 0 18px;
      display: grid;
      gap: 4px;
    }
    .details li {
      display: flex;
      flex-wrap: wrap;
      gap: 2px 10px;
      color: var(--s-mute);
      overflow-wrap: anywhere;
    }
    .details b {
      font-weight: 400;
      color: var(--s-ink);
    }
    .details s {
      opacity: 0.75;
    }
    .details ins {
      text-decoration: none;
      color: var(--s-ink);
      font-weight: 600;
    }
    .more {
      min-height: 32px;
      padding: 4px 0;
      border: 0;
      color: var(--s-acc-ink);
      font-size: 13px;
    }
    .dbody p.conflict {
      color: var(--s-ink);
      padding: 10px 14px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--s-warn) 16%, transparent);
    }
  `];

  private send(name: string, detail?: unknown): void {
    this.dispatchEvent(new CustomEvent(name, { detail }));
  }

  render() {
    return html`<dialog aria-labelledby="title" ${openModal()} @cancel=${() => this.send("close")}>
      <div class="dhead">
        <h2 id="title">${t("Noch nicht gespeichert")}</h2>
        <button class="x" aria-label=${t("Schließen")} @click=${() => this.send("close")}>${iconSvg("close")}</button>
      </div>
      <div class="dbody">
        ${this.conflict ? html`<p class="conflict">${t("Inzwischen wurde anderswo gespeichert. Die Liste vergleicht mit dem neuen Stand – „Speichern“ überschreibt ihn.")}</p>` : nothing}
        ${this.changes.length
          ? html`<ul>
              ${this.changes.map((c) => {
                const all = this.open.has(c) || c.details.length <= FEW + 1;
                return html`<li class="change ${c.kind}">
                  <div class="title"><span>${c.title}</span>${c.go ? html`<button @click=${() => this.send("go", c.go)}>${t("Zeigen")}</button>` : nothing}</div>
                  ${c.details.length
                    ? html`<ul class="details">
                        ${(all ? c.details : c.details.slice(0, FEW)).map((d) => html`<li><b>${d.label}</b>${d.to !== undefined ? html`<span><s>${d.from}</s> → <ins>${d.to}</ins></span>` : nothing}</li>`)}
                      </ul>
                      ${all ? nothing : html`<button class="more" @click=${() => (this.open = new Set([...this.open, c]))}>${t("{n} weitere zeigen", { n: c.details.length - FEW })}</button>`}`
                    : nothing}
                </li>`;
              })}
            </ul>`
          : html`<p>${t("Nichts, was man sieht: Nur die Schreibweise der Konfiguration ist anders.")}</p>`}
      </div>
      <div class="dfoot">
        <button class="danger" @click=${() => this.send("discard")}>${t("Alles verwerfen")}</button>
        <button class="primary" @click=${() => this.send("save")}>${t("Speichern")}</button>
      </div>
    </dialog>`;
  }
}

define("af-changes", AfChanges);
