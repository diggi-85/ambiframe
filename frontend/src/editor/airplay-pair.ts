// Unter dem Feld „Fernseher“: Apple TV direkt aus dem Studio mit Ambiframe koppeln (gleicher Ablauf wie „Konfigurieren“)
import { LitElement, css, html, nothing } from "lit";
import { t } from "../i18n";
import type { Hass } from "../types";
import { define } from "../widgets/base";

type Status = { apple_tv: boolean; paired: boolean };
type Step = { step: "pin" | "init" | "done" | "abort"; flow_id?: string; errors?: Record<string, string>; reason?: string };

const ERRORS: Record<string, string> = {
  not_apple_tv: "Das ist kein Apple TV aus der Apple-TV-Integration.",
  not_found: "Das Apple TV antwortet nicht. Ist es eingeschaltet und im selben Netz?",
  wrong_pin: "Der PIN stimmte nicht. Auf dem Fernseher steht jetzt ein neuer – bitte den eingeben.",
  pairing_failed: "Die Kopplung ließ sich nicht starten. Apple TV einschalten und erneut versuchen.",
};

export class AfAirplayPair extends LitElement {
  static properties = { hass: { attribute: false }, entity: {}, status: { state: true }, flow: { state: true }, busy: { state: true }, error: { state: true } };
  hass?: Hass;
  entity = "";
  status?: Status;
  /** Offener Kopplungsablauf – der Fernseher zeigt gerade einen PIN */
  flow?: string;
  busy = false;
  error = "";
  private asked = "";

  protected updated(changed: Map<string, unknown>): void {
    if (changed.has("entity") && this.entity !== this.asked) void this.load();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.cancel();
  }

  /** Offenen Kopplungsablauf beenden – sonst hielte HA die Verbindung zum Apple TV bis zum Neustart */
  private cancel(): void {
    if (this.flow) void this.hass?.callWS({ type: "ambiframe/airplay/pair", flow_id: this.flow, abort: true }).catch(() => undefined);
    this.flow = undefined;
  }

  private async load(): Promise<void> {
    this.cancel();
    this.asked = this.entity;
    this.status = undefined;
    this.flow = undefined;
    this.error = "";
    if (!this.entity || !this.hass) return;
    const entity = this.entity;
    const res = await this.hass.callWS<Status>({ type: "ambiframe/airplay/status", entity_id: entity }).catch(() => undefined);
    if (entity === this.entity) this.status = res;
  }

  private async send(msg: Record<string, unknown>): Promise<void> {
    this.busy = true;
    this.error = "";
    try {
      const res = await this.hass!.callWS<Step>({ type: "ambiframe/airplay/pair", ...msg });
      if (res.step === "done") {
        this.flow = undefined;
        this.status = { apple_tv: true, paired: true };
      } else if (res.step === "pin") {
        this.flow = res.flow_id;
        this.error = Object.values(res.errors ?? {})[0] ?? "";
      } else {
        this.flow = undefined;
        this.error = res.reason ?? Object.values(res.errors ?? {})[0] ?? "pairing_failed";
      }
    } catch {
      this.flow = undefined;
      this.error = "pairing_failed";
    } finally {
      this.busy = false;
    }
  }

  private submitPin(e: Event): void {
    e.preventDefault();
    const pin = (this.renderRoot.querySelector("input") as HTMLInputElement | null)?.value.trim() ?? "";
    if (pin) void this.send({ flow_id: this.flow, pin });
  }

  render() {
    const s = this.status;
    if (!s?.apple_tv) return nothing;
    const error = this.error ? html`<span class="bad">✕ ${t(ERRORS[this.error] ?? ERRORS.pairing_failed)}</span>` : nothing;
    if (s.paired && !this.flow)
      return html`<span class="ok">✓ ${t("Mit Ambiframe gekoppelt")}</span>
        <button class="link" ?disabled=${this.busy} @click=${() => void this.send({ entity_id: this.entity })}>${t("Neu koppeln")}</button>
        ${error}`;
    if (this.flow)
      return html`<form @submit=${(e: Event) => this.submitPin(e)}>
          <span>${t("PIN vom Fernseher:")}</span>
          <input inputmode="numeric" autocomplete="one-time-code" maxlength="8" aria-label=${t("PIN vom Fernseher:")} ?disabled=${this.busy} />
          <button ?disabled=${this.busy}>${t("Koppeln")}</button>
        </form>
        ${error}`;
    return html`<span>${t("Für AirPlay muss Ambiframe einmal mit diesem Apple TV gekoppelt werden.")}</span>
      <button ?disabled=${this.busy} @click=${() => void this.send({ entity_id: this.entity })}>
        ${this.busy ? t("Suche Apple TV …") : t("Jetzt koppeln")}
      </button>
      ${error}`;
  }

  static styles = css`
    :host { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; font-size: 12px; grid-column: 1 / -1; }
    form { display: flex; align-items: center; gap: 8px; }
    input { width: 7em; font: inherit; padding: 6px 8px; border-radius: 8px; border: 1px solid var(--divider-color, #ccc); background: var(--card-background-color, #fff); color: inherit; }
    button { font: inherit; padding: 6px 12px; border-radius: 8px; border: 1px solid var(--primary-color); background: none; color: var(--primary-color); cursor: pointer; min-height: 32px; }
    button.link { border: none; padding: 0; min-height: 0; text-decoration: underline; color: var(--secondary-text-color); }
    button:disabled { opacity: 0.5; cursor: default; }
    .ok { color: var(--success-color, #43a047); font-weight: 500; }
    .bad { color: var(--error-color, #db4437); flex-basis: 100%; }
  `;
}
define("af-airplay-pair", AfAirplayPair);
