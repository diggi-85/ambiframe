// Haus-Widgets: value, rooms, status, calendar, infoline
import { addDays } from "../calendar";
import { lang, locale, t } from "../i18n";
import { css, html, nothing, unsafeCSS, type PropertyValues } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { repeat } from "lit/directives/repeat.js";
import { isAllDay, loadEvents, type CalEvent } from "../data";
import { binAct, binIcon, icon, iconSvg, weatherIcon, weatherLabel } from "../icons";
import { calendarIcon, checkIcon, livingIcon, musicBars } from "./scenes";
import { COMPOSITION, ENSO, ROOM_COLUMNS, alignStyles, widgetStyles } from "../styles";
import { heat, roomFormOf, roomKind, roomStyles } from "./forms";
import type { Condition, Hass } from "../types";
import { areaOf, binDays, checkCondition, dayDiff, dueWithin, duration, fmt, fmtTime, fmtUnit, nameOf, numberOf, parseDate, relDay, SOON, stateOf, valueOf } from "../util";
import { AfTickingWidget, AfWidget, DENSITY_LIMITS, define, type BigView } from "./base";
import { weatherArt, weatherArtStyles, windKmh } from "./weather-art";

const unitSuffix = (unit?: string) => (unit === "°C" || unit === "°F" ? "°" : unit ? ` ${unit}` : "");

const cardStyles = css`
  .card .bigic {
    font-size: 60px;
    color: var(--af-accent-text);
    margin-top: 26px;
    display: flex;
    gap: 14px;
  }
  .line .binic {
    width: 1.35em;
    height: 1.35em;
    flex: none;
  }
  .card .bigic .binic {
    width: 92px;
    height: 92px;
  }
  .card .big {
    font-size: 128px;
    line-height: 0.9;
    margin-top: 22px;
  }
  .card .cond {
    font-size: 28px;
    margin-top: 16px;
  }
  .card .sub {
    font-size: calc(19px * var(--af-fs, 1));
    color: var(--af-ink-2);
    margin-top: 8px;
    line-height: 1.4;
  }
  .split {
    margin-top: auto;
    padding-top: 22px;
    border-top: 1px solid var(--af-line);
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .split .r {
    display: flex;
    justify-content: space-between;
    font-size: calc(20px * var(--af-fs, 1));
  }
  .split .r span:first-child {
    color: var(--af-ink-2);
  }
  .cold {
    color: var(--af-cold);
  }
`;

/**
 * Ein Wert groß. Optionen: entity, attribute, name, label, icon, unit, decimals, style (plain | card),
 * sub {entity, attribute, suffix}, secondary [{name, entity, attribute, decimals}], cold (Schwelle).
 */
class AfValue extends AfWidget {
  protected grows = true;
  static styles = [
    widgetStyles,
    alignStyles,
    cardStyles,
    css`
      .plain .name {
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .plain {
        width: 100%;
        container-type: inline-size;
      }
      .plain .big {
        font-size: min(calc(88px * var(--af-fs, 1)), calc(100cqi / (var(--n, 4) * 0.64) * var(--af-wide, 1)));
        white-space: nowrap;
        line-height: 1;
        margin-top: 12px;
      }
      /* Karte: die Zahl wird kleiner, bevor sie am Rand abgeschnitten wird (--n = Zeichen, Komma und Grad zählen halb) */
      .card {
        container-type: inline-size;
      }
      .card .big {
        font-size: min(128px, calc(100cqi / (var(--n, 4) * 0.64) * var(--af-wide, 1)));
        white-space: nowrap;
      }
      /* Riesig: ein Wert füllt das Feld – lesbar von weit weg */
      :host([huge]),
      :host([density="compact"]) {
        container-type: size;
      }
      .huge {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
      }
      .huge .name {
        font-size: max(22px, 7cqh);
        color: var(--af-ink-2);
      }
      .huge .big {
        font-size: min(62cqh, calc(165cqw / var(--n, 4)));
        line-height: 1.05;
        white-space: nowrap;
      }
    `,
  ];

  protected watched() {
    const o = this.options;
    return [o.entity, o.sub?.entity, ...((o.secondary ?? []) as { entity?: string }[]).map((s) => s.entity)];
  }

  private formatted(entity?: string, attribute?: string, decimals = 1, unit?: string): string {
    const s = stateOf(this.hass, entity);
    const raw = valueOf(this.hass, entity, attribute);
    const n = parseFloat(String(raw));
    const u = unit ?? (attribute ? "" : (s?.attributes.unit_of_measurement as string | undefined));
    return Number.isFinite(n) ? `${fmt(n, decimals)}${unitSuffix(u)}` : String(raw ?? "–");
  }

  render() {
    const o = this.options;
    const decimals = o.decimals ?? 1;
    const value = this.formatted(o.entity, o.attribute, decimals, o.unit);
    const name = o.name ?? nameOf(this.hass, o.entity);
    const cold = (entity?: string, attribute?: string) => {
      const n = numberOf(this.hass, entity, attribute);
      return o.cold != null && n != null && n < Number(o.cold);
    };
    const main = stateOf(this.hass, o.entity);
    const raw = valueOf(this.hass, o.entity, o.attribute);
    const unit = o.unit ?? (o.attribute ? "°" : main?.attributes.unit_of_measurement);
    this.toggleAttribute("huge", o.style === "huge");
    // kompakt (nur ohne feste Darstellung): Zahl und Einheit füllen die Kachel, ohne Namen
    if (this.density(DENSITY_LIMITS.value, o.style != null) === "compact")
      return html`<div class="huge"><div class="big display num ${cold(o.entity, o.attribute) ? "cold" : ""}" style="--n:${Math.max(2, value.length)}">${value}</div></div>`;
    if (o.style === "huge") {
      return html`<div class="huge">
        <div class="name">${o.icon ? html`${livingIcon(o.icon, main, raw, unit)} ` : nothing}${name}</div>
        <div class="big display num ${cold(o.entity, o.attribute) ? "cold" : ""}" style="--n:${Math.max(2, value.length)}">${value}</div>
      </div>`;
    }
    const wide = Math.max(2, [...value].reduce((n, c) => n + (/[.,°\s]/.test(c) ? 0.45 : 1), 0)).toFixed(2);
    if (o.style !== "card") {
      return html`<div class="plain">
        <div class="name">${o.icon ? html`${livingIcon(o.icon, main, raw, unit)} ` : nothing}${name}</div>
        <div class="big display num ${cold(o.entity, o.attribute) ? "cold" : ""}" style="--n:${wide}">${value}</div>
      </div>`;
    }
    const sub = o.sub?.entity ? `${this.formatted(o.sub.entity, o.sub.attribute, 0, "")} ${o.sub.suffix ?? ""}` : "";
    const secondary = (o.secondary ?? []) as { name?: string; entity: string; attribute?: string; decimals?: number }[];
    return html`<div class="card" style="width:100%">
      <div class="label">${o.label ?? ""}</div>
      <div class="bigic">${livingIcon(o.icon ?? "thermo", main, raw, unit)}</div>
      <div class="big display num ${cold(o.entity, o.attribute) ? "cold" : ""}" style="--n:${wide}">${value}</div>
      <div class="cond">${name}</div>
      ${sub ? html`<div class="sub num">${sub}</div>` : nothing}
      ${secondary.length
        ? html`<div class="split">
            ${secondary.map(
              (r) => html`<div class="r num ${cold(r.entity, r.attribute) ? "cold" : ""}">
                <span>${r.name ?? nameOf(this.hass, r.entity)}</span><span>${this.formatted(r.entity, r.attribute, r.decimals ?? 1)}</span>
              </div>`,
            )}
          </div>`
        : nothing}
    </div>`;
  }
}

interface RoomConfig {
  name: string;
  temperature: string;
  humidity?: string;
  climate?: string;
  windows?: string[];
}

/** Luftfeuchte bewerten: über 60 % feucht (ab 65 % lüften), unter 35 % zu trocken */
export const humidityAdvice = (hum: number | null): { tone: "good" | "warn" | "bad" | "dry"; text: string } | null => {
  if (hum == null) return null;
  if (hum >= 65) return { tone: "bad", text: "lüften" };
  if (hum >= 60) return { tone: "warn", text: "etwas feucht" };
  if (hum < 35) return { tone: "dry", text: "zu trocken" };
  return { tone: "good", text: "gut" };
};

/**
 * Räume als ruhiges Raster. Optionen: rooms [{name, temperature, humidity, climate, windows}], cold, warm, columns,
 * advice (Luftfeuchte bewerten: „lüften“, „zu trocken“ – mit Zusammenfassung oben).
 */
