/** Dialog „Seitenstatistik“: was auf diesem Display oft läuft und was nie (ambiframe/stats) */
import { LitElement, css, html, nothing } from "lit";
import { frozenWorld, whyNever } from "../display/day";
import { locale, t } from "../i18n";
import { iconSvg } from "../icons";
import type { AmbiframeConfig, Hass } from "../types";
import { define } from "../widgets/base";
import { dialogCss, openModal } from "./dialog-css";

interface Stats {
  /** Erster Tag mit Zahlen im gewählten Zeitraum */
  since: string | null;
  /** Display → Seite → [wie oft, Sekunden] */
  displays: Record<string, Record<string, [number, number]>>;
}

const total = (s: number): string => {
  if (s < 90) return t("{n} s", { n: s });
  if (s < 5400) return t("{n} min", { n: Math.round(s / 60) });
  return t("{n} h", { n: (s / 3600).toLocaleString(locale(), { maximumFractionDigits: 1 }) });
};

export class AfStatsView extends LitElement {
  static properties = { hass: { attribute: false }, config: { attribute: false }, display: {}, days: { state: true }, stats: { state: true }, error: { state: true } };
  hass?: Hass;
  config?: AmbiframeConfig;
  display = "";
  private days = 7;
  private stats?: Stats;
  private error = "";

  static styles = [dialogCss, css`
    dialog {
      width: min(760px, calc(100vw - 24px));
    }
    .seg {
      display: inline-flex;
      margin-bottom: 14px;
      border: 1px solid var(--s-line);
      border-radius: 10px;
      overflow: hidden;
    }
    dialog .seg button {
      border: 0;
      border-radius: 0;
    }
    dialog .seg button:focus-visible {
      outline-offset: -3px;
    }
    dialog .seg .on {
      background: var(--s-acc);
      color: var(--s-on-acc);
    }
    dialog .seg .on:focus-visible {
      outline-color: var(--s-on-acc);
    }
    ul {
      margin: 0 0 18px;
      padding: 0;
      list-style: none;
    }
    .row {
      display: grid;
      grid-template-columns: minmax(0, 190px) minmax(0, 1fr) 56px 64px;
      gap: 12px;
      align-items: center;
      min-height: 32px;
    }
    dialog li button {
      min-height: 30px;
      padding: 0;
      border: 0;
      border-radius: 4px;
      text-align: left;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    dialog li button:hover {
      text-decoration: underline;
    }
    .track {
      height: 12px;
      border-radius: 6px;
      background: var(--s-bg);
      overflow: hidden;
    }
    .track i {
      display: block;
      height: 100%;
      min-width: 3px;
      border-radius: 6px;
      background: var(--s-acc);
    }
    .num {
      text-align: right;
      font-variant-numeric: tabular-nums;
    }
    .mute {
      color: var(--s-mute);
    }
    h3 {
      margin: 0 0 6px;
      font-size: 15px;
      font-weight: 600;
    }
    .never li {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0 10px;
      padding: 4px 0;
      border-top: 1px solid var(--s-line);
    }
    .never button {
      font-weight: 600;
    }
    @media (max-width: 600px) {
      .row {
        grid-template-columns: minmax(0, 104px) minmax(0, 1fr) 44px 52px;
        gap: 8px;
        font-size: 13px;
      }
    }
  `];

  connectedCallback(): void {
    super.connectedCallback();
    void this.updateComplete.then(() => this.load(this.days));
  }

  private async load(days: number): Promise<void> {
    this.days = days;
    try {
      const stats = await this.hass!.callWS<Stats>({ type: "ambiframe/stats", days });
      if (this.days === days) this.stats = stats;
    } catch {
      // Studio schon neu, Server noch nicht neu gestartet
      this.error = t("Die Statistik gibt es nach einem Neustart von Home Assistant.");
    }
  }

  private open(page: string): void {
    this.dispatchEvent(new CustomEvent("open-page", { detail: page }));
  }

  private renderBody(stats: Stats) {
    const c = this.config!;
    const name = (id: string) => c.pages.find((p) => p.id === id)?.name ?? id;
    const mine = stats.displays[this.display] ?? {};
    // Gelöschte Seiten stehen noch in den Zahlen, hier helfen sie niemandem
    const rows = Object.entries(mine)
      .filter(([id]) => c.pages.some((p) => p.id === id))
      .sort((a, b) => b[1][0] - a[1][0] || b[1][1] - a[1][1]);
    const most = Math.max(1, ...rows.map(([, [n]]) => n));
    const list = c.displays.find((d) => d.id === this.display)?.playlist ?? [];
    const never = list.filter((e, i) => !mine[e.page] && list.findIndex((x) => x.page === e.page) === i);
    const world = frozenWorld(this.hass!);
    return html`
      <div class="seg" role="group" aria-label=${t("Zeitraum")}>
        ${([[1, t("Heute")], [7, t("7 Tage")], [30, t("30 Tage")]] as const).map(
          ([n, label]) => html`<button class=${this.days === n ? "on" : ""} aria-pressed=${this.days === n ? "true" : "false"} @click=${() => void this.load(n)}>${label}</button>`,
        )}
      </div>
      ${rows.length
        ? html`<ul>
              ${rows.map(
                ([id, [n, s]]) => html`<li class="row">
                  <button title=${t("Seite bearbeiten")} @click=${() => this.open(id)}>${name(id)}</button>
                  <div class="track"><i style="width:${(n / most) * 100}%"></i></div>
                  <span class="num">${t("{n}×", { n: n.toLocaleString(locale()) })}</span>
                  <span class="num mute">${total(s)}</span>
                </li>`,
              )}
            </ul>
            ${never.length
              ? html`<h3>${t("Lief nicht ({n})", { n: never.length })}</h3>
                  <ul class="never">
                    ${never.map(
                      (e) => html`<li>
                        <button title=${t("Seite bearbeiten")} @click=${() => this.open(e.page)}>${name(e.page)}</button>
                        <span class="mute">${whyNever(c, this.display, e, world, Date.now(), t("dürfte kommen, war aber noch nicht dran"))}</span>
                      </li>`,
                    )}
                  </ul>`
              : nothing}
            <p>
              ${t("Gezählt seit {date}. Zeigen mehrere Geräte dasselbe Display, zählt eines davon.", { date: new Date(`${stats.since}T12:00`).toLocaleDateString(locale(), { day: "numeric", month: "long" }) })}
              ${never.length ? t("Bei den Seiten, die nicht liefen, steht der Grund von jetzt gerade.") : nothing}
            </p>`
        : html`<p>${t("Noch keine Zahlen für diesen Zeitraum. Sobald das Display läuft, zählt Home Assistant mit.")}</p>`}
    `;
  }

  render() {
    return html`<dialog aria-labelledby="st" ${openModal()} @close=${() => this.dispatchEvent(new CustomEvent("close"))}>
      <div class="dhead">
        <h2 id="st">${t("Seitenstatistik")}</h2>
        <button class="x" aria-label=${t("Schließen")} @click=${() => this.renderRoot.querySelector("dialog")?.close()}>${iconSvg("close")}</button>
      </div>
      <div class="dbody">${this.error ? html`<p role="alert">${this.error}</p>` : this.stats ? this.renderBody(this.stats) : html`<p role="status">${t("Lädt …")}</p>`}</div>
    </dialog>`;
  }
}

define("af-stats-view", AfStatsView);
