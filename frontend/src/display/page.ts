// Eine Seite: Hintergrund (Foto/Farbe/Kamera) und Widgets im Raster der Bühne (quer 12×8, hoch 8×12)
import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { repeat } from "lit/directives/repeat.js";
import { html as staticHtml, unsafeStatic } from "lit/static-html.js";
import { dressed, type DisplayContext } from "../data";
import { fontStack } from "../fonts";
import { t } from "../i18n";
import { THEME_DEFS, normalizeTheme, pageLook, MOTION_BASE, motionOf, motionVars, nightTokens, onPhotoVars, photoTokens, stillStyles, turnedFields, type ColorSource } from "../styles";

/** Cover des laufenden Titels für den Hintergrund „Musik-Cover“: Player der Musik-Widgets dieser Seite, sonst alle */
export const musicCover = (hass: Hass | undefined, page: PageConfig): string | undefined => {
  const listed = page.widgets.filter((w) => w.type === "media").flatMap((w) => (w.options?.entities as string[] | undefined) ?? []);
  const ids = listed.length ? listed : Object.keys(hass?.states ?? {}).filter((id) => id.startsWith("media_player."));
  const states = ids.map((id) => hass?.states[id]).filter((s) => s?.attributes.entity_picture);
  const s = states.find((x) => x!.state === "playing") ?? states.find((x) => x!.state === "paused");
  return s?.attributes.entity_picture as string | undefined;
};

/** Schwebende Lichter: feste Verteilung (Lage, Größe, Tempo, Versatz), damit nichts springt */
const BOKEH = Array.from({ length: 12 }, (_, i) => {
  const r = (n: number) => ((Math.sin((i + 1) * n) + 1) / 2);
  return `left:${(r(12.9) * 96).toFixed(1)}%;--s:${(18 + r(7.3) * 46).toFixed(0)}px;--t:${(26 + r(3.1) * 22).toFixed(1)}s;--w:${(-r(5.7) * 40).toFixed(1)}s;--o:${(0.25 + r(9.2) * 0.35).toFixed(2)};--dx:${((r(4.4) - 0.5) * 160).toFixed(0)}px`;
});

/** Eigene Bewegungsdauer einer Kachel in s (begrenzt wie die der Seite) */
const tileDuration = (look: { motion_duration?: number }): number => Math.max(0.2, Math.min(5, Number(look.motion_duration)));

import type { FixedTile, Hass, PageConfig, Photo, WidgetConfig } from "../types";
import { templateChanges } from "../template";
import { checkConditions, cssUrl, customStyle } from "../util";
import { hasDetail, type TouchLevel } from "./detail";
import { define, type AfWidget } from "../widgets/base";
import { loadTiles, WIDGETS } from "../widgets/registry";
import { farMain } from "../statement";
import { weatherArt, weatherArtStyles, windKmh } from "../widgets/weather-art";
import { iconSvg, weatherIcon } from "../icons";
import "../widgets/media";
import "./ambient";
import { lifeLayer, lifeStyles, skyAt } from "./life";
import { hasFigures, isScene, sceneOf } from "../scenes";

import { BASE, cellRect, layoutOf, type Grid, type Orientation, type Pos } from "./grid";
import { fixedPos, meets, standing, within, type Absence } from "./fixed";
import { calmest, loadLuma, loadPalette, lumaOf, type Hsl, type Luma } from "./cover";
import { STRIP, arrange, frameOf, kenBurns, photoCaption, stripAlign, stripLayout, tintStyles, type Busy, type Frame, type Rect } from "./photo-layout";
import { aspectOf } from "./photo-scenes";
import { quizSpot } from "./photo-quiz";
import { type Moment, TRAVELS, tripCtx } from "./time-travel";
import "./photo-stage";
import type { StageView } from "./photo-stage";

const FLEX: Record<string, string> = { start: "flex-start", center: "center", end: "flex-end" };
const TEXT: Record<string, string> = { start: "left", center: "center", end: "right" };

/** Welche Webcam zuletzt je Seite lief (bleibt über Seitenwechsel erhalten) */
const camTurns = new Map<string, number>();

/** Rahmen und Schatten einer einzelnen Kachel (look.border, look.shadow) */
const BORDERS: Record<string, string> = {
  none: "none",
  line: "1px solid var(--af-line)",
  accent: "1.5px solid var(--af-accent)",
};
const SHADOWS: Record<string, string> = {
  none: "none",
  soft: "0 8px 24px rgba(0, 0, 0, 0.14)",
  strong: "0 18px 48px rgba(0, 0, 0, 0.32)",
};

/** Diese Widgets haben eine eigene Fläche (Tagesvorschau: eigene Karten) oder stehen frei – Kachel-Stile setzen sie nicht in eine Kachel */
const FREE = new Set(["hometiles", "playlists", "pills", "clock", "date", "dayclock", "text", "image", "camera", "card", "infoline", "important", "wordclock", "pixel", "radar", "map", "news", "daily", "pet", "balance", "today", "holidays"]);

/** Papierschnitt: Über den Wellen im Hintergrund wäre freie Schrift nicht zu lesen – diese bekommen dort doch einen Bogen */
const SHEET = new Set(["holidays", "playlists", "balance", "daily"]);

/** Papierschnitt: Oben rechts liegt die hellste Welle – eine kleine Uhr oder Textzeile dort bekommt einen Papierstreifen darunter */
const SLIP = new Set(["clock", "date", "text", "infoline"]);
export const onWave = (w: WidgetConfig, pos: Pos, g: Pick<Grid, "cols" | "rows">, theme?: string): boolean =>
  theme === "papierschnitt" && w.look?.card !== false && SLIP.has(w.type) && pos.h <= g.rows / 5 && pos.y < g.rows / 6 && pos.x >= g.cols / 2;

/** Als Kachel zeigen: per Widget (look.card) oder automatisch im Kachel-Stil. Ein bildschirmfüllendes Video käme aus seiner Karte nicht heraus. */
export const boxed = (w: WidgetConfig, tiles?: boolean, theme?: string): boolean =>
  w.options?.layout !== "fullscreen" && (w.look?.card ?? (!!tiles && (!FREE.has(w.type) || (theme === "papierschnitt" && SHEET.has(w.type))) && w.options?.style !== "card" && w.options?.variant !== "card"));

/**
 * Ausgeblendete Kacheln (show_if) geben ihren Platz frei: Eine sichtbare Nachbarkachel, die bündig darunter oder darüber
 * (gleiche Spalten) bzw. daneben (gleiche Zeilen) steht, wächst über die Lücke – bevorzugt die darunter, dann die darüber,
 * links, rechts. Liegt in der Lücke eine andere sichtbare Kachel (z. B. eine Alternative mit Gegenbedingung), bleibt alles.
 */
export const fillGaps = (layout: Record<string, Pos>, visible: string[]): Record<string, Pos> => {
  const out = { ...layout };
  const vis = visible.filter((id) => out[id]);
  const hit = (a: Pos, b: Pos) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  const holes = Object.keys(layout)
    .filter((id) => !vis.includes(id))
    .map((id) => layout[id])
    .sort((a, b) => a.y - b.y || a.x - b.x);
  for (const g of holes) {
    if (vis.some((id) => hit(out[id], g))) continue;
    const col = (p: Pos) => p.x === g.x && p.w === g.w;
    const row = (p: Pos) => p.y === g.y && p.h === g.h;
    const pick = (test: (p: Pos) => boolean) => vis.find((id) => test(out[id]));
    let id: string | undefined;
    if ((id = pick((p) => col(p) && p.y === g.y + g.h))) out[id] = { ...out[id], y: g.y, h: out[id].h + g.h };
    else if ((id = pick((p) => col(p) && p.y + p.h === g.y))) out[id] = { ...out[id], h: out[id].h + g.h };
    else if ((id = pick((p) => row(p) && p.x + p.w === g.x))) out[id] = { ...out[id], w: out[id].w + g.w };
    else if ((id = pick((p) => row(p) && p.x === g.x + g.w))) out[id] = { ...out[id], x: g.x, w: out[id].w + g.w };
  }
  return out;
};

/** Belegen die Kacheln mindestens ein Drittel der oberen Hälfte? Eine kleine Uhr in der Ecke zählt nicht. */
export const fillsTop = (cells: Pos[], cols: number, rows: number): boolean =>
  cells.reduce((sum, c) => sum + c.w * Math.max(0, Math.min(c.y + c.h, rows / 2) - c.y), 0) >= (cols * rows) / 6;

/**
 * „Infos dort, wo das Foto ruhig ist“: Alle Kacheln als ein Block – belegen sie höchstens die halbe Fläche, rückt der Block
 * in die ruhigste von wenigen Stellen (oben links/rechts, unten links/rechts, Mitte links). Unten rechts nicht, wenn dort
 * die Bildquelle steht. Ergebnis: Verschiebung in px und ob der dunkle Verlauf (unten links) mitgespiegelt wird.
 */
