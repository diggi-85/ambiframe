// „Das Wichtigste“: Kachel mit dem, was gerade zählt, und die Fernansicht einer Seite (eine Hauptaussage, riesig).
// Beide holen nur Daten (Vorhersage, Termine) – was gesagt wird, entscheidet statement.ts nach festen Regeln.
import { css, html, nothing, unsafeCSS, type PropertyValues } from "lit";
import { loadEvents, type CalEvent } from "../data";
import { lang, t } from "../i18n";
import { anyIcon, binIcon } from "../icons";
import { calendarIcon, checkIcon, livingIcon } from "./scenes";
import { URGENT, calendarsOf, farOf, firstWeather, importantOf, type Important, type Run, type StatementData, type Topic } from "../statement";
import { COMPOSITION, ENSO, alignStyles, widgetStyles } from "../styles";
import type { WidgetConfig } from "../types";
import { fmt, fmtTime, stateOf } from "../util";
import { AfTickingWidget, define } from "./base";
import { deviceIcon, hasDevice } from "./devices";
import { porthole, portholeStyles } from "./machine";
import { seasonArt } from "./season-art";
import { weatherArt, weatherArtStyles, windKmh } from "./weather-art";

/** Themen der Kachel – je Thema ein Schalter (options[id] === false schaltet es ab) */
export const TOPICS: Topic[] = ["danger", "warning", "window", "lock", "waste", "event", "done", "rain", "running"];

abstract class SayWidget extends AfTickingWidget {
  static properties = { ...AfTickingWidget.properties, events: { state: true } };
  events: CalEvent[] = [];
  private listening?: EventTarget;
  private onForecast = (): void => this.requestUpdate();

  protected abstract get source(): { weather?: string; calendars?: string[] };

  /** Rauch, Fenster, Schloss, Tonne … kann überall im Haus sein: jede Änderung zählt, gerechnet wird wenig */
  protected shouldUpdate(): boolean {
    return true;
  }

  protected willUpdate(_changed: PropertyValues): void {
    const forecasts = this.ctx?.forecasts;
    if (forecasts && this.listening !== forecasts) {
      this.listening?.removeEventListener("change", this.onForecast);
      forecasts.addEventListener("change", this.onForecast);
      this.listening = forecasts;
    }
    const calendars = calendarsOf(this.hass, this.source.calendars);
    if (this.hass && calendars.length && !this.ctx?.discreet)
      void loadEvents(this.hass, calendars, 2).then((events) => {
        if (events !== this.events) this.events = events;
      });
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.listening?.removeEventListener("change", this.onForecast);
    this.listening = undefined;
  }

  protected data(weather = this.source.weather ?? firstWeather(this.hass)): StatementData {
    return {
      hourly: this.ctx?.forecasts?.get(weather, "hourly"),
      daily: this.ctx?.forecasts?.get(weather, "daily"),
      events: this.ctx?.discreet ? [] : this.events,
    };
  }
}

/**
 * Das Wichtigste zuerst. Optionen: max (Zeilen, Standard 1), calm (Text, wenn nichts ansteht – leer = Kachel bleibt leer),
 * weather, calendars, bins, exclude [ids] und je Thema ein Schalter (warning, window, …: false).
 */
class AfImportant extends SayWidget {
  static styles = [
    widgetStyles,
    alignStyles,
    css`
      .say {
        display: flex;
        align-items: center;
        gap: 18px;
        max-width: 100%;
        padding: calc(6px * var(--af-dense, 1)) 0;
        text-align: left;
        text-shadow: var(--af-photo-shadow, none);
      }
      .ic {
        font-size: calc(38px * var(--af-fs, 1));
        color: var(--af-accent-text);
      }
      .ic .binic {
        display: block;
        width: 1em;
        height: 1em;
      }
      .bad .ic {
        color: var(--af-alert);
      }
      .warn .ic {
        color: var(--af-warn, var(--af-alert));
      }
      .a {
        font-size: calc(34px * var(--af-fs, 1));
        line-height: 1.15;
        font-weight: 500;
        overflow-wrap: anywhere;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .s {
        font-size: calc(22px * var(--af-fs, 1));
        color: inherit;
        opacity: 0.85;
        white-space: nowrap;
      }
      .rest .a {
        font-size: calc(24px * var(--af-fs, 1));
        font-weight: 400;
      }
      .rest .ic {
        font-size: calc(26px * var(--af-fs, 1));
      }
    `,
  ];

  protected get source() {
    return this.options as { weather?: string; calendars?: string[] };
  }

  render() {
    const o = this.options;
    const all: Important[] = importantOf(this.hass, {
      ...this.data(),
      config: this.ctx?.config,
      weather: o.weather,
      bins: o.bins,
      exclude: o.exclude,
      discreet: this.ctx?.discreet,
      off: TOPICS.filter((id) => o[id] === false),
    }).slice(0, Math.max(1, Number(o.max) || 1));
    if (!all.length) return o.calm ? html`<div class="say">${anyIcon("check")}<div class="a">${o.calm}</div></div>` : nothing;
    return all.map(
      (x, i) => html`<div class="say ${x.tone ?? ""} ${i ? "rest" : ""}">${x.topic === "done" ? checkIcon() : x.icon === "calendar" ? calendarIcon(new Date(), x.soon) : x.topic === "waste" ? html`<span class="ic">${binIcon(x.text, undefined, "sc-open-lid")}</span>` : anyIcon(x.icon)}<div class="a">${x.text}</div>${x.sub ? html`<div class="s num">${x.sub}</div>` : nothing}</div>`,
    );
  }
}

