// Gerät verbinden: QR-Code, Adresse, Code, iPad-Dashboard – für den Einrichtungsassistenten und den Reiter „Gerät“ im Studio.
// Mit `live` wartet es, bis sich das Gerät meldet, und begrüßt es einmal.
import { LitElement, css, html, nothing } from "lit";
import { errText, t } from "../i18n";
import { iconSvg } from "../icons";
import { qrSvg } from "../qr";
import type { Hass } from "../types";
import { define } from "../widgets/base";

export type DeviceKind = "tablet" | "ipad" | "tv";

interface Status {
  online?: boolean;
  clients?: { name: string }[];
}

const POLL_MS = 2500;
const HELP_MS = 120e3;
/** Erst wenn die Seite auf dem Gerät steht, kommt der Gruß an */
const GREET_MS = 4000;

const isLocal = (host: string) => /^(localhost|127\.\d+\.\d+\.\d+|\[::1\])$/.test(host);

/** Adresse, unter der ein Gerät im Haus Home Assistant erreicht. „localhost“ und die Cloud-Adresse aus dem Browser taugen dafür nicht. */
export const displayBase = (hass: Hass | undefined, loc: Pick<Location, "hostname" | "origin"> = location): { base: string; warn: "" | "local" | "cloud" } => {
  const local = isLocal(loc.hostname);
  if (!local && !/\.ui\.nabu\.casa$/.test(loc.hostname)) return { base: loc.origin, warn: "" };
  try {
    const inner = new URL(hass?.config?.internal_url ?? "");
    if (!isLocal(inner.hostname)) return { base: inner.origin, warn: "" };
  } catch {
    /* keine interne Adresse in HA eingetragen */
  }
  return { base: loc.origin, warn: local ? "local" : "cloud" };
};

export class AfConnect extends LitElement {
  static properties = {
    hass: { attribute: false },
    displayId: { attribute: false },
    name: { attribute: false },
    kind: { attribute: false },
    many: { type: Boolean },
    live: { type: Boolean },
    status: { state: true },
    late: { state: true },
    pairMsg: { state: true },
    copied: { state: true },
    ipad: { state: true },
  };

  hass?: Hass;
  displayId = "";
  name = "";
  /** Nur die Anleitung für dieses Gerät – leer = alle Wege */
  kind: DeviceKind | "" = "";
  /** Es gibt mehrere Displays: dann fragt ein Gerät ohne Kennung, welches es ist, und zeigt einen Code */
  many = false;
  /** Auf das Gerät warten und den Stand anzeigen */
  live = false;

  private status?: Status;
  private late = false;
  private pairMsg = "";
  private copied = false;
  private poll = 0;
  private lateTimer = 0;
  private greetTimer = 0;
  /** War das Display schon verbunden, als das Warten begann? Dann kein Gruß */
  private wasOn?: boolean;