class AfRooms extends AfWidget {
  static styles = [
    widgetStyles,
    css`
      /* Schrift nach freiem Platz: wenige Räume in einer hohen Kachel werden groß (--rows = Zeilen des Rasters) */
      :host {
        container-type: size;
        --rh: calc(100cqh / var(--rows, 2));
      }
      /* In einer Karte stehen die Werte mittig (sonst oben angeklebt, unten leer); frei stehend bündig mit den Nachbarn */
      .grid {
        display: grid;
        column-gap: 24px;
        row-gap: clamp(28px, calc(var(--rh) * 0.16), 64px);
        box-sizing: border-box;
        min-height: 100%;
        align-content: var(--af-fill-align, start);
        padding-top: var(--af-fill-pad, 40px);
      }
      .n {
        font-size: calc(clamp(22px, var(--rh) * 0.09, 32px) * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .grid > div {
        container-type: inline-size;
        min-width: 0;
      }
      /* passt in die Spalte – breite Schriften (LED-Punkte, Monospace) setzen --af-wide kleiner */
      .v {
        font-size: min(clamp(72px, calc(var(--rh) * 0.34), 140px), calc(36cqi * var(--af-wide, 1)));
        line-height: 1;
        margin-top: 14px;
        white-space: nowrap;
      }
      .s {
        font-size: calc(clamp(22px, var(--rh) * 0.07, 28px) * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 10px;
      }
      .cold .v,
      .cold .s {
        color: var(--af-cold);
      }
      .warm .v {
        color: var(--af-alert);
      }
      .adv {
        font-weight: 500;
      }
      .adv.good {
        color: var(--af-good-text);
      }
      .adv.warn {
        color: var(--af-warn, var(--af-alert));
      }
      .adv.bad {
        color: var(--af-alert);
      }
      .adv.dry {
        color: var(--af-cold);
      }
      .advice {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: calc(22px * var(--af-fs, 1));
        color: var(--af-alert);
      }
      .advice.ok {
        color: var(--af-good-text);
      }
      .advice .ic {
        font-size: 1.2em;
      }
      /* Bogenfenster, Farbkleckse, Pillen: getönte Flächen ohne eigenen Rahmen */
      :host(:is([comp="arch"], [comp="cut"], [comp="pill"], [comp="axis"])) .grid {
        gap: 20px;
        padding-top: 0;
        align-content: stretch;
        grid-auto-rows: 1fr;
        text-align: center;
      }
      :host(:is([comp="arch"], [comp="cut"], [comp="pill"], [comp="axis"])) .grid > div {
        min-height: 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: 20px 14px;
      }
      :host(:is([comp="arch"], [comp="cut"], [comp="pill"])) .v {
        margin-top: 8px;
        font-size: min(clamp(52px, calc(var(--rh) * 0.3), 140px), calc(34cqi * var(--af-wide, 1)));
      }
      :host(:is([comp="cut"], [comp="pill"])) .grid {
        grid-auto-rows: minmax(min-content, min(calc(100cqh / var(--rows, 1) - 20px), 40cqw));
        align-content: center;
      }
      :host([comp="arch"]) .grid {
        gap: 12px 20px;
      }
      :host([comp="arch"]) .s {
        margin-top: 4px;
      }
      :host([comp="arch"]) .grid > div {
        border-radius: 999px 999px 10px 10px;
        padding: clamp(14px, calc(var(--rh) * 0.24 - 32px), 90px) 14px 10px;
        background: linear-gradient(color-mix(in srgb, var(--af-accent) 28%, transparent), color-mix(in srgb, var(--af-accent) 10%, transparent));
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--af-accent) 34%, transparent);
      }
      :host(:is([comp="cut"], [comp="pill"])) .grid > div {
        --tint: var(--af-accent);
        border-radius: 40px;
        background: linear-gradient(170deg, color-mix(in srgb, var(--tint) 30%, transparent), color-mix(in srgb, var(--tint) 14%, transparent));
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--tint) 26%, transparent);
      }
      :host(:is([comp="cut"], [comp="pill"])) .grid > div:nth-child(3n + 2) {
        --tint: var(--af-cold);
      }
      :host(:is([comp="cut"], [comp="pill"])) .grid > div:nth-child(3n) {
        --tint: var(--af-good);
      }
      :host([comp="axis"]) .grid > div + div {
        border-left: 1px solid var(--af-line);
      }
      /* Räume im Motiv der Fernansicht. --p = Lage zwischen „kalt“ (0) und „warm“ (100) */
      :host(:is([comp="enso"], [comp="dial"], [comp="frame"], [comp="well"], [comp="paper"], [comp="chart"], [comp="slab"])) .grid {
        --rh: calc(100cqh / var(--rows, 1));
        gap: 20px;
        padding-top: 0;
        align-content: stretch;
        grid-auto-rows: 1fr;
      }
      :host(:is([comp="enso"], [comp="dial"], [comp="frame"], [comp="well"], [comp="paper"], [comp="chart"])) .grid > div {
        display: grid;
        align-content: center;
        justify-items: center;
        text-align: center;
      }
      :host(:is([comp="enso"], [comp="dial"], [comp="frame"], [comp="well"], [comp="paper"], [comp="chart"])) .v {
        --d: min(92cqi, calc(var(--rh) * 0.62));
        order: -1;
        position: relative;
        display: grid;
        place-items: center;
        box-sizing: border-box;
        width: var(--d);
        height: var(--d);
        margin: 0 0 12px;
        font-size: calc(var(--d) * 0.3 * var(--af-wide, 1));
      }
      :host(:is([comp="enso"], [comp="dial"], [comp="frame"], [comp="well"], [comp="paper"], [comp="chart"], [comp="slab"])) .n {
        color: var(--af-ink);
        font-size: calc(clamp(20px, min(var(--rh) * 0.075, 11cqi), 30px) * var(--af-fs, 1));
        line-height: 1.2;
        overflow-wrap: break-word;
        hyphens: auto;
      }
      :host(:is([comp="enso"], [comp="dial"], [comp="frame"], [comp="well"], [comp="paper"], [comp="chart"])) .s {
        margin-top: 4px;
      }
      /* schmale Spalten: der Zusatz bleibt kleiner als der Raumname */
      :host(:is([comp="enso"], [comp="dial"], [comp="frame"], [comp="well"], [comp="paper"], [comp="chart"], [comp="slab"], [comp="axis"])) .s {
        font-size: calc(clamp(20px, min(var(--rh) * 0.065, 9.6cqi), 26px) * var(--af-fs, 1));
      }
      /* Japandi: jeder Raum ein Tuschekreis, jeder anders gedreht */
      :host([comp="enso"]) .v::before {
        content: "";
        position: absolute;
        inset: 0;
        background: var(--af-ink);
        opacity: 0.78;
        -webkit-mask: ${unsafeCSS(ENSO)} center / contain no-repeat;
        mask: ${unsafeCSS(ENSO)} center / contain no-repeat;
      }
      :host([comp="enso"]) .grid > div:nth-child(3n + 2) .v::before {
        transform: rotate(130deg);
      }
      :host([comp="enso"]) .grid > div:nth-child(3n) .v::before {
        transform: rotate(-105deg);
      }
      /* Cockpit: der farbige Bogen reicht bis zur gemessenen Temperatur */
      :host([comp="dial"]) .v::before,
      :host([comp="dial"]) .v::after {
        content: "";
        position: absolute;
        inset: 0;
      }
      :host([comp="dial"]) .v::before {
        background: repeating-conic-gradient(from 224.4deg, var(--af-ink-2) 0 1.2deg, transparent 1.2deg 13.5deg);
        -webkit-mask: radial-gradient(closest-side, transparent 90%, #000 90.6% 99%, transparent 99.6%);
        mask: radial-gradient(closest-side, transparent 90%, #000 90.6% 99%, transparent 99.6%);
        clip-path: polygon(0 0, 100% 0, 100% 100%, 86% 86%, 50% 50%, 14% 86%, 0 100%);
      }
      :host([comp="dial"]) .v::after {
        background: conic-gradient(from 225deg, var(--af-dial, var(--af-accent)) 0 calc(var(--p, 0) * 2.7deg), var(--af-line) 0 270deg, transparent 0);
        -webkit-mask: radial-gradient(closest-side, transparent 80%, #000 80.8% 86%, transparent 86.8%);
        mask: radial-gradient(closest-side, transparent 80%, #000 80.8% 86%, transparent 86.8%);
      }
      :host([comp="dial"]) .cold {
        --af-dial: var(--af-cold);
      }
      :host([comp="dial"]) .warm {
        --af-dial: var(--af-alert);
      }
      /* Galerie: drei gerahmte Werte, darunter das Schildchen */
      :host([comp="frame"]) .v {
        height: calc(var(--d) * 1.1);
        margin-bottom: 22px;
        border: 3px solid color-mix(in srgb, var(--af-ink) 72%, var(--af-bg));
        background: color-mix(in srgb, var(--af-ink) 5%, var(--af-bg));
        box-shadow: inset 0 0 0 calc(var(--d) * 0.09) color-mix(in srgb, #fff 9%, var(--af-bg)), inset 0 0 0 calc(var(--d) * 0.09 + 1px) var(--af-ink-3), 0 30px 26px -26px rgba(0, 0, 0, 0.55);
      }
      /* Soft UI: Werte in Mulden */
      :host([comp="well"]) .v {
        border-radius: 26%;
        box-shadow: inset 8px 8px 20px var(--af-well-dark, rgba(0, 0, 0, 0.4)), inset -8px -8px 20px var(--af-well-light, rgba(255, 255, 255, 0.07));
      }
      /* Papierschnitt: runde Ausschnitte, der Bogen darunter wird mit der Temperatur kräftiger */
      :host([comp="paper"]) .v {
        border-radius: 50%;
        background: color-mix(in oklab, var(--af-paper-3) calc(var(--p, 50) * 1%), var(--af-paper-2));
        box-shadow: inset 0 9px 14px rgba(0, 0, 0, calc(var(--af-paper-depth, 0.3) * 1.3)), inset 0 0 0 calc(var(--d) * 0.05) var(--af-paper-2), inset 0 10px 16px calc(var(--d) * 0.045) rgba(0, 0, 0, var(--af-paper-depth, 0.3));
        font-size: calc(var(--d) * 0.27 * var(--af-wide, 1));
      }
      /* Sternkarte: Teilkreis, der Stern steht auf der Temperatur */
      :host([comp="chart"]) .v::before,
      :host([comp="chart"]) .v::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: 50%;
      }
      :host([comp="chart"]) .v::before {
        background: repeating-conic-gradient(from -0.5deg, var(--af-accent) 0 1deg, transparent 1deg 45deg), repeating-conic-gradient(from -0.4deg, var(--af-ink-3) 0 0.8deg, transparent 0.8deg 5deg);
        -webkit-mask: radial-gradient(closest-side, transparent 90%, #000 90.6% 99%, transparent);
        mask: radial-gradient(closest-side, transparent 90%, #000 90.6% 99%, transparent);
      }
      :host([comp="chart"]) .v::after {
        inset: 8%;
        border: 1px solid var(--af-ink-3);
        background: radial-gradient(circle, var(--af-accent) 0 3.5px, color-mix(in srgb, var(--af-accent) 34%, transparent) 4px 8px, transparent 9px) 50% -10px / 20px 20px no-repeat;
        background-origin: border-box;
        background-clip: border-box;
        transform: rotate(calc(var(--p, 0) * 2.7deg - 135deg));
      }
      /* Farbfeld: jeder Raum ein Feld in der Farbe seiner Temperatur, ohne Fuge bis an den Rand */
      :host([comp="field"]) {
        width: auto;
        height: auto;
        margin: var(--af-bleed, var(--af-loose-bleed, 0));
      }
      :host([comp="field"]) .label {
        padding: 28px 32px 0;
      }
      :host([comp="field"]) .grid {
        gap: 0;
        padding-top: 0;
        align-content: stretch;
        grid-auto-rows: 1fr;
      }
      :host([comp="field"]) .grid > div {
        display: grid;
        grid-template-rows: auto auto 1fr;
        align-items: end;
        box-sizing: border-box;
        min-height: 0;
        padding: 26px 24px 24px 32px;
        background: var(--tone, var(--af-field-1));
        transition: background-color var(--af-field-fade, 0s);
        color: var(--af-heat-ink);
      }
      :host([comp="field"]) .grid > div > :is(.n, .s) {
        color: inherit;
      }
      :host([comp="field"]) .n {
        font-size: calc(26px * var(--af-fs, 1));
      }
      :host([comp="field"]) .s {
        order: 1;
      }
      :host([comp="field"]) .v {
        order: 2;
        margin: 0;
        color: inherit;
        font-size: min(calc(var(--rh) * 0.42), 160px, calc(36cqi * var(--af-wide, 1)));
      }
      /* Analog: hohe Druckflächen, Name oben, Wert unten */
      :host([comp="slab"]) .grid > div {
        display: grid;
        grid-template-rows: auto auto 1fr;
        align-items: end;
        box-sizing: border-box;
        min-height: 0;
        padding: 24px 22px;
      }
      :host([comp="slab"]) .s {
        order: 1;
        margin-top: 4px;
      }
      :host([comp="slab"]) .v {
        order: 2;
        margin: 0;
        font-size: min(calc(var(--rh) * 0.36), 130px, calc(37cqi * var(--af-wide, 1)));
      }
      /* App-Stile: jeder Raum eine breite Kachel, der Wert groß rechts */
      :host(:is([comp="half"], [comp="dock"], [comp="bento"], [comp="tile"])) .grid > div {
        box-sizing: border-box;
        min-height: 0;
        overflow: hidden;
        border-radius: calc(var(--af-card-radius, 28px) * 0.75);
        background: color-mix(in srgb, var(--af-ink) 7%, transparent);
      }
      /* Der wärmste Raum trägt die Farbe: Analog als Druckfläche, Wohn-App als Kachel in Akzentfarbe */
      :host(:is([comp="slab"], [comp="bento"])) .grid > .top {
        --af-ink: var(--af-on-accent, #fff);
        --af-ink-2: color-mix(in srgb, var(--af-on-accent, #fff) 92%, transparent);
        --af-ink-3: color-mix(in srgb, var(--af-on-accent, #fff) 92%, transparent);
        --af-lead: var(--af-on-accent, #fff);
        --af-alert: var(--af-on-accent, #fff);
        --af-cold: var(--af-on-accent, #fff);
        --af-good-text: var(--af-on-accent, #fff);
        --af-warn: var(--af-on-accent, #fff);
        color: var(--af-on-accent, #fff);
        background: var(--af-tile-hero, var(--af-accent));
      }
      :host([comp="slab"]) .grid > .top {
        box-shadow: inset 0 0 0 8px var(--af-accent), inset 0 0 0 9px rgba(255, 255, 255, 0.45);
      }
      :host([comp="slab"]) .grid {
        gap: 14px;
      }
      /* Säulen nur so hoch, wie ihre Breite es trägt – sonst viel leere Fläche über und unter der Zahl */
      :host(:is([comp="slab"], [comp="arch"])) .grid {
        align-content: center;
        grid-auto-rows: minmax(min-content, min(calc(100cqh / var(--rows, 1) - 20px), 56cqw));
      }
      :host([comp="slab"]) .grid > div {
        border-radius: 0;
      }
      :host([comp="slab"]) .grid > div:not(.top) {
        background: none;
        border-top: 1px solid var(--af-ink);
      }
      /* Hemma Schlicht: die Fläche geht mit der Temperatur von kühl nach warm */
      :host([comp="half"]) .grid > div {
        background: color-mix(in srgb, #dba45c calc(8% + var(--p, 50) * 0.34%), var(--af-card, transparent));
      }
      :host([comp="half"]) .grid > .cold {
        background: color-mix(in srgb, var(--af-cold) 20%, var(--af-card, transparent));
      }
      /* Hemma Glas: ein Licht von oben, stärker, je wärmer der Raum */
      :host([comp="dock"]) .grid > div {
        background: radial-gradient(60% 160% at 100% 0, color-mix(in srgb, var(--af-accent) calc(10% + var(--p, 50) * 0.4%), transparent), transparent), color-mix(in srgb, var(--af-ink) 6%, transparent);
      }
      .scale {
        display: none;
      }
      /* Zeilen (Standard, solange keine Spaltenzahl eingestellt ist): Name links, Wert groß rechts, darunter eine Linie von
         „kalt“ bis „warm“ mit der Temperatur als Marke. Breite, flache Kacheln behalten die Spalten. */
      @container (aspect-ratio <= 2.2) {
        :host([rows]) .grid {
          --lines: var(--count, 3);
          --rh: calc(100cqh / var(--lines));
          grid-template-columns: 1fr !important;
          grid-auto-rows: 1fr;
          gap: 0;
          padding: 0 var(--af-side-pad, min(44px, 5cqw)) 0 0;
          align-content: stretch;
        }
        :host([rows]) .grid.two {
          --lines: calc((var(--count, 3) + 1) / 2);
          grid-template-columns: 1fr 1fr !important;
          column-gap: 44px;
        }
        :host([rows]) .grid > div {
          position: relative;
          display: grid;
          grid-template: "n v" auto "s v" auto / 1fr auto;
          align-content: center;
          column-gap: 24px;
        }
        :host([rows]) .n {
          grid-area: n;
          align-self: end;
          color: var(--af-ink);
          font-size: calc(clamp(22px, var(--rh) * 0.17, 36px) * var(--af-fs, 1));
        }
        :host([rows]) .s {
          grid-area: s;
          margin-top: 6px;
        }
        :host([rows]) .v {
          grid-area: v;
          align-self: center;
          margin: 0;
          font-size: min(calc(var(--rh) * 0.6), 150px, calc(27cqi * var(--af-wide, 1)));
        }
        :host([rows]) .n {
          min-width: 0;
          overflow-wrap: break-word;
          hyphens: auto;
        }
        :host([rows]) .scale {
          display: block;
          position: absolute;
          inset: auto 0 max(5px, calc(var(--rh) * 0.07));
          height: 1px;
          background: var(--af-line);
        }
        .scale {
          --mark: var(--af-accent);
        }
        .cold .scale {
          --mark: var(--af-cold);
        }
        .warm .scale {
          --mark: var(--af-alert);
        }
        .scale::before {
          content: "";
          position: absolute;
          inset: -0.5px auto auto 0;
          width: calc(var(--p, 50) * 1%);
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--mark));
          opacity: 0.8;
        }
        .scale i {
          position: absolute;
          left: calc(var(--p, 50) * 1%);
          top: -3px;
          width: 7px;
          height: 7px;
          margin-left: -4px;
          border-radius: var(--af-mark-radius, 50%);
          background: var(--mark);
          box-shadow: 0 0 0 5px color-mix(in srgb, var(--mark) 16%, transparent);
        }
        /* Swiss: ein Strich statt eines Punkts */
        :host([comp="poster"]) .scale i {
          top: -7px;
          width: 3px;
          height: 15px;
          margin-left: -1px;
          border-radius: 0;
          box-shadow: none;
        }
        /* App-Stile: Kacheln mit Abstand statt Linien */
        :host(:is([comp="half"], [comp="dock"], [comp="bento"], [comp="tile"])) .grid {
          gap: 14px;
          padding: 0;
        }
        :host(:is([comp="half"], [comp="dock"], [comp="bento"], [comp="tile"])) .grid > div {
          padding: 0 28px;
        }
        :host(:is([comp="half"], [comp="dock"], [comp="bento"], [comp="tile"])) .s {
          color: var(--af-ink-2);
        }
        :host(:is([comp="half"], [comp="dock"], [comp="bento"], [comp="tile"])) .v {
          font-size: min(calc(var(--rh) * 0.52), 130px, calc(25cqi * var(--af-wide, 1)));
        }
        /* Linien in Schriftfarbe statt der Skala */
        :host(:is([comp="half"], [comp="dock"], [comp="bento"], [comp="tile"], [comp="band"], [comp="print"], [comp="mast"], [comp="sign"], [comp="flap"])) .scale {
          display: none;
        }
        :host([comp="band"]) .grid > div + div {
          border-top: 2px solid var(--af-ink);
        }
        :host(:is([comp="print"], [comp="mast"])) .grid > div + div {
          border-top: 1px solid var(--af-ink);
        }
        :host(:is([comp="sign"], [comp="flap"])) .grid > div + div {
          border-top: 1px solid var(--af-line);
        }
        :host(:is([comp="band"], [comp="tile"], [comp="bento"], [comp="dock"], [comp="half"], [comp="app"], [comp="sign"], [comp="poster"])) .n {
          font-weight: 700;
        }
        :host([comp="band"]) .n {
          font-size: calc(clamp(24px, var(--rh) * 0.24, 44px) * var(--af-fs, 1));
        }
        /* zwei Spalten: die obere Reihe hat keine Linie über sich, die Werte lassen Platz für lange Namen */
        :host([rows]) .grid.two > div:nth-child(2) {
          border-top: 0;
        }
        /* Editorial: der erste Raum ist der Aufmacher, die anderen stehen als Meldungen darunter */
        :host([comp="print"]) .grid:not(.two) {
          grid-template-rows: 1.9fr;
        }
        :host(:is([comp="print"], [comp="mast"])) .n {
          font-family: var(--af-display);
        }
        :host([comp="print"]) .v {
          font-size: min(calc(var(--rh) * 0.44), 90px, calc(20cqi * var(--af-wide, 1)));
        }
        :host([comp="print"]) .grid:not(.two) > div:first-child .v {
          font-size: min(calc(var(--rh) * 0.95), 200px, calc(34cqi * var(--af-wide, 1)));
        }
        /* Fallblatt und Leitsystem: der Wert steht auf seinem Blatt oder Schild */
        :host(:is([comp="flap"], [comp="sign"])) .v {
          padding: 0.06em 0.18em;
          font-size: min(calc(var(--rh) * 0.52), 130px, calc(26cqi * var(--af-wide, 1)));
        }
        :host([comp="flap"]) .v {
          border-radius: 0.08em;
          color: var(--af-flap-ink);
          background: linear-gradient(transparent calc(50% - 1px), rgba(0, 0, 0, 0.75) 0 calc(50% + 2px), transparent 0), var(--af-flap-bg);
        }
        /* Mittelachse: untereinander wie auf einer Speisekarte */
        :host([comp="axis"]) .grid {
          --rh: calc(100cqh / var(--count, 3));
          grid-template-columns: 1fr !important;
          gap: 0;
        }
        :host([comp="axis"]) .grid.two {
          --rh: calc(200cqh / (var(--count, 3) + 1));
          grid-template-columns: 1fr 1fr !important;
        }
        :host([comp="axis"]) .grid > div {
          padding: 0;
        }
        :host([comp="axis"]) .grid > div + div {
          border-left: 0;
          border-top: 1px solid var(--af-line);
        }
        :host([comp="axis"]) .v {
          margin-top: 10px;
          font-size: min(calc(var(--rh) * 0.42), 120px, calc(26cqi * var(--af-wide, 1)));
        }
        :host([comp="axis"]) .s {
          margin-top: 2px;
        }
        :host([rows]) .grid.two .v {
          font-size: min(calc(var(--rh) * 0.5), 100px, calc(17cqi * var(--af-wide, 1)));
        }
        :host([rows]) .grid.two > div {
          column-gap: 12px;
        }
        :host([rows]) .grid.two .n {
          font-size: calc(clamp(18px, min(var(--rh) * 0.12, 5.4cqi), 26px) * var(--af-fs, 1));
        }
        :host([comp="sign"]) .v {
          border-radius: 10px;
          background: var(--af-f-sign, #ffc400);
          --af-photo-shadow: none;
          color: #141414;
          --af-lead: #141414;
        }
      }
      /* Glas: je Raum eine Scheibe über die ganze Höhe – steht die Kachel schon in einer Karte, ohne eigene Scheiben */
      :host([comp="pane"]) .v {
        font-size: min(clamp(72px, calc(var(--rh) * 0.34), 140px), calc(34cqi * var(--af-wide, 1)));
      }
      :host([comp="pane"]) .grid {
        gap: 20px;
        padding-top: 0;
        align-content: center;
        grid-auto-rows: minmax(min-content, min(calc(100cqh / var(--rows, 1) - 20px), 48cqw));
        text-align: center;
      }
      :host([comp="pane"]) .grid > div {
        display: grid;
        align-content: center;
        padding: 24px 16px;
        border-radius: var(--af-card-radius, 34px);
        background: var(--af-pane, var(--af-card));
        border: var(--af-pane-border, var(--af-card-border, 0));
        box-shadow: var(--af-pane-shadow, var(--af-card-shadow, none));
        backdrop-filter: var(--af-pane-filter, var(--af-card-filter, none));
        -webkit-backdrop-filter: var(--af-pane-filter, var(--af-card-filter, none));
      }
      /* Bauhaus: jeder Raum eine Grundform in Grundfarbe */
      :host([comp="block"]) .grid {
        gap: 0;
        padding: 0;
        align-content: stretch;
      }
      :host([comp="block"]) .grid > div {
        display: grid;
        align-content: center;
        gap: 12px;
        padding: 28px;
      }
      :host([comp="block"]) .grid > div:not(:first-child) {
        border-left: 1px solid var(--af-line);
      }
      :host([comp="block"]) .grid > div::before {
        content: "";
        width: min(62cqi, calc(100cqh / var(--rows, 1) * 0.34));
        aspect-ratio: 1;
        margin-bottom: 28px;
        background: #f2b21b;
        clip-path: polygon(50% 6%, 100% 94%, 0 94%);
      }
      :host([comp="block"]) .n {
        align-self: end;
        color: var(--af-ink);
      }
      :host([comp="block"]) .grid > div:is(:nth-child(6n + 1), :nth-child(6n + 6))::before {
        background: #d8402b;
        clip-path: circle(50%);
      }
      :host([comp="block"]) .grid > div:is(:nth-child(6n + 2), :nth-child(6n + 4))::before {
        background: #2f63b8;
        clip-path: inset(6%);
      }
      :host([comp="block"]) .v {
        --af-photo-shadow: none;
        font-size: min(clamp(64px, calc(var(--rh) * 0.34), 140px), calc(32cqi * var(--af-wide, 1)));
      }
      /* kompakt: eine Zeile je Raum – Name links, Temperatur rechts */
      .clist {
        margin-top: calc(10px * var(--af-dense, 1));
      }
      .cr {
        display: flex;
        align-items: baseline;
        gap: 12px;
        padding: calc(8px * var(--af-dense, 1)) 0;
        border-top: 1px solid var(--af-line);
        font-size: calc(19px * var(--af-fs, 1));
      }
      .cr:first-child {
        border-top: 0;
      }
      .cr .n {
        flex: 1;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .cr .hm {
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .cr .t {
        font-size: calc(24px * var(--af-fs, 1));
      }
      .cold .t {
        color: var(--af-cold);
      }
      .warm .t {
        color: var(--af-alert);
      }
    `,
    roomStyles,
  ];

