// Tagesvorschau: der heutige Tag auf einen Blick – Termine, Wetter, Müll (für die Morgen-Seite)
import { addDays } from "../calendar";
import { locale, t } from "../i18n";
import { css, html, nothing, svg, type PropertyValues, type TemplateResult } from "lit";
import { isAllDay, loadEvents, type CalEvent } from "../data";
import { binAct, binIcon, iconSvg, weatherIcon, weatherLabel } from "../icons";
import { calendarIcon } from "./scenes";
import { widgetStyles } from "../styles";
import type { WidgetConfig } from "../types";
import { dayDiff, fmt, fmtTime, fmtUnit, parseDate, stateOf } from "../util";
import { AfTickingWidget, define } from "./base";
import { andList, calendarsOf, farOf, startsSoon } from "../statement";
import { compOf, formOf, warmth, type TodayForm } from "./forms";
import { wasteGroups, whenLabel } from "./home";

interface Forecast {
  datetime: string;
  temperature?: number;
  templow?: number;
  condition?: string;
  precipitation_probability?: number;
}

interface Entry {
  title: string;
  /** leer = ganztägig */
  time: string;
  /** Beginn und Ende in Stunden */
  from: number;
  to: number;
  past: boolean;
}
interface Row {
  when: string;
  text: string;
  icon: TemplateResult;
  extra?: string;
  cls?: string;
  /** Platz in der Reihenfolge (Stunde) */
  at: number;
}
type Day = ReturnType<AfToday["day"]>;

