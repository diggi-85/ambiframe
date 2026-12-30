// PIN am Display: Tastenfeld vor Schloss, Alarm und Garage und vor dem Verlassen von Kinder- und Gäste-Modus.
// Geprüft wird auf dem Server – hier ist nur bekannt, wie viele Stellen die PIN hat.
import { css, html, type ReactiveController } from "lit";
import { t } from "../i18n";
import type { TapAction } from "../types";
import { mustConfirm } from "./detail";
import type { AfDisplay } from "./display";

/** So lange wartet das Tastenfeld auf die nächste Ziffer */
const IDLE_MS = 30e3;
/** Zuschließen, Schließen, Anhalten und Scharfschalten macht nichts unsicher */
const SAFE = /^(lock\.lock|cover\.(close|stop)_cover|alarm_control_panel\.alarm_arm_\w+)$/;

export class PinPad implements ReactiveController {
  /** Stellen der PIN (0 = es gibt keine) */
  length = 0;
  private typed = "";
  private checking = false;
  private bad = false;
  /** Nach zu vielen Fehlversuchen: gesperrt bis (ms) */
  private waitUntil = 0;
  /** Nach richtiger Eingabe eine Weile nicht noch einmal fragen (Einstellung, sonst jedes Mal) */
  private openUntil = 0;
  private idle?: number;
  private tick?: number;

  constructor(private readonly d: AfDisplay) {
    d.addController(this);
  }

  hostDisconnected(): void {
    this.d.ask?.answer(false);
  }

  /** Nach Kinder- oder Gäste-Modus an: wieder von vorn fragen */
  forget(): void {
    this.openUntil = 0;
  }

  /** Kinder oder Gäste sind da: Der Weg hinaus – auch zum Dashboard und zu den Geräte-Dialogen von HA – braucht die PIN */
  get leaving(): boolean {
    return this.length > 0 && (this.d.guest || this.d.kids) && this.d.config?.pin?.leave !== false;
  }

  /** Braucht diese Aktion die PIN? */
  guards(a: TapAction): boolean {
    if (!this.length || Date.now() < this.openUntil || !["toggle", "perform", "more_info"].includes(a.action)) return false;
    if (a.action === "more_info" && this.leaving) return true;
    const pin = this.d.config?.pin;
    const ids = [a.entity, a.data?.entity_id, a.perform].flat();
    if (pin?.entities?.some((id) => ids.includes(id))) return true;
    return pin?.locks !== false && mustConfirm(a, this.d.hass) && !SAFE.test(a.action === "perform" ? (a.perform ?? "") : "");
  }

  /** Zum Dashboard: gleich oder erst nach der PIN */
  leave(run: () => void): void {
    if (!this.leaving || Date.now() < this.openUntil) return run();
    void this.request(t("Dashboard öffnen")).then((pin) => pin && run());
  }

  /** Fragt nach der PIN; liefert sie, wenn sie stimmt, sonst undefined (abgebrochen, abgelaufen) */
  async request(text: string): Promise<string | undefined> {
    this.d.ask?.answer(false);
    this.typed = "";
    this.bad = false;
    window.addEventListener("keydown", this.onKey);
    const ok = await new Promise<boolean>((answer) => {
      this.d.ask = { text, answer, pin: true };
      this.wait();
      const left = this.waitUntil - Date.now();
      if (left > 0) this.block(left / 1000);
    });
    clearTimeout(this.idle);
    clearInterval(this.tick);
    window.removeEventListener("keydown", this.onKey);
    this.d.ask = undefined;
    const pin = this.typed;
    this.typed = "";
    if (!ok) return undefined;
    this.openUntil = Date.now() + (this.d.config?.pin?.minutes ?? 0) * 60e3;
    return pin;
  }

  private wait(): void {
    clearTimeout(this.idle);
    this.idle = window.setTimeout(() => this.d.ask?.answer(false), IDLE_MS);
  }

  private onKey = (e: KeyboardEvent): void => {
    if (/^\d$/.test(e.key)) void this.type(e.key);
    else if (e.key === "Backspace") this.erase();
    else if (e.key === "Escape") this.d.ask?.answer(false);
    else return;
    e.preventDefault();
  };

  private erase(): void {
    if (this.checking) return;
    this.wait();
    this.typed = this.typed.slice(0, -1);
    this.d.requestUpdate();
  }

