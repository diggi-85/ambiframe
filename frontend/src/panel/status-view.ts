// Studio-Ansicht „Zustand“: alle Punkte des Gesundheitschecks und je Display und Gerät, wie es ihm geht –
// online, Version, Akku, Speicher, Laufzeit, Kamera-Pannen und das Protokoll (Fehler, Selbstheilung, Neustarts).
import { LitElement, css, html, nothing } from "lit";
import { locale, t } from "../i18n";
import { anyIcon } from "../icons";
import type { HealthLog, DeviceHealth } from "../display/health";
import type { HealthGo, HealthIssue } from "../editor/health";
import type { AmbiframeConfig } from "../types";
import { ago } from "../util";
import { define } from "../widgets/base";

interface ClientStatus {
  name: string;
  page: string | null;
  version: string | null;
  hidden: boolean;
  safe?: string | null;
  last_seen: string;
  connected?: string;
  health?: DeviceHealth | null;
}

export interface StatusMap {
  [displayId: string]: { online?: boolean; last_seen?: string | null; clients?: ClientStatus[] };
}

const LOG_ICON: Record<HealthLog["kind"], string> = { error: "warning", heal: "mdi:bandage", safe: "mdi:lifebuoy", start: "mdi:restart" };

const duration = (s: number): string => {
  if (s < 3600) return t("{n} min", { n: Math.max(1, Math.round(s / 60)) });
  if (s < 86400) return t("{n} h", { n: Math.round(s / 3600) });
  return t("{n} Tage", { n: Math.round(s / 86400) });
};

export class AfStatusView extends LitElement {
  static properties = { config: { attribute: false }, status: { attribute: false }, issues: { attribute: false }, version: {} };
  config?: AmbiframeConfig;
  status: StatusMap = {};
  issues: HealthIssue[] = [];
  version = "";

  static styles = css`
    :host {
      display: block;
      padding: 24px;
      max-width: 1100px;
      margin: 0 auto;
      color: var(--s-ink);
    }
    h2 {
      font-size: 18px;
      margin: 28px 0 10px;
    }
    .card {
      background: var(--s-card);
      border: 1px solid var(--s-line);
      border-radius: 14px;
      padding: 16px 18px;
      margin-bottom: 14px;
    }
    .head {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 600;
    }
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--disabled-text-color, #999);
    }
    .dot.on {
      background: var(--success-color, #4caf50);
    }
    .dot.bad {
      background: var(--error-color, #e53935);
    }
    .muted {
      color: var(--s-mute);
      font-weight: 400;
      font-size: 14px;
    }
    .facts {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 8px 18px;
      margin: 12px 0 4px;
    }
    .facts div {
      font-size: 13px;
      color: var(--s-mute);
    }
    .facts b {
      display: block;
      font-size: 15px;
      color: var(--s-ink);
      font-weight: 500;
    }
    .client + .client {
      border-top: 1px solid var(--s-line);
      margin-top: 12px;
      padding-top: 12px;
    }
    ul {
      list-style: none;
      margin: 8px 0 0;
      padding: 0;
      display: grid;
      gap: 6px;
    }
    li {
      display: flex;
      gap: 10px;
      align-items: flex-start;
      font-size: 14px;
    }
    li .ic {
      width: 18px;
      height: 18px;
      flex: none;
      margin-top: 1px;
    }
    li.error .ic,
    li.safe .ic {
      color: var(--error-color, #e53935);
    }
    li.warn .ic,
    li.heal .ic {
      color: var(--warning-color, #ffa000);
    }
    li .when {
      margin-left: auto;
      color: var(--s-mute);
      white-space: nowrap;
    }
    button.go {
      margin-left: auto;
      border: 1px solid var(--s-line);
      background: none;
      color: var(--primary-color);
      border-radius: 8px;
      padding: 2px 10px;
      cursor: pointer;
    }
    .ok {
      color: var(--success-color, #4caf50);
    }
    .why {
      margin: 10px 0 4px;
      padding: 10px 14px;
      border-radius: 10px;
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
      font-size: 14px;
      line-height: 1.45;
    }
    .why p {
      margin: 4px 0 6px;
    }
    .why ul.plain {
      display: block;
      list-style: disc;
      margin: 0;
      padding-left: 18px;
      color: var(--s-mute);
    }
    .why ul.plain li {
      display: list-item;
      padding: 1px 0;
      border: 0;
    }
  `;

