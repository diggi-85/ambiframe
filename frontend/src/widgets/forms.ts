// Formen: derselbe Inhalt, von jedem Stil anders gebaut – Stunden, Tage, „Jetzt“ und Tagesvorschau.
// Eine Kachel kann die Form auch selbst wählen (Studio: „Form“); ohne Angabe gilt die des Stils.
import { css, html, nothing, svg, type TemplateResult } from "lit";
import { COMPOSITION, MERGED_THEMES } from "../styles";
import { fmt, fmtUnit } from "../util";
import { t } from "../i18n";

export const HOUR_FORMS = ["curve", "columns", "pins", "fader", "table", "cells", "beads", "bubbles", "dots", "ruler", "flaps", "fields", "layers", "stars"] as const;
export const DAY_FORMS = ["bars", "menu", "columns", "cells", "board", "fields", "layers", "orbits"] as const;
export const TODAY_FORMS = ["cards", "line", "sheet", "hero", "menu", "letter", "board", "fields", "layers", "dial"] as const;
/** „rows“ = der eigene Aufbau in home.ts (Zeilen, Skalenbögen, Rahmen, Bogenfenster … je nach COMPOSITION) */
export const ROOM_FORMS = ["rows", "columns", "pins", "dots", "towers", "fader", "levels", "capsule", "bars", "ledger", "blocks", "flaps", "letter", "press", "mosaic", "glow", "baubles", "houses", "quiet"] as const;
export type RoomForm = (typeof ROOM_FORMS)[number];
export type HourForm = (typeof HOUR_FORMS)[number];
export type DayForm = (typeof DAY_FORMS)[number];
export type TodayForm = (typeof TODAY_FORMS)[number];

/** Stunden, Tage, Tagesvorschau – jede Kombination gibt es nur einmal, damit man die Stile auch ohne Farbe auseinanderhält */
export const FORMS: Record<string, [HourForm, DayForm, TodayForm]> = {
  signature: ["curve", "bars", "line"],
  ruhig: ["beads", "menu", "letter"],
  klar: ["pins", "columns", "sheet"],
  aurora: ["curve", "columns", "menu"],
  swiss: ["table", "menu", "line"],

  wohnapp: ["columns", "cells", "hero"],
  daheim: ["cells", "bars", "hero"],
  axel: ["curve", "cells", "line"],
  cockpit: ["ruler", "bars", "dial"],

  editorial: ["table", "menu", "sheet"],
  galerie: ["beads", "cells", "cards"],
  lobby: ["pins", "menu", "menu"],
  landhaus: ["curve", "menu", "letter"],
  papier: ["ruler", "menu", "sheet"],
  analog: ["columns", "menu", "letter"],
  japandi: ["beads", "columns", "menu"],
  boho: ["columns", "menu", "hero"],
  artdeco: ["ruler", "columns", "menu"],

  glass: ["curve", "bars", "cards"],
  liquid: ["cells", "columns", "line"],
  verspielt: ["bubbles", "cells", "hero"],
  bilderbuch: ["bubbles", "columns", "cards"],
  softui: ["fader", "bars", "cards"],
  saisonal: ["bubbles", "menu", "letter"],

  pixel: ["dots", "bars", "board"],
  arcade: ["columns", "bars", "cards"],
  terminal: ["columns", "menu", "board"],
  roehre: ["flaps", "bars", "board"],
  fallblatt: ["flaps", "board", "board"],
  leitsystem: ["table", "board", "board"],
  rams: ["fader", "columns", "cards"],
  bauhaus: ["columns", "columns", "hero"],

  klartext: ["table", "cells", "sheet"],
  eink: ["columns", "bars", "sheet"],
  nachtwache: ["beads", "bars", "letter"],

  farbfeld: ["fields", "fields", "fields"],
  papierschnitt: ["layers", "layers", "layers"],
  sternkarte: ["stars", "orbits", "dial"],
};
/** Räume – wer hier fehlt, hat seinen Aufbau in home.ts */
export const ROOMS: Record<string, RoomForm> = {
  ruhig: "letter",
  klar: "pins",
  aurora: "glow",
  swiss: "bars",
  daheim: "mosaic",
  axel: "levels",
  landhaus: "ledger",
  papier: "press",
  artdeco: "towers",
  liquid: "capsule",
  bilderbuch: "houses",
  saisonal: "baubles",
  pixel: "dots",
  arcade: "columns",
  terminal: "blocks",
  roehre: "flaps",
  fallblatt: "flaps",
  rams: "fader",
  eink: "columns",
  nachtwache: "quiet",
};
const KINDS = { hours: [0, HOUR_FORMS], days: [1, DAY_FORMS], today: [2, TODAY_FORMS] } as const;
type FormOf = { hours: HourForm; days: DayForm; today: TodayForm };

const idOf = (theme = ""): string => (theme.startsWith("saison") ? "saisonal" : (MERGED_THEMES[theme] ?? theme));

/** Form für diese Kachel: eigene Wahl vor Stil; nachts die leise Grundform (keine Farbflächen im Schlafzimmer) */
export const formOf = <K extends keyof FormOf>(kind: K, ctx: { theme?: string; night?: boolean } | undefined, chosen?: unknown): FormOf[K] => {
  const [i, all] = KINDS[kind];
  if ((all as readonly unknown[]).includes(chosen)) return chosen as FormOf[K];
  return (ctx?.night ? all[0] : (FORMS[idOf(ctx?.theme)]?.[i] ?? all[0])) as FormOf[K];
};

/** Räume: eigene Wahl vor Stil. Ab sechs Räumen und nachts bleibt es bei den Zeilen */
export const roomFormOf = (ctx: { theme?: string; night?: boolean } | undefined, count: number, chosen?: unknown): RoomForm => {
  if (count > 5 || ctx?.night) return "rows";
  return (ROOM_FORMS as readonly unknown[]).includes(chosen) ? (chosen as RoomForm) : (ROOMS[idOf(ctx?.theme)] ?? "rows");
};
/** Formen, die hoch wachsen (up) oder je Raum eine Zeile füllen (line) – für gemeinsames CSS */
export const roomKind = (form: RoomForm): "up" | "line" | "" =>
  ["columns", "pins", "dots", "towers", "fader"].includes(form) ? "up" : ["capsule", "bars", "ledger", "blocks", "flaps", "quiet"].includes(form) ? "line" : "";

/** Aufbau des Stils (COMPOSITION) für „Jetzt“ – nachts keiner */
export const compOf = (ctx: { theme?: string; night?: boolean } | undefined): string => (ctx?.night ? "" : (COMPOSITION[ctx?.theme ?? ""] ?? ""));

/**
 * Farbe einer Temperatur zwischen kühl und warm (v 0…1) aus den sechs Tönen heat-0 … heat-5 des Stils –
 * ohne eigene Töne eine tiefe, gedeckte Reihe, auf der helle Schrift steht.
 */
const HEAT = ["#24406b", "#1f5a66", "#48663f", "#8a6420", "#a14c22", "#8c2c2a"];
export const heat = (v: number): string => {
  const x = Math.max(0, Math.min(1, v)) * (HEAT.length - 1);
  const i = Math.min(HEAT.length - 2, Math.floor(x));
  const tone = (k: number) => `var(--af-heat-${k}, ${HEAT[k]})`;
  return `color-mix(in oklab, ${tone(i + 1)} ${Math.round((x - i) * 100)}%, ${tone(i)})`;
};

/** Farbfeld: der Ton gehört zur echten Temperatur (−5 bis 30 °C), auf der ganzen Seite derselbe */
export const warmth = (temp: number, unit?: unknown): string => heat(((unit === "°F" ? (temp - 32) / 1.8 : temp) + 5) / 35);

/** Eine Stunde, fertig gerechnet: v = Höhe zwischen der kühlsten und der wärmsten, w = die der nächsten */
export interface HourCell {
  hour: number;
  temp: number;
  pp: number;
  icon: unknown;
  v: number;
  w: number;
  tone: string;
}

/** Schmalste Zelle je Form in Bühnen-Pixeln – passt die Zahl der Stunden nicht, steht jede zweite oder dritte da */
const MIN: Partial<Record<HourForm, number>> = { table: 92, cells: 92, beads: 74, bubbles: 88, flaps: 92, fields: 74, fader: 56 };
export const hourStep = (form: HourForm, count: number, width: number): number => Math.max(1, Math.ceil(count / Math.max(2, Math.floor(width / (MIN[form] ?? 46)))));

export const hourCells = (form: HourForm, cells: HourCell[], width: number): TemplateResult => {
  const long = width / cells.length >= 66;
  return html`<div class="hrs f-${form}" style="--n:${cells.length}">
    ${cells.map(
      (c, i) => html`<div
        class="hc ${i ? "" : "on"} ${c.pp >= 30 ? "wet" : ""}"
        style="--v:${c.v.toFixed(3)};--w:${c.w.toFixed(3)};--lv:${Math.round(1 + c.v * 7)};--i:${i};--af-j:${(i / cells.length).toFixed(2)}${form === "fields" ? `;--tc:${c.tone}` : ""}"
      >
        <span class="hi">${c.icon}</span>
        <span class="hp num">${c.pp >= 30 ? `${fmt(c.pp, 0)} %` : ""}</span>
        <div class="hs"><i class="hb"></i><b class="ht display num">${fmtUnit(c.temp, 0, "°")}</b></div>
        <span class="hh num ${long ? "long" : ""}">${long ? t("{h} Uhr", { h: c.hour }) : c.hour}</span>
      </div>`,
    )}
  </div>`;
};

/** Punkte einer weichen Kurve durch alle Stunden */
const smooth = (pts: [number, number][]): string =>
  pts.slice(1).reduce((d, [x, y], i) => {
    const [px, py] = pts[i];
    const cx = (px + x) / 2;
    return `${d} C${cx},${py} ${cx},${y} ${x},${y}`;
  }, `M${pts[0]}`);