  private async type(digit: string): Promise<void> {
    if (this.checking || Date.now() < this.waitUntil) return;
    this.wait();
    this.bad = false;
    this.typed += digit;
    this.d.requestUpdate();
    if (this.typed.length < this.length) return;
    const ask = this.d.ask;
    this.checking = true;
    try {
      const res = await this.d.hass!.callWS<{ ok: boolean; wait: number }>({ type: "ambiframe/pin/check", pin: this.typed });
      if (this.d.ask !== ask) return;
      if (res.ok) return ask?.answer(true);
      this.bad = true;
      this.typed = "";
      if (res.wait) this.block(res.wait);
    } catch {
      this.d.showToast(t("Home Assistant ist gerade nicht erreichbar."), true);
      if (this.d.ask === ask) ask?.answer(false);
    } finally {
      this.checking = false;
      this.d.requestUpdate();
    }
  }

  /** Zu oft vertippt: die Sekunden laufen sichtbar herunter */
  private block(seconds: number): void {
    this.waitUntil = Date.now() + seconds * 1000;
    clearInterval(this.tick);
    this.tick = window.setInterval(() => {
      if (Date.now() < this.waitUntil) this.wait();
      else {
        clearInterval(this.tick);
        this.bad = false;
      }
      this.d.requestUpdate();
    }, 1000);
  }

  render() {
    const left = Math.ceil((this.waitUntil - Date.now()) / 1000);
    const note = left > 0 ? t("Zu oft vertippt – noch {n} s", { n: left }) : this.bad ? t("Das war nicht richtig") : t("PIN eingeben");
    const key = (label: string, run: () => void, cls = "") =>
      html`<button class=${cls} ?disabled=${left > 0 && !cls} @click=${(e: Event) => (e.stopPropagation(), run())}>${label}</button>`;
    return html`<div class="ov notice ask pinpad" role="dialog" aria-modal="true" aria-label=${t("PIN eingeben")}>
      <div class="box">
        <h2 class="display">${this.d.ask?.text}</h2>
        <p class="pnote ${this.bad || left > 0 ? "bad" : ""}" role="status">${note}</p>
        <div class="dots ${this.bad ? "bad" : ""}" aria-hidden="true">${Array.from({ length: this.length }, (_, i) => html`<i class=${i < this.typed.length ? "on" : ""}></i>`)}</div>
        <div class="pad">
          ${"123456789".split("").map((n) => key(n, () => void this.type(n)))}
          ${key(t("Abbrechen"), () => this.d.ask?.answer(false), "word")} ${key("0", () => void this.type("0"))}
          ${key(t("Löschen"), () => this.erase(), "word")}
        </div>
      </div>
    </div>`;
  }
}

export const pinStyles = css`
  .pinpad h2 {
    font-size: 32px;
  }
  .pnote {
    margin: 10px 0 0;
    font-size: calc(20px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .pnote.bad {
    color: var(--af-alert);
  }
  .dots {
    display: flex;
    justify-content: center;
    gap: 18px;
    margin: 22px 0 26px;
  }
  .dots i {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    box-sizing: border-box;
    border: 2px solid var(--af-ink-3);
    transition: background-color 0.15s ease, border-color 0.15s ease;
  }
  .dots i.on {
    background: var(--af-accent);
    border-color: var(--af-accent);
  }
  .dots.bad {
    animation: pin-no 0.4s ease;
  }
  @keyframes pin-no {
    25%,
    75% {
      transform: translateX(-9px);
    }
    50% {
      transform: translateX(9px);
    }
  }
  .pad {
    display: grid;
    grid-template-columns: repeat(3, 116px);
    justify-content: center;
    gap: 12px;
  }
  .pad button {
    display: grid;
    place-items: center;
    height: 74px;
    padding: 0;
    font: 500 30px/1 var(--af-sans);
    font-variant-numeric: tabular-nums;
    color: var(--af-ink);
    background: var(--af-surface, transparent);
    border: 1px solid var(--af-line);
    border-radius: var(--af-btn-radius);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .pad button:active {
    background: color-mix(in srgb, var(--af-accent) 24%, transparent);
  }
  .pad button:disabled {
    opacity: 0.35;
  }
  .pad .word {
    font-size: 17px;
    color: var(--af-ink-2);
    border-color: transparent;
    background: none;
  }
`;
