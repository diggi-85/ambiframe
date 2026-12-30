/** PIN im Studio: setzen, ändern, entfernen (gilt sofort) – und was sie schützt (gehört zum Entwurf). */
import { css, html, LitElement, nothing } from "lit";
import "../editor/form";
import { PIN_FIELDS } from "../editor/schemas";
import { errText, t } from "../i18n";
import { iconSvg } from "../icons";
import type { AmbiframeConfig, Hass } from "../types";

export class AfPinEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    mutate: { attribute: false },
    highlight: {},
    length: { state: true },
    editing: { state: true },
    typed: { state: true },
    note: { state: true },
  };

  hass?: Hass;
  config!: AmbiframeConfig;
  mutate!: (fn: (c: AmbiframeConfig) => void) => void;
  highlight = "";
  /** Stellen der gesetzten PIN; 0 = keine, undefined = noch nicht bekannt */
  private length?: number;
  private editing = false;
  private typed = "";
  private note = "";

  protected firstUpdated(): void {
    void this.hass
      ?.callWS<{ length: number }>({ type: "ambiframe/pin" })
      .then((r) => (this.length = r?.length ?? 0))
      .catch(() => (this.note = t("Dafür muss Home Assistant einmal neu gestartet werden.")));
  }

  protected updated(changed: Map<string, unknown>): void {
    if (changed.has("highlight") && this.highlight.startsWith("pin.")) this.scrollIntoView?.({ block: "center" });
  }

  private async set(pin: string | null): Promise<void> {
    try {
      this.length = (await this.hass!.callWS<{ length: number }>({ type: "ambiframe/pin/set", pin })).length;
      this.editing = false;
      this.typed = "";
      this.note = pin ? t("Die PIN gilt ab sofort auf allen Displays.") : t("Die PIN ist entfernt.");
    } catch (err) {
      this.note = t("Fehlgeschlagen: {error}", { error: errText(err) });
    }
  }

  render() {
    const valid = /^\d{4,8}$/.test(this.typed);
    const form = this.length === 0 || this.editing;
    return html`<h3>${t("PIN")}</h3>
      <p class="hint">${t("Fragt am Display nach, bevor jemand den Kinder- oder Gäste-Modus verlässt oder ein Schloss öffnet. Sie hält Kinder und Gäste auf, ersetzt aber keine Benutzerrechte in Home Assistant.")}</p>
      ${this.length === undefined
        ? nothing
        : form
          ? html`<form
              @submit=${(e: Event) => {
                e.preventDefault();
                if (valid) void this.set(this.typed);
              }}
            >
              <input
                type="text"
                inputmode="numeric"
                autocomplete="off"
                maxlength="8"
                aria-label=${t("Neue PIN")}
                placeholder=${t("4 bis 8 Ziffern")}
                .value=${this.typed}
                @input=${(e: Event) => (this.typed = (e.target as HTMLInputElement).value.trim())}
              />
              <button class="main" ?disabled=${!valid}>${t("PIN setzen")}</button>
              ${this.editing ? html`<button type="button" @click=${() => ((this.editing = false), (this.typed = ""))}>${t("Abbrechen")}</button>` : nothing}
            </form>`
          : html`<div class="set">
              <span>${iconSvg("lock")}${t("PIN mit {n} Ziffern gesetzt", { n: this.length })}</span>
              <button @click=${() => ((this.editing = true), (this.note = ""))}>${t("Ändern")}</button>
              <button @click=${() => void this.set(null)}>${t("Entfernen")}</button>
            </div>`}
      ${this.note ? html`<p class="hint" role="status">${this.note}</p>` : nothing}
      ${this.length
        ? html`<af-form
            .hass=${this.hass}
            .fields=${PIN_FIELDS}
            .value=${this.config}
            .highlight=${this.highlight}
            @value-changed=${(e: CustomEvent) => {
              e.stopPropagation();
              const pin = (e.detail?.value as AmbiframeConfig | undefined)?.pin;
              if (pin) this.mutate((c) => void (c.pin = pin));
            }}
          ></af-form>`
        : nothing}`;
  }

  static styles = css`
    :host {
      display: grid;
      gap: 12px;
      margin-top: 24px;
    }
    h3 {
      margin: 0;
      font-size: 15px;
      font-weight: 600;
    }
    .hint {
      margin: 0;
      font-size: 13px;
      line-height: 1.45;
      color: var(--s-mute);
    }
    form,
    .set {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }
    .set span {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-right: auto;
      font-weight: 600;
    }
    .set svg {
      width: 18px;
      height: 18px;
    }
    input,
    button {
      min-height: 44px;
      padding: 0 16px;
      border: 1px solid var(--s-line);
      border-radius: 12px;
      font: inherit;
      color: inherit;
      background: var(--s-card);
    }
    input {
      width: 170px;
      box-sizing: border-box;
      font-variant-numeric: tabular-nums;
      letter-spacing: 0.08em;
    }
    input::placeholder {
      letter-spacing: normal;
    }
    button {
      cursor: pointer;
    }
    button.main {
      border-color: var(--s-acc);
      background: color-mix(in srgb, var(--s-acc) 16%, var(--s-card));
      font-weight: 600;
    }
    button:disabled {
      opacity: 0.5;
      cursor: default;
    }
    :is(input, button):focus-visible {
      outline: 2px solid var(--s-acc);
      outline-offset: 2px;
    }
  `;
}

if (!customElements.get("af-pin-editor")) customElements.define("af-pin-editor", AfPinEditor);