/** Papierschnitt: drei Bögen hintereinander, der vorderste folgt der Temperatur */
export const hourLayers = (cells: HourCell[], W: number, H: number): TemplateResult => {
  // vorn ein dunkler Bogen, dahinter zwei hellere: die Kante des vorderen ist die Temperatur
  const top = Math.min(100, H * 0.5);
  const bot = Math.max(top + 10, H - 46);
  const x = (i: number) => (W * (i + 0.5)) / cells.length;
  const y = (v: number) => top + (bot - top) * (1 - v);
  const line = (lift: number, flat: number): string => {
    const at = (c: HourCell) => y(0.5 + (c.v - 0.5) * flat) - lift;
    const pts = cells.map((c, i): [number, number] => [x(i), at(c)]);
    return `${smooth([[-20, pts[0][1]], ...pts, [W + 20, pts.at(-1)![1]]])} L${W + 20},${H + 20} L-20,${H + 20} Z`;
  };
  return html`<svg class="layers chart-reveal" width=${W} height=${H} viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMin meet">
    <path class="p3" d=${line(26, 0.4)} />
    <path class="p2" d=${line(13, 0.72)} />
    <path class="p1" d=${line(0, 1)} />
    ${cells.map(
      (c, i) => svg`<svg x=${x(i) - (c.pp >= 30 ? 32 : 13)} y="26" width="26" height="26" class="gi">${c.icon}</svg>
        ${c.pp >= 30 ? svg`<text class="tc" x=${x(i)} y="45">${fmt(c.pp, 0)} %</text>` : nothing}
        <text class="big" x=${x(i)} y=${y(c.v) + 30} text-anchor="middle">${fmtUnit(c.temp, 0, "°")}</text>
        <text class="t3" x=${x(i)} y="16" text-anchor="middle">${t("{h} Uhr", { h: c.hour })}</text>`,
    )}
  </svg>`;
};

/** Durchhang eines Kartenbogens an der Stelle x (0 am Scheitel, sag an den Rändern) */
const sagOf = (W: number, sag: number) => (x: number) => sag * ((x - W / 2) / (W / 2)) ** 2;
const arc = (W: number, y: number, sag: number, from = 0, to = W): string => {
  const at = sagOf(W, sag);
  return Array.from({ length: 25 }, (_, i) => {
    const x = from + ((to - from) * i) / 24;
    return `${i ? "L" : "M"}${x.toFixed(1)},${(y + at(x)).toFixed(1)}`;
  }).join(" ");
};
const STAR = "M0-11C1-3 3-1 11 0 3 1 1 3 0 11-1 3-3 1-11 0-3-1-1-3 0-11Z";

/** Sternkarte: jede Stunde ein Stern, verbunden zu einem Sternbild, darunter der Bogen mit den Stunden */
export const hourStars = (cells: HourCell[], W: number, H: number): TemplateResult => {
  const sag = Math.min(34, W * 0.045);
  const at = sagOf(W, sag);
  const x = (i: number) => 44 + (i * (W - 88)) / Math.max(1, cells.length - 1);
  const top = 44;
  const bot = H - sag - 62;
  const y = (c: HourCell, i: number) => top + (bot - top) * (1 - c.v) + at(x(i));
  const base = H - sag - 26;
  return html`<svg class="stars chart-reveal" width=${W} height=${H} viewBox="0 0 ${W} ${H}">
    ${[0, 0.5, 1].map((k) => svg`<path class="grat" d=${arc(W, top + (bot - top) * k, sag)} />`)}
    <path class="limb" d=${arc(W, base, sag)} /><path class="grat" d=${arc(W, base + 6, sag)} />
    ${Array.from({ length: (cells.length - 1) * 6 + 1 }, (_, i) => {
      const px = 44 + (i * (W - 88)) / ((cells.length - 1) * 6);
      return svg`<path class="tickline" d="M${px.toFixed(1)},${(base + at(px)).toFixed(1)}v${i % 6 ? 6 : 12}" />`;
    })}
    <polyline class="con" points=${cells.map((c, i) => `${x(i)},${y(c, i)}`).join(" ")} />
    ${cells.map((c, i) => {
      const [cx, cy] = [x(i), y(c, i)];
      return svg`<g transform="translate(${cx},${cy})">
          <circle class="void" r="9" />
          ${i ? svg`<circle class="star" r=${2.6 + c.v * 2.6} />` : svg`<path class="star now" d=${STAR} />`}
          ${c.pp >= 30 ? svg`<circle class="wetring" r="9" />` : nothing}
        </g>
        <text class="big" x=${cx} y=${cy - 16} text-anchor="middle">${fmtUnit(c.temp, 0, "°")}</text>
        ${c.pp >= 30 ? svg`<text class="tc" x=${cx} y=${cy + 28} text-anchor="middle">${fmt(c.pp, 0)} %</text>` : nothing}
        <text class="t3" x=${cx} y=${base + at(cx) + 32} text-anchor="middle">${t("{h} Uhr", { h: c.hour })}</text>`;
    })}
  </svg>`;
};

export interface DayCell {
  name: string;
  icon: unknown;
  pp: number;
  lo: number;
  hi: number;
  /** Anfang und Ende der Spanne in % der ganzen Woche */
  a: number;
  b: number;
}

/** Sternkarte: jeder Tag eine Bahn, die Spanne als kräftiger Bogen zwischen zwei Sternen */
export const dayOrbits = (days: DayCell[], W: number, H: number): TemplateResult => {
  const sag = Math.min(12, W * 0.018);
  const at = sagOf(W, sag);
  const rh = (H - sag) / days.length;
  const [x0, x1] = [Math.min(250, W * 0.36), W - 64];
  const px = (p: number) => x0 + ((x1 - x0) * p) / 100;
  return html`<svg class="stars chart-reveal" width=${W} height=${H} viewBox="0 0 ${W} ${H}">
    ${days.map((d, i) => {
      const y = rh * (i + 0.5);
      const yy = (x: number) => y + at(x);
      const [a, b] = [px(d.a), px(d.b)];
      return svg`<path class="grat" d=${arc(W, y + rh / 2, sag)} />
        <text class="name" x="0" y=${yy(30) + 7}>${d.name}</text>
        <svg class="gi" x="104" y=${yy(116) - 13} width="26" height="26">${d.icon}</svg>
        ${d.pp >= 20 ? svg`<text class="tc" x="142" y=${yy(160) + 6}>${fmt(d.pp, 0)} %</text>` : nothing}
        <path class="limb" d=${arc(W, y, sag, a, b)} />
        <circle class="void" cx=${a} cy=${yy(a)} r="6" /><circle class="star cold" cx=${a} cy=${yy(a)} r="3" />
        <circle class="void" cx=${b} cy=${yy(b)} r="8" /><circle class="star" cx=${b} cy=${yy(b)} r="5" />
        <text class="lo" x=${a - 14} y=${yy(a) + 6} text-anchor="end">${fmtUnit(d.lo, 0, "°")}</text>
        <text class="name" x=${b + 16} y=${yy(b) + 7}>${fmtUnit(d.hi, 0, "°")}</text>`;
    })}
  </svg>`;
};