  connectedCallback(): void {
    super.connectedCallback();
    if (!this.live) return;
    void this.check();
    this.poll = window.setInterval(() => void this.check(), POLL_MS);
    this.lateTimer = window.setTimeout(() => (this.late = true), HELP_MS);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.poll);
    clearTimeout(this.lateTimer);
    clearTimeout(this.greetTimer);
  }

  private async check(): Promise<void> {
    if (!this.hass) return;
    const all = await this.hass.callWS<Record<string, Status>>({ type: "ambiframe/displays/status" }).catch(() => undefined);
    if (!all || !this.isConnected) return;
    const was = !!this.status?.online;
    this.status = all[this.displayId] ?? {};
    const on = !!this.status.online;
    this.wasOn ??= on;
    if (!on || was) return;
    this.dispatchEvent(new CustomEvent("connected", { bubbles: true, composed: true }));
    if (this.wasOn) return;
    this.wasOn = true;
    this.greetTimer = window.setTimeout(() => void this.greet(), GREET_MS);
  }

  /** Ruhiger Gruß ohne Ton: großer Titel, nach ein paar Sekunden wieder weg */
  private async greet(): Promise<void> {
    const event = { id: "willkommen", kind: "effect", effect: "none", enabled: true, title: t("Willkommen"), where: this.name, duration: 8, enter: "soft" };
    await this.hass?.callWS({ type: "ambiframe/display/test", display_id: this.displayId, event }).catch(() => undefined);
  }

  private get path(): string {
    return `/ambiframe-display?display=${encodeURIComponent(this.displayId)}`;
  }

  private async copy(url: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(url);
      this.copied = true;
    } catch {
      // Ohne https gibt es keine Zwischenablage: Adresse markieren, dann genügt ⌘C / Strg+C
      const code = this.renderRoot.querySelector(".url");
      if (code) getSelection()?.selectAllChildren(code);
    }
  }

  private async assign(e: Event): Promise<void> {
    e.preventDefault();
    const input = (e.target as HTMLFormElement).elements.namedItem("code") as HTMLInputElement;
    if (!/^\d{4}$/.test(input.value)) return;
    try {
      await this.hass!.callWS({ type: "ambiframe/pair/assign", code: input.value, display_id: this.displayId });
      this.pairMsg = t("Gesendet. Stimmt der Code, wechselt das Gerät gleich zu diesem Display.");
      input.value = "";
    } catch {
      this.pairMsg = t("Das hat nicht geklappt – erst speichern, wenn das Display neu ist.");
    }
  }

  /* ───────── iPad/iPhone: eigenes Dashboard mit der Karte – angelegt nur auf Klick, nie überschrieben ───────── */

  private ipad?: { id: string; state: "busy" | "missing" | "exists" | "created" | "error"; msg?: string };

  /** HA verlangt einen Bindestrich in der Adresse; Display-IDs haben nur a–z, 0–9 und _ */
  private ipadUrl = (id: string): string => `ambiframe-${id.replace(/_/g, "-")}`;

  private async ipadExists(url: string): Promise<boolean> {
    const list = await this.hass!.callWS<{ url_path: string }[]>({ type: "lovelace/dashboards/list" });
    return list.some((x) => x.url_path === url);
  }

  protected willUpdate(): void {
    if (this.hass && this.displayId && (!this.kind || this.kind === "ipad") && this.ipad?.id !== this.displayId) void this.checkIpad(this.displayId);
  }

  private async checkIpad(id: string): Promise<void> {
    this.ipad = { id, state: "busy" };
    const exists = await this.ipadExists(this.ipadUrl(id)).catch(() => false);
    if (this.ipad?.id === id) this.ipad = { id, state: exists ? "exists" : "missing" };
  }

  private async createIpad(): Promise<void> {
    const id = this.displayId;
    const url = this.ipadUrl(id);
    this.ipad = { id, state: "busy" };
    try {
      // Kurz vorher noch einmal nachsehen – nie ein vorhandenes Dashboard anfassen
      if (await this.ipadExists(url)) {
        this.ipad = { id, state: "exists" };
      } else if (this.hass!.panels?.[url]) {
        // Eine andere Seite (kein Dashboard) hat die Adresse schon
        this.ipad = { id, state: "error", msg: t("Die Adresse /{url} ist schon belegt.", { url }) };
      } else {
        const created = await this.hass!.callWS<{ id: string }>({ type: "lovelace/dashboards/create", url_path: url, title: `Ambiframe ${this.name}`, icon: "mdi:image-frame", show_in_sidebar: true, require_admin: false, mode: "storage" });
        try {
          await this.hass!.callWS({
            type: "lovelace/config/save",
            url_path: url,
            config: { views: [{ type: "panel", path: "ambiframe", title: this.name, cards: [{ type: "custom:ambiframe-card", display: id }] }] },
          });
        } catch (err) {
          // Kein leeres Dashboard zurücklassen – sonst gälte es danach als „schon da“
          await this.hass!.callWS({ type: "lovelace/dashboards/delete", dashboard_id: created.id }).catch(() => undefined);
          throw err;
        }
        this.ipad = { id, state: "created" };
      }
    } catch (err) {
      this.ipad = { id, state: "error", msg: errText(err) };
    }
  }

  /* ───────── Darstellung ───────── */

  protected render() {
    const { kind } = this;
    return html`${this.live ? this.renderState() : nothing}
      ${kind === "ipad" ? nothing : kind === "tv" ? this.renderTv() : this.renderTablet()}
      ${kind === "tablet" || kind === "tv" ? nothing : this.renderIpad()}
      ${this.live && !this.status?.online ? this.renderHelp() : nothing}`;
  }

  private renderState() {
    const on = !!this.status?.online;
    const device = this.status?.clients?.map((c) => c.name).join(", ");
    return html`<div class="state ${on ? "on" : ""}" role="status">
      <span class="mark" aria-hidden="true">${on ? iconSvg("check", "ic") : nothing}</span>
      <span><b>${on ? t("„{name}“ ist verbunden", { name: this.name }) : t("Warte auf „{name}“ …", { name: this.name })}</b>
      <small>${on ? device || t("Das Gerät zeigt jetzt deine Seiten.") : t("Sobald das Gerät die Seite öffnet, erscheint es hier von selbst.")}</small></span>
    </div>`;
  }

  private renderWarn() {
    const { warn } = displayBase(this.hass);
    if (!warn) return nothing;
    return html`<p class="warn">${iconSvg("warning", "ic")}<span>${warn === "local"
      ? t("Diese Adresse gilt nur auf diesem Computer. Öffne Home Assistant über seine Adresse im Heimnetz, dann stimmt sie auch auf anderen Geräten.")
      : t("Du bist über die Cloud verbunden. Öffne Home Assistant besser über seine Adresse im Heimnetz, sonst läuft das Display übers Internet.")}</span></p>`;
  }

  private renderTablet() {
    const url = displayBase(this.hass).base + this.path;
    return html`<div class="pair">
        <div class="qr">${qrSvg(url)}</div>
        <div class="txt">
          <span>${t("Mit der Kamera des Tablets scannen – oder die Adresse eintippen:")}</span>
          <code class="url">${url}</code>
          <span class="row">
            <button @click=${() => this.copy(url)}>${this.copied ? t("Kopiert") : t("Adresse kopieren")}</button>
            <a href=${this.path} target="_top">${t("Auf diesem Gerät öffnen")}</a>
          </span>
          <small>${t("Beim ersten Mal einmal bei Home Assistant anmelden. In Fully Kiosk die Adresse als Start-URL eintragen.")}</small>
        </div>
      </div>
      ${this.renderWarn()} ${this.many ? this.renderCode() : nothing}`;
  }

  private renderTv() {
    return html`<div class="txt">
        <b>${t("Fernseher mit Browser oder Fire TV")}</b>
        <span>${t("Diese kurze Adresse im Browser des Fernsehers öffnen und einmal bei Home Assistant anmelden:")}</span>
        <code class="url">${displayBase(this.hass).base}/ambiframe-display</code>
      </div>
      ${this.renderWarn()} ${this.many ? this.renderCode() : nothing}
      <div class="txt box">
        <b>${t("Apple TV, Chromecast oder ohne Browser")}</b>
        <span>${t("Dann kommt das Bild als Videostream. Du schaltest ihn im Studio ein, unter Gerät → Videostream.")}</span>
      </div>`;
  }

  private renderCode() {
    return html`<form class="txt" @submit=${(e: Event) => this.assign(e)}>
      <label for="code">${t("Zeigt ein Gerät schon die Display-Auswahl mit einem Code? Hier eingeben:")}</label>
      <span class="row">
        <input id="code" name="code" inputmode="numeric" autocomplete="off" maxlength="4" pattern="\\d{4}" placeholder="1234" />
        <button type="submit">${t("Verbinden")}</button>
      </span>
      <small role="status">${this.pairMsg}</small>
    </form>`;
  }

  private renderIpad() {
    const st = this.ipad;
    const url = this.ipadUrl(this.displayId);
    const name = `Ambiframe ${this.name}`;
    return html`<div class="ipad txt ${this.kind ? "" : "box"}">
      <b>${t("iPad oder iPhone (Home-Assistant-App)")}</b>
      <span>${t("Ohne Fully: Ambiframe läuft als Karte auf einem eigenen Dashboard. Das legt Ambiframe hier für dich an.")}</span>
      <ol>
        <li>
          ${st?.state === "exists" || st?.state === "created"
            ? html`<span class="ok">${iconSvg("check", "ic")}${st.state === "created" ? t("Dashboard „{name}“ angelegt.", { name }) : t("Dashboard „{name}“ ist schon da.", { name })}</span> <a href=${`/${url}`} target="_top">${t("Öffnen")}</a>`
            : html`<button ?disabled=${st?.state === "busy"} @click=${() => this.createIpad()}>${t("Dashboard für dieses Display anlegen")}</button>
                ${st?.state === "error" ? html`<small role="alert">${t("Das hat nicht geklappt: {error}", { error: st.msg ?? "" })}</small>` : nothing}`}
        </li>
        <li>${t("Auf dem iPad die Home-Assistant-App öffnen, mit dem Benutzer des Geräts anmelden.")}</li>
        <li>${t("Unten links auf den Namen tippen (Profil) → „Dashboard“ → „{name}“ wählen. Das gilt nur für dieses Gerät.", { name })}</li>
      </ol>
      <slot name="ipad"></slot>
    </div>`;
  }

  private renderHelp() {
    return html`<details class="help" ?open=${this.late}>
      <summary>${this.late ? t("Noch nichts angekommen? Das hilft meistens") : t("Es klappt nicht?")}</summary>
      <ul>
        <li>${t("Steht auf dem Gerät die Anmeldung? Einmal bei Home Assistant anmelden, am besten mit einem eigenen Benutzer ohne Adminrechte.")}</li>
        <li>${t("Seite nicht gefunden? Viele Android-Geräte kennen Adressen mit „.local“ nicht. Nimm stattdessen die IP-Adresse von Home Assistant.")}</li>
        <li>${t("Ist das Gerät im selben WLAN wie Home Assistant, nicht im Gastnetz?")}</li>
      </ul>
    </details>`;
  }

  static styles = css`
    :host {
      --acc: var(--s-acc, var(--primary-color, #ee9a1f));
      --line: var(--divider-color, rgba(127, 127, 127, 0.25));
      --mute: var(--secondary-text-color, #9aa1ab);
      display: grid;
      gap: 18px;
      font-size: 15px;
      line-height: 1.45;
    }
    * {
      box-sizing: border-box;
    }
    .state {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 14px 16px;
      border: 1px solid var(--line);
      border-radius: 14px;
    }
    .state b,
    small {
      display: block;
    }
    small {
      color: var(--mute);
      font-size: 13px;
    }
    .state.on {
      border-color: var(--success-color, #43a047);
      background: color-mix(in srgb, var(--success-color, #43a047) 12%, transparent);
    }
    .mark {
      flex: none;
      display: grid;
      place-items: center;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: 2px solid color-mix(in srgb, var(--acc) 30%, transparent);
      border-top-color: var(--acc);
      animation: turn 1.4s linear infinite;
    }
    .on .mark {
      border: 0;
      color: #fff;
      background: var(--success-color, #43a047);
      animation: none;
    }
    @keyframes turn {
      to {
        transform: rotate(1turn);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .mark {
        animation: none;
      }
    }
    svg {
      display: block;
    }
    .ic {
      width: 18px;
      height: 18px;
      flex: none;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.8;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .pair {
      display: flex;
      flex-wrap: wrap;
      gap: 18px;
    }
    .qr {
      flex: none;
      width: 168px;
      height: 168px;
      padding: 12px;
      background: #fff;
      border-radius: 12px;
    }
    .txt {
      display: grid;
      align-content: start;
      gap: 8px;
      min-width: 0;
    }
    .pair .txt {
      flex: 1 1 220px;
    }
    .box {
      padding-top: 16px;
      border-top: 1px solid var(--line);
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 16px;
    }
    code {
      overflow-wrap: anywhere;
      font-size: 14px;
      user-select: all;
    }
    a {
      color: var(--s-acc-ink, var(--acc));
    }
    .row a {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
    }
    button,
    input {
      font: inherit;
      color: inherit;
      min-height: 44px;
      padding: 8px 14px;
      background: var(--primary-background-color, #0f1114);
      border: 1px solid var(--line);
      border-radius: 10px;
    }
    button {
      cursor: pointer;
    }
    button:disabled {
      opacity: 0.45;
      cursor: default;
    }
    input {
      width: 9ch;
      font-size: 16px;
      letter-spacing: 0.15em;
    }
    :is(button, input, a, summary):focus-visible {
      outline: 2px solid var(--s-acc-ink, var(--acc));
      outline-offset: 2px;
    }
    ol,
    ul {
      display: grid;
      gap: 10px;
      margin: 0;
      padding-left: 20px;
    }
    .ok {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .warn {
      display: flex;
      gap: 10px;
      margin: 0;
      padding: 12px 14px;
      font-size: 14px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--warning-color, #ffb74d) 14%, transparent);
    }
    .help {
      color: var(--mute);
      font-size: 14px;
    }
    summary {
      cursor: pointer;
      padding: 10px 0;
    }
  `;
}

define("af-connect", AfConnect);