  private rooms(): RoomConfig[] {
    return (this.options.rooms ?? []) as RoomConfig[];
  }

  /** Eine Zeile oben: alles gut – oder welche Räume gelüftet werden sollten */
  private adviceLine() {
    const by = (tone: string) => this.rooms().filter((r) => humidityAdvice(numberOf(this.hass, r.humidity))?.tone === tone).map((r) => r.name);
    const wet = [...by("bad"), ...by("warn")];
    const dry = by("dry");
    const list = (n: string[]) => (n.length > 1 ? `${n.slice(0, -1).join(", ")} ${t("und")} ${n.at(-1)}` : n[0]);
    const parts = [wet.length ? t("Lüften: {rooms}", { rooms: list(wet) }) : "", dry.length ? t("Zu trocken: {rooms}", { rooms: list(dry) }) : ""].filter(Boolean);
    return html`<div class="advice ${parts.length ? "" : "ok"}">${icon(parts.length ? "window" : "check")}<span>${parts.length ? parts.join(" · ") : t("Überall gutes Raumklima")}</span></div>`;
  }

  /** Angetippt: die Heizung dieses Raums (kennt das Display den Raum, öffnet es ihn ganz) */
  bigView(path: EventTarget[]): BigView | undefined {
    const i = path.map((el) => (el as HTMLElement).dataset?.room).find((x) => x !== undefined);
    const heated = this.rooms().flatMap((r, n) => {
      const id = r.climate ?? (r.temperature?.startsWith("climate.") ? r.temperature : undefined);
      return id ? [{ n, title: r.name, entities: [id] }] : [];
    });
    const tapped = i === undefined ? undefined : heated.filter((r) => r.n === Number(i));
    // daneben getippt: alle Heizungen der Kachel
    const items = tapped ?? [{ title: t("Heizung"), entities: heated.flatMap((r) => r.entities) }];
    return items.length && items[0].entities.length ? { type: "controls", index: 0, items } : undefined;
  }

