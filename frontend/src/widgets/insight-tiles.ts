// Kacheln aus dem Verlauf: „Heute ist etwas anders“ und „Beste Startzeit“
import { css, html, nothing, svg } from "lit";
import { anyIcon } from "../icons";
import { t } from "../i18n";
import { bestStart, groupUnusual, insight, type StartPlan, type UnusualGroup, type UnusualItem, type UsualRun } from "../insights";
import { widgetStyles } from "../styles";
import type { Hass } from "../types";
import { dayDiff, duration, fmt, fmtTime, parseDate, stateOf } from "../util";
import { AfTickingWidget, define } from "./base";
import { applianceOf, deviceIcon } from "./devices";
import { ct, loadPrices, priceCache } from "./energy";
import { checkIcon } from "./scenes";

/* ───────── Heute ist etwas anders ───────── */

const ICONS: Record<UnusualItem["kind"], string> = { temperature: "thermo", humidity: "drop", energy: "plug", open: "window" };

const wording = (g: UnusualGroup): string =>
  ({
    temperature: g.above ? t("wärmer als sonst") : t("kälter als sonst"),
    humidity: g.above ? t("feuchter als sonst") : t("trockener als sonst"),
    energy: t("braucht heute mehr als sonst"),
    open: t("ungewöhnlich lange offen"),
  })[g.items[0].kind];

const amount = (i: UnusualItem, value: number): string => (i.kind === "open" ? duration(value * 60e3) : `${fmt(value, i.kind === "humidity" ? 0 : 1)} ${i.unit ?? ""}`.trim());

/**
 * Meldet nur, was vom Üblichen abweicht – verglichen mit den letzten vier Wochen zur selben Stunde.
 * Optionen: label, max (4), entities (zusätzlich beobachten), exclude (nicht beobachten), calm_text.
 */
class AfUnusual extends AfTickingWidget {
  protected grows = true;
  static styles = [
    widgetStyles,
    css`
      .label {
        margin-bottom: 10px;
      }
      .row {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        align-items: center;
        gap: 6px 22px;
        padding: calc(16px * var(--af-dense, 1)) 0;
        border-top: 1px solid var(--af-line);
      }
      .row:first-of-type {
        border-top: 0;
      }
      .row > .ic {
        font-size: 34px;
        color: var(--af-accent);
      }
      .a {
        font-size: calc(28px * var(--af-fs, 1));
        line-height: 1.2;
      }
      .a::first-letter {
        text-transform: uppercase;
      }
      .b {
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 4px;
      }
      .v {
        font-size: calc(44px * var(--af-fs, 1));
        line-height: 1;
        text-align: right;
        white-space: nowrap;
      }
      .v small {
        display: block;
        font-family: var(--af-sans);
        font-size: calc(17px * var(--af-fs, 1));
        letter-spacing: 0;
        color: var(--af-ink-3);
        margin-top: 8px;
      }
      .day {
        display: none;
        width: 100%;
        height: 58px;
        overflow: visible;
      }
      .band {
        fill: var(--af-ink);
        opacity: 0.1;
      }
      .line {
        fill: none;
        stroke: var(--af-accent);
        stroke-width: 3;
        stroke-linejoin: round;
        stroke-linecap: round;
        vector-effect: non-scaling-stroke;
      }
      .quiet {
        display: flex;
        align-items: center;
        gap: 22px;
        margin-top: 12px;
      }
      .quiet .ic,
      .quiet svg {
        font-size: 52px;
        color: var(--af-good);
        flex: none;
      }
      .quiet .a {
        font-size: calc(38px * var(--af-fs, 1));
      }
      :host {
        container-type: inline-size;
      }
      @container (min-width: 680px) {
        .row.lined {
          grid-template-columns: auto minmax(0, 1fr) minmax(0, 0.9fr) auto;
        }
        .day {
          display: block;
        }
      }
    `,
  ];

  protected shouldUpdate(): boolean {
    return true;
  }

