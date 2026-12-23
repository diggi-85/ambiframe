// Eine Seite: Hintergrund (Foto/Farbe/Kamera) und Widgets im Raster der Bühne (quer 12×8, hoch 8×12)
import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { repeat } from "lit/directives/repeat.js";
import { html as staticHtml, unsafeStatic } from "lit/static-html.js";
import type { DisplayContext } from "../data";
import { fontStack } from "../fonts";
import { MOTION_BASE, motionOf, motionVars, nightTokens, onPhotoVars, themeLife, photoTokens, stillStyles } from "../styles";

/** URL sicher für CSS (Hochkomma, Klammern im Dateinamen) */
/**
 * Langsames Zoomen/Schwenken je Foto in wechselnder Richtung (rein, raus, Schwenk, zur anderen Ecke) – fest je Bild,
 * damit es beim Neuzeichnen nicht springt. Stärke: soft halb, strong 1,8-fach; off = steht.
 */
export const kenBurns = (url: string, motion?: string): string => {
  if (motion === "off") return "--af-photo-motion:none";
  const k = motion === "soft" ? 0.5 : motion === "strong" ? 1.8 : 1;
  let h = 0;
  for (const c of url) h = (h * 31 + c.charCodeAt(0)) | 0;
  const v = [
    [0.02, 0, 0, 0.12, -1.2, -0.8],
    [0.12, 1, 0.6, 0.02, 0, 0],
    [0.08, -2, 0, 0.08, 2, 0],
    [0.02, 0, 0, 0.12, 1.2, 0.8],
  ][Math.abs(h) % 4];
  const t = (s: number, x: number, y: number) => `scale(${(1 + s * k).toFixed(3)}) translate(${(x * k).toFixed(2)}%,${(y * k).toFixed(2)}%)`;
  return `--kb-a:${t(v[0], v[1], v[2])};--kb-b:${t(v[3], v[4], v[5])}`;
};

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

export const cssUrl = (u: string): string => `url(${JSON.stringify(u)})`;
import type { Hass, PageConfig, Photo, WidgetConfig } from "../types";
import { templateChanges } from "../template";
import { checkConditions, customStyle } from "../util";
import { define } from "../widgets/base";
import { WIDGETS } from "../widgets/registry";
import { farMain } from "../statement";
import { weatherArt, weatherArtStyles, windKmh } from "../widgets/weather-art";
import { iconSvg, weatherIcon } from "../icons";
import "../widgets/media";
import "./ambient";

import { BASE, cellRect, layoutOf, type Grid, type Orientation, type Pos } from "./grid";
import { calmest, loadLuma, lumaOf, type Luma } from "./cover";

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
const FREE = new Set(["hometiles", "pills", "clock", "date", "dayclock", "text", "image", "camera", "card", "infoline", "important", "wordclock", "pixel", "radar", "map", "news", "daily", "pet", "balance", "today"]);

/** Als Kachel zeigen: per Widget (look.card) oder automatisch im Kachel-Stil */
export const boxed = (w: WidgetConfig, tiles?: boolean): boolean =>
  w.look?.card ?? (!!tiles && !FREE.has(w.type) && w.options?.style !== "card" && w.options?.variant !== "card");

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

export class AfPage extends LitElement {
  static properties = {
    hass: { attribute: false },
    page: { attribute: false },
    ctx: { attribute: false },
    photo: { attribute: false },
    grid: { attribute: false },
    orientation: { attribute: false },
    motionAt: { attribute: false },
    keep: { attribute: false },
    far: { type: Boolean },
  };