  protected watched() {
    return this.rooms().flatMap((r) => [r.temperature, r.humidity, r.climate, ...(r.windows ?? [])]);
  }

  render() {
    const cold = Number(this.options.cold ?? 16);
    const warm = Number(this.options.warm ?? 26);
    // ein oder zwei Räume füllen die Kachel, vier stehen zwei und zwei
    const n = this.rooms().length;
    const columns = Number(this.options.columns ?? (n === 4 ? 2 : Math.min(3, n || 1)));
    // eigene Form (forms.ts): nicht bei fester Spaltenzahl und nicht in flachen Kacheln
    const flat = this.clientHeight > 0 && (this.clientHeight < 260 || this.clientWidth / this.clientHeight > 2.6);
    const compact = this.density(DENSITY_LIMITS.rooms) === "compact";
    const form = this.options.columns || flat || compact ? "rows" : roomFormOf(this.ctx, n, this.options.form);
    const own = form !== "rows";
    const comp = (!own && !this.options.columns && !this.ctx?.night && COMPOSITION[this.ctx?.theme ?? ""]) || "";
    if (own) this.setAttribute("form", form);
    else this.removeAttribute("form");
    this.toggleAttribute("up", roomKind(form) === "up");
    this.toggleAttribute("line", roomKind(form) === "line");
    this.setAttribute("comp", comp);
    // passt ein Name nicht in eine Zeile, bekommen alle zwei – sonst stehen Säulen und Regler nicht auf einer Höhe
    const col = this.clientWidth / (this.clientWidth >= 560 ? n || 1 : columns) - 24;
    const size = Math.max(20, Math.min(this.clientHeight * 0.08, col * 0.12, 32));
    const two = own && this.rooms().some((r) => (r.name ?? "").length * size * 0.54 > col);
    this.toggleAttribute("rows", !own && !this.options.columns && !ROOM_COLUMNS.has(comp));
    if (compact)
      return html`<div class="clist">
        ${this.rooms().map((r, i) => {
          const temp = numberOf(this.hass, r.temperature, r.temperature?.startsWith("climate.") ? "current_temperature" : undefined);
          const hum = numberOf(this.hass, r.humidity);
          const cls = temp == null ? "" : temp < cold ? "cold" : temp > warm ? "warm" : "";
          return html`<div class="cr ${cls}" data-room=${i}>
            <span class="n">${r.name}</span>${hum != null ? html`<span class="hm num">${livingIcon("drop", undefined, hum, "%")}${fmt(hum, 0)} %</span>` : nothing}<span class="t display num">${fmtUnit(temp, 1, "°")}</span>
          </div>`;
        })}
      </div>`;
    const tempOf = (r: RoomConfig) => numberOf(this.hass, r.temperature, r.temperature?.startsWith("climate.") ? "current_temperature" : undefined) ?? -Infinity;
    const top = this.rooms().reduce<RoomConfig | undefined>((a, r) => (!a || tempOf(r) > tempOf(a) ? r : a), undefined);
    return html`${this.options.advice ? this.adviceLine() : nothing}<div class="grid ${this.rooms().length > 5 ? "two" : ""}" style="grid-template-columns:repeat(${columns},1fr);--rows:${Math.ceil(this.rooms().length / columns) || 1};--count:${this.rooms().length || 1};${two ? "--nh:2.4em;" : ""}--half:${Math.ceil(this.rooms().length / 2) || 1}">
      ${this.rooms().map((r, i) => {
        const isClimate = r.temperature?.startsWith("climate.");
        const temp = numberOf(this.hass, r.temperature, isClimate ? "current_temperature" : undefined);
        const hum = numberOf(this.hass, r.humidity);
        const open = (r.windows ?? []).some((w) => stateOf(this.hass, w)?.state === "on");
        const climate = stateOf(this.hass, r.climate ?? (isClimate ? r.temperature : undefined));
        let note = open ? t("Fenster offen") : "";
        if (!note && climate?.attributes.hvac_action === "heating" && climate.attributes.temperature != null) note = t("heizt auf {temp}°", { temp: fmt(climate.attributes.temperature, 0) });
        const adv = this.options.advice ? humidityAdvice(hum) : null;
        const damp = !note && hum != null ? html`${livingIcon("drop", undefined, hum, "%")}${fmt(hum, 0)} %` : undefined;
        const cls = temp == null ? "" : temp < cold ? "cold" : temp > warm ? "warm" : "";
        const p = temp == null || warm <= cold ? undefined : Math.max(0, Math.min(100, ((temp - cold) / (warm - cold)) * 100));
        return html`<div class="${cls} ${r === top ? "top" : ""}" data-room=${i} style=${p == null ? "" : `--p:${p.toFixed(0)};--step:${8 + Math.floor(p / 4.35) * 4};--tone:${heat(p / 100)}`}>
          ${p == null ? nothing : html`<span class="scale" style="--af-b:${Math.round(p) % 7}"><i class="beat"></i></span>`}
          <div class="n">${r.name}</div>
          <div class="v display num">${form === "flaps" ? [...fmtUnit(temp, 1, "°")].map((c) => html`<b class=${/\d/.test(c) ? "" : "x"}>${c}</b>`) : fmtUnit(temp, 1, "°")}</div>
          <div class="s num">${damp ?? (note || html`&nbsp;`)}${adv && !open ? html` <b class="adv ${adv.tone}">${t(adv.text)}</b>` : nothing}</div>
        </div>`;
      })}
    </div>`;
  }
}