export const hourStyles = css`
  :host([flow]) {
    display: flex;
    flex-direction: column;
  }
  :host([flow]) {
    padding-bottom: var(--af-open-gap, 0);
  }
  :host(:is([flow="fields"], [flow="layers"])) {
    width: auto;
    height: auto;
    padding-bottom: 0;
    margin: 0 var(--af-bleed, 0) var(--af-bleed, 0);
  }
  /* Farbfeld: die Überschrift steht auf dem Grund der Seite, nicht auf einem dritten Ton */
  :host([flow="fields"]) {
    margin-top: var(--af-bleed, 0);
    padding-top: calc(-1 * var(--af-bleed, 0px));
    background: var(--af-bg);
  }
  :host(:is([flow="fields"], [flow="layers"])) .label {
    padding-inline: calc(-1 * var(--af-bleed, 0px));
  }
  .hrs {
    flex: 1;
    min-height: 0;
    max-height: 400px;
    margin-top: 12px;
    display: grid;
    grid-template-columns: repeat(var(--n), minmax(0, 1fr));
    column-gap: var(--hg, 8px);
    container-type: size;
  }
  .hc {
    display: grid;
    grid-template-rows: 28px 20px minmax(0, 1fr) auto;
    justify-items: center;
    min-width: 0;
    min-height: 0;
    text-align: center;
    white-space: nowrap;
  }
  .hc .hi {
    font-size: 24px;
    line-height: 1;
    color: var(--af-ink-2);
  }
  .hc .hi svg {
    width: 1em;
    height: 1em;
  }
  .hc .hp {
    font-size: calc(16px * var(--af-fs, 1));
    line-height: 20px;
    color: var(--af-cold);
  }
  .hc .hh {
    margin-top: 6px;
    /* --af-hour: Stile mit breiter Schrift kleiner, sonst stößt „10 Uhr“ an „11 Uhr“ */
    font-size: calc(18px * var(--af-hour, 1) * var(--af-fs, 1));
    line-height: max(20px, 1.1em);
    /* hohe Serifen ragen unsichtbar über die Zeile – das zählt sonst als „passt nicht“ und verkleinert die Kachel */
    overflow-y: clip;
    color: var(--af-ink-3);
  }
  /* auch bei großer Schrift nie breiter als die Spalte */
  .hc .hh.long {
    font-size: calc(min(18px * var(--af-fs, 1), 100cqi / var(--n, 12) * 0.28) * var(--af-hour, 1));
  }
  .hc.on .hh {
    color: var(--af-ink);
  }
  .hs {
    /* Höhe der Stunde: nie ganz unten, oben bleibt Platz für die Zahl */
    --h: calc((100% - 28px) * (0.18 + 0.82 * var(--v)));
    position: relative;
    justify-self: stretch;
  }
  .hc .ht {
    position: absolute;
    left: -10px;
    right: -10px;
    bottom: calc(var(--h) + 4px);
    font-size: calc(20px * var(--af-fs, 1));
    font-weight: max(400, var(--af-clock-weight, 400));
    letter-spacing: 0;
    line-height: 1;
    text-shadow: none;
  }
  .hc .hb {
    position: absolute;
  }
  @media (prefers-reduced-motion: no-preference) {
    .f-columns .hb,
    .f-ruler .hb,
    .f-pins .hb {
      transform-origin: bottom;
      --af-gx: 1;
      --af-gy: var(--af-from, 0);
      animation: var(--af-bar-anim, af-grow 1.1s cubic-bezier(0.22, 0.8, 0.24, 1) both);
      animation-delay: calc(var(--af-motion-wait) + var(--af-j, 0) * 0.6s * var(--af-tempo, 1));
    }
  }

  /* Säulen */
  .f-columns .hb {
    inset: auto 0 0;
    height: var(--h);
    border-radius: var(--af-f-col-r, min(10px, var(--af-card-radius, 10px)));
    background: var(--af-f-col, color-mix(in srgb, var(--af-accent) 34%, transparent));
  }
  .f-columns .wet .hb {
    background: var(--af-f-col-wet, color-mix(in srgb, var(--af-cold) 46%, transparent));
  }
  .f-columns .on .hb {
    background: var(--af-f-col-on, var(--af-accent));
  }

  /* Stäbe: haarfein mit einem Punkt auf der Temperatur */
  .f-pins .hb {
    left: calc(50% - 0.75px);
    bottom: 0;
    width: 1.5px;
    height: calc(var(--h) - 8px);
    background: linear-gradient(var(--af-ink-2), transparent);
  }
  .f-pins .hb::before {
    content: "";
    position: absolute;
    left: -4.25px;
    top: -5px;
    width: 10px;
    height: 10px;
    border-radius: var(--af-mark-radius, 50%);
    transform: var(--af-f-pin-turn, none);
    background: var(--af-ink);
  }
  .f-pins .wet .hb::before {
    background: var(--af-cold);
  }
  .f-pins .on .hb::before {
    background: var(--af-accent);
    box-shadow: 0 0 0 6px color-mix(in srgb, var(--af-accent) 20%, transparent);
  }
  .f-pins .ht {
    bottom: calc(var(--h) + 10px);
  }

  /* Regler: eine Nut je Stunde, der Knopf steht auf der Temperatur */
  .f-fader .hs {
    margin-top: 26px;
  }
  .f-fader .hs::before {
    content: "";
    position: absolute;
    inset: 0 calc(50% - 4px);
    border-radius: 4px;
    background: var(--af-f-groove, color-mix(in srgb, var(--af-ink) 12%, var(--af-bg)));
    box-shadow: var(--af-f-groove-shadow, inset 0 1px 3px rgba(0, 0, 0, 0.55));
  }
  .f-fader .hb {
    left: calc(50% - 19px);
    bottom: calc((100% - 20px) * var(--v));
    width: 38px;
    height: 20px;
    border-radius: var(--af-f-knob-r, 5px);
    background: var(--af-f-knob, linear-gradient(color-mix(in srgb, var(--af-ink) 88%, #fff), color-mix(in srgb, var(--af-ink) 76%, #000)));
    box-shadow: var(--af-f-knob-shadow, 0 4px 8px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.4));
  }
  .f-fader .hb::before {
    content: "";
    position: absolute;
    inset: calc(50% - 1px) 6px;
    height: 2px;
    background: var(--af-bg);
  }
  .f-fader .on .hb::before {
    background: var(--af-accent);
    box-shadow: 0 0 6px var(--af-accent);
  }
  .f-fader .wet .hb::before {
    background: var(--af-cold);
  }
  .f-fader .ht {
    bottom: calc(100% + 6px);
  }

  /* Fahrplan: Spalten mit Linien, die Zahl groß */
  .f-table {
    --hg: 0px;
    max-height: 210px;
    margin-block: auto;
    padding-top: 8px;
  }
  .f-table .hc {
    grid-template: "h h" auto "t t" 1fr "i p" 28px / auto 1fr;
    justify-items: start;
    align-items: center;
    column-gap: 8px;
    padding: 2px 0 2px 14px;
    text-align: left;
    border-left: var(--af-f-rule, 1px solid var(--af-line));
  }
  .f-table .on {
    border-left-color: var(--af-accent);
  }
  .f-table .hh {
    grid-area: h;
    margin: 0;
  }
  .f-table .hi {
    grid-area: i;
  }
  .f-table .hp {
    grid-area: p;
  }
  .f-table .hs {
    grid-area: t;
    align-self: center;
  }
  .f-table .hb,
  .f-cells .hb,
  .f-flaps .hb,
  .f-fields .hb {
    display: none;
  }
  .f-table .ht {
    position: static;
    display: block;
    font-size: min(calc(100cqw / var(--n) * 0.5), 44cqh, 84px);
    font-weight: var(--af-clock-weight, 400);
    letter-spacing: var(--af-clock-track, 0);
    line-height: 1.1;
  }

  /* Kacheln: jede Stunde steht für sich */
  .f-cells {
    max-height: 230px;
  }
  .f-cells .hc {
    grid-template-rows: auto minmax(0, 1fr) auto auto;
    align-items: center;
    padding: 12px 6px 14px;
    border-radius: min(var(--af-card-radius, 16px), 20px);
    background: var(--af-f-cell, color-mix(in srgb, var(--af-ink) 7%, transparent));
    box-shadow: var(--af-f-cell-shadow, none);
  }
  .f-cells .on {
    background: var(--af-f-cell-on, var(--af-f-cell, color-mix(in srgb, var(--af-accent) 26%, transparent)));
  }
  .f-cells .hh {
    order: -1;
    margin: 0;
  }
  .f-cells .hi {
    font-size: min(40px, 26cqh);
  }
  .f-cells .hs {
    order: 1;
  }
  .f-cells .hp:empty {
    display: none;
  }
  .f-cells .ht {
    position: static;
    font-size: min(calc(100cqw / var(--n) * 0.28), 32px);
    line-height: 1.15;
  }

  /* Perlen: aufgereiht auf einem Faden, je wärmer, desto größer */
  .f-beads {
    --hg: 0px;
  }
  .f-beads .hs::before {
    content: "";
    position: absolute;
    inset: calc(64% - 0.5px) 0 auto;
    height: 1px;
    background: color-mix(in srgb, var(--af-ink) 46%, transparent);
  }
  .f-beads .on .hs::before {
    left: 50%;
  }
  .f-beads .hc:last-child .hs::before {
    right: 50%;
  }
  .f-beads .hb {
    --d: calc(12px + 20px * var(--v));
    left: calc(50% - var(--d) / 2);
    top: calc(64% - var(--d) / 2);
    box-sizing: border-box;
    width: var(--d);
    height: var(--d);
    border-radius: 50%;
    border: 1.5px solid var(--af-ink-2);
    background: var(--af-bg);
  }
  .f-beads .wet .hb {
    border-color: var(--af-cold);
    background: color-mix(in srgb, var(--af-cold) 44%, var(--af-bg));
  }
  .f-beads .on .hb {
    border-color: var(--af-accent);
    background: var(--af-accent);
  }
  .f-beads .ht {
    bottom: calc(36% + 24px);
    font-size: calc(24px * var(--af-fs, 1));
    font-weight: var(--af-clock-weight, 400);
  }

  /* Kugeln: die Zahl schwebt in ihrer Blase */
  .f-bubbles {
    --hg: 0px;
  }
  .f-bubbles .hs {
    --d: min(64px, calc(100cqw / var(--n) - 14px), 62cqh);
    --y: calc((100% - var(--d)) * var(--v));
  }
  .f-bubbles .hb {
    left: calc(50% - var(--d) / 2);
    bottom: var(--y);
    box-sizing: border-box;
    width: var(--d);
    height: var(--d);
    border-radius: var(--af-f-bubble-r, 50%);
    border: 2.5px solid color-mix(in oklab, var(--af-accent) calc(30% + 70% * var(--v)), var(--af-cold));
    background: color-mix(in oklab, color-mix(in oklab, var(--af-accent) calc(30% + 70% * var(--v)), var(--af-cold)) 34%, var(--af-bg));
  }
  .f-bubbles .ht {
    display: grid;
    place-items: center;
    height: var(--d);
    bottom: var(--y);
    font-size: calc(22px * var(--af-fs, 1));
  }

  /* Leuchtpunkte: acht Zeilen, so viele leuchten */
  .f-dots {
    --hg: 0px;
  }
  .f-dots .hs {
    margin-top: 26px;
  }
  .f-dots .hs::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, var(--dot, color-mix(in srgb, var(--af-accent) 78%, transparent)) calc(var(--lv) * 12.5%), color-mix(in srgb, var(--af-ink) 14%, transparent) 0);
    -webkit-mask: radial-gradient(circle closest-side, #000 70%, transparent 78%) 0 0 / 20% 12.5%;
    mask: radial-gradient(circle closest-side, #000 70%, transparent 78%) 0 0 / 20% 12.5%;
  }
  .f-dots .wet {
    --dot: var(--af-cold);
  }
  .f-dots .on {
    --dot: var(--af-ink);
  }
  .f-dots .ht {
    bottom: calc(100% + 5px);
  }

  /* Skala: feine Teilstriche, deren Höhe der Temperatur folgt */
  .f-ruler {
    --hg: 0px;
  }
  .f-ruler .hc {
    justify-items: start;
    text-align: left;
  }
  .f-ruler .hs {
    --p: calc(100% - 100% * (0.14 + 0.86 * var(--v)));
    --q: calc(100% - 100% * (0.14 + 0.86 * var(--w)));
    margin-top: 26px;
    border-bottom: 1px solid var(--af-ink-3);
  }
  .f-ruler .hb {
    inset: 0;
    background: repeating-linear-gradient(90deg, var(--tick, var(--af-ink-2)) 0 1.5px, transparent 1.5px calc(100% / 8));
    clip-path: polygon(0 var(--p), 100% var(--q), 100% 100%, 0 100%);
  }
  .f-ruler .wet {
    --tick: var(--af-cold);
  }
  .f-ruler .on {
    --tick: var(--af-accent);
  }
  .f-ruler .hc:last-child .hb {
    clip-path: polygon(0 var(--p), 2px var(--p), 2px 100%, 0 100%);
  }
  .f-ruler .ht {
    left: -2px;
    right: auto;
    bottom: calc(100% * (0.14 + 0.86 * var(--v)) + 5px);
  }

  /* Klappblätter: jede Stunde ein Blatt */
  .f-flaps {
    max-height: 240px;
  }
  .f-flaps .hc {
    grid-template-rows: auto 20px minmax(0, 1fr) auto;
  }
  .f-flaps .hh {
    order: -1;
    margin: 0;
  }
  .f-flaps .hi {
    order: 2;
    margin-top: 8px;
  }
  .f-flaps .hs {
    align-self: stretch;
    display: grid;
    min-height: 0;
  }
  .f-flaps .ht {
    position: relative;
    inset: auto;
    display: grid;
    place-items: center;
    border-radius: var(--af-f-flap-r, 7px);
    border: var(--af-f-flap-line, 0);
    background: var(--af-f-flap, var(--af-flap-bg, linear-gradient(180deg, #2a2b2e 50%, #1d1e21 50%)));
    color: var(--af-f-flap-ink, var(--af-flap-ink, #f4f1e8));
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.32);
    font-size: min(calc(100cqw / var(--n) * 0.4), 38cqh, 60px);
    font-weight: var(--af-clock-weight, 600);
  }
  .f-flaps .ht::after {
    content: "";
    position: absolute;
    inset: calc(50% - 1px) 0 auto;
    height: 2px;
    background: var(--af-f-flap-cut, rgba(0, 0, 0, 0.7));
  }

  /* Farbfelder: ohne Lücke, die Farbe ist die Temperatur */
  .f-fields {
    --hg: 0px;
    /* die erste Fläche beginnt am Kartenrand und ist um dieses Stück breiter, sonst fehlt ihr der Platz für „10 Uhr“ */
    --edge: max(0px, calc(-1 * var(--af-bleed, 0px) - 16px));
    grid-template-columns: calc((100% - var(--edge)) / var(--n) + var(--edge));
    grid-auto-columns: minmax(0, 1fr);
    grid-auto-flow: column;
    max-height: none;
    margin-top: 14px;
  }
  .f-fields .hc + .hc {
    padding-left: 16px;
  }
  .f-fields .hc {
    grid-template-rows: auto auto minmax(0, 1fr) auto;
    justify-items: start;
    padding: 16px 4px 18px max(16px, calc(-1 * var(--af-bleed, 0px)));
    text-align: left;
    background: var(--tc);
    color: var(--af-heat-ink, #fff8ec);
  }
  .f-fields .hc :is(.hi, .hh, .hp, .ht) {
    color: inherit;
  }
  .f-fields .hs {
    align-self: end;
  }
  .f-fields .ht {
    position: static;
    font-size: min(calc(100cqw / var(--n) * 0.42), 56px);
    font-weight: var(--af-clock-weight, 500);
  }

  /* Papierlagen und Sternbild: Zeichnungen */
  svg.layers,
  svg.stars {
    display: block;
    margin-top: 10px;
    overflow: visible;
  }
  svg.layers {
    /* der vorderste Bogen reicht bis zum Kartenrand */
    flex: 1 0 auto;
    margin-top: 8px;
    overflow: hidden;
    background: linear-gradient(transparent 85%, var(--af-paper-2, transparent) 0);
  }
  svg.layers .big {
    fill: var(--af-paper-ink, var(--af-ink));
  }
  svg:is(.layers, .stars) .gi {
    font-size: 26px;
    color: var(--af-ink-2);
  }
  svg:is(.layers, .stars) text {
    font-family: var(--af-sans);
  }
  svg:is(.layers, .stars) :is(.big, .name) {
    fill: var(--af-ink);
    font-size: calc(22px * var(--af-fs, 1));
  }
  svg:is(.layers, .stars) .lo {
    fill: var(--af-ink-3);
    font-size: calc(18px * var(--af-fs, 1));
  }
  svg.layers path {
    filter: drop-shadow(0 -3px 5px rgba(0, 0, 0, var(--af-paper-depth, 0.34)));
  }
  svg.layers .p3 {
    fill: var(--af-paper-hole, color-mix(in srgb, var(--af-accent) 62%, var(--af-bg)));
  }
  svg.layers .p2 {
    fill: var(--af-paper-3, color-mix(in srgb, var(--af-accent) 38%, var(--af-bg)));
  }
  svg.layers .p1 {
    fill: var(--af-paper-2, color-mix(in srgb, var(--af-accent) 14%, var(--af-bg)));
  }
  svg.stars :is(.grat, .limb, .con, .tickline, .wetring) {
    fill: none;
    stroke: var(--af-ink-3);
    stroke-width: 0.8;
  }
  svg.stars .grat {
    stroke: color-mix(in srgb, var(--af-ink) 24%, transparent);
  }
  svg.stars .limb {
    stroke: var(--af-accent);
    stroke-width: 1.8;
  }
  svg.stars .con {
    stroke: var(--af-ink-2);
    stroke-dasharray: 5 5;
  }
  svg.stars .void {
    fill: var(--af-bg);
  }
  svg.stars .star {
    fill: var(--af-ink);
  }
  svg.stars .star.cold {
    fill: var(--af-cold);
  }
  svg.stars .now {
    fill: var(--af-accent);
  }
  svg.stars .wetring {
    stroke: var(--af-cold);
    stroke-width: 1.4;
  }
`;