/** Fernansicht: options = die Hauptkachel der Seite. Größe passt sich an: erst schrumpft die Zahl, nie unter 32 px */
class AfFar extends SayWidget {
  static styles = [
    weatherArtStyles,
    portholeStyles,
    widgetStyles,
    css`
      :host {
        container-type: size;
        display: flex;
        flex-direction: column;
        justify-content: center;
        position: relative;
        overflow: hidden;
      }
      .now {
        position: absolute;
        top: 0;
        right: 0;
        font-size: 44px;
        line-height: 1;
      }
      .main {
        display: flex;
        align-items: center;
        gap: 0.22em;
        font-size: calc(var(--k, 1) * min(48cqh, 112cqw / var(--n, 3)));
      }
      .big {
        line-height: 0.95;
        white-space: nowrap;
      }
      /* Eine 1 hat links viel Luft: große Zahlen stünden sonst eingerückt über ihrem Satz */
      :host(:is([comp=""], [comp="band"], [comp="mark"], [comp="dock"], [comp="bento"], [comp="season"], [comp="tile"], [comp="term"], [comp="device"], [comp="split"], [comp="mast"], [comp="print"], [comp="slab"])) .big.one {
        margin-left: -0.035em;
      }
      .pic {
        display: grid;
        color: var(--af-accent);
        font-size: 0.62em;
      }
      /* Strichstärke wie die Schrift: feine Ziffern bekommen ein feines Zeichen, kräftige ein kräftiges */
      .pic svg.ic {
        stroke-width: calc(0.3px + var(--af-clock-weight, 300) * 0.0019px);
      }
      .solo {
        font-size: calc(var(--k, 1) * 190px);
      }
      h2 {
        margin: 0.35em 0 0;
        font-size: max(48px, calc(var(--k, 1) * min(96px, 11cqw)));
        line-height: 1.08;
        text-wrap: balance;
        overflow-wrap: break-word;
        hyphens: auto;
      }
      .sub {
        margin-top: 18px;
        font-size: 34px;
        line-height: 1.3;
        color: var(--af-ink-2);
      }
      .also {
        position: absolute;
        left: 0;
        right: 0;
        /* bündig ragte die Unterlänge vergrößerter Schriften (font-size-adjust) hinaus und fit() schrumpfte die ganze Seite */
        bottom: 0.3em;
        display: flex;
        align-items: center;
        gap: 16px;
        font-size: 34px;
        line-height: 1.2;
      }
      .also .ic {
        color: var(--af-accent-text);
      }
      .also.bad .ic {
        color: var(--af-alert);
      }
      .also.warn .ic {
        color: var(--af-warn, var(--af-alert));
      }
      /* die Zeile unten braucht Platz, damit der Satz nicht hineinläuft */
      :host([also]) {
        padding-bottom: 72px;
      }

      /* Wäsche: ein Bullauge je laufendem Gerät, daneben (bei mehreren darunter) der Name in einer Zeile. Ein Aufbau für alle
         Stile – die eigenen Aufbauten sind um eine große Zahl gebaut, hier führt das Bild. Der Rahmen kommt vom Stil. */
      .wash {
        --gap: 56px;
        position: relative; /* vor der Zeichnung der Jahreszeit */
        z-index: 1;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(0, 1fr);
        gap: var(--gap);
        --d: calc(var(--k, 1) * min(56cqh, (100cqw - var(--gap) * (var(--n) - 1)) / var(--n) * 0.86));
      }
      /* Farbfeld reicht bis an den Rand des Displays */
      :host([comp="field"]) .wash {
        padding: 0 56px;
        --d: calc(var(--k, 1) * min(56cqh, (100cqw - 112px - var(--gap) * (var(--n) - 1)) / var(--n) * 0.86));
      }
      :host([comp="field"][also]) .wash {
        padding-bottom: 72px;
      }
      .run {
        min-width: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 34px;
        text-align: center;
      }
      .tell {
        min-width: 0;
        max-width: 100%;
      }
      /* so genau benannt, damit die Titelgrößen der Aufbauten hier nicht gelten */
      .wash .run .tell h2 {
        margin: 0;
        font-size: calc(var(--nk, 1) * 64px);
        line-height: 1.15;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        hyphens: none;
      }
      .when {
        margin-top: 10px;
        /* kleiner als der Name darüber, aber von weitem lesbar */
        font-size: max(32px, calc(var(--k, 1) * min(38px, var(--nk, 1) * 54px)));
        line-height: 1.2;
        color: var(--af-ink-2);
      }
      .when b {
        font-weight: inherit;
        color: var(--af-ink);
      }
      .facts {
        margin-top: 12px;
        font-size: max(20px, min(26px, var(--nk, 1) * 42px));
        line-height: 1.3;
        color: var(--af-ink-2);
      }
      .wash.one {
        --d: calc(var(--k, 1) * min(82cqh, 46cqw));
      }
      .one .run {
        flex-direction: row;
        gap: clamp(48px, 7cqw, 104px);
        text-align: left;
      }
      .one .tell {
        flex: 1;
      }
      .wash.one .run .tell h2 {
        font-size: calc(var(--nk, 1) * 112px);
      }
      .one .when {
        margin-top: 14px;
        font-size: calc(var(--k, 1) * min(56px, var(--nk, 1) * 92px));
      }
      .one .facts {
        margin-top: 26px;
        font-size: 30px;
      }

      /* Klartext: Zahl so groß wie möglich, der Satz auf einem Balken über die ganze Breite */
      :host([comp="band"]) .main {
        font-size: calc(var(--k, 1) * min(56cqh, 100cqw / var(--n, 3)));
      }
      :host([comp="band"]) .solo {
        font-size: calc(var(--k, 1) * 220px);
      }
      :host([comp="band"]) .say {
        margin-top: 28px;
        padding: 26px 36px 30px;
        background: var(--af-ink);
        color: var(--af-bg);
        --af-photo-shadow: none;
      }
      :host([comp="band"]) h2 {
        margin: 0;
      }
      :host([comp="band"]) .sub {
        color: inherit;
        margin-top: 10px;
      }

      /* Glas: eine Scheibe in der Mitte */
      :host([comp="pane"]) .body {
        align-self: center;
        box-sizing: border-box;
        max-width: 100%;
        padding: 44px 72px 50px;
        text-align: center;
        border-radius: 48px;
        background: var(--af-card);
        border: var(--af-card-border, 1px solid var(--af-line));
        box-shadow: var(--af-card-shadow, none);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
      }
      :host([comp="pane"]) .main {
        justify-content: center;
        font-size: calc(var(--k, 1) * min(38cqh, 70cqw / var(--n, 3)));
      }

      /* Editorial: die Schlagzeile führt, die Zahl steht in der Randspalte */
      :host([comp="print"]) .body {
        display: grid;
        grid-template-columns: 1.7fr 1fr;
        align-items: center;
        gap: 56px;
      }
      :host([comp="print"]) .say {
        order: -1;
      }
      :host([comp="print"]) h2 {
        margin: 0;
        font-size: max(48px, calc(var(--k, 1) * min(132px, 12cqw)));
        line-height: 1;
      }
      :host([comp="print"]) .main {
        flex-direction: column-reverse;
        align-items: flex-start;
        gap: 0.1em;
        padding-left: 48px;
        border-left: 1px solid var(--af-ink);
        font-size: calc(var(--k, 1) * min(34cqh, 54cqw / var(--n, 3)));
      }

      /* Daheim: zwei große Kacheln nebeneinander, Zeichen oben, Aussage unten */
      :host([comp="tile"]) .body {
        display: grid;
        grid-template-columns: 1fr 1.25fr;
        gap: 24px;
        height: 66cqh;
        margin-top: 64px;
      }
      :host([comp="tile"]) :is(.main, .say) {
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        min-width: 0;
        box-sizing: border-box;
        padding: 36px 40px;
        border-radius: var(--af-card-radius, 36px);
        background: var(--af-card);
        border: var(--af-card-border, 0);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
      }
      :host([comp="tile"]) .main {
        flex-direction: column-reverse;
        justify-content: space-between;
        align-items: flex-start;
        font-size: calc(var(--k, 1) * min(34cqh, 66cqw / var(--n, 3)));
      }

      /* schmale Kachel: lange Wörter („Waschmaschine“) passen ohne Trennung */
      :host([comp="tile"]) h2 {
        font-size: max(48px, calc(var(--k, 1) * min(104px, 8cqw)));
      }

      /* gemeinsame Fläche der App-Stile */
      :host([comp="bento"]) :is(.main, .say),
      :host([comp="dock"]) .body,
      :host([comp="app"]) .body {
        box-sizing: border-box;
        border-radius: var(--af-card-radius, 36px);
        background: var(--af-card, var(--af-surface));
        border: var(--af-card-border, 0);
        box-shadow: var(--af-card-shadow, none);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
      }
      :host(:is([comp="bento"], [comp="dock"], [comp="half"], [comp="app"])) h2 {
        margin: 0;
        font-size: max(48px, calc(var(--k, 1) * min(88px, 8cqw)));
      }
      /* Wohn-App: eine große Kachel in Akzentfarbe mit Zahl und Zeichen, darunter der Satz */
      :host([comp="bento"]) .body {
        display: grid;
        grid-template-rows: 1fr auto;
        gap: 20px;
        height: 78cqh;
        margin-top: 60px;
      }
      :host([comp="bento"]) .main {
        justify-content: space-between;
        padding: 0 56px;
        background: var(--af-tile-hero, var(--af-accent));
        color: var(--af-on-accent, #fff);
        --af-lead: var(--af-on-accent, #fff);
        font-size: calc(var(--k, 1) * min(44cqh, 84cqw / var(--n, 3)));
      }
      :host([comp="bento"]) .solo {
        justify-content: center;
      }
      :host([comp="bento"]) .pic {
        color: inherit;
      }
      :host([comp="bento"]) .say {
        padding: 30px 56px 34px;
      }
      /* Hemma Glas: eine Karte mit einer linken Kante, das Zeichen steht im Lichtkegel wie unter einer Lampe */
      :host([comp="dock"]) .body {
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        height: 80cqh;
        margin-top: 60px;
        padding: 44px 56px 50px;
        overflow: hidden;
      }
      :host([comp="dock"]) .body::before {
        content: "";
        position: absolute;
        right: calc(56px + 11cqh - 60cqh);
        top: calc(44px + 11cqh - 60cqh);
        width: 120cqh;
        height: 120cqh;
        background: radial-gradient(closest-side, color-mix(in srgb, var(--af-accent) 34%, transparent), color-mix(in srgb, var(--af-accent) 12%, transparent) 45%, transparent);
        animation: far-ember 9s ease-in-out infinite;
        animation-play-state: var(--af-live, paused);
        --ember: 0.7;
      }
      :host([comp="dock"]) .main {
        font-size: calc(var(--k, 1) * min(44cqh, 92cqw / var(--n, 3)));
      }
      :host([comp="dock"]) :is(.big, .say) {
        position: relative;
      }
      :host([comp="dock"]) .main:not(.solo) .pic {
        position: absolute;
        right: 56px;
        top: 44px;
        font-size: 22cqh;
      }
      :host([comp="dock"]) .say {
        margin-top: 20px;
      }
      /* Hemma Schlicht: eine getönte Fläche mit der Zahl, der Satz ohne Rahmen daneben */
      :host([comp="half"]) .body {
        display: grid;
        grid-template-columns: 1.1fr 1fr;
        align-items: center;
        gap: 64px;
        height: 100%;
      }
      :host([comp="half"]) .main {
        flex-direction: column;
        justify-content: center;
        gap: 0.12em;
        box-sizing: border-box;
        height: 100%;
        min-width: 0;
        border-radius: var(--af-card-radius, 36px);
        background: color-mix(in srgb, var(--af-accent) 16%, var(--af-card, var(--af-surface)));
        font-size: calc(var(--k, 1) * min(48cqh, 84cqw / var(--n, 3)));
      }
      :host([comp="half"]) .main:not(.solo) .pic {
        font-size: 0.4em;
      }
      /* Wie mein HA-Theme: die Kachel-Karte von Home Assistant, ganz groß */
      :host([comp="app"]) .body {
        margin-top: 64px;
        padding: 48px 56px 54px;
      }
      :host([comp="app"]) .main {
        flex-direction: row-reverse;
        justify-content: flex-end;
        gap: 0.24em;
        margin-bottom: 30px;
        font-size: calc(var(--k, 1) * min(40cqh, 78cqw / var(--n, 3)));
      }
      :host([comp="app"]) .pic {
        padding: 0.42em;
        border-radius: 50%;
        background: color-mix(in srgb, var(--af-accent) 20%, transparent);
        font-size: 0.46em;
      }

      /* Bauhaus: die Zahl im Kreis, der Satz auf der Fläche daneben */
      :host([comp="block"]) .body {
        display: grid;
        grid-template-columns: auto 1fr;
        align-items: center;
        gap: 48px;
      }
      :host([comp="block"]) .main {
        --d: calc(var(--k, 1) * min(64cqh, 44cqw));
        flex-direction: column;
        justify-content: center;
        gap: 0;
        width: var(--d);
        height: var(--d);
        border-radius: 50%;
        background: var(--af-accent);
        color: var(--af-on-accent, #fff);
        font-size: min(var(--d) * 0.46, var(--d) * 1.4 / (var(--n, 3) - 1.95));
      }
      :host([comp="block"]) .pic {
        color: inherit;
        font-size: 0.42em;
      }
      :host([comp="block"]) .solo .pic {
        font-size: 1em;
      }
      :host([comp="block"]) h2 {
        margin: 0;
      }
      /* deckend, damit die Formen des Hintergrunds nicht durch die Schrift laufen */
      :host([comp="block"]) .say {
        padding: 32px 36px 36px;
        margin-right: 10px;
        background: var(--af-card);
        border: var(--af-card-border, 0);
        box-shadow: var(--af-card-shadow, none);
      }

      /* ── Eigene Aufbauten je Stil (COMPOSITION in styles.ts). Schmuck bleibt im Kasten: Überstand würde die Zahl schrumpfen ── */
      /* Ambiframe: feiner runder Rahmen wie das Zeichen, der Lichtpunkt oben rechts */
      :host([comp="mark"]) .body {
        position: relative;
        margin-top: 64px;
        padding: 44px 56px 50px;
        border: var(--af-card-border, 1px solid var(--af-line));
        border-radius: 56px;
        background: var(--af-card);
      }
      :host([comp="mark"]) .body::after {
        content: "";
        position: absolute;
        top: 36px;
        right: 36px;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--af-accent);
        box-shadow: 0 0 0 8px color-mix(in srgb, var(--af-accent) 14%, transparent);
      }
      :host([comp="mark"]) .main {
        font-size: calc(var(--k, 1) * min(46cqh, 104cqw / var(--n, 3)));
      }
      :host([comp="mark"]) .pic {
        color: var(--af-ink-2);
      }

      /* Flächen, die mit einem langen Satz bis unter die Uhr wachsen, beginnen darunter */
      :host(:is([comp="cut"], [comp="block"])) .body {
        margin-top: 60px;
      }

      /* Zahl in einer Form, Satz daneben */
      :host(:is([comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"], [comp="paper"], [comp="chart"])) .body {
        display: grid;
        grid-template-columns: auto 1fr;
        align-items: center;
        gap: 64px;
      }
      :host(:is([comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"], [comp="paper"], [comp="chart"])) .main {
        --d: calc(var(--k, 1) * min(70cqh, 44cqw));
        position: relative;
        box-sizing: border-box;
        flex-direction: column-reverse;
        justify-content: center;
        gap: 0.04em;
        width: var(--d);
        height: var(--d);
        font-size: min(var(--d) * 0.46, var(--d) * 1.4 / (var(--n, 3) - 1.95));
      }
      :host(:is([comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"], [comp="paper"], [comp="chart"])) .pic {
        font-size: 0.34em;
      }
      :host(:is([comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"], [comp="paper"], [comp="chart"])) .solo .pic {
        font-size: 1em;
      }
      :host(:is([comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"], [comp="paper"], [comp="chart"])) h2 {
        margin: 0;
      }
      /* Japandi: Tuschekreis, mit einem Zug gemalt */
      :host([comp="enso"]) .main {
        font-size: min(var(--d) * 0.4, var(--d) * 1.2 / (var(--n, 3) - 1.95));
      }
      :host([comp="enso"]) .main::before {
        content: "";
        position: absolute;
        inset: 0;
        background: var(--af-ink);
        opacity: 0.82;
        -webkit-mask: var(--enso) center / contain no-repeat;
        mask: var(--enso) center / contain no-repeat;
        --enso: ${unsafeCSS(ENSO)};
      }
      /* Boho: Bogenfenster */
      :host([comp="arch"]) .main {
        height: calc(var(--d) * 1.16);
        width: calc(var(--d) * 0.9);
        padding-top: calc(var(--d) * 0.1);
        border-radius: 999px 999px 14px 14px;
        background: linear-gradient(170deg, var(--af-accent) 30%, color-mix(in srgb, var(--af-accent) 86%, #3a1c10));
        color: var(--af-bg);
        --af-lead: var(--af-bg);
        font-size: min(var(--d) * 0.42, var(--d) * 1.26 / (var(--n, 3) - 1.95));
        position: relative;
      }
      :host([comp="arch"]) .main::before {
        content: "";
        position: absolute;
        inset: 14px;
        border: 1px solid color-mix(in srgb, var(--af-bg) 55%, transparent);
        border-radius: 999px 999px 6px 6px;
      }
      :host(:is([comp="arch"], [comp="cut"])) .pic {
        color: inherit;
      }
      /* Soft-UI: Mulde aus einem Guss */
      :host([comp="well"]) .main {
        border-radius: 25%;
        background: var(--af-bg);
        box-shadow: inset 14px 14px 32px var(--af-well-dark, rgba(0, 0, 0, 0.4)), inset -14px -14px 32px var(--af-well-light, rgba(255, 255, 255, 0.07));
      }
      /* Bilderbuch: mit der Schere ausgeschnitten, der Satz als Sprechblase */
      :host([comp="cut"]) .main {
        border-radius: 56% 44% 48% 52% / 50% 56% 44% 50%;
        background: var(--af-accent);
        color: var(--af-card);
        --af-lead: var(--af-card);
        border: var(--af-card-border, 0);
        box-shadow: var(--af-card-shadow, none);
      }
      :host([comp="cut"]) .say {
        position: relative;
        margin-right: 10px;
        padding: 34px 40px 38px;
        background: var(--af-card);
        border: var(--af-card-border, 0);
        border-radius: 34px;
        box-shadow: var(--af-card-shadow, none);
      }
      :host([comp="cut"]) .say::before {
        content: "";
        position: absolute;
        left: -19px;
        top: calc(50% - 16px);
        width: 32px;
        height: 32px;
        box-sizing: border-box;
        transform: rotate(45deg);
        background: var(--af-card);
        border: var(--af-card-border, 0);
        border-top-color: transparent;
        border-right-color: transparent;
        clip-path: polygon(0 0, 100% 100%, 0 100%);
      }
      /* Papierschnitt: die Zahl liegt im ausgeschnittenen Rund, darunter zwei weitere Bögen */
      :host([comp="paper"]) .main {
        border-radius: 50%;
        background: var(--af-paper-3);
        box-shadow: inset 0 16px 26px rgba(0, 0, 0, calc(var(--af-paper-depth, 0.3) * 1.3)), inset 0 0 0 calc(var(--d) * 0.05) var(--af-paper-2), inset 0 20px 34px calc(var(--d) * 0.045) rgba(0, 0, 0, var(--af-paper-depth, 0.3)), 0 0 0 calc(var(--d) * 0.06) var(--af-paper-1), 0 calc(var(--d) * 0.05) calc(var(--d) * 0.09) calc(var(--d) * 0.05) rgba(0, 0, 0, var(--af-paper-depth, 0.3));
      }
      :host([comp="paper"]) .body {
        gap: 96px;
        padding-left: 28px;
      }
      /* Sternkarte: geteilter Kreis, haarfein, mit einem Stern auf dem Ring */
      :host([comp="chart"]) .main::before {
        content: "";
        position: absolute;
        inset: 0;
        background: repeating-conic-gradient(from -0.3deg, var(--af-accent) 0 0.6deg, transparent 0.6deg 30deg), repeating-conic-gradient(from -0.2deg, var(--af-ink-3) 0 0.4deg, transparent 0.4deg 2.5deg);
        -webkit-mask: radial-gradient(closest-side, transparent 93%, #000 93.4% 99.4%, transparent);
        mask: radial-gradient(closest-side, transparent 93%, #000 93.4% 99.4%, transparent);
      }
      :host([comp="chart"]) .main::after {
        content: "";
        position: absolute;
        inset: 4%;
        border-radius: 50%;
        border: 1px solid var(--af-ink-3);
        box-shadow: inset 0 0 0 calc(var(--d) * 0.045) transparent;
        background: radial-gradient(circle, var(--af-accent) 0 3.4px, color-mix(in srgb, var(--af-accent) 34%, transparent) 4px 9px, transparent 10px) calc(85.4% + 1px) 14.6% / 24px 24px no-repeat;
      }
      /* Galerie: Bild im Passepartout, daneben das Schildchen */
      :host([comp="frame"]) .body {
        align-items: end;
        gap: 48px;
      }
      :host([comp="frame"]) .main {
        width: calc(var(--d) * 1.12);
        background: color-mix(in srgb, var(--af-ink) 5%, var(--af-bg));
        border: 5px solid color-mix(in srgb, var(--af-ink) 72%, var(--af-bg));
        box-shadow: inset 0 0 0 calc(var(--d) * 0.09) color-mix(in srgb, #fff 9%, var(--af-bg)), inset 0 0 0 calc(var(--d) * 0.09 + 1px) var(--af-ink-3), 0 44px 36px -38px rgba(0, 0, 0, 0.6);
        font-size: min(var(--d) * 0.42, var(--d) * 1.26 / (var(--n, 3) - 1.95));
      }
      :host([comp="frame"]) .say {
        padding: 22px 28px 26px;
        border: 1px solid var(--af-line);
        background: color-mix(in srgb, #fff 6%, var(--af-bg));
      }
      :host([comp="frame"]) h2 {
        font-size: max(48px, calc(var(--k, 1) * min(64px, 5cqw)));
      }

      /* Mittelachse: Art déco, Lobby, Landhaus, Aurora – Zierlinie und Schild kommen vom Stil */
      :host(:is([comp="axis"], [comp="dial"], [comp="neon"], [comp="lens"])) .body {
        align-self: center;
        box-sizing: border-box;
        max-width: 100%;
        text-align: center;
      }
      :host([comp="axis"]) .body {
        margin-top: var(--af-plate-top, 0);
        padding: var(--af-plate-pad, 0);
        background: var(--af-plate, none);
        border: var(--af-plate-border, 0);
        box-shadow: var(--af-plate-shadow, none);
      }
      :host([comp="axis"]) .main {
        flex-direction: column-reverse;
        justify-content: center;
        gap: 0.14em;
        font-size: calc(var(--k, 1) * min(48cqh, 88cqw / var(--n, 3)));
      }
      :host([comp="axis"]) .main:not(.solo) .pic {
        display: var(--af-axis-pic, grid);
        font-size: 0.3em;
      }
      :host([comp="axis"]) .solo {
        padding-top: var(--af-axis-crown, 0);
      }
      :host([comp="axis"]) .solo .pic {
        font-size: 0.9em;
      }
      :host([comp="axis"]) .say::before {
        content: "";
        display: block;
        box-sizing: border-box;
        width: min(420px, 60cqw);
        height: 9px;
        margin: 26px auto 22px;
        background: var(--af-axis-rule, none);
      }
      :host([comp="axis"]) .say {
        position: relative;
      }
      :host([comp="axis"]) .say::after {
        content: "";
        position: absolute;
        left: calc(50% - 7px);
        top: -3px;
        width: 14px;
        height: 14px;
        transform: rotate(45deg);
        background: var(--af-axis-gem, none);
      }
      :host([comp="axis"]) h2 {
        margin: 0;
      }

      /* Cockpit: Skalenbogen wie im Kombiinstrument – nur Teilung, kein erfundener Zeigerwert */
      :host([comp="dial"]) .main {
        --d: calc(var(--k, 1) * min(92cqh, 62cqw));
        position: relative;
        flex-direction: column-reverse;
        justify-content: center;
        gap: 0.05em;
        box-sizing: border-box;
        width: var(--d);
        height: calc(var(--d) * 0.72);
        padding-top: calc(var(--d) * 0.06);
        margin: 0 auto;
        font-size: min(var(--d) * 0.46, var(--d) * 1.4 / (var(--n, 3) - 1.95));
      }
      :host([comp="dial"]) .pic {
        font-size: 0.26em;
      }
      :host([comp="dial"]) .main::before,
      :host([comp="dial"]) .main::after {
        content: "";
        position: absolute;
        inset: 0 0 auto;
        height: var(--d);
        clip-path: inset(0 0 28% 0);
      }
      :host([comp="dial"]) .main::before {
        background: repeating-conic-gradient(from 239.6deg, var(--af-ink) 0 0.8deg, transparent 0.8deg 24deg), repeating-conic-gradient(from 239.7deg, var(--af-ink-3) 0 0.5deg, transparent 0.5deg 4.8deg);
        -webkit-mask: radial-gradient(closest-side, transparent 91%, #000 91.4% 99.6%, transparent);
        mask: radial-gradient(closest-side, transparent 91%, #000 91.4% 99.6%, transparent);
      }
      :host([comp="dial"]) .main::after {
        background: conic-gradient(from 240deg, transparent, var(--af-accent) 120deg, transparent 240deg);
        -webkit-mask: radial-gradient(closest-side, transparent 87.6%, #000 88% 88.8%, transparent 89.2%);
        mask: radial-gradient(closest-side, transparent 87.6%, #000 88% 88.8%, transparent 89.2%);
      }
      :host([comp="dial"]) .solo .pic {
        font-size: 0.7em;
      }
      :host([comp="dial"]) h2 {
        margin: 0;
      }

      /* Arcade: Zahl frei, der Satz in einer Leuchtröhre */
      :host(:is([comp="neon"], [comp="lens"])) .main {
        justify-content: center;
        font-size: calc(var(--k, 1) * min(50cqh, 90cqw / var(--n, 3)));
      }
      :host([comp="neon"]) .say {
        margin-top: 30px;
        padding: 26px 44px 30px;
        border: 2px solid var(--af-accent);
        border-radius: 26px;
        box-shadow: 0 0 22px color-mix(in srgb, var(--af-accent) 55%, transparent), inset 0 0 22px color-mix(in srgb, var(--af-accent) 35%, transparent);
      }
      :host(:is([comp="neon"], [comp="lens"])) h2 {
        margin: 0;
      }
      /* Liquid Glass: der Satz schwebt in einer Kapsel */
      :host([comp="lens"]) .body {
        width: 100%;
      }
      :host([comp="lens"]) .say {
        margin-top: 34px;
        padding: 30px 64px 36px;
        border-radius: 110px;
        background: var(--af-card-art, none), var(--af-card);
        border: var(--af-card-border, 0);
        box-shadow: var(--af-card-shadow, none);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
      }

      /* Verspielt: zwei dicke Pillen, leicht versetzt */
      :host([comp="pill"]) .body {
        display: grid;
        justify-items: start;
      }
      :host([comp="pill"]) .main {
        padding: 0.06em 0.34em 0.1em 0.4em;
        border-radius: 999px;
        background: linear-gradient(165deg, var(--af-accent) 30%, color-mix(in srgb, var(--af-accent) 88%, #5a1030));
        color: var(--af-pill-ink, #2a1b3d);
        --af-lead: var(--af-pill-ink, #2a1b3d);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 26px 48px -22px var(--af-accent);
        font-size: calc(var(--k, 1) * min(42cqh, 80cqw / var(--n, 3)));
      }
      :host([comp="pill"]) .pic {
        color: inherit;
      }
      :host([comp="pill"]) .say {
        margin: 34px 0 12px min(12cqw, 140px);
        padding: 28px 56px 34px;
        border-radius: 72px;
        background: var(--af-card);
        box-shadow: var(--af-card-shadow, none);
      }
      :host([comp="pill"]) h2 {
        margin: 0;
      }

      /* Fallblatt: jede Ziffer auf ihrem Blatt, der Satz als Zeile der Tafel */
      :host([comp="flap"]) .main {
        gap: 0.16em;
        font-size: calc(var(--k, 1) * min(46cqh, 110cqw / var(--n, 3)));
      }
      :host(:is([comp="flap"], [comp="tube"])) .big {
        display: flex;
        gap: 0.05em;
      }
      :host(:is([comp="flap"], [comp="tube"])) .big i {
        position: relative;
        display: grid;
        place-items: center;
        min-width: 0.78em;
        height: 1.16em;
        font-style: normal;
      }
      :host(:is([comp="flap"], [comp="tube"])) .big i.thin {
        min-width: 0.44em;
      }
      :host([comp="flap"]) .big i {
        border-radius: 0.07em;
        background: var(--af-flap-bg);
        color: var(--af-flap-ink);
        box-shadow: 0 0.04em 0.08em rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.14);
      }
      :host([comp="flap"]) .big i::after,
      :host([comp="flap"]) .say::after {
        content: "";
        position: absolute;
        left: 0;
        right: 0;
        top: 50%;
        height: max(3px, 0.014em);
        margin-top: -1px;
        background: rgba(0, 0, 0, 0.72);
      }
      :host([comp="flap"]) .say {
        position: relative;
        margin-top: 34px;
        padding: 24px 32px 28px;
        border-radius: 12px;
        background: var(--af-card);
        border: var(--af-card-border, 0);
      }
      :host([comp="flap"]) .say::after {
        display: none;
      }
      :host([comp="flap"]) h2 {
        margin: 0;
      }

      /* Röhre: jede Ziffer glimmt in ihrem Glaskolben */
      :host([comp="tube"]) .main {
        font-size: calc(var(--k, 1) * min(40cqh, 100cqw / var(--n, 3)));
      }
      :host([comp="tube"]) .big {
        gap: 0.08em;
      }
      :host([comp="tube"]) .big i {
        height: 1.4em;
        border-radius: 0.36em 0.36em 0.08em 0.08em;
        border: 1px solid color-mix(in srgb, var(--af-accent) 34%, transparent);
        border-bottom: 0.05em solid color-mix(in srgb, var(--af-accent) 26%, #17181a);
        background:
          linear-gradient(100deg, transparent 12%, rgba(255, 255, 255, 0.13) 17% 21%, transparent 27%),
          radial-gradient(circle, color-mix(in srgb, var(--af-accent) 15%, transparent) 1px, transparent 1.5px) 0 0 / 9px 9px,
          radial-gradient(75% 55% at 50% 52%, color-mix(in srgb, var(--af-accent) 24%, transparent), transparent);
      }
      :host([comp="tube"]) .big i.thin {
        min-width: 0.5em;
        border-radius: 0.24em 0.24em 0.08em 0.08em;
      }

      /* Leitsystem: gelbes Schild mit Piktogramm, darunter der Hinweis */
      :host([comp="sign"]) .main {
        flex-direction: row-reverse;
        justify-content: flex-end;
        gap: 0.24em;
        padding: 0.1em 0.16em;
        border-radius: 14px;
        background: var(--af-f-sign, #ffc400);
        color: #141414;
        --af-lead: #141414;
        --af-photo-shadow: none;
        font-size: calc(var(--k, 1) * min(46cqh, 84cqw / var(--n, 3)));
      }
      :host([comp="sign"]) .big {
        line-height: 1.02;
      }
      :host([comp="sign"]) .pic {
        padding: 0.16em;
        border-radius: 0.08em;
        background: #141414;
        color: var(--af-f-sign, #ffc400);
      }
      /* die Uhr stünde auf dem Schild */
      :host([comp="sign"]) .body {
        margin-top: 40px;
      }
      :host([comp="sign"]) h2 {
        margin-top: 30px;
      }

      /* Swiss: Satz oben, darunter die Zahl so groß wie die Fläche */
      :host([comp="poster"]) .body {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 24px;
        height: 100%;
      }
      :host([comp="poster"]) .say {
        order: -1;
        padding-right: 170px;
      }
      :host([comp="poster"]) h2 {
        margin: 0;
        line-height: 0.98;
      }
      :host([comp="poster"]) .main {
        justify-content: space-between;
        align-items: flex-end;
        padding-top: 26px;
        border-top: 4px solid var(--af-ink);
        font-size: calc(var(--k, 1) * min(78cqh, 92cqw / (var(--n, 3) * 0.5)));
      }
      :host([comp="poster"]) .big {
        line-height: 0.76;
        margin-left: -0.04em;
        padding-bottom: 0.02em;
      }
      :host([comp="poster"]) .pic {
        font-size: 0.36em;
      }

      /* Farbfeld: zwei Flächen von Kante zu Kante, die Zahl unten, der Satz daneben */
      :host([comp="field"]) {
        width: auto;
        height: auto;
        padding: 0;
        margin: var(--af-loose-bleed, 0);
      }
      :host([comp="field"]) .now {
        top: 44px;
        right: 48px;
        z-index: 1;
      }
      :host([comp="field"]) .body {
        display: grid;
        grid-template-columns: 1.15fr 1fr;
        gap: 0;
        height: 100%;
      }
      :host([comp="field"]) :is(.main, .say) {
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        align-items: flex-start;
        box-sizing: border-box;
        min-width: 0;
        padding: 56px 48px 60px;
        background: var(--af-field-3);
        transition: background-color var(--af-field-fade, 0s);
      }
      :host([comp="field"]) .main {
        justify-content: space-between;
        font-size: calc(var(--k, 1) * min(60cqh, 48cqw / (var(--n, 3) * 0.5)));
      }
      :host([comp="field"]) .say {
        background: var(--af-field-4);
      }
      :host([comp="field"]) .big {
        order: 1;
        line-height: 0.8;
        margin-left: -0.04em;
      }
      :host([comp="field"]) .pic {
        font-size: 0.4em;
      }
      :host([comp="field"]) h2 {
        margin: 0;
      }
      /* randlos: die Zeile unten rückt vom Rand ab, Zahl und Satz machen ihr Platz */
      :host([comp="field"]) .also {
        left: 48px;
        right: 48px;
        bottom: 48px;
      }
      :host([comp="field"][also]) :is(.main, .say) {
        padding-bottom: 132px;
      }

      /* immer mit Platz für die Zeile darunter: Ohne ihn ragt die Unterlänge der Riesenzahl hinaus und fit() schrumpft alles */
      :host([comp="poster"]) {
        padding-bottom: 92px;
      }

      /* Klar: zwei Hälften wie im StandBy */
      :host([comp="split"]) .body {
        display: grid;
        grid-template-columns: 1.15fr 1fr;
        align-items: center;
        gap: 40px;
      }
      :host([comp="split"]) .main {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.05em;
        font-size: calc(var(--k, 1) * min(72cqh, 54cqw / (var(--n, 3) * 0.36)));
      }
      :host([comp="split"]) .big {
        line-height: 0.8;
      }
      :host([comp="split"]) .main:not(.solo) .pic {
        display: none;
      }
      :host([comp="split"]) h2 {
        margin: 0;
        font-size: max(48px, calc(var(--k, 1) * min(84px, 7cqw)));
      }

      /* Axel: unten auf einer Linie, die Zahl rechts */
      :host([comp="low"]) {
        justify-content: flex-end;
      }
      :host([comp="low"]) .body {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: end;
        gap: 48px;
        padding-bottom: 24px;
      }
      :host([comp="low"]) .say {
        order: -1;
      }
      :host([comp="low"]) .main {
        flex-direction: column-reverse;
        align-items: flex-end;
        gap: 0.1em;
        font-size: calc(var(--k, 1) * min(56cqh, 92cqw / var(--n, 3)));
      }
      /* Luft für die Unterlänge, sonst schrumpft fit() die ganze Seite */
      :host([comp="low"]) .big {
        line-height: 0.8;
        padding-bottom: 0.14em;
      }
      :host([comp="low"]) .pic {
        font-size: 0.5em;
      }

      /* Papier: Zeitungskopf – Schlagzeile zwischen den Linien, die Zahl darunter */
      :host([comp="mast"]) .body {
        margin-top: 56px;
      }
      :host([comp="mast"]) .say {
        padding: 26px 0 30px;
        border-top: 5px double var(--af-ink);
        border-bottom: 1px solid var(--af-ink);
      }
      :host([comp="mast"]) .body {
        display: flex;
        flex-direction: column-reverse;
      }
      :host([comp="mast"]) h2 {
        margin: 0;
        font-size: max(48px, calc(var(--k, 1) * min(128px, 11cqw)));
        line-height: 1;
      }
      :host([comp="mast"]) .main {
        justify-content: space-between;
        padding-top: 48px;
        font-size: calc(var(--k, 1) * min(38cqh, 80cqw / var(--n, 3)));
      }

      /* Analog: Zahl aus der Druckfarbe ausgespart */
      :host([comp="slab"]) .body {
        display: grid;
        grid-template-columns: 1.1fr 1fr;
        gap: 56px;
        height: 100%;
        box-sizing: border-box;
        padding-bottom: 28px;
      }
      :host([comp="slab"]) .say {
        order: -1;
        align-self: end;
        padding-top: 24px;
        border-top: 1px solid var(--af-ink);
      }
      :host([comp="slab"]) h2 {
        margin: 0;
        font-size: max(48px, calc(var(--k, 1) * min(96px, 7.6cqw)));
      }
      :host([comp="slab"]) .main {
        flex-direction: column-reverse;
        justify-content: space-between;
        align-items: flex-start;
        box-sizing: border-box;
        min-width: 0;
        padding: 48px;
        /* gedruckte Fläche mit feinem Passerrahmen */
        box-shadow: inset 0 0 0 14px var(--af-accent), inset 0 0 0 15px color-mix(in srgb, var(--af-slab-ink, #fbf6ea) 55%, transparent);
        background: var(--af-accent);
        color: var(--af-slab-ink, #fbf6ea);
        --af-lead: var(--af-slab-ink, #fbf6ea);
        font-size: calc(var(--k, 1) * min(50cqh, 88cqw / var(--n, 3)));
      }
      :host([comp="slab"]) .pic {
        color: inherit;
      }
      /* Ohne Zahl trägt das Bild die Farbfläche allein */
      :host([comp="slab"]) .solo .pic {
        font-size: calc(var(--k, 1) * min(50cqh, 60cqw));
      }
      :host([comp="slab"]) .now {
        right: auto;
        left: 0;
      }

      /* Rams: Gerätefront – Anzeige links, Lautsprecher rechts */
      :host([comp="device"]) .body {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: center;
        column-gap: 48px;
        margin-top: 60px;
        padding: 44px 48px 48px;
        border-radius: 28px;
        background: var(--af-card);
        border: var(--af-card-border, 0);
        box-shadow: var(--af-card-shadow, none);
      }
      :host([comp="device"]) .body::after {
        content: "";
        grid-area: 1 / 2 / 3 / 3;
        width: min(52cqh, 32cqw);
        aspect-ratio: 1;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--af-ink) 46%, var(--af-bg)) 0 2.6px, transparent 3.3px) 50% 50% / 15px 15px;
      }
      :host([comp="device"]) .main {
        font-size: calc(var(--k, 1) * min(42cqh, 58cqw / var(--n, 3)));
      }

      /* Terminal: Fenster mit Kopfzeile, Eingabezeile und Schreibmarke */
      :host([comp="term"]) .body {
        margin-top: 60px;
        padding: 0 40px 40px;
        border: 1px solid color-mix(in srgb, var(--af-ink) 60%, transparent);
      }
      :host([comp="term"]) .body::before {
        content: "";
        display: block;
        height: 40px;
        margin: 0 -40px 30px;
        border-bottom: 1px solid color-mix(in srgb, var(--af-ink) 60%, transparent);
        background: radial-gradient(circle, color-mix(in srgb, var(--af-ink) 70%, transparent) 0 4px, transparent 5px) 18px 50% / 22px 100% no-repeat, radial-gradient(circle, color-mix(in srgb, var(--af-ink) 40%, transparent) 0 4px, transparent 5px) 40px 50% / 22px 100% no-repeat, radial-gradient(circle, color-mix(in srgb, var(--af-ink) 22%, transparent) 0 4px, transparent 5px) 62px 50% / 22px 100% no-repeat;
      }
      :host([comp="term"]) .main {
        font-size: calc(var(--k, 1) * min(42cqh, 80cqw / var(--n, 3)));
      }
      :host([comp="term"]) h2::before {
        content: "> ";
        color: var(--af-accent);
      }
      :host([comp="term"]) h2::after {
        content: "";
        display: inline-block;
        width: 0.56em;
        height: 0.92em;
        margin-left: 0.2em;
        vertical-align: -0.12em;
        background: var(--af-ink);
      }

      /* Pixel: die Matrix füllt die Wand */
      :host([comp="led"]) .main {
        justify-content: space-between;
        font-size: calc(var(--k, 1) * min(66cqh, 92cqw / (var(--n, 3) * 0.7)));
      }
      :host(:is([comp="led"], [comp="neon"])) .pic svg.ic {
        --px: calc(1em / 24);
        stroke-width: 1.9;
        stroke-linecap: square;
        shape-rendering: crispEdges;
        -webkit-mask: conic-gradient(from 90deg at 18% 18%, #000 25%, transparent 0) 0 0 / var(--px) var(--px);
        mask: linear-gradient(90deg, transparent 18%, #000 0) 0 0 / var(--px) var(--px), linear-gradient(transparent 18%, #000 0) 0 0 / var(--px) var(--px);
        mask-composite: intersect;
      }
      :host([comp="led"]) .big {
        line-height: 0.86;
        margin-left: -0.04em;
      }
      :host([comp="led"]) h2 {
        margin-top: 24px;
        color: var(--af-accent-text);
      }

      /* Jahreszeiten: die Aussage links, rechts die Zeichnung der Jahreszeit */
      .season {
        position: absolute;
        right: 1cqw;
        top: calc(50% - min(36cqh, 21cqw) + 18px);
        width: min(72cqh, 42cqw);
        height: min(72cqh, 42cqw);
        overflow: visible;
        stroke-width: 1.7px;
        animation: far-float 11s ease-in-out infinite;
        animation-play-state: var(--af-live, paused);
      }
      .season * {
        vector-effect: non-scaling-stroke;
      }
      :host([comp="season"]) .body {
        max-width: 54cqw;
      }
      :host([comp="season"]) .main {
        font-size: calc(var(--k, 1) * min(44cqh, 74cqw / var(--n, 3)));
      }
      :host([comp="season"]) h2 {
        font-size: max(48px, calc(var(--k, 1) * min(88px, 8cqw)));
      }

      /* Leises Leben je Aufbau (motion.idle: live, sonst angehalten). Bewegung nur nach oben: nach unten würde fit() messen */
      :host([comp="mark"]) .body::after,
      :host([comp="enso"]) .main::before,
      :host([comp="dial"]) .main::after,
      :host([comp="axis"]) .say::after,
      :host([comp="tube"]) .big i,
      :host([comp="neon"]) .say {
        animation: far-ember 6s ease-in-out infinite;
        animation-play-state: var(--af-live, paused);
      }
      :host([comp="tube"]) .big i:nth-child(2n) {
        animation-duration: 7.3s;
      }
      :host([comp="tube"]) .big i,
      :host([comp="neon"]) .say {
        --ember: 0.8;
      }
      :host([comp="enso"]) .main::before {
        --ember: 0.6;
      }
      @keyframes far-ember {
        50% {
          opacity: var(--ember, 0.35);
        }
      }
      :host([comp="pill"]) :is(.main, .say),
      :host([comp="cut"]) .say,
      :host([comp="lens"]) .say {
        animation: far-float 7s ease-in-out infinite;
        animation-play-state: var(--af-live, paused);
      }
      :host([comp="pill"]) .say {
        animation-duration: 8.6s;
      }
      @keyframes far-float {
        50% {
          transform: translateY(-9px);
        }
      }
      :host([comp="term"]) h2::after {
        animation: far-cursor 1.2s steps(1) infinite;
        animation-play-state: var(--af-live, paused);
      }
      @keyframes far-cursor {
        50% {
          opacity: 0;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        :host .body,
        :host .body *,
        :host .body::after,
        :host .body *::before,
        :host .body *::after,
        .season {
          animation: none !important;
        }
      }

      /* hochkant: untereinander */
      @container (aspect-ratio < 1) {
        /* Wäsche hochkant: ein Gerät mittig untereinander, mehrere als Zeilen */
        .wash {
          grid-auto-flow: row;
          --d: calc(var(--k, 1) * min(76cqh / var(--n), 42cqw));
        }
        .run {
          flex-direction: row;
          gap: 44px;
          text-align: left;
        }
        .tell {
          flex: 1;
        }
        .wash.one {
          --d: calc(var(--k, 1) * min(56cqh, 88cqw));
        }
        .one .run {
          flex-direction: column;
          gap: 44px;
          text-align: center;
        }
        .one .tell {
          flex: none;
        }
        .main {
          font-size: calc(var(--k, 1) * min(30cqh, 165cqw / var(--n, 3)));
        }
        :host(:is([comp="band"], [comp="low"], [comp="season"])) .main {
          font-size: calc(var(--k, 1) * min(30cqh, 165cqw / var(--n, 3)));
        }
        :host(:is([comp="pane"], [comp="pill"], [comp="sign"], [comp="flap"], [comp="tube"], [comp="mast"], [comp="term"])) .main {
          font-size: calc(var(--k, 1) * min(28cqh, 128cqw / var(--n, 3)));
        }
        :host([comp="tile"]) .main {
          font-size: calc(var(--k, 1) * min(24cqh, 150cqw / var(--n, 3)));
        }
        :host([comp="print"]) .body,
        :host([comp="tile"]) .body,
        :host([comp="block"]) .body {
          grid-template-columns: 1fr;
        }
        :host([comp="tile"]) .body {
          grid-template-rows: 1fr 1fr;
        }
        :host([comp="half"]) .body {
          grid-template: 1fr auto / 1fr;
          gap: 44px;
          box-sizing: border-box;
          padding: 72px 0 24px;
        }
        :host([comp="half"]) .main {
          font-size: calc(var(--k, 1) * min(26cqh, 135cqw / var(--n, 3)));
        }
        :host([comp="dock"]) .main,
        :host([comp="bento"]) .main {
          font-size: calc(var(--k, 1) * min(32cqh, 165cqw / var(--n, 3)));
        }
        :host([comp="dock"]) .body {
          padding: 40px 40px 46px;
        }
        :host([comp="dock"]) .main:not(.solo) .pic {
          right: 40px;
          top: 40px;
          font-size: 26cqw;
        }
        :host([comp="dock"]) .body::before {
          right: calc(40px + 13cqw - 80cqw);
          top: calc(40px + 13cqw - 80cqw);
          width: 160cqw;
          height: 160cqw;
        }
        :host([comp="bento"]) .main {
          flex-direction: column-reverse;
          align-items: flex-start;
          padding: 44px 40px;
        }
        :host([comp="bento"]) .say {
          padding: 28px 40px 32px;
        }
        :host([comp="season"]) .body {
          max-width: none;
          margin-top: auto;
          padding-bottom: 4cqh;
        }
        .season {
          right: 4cqw;
          top: 9cqh;
          width: min(44cqh, 84cqw);
          height: min(44cqh, 84cqw);
        }
        :host([comp="app"]) .main {
          font-size: calc(var(--k, 1) * min(28cqh, 135cqw / var(--n, 3)));
        }
        /* die Zahl füllt gut die halbe Breite – sonst ist sie schmaler als ihr eigener Satz */
        :host(:is([comp="axis"], [comp="lens"], [comp="neon"], [comp="mark"])) .main {
          font-size: calc(var(--k, 1) * min(30cqh, 175cqw / var(--n, 3)));
        }
        :host([comp="mark"]) .main {
          flex-direction: column;
          align-items: flex-start;
          gap: 0.1em;
        }
        :host([comp="mark"]) .main:not(.solo) .pic {
          font-size: 0.42em;
        }
        :host([comp="print"]) .main {
          padding: 32px 0 0;
          border-left: 0;
          border-top: 1px solid var(--af-ink);
          font-size: calc(var(--k, 1) * min(28cqh, 135cqw / var(--n, 3)));
        }
        :host([comp="block"]) .main {
          --d: calc(var(--k, 1) * min(44cqh, 84cqw));
        }
        :host([comp="pane"]) .body {
          padding: 40px 36px 46px;
        }
        :host(:is([comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"], [comp="paper"], [comp="chart"], [comp="split"], [comp="low"], [comp="slab"], [comp="device"])) .body {
          grid-template-columns: 1fr;
          gap: 44px;
        }
        :host(:is([comp="enso"], [comp="arch"], [comp="well"], [comp="cut"], [comp="frame"], [comp="paper"], [comp="chart"])) .main {
          --d: calc(var(--k, 1) * min(44cqh, 74cqw));
        }
        :host([comp="field"]) .body {
          grid-template: 1.2fr 1fr / 1fr;
        }
        :host([comp="field"]) .main {
          font-size: calc(var(--k, 1) * min(34cqh, 84cqw / (var(--n, 3) * 0.5)));
        }
        :host([comp="cut"]) .say::before {
          left: 72px;
          top: -19px;
          transform: rotate(135deg);
        }
        :host([comp="low"]) .main {
          align-items: flex-start;
          order: -1;
        }
        :host([comp="split"]) h2 {
          font-size: max(48px, calc(var(--k, 1) * min(96px, 11cqw)));
        }
        :host([comp="split"]) .main {
          font-size: calc(var(--k, 1) * min(40cqh, 90cqw / (var(--n, 3) * 0.42)));
        }
        :host([comp="slab"]) .body {
          grid-template-rows: 1fr auto;
          box-sizing: border-box;
          padding-top: 72px;
        }
        :host([comp="slab"]) .say {
          order: 0;
        }
        :host([comp="slab"]) .main {
          font-size: calc(var(--k, 1) * min(34cqh, 165cqw / var(--n, 3)));
        }
        :host([comp="device"]) .main {
          font-size: calc(var(--k, 1) * min(30cqh, 100cqw / var(--n, 3)));
        }
        :host([comp="device"]) .body::after {
          grid-area: auto;
          order: -1;
          width: min(26cqh, 60cqw);
        }
        :host([comp="mark"]) .body {
          padding: 40px 36px 46px;
        }
        :host([comp="axis"]) .body {
          padding: var(--af-plate-pad-tall, 0);
        }
        :host([comp="lens"]) .say {
          padding: 34px 40px 40px;
          border-radius: 64px;
        }
        :host([comp="pill"]) .say {
          margin-left: 0;
          padding: 28px 40px 34px;
        }
      }
    `,
  ];