const todayForms = css`
  /* ── Formen: füllen die Höhe, der Kopf bleibt oben ── */
  :host(:not([form="cards"])) {
    justify-content: flex-start;
    gap: 28px;
  }
  :host(:not([density="compact"])[form="cards"]) .cols {
    grid-auto-rows: minmax(min(42cqi, 330px), auto);
  }
  :host(:not([density="compact"])[form="cards"]) .col {
    zoom: var(--af-f-zoom, 1.12);
  }
  /* Bilderbuch: oben stehen Mond und Sonne – die Seite rückt nach unten, damit die Überschrift frei bleibt */
  :host([comp="cut"][form="cards"]) {
    justify-content: flex-end;
  }
  @container (min-width: 861px) {
    :host(:is([form="cards"], [form="layers"])) .cols {
      grid-template-columns: 1.38fr 1fr 1.22fr;
    }
  }
  :host([form="layers"]) .col {
    display: flex;
    flex-direction: column;
  }
  :host([form="layers"]) .col .ct {
    margin-bottom: auto;
    padding-bottom: 18px;
  }
  :host([form="fields"]) .col {
    zoom: 1.32;
  }
  :host([form="layers"]) .col {
    zoom: 1.1;
  }
  .past {
    opacity: 0.45;
  }
  .rules,
  .board {
    display: grid;
    grid-auto-rows: minmax(min-content, 1fr);
    max-height: calc(var(--n) * 90px);
    align-self: start;
    height: 100%;
  }
  .round .rules {
    align-self: center;
    height: auto;
  }
  .r {
    display: grid;
    grid-template-columns: calc(132px * var(--af-fs, 1)) minmax(0, 1fr) auto;
    align-content: center;
    align-items: baseline;
    gap: 18px;
    padding: calc(15px * var(--af-dense, 1)) 0;
    border-top: 1px solid var(--rule-c, var(--af-line));
    font-size: calc(28px * var(--af-fs, 1));
    line-height: 1.2;
  }
  .r .rl,
  .r .rx {
    font-size: calc(21px * var(--af-fs, 1));
    color: var(--af-ink-2);
    white-space: nowrap;
  }
  .r .rt {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .r.next .rl {
    color: var(--af-accent-text);
  }
  .r.quiet .rt {
    color: var(--af-ink-2);
  }

  /* Zeitstrahl */
  .ln {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: calc(20px * var(--af-dense, 1));
  }
  .all {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: auto;
  }
  .tag {
    padding: 8px 18px 9px;
    border: var(--af-card-border, 1px solid var(--af-line));
    border-radius: min(999px, var(--af-card-radius, 99px));
    background: var(--af-accent-soft);
    font-size: calc(22px * var(--af-fs, 1));
  }
  .lane {
    position: relative;
    height: calc(56px * var(--af-dense, 1));
  }
  .lane > i {
    position: absolute;
    bottom: 0;
    height: 12px;
    border-radius: var(--af-bar-radius, 6px);
    background: var(--af-accent);
  }
  .lt {
    position: absolute;
    bottom: 20px;
    max-width: 60%;
    font-size: calc(28px * var(--af-fs, 1));
    line-height: 1.15;
    white-space: nowrap;
  }
  .lt .num {
    color: var(--af-ink-2);
    margin-right: 0.2em;
  }
  .axis {
    position: relative;
    height: calc(92px * var(--af-fs, 1));
    margin-top: 10px;
    border-top: 1.5px solid var(--af-ink-3);
  }
  .gone {
    position: absolute;
    left: 0;
    top: -2.5px;
    height: 3px;
    background: linear-gradient(90deg, transparent, var(--af-accent));
  }
  .nowline {
    position: absolute;
    bottom: 100%;
    width: 1px;
    height: min(46cqi, 330px);
    background: linear-gradient(transparent, var(--af-accent));
    opacity: 0.8;
  }
  .nowline i {
    position: absolute;
    left: -6px;
    bottom: -7px;
    width: 13px;
    height: 13px;
    border-radius: 50%;
    background: var(--af-accent);
  }
  .tk {
    position: absolute;
    top: 0;
    padding: 14px 0 0 8px;
    border-left: 1px solid var(--af-ink-3);
    font-size: calc(18px * var(--af-fs, 1));
    color: var(--af-ink-3);
  }
  .tw {
    display: flex;
    align-items: center;
    gap: 7px;
    margin-top: 8px;
    font-size: calc(22px * var(--af-fs, 1));
    color: var(--af-ink);
  }
  .tw .ic {
    font-size: 26px;
    color: var(--af-ink-2);
  }
  .foot {
    display: flex;
    flex-wrap: wrap;
    gap: 14px 52px;
    padding-top: 22px;
    border-top: 1px solid var(--af-line);
  }
  .fw {
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: calc(22px * var(--af-fs, 1));
  }
  .fw > :is(svg, .ic, .binic) {
    width: 38px;
    height: 38px;
    flex: none;
    font-size: 38px;
  }
  .fw > .ic {
    color: var(--af-accent);
  }
  .fw small {
    display: block;
    font-size: calc(17px * var(--af-fs, 1));
    color: var(--af-ink-3);
  }

  /* Blatt */
  .sheet {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: minmax(auto, 0.62fr) 1fr;
    gap: 56px;
  }
  .date {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    padding-top: 18px;
    border-top: 2px solid var(--af-ink);
  }
  .wd,
  .mo {
    font-size: calc(30px * var(--af-fs, 1));
  }
  .wd {
    margin-bottom: 0.3em;
  }
  .mo {
    color: var(--af-ink-2);
  }
  .dn {
    margin: 0.02em 0 0.04em -0.03em;
    font-size: min(300px, 27cqi);
    line-height: 0.96;
    /* Ziffern von Newsreader sitzen zu hoch in ihrer Zeile und klebten am Wochentag */
    position: relative;
    top: var(--af-num-drop, 0);
  }
  :host([form="sheet"]) .rules {
    --rule-c: color-mix(in srgb, var(--af-ink) 34%, transparent);
  }
  :host([form="sheet"]) .r:first-child {
    border-top: 2px solid var(--af-ink);
  }

  /* Tafel */
  .board {
    flex: 1;
    width: 100%;
    min-height: 0;
    gap: var(--af-f-b-gap, 8px);
  }
  .b {
    display: grid;
    grid-template-columns: calc(150px * var(--af-fs, 1)) 44px minmax(0, 1fr) auto;
    align-items: center;
    gap: 20px;
    min-height: calc(60px * var(--af-dense, 1));
    padding: 0 22px 0 8px;
    border-radius: var(--af-f-b-r, 6px);
    border: var(--af-f-b-line, 0);
    background: var(--af-f-b-bg, var(--af-card, var(--af-surface)));
    font-size: calc(28px * var(--af-fs, 1));
    font-weight: 600;
  }
  .bw {
    display: grid;
    place-items: center;
    height: calc(100% - 14px);
    border-radius: 4px;
    background: var(--af-f-bw-bg, var(--af-flap-bg, color-mix(in srgb, var(--af-ink) 10%, transparent)));
    color: var(--af-f-bw-ink, var(--af-flap-ink, inherit));
    font-size: calc(24px * var(--af-fs, 1));
  }
  .b.next .bw {
    background: var(--af-f-bw-on, var(--af-accent));
    color: var(--af-bg);
  }
  .bi {
    font-size: 30px;
    color: var(--af-ink-2);
  }
  .bt {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .bx {
    font-size: calc(24px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .b.quiet .bt {
    color: var(--af-ink-2);
    font-weight: 500;
  }

  /* Großes Feld */
  .hero {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template: "l a" 1fr "l b" auto / 1.45fr 1fr;
    gap: 22px;
  }
  .hero .col {
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .hero :is(.two, .three) {
    zoom: 1.25;
  }
  .hero .rest .ev,
  .hero .rest .note {
    zoom: 1.2;
  }
  .hero .lead {
    grid-area: l;
    justify-content: flex-start;
    background: var(--af-f-lead, linear-gradient(160deg, color-mix(in srgb, var(--af-accent) 86%, #0a0f22), color-mix(in srgb, var(--af-accent) 58%, #0a0f22)));
    border: 0;
    --af-ink: var(--af-f-on-lead, var(--af-on-accent, #fff));
    --af-ink-2: color-mix(in srgb, var(--af-f-on-lead, var(--af-on-accent, #fff)) 88%, transparent);
    --af-ink-3: color-mix(in srgb, var(--af-f-on-lead, var(--af-on-accent, #fff)) 78%, transparent);
    --af-line: color-mix(in srgb, var(--af-f-on-lead, var(--af-on-accent, #fff)) 26%, transparent);
    --af-accent-text: var(--af-f-on-lead, var(--af-on-accent, #fff));
    --af-lead: var(--af-f-on-lead, var(--af-on-accent, #fff));
    color: var(--af-f-on-lead, var(--af-on-accent, #fff));
  }
  .ht {
    font-size: min(150px, 14cqi);
    line-height: 0.95;
    margin-top: 10px;
  }
  .hx {
    margin-top: 14px;
    font-size: calc(46px * var(--af-fs, 1));
    line-height: 1.1;
    overflow-wrap: anywhere;
  }
  .rest {
    margin-top: auto;
    padding-top: 18px;
  }

  /* Speisekarte */
  :host([form="menu"]) {
    align-items: center;
    justify-content: center;
    text-align: center;
    padding-top: var(--af-f-menu-top, 0);
  }
  .menu {
    display: grid;
    gap: calc(16px * var(--af-dense, 1));
    justify-items: center;
  }
  .mi {
    font-family: var(--af-display);
    font-size: calc(38px * var(--af-fs, 1));
    line-height: 1.15;
  }
  .mi small {
    display: block;
    margin-bottom: 2px;
    font-size: calc(19px * var(--af-fs, 1));
    line-height: 1.6;
    letter-spacing: 0.12em;
    color: var(--af-accent-text);
  }
  .orn {
    width: min(420px, 60cqi);
    height: 9px;
    margin: 12px 0 8px;
    background: var(--af-axis-rule, linear-gradient(90deg, transparent, var(--af-accent), transparent) 50% 50% / 100% 1px no-repeat);
  }
  .ml {
    font-size: calc(24px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }

  /* Brief */
  :host([form="letter"]) {
    justify-content: center;
  }
  .letter {
    max-width: 25em;
    font-family: var(--af-display);
    font-size: calc(46px * var(--af-fs, 1));
    font-size-adjust: none;
    font-weight: max(300, var(--af-clock-weight, 300));
    line-height: 1.36;
    text-wrap: balance;
  }
  .letter p {
    margin: 0 0 0.6em;
    color: var(--af-ink-2);
  }
  .letter em {
    font-style: normal;
    color: var(--af-ink);
    text-decoration: underline;
    text-decoration-color: color-mix(in srgb, var(--af-accent) 70%, transparent);
    text-decoration-thickness: 2px;
    text-underline-offset: 0.2em;
  }

  /* Tageskreis */
  .round {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 64px;
    align-items: center;
  }
  .clock {
    height: min(100%, 470px);
    aspect-ratio: 1;
    overflow: visible;
  }
  .clock .g {
    fill: none;
    stroke: var(--af-ink-3);
    stroke-width: 1;
  }
  .clock .thin {
    stroke: var(--af-line);
  }
  .clock .m {
    stroke: var(--af-ink-3);
    stroke-width: 0.7;
  }
  .clock .h {
    stroke: var(--af-ink);
    stroke-width: 1.4;
  }
  .clock text {
    fill: var(--af-ink-2);
    font: 16px var(--af-sans);
  }
  .clock .ev {
    fill: none;
    stroke: var(--af-accent);
    stroke-width: 13;
    stroke-linecap: var(--af-f-cap, round);
  }
  .clock .wet {
    fill: none;
    stroke: var(--af-cold);
    stroke-width: 3;
  }
  .clock .hand {
    stroke: var(--af-ink);
    stroke-width: 2;
  }
  .clock .tip {
    fill: var(--af-ink);
  }
  .clock .mid {
    font-size: 56px;
    color: var(--af-accent);
  }
  .clock .hi {
    fill: var(--af-ink);
    font-family: var(--af-display);
    font-size: 54px;
    font-weight: var(--af-clock-weight, 300);
  }
  .clock .sm {
    font-size: 22px;
    fill: var(--af-ink-3);
  }

  /* Farbfelder: ohne Lücke bis an den Rand */
  :host([form="fields"]) {
    gap: 0;
    width: auto;
    height: auto;
    margin: var(--af-bleed, var(--af-loose-bleed, 0));
  }
  :host([form="fields"]) .top {
    padding: 44px 48px 34px;
    background: var(--af-field-1);
    transition: background-color var(--af-field-fade, 0s);
  }
  :host([form="fields"]) .cols {
    flex: 1;
    gap: 0;
    margin: 0;
  }
  :host([form="fields"]) .col {
    display: flex;
    flex-direction: column;
    padding: 26px 28px 30px 36px;
    border: 0;
    border-radius: 0;
    box-shadow: none;
    background: var(--af-field-2);
    transition: background-color var(--af-field-fade, 0s);
  }
  :host([form="fields"]) .col .ct {
    margin-bottom: auto;
  }
  :host([form="fields"]) .col:nth-child(2) {
    background: var(--tone, var(--af-field-3));
  }
  :host([form="fields"]) .col:nth-child(3) {
    background: var(--af-field-4);
  }
  /* schmale Felder: Zeichen über die Zahl statt sie abzuschneiden */
  :host([form="fields"]) .wx {
    flex-wrap: wrap;
  }
  :host([form="fields"]) .wx .hi {
    font-size: calc(120px * var(--af-fs, 1));
  }

  /* Papierbögen: überlappend, der linke liegt oben */
  /* oben rechts liegt die helle Welle: eine lange Überschrift bricht vorher um */
  @container (min-width: 861px) {
    :host([form="layers"]) .head {
      max-width: 68%;
    }
  }
  :host([form="layers"]) .cols {
    flex: 1;
    gap: 0;
    /* der dritte Bogen ragt nach unten hinaus – ohne den Rand gälte das als Platzmangel (fitToBox) und alles würde klein */
    margin: 0 0 28px;
  }
  :host([form="layers"]) .col {
    position: relative;
    z-index: 3;
    border: 0;
    border-radius: 34px;
    background: var(--af-paper-1);
    box-shadow: 8px 6px 18px -4px rgba(0, 0, 0, calc(var(--af-paper-depth, 0.3) * 1.5)), 1px 1px 2px rgba(0, 0, 0, var(--af-paper-depth, 0.3)), inset 0 1px 0 rgba(255, 255, 255, 0.16);
  }
  :host([form="layers"]) .col:nth-child(2) {
    z-index: 2;
    margin: 22px 0 -10px -34px;
    padding-left: 66px;
    background: var(--af-paper-2);
  }
  :host([form="layers"]) .col:nth-child(3) {
    z-index: 1;
    margin: 44px 0 -20px -34px;
    padding-left: 66px;
    background: var(--af-paper-3);
  }
  :host([form="layers"]) .bin .binic {
    width: 1.9em;
    height: 1.9em;
  }
  /* Der farbigste Bogen hat fast den Ton des Akzents: Schrift dort in Tinte */
  :host([form="layers"]) .col:nth-child(3) :is(.ct, .bin.soon .d) {
    color: var(--af-ink);
  }
  :host([form="layers"]) .col:nth-child(3) .note {
    color: var(--af-ink-2);
  }

  /* Hochformat */
  @container (max-width: 860px) {
    /* Hochkant: Zeitstrahl bleibt beim Kopf, statt unten zu kleben */
    .ln {
      flex: 0 1 auto;
      gap: calc(52px * var(--af-dense, 1));
      margin: 96px 0 40px;
    }
    .ln .all {
      margin-bottom: 40px;
    }
    .lane {
      height: calc(84px * var(--af-dense, 1));
    }
    .lane > i {
      height: 18px;
    }
    .lt {
      bottom: 30px;
      font-size: calc(38px * var(--af-fs, 1));
    }
    .sheet,
    .round,
    .hero {
      grid-template: none / 1fr;
      gap: 28px;
      align-content: start;
    }
    .hero .lead {
      grid-area: auto;
      min-height: 360px;
    }
    .clock {
      width: min(100%, 440px);
      height: auto;
      margin: 0 auto;
    }
    .date {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: end;
      column-gap: 20px;
    }
    .date .dn {
      grid-row: 1 / 3;
      font-size: 170px;
    }
    .date .wd {
      align-self: end;
    }
    :host([form="fields"]) .cols {
      grid-template-columns: 1fr 1fr;
    }
    :host([form="layers"]) .col:nth-child(2) {
      margin: -30px 0 0;
      padding: 60px 32px 30px;
    }
    :host([form="layers"]) .col:nth-child(3) {
      margin: 0 0 -30px -30px;
      padding: 40px 32px 30px 60px;
    }
  }
`;