  static styles = [
    nightTokens,
    photoTokens,
    stillStyles,
    weatherArtStyles,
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
          var(--af-bg-art, none);
        background-size: 100% 100%, 100% 100%, 100% 100%, var(--af-bg-size, auto);
        color: var(--af-ink);
        overflow: hidden;
      }
      .root.flat {
        background-image: none;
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
      :host(.keep:not(.out)) .root > :not(.stay) {
        animation: af-in calc(var(--t) * 0.62) ease calc(var(--t) * 0.38) backwards;
      }
      :host(.keep.out) .root > :not(.stay) {
        animation: af-out calc(var(--t) * 0.48) ease both;
      }
      :host(.keep.out) .root > .stay {
        visibility: hidden;
      }
      .cell.stay {
        animation: none;
        --af-bar-anim: none;
        --af-curve-anim: none;
        --af-ring-anim: none;
        --af-dot-anim: none;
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
      .cell.act > * {
        transition: transform 0.15s ease;
      }
      .cell.act:active > * {
        transform: scale(0.97);
      }
      :host-context([evening]) .photo:not(.orig) {
        filter: brightness(0.8) saturate(0.88);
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
      /* Fotos tönen: Ebenen über dem Foto, die sich mit ihm mischen (nur CSS, folgt Palette und Hell/Dunkel) */
      .tint {
        position: absolute;
        inset: var(--af-photo-inset, 0);
        pointer-events: none;
      }
      /* E-Ink zeigt Graustufen – keine Farbe zurück ins Foto */
      :host-context([eink]) .tint {
        display: none;
      }
      .tint i {
        position: absolute;
        inset: 0;
      }
      .tint.accent i:first-child {
        background: var(--af-accent);
        mix-blend-mode: color;
        opacity: 0.28;
      }
      /* Duoton: entsättigen, Lichter in Akzentfarbe, Schatten in Hintergrundfarbe – dunkel genug für weiße Schrift */
      .tint.duotone i:nth-child(1) {
        background: #808080;
        mix-blend-mode: saturation;
        opacity: 0.88;
      }
      .tint.duotone i:nth-child(2) {
        background: color-mix(in srgb, var(--af-accent) 70%, #fff);
        mix-blend-mode: multiply;
      }
      .tint.duotone i:nth-child(3) {
        background: color-mix(in srgb, var(--af-bg) 35%, #000);
        mix-blend-mode: lighten;
      }
      .credit {
        position: absolute;
        right: 56px;
        bottom: max(56px, calc(var(--af-dock, 0px) + 14px));
        max-width: 380px;
        text-align: right;
        font: calc(15px * var(--af-fs, 1)) / 1.4 var(--af-sans);
        color: var(--af-ink-3);
      }
      .cell {
        position: absolute;
        display: flex;
        box-sizing: border-box;
        /* Karten nacheinander – erst, wenn der Seitenwechsel die Seite weitgehend eingeblendet hat */
        animation: var(--af-card-anim, af-card-in 1.1s cubic-bezier(0.22, 0.8, 0.24, 1) both);
        animation-duration: calc(0.9s * var(--af-tempo, 1));
        animation-delay: calc(var(--af-motion-delay, 0s) + var(--af-i, 0) * var(--af-stagger, 0ms));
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
      /* Leises Leben hinter den Kacheln (motion.idle: live), Motiv je Stil – nur Verschieben und Deckkraft, das kostet kaum etwas */
      .life,
      .life::before,
      .life::after {
        position: absolute;
        pointer-events: none;
      }
      .life {
        inset: 0;
        overflow: hidden;
        --lamp: rgba(255, 238, 210, 0.075);
      }
      .life.light {
        --lamp: rgba(255, 255, 255, 0.62);
      }
      .life::before,
      .life::after {
        content: "";
        will-change: transform, opacity;
      }
      /* weicher Schein wandert */
      .life.glow::before {
        width: 80%;
        aspect-ratio: 1;
        left: -25%;
        top: -30%;
        background: radial-gradient(closest-side, color-mix(in srgb, var(--af-accent) 17%, transparent), transparent);
        animation: life-wander 34s ease-in-out infinite alternate;
      }
      .life.glow::after {
        display: none;
      }
      @keyframes life-wander {
        50% {
          transform: translate(55%, 40%) scale(1.12);
        }
        to {
          transform: translate(85%, -5%);
        }
      }
      /* Fensterlicht: vier Scheiben fallen schräg auf die Wand, eine Wolke zieht vorbei */
      .life.window::before {
        width: 46%;
        height: 104%;
        left: 34%;
        top: -14%;
        background: linear-gradient(90deg, var(--lamp) 0 47%, transparent 47% 53%, var(--lamp) 53%);
        -webkit-mask: linear-gradient(#000 0 48%, transparent 48% 52%, #000 52%);
        mask: linear-gradient(#000 0 48%, transparent 48% 52%, #000 52%);
        filter: blur(9px);
        animation: life-sun 46s ease-in-out infinite alternate, life-cloud 13s ease-in-out infinite alternate;
      }
      .life.window::after {
        display: none;
      }
      @keyframes life-sun {
        from {
          transform: skewX(-24deg) translateX(-34%);
        }
        to {
          transform: skewX(-15deg) translateX(46%);
        }
      }
      @keyframes life-cloud {
        from {
          opacity: 0.35;
        }
      }
      /* ein Glanz zieht ab und zu über die Fläche */
      .life.sheen::before {
        width: 26%;
        height: 160%;
        left: 0;
        top: -30%;
        background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--af-accent) 22%, transparent), transparent);
        animation: life-sheen 15s ease-in-out infinite;
      }
      .life.sheen::after {
        display: none;
      }
      @keyframes life-sheen {
        0%,
        62% {
          transform: translateX(-130%) rotate(16deg);
        }
        100% {
          transform: translateX(420%) rotate(16deg);
        }
      }
      /* Bildschirm: eine breite, blasse Zeile läuft durch */
      .life.scan::before {
        left: 0;
        right: 0;
        top: 0;
        height: 26%;
        background: linear-gradient(transparent, color-mix(in srgb, var(--af-accent) 11%, transparent) 80%, transparent);
        animation: life-scan 10s linear infinite;
      }
      .life.scan::after {
        display: none;
      }
      @keyframes life-scan {
        from {
          transform: translateY(-110%);
        }
        to {
          transform: translateY(400%);
        }
      }
      /* Kerzenschein von unten, unregelmäßig */
      .life.candle::before,
      .life.candle::after {
        width: 62%;
        height: 80%;
        bottom: -42%;
        left: -16%;
        background: radial-gradient(closest-side, color-mix(in srgb, var(--af-accent) 34%, transparent), transparent);
        transform-origin: 50% 100%;
        animation: life-candle 7s ease-in-out infinite;
      }
      .life.candle::after {
        left: auto;
        right: -16%;
        animation-duration: 9.4s;
        animation-delay: -3s;
      }
      @keyframes life-candle {
        0%,
        100% {
          opacity: 0.8;
        }
        14% {
          opacity: 1;
          transform: scale(1.05);
        }
        22% {
          opacity: 0.68;
        }
        31% {
          opacity: 0.95;
        }
        55% {
          opacity: 0.6;
          transform: scale(0.95);
        }
        63% {
          opacity: 0.9;
        }
        80% {
          opacity: 0.7;
          transform: scale(1.02);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .life {
          display: none;
        }
      }
      /* Ruhe-Atmen: ganz langsam heller und dunkler, Karten leicht versetzt */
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
        inset: 56px 56px max(56px, calc(var(--af-dock, 0px) + 28px));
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
        background:
          /* Zierde des Stils auf der Karte (z. B. Schrauben) */
          var(--af-card-art, none),
          linear-gradient(var(--af-card-tint, var(--af-cover-tint)), var(--af-card-tint, var(--af-cover-tint))),
          color-mix(in srgb, var(--af-card, var(--af-surface)) var(--af-card-alpha, 100%), transparent);
        border: var(--af-card-border, 1px solid var(--af-line));
        border-top: var(--af-card-rule, var(--af-card-border, 1px solid var(--af-line)));
        border-radius: var(--af-card-radius, 32px);
        /* eigene Kartenform des Stils (z. B. abgeschrägte Ecken) */
        clip-path: var(--af-card-clip, none);
        box-shadow: var(--af-card-shadow, none);
        backdrop-filter: var(--af-card-filter, none);
        -webkit-backdrop-filter: var(--af-card-filter, none);
        padding: var(--af-card-pad, 28px);
        overflow: hidden;
      }
      /* Antippbar: kurz eindrücken als Rückmeldung */
      .cell.act {
        cursor: pointer;
        transition: transform 0.25s var(--af-ease, ease), opacity 0.25s;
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
        .photo {
          animation: none;
        }
        .placed {
          transition: none;
        }
      }
    `,
  ];

  hass?: Hass;
  page?: PageConfig;
  ctx?: DisplayContext;
  /** performance.now(), ab dem sich Zahlen bewegen (vom Display: nach dem größten Teil des Seitenwechsels) */
  motionAt?: number;
  /** ctx für die Widgets – mit der Bewegung dieser Seite */
  private wctx?: DisplayContext;
  /** Widgets, die beim Seitenwechsel stehen bleiben (gleich auf alter und neuer Seite) */
  keep?: Set<string>;
  /** Fernansicht erlaubt: eine Hauptaussage statt der Kacheln, wenn eine Kachel für die Seite spricht (farMain) */
  far = false;
  private farCtx?: DisplayContext;
  private calmCtx?: DisplayContext;
  /** CSS-Variablen der Bewegung dieser Seite (am Inhalt, nicht am Host – dessen style setzt das Display) */
  private motionCss = "";
  photo: Photo | null = null;
  grid: Grid = BASE.landscape;
  orientation: Orientation = "landscape";
  private refresh = () => this.requestUpdate();
  private holdTimer?: number;
  private idleTimer?: number;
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
    }
  }
  private tick?: number;

  connectedCallback(): void {
    super.connectedCallback();
    // Bedingungen neu prüfen: wenn eine Vorlage umschlägt und alle 30 s („kürzlich geändert“ läuft ab)
    templateChanges.addEventListener("change", this.refresh);
    this.tick = window.setInterval(() => {
      if (this.page?.widgets?.some((w) => w.show_if?.length)) this.requestUpdate();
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

  protected willUpdate(changed: PropertyValues<this>): void {
    if (!changed.has("ctx") && !changed.has("page") && !changed.has("motionAt") && this.wctx) return;
    const own = motionOf(this.ctx?.config?.design, this.page, this.ctx?.theme);
    // Nachts, auf E-Ink und im Standbild lebt nichts
    const motion = own.idle === "live" && (this.page?.palette === "night" || this.ctx?.still) ? { ...own, idle: "off" as const } : own;
    this.wctx = this.ctx && { ...this.ctx, motion, motionAt: this.motionAt, night: this.page?.palette === "night" };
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
      if (motion.idle === "breathe" && motion.style !== "off" && !this.ctx?.still && !this.ctx?.calm)
        this.idleTimer = window.setTimeout(() => this.setAttribute("breathe", ""), 90e3);
    }
    this.motionCss = Object.entries(motionVars(motion))
      .map(([k, v]) => `${k}:${v ?? "initial"}`)
      .join(";");
  }

  private renderWidget(w: WidgetConfig, pos: Pos, i: number, ctx = this.tileCtx(w)) {
    const type = WIDGETS[w.type];
    // Abstand der Kacheln: das Raster bleibt (Editor), jede Kachel rückt um die Hälfte der Differenz nach innen
    const inset = this.ctx?.gap != null ? (this.ctx.gap - this.grid.gap) / 2 : 0;
    const raw = cellRect(this.grid, pos);
    const r = { left: raw.left + inset, top: raw.top + inset, width: raw.width - 2 * inset, height: raw.height - 2 * inset };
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
      look.padding != null ? `padding:${Number(look.padding)}px` : "",
      // Bewegung nur dieser Kachel: still oder eigene Dauer (Tempo relativ zur Grunddauer)
      look.motion === "off" ? "--af-bar-anim:none;--af-curve-anim:none;--af-ring-anim:none;--af-dot-anim:none;--af-card-anim:none;--af-glide:0s;--af-live:paused" : "",
      look.motion !== "off" && Number(look.motion_duration) > 0 ? `--af-tempo:${tileDuration(look) / MOTION_BASE};--af-glide:${((0.9 * tileDuration(look)) / MOTION_BASE).toFixed(2)}s` : "",
      // Kachel: Kartenfarbe/-deckkraft, Radius, Rahmen, Glas, Schatten
      look.bg ? `--af-card:${look.bg}` : "",
      look.bg_opacity != null ? `--af-card-alpha:${Math.max(0, Math.min(100, Number(look.bg_opacity)))}%` : "",
      look.radius != null ? `--af-card-radius:${Number(look.radius)}px` : "",
      look.border ? `--af-card-border:${BORDERS[look.border]};--af-card-rule:${BORDERS[look.border]}` : "",
      look.glass === true ? "--af-card-filter:blur(22px) saturate(1.4)" : look.glass === false ? "--af-card-filter:none" : "",
      look.shadow ? `--af-card-shadow:${SHADOWS[look.shadow]}` : "",
    ]
      .filter(Boolean)
      .join(";");
    if (!type) return html`<div class="cell" style=${style}><div class="unknown">Unbekanntes Widget „${w.type}“</div></div>`;
    const tag = unsafeStatic(type.tag);
    const cls = ["cell", w.tap_action || w.hold_action ? "act" : "", boxed(w, this.ctx?.tiles) ? "boxed" : "", this.keep?.has(w.id) ? "stay" : ""].filter(Boolean).join(" ");
    const zoom = look.size && Number(look.size) !== 100 ? `zoom:${Number(look.size) / 100}` : "";
    return html`<div
      class=${cls}
      style=${style}
      data-widget=${w.id}
      @pointerdown=${() => this.onDown(w)}
      @pointerup=${() => clearTimeout(this.holdTimer)}
      @pointerleave=${() => clearTimeout(this.holdTimer)}
      @click=${(e: Event) => this.onClick(e, w)}
    >
      ${staticHtml`<${tag} style=${zoom} ?nolabel=${look.label === false} .hass=${this.hass} .options=${o} .ctx=${ctx}></${tag}>`}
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
    return luma ? smartShift(layout, ids, this.grid, luma, !!photo.credit) : undefined;
  }

  render() {
    const p = this.page;
    if (!p) return nothing;
    const bg = p.background ?? { type: "none" };
    const where = { display: this.ctx?.displayId, orientation: this.orientation };
    const widgets = (p.widgets ?? []).filter((w) => checkConditions(this.hass, w.show_if, where));
    // Hochkant: eigene Anordnung oder automatisch gestapelt (aus allen Widgets, damit sie stabil bleibt)
    const full = layoutOf(p.widgets ?? [], this.orientation);
    const shown = widgets.filter((w) => full[w.id]);
    const layout = fillGaps(full, shown.map((w) => w.id));
    // Karten erscheinen in Lesereihenfolge nacheinander: Zeile, dann Spalte
    const order = [...shown].sort((a, b) => layout[a.id].y - layout[b.id].y || layout[a.id].x - layout[b.id].x);
    const night = p.palette === "night";
    // Animation: Seite > Design/Stil; nachts nie
    const base = this.ctx?.ambient;
    // abgeschaffte Arten (z. B. „Wie das Wetter“, Sternenflug) zeichnet af-ambient nicht – sie bleiben gültig, zeigen aber nichts
    const ambient = night || this.ctx?.still ? "none" : (bg.ambient ?? base?.type ?? "none");
    const colored = bg.type === "color" && bg.color;
    const onImage = bg.type === "photo" || bg.type === "camera" || bg.type === "music";
    const cover = bg.type === "music" ? musicCover(this.hass, p) : undefined;
    const cam = this.cameraSource(p);
    const kb = this.photo ? kenBurns(this.photo.url, this.ctx?.config?.photos?.motion) : "";
    const host = (this.getRootNode() as ShadowRoot).host as HTMLElement | undefined;
    const evening = host?.hasAttribute?.("evening") ?? false;
    const surfaces = onImage && !night && host?.getAttribute?.("mode") === "light" ? onPhotoVars(this.ctx?.theme, (name) => !!host.style.getPropertyValue(name)) : "";
    const cls = [night ? "night" : "", onImage ? "onphoto" : "", night || colored || onImage || ambient === "flow" ? "flat" : ""].join(" ");
    const place = bg.type === "photo" && bg.smart_place && this.photo ? this.smartPlace(this.photo, layout, shown.map((w) => w.id)) : undefined;
    const tint = bg.type === "photo" && !bg.original ? this.ctx?.config?.design?.photo_tint : undefined;
    const fx = bg.type === "photo" && !this.ctx?.still ? bg.fx : undefined;
    // Fotos, Kamera und Cover bewegen sich selbst, eine Atmosphäre auch
    const life = this.wctx?.motion?.idle === "live" && !onImage && !bg.weather_art && ambient === "none" ? themeLife(this.ctx?.theme) : undefined;
    const wbg = bg.weather_art ? this.weatherBackdrop(p, bg.weather_art) : nothing;
    // Fernansicht: die Hauptkachel spricht für die Seite (die Tagesbilanz zeichnet ihre selbst)
    const main = this.far ? farMain(this.hass, p, where) : undefined;
    const cells = main?.type === "balance"
      ? this.renderWidget(main, { x: 0, y: 0, w: this.grid.cols, h: this.grid.rows }, 0, this.farCtx)
      : main
      ? html`<div class="cell farview" data-widget=${main.id}><af-far .hass=${this.hass} .options=${main} .ctx=${this.wctx}></af-far></div>`
      : repeat(
      shown,
      (w) => w.id,
      (w) => this.renderWidget(w, layout[w.id], order.indexOf(w)),
    );
    return html`<div class="root ${cls}" style=${`${this.motionCss};${surfaces}${colored ? `background-color:${bg.color}` : ""}`}>
      ${bg.type === "photo" && this.photo
        ? html`${this.photo.pair
              ? html`<div class="photo duo" style=${kb}><i style="background-image:${cssUrl(this.photo.url)}"></i><i style="background-image:${cssUrl(this.photo.pair)}"></i></div>`
              : html`<div class="photo ${this.photo.fit ? "fit" : ""} ${bg.original ? "orig" : ""}" style="background-image:${cssUrl(this.photo.url)};--img:${cssUrl(this.photo.url)};${kb}"></div>`}
            ${tint === "accent" || tint === "duotone" ? html`<div class="tint ${tint}"><i></i><i></i><i></i></div>` : nothing}
            ${fx ? html`<div class="pfx ${fx}">${fx === "bokeh" ? BOKEH.map((b) => html`<i style=${b}></i>`) : nothing}</div>` : nothing}
            ${bg.shade === "none"
              ? nothing
              : html`<div class="shade ${bg.shade ?? ""}" style=${place ? `transform:scale(${place.flipX ? -1 : 1},${place.flipY ? -1 : 1})` : ""}></div>`}
            ${this.photo.credit ? html`<div class="credit">${this.photo.credit}</div>` : nothing}`
        : nothing}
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
              .osd=${"KAMERA"}
            ></af-camera-view>
            ${bg.shade === "none" ? nothing : html`<div class="shade cam ${bg.shade ?? ""}"></div>`}
            ${cam.name ? html`<div class="credit">${cam.name}</div>` : nothing}`
        : nothing}
      ${ambient !== "none"
        ? html`<af-ambient .type=${ambient} .strength=${base?.strength ?? 1} .speed=${base?.speed ?? "slow"} .calm=${evening} .tint=${base?.color} .small=${!!this.ctx?.preview}></af-ambient>`
        : nothing}
      ${life ? html`<div class="life ${life} ${host?.getAttribute?.("mode") === "light" ? "light" : ""}" aria-hidden="true"></div>` : nothing}
      ${wbg}
      ${bg.type === "photo" && bg.smart_place
        ? html`<div class="placed ${this.ctx?.still ? "still" : ""}" style=${place ? `transform:translate(${place.dx}px,${place.dy}px)` : ""}>${cells}</div>`
        : cells}
    </div>`;
  }
}

define("af-page", AfPage);