  /** Schalter der Hauptkachel gelten auch hier */
  protected get lively(): boolean {
    return super.lively && this.main.options?.animate !== false && this.main.look?.motion !== "off";
  }

  private get main(): WidgetConfig {
    return this.options as WidgetConfig;
  }

  protected get source() {
    const o = this.main.options ?? {};
    return { weather: this.main.type === "weather" ? o.entity : o.weather, calendars: o.calendars };
  }

  protected updated(changed: PropertyValues): void {
    this.fit();
    // die Titelschrift kommt oft erst nach dem ersten Bild: dann stimmt die Messung nicht mehr
    if (document.fonts?.status === "loading") void document.fonts.ready.then(() => this.fit());
    super.updated(changed);
  }

  private fit(): void {
    // erst der Name in seiner Zeile, damit ein langer nicht das Bild daneben verkleinert
    const wash = this.renderRoot.querySelector<HTMLElement>(".wash");
    if (wash)
      for (let k = 1; k > 0.3; k *= 0.94) {
        wash.style.setProperty("--nk", k.toFixed(3));
        if ([...wash.querySelectorAll("h2")].every((h) => h.scrollWidth <= h.clientWidth)) break;
      }
    for (let k = 1; k > 0.3; k *= 0.92) {
      this.style.setProperty("--k", k.toFixed(3));
      if (this.scrollHeight <= this.clientHeight + 2 && this.scrollWidth <= this.clientWidth + 2) break;
    }
  }