const OPENING_CLASSES = new Set(["window", "door", "garage_door", "opening"]);
const isGroup = (hass: Hass, id: string) => {
  const a = hass.states[id]?.attributes;
  return Array.isArray(a?.entity_id) || !!a?.is_hue_group;
};

interface StatusItem {
  icon: string;
  title: string;
  sub: string;
  /** Eigenes Bild statt Symbol (z. B. die gezeichnete Mülltonne) */
  pic?: unknown;
}

/**
 * „Gerade“: zeigt nur, was relevant ist.
 * Optionen: windows (auto | [{entity, name, room}]), appliances [{entity, name, icon}], lights (auto | false),
 * waste (Kalender), waste_days, extra [{entity, state, text, icon}], max, label.
 */
class AfStatus extends AfTickingWidget {
  protected grows = true;
  static styles = [
    widgetStyles,
    css`
      :host {
        container-type: inline-size;
      }
      .item {
        display: flex;
        gap: 16px;
        align-items: flex-start;
        padding: calc(18px * var(--af-dense, 1)) 0;
        border-top: 1px solid var(--af-line);
      }
      .item .binic {
        width: calc(30px * var(--af-fs, 1));
        height: calc(30px * var(--af-fs, 1));
        flex: none;
        margin-top: -2px;
      }
      .item .ic {
        font-size: calc(26px * var(--af-fs, 1));
        color: var(--af-accent);
        margin-top: 1px;
      }
      .a {
        font-size: calc(clamp(21px, 8cqi, 28px) * var(--af-fs, 1));
        line-height: 1.25;
      }
      .b {
        font-size: calc(clamp(16px, 6cqi, 20px) * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 5px;
        line-height: 1.4;
      }
      .label {
        margin-bottom: 14px;
        padding-top: 6px;
      }
    `,
  ];

  protected shouldUpdate(): boolean {
    return true;
  }