export const smartShift = (
  layout: Record<string, Pos>,
  ids: string[],
  g: Grid,
  luma: Luma,
  credit: boolean,
): { dx: number; dy: number; flipX: boolean; flipY: boolean } | undefined => {
  const ps = ids.map((id) => layout[id]).filter(Boolean);
  if (!ps.length) return;
  const x = Math.min(...ps.map((p) => p.x));
  const y = Math.min(...ps.map((p) => p.y));
  const box = { x, y, w: Math.max(...ps.map((p) => p.x + p.w)) - x, h: Math.max(...ps.map((p) => p.y + p.h)) - y };
  if (box.w * box.h > (g.cols * g.rows) / 2) return;
  const c = g.cols - box.w;
  const r = g.rows - box.h;
  const spots = [[box.x, box.y], [0, 0], [c, 0], [0, r], [0, r / 2], ...(credit ? [] : [[c, r]])].map(([sx, sy]) => ({ ...box, x: sx, y: sy }));
  const px = spots.map((p) => cellRect(g, p));
  const i = calmest(luma, g.w / g.h, px.map((p) => ({ x: p.left / g.w, y: p.top / g.h, w: p.width / g.w, h: p.height / g.h })));
  if (!i) return;
  const to = spots[i];
  return { dx: px[i].left - px[0].left, dy: px[i].top - px[0].top, flipX: to.x + to.w / 2 > g.cols / 2, flipY: to.y + to.h / 2 < g.rows / 2 };
};

/** Bilderrahmen mit Anordnung (Passepartout, Collage, Inszenierung): Uhr und Infos in einer Zeile unter den Bildern; sonst nichts */
export const photoStrip = (p: PageConfig, photo: Photo | null, shown: WidgetConfig[], o: Orientation, g: Grid) => {
  const bg = dressed(p.background ?? { type: "none" }, photo);
  return bg.type === "photo" && !!photo && (!!photo.scene || bg.layout === "mat" || !!photo.more?.length) && stripLayout(shown, o, g);
};

/** Platz einer Kachel auf der Bühne in px */
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}
/** Verwandeln: Verschiebung und Größe, mit der eine Kachel am neuen Platz b aussieht wie am alten a (undefined = steht schon dort) */
export const morphFrom = (a: Box, b: Box): string | undefined => {
  const dx = a.x + a.w / 2 - b.x - b.w / 2;
  const dy = a.y + a.h / 2 - b.y - b.h / 2;
  const k = Math.min(a.w / b.w, a.h / b.h);
  return Math.abs(dx) + Math.abs(dy) < 1 && Math.abs(k - 1) < 0.01 ? undefined : `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${k.toFixed(3)})`;
};

export class AfPage extends LitElement {
  static properties = {
    hass: { attribute: false },
    past: { attribute: false },
    page: { attribute: false },
    ctx: { attribute: false },
    photo: { attribute: false },
    busy: { attribute: false },
    grid: { attribute: false },
    orientation: { attribute: false },
    motionAt: { attribute: false },
    keep: { attribute: false },
    bare: { attribute: false },
    from: { attribute: false },
    far: { type: Boolean },
    mode: { attribute: false },
    openable: { attribute: false },
    hinting: { type: Boolean },
    fixed: { attribute: false },
    away: { attribute: false },
  };

