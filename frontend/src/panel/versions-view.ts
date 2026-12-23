// Studio-Ansicht „Verlauf“: die letzten gespeicherten Fassungen (ambiframe/config/versions) mit Zeit, Person und was sich
// änderte. „Zurückholen“ lädt eine Fassung in den Entwurf (Ereignis „restore“) – gültig wird sie erst mit „Speichern“.
import { LitElement, css, html, nothing } from "lit";
import { locale, t } from "../i18n";
import { anyIcon } from "../icons";
import type { AmbiframeConfig, Hass } from "../types";
import { define } from "../widgets/base";

type Change = [string, "added" | "removed" | "changed", string];

export interface VersionInfo {
  n: number;
  at: string | null;
  user: string | null;
  changes: Change[];
}

/** Eine Änderung als kurzer Satz (Schlüssel wörtlich, damit die Übersetzungen sie finden) */
export function changeText([area, kind, name]: Change): string {
  const texts: Record<string, Record<Change[1], string>> = {
    pages: { added: t("Seite „{name}“ neu", { name }), removed: t("Seite „{name}“ gelöscht", { name }), changed: t("Seite „{name}“ geändert", { name }) },
    displays: { added: t("Display „{name}“ neu", { name }), removed: t("Display „{name}“ entfernt", { name }), changed: t("Display „{name}“ geändert", { name }) },
    events: { added: t("Moment „{name}“ neu", { name }), removed: t("Moment „{name}“ gelöscht", { name }), changed: t("Moment „{name}“ geändert", { name }) },
  };
  if (texts[area]) return texts[area][kind];
  if (area === "design") return t("Aussehen geändert");
  if (area === "photos") return t("Fotos geändert");
  return t("Weitere Einstellungen geändert");
}

export class AfVersionsView extends LitElement {
  static properties = { hass: { attribute: false }, items: { state: true }, error: { state: true } };
  hass?: Hass;
  items?: VersionInfo[];
  error = "";

  static styles = css`
    :host {
      display: block;
      padding: 24px;
      max-width: 860px;
      margin: 0 auto;
      color: var(--primary-text-color);
    }
    h2 {
      font-size: 18px;
      margin: 0 0 6px;
    }
    .muted {
      color: var(--secondary-text-color);
      font-size: 14px;
    }
    ol {
      list-style: none;
      margin: 18px 0 0;
      padding: 0;
      display: grid;
      gap: 10px;
    }
    .version {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 4px 16px;
      align-items: start;
      padding: 14px 16px;
      border-radius: 12px;
      background: var(--card-background-color, rgba(127, 127, 127, 0.08));
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
    }
    .when {
      font-weight: 600;
    }
    .now {
      color: var(--primary-color);
      font-size: 13px;
      margin-left: 8px;
    }
    ul {
      grid-column: 1;
      margin: 4px 0 0;
      padding-left: 18px;
      font-size: 14px;
      color: var(--secondary-text-color);
    }
    button {
      grid-row: 1 / span 2;
      grid-column: 2;
      border: 1px solid var(--divider-color, #ccc);
      background: none;
      color: var(--primary-color);
      border-radius: 8px;
      padding: 6px 12px;
      font: inherit;
      font-size: 14px;
      cursor: pointer;
      display: inline-flex;
      gap: 6px;
      align-items: center;
    }
  `;

  connectedCallback(): void {
    super.connectedCallback();
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      this.items = (await this.hass?.callWS<VersionInfo[]>({ type: "ambiframe/config/versions" })) ?? [];
    } catch {
      // Studio schon neu, Server noch nicht neu gestartet
      this.items = [];
      this.error = t("Den Verlauf gibt es nach einem Neustart von Home Assistant.");
    }
  }

  private async restore(n: number): Promise<void> {
    try {
      const config = await this.hass!.callWS<AmbiframeConfig>({ type: "ambiframe/config/version", n });
      this.dispatchEvent(new CustomEvent("restore", { detail: config }));
    } catch {
      this.error = t("Diese Fassung ist nicht mehr im Verlauf.");
    }
  }

  private when(at: string | null): string {
    if (!at) return t("vor Beginn des Verlaufs");
    return new Date(at).toLocaleString(locale(), { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  }

  render() {
    const items = this.items;
    return html`<h2>${t("Verlauf")}</h2>
      <p class="muted">${t("Die letzten Fassungen deiner Einstellungen. „Zurückholen“ lädt eine Fassung in den Entwurf – gültig wird sie erst mit „Speichern“.")}</p>
      ${this.error ? html`<p class="muted">${this.error}</p>` : nothing}
      ${items === undefined
        ? nothing
        : !items.length
          ? this.error
            ? nothing
            : html`<p class="muted">${t("Noch nichts gespeichert.")}</p>`
          : html`<ol>
              ${items.map(
                (v, i) => html`<li class="version">
                  <span><span class="when">${this.when(v.at)}</span>${v.user ? ` · ${v.user}` : ""}${i === 0 ? html`<span class="now">${t("gilt gerade")}</span>` : nothing}</span>
                  ${i > 0 ? html`<button @click=${() => this.restore(v.n)}>${anyIcon("mdi:history")}${t("Zurückholen")}</button>` : nothing}
                  ${v.changes.length
                    ? html`<ul>
                        ${v.changes.slice(0, 6).map((c) => html`<li>${changeText(c)}</li>`)}
                        ${v.changes.length > 6 ? html`<li>${t("… und {n} weitere", { n: v.changes.length - 6 })}</li>` : nothing}
                      </ul>`
                    : nothing}
                </li>`,
              )}
            </ol>`}`;
  }
}

define("af-versions-view", AfVersionsView);