/**
 * Tagesvorschau. Optionen: calendars [ids], weather (Entität), bins [{name, entity, color}] (leer = automatisch),
 * label. Termine heute (und der erste morgen), Höchst-/Tiefstwert mit Regenhinweis, fällige Mülltonnen.
 */
class AfToday extends AfTickingWidget {
  static properties = { ...AfTickingWidget.properties, events: { state: true } };

  static styles = [
    widgetStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        /* Kopf und Spalten gehören zusammen: gemeinsam mittig statt mit einer Lücke dazwischen */
        justify-content: safe center;
        container-type: inline-size;
      }
      .head {
        font-size: calc(72px * var(--af-fs, 1));
        line-height: 1.08;
        text-wrap: balance;
      }
      .sub {
        font-size: calc(26px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 10px;
      }
      /* Spalten so hoch wie der längste Inhalt – statt leerer Kästen bis unten */
      .cols {
        display: grid;
        grid-template-columns: 1.5fr 1fr 1.12fr;
        gap: 28px;
        margin-top: 34px;
      }
      /* Hochformat und schmale Kacheln: Termine über die ganze Breite, Wetter und Müll darunter */
      @container (max-width: 860px) {
        .cols {
          grid-template-columns: 1fr 1fr;
        }
        .col:first-child:not(:last-child) {
          grid-column: 1 / -1;
        }
      }
      /* Spalten in der Kartenform des Stils – deckend, damit Hintergrundmotive nicht durch die Schrift laufen */
      .col {
        min-width: 0;
        padding: 30px 32px;
        border-radius: var(--af-card-radius, 24px);
        background:
          var(--af-card-art, none),
          linear-gradient(var(--af-card-tint, var(--af-cover-tint, transparent)), var(--af-card-tint, var(--af-cover-tint, transparent))),
          var(--af-card, var(--af-surface));
        border: var(--af-card-border, 1px solid var(--af-line));
        border-top: var(--af-card-rule, var(--af-card-border, 1px solid var(--af-line)));
        box-shadow: var(--af-card-shadow, none);
        clip-path: var(--af-card-clip, none);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
        animation: col-in 0.9s var(--af-ease) backwards;
      }
      .col:nth-child(2) {
        animation-delay: 0.12s;
      }
      .col:nth-child(3) {
        animation-delay: 0.24s;
      }
      @keyframes col-in {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
      }
      .ct {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: calc(17px * var(--af-fs, 1));
        white-space: nowrap;
        letter-spacing: var(--af-label-track, 0.14em);
        text-transform: var(--af-label-case, uppercase);
        color: var(--af-accent-text);
        margin-bottom: 18px;
      }
      .ev {
        display: flex;
        gap: 16px;
        align-items: baseline;
        padding: calc(9px * var(--af-dense, 1)) 0;
        border-bottom: 1px solid var(--af-line);
      }
      .ev:last-of-type {
        border-bottom: 0;
      }
      .ev .when {
        /* Breit genug für „ganztags“ – Stile mit breiter Schrift (Terminal) setzen --af-time-col */
        width: var(--af-time-col, calc(92px * var(--af-fs, 1)));
        flex: none;
        /* „toute la journée“ bricht um; Uhrzeiten sind ein Wort */
        line-height: 1.15;
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .ev .what {
        font-size: calc(23px * var(--af-fs, 1));
        line-height: 1.25;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .ev.past {
        opacity: 0.45;
      }
      .note {
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 14px;
        line-height: 1.4;
        text-wrap: balance;
      }
      .calm {
        font-size: calc(24px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .wx {
        display: flex;
        align-items: center;
        gap: 18px;
      }
      .wx .ic {
        font-size: calc(76px * var(--af-fs, 1));
        color: var(--af-accent);
      }
      .wx .ic {
        stroke-width: calc(0.3px + var(--af-clock-weight, 300) * 0.0019px);
      }
      .wx .hi {
        font-size: calc(64px * var(--af-fs, 1));
        line-height: 1;
      }
      .wx .lo {
        font-size: calc(26px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .cond {
        font-size: calc(24px * var(--af-fs, 1));
        margin-top: 14px;
      }
      .bin {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 2px 12px;
        font-size: calc(23px * var(--af-fs, 1));
        padding: calc(6px * var(--af-dense, 1)) 0;
      }
      .bin .binic {
        width: 1.3em;
        height: 1.3em;
        flex: none;
      }
      .bin span {
        white-space: nowrap;
      }
      .bin .d {
        color: var(--af-ink-3);
        margin-left: auto;
        font-size: calc(18px * var(--af-fs, 1));
      }
      .bin.soon .d {
        color: var(--af-accent-text);
      }
      @media (prefers-reduced-motion: reduce) {
        .col {
          animation: none;
        }
      }
    `,
    todayForms,
  ];

  private events: CalEvent[] = [];
  private listening?: EventTarget;

  private get calendars(): string[] {
    return calendarsOf(this.hass, this.options.calendars);
  }

  private get weather(): string | undefined {
    return this.options.weather ?? Object.keys(this.hass?.states ?? {}).find((id) => id.startsWith("weather."));
  }

  private onForecast = (): void => this.requestUpdate();

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.listening?.removeEventListener("change", this.onForecast);
    this.listening = undefined;
  }

  protected shouldUpdate(changed: PropertyValues): boolean {
    return changed.has("ctx") || changed.has("options") || changed.has("events") || super.shouldUpdate(changed);
  }

  protected watched() {
    return [this.weather, ...((this.options.bins ?? []) as { entity: string }[]).map((b) => b.entity)];
  }

  protected willUpdate(): void {
    const forecasts = this.ctx?.forecasts;
    if (forecasts && this.listening !== forecasts) {
      this.listening?.removeEventListener("change", this.onForecast);
      forecasts.addEventListener("change", this.onForecast);
      this.listening = forecasts;
    }
    if (this.hass && this.calendars.length) {
      void loadEvents(this.hass, this.calendars, 2).then((events) => {
        if (events !== this.events) this.events = events;
      });
    }
  }

  /** Alles für heute, einmal zusammengesucht – die Formen ordnen es nur an */
  private day() {
    const now = Date.now();
    const todays = this.events
      .filter((e) => {
        const start = parseDate(e.start);
        const end = parseDate(e.end);
        if (!start || !end) return false;
        // Ganztägige: läuft heute noch; sonst: beginnt heute
        return isAllDay(e) ? dayDiff(start) <= 0 && end.getTime() > now : dayDiff(start) === 0;
      })
      .slice(0, 5)
      .map((e): Entry => {
        const start = parseDate(e.start)!;
        const end = parseDate(e.end)!;
        const all = isAllDay(e);
        return { title: e.summary ?? "", time: all ? "" : fmtTime(start), from: all ? -1 : start.getHours() + start.getMinutes() / 60, to: all ? -1 : dayDiff(end) > 0 ? 24 : end.getHours() + end.getMinutes() / 60, past: !all && end.getTime() < now };
      });
    const next = this.events.find((e) => {
      const start = parseDate(e.start);
      return !!start && dayDiff(start) === 1;
    });
    const s = stateOf(this.hass, this.weather);
    const daily = (this.ctx?.forecasts.get(this.weather, "daily") ?? []) as Forecast[];
    const hourly = ((this.ctx?.forecasts.get(this.weather, "hourly") ?? []) as Forecast[]).filter((h) => new Date(h.datetime).getTime() > now - 36e5);
    const today = daily.find((f) => dayDiff(new Date(f.datetime)) === 0) ?? daily[0];
    // Erste Stunde heute (ab jetzt) mit wahrscheinlichem Regen
    const rain = hourly.find((h) => dayDiff(new Date(h.datetime)) === 0 && (h.precipitation_probability ?? 0) >= 50);
    const pp = today?.precipitation_probability;
    const cond = today?.condition ?? s?.state;
    return {
      todays,
      tomorrow: next && `${isAllDay(next) ? "" : `${fmtTime(parseDate(next.start)!)} `}${next.summary}`,
      weather: s && {
        cond,
        tone: warmth(Number(today?.temperature ?? s.attributes.temperature), s.attributes.temperature_unit),
        hi: fmtUnit(today?.temperature ?? s.attributes.temperature, 0, "°"),
        lo: today?.templow != null ? fmtUnit(today.templow, 0, "°") : "",
        rainAt: rain && fmtTime(new Date(rain.datetime)),
        note: rain
          ? t("Regen ab etwa {time} Uhr", { time: fmtTime(new Date(rain.datetime)) })
          : pp != null && pp >= 30
            ? t("Regenrisiko {n} %", { n: fmt(pp, 0) })
            : t("Trocken"),
      },
      hourly: hourly.filter((h) => dayDiff(new Date(h.datetime)) === 0),
      bins: wasteGroups(this.hass, { bins: this.options.bins, days: 2 }).flatMap((g) => g.bins.map((b) => ({ ...b, days: g.days }))),
    };
  }

  private binRows(bins: Day["bins"], when = true) {
    return bins.map(
      (b) => html`<div class="bin ${b.days <= 1 ? "soon" : ""}">${binIcon(b.name, b.color, binAct(b.days))}<span>${b.name}</span>${when ? html`<span class="d">${whenLabel(b.days)}</span>` : nothing}</div>`,
    );
  }
  private evRows(list: Entry[]) {
    return list.map((e) => html`<div class="ev ${e.past ? "past" : ""}"><span class="when num">${e.time || t("ganztags")}</span><span class="what">${e.title}</span></div>`);
  }
  private sky(w: NonNullable<Day["weather"]>, big = "hi") {
    return html`<div class="wx">
        ${iconSvg(weatherIcon(w.cond))}
        <div>
          <div class="${big} display num">${w.hi}</div>
          ${w.lo ? html`<div class="lo num">${w.lo}</div>` : nothing}
        </div>
      </div>
      <div class="cond">${weatherLabel(w.cond)}</div>
      <div class="note">${w.note}</div>`;
  }
  private caption(icon: unknown, text: string) {
    return html`<div class="ct">${icon}${text}</div>`;
  }
  private evening(bins: Day["bins"]) {
    return bins.some((b) => b.days === 1) ? html`<div class="note">${t("Heute Abend rausstellen")}</div>` : nothing;
  }

  /** Die drei Bereiche nebeneinander: Karten, Farbfelder und Papierbögen unterscheiden sich nur im Material */
  private areas(d: Day) {
    // Alle am selben Tag: der Tag steht einmal in der Überschrift
    const sameDay = d.bins.length > 0 && d.bins.every((b) => b.days === d.bins[0].days);
    return html`<div class="cols">
      <div class="col">
        ${this.caption(calendarIcon(new Date(), startsSoon(this.events)), t("Termine heute"))}
        ${d.todays.length ? this.evRows(d.todays) : html`<div class="calm">${t("Heute keine Termine")}</div>`}
        ${d.tomorrow ? html`<div class="note">${t("Morgen")}: ${d.tomorrow}</div>` : nothing}
      </div>
      ${d.weather ? html`<div class="col" style="--tone:${d.weather.tone}">${this.caption(iconSvg("sun"), t("Wetter heute"))}${this.sky(d.weather)}</div>` : nothing}
      <div class="col">
        ${this.caption(iconSvg("bin"), `${t("Müll")}${sameDay ? ` · ${whenLabel(d.bins[0].days)}` : ""}`)} ${d.bins.length ? this.binRows(d.bins, !sameDay) : html`<div class="calm">${t("Keine Abholung")}</div>`} ${this.evening(d.bins)}
      </div>
    </div>`;
  }

  /** Zeitstrahl: der Tag von links nach rechts, Termine dort, wo sie liegen, darunter das Wetter der Stunden */
  private line(d: Day) {
    const now = new Date();
    const at = now.getHours() + now.getMinutes() / 60;
    const timed = d.todays.filter((e) => e.time);
    const from = Math.min(6, Math.floor(Math.min(at, ...timed.map((e) => e.from))));
    const x = (h: number) => ((h - from) / (24 - from)) * 100;
    const step = from < 3 ? 4 : 3;
    const hours = Array.from({ length: Math.floor((24 - from) / step) + 1 }, (_, i) => from + i * step).filter((h) => h < 24);
    return html`<div class="ln">
        <div class="all">
          ${d.todays.filter((e) => !e.time).map((e) => html`<span class="tag">${e.title}</span>`)}
          ${d.todays.length ? nothing : html`<span class="calm">${t("Heute keine Termine")}</span>`}
        </div>
        ${timed.map((e) => {
          const right = x(e.from) > 58;
          const w = Math.max(1.6, x(e.to) - x(e.from));
          return html`<div class="lane ${e.past ? "past" : ""}">
            <div class="lt" style=${right ? `right:${100 - Math.min(100, x(e.from) + w)}%` : `left:${x(e.from)}%`}><span class="num">${e.time}</span> ${e.title}</div>
            <i style="left:${x(e.from)}%;width:${w}%"></i>
          </div>`;
        })}
        <div class="axis">
          <span class="nowline" style="left:${x(at)}%"><i class="beat"></i></span>
          <span class="gone" style="width:${x(at)}%"></span>
          ${hours.map((h) => {
            const f = d.hourly.find((y) => new Date(y.datetime).getHours() === h);
            return html`<div class="tk" style="left:${x(h)}%"><span class="num">${String(h).padStart(2, "0")}</span>${f ? html`<span class="tw num">${iconSvg(weatherIcon(f.condition))}${fmtUnit(f.temperature, 0, "°")}</span>` : nothing}</div>`;
          })}
        </div>
      </div>
      ${this.foot(d)}`;
  }

  private foot(d: Day) {
    return html`<div class="foot">
      ${d.weather ? html`<div class="fw">${iconSvg(weatherIcon(d.weather.cond))}<span>${weatherLabel(d.weather.cond)}, <span class="num">${[d.weather.lo, d.weather.hi].filter(Boolean).join(" – ")}</span><small>${d.weather.note}</small></span></div>` : nothing}
      ${d.bins.slice(0, 3).map((b) => html`<div class="fw">${binIcon(b.name, b.color, binAct(b.days))}<span>${b.name}<small>${whenLabel(b.days)}</small></span></div>`)}
      ${d.tomorrow ? html`<div class="fw">${calendarIcon(addDays(new Date(), 1))}<span>${d.tomorrow}<small>${t("morgen")}</small></span></div>` : nothing}
    </div>`;
  }

  /** Blatt: links das Datum groß wie auf einem Kalender, rechts alles in einer Liste mit Linien */
  private sheet(d: Day) {
    const now = new Date();
    return html`<div class="sheet">
      <div class="date">
        <div class="wd">${now.toLocaleDateString(locale(), { weekday: "long" })}</div>
        <div class="dn display num">${now.getDate()}</div>
        <div class="mo">${now.toLocaleDateString(locale(), { month: "long" })}</div>
      </div>
      ${this.ruled(d)}
    </div>`;
  }

  private ruled(d: Day) {
    const rows = this.rows(d);
    return html`<div class="rules" style="--n:${rows.length}">${rows.map((x) => html`<div class="r ${x.cls ?? ""}"><span class="rl num">${x.when}</span><span class="rt">${x.text}</span><span class="rx num">${x.extra ?? nothing}</span></div>`)}</div>`;
  }

  /** Alles des Tages als Zeilen, der Reihe nach: Termine, Regen, Tonnen, morgen */
  private rows(d: Day): Row[] {
    const live = d.todays.find((e) => e.time && !e.past);
    const rows: Row[] = d.todays.map((e) => ({ when: e.time || t("ganztags"), text: e.title, icon: iconSvg("calendar"), cls: e.past ? "past" : e === live ? "next" : "", at: e.from }));
    if (!d.todays.length) rows.push({ when: t("heute"), text: t("Heute keine Termine"), icon: iconSvg("calendar"), cls: "quiet", at: -1 });
    const w = d.weather;
    if (w) rows.push({ when: w.rainAt ?? t("heute"), text: w.rainAt ? t("Regen") : weatherLabel(w.cond), extra: [w.lo, w.hi].filter(Boolean).join(" – "), icon: iconSvg(w.rainAt ? "rain" : weatherIcon(w.cond)), cls: "sky", at: w.rainAt ? Number(w.rainAt.slice(0, 2)) : 23.8 });
    rows.sort((a, b) => a.at - b.at);
    for (const days of [...new Set(d.bins.map((b) => b.days))]) rows.push({ when: whenLabel(days), text: andList(d.bins.filter((b) => b.days === days).map((b) => b.name)), icon: iconSvg("bin"), cls: "bins", at: 24 });
    if (d.tomorrow) rows.push({ when: t("morgen"), text: d.tomorrow, icon: iconSvg("calendar"), cls: "quiet", at: 25 });
    return rows;
  }

  /** Tafel: dieselben Zeilen als Abfahrtsanzeige */
  private board(d: Day) {
    const rows = this.rows(d);
    return html`<div class="board" style="--n:${rows.length}">${rows.map((x) => html`<div class="b ${x.cls ?? ""}"><span class="bw num">${x.when}</span><span class="bi">${x.icon}</span><span class="bt">${x.text}</span><span class="bx num">${x.extra ?? nothing}</span></div>`)}</div>`;
  }

  /** Großes Feld mit dem nächsten Termin, daneben Wetter und Müll */
  private hero(d: Day) {
    const first = d.todays.find((e) => e.time && !e.past) ?? d.todays.find((e) => !e.time);
    const rest = d.todays.filter((e) => e !== first && !e.past);
    return html`<div class="hero">
      <div class="col lead">
        <div class="ct">${calendarIcon(new Date(), startsSoon(this.events))}${t("Als Nächstes")}</div>
        <div class="ht display num">${first ? first.time || t("ganztags") : t("Frei")}</div>
        <div class="hx">${first?.title ?? t("Heute keine Termine")}</div>
        <div class="rest">${this.evRows(rest)}${d.tomorrow ? html`<div class="note">${t("Morgen")}: ${d.tomorrow}</div>` : nothing}</div>
      </div>
      ${d.weather ? html`<div class="col two">${this.sky(d.weather)}</div>` : nothing}
      <div class="col three">${d.bins.length ? this.binRows(d.bins) : html`<div class="calm">${t("Keine Abholung")}</div>`} ${this.evening(d.bins)}</div>
    </div>`;
  }

  /** Speisekarte: alles auf der Mittelachse */
  private menu(d: Day) {
    const w = d.weather;
    return html`<div class="menu">
      ${d.todays.length ? d.todays.map((e) => html`<div class="mi ${e.past ? "past" : ""}"><small class="num">${e.time || t("ganztags")}</small><span>${e.title}</span></div>`) : html`<div class="mi"><span>${t("Heute keine Termine")}</span></div>`}
      <i class="orn"></i>
      ${w ? html`<div class="ml">${weatherLabel(w.cond)}, <span class="num">${[w.lo, w.hi].filter(Boolean).join(" – ")}</span> · ${w.note}</div>` : nothing}
      ${[...new Set(d.bins.map((b) => b.days))].map((days) => html`<div class="ml">${andList(d.bins.filter((b) => b.days === days).map((b) => b.name))} · ${whenLabel(days)}</div>`)}
      ${d.tomorrow ? html`<div class="ml faint">${t("Morgen")}: ${d.tomorrow}</div>` : nothing}
    </div>`;
  }

  /** Brief: der Tag in Sätzen */
  private letter(d: Day) {
    const w = d.weather;
    const word = (e: Entry) => html`<em class=${e.past ? "past" : ""}>${e.time ? html`<span class="num">${e.time}</span>\u00a0` : nothing}${e.title}</em>`;
    // Uhrzeit und Termin bleiben beim Umbruch zusammen (\u00a0)
    const join = (xs: unknown[], last = ` ${t("und")} `) => xs.map((x, i) => (i ? html`${i === xs.length - 1 ? last : ", "}${x}` : x));
    const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
    const days = [...new Set([...d.bins.map((b) => b.days), ...(d.tomorrow ? [1] : [])])].sort((a, b) => a - b);
    return html`<div class="letter">
      <p>${d.todays.length ? html`${t("Heute")}: ${join(d.todays.map(word))}.` : html`${t("Heute keine Termine")}.`}</p>
      ${w ? html`<p>${weatherLabel(w.cond)}, <span class="num">${[w.lo, w.hi].filter(Boolean).join(" – ")}</span>. ${w.note}.</p>` : nothing}
      ${days.map((n) => {
        const things = [andList(d.bins.filter((b) => b.days === n).map((b) => b.name.replace(/ /g, "\u00a0"))), n === 1 && d.tomorrow ? d.tomorrow.replace(/^(\d+[:.]\d+(?: [AP]M)?) /, "$1\u00a0") : ""].filter(Boolean);
        return html`<p>${cap(whenLabel(n))}: ${join(things.map((x) => html`<em>${x}</em>`), ", ")}.</p>`;
      })}
    </div>`;
  }

  /** Tageskreis: 24 Stunden im Rund, Termine als Bögen, der Zeiger steht auf jetzt */
  private dial(d: Day) {
    const now = new Date();
    const at = now.getHours() + now.getMinutes() / 60;
    // Mitternacht unten, Mittag oben – wie der Stand der Sonne
    const p = (h: number, r: number): [number, number] => {
      const a = ((h - 12) / 24) * 2 * Math.PI;
      return [200 + r * Math.sin(a), 200 - r * Math.cos(a)];
    };
    const f = ([x, y]: [number, number]) => `${x.toFixed(1)},${y.toFixed(1)}`;
    const bow = (a: number, b: number, r: number) => `M${f(p(a, r))}A${r},${r} 0 ${b - a > 12 ? 1 : 0} 1 ${f(p(b, r))}`;
    const w = d.weather;
    return html`<div class="round">
      <svg class="clock" viewBox="0 0 400 400" aria-hidden="true">
        <circle class="g" cx="200" cy="200" r="196" /><circle class="g" cx="200" cy="200" r="158" /><circle class="g thin" cx="200" cy="200" r="112" />
        ${Array.from({ length: 96 }, (_, i) => svg`<path class=${i % 4 ? "m" : "h"} d="M${f(p(i / 4, 196))}L${f(p(i / 4, i % 4 ? 190 : 183))}" />`)}
        ${[0, 3, 6, 9, 12, 15, 18, 21].map((h) => {
          const [x, y] = p(h, 171);
          return svg`<text x=${x} y=${y + 5.5} text-anchor="middle" class="num">${h}</text>`;
        })}
        ${d.todays.filter((e) => e.time).map((e) => svg`<path class="ev ${e.past ? "past" : ""}" d=${bow(e.from, Math.max(e.from + 0.5, e.to), 135)} />`)}
        ${w?.rainAt ? svg`<path class="wet" d=${bow(Number(w.rainAt.slice(0, 2)), Math.min(24, Number(w.rainAt.slice(0, 2)) + 2), 121)} />` : nothing}
        <path class="hand" d="M${f(p(at, 112))}L${f(p(at, 190))}" /><circle class="tip" cx=${p(at, 112)[0]} cy=${p(at, 112)[1]} r="5" />
        ${w ? svg`<svg class="mid" x="172" y="112" width="56" height="56">${iconSvg(weatherIcon(w.cond))}</svg><text class="hi display num" x="200" y="222" text-anchor="middle">${w.hi}</text><text class="sm num" x="200" y="254" text-anchor="middle">${w.lo}</text>` : nothing}
      </svg>
      ${this.ruled(d)}
    </div>`;
  }

  render() {
    const now = new Date();
    const hour = now.getHours();
    const greet = hour < 11 ? t("Guten Morgen") : hour < 18 ? t("Guten Tag") : t("Guten Abend");
    // kleine Kacheln: die drei Karten, sie brechen am besten um
    const small = this.density({ compact: [620, 380] }) === "compact";
    const form: TodayForm = small ? "cards" : formOf("today", this.ctx, this.options.form);
    this.setAttribute("form", form);
    // Kästen, Farbfelder und Bögen füllen sich mit Inhalt, statt unten leer zu bleiben
    this.grows = form === "cards" || form === "fields" || form === "layers" ? "free" : false;
    this.setAttribute("comp", compOf(this.ctx));
    const d = this.day();
    const date = now.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" });
    // Formen, die den nächsten Termin selbst groß zeigen, begrüßen nur
    const own = form === "hero" || form === "letter" || form === "dial" || form === "board";
    const head = this.options.label ?? (own ? greet : farOf(this.hass, { type: "today", options: this.options } as WidgetConfig, { events: this.events })?.text);
    return html`${this.options.label === false
        ? nothing
        : html`<div class="top"><div class="head display">${head}</div>
            <div class="sub">${own ? date : form === "sheet" ? greet : `${greet} · ${date}`}</div></div>`}
      ${form === "line" ? this.line(d) : form === "sheet" ? this.sheet(d) : form === "board" ? this.board(d) : form === "hero" ? this.hero(d) : form === "menu" ? this.menu(d) : form === "letter" ? this.letter(d) : form === "dial" ? this.dial(d) : this.areas(d)}`;
  }
}

define("af-today", AfToday);