  static styles = [
    nightTokens,
    photoTokens,
    stillStyles,
    weatherArtStyles,
    lifeStyles,
    tintStyles,
    css`
      /* Wetter im Hintergrund: riesig, dezent und mit feinen Linien hinter den Kacheln */
      .wbg {
        position: absolute;
        pointer-events: none;
        color: var(--af-accent-text);
        opacity: 0.22;
        display: grid;
        place-items: center;
      }
      .wbg.large {
        top: 4%;
        bottom: 4%;
        right: -6%;
        aspect-ratio: 1;
      }
      .wbg.full {
        inset: -6% 0 2%;
      }
      .wbg svg.ic {
        width: 100%;
        height: 100%;
        stroke-width: 0.3;
      }
      .wbg.full svg.ic {
        stroke-width: 0.2;
      }
      .night .wbg {
        opacity: 0.1;
      }
      :host {
        position: absolute;
        inset: 0;
        display: block;
      }
      .root {
        position: absolute;
        inset: 0;
        background-color: var(--af-bg);
        /* weiche Farbflächen des Stils (Glas, Aurora) – der fließende Verlauf ersetzt sie */
        /* Cover-Farben (sonst durchsichtig), darunter die weichen Farbflächen des Stils */
        background-image:
          radial-gradient(60% 70% at 12% 18%, var(--af-cover-1), transparent 62%),
          radial-gradient(55% 65% at 88% 26%, var(--af-cover-2), transparent 62%),
          radial-gradient(75% 70% at 58% 100%, var(--af-cover-3), transparent 64%),
          var(--ground-art, var(--af-bg-art, none));
        background-size: 100% 100%, 100% 100%, 100% 100%, var(--af-bg-size, auto);
        color: var(--af-ink);
        overflow: hidden;
      }
      .root.flat {
        background-image: none;
      }
      /* Bewegtes Bild: ersetzt die Figuren im stehenden Hintergrund (af-scene) */
      @media (prefers-reduced-motion: no-preference) {
        .root.moving {
          --ground-art: none;
        }
      }
      /* Der Hintergrund steht als eigene Ebene darunter (af-ground) – die Seite bringt nur ihren Inhalt mit */
      .root.bare {
        background: none;
      }
      .photo {
        position: absolute;
        /* Galerie: Foto im Passepartout (Abstand, Rahmen) und ohne langsames Heranzoomen */
        inset: var(--af-photo-inset, 0);
        background: #050706 center / cover no-repeat;
        box-shadow: var(--af-photo-frame, none);
        /* E-Ink: Graustufen mit mehr Kontrast */
        filter: var(--af-photo-filter, none);
        animation: var(--af-photo-motion, kb 70s linear both);
      }
      /* Zwei Hochkant-Fotos nebeneinander */
      .photo.duo {
        display: flex;
        gap: var(--af-photo-gap, 6px);
        background-image: none !important;
      }
      .photo.duo i {
        flex: 1;
        background: center / cover no-repeat;
      }
      /* Ein Hochkant-Foto ganz, dahinter dasselbe Bild unscharf */
      .photo.fit {
        background-image: none !important;
        overflow: hidden;
      }
      .photo.fit::before,
      .photo.fit::after {
        content: "";
        position: absolute;
        inset: 0;
        background: var(--img) center / cover no-repeat;
      }
      .photo.fit::before {
        inset: -60px;
        filter: blur(40px) brightness(0.6);
      }
      .photo.fit::after {
        background-size: contain;
      }
      /* Hintergrund „Musik-Cover“: unscharf, leuchtend, langsam treibend – wie das Vollbild beim Liedwechsel */
      .mbg {
        position: absolute;
        inset: -80px;
        background: #000 center / cover no-repeat;
        filter: blur(70px) saturate(1.5) brightness(0.62);
        transform: scale(1.1);
        animation: var(--af-photo-motion, mbg-drift 40s linear both);
        transition: background-image 1.2s ease;
      }
      .mbg.none {
        background: radial-gradient(ellipse 60% 70% at 30% 40%, var(--af-accent), transparent 70%), #111;
        filter: blur(40px) brightness(0.5);
      }
      .mveil {
        position: absolute;
        inset: 0;
        background: linear-gradient(to right, rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0.38));
      }
      @keyframes mbg-drift {
        to {
          transform: scale(1.25) rotate(2deg);
        }
      }
      @keyframes kb {
        from {
          transform: var(--kb-a, scale(1.02));
        }
        to {
          transform: var(--kb-b, scale(1.12) translate(-1.2%, -0.8%));
        }
      }
      /* Zwei Hochkant-Fotos bewegen sich gegenläufig */
      .photo.duo {
        animation: none;
        overflow: hidden;
      }
      .photo.duo i {
        animation: var(--af-photo-motion, kb 70s linear both);
      }
      .photo.duo i + i {
        animation-direction: reverse;
      }
      /* Bleibende Widgets beim Seitenwechsel: sie stehen, der Rest blendet über (Dauer --t vom Display) */
      :host(.keep:not(.out)) .root > :not(.stay, .life) {
        animation: af-in calc(var(--t) * 0.7) ease calc(var(--t) * 0.26) backwards;
      }
      /* die alte Seite liegt oben (display.ts) und ohne eigene Fläche – sonst verschwände sie sofort statt überzublenden */
      :host(.keep.out) .root {
        background: none;
      }
      :host(.keep.out) .root > :not(.stay, .life) {
        animation: af-out calc(var(--t) * 0.52) ease both;
      }
      :host(.keep.out) .root > :is(.stay, .life) {
        visibility: hidden;
      }
      .cell.stay {
        animation: none;
        --af-bar-anim: none;
        --af-curve-anim: none;
        --af-ring-anim: none;
        --af-dot-anim: none;
      }
      /* Kaskade: die Karten kommen einzeln, schräg versetzt, und gehen ebenso */
      :host(.t-cascade:not(.out)) .cell:not(.stay) {
        animation: af-cas-in calc(var(--t) * 0.5) cubic-bezier(0.16, 1, 0.3, 1) both;
        animation-delay: calc(var(--t) * 0.16 + var(--af-i, 0) * 85ms);
      }
      :host(.t-cascade.out) .cell {
        animation: af-cas-out calc(var(--t) * 0.36) cubic-bezier(0.5, 0, 0.75, 0) both;
        animation-delay: calc(var(--af-i, 0) * 50ms);
      }
      @keyframes af-cas-in {
        from {
          opacity: 0;
          transform: translate(46px, 26px) scale(0.955);
        }
      }
      @keyframes af-cas-out {
        to {
          opacity: 0;
          transform: translate(-34px, -14px) scale(0.975);
        }
      }
      /* Aufsteigen: die Karten der alten Seite gehen nacheinander nach oben */
      :host(.t-rise.out) .cell {
        animation: af-card-out calc(var(--t) * 0.4) ease both;
        animation-delay: calc(var(--af-i, 0) * 60ms);
      }
      @keyframes af-in {
        from {
          opacity: 0;
        }
      }
      @keyframes af-out {
        to {
          opacity: 0;
        }
      }
      @keyframes af-card-out {
        to {
          opacity: 0;
          transform: translateY(calc(-1 * var(--af-rise, 14px)));
        }
      }
      /* Antippen einer Kachel mit Aktion: kurzes Nachgeben */
      /* Darüber liegt ein Raum zum Bedienen: nur der Hintergrund bleibt, statt mehrerer Bilder eines */
      /* Feste Kacheln: eine Ebene über der Seite – daneben geht jede Berührung an die Seite darunter */
      :host(.standing) {
        z-index: 1;
        pointer-events: none;
      }
      :host(.standing) .cell {
        pointer-events: auto;
        transition: opacity 0.6s var(--af-ease, ease), visibility 0s;
      }
      .cell.away.away {
        visibility: hidden;
        opacity: 0 !important;
        pointer-events: none;
        transition: opacity 0.35s var(--af-ease, ease), visibility 0s 0.35s;
      }
      :host([quiet]) :is(.cell, .cap, .credit, .farview) {
        opacity: 0 !important;
        transition: opacity 0.4s;
      }
      .photo.calm {
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.45s, visibility 0s 0.45s;
      }
      :host([quiet]) .photo.calm {
        opacity: 1;
        visibility: visible;
        transition-delay: 0s;
      }
      .cell.act > * {
        transition: transform 0.15s ease;
      }
      .cell.act:active > * {
        transform: scale(0.97);
      }
      /* Kamerabilder sind oft hell (Auto, Hauswand) – unten links kräftiger abdunkeln, damit Uhr und Text lesbar bleiben */
      .shade.cam {
        background: linear-gradient(to top, rgba(0, 0, 0, 0.82) 0%, rgba(0, 0, 0, 0.5) 40%, rgba(0, 0, 0, 0.12) 72%, rgba(0, 0, 0, 0) 100%),
          linear-gradient(to right, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0) 58%);
      }
      /* Abdunkeln pro Seite einstellbar: leicht = halb so stark, kräftig = über die ganze Fläche */
      .shade.light {
        opacity: 0.5;
      }
      .shade.strong::after {
        content: "";
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.25);
      }
      /* Kacheln ohne eigene Fläche bis nach oben: gleichmäßig abdunkeln, der Verlauf reicht nur für Text unten */
      .shade.wide::after {
        content: "";
        position: absolute;
        inset: 0;
        background: rgba(6, 8, 7, 0.5);
      }
      .bgcam {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      .shade {
        position: absolute;
        inset: var(--af-photo-inset, 0);
        background: linear-gradient(to top, rgba(6, 8, 7, 0.84) 0%, rgba(6, 8, 7, 0.42) 27%, rgba(6, 8, 7, 0) 54%),
          linear-gradient(to right, rgba(6, 8, 7, 0.4) 0%, rgba(6, 8, 7, 0) 48%);
      }
      /* Lebendigkeit über dem Foto: nur mit erlaubter Bewegung, nie über den Kacheln */
      .pfx {
        position: absolute;
        inset: 0;
        pointer-events: none;
        overflow: hidden;
        display: none;
      }
      @media (prefers-reduced-motion: no-preference) {
        .pfx {
          display: block;
        }
      }
      /* wanderndes Licht: ein weicher Lichtfleck zieht langsam übers Bild */
      .pfx.light::before {
        content: "";
        position: absolute;
        width: 90%;
        height: 140%;
        left: -20%;
        top: -30%;
        background: radial-gradient(closest-side, rgba(255, 236, 200, 0.55), rgba(255, 236, 200, 0));
        mix-blend-mode: soft-light;
        animation: pfx-light 46s ease-in-out infinite alternate;
        will-change: transform;
      }
      @keyframes pfx-light {
        to {
          transform: translate(70%, 18%);
        }
      }
      /* schwebende Lichter: kleine, unscharfe Lichtpunkte steigen langsam auf */
      .pfx.bokeh i {
        position: absolute;
        bottom: -8%;
        width: var(--s);
        aspect-ratio: 1;
        border-radius: 50%;
        background: radial-gradient(closest-side, rgba(255, 244, 220, 0.75), rgba(255, 244, 220, 0));
        mix-blend-mode: screen;
        opacity: 0;
        animation: pfx-rise var(--t) linear var(--w) infinite;
        will-change: transform, opacity;
      }
      @keyframes pfx-rise {
        10% {
          opacity: var(--o);
        }
        80% {
          opacity: var(--o);
        }
        to {
          opacity: 0;
          transform: translate(var(--dx), -110vh);
        }
      }
      /* sanftes Atmen: das Licht im Bild hebt und senkt sich kaum merklich */
      .pfx.breathe {
        background: #fff;
        mix-blend-mode: soft-light;
        animation: pfx-breathe 11s ease-in-out infinite alternate;
      }
      @keyframes pfx-breathe {
        from {
          opacity: 0;
        }
        to {
          opacity: 0.2;
        }
      }
      /* Infos dort, wo das Foto ruhig ist: alle Kacheln rücken gemeinsam (still/E-Ink/weniger Bewegung: ohne Gleiten) */
      .placed {
        position: absolute;
        inset: 0;
        transition: transform 1.6s cubic-bezier(0.22, 0.8, 0.24, 1);
      }
      .placed.still {
        transition: none;
      }
      /* Bilderrahmen: Passepartout, Collage, Dreierreihe – jedes Foto ganz, nichts beschnitten */
      .pic {
        position: absolute;
        box-sizing: border-box;
        overflow: hidden;
        border-radius: calc(var(--af-moment-radius, 14px) * 0.5);
        filter: var(--af-photo-filter, none);
      }
      /* Musik kommt oder geht: Bilder und Zeile gleiten an ihren neuen Platz */
      .pic,
      .root.framed :is(.cell, .cap) {
        transition: left 0.9s, top 0.9s, width 0.9s, height 0.9s;
        transition-timing-function: cubic-bezier(0.22, 0.8, 0.24, 1);
      }
      .pic > i {
        position: absolute;
        inset: 0;
        background: #050706 center / cover no-repeat;
        animation: var(--af-photo-motion, kb 70s linear both);
      }
      .pic:nth-child(even) > i {
        animation-direction: reverse;
      }
      .pic.mat {
        border-radius: 0;
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35), 0 0 0 16px #f6f3ec, 0 0 0 17px rgba(60, 50, 35, 0.3), 0 22px 44px rgba(0, 0, 0, 0.2);
      }
      .pic.mat::after {
        content: "";
        position: absolute;
        inset: 0;
        box-shadow: inset 0 2px 7px rgba(0, 0, 0, 0.4);
      }
      /* Rahmen nach Wahl; mehrere Bilder nebeneinander bekommen einen schmaleren (Abstand 18 px) */
      .pic:is(.fr-white, .fr-black, .fr-wood, .fr-polaroid) {
        --m: 14px;
        --r: 22px;
        border-radius: 0;
        box-shadow: 0 0 0 var(--m) #f6f3ec, 0 0 0 var(--r) var(--rim), 0 22px 44px rgba(0, 0, 0, 0.28);
      }
      .pic:is(.fr-white, .fr-black, .fr-wood, .fr-polaroid).thin {
        --m: 4px;
        --r: 8px;
      }
      .pic.fr-white {
        --rim: #fffdf8;
      }
      .pic.fr-black {
        --rim: #1b1916;
      }
      .pic.fr-wood {
        --rim: #8b6239;
      }
      .pic.fr-polaroid {
        --m: 12px;
        rotate: -1.2deg;
        box-shadow: 0 0 0 var(--m) #faf8f3, 0 calc(var(--m) * 1.4) 0 var(--m) #faf8f3, 0 26px 40px 4px rgba(0, 0, 0, 0.3);
      }
      .pic.fr-polaroid:nth-child(even) {
        rotate: 1.4deg;
      }
      .pic.fr-polaroid.thin {
        --m: 6px;
      }
      .pic.fr-none,
      .pic.lift {
        border-radius: calc(var(--af-moment-radius, 14px) * 0.7);
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.32);
      }
      /* Ort und Aufnahmezeit */
      .cap {
        position: absolute;
        display: flex;
        flex-direction: column;
        justify-content: center;
        text-align: right;
        font-family: var(--af-sans);
        color: var(--af-ink);
        line-height: 1.2;
        text-shadow: var(--af-photo-shadow, none);
      }
      /* Inszenierung: die Beschriftung wechselt mit dem Foto */
      af-photo-stage ~ :is(.cap, .credit) {
        animation: af-in 1.4s ease 0.5s both;
      }
      .cap.free {
        right: 56px;
        bottom: max(56px, calc(var(--af-dock, 0px) + 14px), var(--af-busy, 0px));
        max-width: 420px;
      }
      .cap.end {
        justify-content: flex-end;
        padding-bottom: 6px;
      }
      .cap.left {
        text-align: left;
      }
      .cap b {
        font-size: calc(34px * var(--af-fs, 1));
        font-weight: 600;
        overflow-wrap: anywhere;
      }
      .cap span {
        font-size: calc(22px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .cap small {
        font-size: calc(15px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 4px;
      }
      .credit {
        position: absolute;
        right: 56px;
        bottom: max(56px, calc(var(--af-dock, 0px) + 14px), var(--af-busy, 0px));
        max-width: 380px;
        text-align: right;
        font: calc(15px * var(--af-fs, 1)) / 1.4 var(--af-sans);
        color: var(--af-ink-3);
      }
      .cell {
        position: absolute;
        display: flex;
        box-sizing: border-box;
        /* ohne Karte: Abstand zur nächsten Überschrift, und bei randlosen Stilen einer zum Bildschirmrand */
        --af-open-gap: 14px;
        padding: var(--af-loose-pad, 0);
        /* Karten nacheinander – erst, wenn der Seitenwechsel die Seite weitgehend eingeblendet hat */
        animation: var(--af-card-anim, af-card-in 1.1s cubic-bezier(0.22, 0.8, 0.24, 1) both);
        animation-duration: calc(0.9s * var(--af-tempo, 1));
        animation-delay: calc(var(--af-motion-delay, 0s) + var(--af-i, 0) * var(--af-stagger, 0ms));
      }
      /* Bildschirmfüllendes Video: jede Verschiebung der Kachel hielte „fixed“ in ihr fest */
      .cell.full {
        animation: none;
      }
      @keyframes af-card-in {
        from {
          opacity: 0;
          transform: translateY(var(--af-rise, 14px)) scale(var(--af-card-scale, 1));
        }
      }
      @keyframes af-fade {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
      }
      /* Ruhe-Atmen: ganz langsam heller und dunkler, Karten leicht versetzt */
      /* Zeitreise: diese Kachel kennt nur das Jetzt */
      .cell {
        transition: filter 0.5s;
      }
      .cell.present {
        filter: opacity(0.34) saturate(0.4);
      }
      :host([breathe]) .cell > * {
        animation: af-breathe 9s ease-in-out infinite;
        animation-delay: calc(var(--af-i, 0) * -1.4s);
      }
      @keyframes af-breathe {
        50% {
          opacity: 0.8;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .cell,
        :host([breathe]) .cell > * {
          animation: none;
        }
      }
      .farview {
        inset: var(--af-far-inset, 56px 56px max(56px, calc(var(--af-dock, 0px) + 28px)));
      }
      .cell > * {
        flex: 1;
        min-width: 0;
      }
      /* Darstellung „als Karte“ – Fläche, Rand und Radius des Stils; Inhalte dürfen die Karte mittig füllen */
      .cell.boxed {
        --af-fill-align: center;
        --af-fill-pad: 0;
        --af-side-pad: 0px;
        --af-pane: transparent;
        --af-pane-border: 0;
        --af-pane-shadow: none;
        --af-pane-filter: none;
        /* Inhalte, die bis an den Kartenrand reichen (Farbflächen): ungültig bei Karten ohne Seitenrand, dann 0 */
        --af-bleed: calc(-1 * var(--af-card-pad, 28px));
        --af-open-gap: 0px;
        /* Farbfeld: jede Kachel ein eigener Ton; das Haar darüber hinaus schließt Rundungslücken im Raster */
        --af-field: var(--af-field-1);
        --af-seam: 0 0 0 1px var(--af-field);
        background:
          /* Zierde des Stils auf der Karte (z. B. Schrauben) */
          var(--af-card-art, none),
          linear-gradient(var(--af-card-tint, var(--af-cover-tint)), var(--af-card-tint, var(--af-cover-tint))),
          color-mix(in srgb, var(--af-field, var(--af-card, var(--af-surface))) var(--af-card-alpha, 100%), transparent);
        border: var(--af-card-border, 1px solid var(--af-line));
        border-top: var(--af-card-rule, var(--af-card-border, 1px solid var(--af-line)));
        border-radius: var(--af-card-radius, 32px);
        /* eigene Kartenform des Stils (z. B. abgeschrägte Ecken) */
        clip-path: var(--af-card-clip, none);
        box-shadow: var(--af-seam, var(--af-card-shadow, none));
        transition: background-color var(--af-field-fade, 0s), box-shadow var(--af-field-fade, 0s);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
        padding: var(--af-card-pad, 28px);
        overflow: hidden;
      }
      .cell.boxed.f1 {
        --af-field: var(--af-field-2);
      }
      .cell.boxed.f2 {
        --af-field: var(--af-field-3);
      }
      .cell.boxed.f3 {
        --af-field: var(--af-field-4);
      }
      .cell.boxed.f4 {
        --af-field: var(--af-field-5);
      }
      /* Papierstreifen unter kleiner Schrift auf der hellen Welle (nur, wo das Bild des Stils zu sehen ist) */
      .root:not(.flat) .cell.slip {
        left: var(--slip-l) !important;
        width: var(--slip-w) !important;
        padding: var(--slip) 26px;
        border-radius: 999px;
        background: var(--af-card);
        box-shadow: var(--af-card-shadow);
      }
      .root:not(.flat) .cell.slip > * {
        --af-align: center;
        --af-valign: center;
        --af-text-align: center;
      }
      /* Antippbar: kurz eindrücken als Rückmeldung */
      .cell.opens {
        cursor: pointer;
      }
      .cell > .more {
        position: absolute;
        top: 14px;
        right: 14px;
        width: 40px;
        height: 40px;
        display: grid;
        place-items: center;
        border-radius: 50%;
        background: color-mix(in srgb, var(--af-bg) 72%, transparent);
        color: var(--af-ink);
        font-size: 20px;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.4s var(--af-ease, ease);
      }
      .cell > .more.on {
        opacity: 1;
      }
      .cell.act {
        cursor: pointer;
        transition: transform 0.25s var(--af-ease, ease), opacity 0.25s, background-color var(--af-field-fade, 0s), box-shadow var(--af-field-fade, 0s);
      }
      .cell.act:active {
        transform: scale(0.985);
        opacity: 0.85;
      }
      .unknown {
        border: 1px dashed var(--af-line);
        border-radius: 12px;
        color: var(--af-ink-3);
        font: 14px var(--af-sans);
        display: grid;
        place-items: center;
      }
      @media (prefers-reduced-motion: reduce) {
        .photo,
        .pic > i {
          animation: none;
        }
        .placed {
          transition: none;
        }
        af-photo-stage ~ :is(.cap, .credit) {
          animation: none;
        }
      }
    `,
  ];