  /** Üblicher Bereich als Fläche, darüber der Verlauf von heute */
  private chart(i: UnusualItem) {
    const band = (i.band ?? []).flatMap((b, h) => (b ? [[h, ...b] as const] : []));
    const today = i.today ?? [];
    if (band.length < 6 || today.length < 2) return nothing;
    const all = [...band.flatMap(([, lo, hi]) => [lo, hi]), ...today.map(([, v]) => v)];
    const min = Math.min(...all);
    const span = Math.max(...all) - min || 1;
    const x = (h: number) => ((h / 24) * 240).toFixed(1);
    const y = (v: number) => (55 - ((v - min) / span) * 50).toFixed(1);
    return svg`<svg class="day" viewBox="0 0 240 58" preserveAspectRatio="none" aria-hidden="true">
      <polygon class="band" points="${band.map(([h, , hi]) => `${x(h)},${y(hi)}`).join(" ")} ${[...band].reverse().map(([h, lo]) => `${x(h)},${y(lo)}`).join(" ")}"></polygon>
      <polyline class="line" points=${today.map(([h, v]) => `${x(h)},${y(v)}`).join(" ")}></polyline>
    </svg>`;
  }

  private row(g: UnusualGroup) {
    const [i] = g.items;
    if (g.items.length > 1) {
      const off = g.items.reduce((sum, x) => sum + x.value - x.usual, 0) / g.items.length;
      return html`<div class="row">
        ${anyIcon(ICONS[i.kind])}
        <div>
          <div class="a">${t("In {n} Räumen {text}", { n: g.items.length, text: wording(g) })}</div>
          <div class="b">${g.items.map((x) => x.area).join(", ")}</div>
        </div>
        <div class="v display num">${off > 0 ? "+" : "−"}${amount(i, Math.abs(off))}<small>${t("im Schnitt")}</small></div>
      </div>`;
    }
    const chart = this.chart(i);
    return html`<div class="row ${chart === nothing ? "" : "lined"}">
      ${anyIcon(ICONS[i.kind])}
      <div>
        <div class="a">${i.name ?? i.area}</div>
        <div class="b">${wording(g)}</div>
      </div>
      ${chart}
      <div class="v display num">${amount(i, i.value)}<small>${i.usual ? t(i.kind === "open" ? "sonst höchstens {n}" : "sonst etwa {n}", { n: amount(i, i.usual) }) : t("sonst fast nie")}</small></div>
    </div>`;
  }

  render() {
    const o = this.options;
    const label = o.label === false ? nothing : html`<div class="label">${o.label ?? t("Heute ist etwas anders")}</div>`;
    const data = insight<{ items: UnusualItem[]; checked: number }>(this.hass, "unusual", () => this.requestUpdate());
    const quiet = (a: string, b: string, icon: unknown = nothing) => html`${label}<div class="quiet">${icon}<div><div class="a display">${a}</div><div class="b">${b}</div></div></div>`;
    if (!data) return quiet(t("Einen Moment"), t("Der Verlauf wird gelesen."));
    if (!data.checked) return quiet(t("Lernt noch, was normal ist"), t("Dafür braucht Home Assistant etwa zehn Tage Verlauf."));
    const groups = groupUnusual(data.items);
    if (!groups.length) return quiet(o.calm_text || t("Alles wie immer"), t("{n} Werte verglichen, nichts Auffälliges.", { n: data.checked }), checkIcon());
    return html`${label}${groups.slice(0, Number(o.max ?? 4)).map((g) => this.row(g))}`;
  }
}

/* ───────── Beste Startzeit ───────── */

export interface StartItem {
  name?: string;
  icon?: string;
  /** Leistung in W – daraus lernt die Integration Dauer und Verbrauch */
  power?: string;
  running?: string;
  /** Fester Preis in €/kWh; sonst der Preisverlauf von `home` (Tibber) */
  price?: number;
  home?: string;
  /** Eigene Sonne darf mitrechnen (nur, wenn das Gerät am selben Zähler hängt) */
  sun?: boolean;
  /** Eigene Angabe statt gelernt */
  minutes?: number;
  kwh?: number;
}

const HOUR = 3600e3;
const solar: { at: number; watts: Map<number, number>; loading?: boolean } = { at: 0, watts: new Map() };

