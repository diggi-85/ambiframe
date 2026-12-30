/** Bildschirmtastatur im Stil des Displays: Viele Wandgeräte (Raspberry Pi, Fernseher, Kiosk-Browser) haben keine eigene. */
import { css, html, LitElement, nothing } from "lit";
import { iconSvg } from "../icons";
import { lang, t } from "../i18n";

const LETTERS: Record<string, string[]> = {
  de: ["qwertzuiopü", "asdfghjklöä", "yxcvbnmß"],
  fr: ["éèêàçùîô", "azertyuiop", "qsdfghjklm", "wxcvbn’"],
  en: ["qwertyuiop", "asdfghjkl", "zxcvbnm’"],
};
const SIGNS = ["1234567890", "-/:;()€&@", ".,?!+“”’"];

export type KeyEvent = CustomEvent<{ text?: string; back?: boolean; native?: boolean }>;

/** Getippte Taste an der Stelle des Cursors einsetzen; gibt den neuen Text zurück */
export const typeInto = (f: HTMLInputElement, { text = "", back }: KeyEvent["detail"]): string => {
  const [a, b] = [f.selectionStart ?? f.value.length, f.selectionEnd ?? f.value.length];
  f.setRangeText(text, back && a === b ? Math.max(0, a - 1) : a, b, "end");
  return f.value;
};

export class AfKeys extends LitElement {
  static properties = { start: { type: Boolean }, shift: { state: true }, signs: { state: true } };

  /** Am Anfang groß schreiben */
  start = false;
  private shift?: boolean;
  private signs = false;

  private send(detail: KeyEvent["detail"]): void {
    this.dispatchEvent(new CustomEvent("af-key", { detail }));
    this.shift = undefined;
  }

  render() {
    const up = !this.signs && (this.shift ?? this.start);
    const rows = this.signs ? SIGNS : (LETTERS[lang()] ?? LETTERS.en);
    const key = (label: unknown, name: string, run: () => void, cls = "") => html`<button type="button" tabindex="-1" class=${cls} aria-label=${name} @click=${run}>${label}</button>`;
    // Der Cursor bleibt im Feld: Drücken nimmt ihm nicht den Fokus
    return html`<div @pointerdown=${(e: Event) => e.preventDefault()} @mousedown=${(e: Event) => e.preventDefault()}>
      ${rows.map((r, i) => {
        const last = i === rows.length - 1;
        return html`<div class="row">
          ${last && !this.signs ? key(iconSvg("back", "up"), t("Großbuchstaben"), () => (this.shift = !up), `wide ${up ? "on" : ""}`) : nothing}
          ${[...r].map((c) => {
            const ch = up && c !== "ß" ? c.toLocaleUpperCase() : c;
            return key(ch, ch, () => this.send({ text: ch }));
          })}
          ${last ? key("⌫", t("Löschen"), () => this.send({ back: true }), "wide") : nothing}
        </div>`;
      })}
      <div class="row">
        ${key(this.signs ? "ABC" : "123", this.signs ? t("Buchstaben") : t("Zahlen und Zeichen"), () => (this.signs = !this.signs), "wide small")}
        ${key("", t("Leerzeichen"), () => this.send({ text: " " }), "space")}
        ${key(t("Gerätetastatur"), t("Gerätetastatur"), () => this.send({ native: true }), "wide small own")}
      </div>
    </div>`;
  }

  static styles = css`
    .row {
      display: flex;
      justify-content: center;
      gap: 6px;
      margin-top: 6px;
    }
    button {
      flex: 1 1 0;
      min-width: 0;
      max-width: 76px;
      height: 56px;
      display: grid;
      place-items: center;
      padding: 0;
      font: 500 24px/1 var(--af-sans);
      color: var(--af-ink);
      background: color-mix(in srgb, var(--af-ink) 8%, var(--af-bg));
      border: 1px solid var(--af-line);
      border-radius: min(var(--af-btn-radius, 10px), 10px);
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
      touch-action: manipulation;
      user-select: none;
      -webkit-user-select: none;
    }
    button:active,
    .on {
      background: color-mix(in srgb, var(--af-accent) 28%, var(--af-bg));
    }
    .wide {
      flex: 1.5 1 0;
      max-width: 130px;
    }
    .small {
      font-size: 17px;
      color: var(--af-ink-2);
    }
    .own {
      flex: 3 1 0;
      max-width: 170px;
    }
    .space {
      flex: 5 1 0;
      max-width: none;
    }
    svg {
      width: 22px;
      height: 22px;
    }
    .up {
      transform: rotate(90deg);
    }
  `;
}

if (!customElements.get("af-keys")) customElements.define("af-keys", AfKeys);