  hass?: Hass;
  /** Zeitreise: Zustände von damals für die Kacheln, die mitreisen */
  past?: Moment;
  page?: PageConfig;
  ctx?: DisplayContext;
  /** performance.now(), ab dem sich Zahlen bewegen (vom Display: nach dem größten Teil des Seitenwechsels) */
  motionAt?: number;
  /** ctx für die Widgets – mit der Bewegung dieser Seite */
  private wctx?: DisplayContext;
  /** Widgets, die beim Seitenwechsel stehen bleiben (gleich auf alter und neuer Seite) */
  keep?: Set<string>;
  /** Verwandeln: wo die bleibenden Kacheln auf der alten Seite standen */
  from?: Map<string, Box>;
  /** Hintergrund steht schon darunter (af-ground): keine eigene Fläche, Signatur und Atmosphäre zeichnen */
  bare = false;
  /** Fernansicht erlaubt: eine Hauptaussage statt der Kacheln, wenn eine Kachel für die Seite spricht (farMain) */
  far = false;
  /** Kacheln dürfen sich beim Antippen groß öffnen; hinting: kurz nach einer Berührung zeigen, welche das sind */
  /** Was Antippen auf diesem Display darf */
  openable: TouchLevel = "view";
  hinting = false;
  /** Feste Kacheln, die über dieser Seite stehen – sie macht ihnen Platz */
  fixed?: FixedTile[];
  /** Nur in der Ebene der festen Kacheln: welche auf der gezeigten Seite fehlen */
  away?: Record<string, Absence>;
  private farCtx?: DisplayContext;
  private calmCtx?: DisplayContext;
  /** CSS-Variablen der Bewegung dieser Seite (am Inhalt, nicht am Host – dessen style setzt das Display) */
  /** hell/dunkel des Displays – das Attribut am Display hinkt beim Umschalten hinterher */
  mode?: "light" | "dark";
  private motionCss = "";
  photo: Photo | null = null;
  /** Inszenierung: welches Foto gerade im Blick ist (für Ort, Datum und Bildquelle) */
  private view?: StageView;
  /** Musik und Laufbänder über der Seite – der Bilderrahmen macht ihnen Platz */
  busy?: Busy;
  grid: Grid = BASE.landscape;
  orientation: Orientation = "landscape";
  private refresh = () => this.requestUpdate();
  private holdTimer?: number;
  private idleTimer?: number;
  /** Stand der Signatur nach der Uhr – einmal je Seite, sonst spränge sie bei jedem neuen Wert */
  private lifeAt = Math.round(Date.now() / 100) / 10 % 86400;
  /** Bewegtes Bild läuft: Sonnenstand und Farbfelder regelmäßig nachführen */
  private moving = false;
  private held = false;