export const dayStyles = css`
  /* Karte zum Lesen: Name, Punktlinie, Werte */
  .days.f-menu .day {
    grid-template-columns: auto 28px minmax(24px, 1fr) auto auto auto;
    column-gap: 14px;
    height: calc(52px * var(--af-dense, 1));
    border-top: 0;
    font-size: calc(24px * var(--af-fs, 1));
  }
  .days.f-menu .day > :is(.nm, .hi) {
    font-family: var(--af-display);
  }
  .days.f-menu .bar {
    align-self: end;
    height: 0;
    margin-bottom: calc(19px * var(--af-dense, 1));
    border-bottom: var(--af-f-leader, 2px dotted var(--af-ink-3));
    border-radius: 0;
    background: none;
    -webkit-mask: none;
    mask: none;
  }
  .days.f-menu .bar > i,
  .days.f-cells .bar,
  .days.f-board .bar,
  .days.f-fields .bar {
    display: none;
  }
  .days.f-menu .pp {
    order: 1;
  }
  .days.f-menu .hi {
    order: 2;
  }
  .days.f-menu .lo {
    order: 3;
    min-width: 2.1em;
    font-size: calc(20px * var(--af-fs, 1));
  }

  /* nebeneinander: Säulen, Kacheln, Farbfelder */
  .days:is(.f-columns, .f-cells, .f-fields) {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: 10px;
  }
  .days:is(.f-columns, .f-cells, .f-fields) .day {
    height: auto;
    min-height: 0;
    border-top: 0;
    justify-items: center;
    text-align: center;
    grid-template-columns: 1fr;
    row-gap: 4px;
  }
  .days:is(.f-columns, .f-cells) .lo {
    text-align: center;
  }
  .days.f-columns {
    max-height: 420px;
  }
  .days.f-columns .day {
    grid-template-rows: auto auto 22px auto minmax(40px, 1fr) auto;
  }
  .days.f-columns .hi {
    order: 1;
    font-size: calc(24px * var(--af-fs, 1));
  }
  .days.f-columns .bar {
    order: 2;
    width: var(--af-f-vb, max(8px, var(--af-bar-h, 8px)));
    height: 100%;
    -webkit-mask: none;
    mask: none;
  }
  .days.f-columns .bar > i {
    left: 0 !important;
    right: 0 !important;
    top: calc(100% - var(--b));
    bottom: var(--a);
    background: var(--af-f-vfill, linear-gradient(var(--af-accent), var(--af-cold)));
    transform-origin: bottom;
    --af-gx: 1;
    --af-gy: var(--af-from, 0);
  }
  .days.f-columns .lo {
    order: 3;
  }
  .days.f-cells {
    max-height: 280px;
  }
  .days.f-cells .day {
    grid-template-rows: auto minmax(0, 1fr) auto auto 20px;
    padding: 16px 6px 12px;
    border-radius: min(var(--af-card-radius, 16px), 22px);
    background: var(--af-f-cell, color-mix(in srgb, var(--af-ink) 7%, transparent));
    box-shadow: var(--af-f-cell-shadow, none);
    border: var(--af-f-cell-line, 0);
  }
  .days.f-cells .day :is(.ic, svg) {
    width: 44px;
    height: 44px;
    font-size: 44px;
    align-self: center;
  }
  .days.f-cells .hi {
    order: 1;
    font-family: var(--af-display);
    font-size: calc(32px * var(--af-fs, 1));
    font-weight: max(400, var(--af-clock-weight, 400));
    line-height: 1.1;
  }
  .days.f-cells .lo {
    order: 2;
  }
  .days.f-cells .pp {
    order: 3;
    line-height: 20px;
  }

  /* Tafel: Zeilen aus Blech, Werte auf eigenen Blättern */
  .days.f-board {
    display: grid;
    gap: 6px;
  }
  .days.f-board .day {
    grid-template-columns: minmax(0, 1fr) 34px 64px 74px 74px;
    height: calc(48px * var(--af-dense, 1));
    padding: 0 6px 0 18px;
    border-top: 0;
    border-radius: 5px;
    background: var(--af-f-row, color-mix(in srgb, var(--af-ink) 7%, transparent));
    font-size: calc(22px * var(--af-fs, 1));
    font-weight: 600;
  }
  .days.f-board .day > :is(.lo, .hi) {
    display: grid;
    place-items: center;
    height: calc(100% - 10px);
    border-radius: 4px;
    text-align: center;
    background: var(--af-f-plate-lo, var(--af-flap-bg, rgba(0, 0, 0, 0.3)));
    color: var(--af-f-plate-lo-ink, var(--af-flap-ink, inherit));
  }
  .days.f-board .day > .hi {
    background: var(--af-f-plate-hi, var(--af-accent));
    color: var(--af-f-plate-hi-ink, var(--af-bg));
  }

  /* Farbfelder: oben der Tag, unten die Nacht */
  .days.f-fields {
    gap: 0;
    margin: 14px 0 0;
  }
  .days.f-fields .day {
    grid-template: "n n" auto "s p" 34px "t t" auto ". ." 1fr "m m" auto / auto 1fr;
    justify-items: start;
    align-items: center;
    column-gap: 10px;
    padding: 18px 6px 18px max(18px, calc(-1 * var(--af-bleed, 0px)));
    text-align: left;
    background: linear-gradient(var(--th) 62%, var(--tl) 0);
    color: var(--af-heat-ink, #fff8ec);
  }
  .days.f-fields .day + .day {
    padding-left: 18px;
  }
  .days.f-fields .day > * {
    grid-area: s;
    color: inherit !important;
  }
  .days.f-fields .nm {
    grid-area: n;
  }
  .days.f-fields .pp {
    grid-area: p;
  }
  .days.f-fields .hi {
    grid-area: t;
    font-size: calc(44px * var(--af-fs, 1));
    font-weight: var(--af-clock-weight, 500);
    line-height: 1.1;
  }
  .days.f-fields .lo {
    grid-area: m;
    font-size: calc(24px * var(--af-fs, 1));
  }

  /* Papierlagen: jeder Tag ein Streifen, die Spanne ausgeschnitten */
  .days.f-layers {
    flex: 1;
    display: flex;
    flex-direction: column;
    margin-top: 16px;
  }
  .days.f-layers .day {
    position: relative;
    /* zu wenig Platz: alle Streifen werden gleich schmaler, statt dass der letzte angeschnitten ist */
    height: auto;
    min-height: 0;
    flex: 0 1 calc(52px * var(--af-dense, 1));
    margin-top: -2px;
    padding: 0 20px;
    border-top: 0;
    border-radius: 14px 14px 0 0;
    background: color-mix(in srgb, var(--af-paper-2, var(--af-accent)) calc(var(--k) * 100%), var(--af-paper-1, var(--af-bg)));
    box-shadow: 0 -3px 7px rgba(0, 0, 0, var(--af-paper-depth, 0.34));
  }
  .days.f-layers .day:last-child {
    flex-grow: 1;
  }
  .days.f-layers .bar {
    height: 14px;
    border-radius: 99px;
    -webkit-mask: none;
    mask: none;
    background: color-mix(in srgb, #000 10%, transparent);
  }
  .days.f-layers .bar > i {
    border-radius: 99px;
    background: var(--af-paper-hole, var(--af-accent));
    box-shadow: inset 0 3px 4px rgba(0, 0, 0, 0.45), 0 1px 0 rgba(255, 255, 255, 0.25);
  }
`;