  private items(): StatusItem[] {
    const hass = this.hass;
    if (!hass) return [];
    const o = this.options;
    const items: StatusItem[] = [];
    const now = this.now.getTime();
    // Steht der offene Raum schon auf derselben Seite (Räume-Kachel), hier nicht noch einmal
    const told = (this.ctx?.told ?? []).filter((id) => stateOf(hass, id)?.state === "on");

    if (o.windows === "auto") {
      for (const s of Object.values(hass.states)) {
        if (s.entity_id.startsWith("binary_sensor.") && s.state === "on" && OPENING_CLASSES.has(s.attributes.device_class) && !told.includes(s.entity_id)) {
          items.push({ icon: s.attributes.device_class === "window" ? "window" : "door", pic: livingIcon(s.attributes.device_class === "window" ? "window" : "door", s), title: t("{name} offen", { name: s.attributes.friendly_name ?? s.entity_id }), sub: areaOf(hass, s.entity_id) ?? "" });
        }
      }
    } else if (Array.isArray(o.windows)) {
      for (const w of o.windows as { entity: string; name?: string; room?: string }[]) {
        if (stateOf(hass, w.entity)?.state === "on") items.push({ icon: "window", pic: livingIcon("window", stateOf(hass, w.entity)), title: t("{name} offen", { name: w.name ?? nameOf(hass, w.entity) }), sub: w.room ?? areaOf(hass, w.entity) ?? "" });
      }
    }

    for (const a of (o.appliances ?? []) as { entity: string; name?: string; icon?: string; on?: string }[]) {
      const s = stateOf(hass, a.entity);
      if (s && s.state === (a.on ?? "on")) {
        items.push({ icon: a.icon ?? "washer", title: t("{name} läuft", { name: a.name ?? nameOf(hass, a.entity) }), sub: t("seit {time}", { time: duration(now - new Date(s.last_changed).getTime()) }) });
      }
    }

    if (o.lights === "auto") {
      const on = Object.values(hass.states).filter((s) => s.entity_id.startsWith("light.") && s.state === "on" && !isGroup(hass, s.entity_id));
      if (on.length) {
        const names = on.map((s) => s.attributes.friendly_name ?? s.entity_id);
        items.push({ icon: "bulb", title: on.length === 1 ? t("1 Licht an") : t("{n} Lichter an", { n: on.length }), sub: names.slice(0, 3).join(", ") + (names.length > 3 ? " …" : "") });
      }
    }

    const due = dueWithin(hass, o.waste, Number(o.waste_days ?? 2));
    if (due && o.waste && this.ctx?.at == null) {
      const title = String(valueOf(hass, o.waste, "message") ?? t("Müll"));
      items.push({ icon: "bin", pic: binIcon(title, undefined, binAct(dayDiff(due))), title, sub: t("Abholung {when}", { when: relDay(due) }) });
    }

    for (const x of (o.extra ?? []) as { entity: string; state?: string; text?: string; icon?: string }[]) {
      if (stateOf(hass, x.entity)?.state === (x.state ?? "on")) items.push({ icon: x.icon ?? "info", title: x.text ?? nameOf(hass, x.entity), sub: "" });
    }

    if (!items.length) items.push({ icon: "check", pic: checkIcon(), title: o.calm_title ?? t("Alles ruhig"), sub: o.calm_text ?? (told.length ? t("Sonst nichts offen") : t("Nichts offen, nichts läuft")) });
    return items.slice(0, Number(o.max ?? 5));
  }

  render() {
    return html`${this.options.label === false ? nothing : html`<div class="label">${this.options.label ?? t("Gerade")}</div>`}
      ${this.items().map((i) => html`<div class="item">${i.pic ?? icon(i.icon)}<div><div class="a">${i.title}</div>${i.sub ? html`<div class="b">${i.sub}</div>` : nothing}</div></div>`)}`;
  }
}

/** Kalender / Müll. Optionen: entity, variant (card | line), label, icon, waste (bool), days (nur zeigen wenn so bald fällig). */
class AfCalendar extends AfTickingWidget {
  static styles = [widgetStyles, alignStyles, cardStyles, css`
    :host { container-type: size; }
    /* breite Karte: das Bild rückt groß nach rechts, statt klein über dem Titel zu stehen und daneben alles leer zu lassen */
    @container (min-width: 760px) and (min-height: 340px) {
      .card { position: relative; }
      .card .bigic { position: absolute; right: 8%; top: 44%; transform: translateY(-50%); font-size: min(44cqh, 24cqw); }
      .card .bigic .binic { width: min(50cqh, calc(38cqw / var(--pics, 1))) !important; height: min(50cqh, calc(38cqw / var(--pics, 1))) !important; }
      .card :is(.title, .cond, .sub, .label) { max-width: 54%; }
      .card .title { font-size: calc(104px * var(--k, 1)) !important; margin-top: auto !important; }
      .card .split { margin-top: auto; }
    }
    /* --k: fitToBox verkleinert Bild, Titel und Abstände zusammen, bis alles in die Karte passt */
    .card .bigic { margin-top: calc(26px * var(--k, 1)); }
    .card .bigic .binic { width: calc(92px * var(--k, 1)); height: calc(92px * var(--k, 1)); }
    .card .title { font-size: calc(72px * var(--k, 1)); margin-top: calc(28px * var(--k, 1)); hyphens: auto; }
    .card .cond { font-size: max(20px, calc(28px * var(--k, 1))); }
    .line { font-size: calc(21px * var(--af-fs, 1)); color: var(--af-ink-2); display:flex; gap:10px; align-items:center } .line .ic { color: var(--af-accent); font-size: 22px }`];

  /** Alle Termine am Tag des nächsten Termins – der Kalenderzustand nennt nur einen (Biotonne und Restmüll am selben Tag) */
  private sameDay?: { key: string; titles: string[] };
  private loadingKey?: string;

  protected watched() {
    return [this.options.entity];
  }

  protected fitToBox(): void {
    super.fitToBox();
    const card = this.renderRoot.querySelector<HTMLElement>(".card");
    if (!card) return;
    for (let k = 1; k > 0.34; k -= 0.06) {
      card.style.setProperty("--k", k.toFixed(2));
      if (card.scrollHeight <= card.clientHeight + 2 && card.scrollWidth <= card.clientWidth + 2) break;
    }
  }

  /** Jede Minute einmal nachsehen (loadEvents merkt sich die Antwort) – so holt die Kachel nach, was beim Start noch fehlte */
  private due(key: string): boolean {
    const now = `${key}|${Math.floor(Date.now() / 60e3)}`;
    if (!this.hass || this.loadingKey === now) return false;
    this.loadingKey = now;
    return true;
  }

  private titlesOn(start: Date, message: string): string[] {
    const o = this.options;
    const key = `${o.entity}|${start.getTime()}`;
    if (this.due(key)) {
      const day = start.toLocaleDateString("sv"); // JJJJ-MM-TT in Ortszeit
      void loadEvents(this.hass!, [o.entity], Math.max(1, dayDiff(start) + 1)).then((events) => {
        const dayOf = (e: CalEvent) => (isAllDay(e) ? e.start.slice(0, 10) : parseDate(e.start)?.toLocaleDateString("sv"));
        this.sameDay = { key, titles: [...new Set(events.filter((e) => dayOf(e) === day).map((e) => e.summary).filter(Boolean))] };
        this.requestUpdate();
      });
    }
    const titles = this.sameDay?.key === key && this.sameDay.titles.length ? this.sameDay.titles : [message];
    return titles.includes(message) || !message ? titles : [message, ...titles];
  }

  /** Am Abholtag ist die Tonne schon weg: nächster Abholtag mit allen Tonnen (Kalenderzustand kennt nur den laufenden Termin) */
  private upcoming?: { key: string; start: Date; titles: string[] } | null;
  private nextPickup(): { start: Date; titles: string[] } | null | undefined {
    const key = `${this.options.entity}|${new Date().toLocaleDateString("sv")}`;
    if (this.due(key)) {
      const today = new Date().toLocaleDateString("sv");
      void loadEvents(this.hass!, [this.options.entity], 31).then((events) => {
        const dayOf = (e: CalEvent) => (isAllDay(e) ? e.start.slice(0, 10) : parseDate(e.start)?.toLocaleDateString("sv"));
        const next = events.find((e) => (dayOf(e) ?? "") > today);
        const day = next && dayOf(next);
        this.upcoming = next && day
          ? { key, start: isAllDay(next) ? new Date(`${day}T00:00:00`) : parseDate(next.start)!, titles: [...new Set(events.filter((e) => dayOf(e) === day).map((e) => e.summary).filter(Boolean))] }
          : { key, start: new Date(NaN), titles: [] };
        this.requestUpdate();
      });
    }
    return this.upcoming?.key === key ? (this.upcoming.titles.length ? this.upcoming : null) : undefined;
  }

  render() {
    const o = this.options;
    const s = stateOf(this.hass, o.entity);
    let start = parseDate(s?.attributes.start_time);
    if (!s || !start) return nothing;
    const waste = o.waste ?? /waste|abfall|muell|müll|trash/i.test(o.entity ?? "");
    let names: string[] | undefined;
    if (waste && dayDiff(start) <= 0) {
      const next = this.nextPickup();
      if (!next) return nothing; // lädt noch oder nichts mehr in Sicht
      start = next.start;
      names = next.titles;
    }
    if (o.days != null && (dayDiff(start) < 0 || dayDiff(start) > Number(o.days))) return nothing;
    names ??= this.titlesOn(start, String(s.attributes.message ?? ""));
    const title = names.length > 1 ? `${names.slice(0, -1).join(", ")} ${t("und")} ${names.at(-1)}` : (names[0] ?? "");
    const when = `${relDay(start)}${s.attributes.all_day ? "" : `, ${t("{time} Uhr", { time: fmtTime(start) })}`}`;
    // Müll ohne eigenes Icon: je fällige Tonne die gezeichnete Tonne in ihrer Farbe
    const pic = waste && !o.icon ? names.map((n) => binIcon(n, undefined, binAct(dayDiff(start!)))) : !o.icon && !waste ? calendarIcon(start, !s.attributes.all_day && start.getTime() > Date.now() && start.getTime() - Date.now() < SOON) : icon(o.icon ?? "bin");
    if (o.variant === "line") return html`<div class="line">${pic}<span>${title} ${when}</span></div>`;
    const evening = dayDiff(start) === 1 ? t("heute Abend") : t("{day} Abend", { day: relDay(addDays(start, -1)) });
    return html`<div class="card" style="width:100%">
      <div class="label">${o.label ?? (waste ? t("Müll") : t("Termin"))}</div>
      <div class="bigic" style="--pics:${waste ? names.length : 1}">${pic}</div>
      <div class="big title display" lang=${lang()}>${title}</div>
      <div class="cond">${waste ? t("Abholung") : ""} ${when}</div>
      <div class="sub">${start.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" })}</div>
      ${waste ? html`<div class="split"><div class="r"><span>${t("Rausstellen")}</span><span>${evening}</span></div></div>` : nothing}
    </div>`;
  }
}