  /** Aktion ans Display melden – dort wird sie ausgeführt (mit Nachfrage, Rückmeldung, Vorschau-Schutz) */
  private act(w: WidgetConfig, kind: "tap_action" | "hold_action"): void {
    const action = w[kind];
    if (action) this.dispatchEvent(new CustomEvent("af-action", { detail: { action, widget: w }, bubbles: true, composed: true }));
  }

  private onDown(w: WidgetConfig): void {
    this.held = false;
    clearTimeout(this.holdTimer);
    if (!w.hold_action) return;
    this.holdTimer = window.setTimeout(() => {
      this.held = true;
      this.act(w, "hold_action");
    }, 600);
  }

  private onClick(e: Event, w: WidgetConfig): void {
    clearTimeout(this.holdTimer);
    if (this.held) {
      this.held = false;
      e.stopPropagation();
    } else if (w.tap_action) {
      e.stopPropagation();
      this.act(w, "tap_action");
    } else if ((e.currentTarget as HTMLElement).querySelector<AfWidget>(WIDGETS[w.type]?.tag ?? "none")?.pickItem?.(e.composedPath())) {
      e.stopPropagation();
    } else if (hasDetail(w, this.ctx?.still, this.openable)) {
      e.stopPropagation();
      this.dispatchEvent(new CustomEvent("af-detail", { detail: { widget: w, el: (e.currentTarget as HTMLElement).querySelector(WIDGETS[w.type].tag), path: e.composedPath() }, bubbles: true, composed: true }));
    }
  }
  private tick?: number;

  connectedCallback(): void {
    super.connectedCallback();
    // Bedingungen neu prüfen: wenn eine Vorlage umschlägt und alle 30 s („kürzlich geändert“ läuft ab)
    templateChanges.addEventListener("change", this.refresh);
    this.tick = window.setInterval(() => {
      if (this.moving || this.page?.widgets?.some((w) => w.show_if?.length)) this.requestUpdate();
    }, 30e3);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    templateChanges.removeEventListener("change", this.refresh);
    clearInterval(this.tick);
    clearTimeout(this.idleTimer);
  }

  /** ctx je Kachel: bleibende (ohne Hochzählen) oder mit eigener Bewegung – je Einstellung einmal angelegt */
  private tileCtxs = new Map<string, DisplayContext>();
  private tileCtx(w: WidgetConfig): DisplayContext | undefined {
    const base = this.keep?.has(w.id) ? this.calmCtx : this.wctx;
    const look = w.look ?? {};
    const own = Number(look.motion_duration) > 0 && look.motion !== "off";
    if (!base?.motion || (!look.motion && !own)) return base;
    const key = `${w.id}|${base === this.calmCtx}|${look.motion ?? ""}|${look.motion_duration ?? ""}`;
    let ctx = this.tileCtxs.get(key);
    if (!ctx) {
      // eigener Stil (ruhig, federnd, einblenden, aus) und/oder eigene Dauer – der Rest wie die Seite
      ctx = { ...base, motion: { ...base.motion, ...(look.motion ? { style: look.motion } : {}), ...(own ? { duration: tileDuration(look) } : {}) } };
      this.tileCtxs.set(key, ctx);
    }
    return ctx;
  }

  /** Eigener Stil der Seite – nicht nachts, nicht auf Bildern (dort bestimmt das Bild die Schriftfarbe), nicht auf E-Ink */
  private get ownTheme(): string | undefined {
    const p = this.page;
    if (!p?.theme || p.palette === "night" || !["none", "color"].includes(p.background?.type ?? "none")) return;
    if (THEME_DEFS.find((x) => x.id === this.ctx?.theme)?.still) return;
    return normalizeTheme(p.theme).theme;
  }