  render() {
    const w = this.main;
    const data = this.data();
    const s = farOf(this.hass, w, data);
    if (!s) return nothing;
    // Was drängt und nicht schon dasteht, kommt als eine Zeile darunter
    const said: Topic[] = w.type === "weather" ? ["rain"] : w.type === "today" ? ["event", "waste"] : ["running"];
    const also = importantOf(this.hass, { ...data, config: this.ctx?.config, discreet: this.ctx?.discreet, off: said }).find((x) => x.weight >= URGENT);
    this.toggleAttribute("also", !!also);
    const comp = COMPOSITION[this.ctx?.theme ?? ""] ?? "";
    this.setAttribute("comp", comp);
    // Fallblatt und Röhre: jede Ziffer steht für sich
    const big = s.big && (comp === "flap" || comp === "tube") ? [...s.big].filter((c) => c.trim()).map((c) => html`<i class=${/[\d\p{L}]/u.test(c) ? "" : "thin"}>${c}</i>`) : s.big;
    const sky = w.type === "weather" ? stateOf(this.hass, w.options?.entity) : undefined;
    const pic = sky && !this.ctx?.still && w.options?.animate !== false ? weatherArt(sky.state, windKmh(sky.attributes)) : s.icon === "calendar" ? calendarIcon(new Date(), s.soon) : livingIcon(s.icon);
    const now = html`<div class="now display num">${fmtTime(new Date())}</div>
      ${comp === "season" ? seasonArt(this.ctx?.theme) : nothing}`;
    const hint = also ? html`<div class="also ${also.tone ?? ""}">${anyIcon(also.icon)}<span>${also.text}</span></div>` : nothing;
    if (s.runs)
      return html`${now}
        <div class="wash ${s.runs.length > 1 ? "" : "one"}" style="--n:${s.runs.length}">${s.runs.map((r) => this.run(r))}</div>
        ${hint}`;
    return html`${now}
      <div class="body">
        ${s.big ? html`<div class="main" style="--n:${s.big.length + 2}"><span class="big display num ${s.big.startsWith("1") ? "one" : ""}">${big}</span><span class="pic">${pic}</span></div>` : html`<div class="main solo"><span class="pic">${pic}</span></div>`}
        <div class="say">
          <h2 class="display" lang=${lang()}>${s.text}</h2>
          ${s.sub ? html`<div class="sub num">${s.sub}</div>` : nothing}
        </div>
      </div>
      ${hint}`;
  }

  /** Ein laufendes Gerät: Bullauge, Name, was man wissen will (wann fertig), Leistung und Kosten klein */
  private run(r: Run) {
    const state = r.machine === "washer" ? t("wäscht") : r.machine ? t("trocknet") : t("in Betrieb");
    return html`<div class="run">
      ${porthole(r.machine, { progress: r.progress, art: hasDevice(r.device) ? deviceIcon(r.device, true) : anyIcon(r.icon) })}
      <div class="tell">
        <h2 class="display">${r.name}</h2>
        <div class="when">${r.end ? html`${t("fertig um")} <b class="num">${fmtTime(r.end)}</b>` : r.progress != null ? html`${state} · <b class="num">${fmt(r.progress, 0)} %</b>` : state}</div>
        ${r.facts ? html`<div class="facts num">${r.facts}</div>` : nothing}
      </div>
    </div>`;
  }
}

define("af-important", AfImportant);
define("af-far", AfFar);