interface LineItem {
  type: "weather" | "calendar" | "entity" | "text" | "waste" | "status" | "device" | "media" | "agenda";
  /** agenda: Termine der nächsten … Stunden (Standard 24) */
  hours?: number;
  entity?: string;
  /** media: mehrere Player – der erste, der spielt */
  entities?: string[];
  /** status: zeigen, wenn die Entität so steht (Standard „on“); device: eigener „läuft“-Zustand */
  state?: string;
  /** device: Restzeit (Minuten-Sensor) oder Endzeit (Zeitstempel) */
  remaining?: string;
  /** device: Fortschritt in % */
  progress?: string;
  /** device: Zusatz hinten dran, z. B. aktueller Raum des Saugers */
  detail?: string;
  /** device: „fertig 18:40“ statt „noch 25 min“ */
  show_end?: boolean;
  /** status: nur wenn mindestens eine davon an ist – die offenen werden genannt („Fenster zu! Es regnet · Schlafzimmer“) */
  list?: { entity: string; name?: string }[];
  /** Nur zeigen, wenn diese Bedingungen erfüllt sind (wie bei Seiten und Widgets) */
  show_if?: Condition[];
  days?: number;
  /** waste: Tonnen mit Tage-Sensor; leer = alle Müll-Sensoren automatisch */
  bins?: { name?: string; entity: string; color?: string }[];
  name?: string;
  text?: string;
  icon?: string;
}

/** Müll-Sensoren automatisch finden (waste_collection_schedule & Co.), Name aus der ID: „graue_tonne“ → „Graue Tonne“ */
export const autoBins = (hass?: Hass): { name: string; entity: string }[] =>
  Object.keys(hass?.states ?? {})
    .filter((id) => id.startsWith("sensor.") && /waste|abfall|muell|müll|tonne/i.test(id) && /_(tage|days)$/.test(id))
    .map((id) => ({
      entity: id,
      name: id
        .replace(/^sensor\.(waste_collection_schedule_)?/, "")
        .replace(/_(tage|days)$/, "")
        .split("_")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" "),
    }));

/** Fällige Tonnen nach Tag gruppiert: [{days, bins}] – „Biotonne und Restmüll morgen“ */
export const wasteGroups = (hass: Hass | undefined, item: { bins?: { name?: string; entity: string; color?: string }[]; days?: number }) => {
  const bins = item.bins?.length ? item.bins : autoBins(hass);
  const groups = new Map<number, { name: string; color?: string }[]>();
  for (const b of bins) {
    const days = binDays(hass, b.entity);
    if (days == null || days < 0 || days > Number(item.days ?? 7)) continue;
    const name = b.name || nameOf(hass, b.entity);
    groups.set(days, [...(groups.get(days) ?? []), { name, color: (b as { color?: string }).color }]);
  }
  return [...groups.entries()].sort((a, b) => a[0] - b[0]).map(([days, list]) => ({ days, bins: list }));
};

export const whenLabel = (days: number): string => {
  if (days <= 2) return [t("heute"), t("morgen"), t("übermorgen")][days];
  if (days >= 7) return t("in {n} Tagen", { n: days }); // „am Dienstag“ wäre am Dienstag missverständlich
  const d = new Date();
  d.setDate(d.getDate() + days);
  return t("am {day}", { day: d.toLocaleDateString(locale(), { weekday: "long" }) });
};

/** Entitäten aus Bedingungen (auch verschachtelt) – damit die Zeile bei deren Änderung neu zeichnet */
const conditionEntities = (conds?: Condition[]): string[] =>
  (conds ?? []).flatMap((c) => [(c as { entity?: string }).entity ?? "", ...conditionEntities((c as { conditions?: Condition[] }).conditions)]).filter(Boolean);

/** So lange blendet ein verschwindendes Teil der Infozeile aus */
const LEAVE_MS = 520;

/** Zustände, in denen ein Gerät als „läuft“ gilt (Schalter, Home Connect, Bambu, Medien …) */
const RUNNING = ["on", "run", "running", "printing", "prepare", "pause", "paused", "delayedstart", "cleaning"];

/** Restzeit in ms – aus einem Endzeit-Zeitstempel oder einer Dauer (min, h, s); null, wenn unbekannt oder vorbei */
const remainingMs = (hass: Hass | undefined, entity?: string): number | null => {
  const s = stateOf(hass, entity);
  if (!s || ["unknown", "unavailable", ""].includes(s.state)) return null;
  if (s.attributes.device_class === "timestamp" || /^\d{4}-\d{2}-\d{2}T/.test(s.state)) {
    const end = parseDate(s.state);
    const left = end ? end.getTime() - Date.now() : 0;
    return left > 0 ? left : null;
  }
  const n = parseFloat(s.state);
  if (!Number.isFinite(n) || n <= 0) return null;
  const unit = String(s.attributes.unit_of_measurement ?? "min");
  return n * (unit === "h" ? 3600e3 : unit === "s" ? 1e3 : 60e3);
};

/**
 * Eine ruhige Zeile mit Punkten dazwischen. Optionen: items [{type, …}]:
 * weather, calendar, entity, text, waste – und nur wenn gerade zutreffend: status (z. B. „Es regnet“),
 * device (Gerät läuft, mit Fortschritt und Restzeit), media (was gerade läuft, z. B. Apple TV).
 */
class AfInfoline extends AfTickingWidget {
  static styles = [
    weatherArtStyles,
    widgetStyles,
    alignStyles,
    css`
      .line {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;
        font-size: calc(21px * var(--af-fs, 1));
        color: var(--af-ink-2);
        text-shadow: var(--af-photo-shadow, none);
      }
      .ic {
        filter: var(--af-photo-filter, none);
        font-size: calc(24px * var(--af-fs, 1));
        color: var(--af-accent);
      }
      .part {
        display: inline-flex;
        align-items: center;
        gap: 12px;
        white-space: nowrap;
      }
      .part .dot {
        margin-right: 0;
      }
      /* Verschwindendes Teil blendet aus, danach rücken die anderen weich nach */
      .part.out {
        animation: part-out 0.5s var(--af-ease) both;
      }
      @keyframes part-out {
        to {
          opacity: 0;
          filter: blur(2px);
        }
      }
      /* Neues oder geändertes Teil weich einblenden (z. B. „noch 2:09 h“ → „noch 2:08 h“) */
      .part.in {
        animation: part-in 0.9s var(--af-ease) both;
      }
      @keyframes part-in {
        from {
          opacity: 0;
          transform: translateY(5px);
          filter: blur(2px);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .part.in {
          animation: none;
        }
      }
      .rot {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        animation: rot-in 0.8s var(--af-ease) backwards;
      }
      @keyframes rot-in {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
      }
      .binic {
        width: 1.35em;
        height: 1.35em;
        flex: none;
      }
    `,
  ];

  /** Mülltonnen wechseln alle paar Sekunden */
  private turn = 0;
  private turnTimer?: number;

  connectedCallback(): void {
    super.connectedCallback();
    this.turnTimer = window.setInterval(() => {
      if (((this.options.items ?? []) as LineItem[]).some((i) => i.type === "waste")) {
        this.turn++;
        this.requestUpdate();
      }
    }, 6000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.turnTimer);
  }

  private shown = false;