/** „Jetzt“ (Wetter) im Aufbau des Stils – dieselben Motive wie in der Fernansicht (important.ts), in Kachelgröße */
export const nowStyles = css`
  :host([now]) {
    container-type: size;
  }
  :host([now]) .now {
    box-sizing: border-box;
    height: 100%;
  }
  /* Mitte: Formen und Zierlinien */
  :host(:is([now="axis"], [now="neon"], [now="lens"], [now="enso"], [now="arch"], [now="well"], [now="cut"], [now="frame"], [now="dial"], [now="paper"], [now="chart"])) .now {
    display: grid;
    justify-items: center;
    align-content: center;
    text-align: center;
  }
  :host([now="axis"]) .now .cond::before {
    content: "";
    display: block;
    width: min(220px, 70cqw);
    height: 9px;
    margin: 0 auto 22px;
    background: var(--af-axis-rule, linear-gradient(90deg, transparent, var(--af-ink-3), transparent) 50% 50% / 100% 1px no-repeat);
  }
  /* Zahl in der Form des Stils */
  :host(:is([now="enso"], [now="arch"], [now="well"], [now="cut"], [now="frame"], [now="dial"], [now="paper"], [now="chart"])) .now {
    --d: min(92cqw, 50cqh);
  }
  :host(:is([now="enso"], [now="arch"], [now="well"], [now="cut"], [now="frame"], [now="dial"], [now="paper"], [now="chart"])) .now > .ic {
    order: 1;
    margin-top: 20px;
    font-size: 54px;
  }
  :host(:is([now="enso"], [now="arch"], [now="well"], [now="cut"], [now="frame"], [now="dial"], [now="paper"], [now="chart"])) .now > :is(.cond, .range, .meta) {
    order: 2;
    margin-top: 12px;
  }
  :host(:is([now="enso"], [now="arch"], [now="well"], [now="cut"], [now="frame"], [now="dial"], [now="paper"], [now="chart"])) .now .temp {
    position: relative;
    display: grid;
    place-items: center;
    width: var(--d);
    height: var(--d);
    margin: 0;
    padding: 0.06em 0 0 0.12em;
    font-size: calc(var(--d) * 0.42 * min(1, 3 / var(--c, 3)));
  }
  :host([now="enso"]) .now .temp::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--af-ink);
    opacity: 0.82;
    -webkit-mask: var(--enso) center / contain no-repeat;
    mask: var(--enso) center / contain no-repeat;
  }
  :host([now="arch"]) .now .temp {
    width: calc(var(--d) * 0.86);
    height: calc(var(--d) * 1.06);
    border-radius: 999px 999px 12px 12px;
    background: linear-gradient(170deg, var(--af-accent) 30%, color-mix(in srgb, var(--af-accent) 82%, #3a1c10));
    color: var(--af-bg);
    text-shadow: none;
  }
  :host([now="arch"]) .now .temp::before {
    content: "";
    position: absolute;
    inset: 10px;
    border: 1px solid color-mix(in srgb, var(--af-bg) 55%, transparent);
    border-radius: 999px 999px 5px 5px;
  }
  :host([now="well"]) .now .temp {
    border-radius: 50%;
    background: var(--af-bg);
    box-shadow: inset 12px 12px 26px var(--af-well-dark, rgba(0, 0, 0, 0.4)), inset -12px -12px 26px var(--af-well-light, rgba(255, 255, 255, 0.07));
  }
  :host([now="cut"]) .now .temp {
    border-radius: 56% 44% 48% 52% / 50% 56% 44% 50%;
    background: var(--af-accent);
    color: var(--af-card);
    text-shadow: none;
    box-shadow: 0 14px 22px -10px rgba(0, 0, 0, 0.45);
  }
  :host([now="frame"]) .now .temp {
    box-sizing: border-box;
    border: 4px solid color-mix(in srgb, var(--af-ink) 72%, var(--af-bg));
    background: color-mix(in srgb, var(--af-ink) 5%, var(--af-bg));
    box-shadow: inset 0 0 0 calc(var(--d) * 0.1) color-mix(in srgb, #fff 12%, var(--af-bg)), inset 0 0 0 calc(var(--d) * 0.1 + 1px) var(--af-ink-3), 0 26px 24px -20px rgba(0, 0, 0, 0.55);
    font-size: calc(var(--d) * 0.36 * min(1, 3 / var(--c, 3)));
  }
  :host([now="frame"]) .now .cond {
    padding: 10px 18px 12px;
    border: 1px solid var(--af-line);
    background: color-mix(in srgb, #fff 6%, var(--af-bg));
    font-size: 26px;
  }
  /* Teilkreis: Cockpit offen wie ein Tacho, Sternkarte geschlossen und haarfein */
  :host(:is([now="dial"], [now="chart"])) .now .temp::before,
  :host(:is([now="dial"], [now="chart"])) .now .temp::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
  }
  :host([now="dial"]) .now .temp::before {
    background: repeating-conic-gradient(from 239.6deg, var(--af-ink) 0 1deg, transparent 1deg 24deg), repeating-conic-gradient(from 239.7deg, var(--af-ink-3) 0 0.6deg, transparent 0.6deg 4.8deg);
    -webkit-mask: radial-gradient(closest-side, transparent 88%, #000 88.6% 99%, transparent), conic-gradient(from 240deg, #000 241deg, transparent 0);
    -webkit-mask-composite: source-in;
    mask: radial-gradient(closest-side, transparent 88%, #000 88.6% 99%, transparent), conic-gradient(from 240deg, #000 241deg, transparent 0);
    mask-composite: intersect;
  }
  :host([now="dial"]) .now .temp::after {
    inset: 8%;
    background: conic-gradient(from 240deg, transparent, var(--af-accent) 120deg, transparent 240deg);
    -webkit-mask: radial-gradient(closest-side, transparent 97%, #000 97.6%);
    mask: radial-gradient(closest-side, transparent 97%, #000 97.6%);
  }
  :host([now="chart"]) .now .temp::before {
    background: repeating-conic-gradient(from -0.4deg, var(--af-accent) 0 0.8deg, transparent 0.8deg 30deg), repeating-conic-gradient(from -0.25deg, var(--af-ink-3) 0 0.5deg, transparent 0.5deg 3deg);
    -webkit-mask: radial-gradient(closest-side, transparent 90%, #000 90.6% 99%, transparent);
    mask: radial-gradient(closest-side, transparent 90%, #000 90.6% 99%, transparent);
  }
  :host([now="chart"]) .now .temp::after {
    inset: 5%;
    border: 1px solid var(--af-ink-3);
    /* innerer Kreis als Verlauf statt mit gefülltem Rand – auf Fotos bliebe der als dicker Ring stehen */
    background: radial-gradient(closest-side, transparent calc(87.8% - 1px), color-mix(in srgb, var(--af-ink) 22%, transparent) calc(87.8% - 0.4px) calc(87.8% + 0.4px), transparent calc(87.8% + 1px));
    z-index: -1;
  }
  /* Papierschnitt: die Zahl liegt im ausgeschnittenen Rund, darunter das nächste Blatt */
  :host([now="paper"]) .now .temp {
    border-radius: 50%;
    background: var(--af-paper-3);
    box-shadow: inset 0 10px 16px rgba(0, 0, 0, calc(var(--af-paper-depth, 0.3) * 1.3)), inset 0 0 0 calc(var(--d) * 0.055) var(--af-paper-2), inset 0 14px 22px calc(var(--d) * 0.05) rgba(0, 0, 0, var(--af-paper-depth, 0.3)), 0 1px 0 rgba(255, 255, 255, 0.2);
  }

  /* Riesenzahl am Fuß */
  :host(:is([now="poster"], [now="split"], [now="low"], [now="field"])) .now {
    display: flex;
    flex-direction: column;
  }
  :host(:is([now="poster"], [now="split"], [now="low"], [now="field"])) .now .temp {
    order: 5;
    margin-top: auto;
    font-size: min(calc(96cqw / ((var(--c, 3) - 1) * var(--dw, 0.6) + 0.42)), 46cqh);
    line-height: 0.8;
    padding-bottom: 0.03em;
  }
  :host([now="poster"]) .now {
    padding-top: 18px;
    border-top: 6px solid var(--af-ink);
  }
  :host(:is([now="poster"], [now="field"])) .now .cond {
    font-size: 38px;
    font-weight: 700;
    line-height: 1.05;
    letter-spacing: -0.02em;
  }
  :host([now="field"]) .now .cond {
    font-weight: 500;
  }
  :host([now="split"]) {
    --dw: 0.52;
  }

  /* Druck: Schlagzeile zuerst, die Zahl darunter */
  :host(:is([now="print"], [now="mast"])) .now {
    display: flex;
    flex-direction: column;
  }
  :host(:is([now="print"], [now="mast"])) .now > .ic {
    order: 3;
    margin-top: auto;
  }
  :host(:is([now="print"], [now="mast"])) .now .cond {
    order: -2;
    margin: 0;
    padding: 18px 0 20px;
    border-top: 2px solid var(--af-ink);
    font-family: var(--af-display);
    font-size: 54px;
    line-height: 1;
  }
  :host([now="mast"]) .now .cond {
    border-top: 5px double var(--af-ink);
    border-bottom: 1px solid var(--af-ink);
    text-align: center;
    font-size: 44px;
  }
  :host([now="print"]) .now .temp {
    margin-top: 0;
    font-size: 210px;
    line-height: 0.82;
  }
  :host([now="mast"]) .now .temp {
    margin: 26px auto 0;
  }
  :host([now="mast"]) .now .range {
    text-align: center;
  }
  :host(:is([now="print"], [now="mast"])) .now .meta {
    order: 4;
    margin-top: 14px;
    padding-top: 14px;
    border-top: 1px solid var(--af-ink-3);
  }

  /* Farbfläche über die ganze Kachel */
  :host(:is([now="bento"], [now="slab"], [now="block"], [now="sign"], [now="field"])) {
    --pad: var(--af-card-pad, 28px);
    width: auto;
    height: auto;
    margin: var(--af-bleed, 0);
    padding: var(--pad);
    border-radius: var(--af-card-radius, 0);
    position: relative;
    overflow: hidden;
    background: var(--fill);
  }
  :host(:is([now="bento"], [now="slab"], [now="block"], [now="sign"])) .now {
    --af-ink: var(--on-fill, var(--af-on-accent, #fff));
    --af-ink-2: color-mix(in srgb, var(--on-fill, var(--af-on-accent, #fff)) 88%, transparent);
    --af-ink-3: color-mix(in srgb, var(--on-fill, var(--af-on-accent, #fff)) 78%, transparent);
    --af-accent: var(--on-fill, var(--af-on-accent, #fff));
    --af-lead: var(--on-fill, var(--af-on-accent, #fff));
    position: relative;
    display: flex;
    flex-direction: column;
    color: var(--on-fill, var(--af-on-accent, #fff));
  }
  :host(:is([now="bento"], [now="slab"], [now="block"], [now="sign"])) .now .meta {
    margin-top: auto;
  }
  :host([now="field"]) {
    --fill: var(--tone);
  }
  :host([now="bento"]) {
    --fill: linear-gradient(165deg, color-mix(in srgb, var(--af-accent) 86%, #06122e), color-mix(in srgb, var(--af-accent) 58%, #06122e));
  }
  :host([now="slab"]) {
    --fill: color-mix(in srgb, var(--af-accent) 84%, #20100a);
    --on-fill: var(--af-on-accent, #fbf6ea);
  }
  :host([now="slab"])::before {
    content: "";
    position: absolute;
    inset: 12px;
    border: 1px solid color-mix(in srgb, #fbf6ea 50%, transparent);
  }
  :host([now="block"]) {
    --fill: var(--af-f-lead, #c23a27);
    --on-fill: #fbf3e2;
  }
  :host([now="block"])::before {
    content: "";
    position: absolute;
    right: -24%;
    bottom: -14%;
    width: 86%;
    aspect-ratio: 1;
    border-radius: 50%;
    background: var(--af-f-disc, #1f3f78);
  }
  :host([now="block"]) .now .temp {
    font-size: 200px;
  }
  :host([now="sign"]) {
    --fill: var(--af-f-sign, #ffc400);
    --on-fill: #141414;
  }
  :host([now="sign"]) .now .temp {
    padding: 0;
    background: none;
    box-shadow: none;
    color: inherit;
  }
  :host([now="sign"]) .now > .ic {
    box-sizing: border-box;
    width: 1.5em;
    height: 1.5em;
    padding: 0.2em;
    border-radius: 10px;
    background: #141414;
    color: var(--af-f-sign, #ffc400);
    --af-accent: var(--af-f-sign, #ffc400);
    --af-ink: var(--af-f-sign, #ffc400);
    --af-ink-2: var(--af-f-sign, #ffc400);
  }

  /* Verspielt: die Zahl in einer dicken Pille */
  :host([now="pill"]) .now .temp {
    padding: 0.08em 0.3em 0.12em 0.34em;
    border-radius: 999px;
    background: linear-gradient(165deg, var(--af-accent) 30%, color-mix(in srgb, var(--af-accent) 88%, #5a1030));
    color: var(--af-pill-ink, #2a1b3d);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 22px 36px -20px var(--af-accent);
    font-size: min(150px, 46cqw);
  }
  /* Gerätefront: der Rest der Fläche ist Lautsprecher */
  :host([now="device"]) .now {
    display: flex;
    flex-direction: column;
  }
  :host([now="device"]) .now::after {
    content: "";
    flex: 1;
    min-height: 0;
    margin-top: 26px;
    background: radial-gradient(circle closest-side, color-mix(in srgb, var(--af-ink) 34%, var(--af-bg)) 0 56%, transparent 66%) 0 0 / 13px 13px;
  }
`;

