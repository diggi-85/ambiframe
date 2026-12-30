// Feiertage: nächster Feiertag, „Heute ist …“, Schulferien und Brückentag für Land und Region des Nutzers
import { css, html, nothing, type PropertyValues } from "lit";
import { daysTo, holidayData, holidayView, localDay, watchHolidays, type HolidayOptions } from "../holidays";
import { t } from "../i18n";
import { widgetStyles } from "../styles";
import { fmtDate } from "../util";
import { AfWidget, define } from "./base";
import { pictogram } from "./pictograms";

/** „heute“, „morgen“, „in 12 Tagen“ */
const inDays = (n: number): string => (n <= 0 ? t("heute") : n === 1 ? t("morgen") : t("in {n} Tagen", { n }));

/**
 * Feiertage. Optionen siehe HolidayOptions, dazu label. Groß steht, was gerade wichtiger ist: am Feiertag und in den
 * Tagen davor der Feiertag, sonst der Aktionstag von heute.
 */
class AfHolidays extends AfWidget {
  static styles = [
    widgetStyles,
    css`
      :host {
        display: block;
        container-type: size;
      }
      .wrap {
        --u: clamp(12px, min(3.35cqh, 1.86cqw), 30px);
        height: 100%;
        display: grid;
        grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
        column-gap: calc(var(--u) * 3.2);
        align-items: center;
        font-size: calc(var(--u) * var(--af-fs, 1));
      }
      .wrap.alone {
        grid-template-columns: minmax(0, 1fr);
      }
      .hero {
        min-width: 0;
        animation: holiday-in 1s var(--af-ease, ease) backwards;
      }
      .pic {
        display: block;
        width: calc(var(--u) * 9.4);
        height: calc(var(--u) * 9.4);
        margin: 0 0 calc(var(--u) * 1.3) calc(var(--u) * -0.5);
        color: var(--af-ink);
      }
      .picto {
        width: 100%;
        height: 100%;
        overflow: visible;
        stroke-width: 0.95;
      }
      .picto .f {
        fill: color-mix(in srgb, var(--af-accent) 14%, transparent);
      }
      .picto .a {
        stroke: var(--af-accent);
      }
      .picto .s {
        fill: var(--af-accent);
        stroke-width: 1;
      }
      .kick {
        color: var(--af-accent-text);
        font-size: 1.12em;
      }
      .title {
        font-size: 3.2em;
        line-height: 1.08;
        margin: 0.16em 0 0.22em;
        text-wrap: balance;
        hyphens: auto;
        overflow-wrap: break-word;
      }
      .title.long {
        font-size: 2.3em;
      }
      .title.xlong {
        font-size: 1.85em;
      }
      .date {
        color: var(--af-ink-2);
        font-size: 1.05em;
      }
      .info {
        margin-top: 0.85em;
        max-width: 34em;
        line-height: 1.5;
        color: var(--af-ink-2);
        display: -webkit-box;
        -webkit-line-clamp: 4;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .src {
        margin-top: 0.7em;
        font-size: 0.72em;
        color: var(--af-ink-3);
      }
      .side {
        min-width: 0;
        display: grid;
        gap: calc(var(--u) * 1.2);
        animation: holiday-in 1.2s var(--af-ease, ease) backwards;
      }
      .sec {
        min-width: 0;
      }
      .sec + .sec {
        border-top: 1px solid var(--af-line);
        padding-top: calc(var(--u) * 1.2);
      }
      .label {
        margin-bottom: 0.7em;
        font-size: max(12px, 0.72em);
      }
      .row {
        display: grid;
        grid-template-columns: calc(var(--u) * 2.3) minmax(0, 1fr) auto;
        column-gap: 0.8em;
        align-items: center;
        padding: 0.32em 0;
      }
      .row .pic {
        width: calc(var(--u) * 2.3);
        height: calc(var(--u) * 2.3);
        margin: 0;
      }
      .row .picto {
        stroke-width: 1.7;
      }
      .name {
        font-size: 1.12em;
        line-height: 1.25;
        overflow: hidden;
        padding-bottom: 0.14em;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }
      .small {
        font-size: 0.8em;
        color: var(--af-ink-2);
        line-height: 1.35;
      }
      .in {
        font-size: 0.88em;
        color: var(--af-ink-2);
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
      .bar {
        height: max(3px, calc(var(--af-bar-h, 8px) * 0.6));
        margin-top: 0.6em;
        border-radius: var(--af-bar-radius, 4px);
        background: color-mix(in srgb, var(--af-ink) 13%, transparent);
        overflow: hidden;
      }
      .bar i {
        display: block;
        height: 100%;
        border-radius: inherit;
        background: var(--af-accent);
      }
      .calm {
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      /* Hochformat und schmale Kacheln: untereinander */
      @container (max-width: 640px) or (max-aspect-ratio: 1) {
        .wrap {
          --u: clamp(11px, min(1.95cqh, 3.7cqw), 30px);
          grid-template-columns: minmax(0, 1fr);
          align-content: center;
          row-gap: calc(var(--u) * 2.2);
        }
      }
      /* Kleine Kacheln: nur die Hauptsache */
      @container (max-height: 300px) or (max-width: 320px) {
        .wrap {
          --u: clamp(11px, min(6cqh, 4.4cqw), 22px);
          grid-template-columns: minmax(0, 1fr);
        }
        .side,
        .info,
        .src {
          display: none;
        }
        .hero {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr);
          column-gap: calc(var(--u) * 1.2);
          align-items: center;
        }
        .hero .pic {
          grid-row: 1 / span 4;
          width: calc(var(--u) * 5.4);
          height: calc(var(--u) * 5.4);
          margin: 0;
        }
        .title,
        .title.long,
        .title.xlong {
          font-size: 1.75em;
        }
      }
      @keyframes holiday-in {
        from {
          opacity: 0;
          transform: translateY(8px);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .hero,
        .side {
          animation: none;
        }
      }
    `,
  ];