  protected willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("photo")) this.view = undefined;
    if (!changed.has("ctx") && !changed.has("page") && !changed.has("motionAt") && this.wctx) return;
    const theme = this.ownTheme;
    const def = theme ? THEME_DEFS.find((x) => x.id === theme) : undefined;
    const own = motionOf(this.ctx?.config?.design, this.page, theme ?? this.ctx?.theme);
    // Nachts, auf E-Ink und im Standbild lebt nichts
    const motion = own.idle === "live" && (this.page?.palette === "night" || this.ctx?.still) ? { ...own, idle: "off" as const } : own;
    this.wctx = this.ctx && { ...this.ctx, ...(def && { theme: def.id, tiles: !!def.tiles, flap: !!def.flap }), motion, motionAt: this.motionAt, night: this.page?.palette === "night" };
    const told = (this.page?.widgets ?? []).filter((w) => w.type === "rooms").flatMap((w) => ((w.options?.rooms ?? []) as { windows?: string[] }[]).flatMap((r) => r.windows ?? []));
    if (this.wctx) this.wctx.told = told;
    this.farCtx = this.wctx && { ...this.wctx, far: true };
    this.calmCtx = this.wctx && { ...this.wctx, calm: true };
    this.tileCtxs.clear();
    // „initial“ = Standard aus widgetStyles, auch wenn das Display (Design) etwas anderes setzt
    // Ruhe-Atmen: steht die Seite länger als 90 s, atmen die Kacheln langsam – nie still/E-Ink/weniger Bewegung
    if (changed.has("page") || changed.has("ctx")) {
      clearTimeout(this.idleTimer);
      this.removeAttribute("breathe");
      if (!this.away && motion.idle === "breathe" && motion.style !== "off" && !this.ctx?.still && !this.ctx?.calm)
        this.idleTimer = window.setTimeout(() => this.setAttribute("breathe", ""), 90e3);
    }
    this.motionCss = Object.entries({ ...motionVars(motion), ...(this.ctx?.saver && { "--af-live": "paused" }) })
      .map(([k, v]) => `${k}:${v ?? "initial"}`)
      .join(";");
  }

  /** Verwandeln: jede bleibende Kachel gleitet von ihrem alten Platz an den neuen (Größe gleichmäßig, damit nichts verzerrt) */
  protected firstUpdated(): void {
    if (!this.from?.size || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const duration = parseFloat(this.style.getPropertyValue("--t")) * 720;
    for (const el of this.renderRoot.querySelectorAll<HTMLElement>(".cell.stay")) {
      const a = this.from.get(el.dataset.widget ?? "");
      if (!a || !el.offsetWidth || !el.offsetHeight) continue;
      const move = morphFrom(a, { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
      if (move) el.animate([{ transform: move }, { transform: "none" }], { duration, easing: "cubic-bezier(0.65, 0, 0.2, 1)" });
    }
  }

  private renderWidget(w: WidgetConfig, pos: Pos, i: number, ctx = this.tileCtx(w), frame?: Pick<Frame, "g" | "dx" | "dy">) {
    const type = WIDGETS[w.type];
    // Abstand der Kacheln: das Raster bleibt (Editor), jede Kachel rückt um die Hälfte der Differenz nach innen
    const inset = this.ctx?.gap != null ? (this.ctx.gap - this.grid.gap) / 2 : 0;
    const raw = cellRect(frame?.g ?? (this.busy?.lift ? { ...this.grid, h: this.grid.h - this.busy.lift } : this.grid), pos);
    const r = { left: raw.left + inset + (frame?.dx ?? 0), top: raw.top + inset + (frame?.dy ?? 0), width: raw.width - 2 * inset, height: raw.height - 2 * inset };
    const o = w.options ?? {};
    // Die Tagesuhr füllt meist die ganze Seite – ohne eigene Angabe mittig
    const mid = w.type === "dayclock" ? "center" : undefined;
    const face = fontStack(o.typeface);
    const look = w.look ?? {};
    const mix = (c: string, pct: number) => `color-mix(in srgb, ${c} ${pct}%, transparent)`;
    const style = [
      `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;--af-i:${i}`,
      face ? `--af-display:${face};--af-sans:${face}` : "",
      `--af-align:${FLEX[o.align ?? mid] ?? "flex-start"}`,
      `--af-valign:${FLEX[o.valign ?? mid] ?? "flex-start"}`,
      `--af-text-align:${TEXT[o.align ?? mid] ?? "left"}`,
      // Darstellung pro Widget
      look.accent ? `--af-accent:${look.accent};--af-accent-soft:${mix(look.accent, 14)}` : "",
      look.ink ? `--af-ink:${look.ink};--af-ink-2:${mix(look.ink, 66)};--af-ink-3:${mix(look.ink, 40)};color:${look.ink}` : "",
      look.opacity != null ? `opacity:${Math.max(0, Math.min(100, Number(look.opacity))) / 100}` : "",
      look.padding != null ? `padding:${Number(look.padding)}px;--af-card-pad:${Number(look.padding)}px` : "",
      // Bewegung nur dieser Kachel: still oder eigene Dauer (Tempo relativ zur Grunddauer)
      look.motion === "off" ? "--af-bar-anim:none;--af-curve-anim:none;--af-ring-anim:none;--af-dot-anim:none;--af-card-anim:none;--af-glide:0s;--af-live:paused" : "",
      look.motion !== "off" && Number(look.motion_duration) > 0 ? `--af-tempo:${tileDuration(look) / MOTION_BASE};--af-glide:${((0.9 * tileDuration(look)) / MOTION_BASE).toFixed(2)}s` : "",
      // Kachel: Kartenfarbe/-deckkraft, Radius, Rahmen, Glas, Schatten
      look.bg ? `--af-card:${look.bg};--af-field:initial;--af-seam:initial` : "",
      look.bg_opacity != null ? `--af-card-alpha:${Math.max(0, Math.min(100, Number(look.bg_opacity)))}%` : "",
      look.radius != null ? `--af-card-radius:${Number(look.radius)}px` : "",
      look.border ? `--af-card-border:${BORDERS[look.border]};--af-card-rule:${BORDERS[look.border]}` : "",
      look.glass === true ? "--af-card-filter:blur(22px) saturate(1.4)" : look.glass === false ? "--af-card-filter:none" : "",
      look.shadow ? `--af-card-shadow:${SHADOWS[look.shadow]}` : "",
    ]
      .filter(Boolean)
      .join(";");
    if (!type) return html`<div class="cell" style=${style}><div class="unknown">${t("Unbekanntes Widget „{type}“", { type: w.type })}</div></div>`;
    // Meist längst da (Display.show); hier für den Editor und für Kacheln, die erst nachträglich dazukommen
    void loadTiles([w.type]);
    const tag = unsafeStatic(type.tag);
    const trip = this.past && TRAVELS.has(w.type) ? this.past : undefined;
    const opens = hasDetail(w, this.ctx?.still, this.openable);
    // Über dem Musik-Cover als Hintergrund stünde eine Kachelfläche nur im Weg
    const onCover = w.type === "media" && this.page?.background?.type === "music";
    const card = boxed(w, this.ctx?.tiles && !onCover, this.ctx?.theme);
    const slip = !card && this.ctx?.config?.design?.motif !== "none" && onWave(w, pos, this.grid, this.ownTheme ?? this.ctx?.theme);
    const pill = o.size === "small" ? Math.min(r.width, Math.max(r.width / 2, r.height * 1.8)) : r.width;
    const cls = ["cell", o.layout === "fullscreen" ? "full" : "", w.tap_action || w.hold_action ? "act" : "", opens ? "opens" : "", card ? `boxed f${i % 5}` : slip ? "slip" : "", this.keep?.has(w.id) ? "stay" : "", this.past && !trip ? "present" : "", this.away?.[w.id] ? "away" : ""].filter(Boolean).join(" ");
    const zoom = look.size && Number(look.size) !== 100 ? `zoom:${Number(look.size) / 100}` : "";
    // Vorschau im Studio: nur Großansichten sind antippbar – Lampen, Timer und HA-Karten schalten sonst wirklich
    return html`<div
      class=${cls}
      style=${slip ? `${style};--slip:${Math.round(r.height * 0.15)}px;--slip-l:${r.left + r.width - pill}px;--slip-w:${pill}px` : style}
      data-widget=${w.id}
      ?inert=${(!!this.ctx?.preview && !opens) || !!this.away?.[w.id]}
      @pointerdown=${() => this.onDown(w)}
      @pointerup=${() => clearTimeout(this.holdTimer)}
      @pointerleave=${() => clearTimeout(this.holdTimer)}
      @click=${(e: Event) => this.onClick(e, w)}
    >
      ${staticHtml`<${tag} style=${zoom} ?nolabel=${look.label === false} .hass=${trip?.hass ?? this.hass} .options=${o} .ctx=${trip ? tripCtx(trip, ctx) : ctx}></${tag}>`}
      ${opens && o.variant !== "ticker" ? html`<i class="more ${this.hinting ? "on" : ""}" aria-hidden="true">${iconSvg("expand")}</i>` : nothing}
    </div>`;
  }

  /** Letzte Größe je Kachel – wächst oder schrumpft sie (fillGaps), passt das Widget seinen Inhalt neu ein (fitToBox) */
  private sizes = new Map<string, string>();

  protected updated(): void {
    customStyle(this.renderRoot, this.page?.css);
    for (const cell of this.renderRoot.querySelectorAll<HTMLElement>(".cell[data-widget]")) {
      const id = cell.dataset.widget!;
      const size = `${cell.style.width}x${cell.style.height}`;
      if (this.sizes.has(id) && this.sizes.get(id) !== size) (cell.firstElementChild as LitElement | null)?.requestUpdate?.();
      this.sizes.set(id, size);
    }
  }

  /** Mehrere Webcams im Wechsel: diese Anzeige der Seite bekommt die nächste – fest für ihre ganze Dauer */
  private camPick?: { page: string; index: number };

  /** Wetterbild für den Hintergrund: Wetter der Wetter-Kachel dieser Seite, sonst das erste im Haus; still = ruhiges Icon */
  private weatherBackdrop(p: PageConfig, size: "large" | "full") {
    const id =
      (p.widgets.find((w) => w.type === "weather" && w.options?.entity)?.options.entity as string | undefined) ??
      Object.keys(this.hass?.states ?? {}).find((x) => x.startsWith("weather."));
    const s = id ? this.hass?.states[id] : undefined;
    if (!s) return nothing;
    return html`<div class="wbg ${size}" aria-hidden="true">${this.ctx?.still ? iconSvg(weatherIcon(s.state)) : weatherArt(s.state, windKmh(s.attributes))}</div>`;
  }

  private cameraSource(p: PageConfig): { entity?: string; url?: string; refresh?: number; name?: string } {
    const bg = p.background ?? { type: "none" };
    const list = (bg.sources ?? []).filter((s) => s?.url);
    if (!list.length) return { entity: bg.entity, url: bg.url, refresh: bg.refresh, name: bg.name };
    if (this.camPick?.page !== p.id) {
      const index = ((camTurns.get(p.id) ?? -1) + 1) % list.length;
      camTurns.set(p.id, index);
      this.camPick = { page: p.id, index };
    }
    const s = list[this.camPick.index % list.length];
    return { url: s.url, refresh: s.refresh ?? bg.refresh, name: s.name };
  }

  /** Ruhigste Stelle fürs aktuelle Foto – Analyse einmal je Foto; Paare und Hochkant-mit-Rand bleiben, wo sie sind */
  private lumaFor?: string;
  private lumaLate?: string;
  private smartPlace(photo: Photo, layout: Record<string, Pos>, ids: string[]) {
    if (photo.pair || photo.fit) return;
    const luma = lumaOf(photo.url);
    // still/E-Ink: kam die Messung nicht rechtzeitig zum ersten Zeigen, bleibt der Block für dieses Foto stehen
    if (luma === undefined && this.ctx?.still) this.lumaLate = photo.url;
    if (this.lumaLate === photo.url) return;
    if (luma === undefined && this.lumaFor !== photo.url) {
      this.lumaFor = photo.url;
      void loadLuma(photo.url).then(() => this.requestUpdate());
    }
    return luma ? smartShift(layout, ids, this.grid, luma, !!photo.credit || !!(this.page?.background.place_date && photoCaption(photo))) : undefined;
  }

  /** Farbton des Fotos für den Hintergrund; bleibt der Stil, wenn das Bild nicht lesbar ist */
  private mood?: { url: string; hsl?: Hsl };
  private moodCss(mode: string | null | undefined): string {
    const url = this.photo!.url;
    if (this.mood?.url !== url) {
      const mood: { url: string; hsl?: Hsl } = (this.mood = { url });
      void loadPalette(url).then((pal) => {
        if (!pal || this.mood !== mood) return;
        mood.hsl = pal[0];
        this.requestUpdate();
      });
    }
    const c = this.mood?.hsl;
    if (!c) return "";
    const tone = (l: number) => `hsl(${Math.round(c.h)} ${Math.round(Math.min(c.s, 0.38) * 100)}% ${l}%)`;
    return mode === "light" ? `;background:linear-gradient(160deg,${tone(92)},${tone(82)})` : `;background:linear-gradient(160deg,${tone(24)},${tone(11)})`;
  }

  private renderPics(photo: Photo, bg: PageConfig["background"], frame: Frame | undefined, mood: boolean, tint?: string) {
    const g = this.grid;
    const mat = !photo.more?.length;
    const pad = mat ? 48 : 28;
    const area = frame?.pics ?? { left: pad, top: pad, width: g.w - 2 * pad, height: g.h - 2 * pad };
    const all = [photo, ...(photo.more ?? [])];
    const rects = arrange(all.map(aspectOf), area.width, area.height, 18, bg.layout === "row");
    const motion = bg.photo_motion ?? this.ctx?.config?.photos?.motion;
    return all.map((x, i) => {
      const r = rects[i];
      // mehrere bewegte Bilder nebeneinander wirken unruhig: höchstens sanft
      return html`<div
        class="pic ${bg.frame ? `fr-${bg.frame} ${mat ? "" : "thin"}` : mat ? (mood ? "lift" : "mat") : ""}"
        style="left:${r.left + area.left}px;top:${r.top + area.top}px;width:${r.width}px;height:${r.height}px"
      ><i style="background-image:${cssUrl(x.url)};${kenBurns(x.url, mat || bg.photo_motion || motion === "off" ? motion : "soft")}"></i>${tint === "accent" || tint === "duotone" ? html`<div class="tint ${tint}" style="inset:0"><i></i><i></i><i></i></div>` : nothing}</div>`;
    });
  }

  /** Bühne einer Inszenierung; night, E-Ink und „weniger Bewegung“ zeigen ein Standbild */
  private renderStage(photo: Photo, bg: PageConfig["background"], area: Rect, headed: boolean, tint?: string) {
    const motion = bg.photo_motion ?? this.ctx?.config?.photos?.motion;
    return html`<af-photo-stage
      .photo=${photo}
      .area=${area}
      .size=${{ w: this.grid.w, h: this.grid.h }}
      .from=${this.motionAt}
      .pace=${bg.pace}
      .frame=${bg.frame}
      .motion=${motion}
      .tint=${tint}
      .headed=${headed}
      ?calm=${motion === "off"}
      ?still=${!!this.ctx?.still || this.page?.palette === "night" || matchMedia("(prefers-reduced-motion: reduce)").matches}
      @af-photo=${(e: CustomEvent<StageView>) => {
        this.view = e.detail;
        this.requestUpdate();
      }}
    ></af-photo-stage>`;
  }

  /** Beschriftung zum Foto im Blick – wechselt mit ihm */
  private stageCaption(photo: Photo, bg: PageConfig["background"], strip: Frame | undefined, hint: boolean) {
    const all = [photo, ...(photo.more ?? [])];
    const { at, of } = this.view ?? { at: 0, of: "one" };
    const seen = all[at] ?? photo;
    const shown = { ...seen, more: of === "all" ? all.filter((x) => x !== seen) : undefined };
    const cap = this.renderCaption(shown, of === "none" ? { ...bg, place_date: false } : bg, strip, hint);
    const c = bg.place_date && of !== "none" ? photoCaption(shown) : undefined;
    return keyed(`${c?.title}|${c?.sub}|${shown.credit}`, cap);
  }

  private renderCaption(photo: Photo, bg: PageConfig["background"], strip: Frame | undefined, hint: boolean) {
    const c = bg.place_date ? photoCaption(photo) : undefined;
    if (!c) return !photo.credit ? nothing : strip ? this.capBox(html`<small>${photo.credit}</small>`, hint, strip) : html`<div class="credit">${photo.credit}</div>`;
    const text = html`<b>${c.title}</b>${c.sub ? html`<span class="num">${c.sub}</span>` : nothing}${photo.credit ? html`<small>${photo.credit}</small>` : nothing}`;
    return strip ? this.capBox(text, hint, strip) : html`<div class="cap free">${text}</div>`;
  }

  private capBox(text: unknown, hint: boolean, { g, dx, dy, o }: Frame) {
    const r = cellRect(g, o === "portrait" ? { x: 0, y: g.rows - 1, w: 4, h: 1 } : { x: 8, y: g.rows - 2, w: 4, h: hint ? 1 : 2 });
    return html`<div class="cap ${o === "portrait" ? "left" : hint ? "end" : ""}" style="left:${r.left + dx}px;top:${r.top + dy}px;width:${r.width}px;height:${r.height}px">${text}</div>`;
  }

  render() {
    const p = this.page;
    if (!p) return nothing;
    const bg = dressed(p.background ?? { type: "none" }, this.photo);
    const where = { display: this.ctx?.displayId, orientation: this.orientation };
    const widgets = (p.widgets ?? []).filter((w) => checkConditions(this.hass, w.show_if, where));
    // Hochkant: eigene Anordnung oder automatisch gestapelt (aus allen Widgets, damit sie stabil bleibt)
    const full = layoutOf(p.widgets ?? [], this.orientation);
    const shown = widgets.filter((w) => full[w.id]);
    // Fernansicht: die Hauptkachel spricht für die Seite (die Tagesbilanz zeichnet ihre selbst)
    const main = this.far ? farMain(this.hass, p, where) : undefined;
    // Bilderrahmen mit Anordnung: Bilder oben, Uhr und Infos in einer Zeile darunter (passt das nicht: Bilder ganzseitig dahinter)
    const scene = bg.type === "photo" ? this.photo?.scene : undefined;
    const several = bg.type === "photo" && !scene && !!this.photo?.more?.length;
    const mat = !several;
    const framed = !main && photoStrip(p, this.photo, shown, this.orientation, this.grid);
    const toned = !!bg.photo_mood && p.palette !== "night" && !((this.getRootNode() as ShadowRoot).host as HTMLElement | undefined)?.hasAttribute?.("eink");
    const frame = framed
      ? frameOf(this.grid, this.orientation, this.busy, scene ? [1.5] : [this.photo!, ...(this.photo!.more ?? [])].map(aspectOf), mat && !scene ? 48 : 28, mat && !toned ? 34 : 18, bg.layout === "row")
      : undefined;
    const strip = frame && stripLayout(shown, frame.o, frame.g);
    // ohne Ort, Datum und Bildquelle gehört „Dem Wichtigsten“ das ganze Feld rechts
    const hint = strip && frame.o === "landscape" && !this.photo!.credit && !(bg.place_date && photoCaption(this.photo!)) ? shown.find((w) => w.type === "important") : undefined;
    if (strip && hint) strip[hint.id] = { ...strip[hint.id], y: this.grid.rows - STRIP.landscape, h: 2 };
    const layout = strip ?? fillGaps(full, shown.map((w) => w.id));
    // Feste Kacheln: Liegt dort etwas, rückt die ganze Seite zusammen – die Laufbänder haben ihren Platz schon
    const base = this.busy?.lift ? { ...this.grid, h: this.grid.h - this.busy.lift } : this.grid;
    const stand = this.fixed?.length && !main ? standing(this.fixed, p, base, this.orientation, { framed: !!strip, shown }) : undefined;
    const pillars = stand ? this.fixed!.filter((w) => !stand.away[w.id]).map((w) => cellRect(base, fixedPos(w, this.orientation))) : [];
    const moved = stand?.room && within(base, stand.room);
    const rectOf = (w: WidgetConfig, dx = moved?.dx ?? 0, dy = moved?.dy ?? 0) => {
      const r = cellRect(moved?.g ?? this.grid, layout[w.id]);
      return { ...r, left: r.left + dx, top: r.top + dy };
    };
    // Karten erscheinen in Lesereihenfolge nacheinander: Zeile, dann Spalte
    const order = [...shown].sort((a, b) => layout[a.id].y - layout[b.id].y || layout[a.id].x - layout[b.id].x);
    const night = p.palette === "night";
    // Animation: Seite > Design/Stil; nachts nie
    const air = this.ctx?.ambient;
    // abgeschaffte Arten (z. B. „Wie das Wetter“, Sternenflug) zeichnet af-ambient nicht – sie bleiben gültig, zeigen aber nichts
    const asked = night || this.ctx?.still ? "none" : (bg.ambient ?? air?.type ?? "signature");
    // Bewegtes Bild: „passend zum Stil“ (scene) oder eine bestimmte Art. Wo keins zu sehen ist, läuft die Signatur
    const pictured = asked === "scene" ? (this.ctx?.config?.design?.motif === "none" ? undefined : sceneOf(this.wctx?.theme)) : isScene(asked) ? asked : undefined;
    const sight = bg.type === "none" && !bg.weather_art ? pictured : undefined;
    const ambient = (asked === "scene" || isScene(asked)) && !sight ? "signature" : asked;
    const live = this.wctx?.motion?.idle !== "off";
    // Die Zeichnungen kommen erst, wenn sie jemand braucht; bis dahin steht das gewohnte Bild
    const drawn = !!customElements.get("af-scene");
    if (sight && live && !drawn) void import("./scene").then(this.refresh, () => undefined);
    this.moving = !!sight && live && drawn;
    const colored = bg.type === "color" && bg.color;
    // diese Inszenierungen füllen das ganze Display: die Zeile mit Uhr und Infos liegt auf dem Bild
    const bleed = !!scene && ["float", "journey", "story"].includes(scene);
    const onImage = (bg.type === "photo" && (!strip || bleed)) || bg.type === "camera" || bg.type === "music";
    const cover = bg.type === "music" ? musicCover(this.hass, p) : undefined;
    const cam = this.cameraSource(p);
    const kb = this.photo ? kenBurns(this.photo.url, bg.photo_motion ?? this.ctx?.config?.photos?.motion) : "";
    const host = (this.getRootNode() as ShadowRoot).host as (HTMLElement & { hostLook?: { dyed: Set<string>; colorSource(mode: "light" | "dark"): ColorSource } }) | undefined;
    const evening = host?.hasAttribute?.("evening") ?? false;
    const surfaces = onImage && !night && host?.getAttribute?.("mode") === "light" ? onPhotoVars(this.ctx?.theme, (name) => !!host.style.getPropertyValue(name) && !host.hostLook?.dyed.has(name), host.hostLook?.colorSource("dark")) : "";
    const cls = [night ? "night" : "", !this.bare && this.moving && hasFigures(this.wctx?.theme) ? "moving" : "", onImage ? "onphoto" : "", night || colored || onImage || ambient === "flow" ? "flat" : "", this.bare ? "bare" : ""].join(" ");
    const calm = bg.type === "photo" && bg.smart_place && !this.photo?.quiz && !strip && !several && !scene && this.photo ? this.smartPlace(this.photo, layout, shown.map((w) => w.id)) : undefined;
    // nicht dorthin, wo eine feste Kachel steht – und wer schon zusammengerückt ist, bleibt da
    const place = calm && (moved || shown.some((w) => pillars.some((r) => meets(r, rectOf(w, calm.dx, calm.dy))))) ? undefined : calm;
    const tint = bg.type === "photo" && !bg.original ? this.ctx?.config?.design?.photo_tint : undefined;
    const fx = bg.type === "photo" && !scene && !this.ctx?.still ? bg.fx : undefined;
    // Fotos, Kamera und Cover bewegen sich selbst, eine Atmosphäre auch
    const life = !this.bare && ambient === "signature" && live && bg.type !== "photo" && !onImage && !bg.weather_art ? lifeLayer(this.wctx?.theme, this.lifeAt, air, this.ctx?.lite, this.ctx?.saver) : undefined;
    const wbg = bg.weather_art ? this.weatherBackdrop(p, bg.weather_art) : nothing;
    const mode = host?.getAttribute?.("mode");
    const theme = this.ownTheme;
    const face = (this.mode ?? mode) === "light" ? "light" : "dark";
    const source = theme ? { ...host?.hostLook?.colorSource("dark"), set: undefined } : host?.hostLook?.colorSource(face);
    const look = `${theme ? `${pageLook(theme, face, source)};font-family:var(--af-sans);` : ""}${this.moving ? turnedFields(this.wctx?.theme, face, source ?? {}, Date.now(), air?.strength) : ""}`;
    const sky = skyAt(this.hass?.states["sun.sun"], Date.now());
    const picture = this.moving && !this.bare
      ? html`<af-scene .kind=${sight} .w=${this.grid.w} .h=${this.grid.h} .strength=${air?.strength ?? 1} .speed=${air?.speed ?? "slow"} .at=${this.lifeAt} .tint=${air?.color} .dark=${face === "dark"} .night=${sky.night} .p=${sky.p} .rest=${!!this.ctx?.saver}></af-scene>`
      : undefined;
    const mood = strip && toned && !bleed ? this.moodCss(mode) : "";
    // Ort, Datum und Bildquelle frei unten rechts: über die Musik rücken, wenn sie dort steht
    const corner = Math.max(
      this.busy?.w && !this.busy.top && (!this.busy.left || this.busy.w > this.grid.w - 500) ? this.busy.h + 16 : 0,
      ...pillars.filter((r) => r.left + r.width > this.grid.w - 500 && r.top + r.height > this.grid.h - 160).map((r) => Math.round(this.grid.h - r.top + 16)),
    );
    const lift = !frame && corner ? `;--af-busy:${corner}px` : "";
    if (main) void loadTiles(["important"]); // dort steckt die Fernansicht
    const cells = main?.type === "balance"
      ? this.renderWidget(main, { x: 0, y: 0, w: this.grid.cols, h: this.grid.rows }, 0, this.farCtx)
      : main
      ? html`<div class="cell farview" data-widget=${main.id}><af-far .hass=${this.hass} .options=${main} .ctx=${this.wctx}></af-far></div>`
      : repeat(
      shown,
      (w) => w.id,
      (w) => this.renderWidget(strip ? stripAlign(w, strip[w.id], frame!.g, frame!.o) : w, layout[w.id], order.indexOf(w), undefined, frame ?? moved),
    );
    const shade = bg.shade ?? (!main && !this.ctx?.tiles && fillsTop(shown.filter((w) => !boxed(w)).map((w) => layout[w.id]), this.grid.cols, this.grid.rows) ? "wide" : "");
    const hinted = shown.some((w) => w.type === "important");
    const quiz = bg.type === "photo" && !main ? this.photo?.quiz : undefined;
    const spot = quiz && quizSpot(this.grid, [...shown.map((w) => rectOf(w)), ...pillars], this.busy, quiz.kind);
    const cap = this.photo && bg.type === "photo" ? (quiz ? nothing : scene ? this.stageCaption(this.photo, bg, frame, hinted) : this.renderCaption(this.photo, bg, frame, hinted)) : nothing;
    // Steht in der Zeile unter den Bildern nichts, gehört ihnen auch dieser Platz
    const area = frame && { ...frame.pics };
    if (scene && area && !shown.length && !this.photo!.credit && !(bg.place_date && [this.photo!, ...(this.photo!.more ?? [])].some((x) => photoCaption(x)))) {
      const row = cellRect(frame!.g, { x: 0, y: frame!.g.rows - 1, w: 1, h: 1 });
      area.height = row.top + row.height + frame!.dy - area.top;
    }
    // Titel einer Geschichte nur, wenn in der Mitte keine Kachel steht
    const headed = !main && !shown.some((w) => layout[w.id].y < this.grid.rows * 0.66 && layout[w.id].y + layout[w.id].h > this.grid.rows * 0.33);
    return html`<div class="root ${cls} ${frame ? "framed" : ""}" style=${`${look}${this.motionCss}${mood}${lift};${surfaces}${colored && !this.bare ? `background-color:${bg.color}` : ""}`}>
      ${this.photo && scene
        ? html`${this.renderStage(this.photo, bg, area ?? { left: 28, top: 28, width: this.grid.w - 56, height: this.grid.h - 56 }, headed, tint)}${(strip && (!bleed || scene === "float")) || bg.shade === "none" ? nothing : html`<div class="shade ${shade}"></div>`}${cap}`
        : bg.type === "photo" && this.photo && (strip || several)
        ? html`<div>${this.renderPics(this.photo, bg, frame, !!mood, tint)}</div>${strip || bg.shade === "none" ? nothing : html`<div class="shade ${shade}"></div>`}${cap}`
        : bg.type === "photo" && this.photo
        ? html`${this.photo.pair
              ? html`<div class="photo duo" style=${kb}><i style="background-image:${cssUrl(this.photo.url)}"></i><i style="background-image:${cssUrl(this.photo.pair)}"></i></div>`
              : html`<div class="photo ${this.photo.fit ? "fit" : ""}" style="background-image:${cssUrl(this.photo.url)};--img:${cssUrl(this.photo.url)};${kb}"></div>`}
            ${tint === "accent" || tint === "duotone" ? html`<div class="tint ${tint}"><i></i><i></i><i></i></div>` : nothing}
            ${fx ? html`<div class="pfx ${fx}">${fx === "bokeh" ? BOKEH.map((b) => html`<i style=${b}></i>`) : nothing}</div>` : nothing}
            ${bg.shade === "none"
              ? nothing
              : html`<div class="shade ${shade}" style=${place ? `transform:scale(${place.flipX ? -1 : 1},${place.flipY ? -1 : 1})` : ""}></div>`}
            ${cap}`
        : nothing}
      ${this.photo && bg.type === "photo" && (scene || strip || several) && this.openable === "control" ? html`<div class="photo calm" style="background-image:${cssUrl(this.photo.url)}"></div>` : nothing}
      ${bg.type === "music"
        ? html`<div class="mbg ${cover ? "" : "none"}" style=${cover ? `background-image:${cssUrl(cover)}` : ""}></div>
            <div class="mveil"></div>`
        : nothing}
      ${bg.type === "camera" && (cam.entity || cam.url)
        ? html`<af-camera-view
              class="bgcam"
              .hass=${this.hass}
              .entity=${cam.url ? undefined : cam.entity}
              .url=${cam.url}
              .mode=${cam.refresh === 0 ? "live" : "snapshot"}
              .refresh=${cam.refresh ?? 20}
              .osd=${t("Kamera").toUpperCase()}
            ></af-camera-view>
            ${bg.shade === "none" ? nothing : html`<div class="shade cam ${bg.shade ?? ""}"></div>`}
            ${cam.name ? html`<div class="credit">${cam.name}</div>` : nothing}`
        : nothing}
      ${!this.bare && !["none", "signature"].includes(ambient) && !sight
        ? html`<af-ambient .type=${ambient} .strength=${air?.strength ?? 1} .speed=${air?.speed ?? "slow"} .calm=${evening} .tint=${air?.color} .small=${!!this.ctx?.preview} .rest=${!!this.ctx?.saver}></af-ambient>`
        : nothing}
      ${picture ?? nothing}
      ${life ?? nothing}
      ${wbg}
      ${spot
        ? html`<af-photo-quiz
            class=${spot.low ? "" : "top"}
            data-align=${spot.align}
            style="left:${spot.left}px;top:${spot.top}px;width:${spot.width}px;height:${spot.height}px"
            .photo=${this.photo}
            .from=${this.motionAt}
            ?still=${!!this.ctx?.still}
          ></af-photo-quiz>`
        : nothing}
      ${spot?.blocked
        ? nothing
        : bg.type === "photo" && bg.smart_place
        ? html`<div class="placed ${this.ctx?.still ? "still" : ""}" style=${place ? `transform:translate(${place.dx}px,${place.dy}px)` : ""}>${cells}</div>`
        : cells}
    </div>`;
  }
}

define("af-page", AfPage);

/** Stehender Hintergrund unter den Seiten: eine Seite ohne Kacheln – so sieht er genau aus wie der einer Seite */
define("af-ground", class extends AfPage {});

/** Feste Kacheln über den Seiten: ebenso eine Seite, aber nur Kacheln und kein Hintergrund – sie bleibt beim Seitenwechsel stehen */
define("af-fixed", class extends AfPage {});

/**
 * Hintergrund, den sich Seiten teilen: die Fläche des Stils oder eine Farbe, samt Signatur oder Atmosphäre.
 * Foto, Kamera, Musik-Cover und Wetterbild gehören zu ihrer Seite und wechseln mit ihr.
 */
export const groundOf = (p: PageConfig): PageConfig | undefined => {
  const { type, color, ambient, weather_art } = p.background ?? { type: "none" };
  if (!["none", "color"].includes(type) || weather_art) return undefined;
  const idle = p.motion?.idle;
  return { id: "ground", name: "", duration: 0, palette: p.palette, theme: p.theme, ...(idle && { motion: { idle } }), background: { type, color, ambient }, widgets: [] } as PageConfig;
};