/** Räume (home.ts): dieselben Teile (.n Name, .v Wert, .s Notiz, .scale mit --p = Lage zwischen kalt 0 und warm 100), je Form anders gestellt */
export const roomStyles = css`
  :host([form]) .grid {
    --rh: calc((100cqh - var(--adv, 0px)) / var(--rows, 1));
    --hot: var(--af-accent);
    min-height: calc(100% - var(--adv, 0px));
    padding: 0;
    gap: 20px;
    align-content: stretch;
    grid-auto-rows: 1fr;
  }
  /* die Zeile „Lüften: …“ nimmt den Räumen oben Platz weg */
  :host([form]) .advice {
    height: 32px;
    margin-bottom: 24px;
    white-space: nowrap;
  }
  :host([form]) .advice + .grid {
    --adv: 56px;
  }
  /* auf Flächen in der Farbe der Temperatur bleibt die Zahl in Schriftfarbe */
  :host(:is([form="levels"], [form="capsule"], [form="glow"], [form="baubles"])) .v {
    color: var(--af-ink);
  }
  :host([form]) .cold {
    --hot: var(--af-cold);
  }
  :host([form]) .warm {
    --hot: var(--af-alert);
  }
  :host([form]) .grid > div {
    position: relative;
    box-sizing: border-box;
    min-height: 0;
  }
  :host([form]) .n {
    color: var(--af-ink);
    font-size: calc(clamp(20px, min(var(--rh) * 0.08, 12cqi), 32px) * var(--af-fs, 1));
    line-height: 1.2;
    min-height: var(--nh, 0);
    overflow-wrap: break-word;
    hyphens: auto;
  }
  /* auf farbigen Flächen steht der Hinweis (lüften, zu trocken) in Schriftfarbe */
  :host(:is([form="mosaic"], [form="levels"], [form="capsule"])) .adv {
    color: inherit;
  }
  :host([form]) .s {
    margin-top: 6px;
    font-size: calc(clamp(18px, min(max(22px, var(--rh) * 0.05), 9cqi), 24px) * var(--af-fs, 1));
  }
  :host([form]) .v {
    margin: 0;
  }
  :host([form]) .scale i {
    display: none;
  }

  /* Brief: ein laufender Satz */
  :host([form="letter"]) .grid {
    display: block;
    align-self: center;
    min-height: 0;
    margin-block: auto;
    font-size: min(calc((100cqh - var(--adv, 0px)) / (var(--count) * 1.9)), 10.5cqi, 92px);
    line-height: 1.34;
  }
  :host([form="letter"]) .grid > div {
    display: inline;
    container-type: normal;
  }
  :host([form="letter"]) :is(.n, .v) {
    display: inline;
    font-family: var(--af-display);
    font-size: 1em;
    line-height: inherit;
    letter-spacing: var(--af-clock-track, 0);
  }
  :host([form="letter"]) .n {
    white-space: nowrap;
    color: var(--af-ink-2);
  }
  :host([form="letter"]) .v {
    padding-bottom: 0.02em;
    border-bottom: 2px solid var(--hot);
  }
  :host([form="letter"]) .s {
    display: inline;
    margin: 0 1em 0 0.5em;
    font-size: calc(22px * var(--af-fs, 1));
  }

  /* Säulen aller Art: die Höhe ist die Temperatur, der Wert steht darauf */
  :host([up]) .grid > div {
    display: grid;
    grid-template: "x" minmax(0, 1fr) "n" auto "s" auto / minmax(0, 1fr);
    --up: calc(var(--rh) * (0.13 + var(--p, 50) * 0.0045));
  }
  :host([up]) .n {
    grid-area: n;
    margin-top: 16px;
  }
  :host([up]) .s {
    grid-area: s;
  }
  :host([up]) .v {
    grid-area: x;
    align-self: end;
    margin-bottom: calc(var(--up) + 14px);
    font-size: min(calc(var(--rh) * 0.22), 124px, calc(34cqi * var(--af-wide, 1)));
  }
  :host([up]) .scale {
    grid-area: x;
    display: block;
    align-self: end;
    position: relative;
    height: var(--up);
    background: var(--af-f-col, color-mix(in srgb, var(--hot) 62%, var(--af-bg)));
    border-radius: var(--af-f-col-r, 10px 10px 3px 3px);
  }
  :host([up]) .scale::before {
    display: none;
  }
  :host([up]) .top .scale {
    background: var(--af-f-col-on, var(--af-f-col, var(--hot)));
  }
  :host([form="columns"]) .grid {
    gap: 28px;
  }
  /* Klar: haarfeine Stäbe mit einem Punkt */
  :host([form="pins"]) .scale,
  :host([form="pins"]) .top .scale {
    width: 2px;
    border-radius: 0;
    background: linear-gradient(var(--af-ink), color-mix(in srgb, var(--af-ink) 22%, transparent));
  }
  :host([form="pins"]) .scale::before {
    display: block;
    content: "";
    inset: -5px auto auto -5px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--hot);
    opacity: 1;
  }
  :host([form="pins"]) .v {
    margin: 0 0 calc(var(--up) - 0.62em) 22px;
  }
  /* Pixel: Leuchtpunkte */
  :host([form="dots"]) .scale,
  :host([form="dots"]) .top .scale {
    height: calc(100% - 1.2 * min(var(--rh) * 0.2, 116px, 33cqi * var(--af-wide, 1)));
    border-radius: 0;
    background: linear-gradient(to top, var(--hot) calc((0.16 + var(--p, 50) * 0.0084) * 100%), color-mix(in srgb, var(--af-ink) 14%, transparent) 0);
    -webkit-mask: radial-gradient(circle closest-side, #000 72%, transparent 80%) 0 100% / 16px 16px;
    mask: radial-gradient(circle closest-side, #000 72%, transparent 80%) 0 100% / 16px 16px;
  }
  :host([form="dots"]) .v {
    align-self: start;
    margin: 0;
  }
  /* Art déco: abgestufte Türme mit feinen Rillen */
  :host([form="towers"]) .grid {
    text-align: center;
    gap: 32px;
  }
  :host([form="towers"]) .scale,
  :host([form="towers"]) .top .scale {
    border-radius: 0;
    background: repeating-linear-gradient(90deg, transparent 0 calc(5% - 2px), color-mix(in srgb, var(--hot) 88%, transparent) calc(5% - 2px) 5%) 1px 0, linear-gradient(color-mix(in srgb, var(--hot) 42%, transparent), transparent);
    clip-path: polygon(0 100%, 0 44px, 14% 44px, 14% 26px, 28% 26px, 28% 12px, 42% 12px, 42% 0, 58% 0, 58% 12px, 72% 12px, 72% 26px, 86% 26px, 86% 44px, 100% 44px, 100% 100%);
  }
  /* Rams: Schieberegler mit Teilstrichen */
  :host([form="fader"]) .grid > div {
    grid-template: "x v" minmax(0, 1fr) "n n" auto "s s" auto / 74px minmax(0, 1fr);
  }
  :host([form="fader"]) .v {
    grid-area: v;
    align-self: center;
    margin: 0;
    font-size: min(calc(var(--rh) * 0.22), 104px, calc(24cqi * var(--af-wide, 1)));
  }
  :host([form="fader"]) .scale,
  :host([form="fader"]) .top .scale {
    width: 60px;
    height: 100%;
    border-radius: 0;
    background: linear-gradient(90deg, transparent 26px, #0b0b0a 26px 34px, transparent 34px), repeating-linear-gradient(to top, var(--af-ink-3) 0 1px, transparent 1px 10%);
  }
  :host([form="fader"]) .scale i {
    display: block;
    top: auto;
    left: 6px;
    bottom: calc((100% - 26px) * var(--p, 50) / 100);
    width: 48px;
    height: 26px;
    margin: 0;
    border-radius: var(--af-f-knob-r, 5px);
    background: linear-gradient(transparent calc(50% - 1px), var(--hot) 0 calc(50% + 2px), transparent 0), var(--af-f-knob, linear-gradient(#f2f0ea, #c9c6bd));
    box-shadow: 0 5px 10px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.5);
  }

  /* Axel: hohe Gefäße, gefüllt bis zur Temperatur */
  :host([form="levels"]) .grid > div,
  :host([form="capsule"]) .grid > div {
    overflow: hidden;
    border-radius: calc(var(--af-card-radius, 20px) * 0.7);
    background: color-mix(in srgb, var(--af-ink) 7%, transparent);
  }
  :host([form="levels"]) .grid > div {
    display: flex;
    flex-direction: column;
    padding: 24px;
  }
  :host([form="levels"]) .v {
    position: relative;
    order: 3;
    margin-top: auto;
    font-size: min(calc(var(--rh) * 0.24), 120px, calc(33cqi * var(--af-wide, 1)));
  }
  :host([form="levels"]) :is(.n, .s) {
    position: relative;
  }
  :host([form="levels"]) .scale {
    display: block;
    position: absolute;
    inset: auto 0 0;
    height: calc(18% + var(--p, 50) * 0.7%);
    background: linear-gradient(color-mix(in srgb, var(--hot) 46%, transparent), color-mix(in srgb, var(--hot) 14%, transparent));
    border-top: 2px solid var(--hot);
  }
  :host([form="levels"]) .scale::before,
  :host([form="capsule"]) .scale::before {
    display: none;
  }

  /* Zeilen */
  :host([line]) .grid {
    --rh: calc((100cqh - var(--adv, 0px)) / var(--count, 3));
    grid-template-columns: minmax(0, 1fr) !important;
    gap: 16px;
  }
  :host([line]) .grid > div {
    display: grid;
    grid-template: "n v" auto "s v" auto / minmax(0, 1fr) auto;
    align-content: center;
    column-gap: 24px;
  }
  :host([line]) .n {
    min-height: 0;
    grid-area: n;
    font-size: calc(clamp(22px, var(--rh) * 0.17, 36px) * var(--af-fs, 1));
  }
  :host([line]) .s {
    grid-area: s;
    font-size: calc(clamp(22px, var(--rh) * 0.1, 24px) * var(--af-fs, 1));
  }
  :host([line]) .v {
    grid-area: v;
    align-self: center;
    font-size: min(calc(var(--rh) * 0.5), 130px, calc(25cqi * var(--af-wide, 1)));
  }
  /* Liquid: Glaskapseln, von links gefüllt */
  :host([form="capsule"]) .grid > div {
    padding: 0 36px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--af-ink) 10%, transparent);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.55), inset 0 -1px 0 rgba(255, 255, 255, 0.16), inset 0 0 26px rgba(255, 255, 255, 0.08);
  }
  :host([form="capsule"]) .scale {
    display: block;
    position: absolute;
    inset: 6px auto 6px 6px;
    height: auto;
    width: calc((100% - 12px) * (0.34 + var(--p, 50) * 0.0066));
    border-radius: 999px;
    background: linear-gradient(90deg, color-mix(in srgb, var(--hot) 12%, transparent), color-mix(in srgb, var(--hot) 40%, transparent));
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5);
  }
  :host([form="capsule"]) :is(.n, .v, .s) {
    position: relative;
  }
  :host([form="capsule"]) .s {
    color: var(--af-ink-2);
  }
  /* Swiss: dicke Balken, der Wert steht an ihrem Ende */
  :host([form="bars"]) .grid {
    gap: 6px;
  }
  :host([form="bars"]) .grid > div {
    grid-template: "n s" auto "x x" auto / auto minmax(0, 1fr);
    align-items: baseline;
    column-gap: 16px;
    row-gap: 8px;
  }
  :host([form="bars"]) .n {
    font-weight: 700;
  }
  :host([form="bars"]) .s {
    margin: 0;
  }
  :host([form="bars"]) .v {
    grid-area: x;
    margin-left: calc(6% + var(--p, 50) * 0.52% + 18px);
    font-size: min(calc(var(--rh) * 0.52), 128px, calc(23cqi * var(--af-wide, 1)));
    line-height: 0.86;
  }
  :host([form="bars"]) .scale {
    grid-area: x;
    display: block;
    position: relative;
    inset: auto;
    align-self: stretch;
    height: auto;
    width: calc(6% + var(--p, 50) * 0.52%);
    background: var(--af-ink);
  }
  :host([form="bars"]) .top .scale {
    background: var(--af-accent);
  }
  :host([form="bars"]) .scale::before {
    display: none;
  }
  /* Karte mit Punktlinie zwischen Name und Wert; Terminal mit einer Zeile aus Blöcken */
  :host([form="ledger"]) .grid,
  :host([form="blocks"]) .grid {
    align-self: center;
    grid-auto-rows: minmax(0, min(1fr, 190px));
    align-content: center;
  }
  :host([form="ledger"]) .grid > div {
    grid-template: "n x v" auto "s s s" auto / auto minmax(20px, 1fr) auto;
    align-items: baseline;
    column-gap: 14px;
  }
  :host([form="ledger"]) .n {
    font-family: var(--af-display);
    font-size: calc(clamp(24px, var(--rh) * 0.24, 46px) * var(--af-fs, 1));
  }
  :host([form="ledger"]) .v {
    align-self: baseline;
    font-size: min(calc(var(--rh) * 0.38), 84px, calc(16cqi * var(--af-wide, 1)));
  }
  :host([form="ledger"]) .scale {
    grid-area: x;
    display: block;
    position: static;
    height: 0;
    background: none;
    border-bottom: var(--af-f-leader, 2px dotted var(--af-ink-3));
  }
  :host([form="ledger"]) .scale::before,
  :host([form="blocks"]) .scale::before {
    display: none;
  }
  :host([form="blocks"]) .grid > div {
    grid-template: "n v" auto "x x" auto "s s" auto / minmax(0, 1fr) auto;
    align-items: baseline;
  }
  :host([form="blocks"]) .v {
    align-self: baseline;
    font-size: min(calc(var(--rh) * 0.34), 76px, calc(16cqi * var(--af-wide, 1)));
  }
  :host([form="blocks"]) .scale {
    grid-area: x;
    display: block;
    position: relative;
    inset: auto;
    height: clamp(16px, calc(var(--rh) * 0.14), 30px);
    margin-top: 10px;
    background: linear-gradient(90deg, var(--hot) calc(var(--step, 50) * 1%), color-mix(in srgb, var(--af-ink) 20%, transparent) 0);
    -webkit-mask: linear-gradient(90deg, #000 calc(100% - 4px), transparent 0) 0 0 / 4% 100%;
    mask: linear-gradient(90deg, #000 calc(100% - 4px), transparent 0) 0 0 / 4% 100%;
  }
  /* Klappblätter und Röhren: jede Ziffer einzeln */
  :host([form="flaps"]) .v {
    display: flex;
    gap: 0.05em;
    font-size: min(calc(var(--rh) * 0.52), 118px, calc(19cqi * var(--af-wide, 1)));
  }
  :host([form="flaps"]) .v b {
    position: relative;
    display: grid;
    place-items: center;
    min-width: 0.78em;
    height: 1.24em;
    font-weight: inherit;
    border-radius: var(--af-f-flap-r, 8px);
    border: var(--af-f-flap-line, 0);
    background: var(--af-f-flap, var(--af-flap-bg, linear-gradient(180deg, #2a2b2e 50%, #1d1e21 50%)));
    color: var(--af-f-flap-ink, var(--af-flap-ink, #f4f1e8));
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.32);
  }
  :host([form="flaps"]) .v b::after {
    content: "";
    position: absolute;
    inset: calc(50% - 1px) 0 auto;
    height: 2px;
    background: var(--af-f-flap-cut, rgba(0, 0, 0, 0.7));
  }
  :host([form="flaps"]) .v .x {
    min-width: 0;
    background: none;
    border-color: transparent;
    box-shadow: none;
    color: var(--af-ink);
  }
  :host([form="flaps"]) .v .x::after {
    display: none;
  }
  /* Nachtwache: nur Wert und Name, nichts leuchtet mehr als nötig */
  :host([form="quiet"]) .grid > div {
    grid-template: "v n" auto "v s" auto / auto minmax(0, 1fr);
    column-gap: 32px;
  }
  :host([form="quiet"]) .n {
    align-self: end;
  }

  /* Aurora: ein Lichtschein je Raum, größer und wärmer mit der Temperatur */
  :host(:is([form="glow"], [form="baubles"], [form="houses"])) .grid > div {
    display: grid;
    align-content: center;
    justify-items: center;
    text-align: center;
  }
  :host(:is([form="glow"], [form="baubles"], [form="houses"])) .v {
    --d: min(96cqi, calc(var(--rh) * 0.6));
    order: -1;
    position: relative;
    isolation: isolate;
    display: grid;
    place-items: center;
    width: var(--d);
    height: var(--d);
    margin-bottom: 10px;
    font-size: calc(var(--d) * 0.3 * var(--af-wide, 1));
  }
  :host([form="glow"]) .v::before {
    content: "";
    position: absolute;
    z-index: -1;
    inset: calc((100 - var(--p, 50)) * 0.12%);
    border-radius: 50%;
    background: radial-gradient(closest-side, color-mix(in oklab, var(--hot) 58%, transparent), color-mix(in oklab, var(--hot) 22%, transparent) 62%, transparent);
  }
  /* Jahreszeiten: Kugeln an Fäden, größer mit der Temperatur */
  :host([form="baubles"]) .grid > div {
    grid-template-rows: 1fr auto auto;
    align-content: stretch;
  }
  :host([form="baubles"]) .v {
    --d: min(calc(74cqi + var(--p, 50) * 0.2cqi), calc(var(--rh) * (0.4 + var(--p, 50) * 0.0012)));
    align-self: end;
    border-radius: 50%;
    background: radial-gradient(circle at 34% 28%, color-mix(in srgb, #fff 30%, transparent), transparent 42%), color-mix(in oklab, var(--hot) 44%, var(--af-bg));
    box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--hot) 70%, transparent), 0 16px 26px -14px rgba(0, 0, 0, 0.5);
  }
  :host([form="baubles"]) .grid > div:nth-child(even) .v {
    margin-bottom: calc(var(--rh) * 0.12);
  }
  :host([form="baubles"]) .v::before {
    content: "";
    position: absolute;
    bottom: 100%;
    width: 1.5px;
    height: 100cqh;
    background: var(--af-ink-3);
  }
  :host([form="baubles"]) .grid > div {
    overflow: hidden;
  }
  /* Bilderbuch: jeder Raum ein Häuschen */
  :host([form="houses"]) .grid > div {
    --tint: var(--af-accent);
  }
  :host([form="houses"]) .grid > div:nth-child(3n + 2) {
    --tint: var(--af-cold);
  }
  :host([form="houses"]) .grid > div:nth-child(3n) {
    --tint: var(--af-good);
  }
  :host([form="houses"]) .v {
    align-items: end;
    box-sizing: border-box;
    padding-bottom: calc(var(--d) * 0.16);
    font-size: calc(var(--d) * 0.27 * var(--af-wide, 1));
  }
  :host([form="houses"]) .v::before {
    content: "";
    position: absolute;
    z-index: -1;
    inset: 0;
    background: linear-gradient(color-mix(in srgb, var(--tint) 88%, #000) 44%, color-mix(in srgb, var(--tint) 26%, var(--af-bg)) 0);
    clip-path: polygon(50% 0, 72% 20%, 72% 7%, 84% 7%, 84% 31%, 100% 44%, 93% 44%, 93% 100%, 7% 100%, 7% 44%, 0 44%);
  }

  /* Zeitung: Spalten mit Linien, Name über dem Doppelstrich */
  :host([form="press"]) .grid {
    gap: 0;
    align-content: center;
    grid-auto-rows: auto;
  }
  :host([form="press"]) .grid > div {
    display: grid;
    align-content: start;
    padding: 0 22px;
  }
  :host([form="press"]) .grid > div + div {
    border-left: 1px solid var(--af-ink-3);
  }
  :host([form="press"]) .n {
    padding-bottom: 14px;
    font-family: var(--af-display);
    border-bottom: 5px double var(--af-ink);
  }
  :host([form="press"]) .v {
    margin: 26px 0 14px;
    font-size: min(calc(var(--rh) * 0.34), 150px, calc(38cqi * var(--af-wide, 1)));
  }

  /* Daheim: ein Mosaik – der erste Raum breit, jeder in der Farbe seiner Temperatur */
  :host([form="mosaic"]) .grid {
    --rh: calc((100cqh - var(--adv, 0px)) / var(--half, 2));
    grid-template-columns: 1fr 1fr !important;
    gap: 14px;
  }
  :host([form="mosaic"]) .grid > div {
    --af-ink: #fff;
    --af-ink-2: rgba(255, 255, 255, 0.9);
    --af-ink-3: rgba(255, 255, 255, 0.86);
    --af-lead: #fff;
    display: grid;
    grid-template-rows: auto auto minmax(0, 1fr);
    padding: 22px 26px;
    color: #fff;
    border-radius: calc(var(--af-card-radius, 28px) * 0.75);
    background: linear-gradient(150deg, color-mix(in srgb, #fff 9%, var(--tone, var(--af-accent))), var(--tone, var(--af-accent)));
  }
  :host([form="mosaic"]) .grid > div:first-child:nth-last-child(odd) {
    grid-column: span 2;
  }
  :host([form="mosaic"]) .n {
    font-weight: 700;
  }
  :host([form="mosaic"]) .s {
    font-size: calc(20px * var(--af-fs, 1));
    order: 1;
    margin-top: 2px;
  }
  :host([form="mosaic"]) .v {
    order: 2;
    align-self: end;
    color: #fff;
    font-size: min(calc(var(--rh) * 0.42), 120px, calc(34cqi * var(--af-wide, 1)));
  }

  /* breit genug: alle Räume in einer Reihe */
  @container (min-width: 560px) {
    :host(:is([up], [form="glow"], [form="baubles"], [form="houses"], [form="levels"], [form="press"])) .grid {
      --rh: calc(100cqh - var(--adv, 0px));
      grid-template-columns: repeat(var(--count), minmax(0, 1fr)) !important;
    }
  }
`;