  /** Teile, deren Text sich geändert hat oder die neu dazukommen, weich einblenden – beim ersten Zeichnen nicht */
  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    for (const el of this.renderRoot.querySelectorAll<HTMLElement>(".part")) {
      // Verschobene Teile gleiten von ihrer alten Position auf die neue
      const before = el.dataset.key ? this.rects.get(el.dataset.key) : undefined;
      if (before && this.shown && !el.classList.contains("out")) {
        const after = el.getBoundingClientRect();
        const dx = before.left - after.left;
        const dy = before.top - after.top;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: 700, easing: "cubic-bezier(0.22, 0.8, 0.24, 1)" });
        }
      }
      const text = (el.textContent ?? "").replace(/\s+/g, " ").trim();
      // Mülltonnen wechseln mit eigener Einblendung
      if (this.shown && el.dataset.text !== text && !el.querySelector(".rot") && !el.classList.contains("out")) {
        el.classList.remove("in");
        void el.offsetWidth; // Animation neu starten
        el.classList.add("in");
      }
      el.dataset.text = text;
    }
    this.shown = true;
  }

  protected watched() {
    return ((this.options.items ?? []) as LineItem[]).flatMap((i) => [
      i.entity,
      i.remaining,
      i.progress,
      i.detail,
      ...(i.entities ?? []),
      ...(i.list ?? []).map((l) => l.entity),
      ...conditionEntities(i.show_if), ...(i.type === "waste" ? (i.bins?.length ? i.bins : autoBins(this.hass)).map((b) => b.entity) : [])]);
  }

  /** Termine für Teile der Art „agenda“ (gemeinsamer Zwischenspeicher, 10 min) */
  private events: CalEvent[] = [];
  private eventsKey = "";

  private agenda(item: LineItem) {
    const calendars = item.entities?.length
      ? item.entities
      : Object.keys(this.hass?.states ?? {}).filter((id) => id.startsWith("calendar.")).slice(0, 3);
    const key = calendars.join(",");
    if (this.hass && calendars.length) {
      void loadEvents(this.hass, calendars, 2).then((events) => {
        if (events !== this.events || key !== this.eventsKey) {
          this.events = events;
          this.eventsKey = key;
          this.requestUpdate();
        }
      });
    }
    const now = Date.now();
    const within = now + Number(item.hours ?? 24) * 36e5;
    const upcoming = this.events.filter((e) => {
      const start = parseDate(e.start)?.getTime() ?? 0;
      const end = parseDate(e.end)?.getTime() ?? 0;
      return end > now && start < within && !(isAllDay(e) && dayDiff(new Date(start)) < 0);
    });
    // Termine mit Uhrzeit vor ganztägigen – „18:30 Training“ sagt mehr als „Kita geschlossen“
    const next = upcoming.find((e) => !isAllDay(e)) ?? upcoming[0];
    if (!next) return null;
    const start = parseDate(next.start)!;
    const end = parseDate(next.end)!;
    const day = relDay(start).replace(/^./, (c) => c.toUpperCase());
    const label = isAllDay(next)
      ? `${day}: ${next.summary}`
      : start.getTime() <= now
        ? t("Jetzt: {what} bis {time}", { what: next.summary, time: fmtTime(end) })
        : `${day} ${fmtTime(start)} ${next.summary}`;
    return html`${item.icon ? icon(item.icon) : calendarIcon(start, start.getTime() > now && start.getTime() - now < SOON && !isAllDay(next))}<span>${label}</span>`;
  }

  /* ───────── Weiche Übergänge: Teile gleiten auf ihren Platz, verschwindende blenden aus ───────── */

  private lastParts = new Map<string, unknown>();
  private leaving = new Map<string, { tpl: unknown; until: number }>();
  private rects = new Map<string, DOMRect>();

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate?.(changed);
    // Positionen vor dem Neuzeichnen merken (FLIP)
    this.rects.clear();
    for (const el of this.renderRoot?.querySelectorAll?.<HTMLElement>(".part") ?? []) {
      if (el.dataset.key) this.rects.set(el.dataset.key, el.getBoundingClientRect());
    }
  }

  render() {
    const items = (this.options.items ?? []) as LineItem[];
    const rendered = items
      .map((item) => (item.show_if?.length && !item.show_if.every((c) => checkCondition(this.hass, c)) ? null : item))
      .map((item) => {
        if (!item) return null;
        const s = stateOf(this.hass, item.entity);
        switch (item.type) {
          case "weather":
            return s ? html`${this.ctx?.still ? iconSvg(weatherIcon(s.state)) : weatherArt(s.state, windKmh(s.attributes))}<span class="num">${fmtUnit(s.attributes.temperature, 0, "°")}</span><span>${weatherLabel(s.state)}</span>` : null;
          case "calendar": {
            const due = dueWithin(this.hass, item.entity, Number(item.days ?? 2));
            return due ? html`<span>${s?.attributes.message ?? ""} ${relDay(due)}</span>` : null;
          }
          case "entity": {
            if (!s) return null;
            const n = parseFloat(s.state);
            const v = Number.isFinite(n) ? `${fmt(n, 1)}${unitSuffix(s.attributes.unit_of_measurement)}` : s.state;
            return html`${item.icon ? livingIcon(item.icon, s) : nothing}<span>${item.name ? `${item.name} ` : ""}${v}</span>`;
          }
          case "text":
            return item.text ? html`<span>${item.text}</span>` : null;
          case "agenda":
            return this.agenda(item);
          case "status": {
            if (!s || s.state !== String(item.state ?? "on")) return null;
            const open = (item.list ?? []).filter((l) => stateOf(this.hass, l.entity)?.state === "on");
            if (item.list?.length && !open.length) return null;
            const names = open.map((l) => l.name ?? nameOf(this.hass, l.entity)).join(", ");
            return html`${livingIcon(item.icon ?? "info", open.length ? stateOf(this.hass, open[0].entity) : s)}<span>${item.text ?? item.name ?? nameOf(this.hass, item.entity)}${names ? ` · ${names}` : ""}</span>`;
          }
          case "device": {
            const running = item.state ? item.state.split(",").map((x) => x.trim()) : RUNNING;
            if (!s || !running.includes(s.state)) return null;
            const pct = numberOf(this.hass, item.progress);
            const left = remainingMs(this.hass, item.remaining);
            const detail = valueOf(this.hass, item.detail);
            const bits = [
              item.name ?? nameOf(this.hass, item.entity),
              detail && !["unknown", "unavailable"].includes(String(detail)) ? String(detail) : "",
              pct != null ? `${fmt(pct, 0)} %` : "",
              left != null
                ? item.show_end
                  ? t("fertig {time}", { time: fmtTime(new Date(Date.now() + left)) })
                  : t("noch {time}", { time: duration(left) })
                : "",
              s.state.startsWith("pause") ? t("pausiert") : "",
            ].filter(Boolean);
            return html`${icon(item.icon ?? "washer")}<span>${bits.join(" · ")}</span>`;
          }
          case "media": {
            const ids = item.entities?.length ? item.entities : item.entity ? [item.entity] : [];
            const p = ids.map((id) => stateOf(this.hass, id)).find((x) => x?.state === "playing");
            if (!p) return null;
            const a = p.attributes;
            const title = [a.media_title, a.media_series_title ?? a.media_artist].filter(Boolean).join(" – ");
            // Ohne Titel nichts zeigen – z. B. wenn das Apple TV gerade Ambiframe selbst per AirPlay zeigt
            if (!title) return null;
            const what = `${title}${a.app_name ? ` (${a.app_name})` : ""}`;
            return html`${item.icon ? icon(item.icon) : musicBars(true)}<span>${item.name ?? String(a.friendly_name ?? "").replace(/\s+/g, " ")}: ${what}</span>`;
          }
          case "waste": {
            const groups = wasteGroups(this.hass, item);
            if (!groups.length) return null;
            const g = groups[this.turn % groups.length];
            const names = g.bins.map((b) => b.name);
            const label = names.length > 1 ? `${names.slice(0, -1).join(", ")} ${t("und")} ${names.at(-1)}` : names[0];
            return keyed(
              `${g.days}|${label}`,
              html`<span class="rot">${item.icon ? icon(item.icon) : nothing}${g.bins.map((b) => binIcon(b.name, b.color, binAct(g.days)))}<span>${label} ${whenLabel(g.days)}</span></span>`,
            );
          }
          default:
            return null;
        }
      });
    // Verschwundene Teile noch kurz ausblenden lassen, statt sie hart zu entfernen
    const now = Date.now();
    rendered.forEach((tpl, i) => {
      const key = String(i);
      if (tpl) {
        this.lastParts.set(key, tpl);
        this.leaving.delete(key);
      } else if (this.lastParts.has(key) && this.shown && !this.leaving.has(key)) {
        this.leaving.set(key, { tpl: this.lastParts.get(key), until: now + LEAVE_MS });
        this.lastParts.delete(key);
        window.setTimeout(() => this.requestUpdate(), LEAVE_MS + 20);
      }
    });
    for (const [key, l] of this.leaving) if (l.until <= now) this.leaving.delete(key);
    const parts = rendered
      .map((tpl, i) => {
        const key = String(i);
        const gone = this.leaving.get(key);
        return tpl ? { key, tpl, out: false } : gone ? { key, tpl: gone.tpl, out: true } : null;
      })
      .filter((p): p is { key: string; tpl: unknown; out: boolean } => !!p);
    // Jedes Teil zusammenhalten (Punkt davor gehört dazu) – bricht die Zeile um, bleibt das Symbol bei seinem Text
    return html`<div class="line">
      ${repeat(
        parts,
        (p) => p.key,
        (p, i) => html`<span class="part ${p.out ? "out" : ""}" data-key=${p.key}>${i ? html`<span class="dot"></span>` : nothing}${p.tpl}</span>`,
      )}
    </div>`;
  }
}

define("af-value", AfValue);
define("af-rooms", AfRooms);
define("af-status", AfStatus);
define("af-calendar", AfCalendar);
define("af-infoline", AfInfoline);