  private go(g?: HealthGo): void {
    if (g) this.dispatchEvent(new CustomEvent("go", { detail: g }));
  }

  private renderClient(c: ClientStatus) {
    const h = c.health;
    const old = this.version && c.version && c.version !== this.version;
    const facts: [string, unknown][] = [
      [t("Zuletzt gemeldet"), ago(c.last_seen)],
      [t("Läuft seit"), h ? duration(h.uptime) : c.connected ? ago(c.connected) : "–"],
      [t("Seite"), c.page ?? "–"],
      [t("Version"), old ? html`<span style="color:var(--warning-color)">${t("veraltet")}</span>` : c.version ? t("aktuell") : "–"],
      [t("Akku"), h?.battery ? `${Math.round(h.battery.level * 100)} %${h.battery.charging ? ` · ${t("lädt")}` : ""}` : "–"],
      [t("Speicher"), h?.memory != null ? `${Math.round(h.memory * 100)} %` : "–"],
      [t("Bildschirm"), h?.screen ?? "–"],
      [t("Kamera-Pannen"), h ? String(h.stalls) : "–"],
      ...(h?.fps || h?.saver ? [[t("Bilder je Sekunde"), `${h.fps ?? "–"}${h.saver ? ` · ${t("Grafik wird geschont")}` : ""}`] as [string, unknown]] : []),
    ];
    const log = [...(h?.log ?? [])].reverse();
    return html`<div class="client">
      <div class="head">
        ${c.safe ? html`<span class="dot bad"></span>` : nothing}<span>${c.name || t("Gerät")}</span>
        ${c.hidden ? html`<span class="muted">· ${t("Bildschirm aus")}</span>` : nothing}
        ${c.safe ? html`<span class="muted">· ${t("Notfallmodus")}: ${c.safe}</span>` : nothing}
      </div>
      <div class="facts">${facts.map(([k, v]) => html`<div>${k}<b>${v}</b></div>`)}</div>
      ${h?.why?.length
        ? html`<div class="why">
            <b>${t("Warum diese Seite?")}</b>
            <p>${h.why[0]}</p>
            ${h.why.length > 1 ? html`<ul class="plain">${h.why.slice(1).map((l) => html`<li>${l}</li>`)}</ul>` : nothing}
          </div>`
        : nothing}
      ${log.length
        ? html`<ul>
            ${log.map(
              (l) => html`<li class=${l.kind}>${anyIcon(LOG_ICON[l.kind] ?? "info")}<span>${l.text}</span><span class="when">${new Date(l.at).toLocaleString(locale(), { weekday: "short", hour: "2-digit", minute: "2-digit" })}</span></li>`,
            )}
          </ul>`
        : nothing}
    </div>`;
  }

  render() {
    const c = this.config;
    if (!c) return nothing;
    const icons = { error: "warning", warn: "info", info: "info" } as const;
    return html`
      <h2>${t("Gesundheitscheck")}</h2>
      <div class="card">
        ${this.issues.length
          ? html`<ul>
              ${this.issues.map(
                (i) => html`<li class=${i.level}>${anyIcon(icons[i.level])}<span>${i.text}</span>${i.go ? html`<button class="go" @click=${() => this.go(i.go)}>${t("Zeigen")}</button>` : nothing}</li>`,
              )}
            </ul>`
          : html`<span class="ok">${anyIcon("check")} ${t("Alles in Ordnung: alle Entitäten da, Geräte verbunden, Fotos vorhanden.")}</span>`}
        <p class="muted report">${t("Etwas klappt nicht und steht hier nicht?")} <button class="go" @click=${() => this.dispatchEvent(new CustomEvent("report"))}>${t("Fehler melden")}</button></p>
      </div>
      <h2>${t("Displays und Geräte")}</h2>
      ${c.displays.map((d) => {
        const s = this.status[d.id];
        const clients = s?.clients ?? [];
        return html`<div class="card">
          <div class="head">
            <span class="dot ${s?.online ? "on" : ""}"></span>${d.name}
            <span class="muted">· ${s?.online ? t("online") : s?.last_seen ? t("zuletzt {when}", { when: ago(s.last_seen) }) : t("nicht verbunden")}</span>
          </div>
          ${clients.length ? clients.map((cl) => this.renderClient(cl)) : html`<p class="muted">${t("Gerade ist kein Gerät mit diesem Display verbunden.")}</p>`}
        </div>`;
      })}
    `;
  }
}

define("af-status-view", AfStatusView);