  private stop?: () => void;
  private timer?: number;

  connectedCallback(): void {
    super.connectedCallback();
    this.stop = watchHolidays(() => this.requestUpdate());
    // Mitternacht: „morgen“ wird „heute“, auch wenn die Seite stehen bleibt
    this.timer = window.setInterval(() => this.requestUpdate(), 60e3);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.stop?.();
    clearInterval(this.timer);
  }

  protected shouldUpdate(changed: PropertyValues): boolean {
    // HA-Zustände betreffen die Kachel nicht
    return !(changed.size === 1 && changed.has("hass") && changed.get("hass"));
  }

  private row(icon: string, name: string, small: string, right: string) {
    return html`<div class="row">
      <span class="pic">${pictogram(icon)}</span>
      <div><div class="name">${name}</div>${small ? html`<div class="small">${small}</div>` : nothing}</div>
      <span class="in">${right}</span>
    </div>`;
  }

  render() {
    const o = this.options as HolidayOptions & { label?: string | false };
    const data = holidayData(this.hass, this.ctx?.config?.holidays);
    if (data === undefined) return html`<div class="calm">${t("Wird geladen …")}</div>`;
    if (!data) return html`<div class="calm">${t("Für Feiertage fehlt noch das Land – im Studio bei dieser Kachel wählen.")}</div>`;
    const v = holidayView(data, o);
    if (!v.hero) return html`<div class="calm">${t("Kein Feiertag in Sicht")}</div>`;
    const main = v.hero === "day" ? v.next : v.action[0];
    const days = v.hero === "day" ? daysTo(v.next.date) : 0;
    const kick = v.hero === "action" ? t("Heute ist") : days === 0 ? t("Heute") : days === 1 ? t("Morgen") : t("Noch {n} Tage", { n: days });
    const size = main.name.length > 38 ? "xlong" : main.name.length > 20 ? "long" : "";
    const actions = v.hero === "day" ? v.action : v.action.slice(1);
    const rows = v.rest.slice(0, actions.length ? 2 : 4);
    const side = actions.length || rows.length || v.school || v.bridge;
    return html`<div class="wrap ${side ? "" : "alone"}">
      <div class="hero">
        <span class="pic">${pictogram(main.icon, undefined, days)}</span>
        <div class="kick">${kick}</div>
        <div class="title display ${size}">${main.name}</div>
        ${v.hero === "day" ? html`<div class="date">${fmtDate(localDay(v.next.date))}${v.next.public ? ` · ${t("gesetzlicher Feiertag")}` : ""}</div>` : nothing}
        ${o.texts !== false && main.text ? html`<div class="info">${main.text}</div>` : nothing}
        ${v.hero === "action" && v.action[0].source ? html`<div class="src">${t("Quelle: {name}", { name: v.action[0].source })}</div>` : nothing}
      </div>
      ${side
        ? html`<div class="side">
            ${actions.length
              ? html`<div class="sec">
                  <div class="label">${v.hero === "day" ? t("Heute ist") : t("Heute ist auch")}</div>
                  ${actions.slice(0, 2).map((a) => this.row(a.icon, a.name, "", ""))}
                </div>`
              : nothing}
            ${rows.length
              ? html`<div class="sec">
                  <div class="label">${o.label || (v.hero === "day" ? t("Danach") : t("Nächste Feiertage"))}</div>
                  ${rows.map((d) => this.row(d.icon, d.name, fmtDate(localDay(d.date), "short") + (d.public ? ` · ${t("frei")}` : ""), inDays(daysTo(d.date))))}
                </div>`
              : nothing}
            ${v.school ? this.school(v.school) : nothing}
            ${v.bridge
              ? html`<div class="sec">
                  <div class="label">${t("Brückentag")}</div>
                  <div class="name">${t("{date} frei nehmen", { date: fmtDate(localDay(v.bridge.date), "short") })}</div>
                  <div class="small">${t("{n} freie Tage am Stück", { n: v.bridge.days })}</div>
                </div>`
              : nothing}
          </div>`
        : nothing}
    </div>`;
  }

  private school(s: { name: string; start: string; end: string }) {
    const until = daysTo(s.start);
    const left = daysTo(s.end) + 1;
    const total = left - until;
    const now = until <= 0;
    return html`<div class="sec">
      <div class="label">${t("Schulferien")}</div>
      <div class="row" style="grid-template-columns:minmax(0,1fr) auto;padding:0">
        <div><div class="name">${s.name}</div><div class="small">${fmtDate(localDay(s.start), "short")} – ${fmtDate(localDay(s.end), "short")}</div></div>
        <span class="in">${now ? (left === 1 ? t("letzter Tag") : t("noch {n} Tage", { n: left })) : inDays(until)}</span>
      </div>
      ${now ? html`<div class="bar"><i style="width:${Math.round(((total - left + 1) / total) * 100)}%"></i></div>` : nothing}
    </div>`;
  }
}

define("af-holidays", AfHolidays);