/** Prognose fürs Dach aus dem Energie-Dashboard: Watt je Stunde */
const loadSolar = (hass: Hass, done: () => void): void => {
  if (solar.loading || Date.now() - solar.at < HOUR / 2) return;
  solar.loading = true;
  void hass
    .callWS<Record<string, { wh_hours: Record<string, number> }>>({ type: "energy/solar_forecast" })
    .then((res) => {
      solar.watts = new Map();
      for (const { wh_hours } of Object.values(res ?? {}))
        for (const [at, wh] of Object.entries(wh_hours ?? {})) {
          const h = Math.floor(new Date(at).getTime() / HOUR) * HOUR;
          solar.watts.set(h, (solar.watts.get(h) ?? 0) + wh);
        }
    })
    .catch(() => undefined)
    .finally(() => {
      solar.at = Date.now();
      solar.loading = false;
      done();
    });
};
const sunAt = (at: number): number => solar.watts.get(Math.floor(at / HOUR) * HOUR) ?? 0;

/**
 * Wann ein Gerät am günstigsten läuft: eigener Tarif je Gerät, Sonne vom Dach, übliche Laufzeit aus dem Verlauf.
 * Optionen: label, items (StartItem), from (7), to (22), base (200 W, die das Haus immer braucht).
 */
class AfBestStart extends AfTickingWidget {
  static styles = [
    widgetStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
      }
      .units {
        flex: 1;
        min-height: 0;
        display: grid;
        grid-auto-rows: minmax(0, 1fr);
        margin-top: 8px;
      }
      .unit {
        container-type: size;
        border-top: 1px solid var(--af-line);
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: min(18px, 5cqh);
        min-height: 0;
      }
      .unit:first-child {
        border-top: 0;
      }
      .head {
        display: grid;
        grid-template-columns: auto auto minmax(0, 1fr);
        align-items: center;
        gap: 4px min(32px, 3cqw);
      }
      .pic {
        width: min(104px, 40cqh);
        height: min(104px, 40cqh);
        color: var(--af-ink-2);
      }
      .pic svg {
        stroke-width: 1;
      }
      .pic svg,
      .pic .ic {
        width: 100%;
        height: 100%;
        font-size: min(84px, 34cqh);
      }
      .when {
        --time: min(calc(112px * var(--af-fs, 1)), 42cqh, calc(17cqw * var(--af-wide, 1)));
        font-size: var(--time);
        line-height: 0.95;
        white-space: nowrap;
      }
      /* unsichtbar gleich breit in jeder Zeile: die Texte daneben beginnen untereinander, auch bei „läuft“ */
      .when::after {
        content: "00:00";
        display: block;
        height: 0;
        overflow: hidden;
        visibility: hidden;
        font-size: var(--time);
      }
      .when.word {
        font-size: min(calc(76px * var(--af-fs, 1)), 30cqh, calc(9cqw * var(--af-wide, 1)));
      }
      .name {
        font-size: min(calc(26px * var(--af-fs, 1)), 13cqh);
        font-weight: 500;
      }
      .line {
        font-size: min(calc(21px * var(--af-fs, 1)), 11cqh);
        line-height: 1.35;
        color: var(--af-ink-2);
      }
      .line b {
        color: var(--af-ink);
        font-weight: 500;
      }
      .line .ic {
        color: var(--af-accent);
        margin-right: 0.35em;
        vertical-align: -0.15em;
      }
      .plan {
        position: relative;
        padding-bottom: calc(28px * var(--af-fs, 1));
      }
      .day {
        display: block;
        width: 100%;
        height: min(76px, 24cqh);
        overflow: visible;
      }
      .hour {
        position: absolute;
        bottom: 0;
        transform: translateX(-50%);
        font-size: calc(18px * var(--af-fs, 1));
        line-height: 1.2;
        color: var(--af-ink-3);
      }
      .hour:first-of-type {
        transform: none;
      }
      .sun {
        fill: var(--af-accent);
        opacity: 0.28;
      }
      .low {
        fill: var(--af-good);
        opacity: 0.55;
      }
      .mid {
        fill: var(--af-ink-3);
        opacity: 0.35;
      }
      .high {
        fill: var(--af-ink-3);
        opacity: 0.7;
      }
      .run {
        fill: var(--af-accent);
      }
      .muted {
        color: var(--af-ink-3);
        font-size: calc(20px * var(--af-fs, 1));
        margin-top: 14px;
      }
      @container (max-width: 760px) {
        .head {
          grid-template-columns: auto minmax(0, 1fr);
        }
        .head > .say {
          grid-column: 1 / -1;
        }
      }
      @container (max-height: 170px) {
        .plan {
          display: none;
        }
      }
    `,
  ];

  protected shouldUpdate(): boolean {
    return true;
  }

  private items(): StartItem[] {
    return ((this.options.items ?? []) as StartItem[]).filter((i) => i.power || (i.minutes && i.kwh));
  }

  /** €/kWh zu einer Zeit; ohne festen Preis nur mit eindeutigem Zuhause – sonst rechnete eine Wohnung mit dem Tarif der anderen */
  private tariff(i: StartItem): ((at: number) => number | undefined) | undefined {
    if (Number(i.price) > 0) return () => Number(i.price);
    const homes = Object.values(priceCache.homes);
    const points = i.home ? priceCache.homes[i.home] : homes.length === 1 ? homes[0] : undefined;
    if (!points?.length) return undefined;
    const starts = points.map((p) => p.start.getTime());
    const step = starts.length > 1 ? starts[1] - starts[0] : HOUR;
    return (at) => points[Math.floor((at - starts[0]) / step)]?.price;
  }

  /** Die nächsten 24 Stunden: Sonne als Fläche, Preis als Balken, der Lauf als Block */
  private band(i: StartItem, price: (at: number) => number | undefined, plan: StartPlan) {
    const t0 = Date.now();
    const x = (at: number) => ((at - t0) / (24 * HOUR)) * 1000;
    const hours = Array.from({ length: 25 }, (_, n) => Math.floor(t0 / HOUR) * HOUR + n * HOUR);
    const known = hours.map(price).filter((p): p is number => p !== undefined);
    const sorted = [...known].sort((a, b) => a - b);
    const flat = !sorted.length || sorted[sorted.length - 1] - sorted[0] < 0.01;
    const third = (f: number) => sorted[Math.floor((sorted.length - 1) * f)];
    const top = Math.max(...hours.map(sunAt), 400);
    const clip = (at: number) => Math.max(0, Math.min(1000, x(at)));
    // Uhrzeiten alle sechs Stunden, mit Abstand zu „jetzt“ und zum Rand
    const marks = hours.filter((h) => new Date(h).getHours() % 6 === 0 && x(h) > 100 && x(h) < 965);
    return html`<div class="plan"><span class="hour" style="left:0">${t("jetzt")}</span>${marks.map((h) => html`<span class="hour num" style="left:${(x(h) / 10).toFixed(1)}%">${fmtTime(new Date(h))}</span>`)}
      ${svg`<svg class="day" viewBox="0 0 1000 76" preserveAspectRatio="none" aria-hidden="true">
      ${i.sun ? hours.map((h) => (sunAt(h) > 0 ? svg`<rect class="sun" x=${clip(h)} y=${46 - (sunAt(h) / top) * 44} width=${Math.max(0, clip(h + HOUR) - clip(h))} height=${(sunAt(h) / top) * 44}></rect>` : nothing)) : nothing}
      ${hours.map((h) => {
        const p = price(h);
        if (p === undefined) return nothing;
        const level = flat ? "mid" : p <= third(1 / 3) ? "low" : p >= third(2 / 3) ? "high" : "mid";
        return svg`<rect class=${level} x=${clip(h) + 1} y="50" width=${Math.max(0, clip(h + HOUR) - clip(h) - 2)} height="5"></rect>`;
      })}
      <rect class="run" x=${clip(plan.start.getTime())} y="26" width=${Math.max(6, clip(plan.end.getTime()) - clip(plan.start.getTime()))} height="20" rx="4"></rect>
    </svg>`}</div>`;
  }

  private unit(i: StartItem, learned?: UsualRun) {
    const own = Number(i.minutes) > 0 && Number(i.kwh) > 0;
    const run = own ? { minutes: Number(i.minutes), kwh: Number(i.kwh) } : learned?.minutes && learned.kwh ? { minutes: Number(i.minutes) || learned.minutes, kwh: Number(i.kwh) || learned.kwh, shape: learned.shape } : undefined;
    const art = applianceOf(i);
    const pic = html`<div class="pic">${art ? deviceIcon(art, false) : anyIcon(i.icon || "plug")}</div>`;
    const card = (when: unknown, lines: unknown, band: unknown = nothing, word = true) => html`<div class="unit">
      <div class="head">${pic}<div class="when display num ${word ? "word" : ""}">${when}</div>
        <div class="say"><div class="name">${i.name}</div>${lines}</div>
      </div>${band}</div>`;
    const active = i.running ? stateOf(this.hass, i.running) : undefined;
    if (active?.state === "on") {
      const since = parseDate(active.last_changed);
      const end = since && run ? new Date(since.getTime() + run.minutes * 60e3) : undefined;
      const late = end && end.getTime() < Date.now();
      return card(t("läuft"), html`<div class="line">${!end ? nothing : late ? t("sollte gleich fertig sein") : html`${t("fertig etwa")} <b class="num">${fmtTime(end)}</b>`}</div>`);
    }
    if (!run) return card("–", html`<div class="line">${learned ? t("Noch kein Lauf beobachtet. Sobald es einmal gelaufen ist, steht hier die beste Zeit.") : t("Der Verlauf wird gelesen.")}</div>`);
    const price = this.tariff(i);
    if (!price) return card("–", html`<div class="line">${priceCache.error && !i.price ? t("Gerade kein Strompreis verfügbar.") : t("Der Tarif fehlt: im Studio einen festen Preis oder das Tibber-Zuhause eintragen.")}</div>`);
    const base = Number(this.options.base ?? 200);
    const plan = bestStart(run, {
      now: Date.now(),
      price,
      sun: i.sun ? (at) => sunAt(at) - base : undefined,
      hours: [Number(this.options.from ?? 7), Number(this.options.to ?? 22)],
    });
    if (!plan) return card("–", html`<div class="line">${t("In der erlaubten Zeit passt kein Lauf. Die Uhrzeiten stehen im Studio.")}</div>`);
    const soon = plan.start.getTime() - Date.now() < 15 * 60e3;
    const tomorrow = dayDiff(plan.start) === 1;
    const saved = plan.first - plan.cost;
    const takes = own ? t("dauert {n}", { n: duration(run.minutes * 60e3) }) : t("dauert meist {n}", { n: duration(run.minutes * 60e3) });
    return card(
      soon ? t("jetzt") : fmtTime(plan.start),
      html`<div class="line">${tomorrow ? `${t("morgen")} · ` : nothing}${t("fertig um")} <b class="num">${fmtTime(plan.end)}</b> · ${takes}</div>
        <div class="line">${plan.sun >= 0.2 ? html`${anyIcon("solar")}${t("{n} % aus eigener Sonne", { n: fmt(plan.sun * 100, 0) })} · ` : nothing}${
          plan.same ? html`${t("etwa")} <b class="num">${ct(plan.cost, 0)}</b>, ${t("egal wann")}` : html`${t("etwa")} <b class="num">${ct(plan.cost, 0)}</b>, ${t("{n} weniger als jetzt", { n: ct(saved, 0) })}`
        }</div>`,
      this.band(i, price, plan),
      soon,
    );
  }

  render() {
    const items = this.items();
    const label = this.options.label === false ? nothing : html`<div class="label">${this.options.label ?? t("Beste Startzeit")}</div>`;
    if (!items.length) return html`${label}<div class="muted">${t("Noch kein Gerät eingetragen")}</div>`;
    const redraw = () => this.requestUpdate();
    if (this.hass && items.some((i) => !i.price) && Date.now() - priceCache.at > 15 * 60e3) void loadPrices(this.hass).then(redraw);
    if (this.hass && items.some((i) => i.sun)) loadSolar(this.hass, redraw);
    const power = [...new Set(items.flatMap((i) => (i.power ? [i.power] : [])))];
    const runs = power.length ? insight<Record<string, UsualRun>>(this.hass, "runs", redraw, power) : {};
    return html`${label}<div class="units">${items.map((i) => this.unit(i, runs && i.power ? (runs[i.power] ?? { runs: 0 }) : undefined))}</div>`;
  }
}

define("af-unusual", AfUnusual);
define("af-best-start", AfBestStart);
