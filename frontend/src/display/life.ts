// Signatur des Stils: jeder Stil hat eine eigene, sehr ruhige Bewegung im Hintergrund (design.ambient fehlt oder „signature“).
// Bewegt werden nur Lage und Deckkraft fertiger Ebenen – das kostet kaum etwas und läuft auch auf schwachen Tablets.
// Aufbau immer gleich: zwei Lichter <i> mit je einem Kern <b>; das Motiv entscheidet, was sie sind.
import { css, html, unsafeCSS } from "lit";
import { lifeOf } from "../styles";
import type { AmbientSettings } from "./ambient";

/** strength 1–3 (dezent, mittel, deutlich), speed normal = etwas zügiger */
export const lifeLayer = (theme: string | undefined, at: number, a?: Partial<AmbientSettings>, lite = false, rest = false) => {
  const l = lifeOf(theme);
  if (!l) return undefined;
  const vars = Object.entries(l.vars ?? {}).map(([k, v]) => `--${k}:${v}`);
  // --at: Zeitpunkt in der Bewegung nach der Uhr – so geht sie über den Seitenwechsel hinweg weiter, statt neu zu beginnen
  const style = [`--at:-${at}s`, `opacity:${[0.72, 0.86, 1][(a?.strength ?? 1) - 1] ?? 0.72}`, a?.speed === "normal" ? "--ls:0.6" : "", ...vars, a?.color ? `--lc:${a.color}` : ""].filter(Boolean).join(";");
  return html`<div class="life ${l.motif} ${lite ? "lite" : ""} ${rest ? "rest" : ""}" style=${style} aria-hidden="true"><i><b></b></i><i><b></b></i></div>`;
};

const DAY = 864e5;
/** Wo Sonne oder Mond gerade stehen: p = 0 geht auf … 1 geht unter (ohne sun.sun: 6 und 18 Uhr) */
export const skyAt = (sun: { attributes: Record<string, any> } | undefined, now: number) => {
  const at = (key: string, hour: number) => Date.parse(sun?.attributes[key]) || new Date(now).setHours(hour, 0, 0, 0);
  const mod = (ms: number) => ((ms % DAY) + DAY) % DAY;
  const rise = at("next_rising", 6);
  const day = mod(at("next_setting", 18) - rise);
  const since = mod(now - rise);
  const night = since >= day;
  return { night, p: night ? (since - day) / (DAY - day) : since / day };
};

const svg = (w: number, h: number, body: string) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}' preserveAspectRatio='none'>${body}</svg>`)}")`;

/** Feine Höhenlinien; eine Periode ist halb so breit wie das Bild, dadurch läuft es ohne Naht */
const lines = (n: number, amp: number, phase: number) =>
  svg(1600, 600, `<g fill='none' stroke='#000' stroke-width='1.3'>${Array.from({ length: n }, (_, k) => {
    const pts = Array.from({ length: 81 }, (_, i) => {
      const x = i * 20;
      const p = (x / 800) * 2 * Math.PI;
      const y = 300 + (k - n / 2) * 17 + Math.sin(p + phase + k * 0.13) * amp + Math.sin(2 * p + phase * 2 - k * 0.21) * amp * 0.38;
      return `${x} ${y.toFixed(1)}`;
    });
    return `<path stroke-opacity='${(1 - Math.abs(k - n / 2) / (n * 0.62)).toFixed(2)}' d='M${pts.join("L")}'/>`;
  }).join("")}</g>`);

/** Zweig als Schatten an der Wand: Stiel mit paarigen Blättern; slim = schmale Blätter (Olive), sonst runde (Eukalyptus) */
const twig = (slim: boolean) =>
  svg(400, 700, `<g><path d='M200 700C215 480 190 260 215 20' fill='none' stroke='#000' stroke-width='5'/>${Array.from({ length: 9 }, (_, i) => {
    const y = 640 - i * 68;
    const s = 1 - i * 0.055;
    return [-1, 1]
      .map((d) => `<ellipse cx='${204 + d * (slim ? 66 : 58) * s}' cy='${y - 26}' rx='${(slim ? 66 : 50) * s}' ry='${(slim ? 13 : 33) * s}' transform='rotate(${d * (slim ? -34 : -24)} 204 ${y})'/>`)
      .join("");
  }).join("")}</g>`);

const CLOUD = svg(400, 160, "<path d='M60 150a48 48 0 0 1 4-96 78 78 0 0 1 146-22 58 58 0 0 1 88 26 46 46 0 0 1 36 92z'/>");

const mask = (m: string) => unsafeCSS(`-webkit-mask:${m};mask:${m};`);

export const lifeStyles = css`
  .life,
  .life i,
  .life b {
    position: absolute;
    display: block;
    pointer-events: none;
  }
  .life {
    inset: 0;
    overflow: hidden;
    /* Farbe des Motivs, zweite Farbe, Tempo */
    --lc: var(--af-accent);
    --l2: var(--af-cold, var(--af-accent));
    --ls: 1;
  }
  .life i,
  .life b {
    animation-delay: var(--at, 0s);
    animation-timing-function: ease-in-out;
    animation-iteration-count: infinite;
    animation-direction: alternate;
  }
  /* schwaches Gerät: ein Licht genügt */
  .life.lite i + i {
    display: none;
  }
  /* Grafik schonen: steht dort, wo es nach der Uhr gerade wäre */
  .life.rest i,
  .life.rest b {
    animation-play-state: paused !important;
  }

  /* Schein: zwei weiche Lichter kreisen sehr langsam umeinander */
  .life.glow i {
    width: 78%;
    aspect-ratio: 1;
    left: -22%;
    top: -34%;
    background: radial-gradient(closest-side, color-mix(in srgb, var(--lc) 19%, transparent), color-mix(in srgb, var(--lc) 7%, transparent) 55%, transparent);
    animation-name: life-wander;
    animation-duration: calc(71s * var(--ls));
  }
  .life.glow i + i {
    width: 58%;
    left: 58%;
    top: 30%;
    background: radial-gradient(closest-side, color-mix(in srgb, var(--l2) 13%, transparent), transparent);
    animation-name: life-wander-2;
    animation-duration: calc(89s * var(--ls));
  }
  @keyframes life-wander {
    50% {
      transform: translate(52%, 34%) scale(1.12);
    }
    to {
      transform: translate(84%, -4%);
    }
  }
  @keyframes life-wander-2 {
    50% {
      transform: translate(-60%, -30%);
    }
    to {
      transform: translate(-104%, 22%) scale(1.15);
    }
  }

  /* Kreisbahn: zwei haarfeine Ringe, auf denen je ein Licht wandert */
  .life.halo i {
    /* aus der unteren Ecke heraus – dort steht selten Text */
    width: 72%;
    aspect-ratio: 1;
    left: 98%;
    top: 104%;
    margin: -36% 0 0 -36%;
    border-radius: 50%;
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--lc) 13%, transparent);
  }
  .life.halo i + i {
    width: 48%;
    margin: -24% 0 0 -24%;
  }
  .life.halo b {
    inset: 0;
    border-radius: 50%;
    background: conic-gradient(transparent 55%, color-mix(in srgb, var(--lc) 80%, transparent) 98%, transparent);
    -webkit-mask: radial-gradient(closest-side, transparent calc(100% - 2.2px), #000 calc(100% - 1.4px));
    mask: radial-gradient(closest-side, transparent calc(100% - 2.2px), #000 calc(100% - 1.4px));
    animation: life-turn calc(96s * var(--ls)) linear var(--at, 0s) infinite;
  }
  .life.halo i + i b {
    animation-duration: calc(67s * var(--ls));
    animation-direction: reverse;
  }
  @keyframes life-turn {
    to {
      transform: rotate(1turn);
    }
  }

  /* Seidenlinien: zwei Scharen feiner Linien ziehen gegeneinander */
  .life.contour i {
    width: 200%;
    height: 78%;
    left: 0;
    top: 28%;
    background: color-mix(in srgb, var(--lc) 34%, transparent);
    ${mask(`${lines(9, 66, 0)} 0 0 / 100% 100%`)}
    animation: life-pull calc(150s * var(--ls)) linear var(--at, 0s) infinite;
  }
  .life.contour i + i {
    top: 6%;
    background: color-mix(in srgb, var(--l2) 24%, transparent);
    ${mask(`${lines(7, 96, 1.7)} 0 0 / 100% 100%`)}
    animation-duration: calc(210s * var(--ls));
    animation-direction: reverse;
  }
  @keyframes life-pull {
    to {
      transform: translateX(-50%);
    }
  }

  /* Fensterlicht: Sonne fällt durch ein Fenster schräg auf die Wand, weich wie echtes Licht und nach unten auslaufend; eine Wolke zieht vorbei */
  .life.window i {
    width: 46%;
    height: 104%;
    left: 34%;
    top: -14%;
    background: linear-gradient(90deg, transparent, var(--af-lamp) 9% 45%, transparent 47% 53%, var(--af-lamp) 55% 91%, transparent);
    -webkit-mask: linear-gradient(#000 0 45%, transparent 47% 53%, rgba(0, 0, 0, 0.85) 55%, transparent 96%);
    mask: linear-gradient(#000 0 45%, transparent 47% 53%, rgba(0, 0, 0, 0.85) 55%, transparent 96%);
    filter: blur(18px);
    animation-name: life-sun, life-cloud;
    animation-duration: calc(92s * var(--ls)), calc(23s * var(--ls));
  }
  .life.window i + i {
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

  /* Jalousie: schmale Lichtstreifen wandern über die Wand */
  .life.blinds i {
    width: 58%;
    height: 96%;
    left: 20%;
    top: -4%;
    background: repeating-linear-gradient(var(--af-lamp) 0 13px, transparent 20px 31px, var(--af-lamp) 38px);
    -webkit-mask: linear-gradient(90deg, transparent, #000 22% 78%, transparent);
    mask: linear-gradient(90deg, transparent, #000 22% 78%, transparent);
    filter: blur(3px);
    animation-name: life-slats, life-cloud;
    animation-duration: calc(104s * var(--ls)), calc(27s * var(--ls));
  }
  .life.blinds i + i {
    display: none;
  }
  @keyframes life-slats {
    from {
      transform: skewY(-13deg) translate(-30%, 5%);
    }
    to {
      transform: skewY(-6deg) translate(48%, -5%);
    }
  }

  /* Blätterschatten: zwei Zweige wiegen sich am Rand, als stünden sie vor dem Fenster */
  .life.leaves i {
    width: 34%;
    height: 118%;
    right: -4%;
    bottom: -14%;
    transform-origin: 50% 100%;
    background: color-mix(in srgb, var(--lc) 15%, transparent);
    ${mask(`${twig(false)} 0 0 / 100% 100%`)}
    filter: blur(5px);
    animation-name: life-sway;
    animation-duration: calc(13s * var(--ls));
  }
  .life.leaves i + i {
    right: 15%;
    bottom: -44%;
    background: color-mix(in srgb, var(--l2) 13%, transparent);
    filter: blur(9px);
    animation-duration: calc(17s * var(--ls));
    animation-direction: alternate-reverse;
  }
  .life.olive i {
    ${mask(`${twig(true)} 0 0 / 100% 100%`)}
  }
  @keyframes life-sway {
    from {
      transform: rotate(5deg);
    }
    40% {
      transform: rotate(9deg) skewX(-0.8deg);
    }
    to {
      transform: rotate(13deg) skewX(1.2deg);
    }
  }

  /* Lichtbögen, wie sie ein Wasserglas an die Wand wirft, an den Rändern in Blau und Bernstein gebrochen */
  .life.prism i {
    width: 135%;
    aspect-ratio: 1;
    left: -62%;
    top: -8%;
    border-radius: 50%;
    background: radial-gradient(closest-side, transparent 42%, var(--af-arc-1) 63%, var(--af-arc-2) 74%, var(--af-arc-3) 84%, transparent 100%);
    -webkit-mask: conic-gradient(from 350deg, transparent, #000 50deg, transparent 115deg);
    mask: conic-gradient(from 350deg, transparent, #000 50deg, transparent 115deg);
    animation-name: life-arc, life-dim;
    animation-duration: calc(64s * var(--ls)), calc(19s * var(--ls));
  }
  .life.prism i + i {
    width: 84%;
    left: 62%;
    top: -52%;
    -webkit-mask: conic-gradient(from 175deg, transparent, #000 60deg, transparent 130deg);
    mask: conic-gradient(from 175deg, transparent, #000 60deg, transparent 130deg);
    animation-duration: calc(83s * var(--ls)), calc(27s * var(--ls));
    animation-direction: alternate-reverse;
  }
  @keyframes life-arc {
    from {
      transform: rotate(-24deg);
    }
    to {
      transform: rotate(26deg) scale(1.06);
    }
  }
  @keyframes life-dim {
    from {
      opacity: 0.45;
    }
  }

  /* Lichtschleier: zwei hohe, weiche Bahnen wehen wie ein Vorhang */
  .life.veil i {
    width: 62%;
    height: 150%;
    left: -6%;
    top: -30%;
    background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--lc) 24%, transparent) 38%, color-mix(in srgb, var(--l2) 12%, transparent) 60%, transparent);
    -webkit-mask: linear-gradient(#000 20%, transparent 88%);
    mask: linear-gradient(#000 20%, transparent 88%);
    animation-name: life-drape, life-dim;
    animation-duration: calc(47s * var(--ls)), calc(21s * var(--ls));
  }
  .life.veil i + i {
    left: 46%;
    background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--l2) 24%, transparent) 55%, transparent);
    animation-duration: calc(61s * var(--ls)), calc(29s * var(--ls));
    animation-direction: alternate-reverse;
  }
  @keyframes life-drape {
    from {
      transform: skewX(-16deg) translateX(-14%) scaleX(0.82);
    }
    to {
      transform: skewX(11deg) translateX(30%) scaleX(1.16);
    }
  }

  /* Strahlen: ein Licht streicht über einen stehenden Fächer (außen dreht das Licht, innen dreht der Fächer genau zurück) */
  .life.rays i {
    width: 250%;
    aspect-ratio: 1;
    left: var(--rx, 50%);
    top: var(--ry, 0%);
    margin: -125% 0 0 -125%;
    -webkit-mask: conic-gradient(from var(--ra, 150deg), transparent, #000 26deg 34deg, transparent 60deg);
    mask: conic-gradient(from var(--ra, 150deg), transparent, #000 26deg 34deg, transparent 60deg);
    animation-name: life-fan;
    animation-duration: calc(38s * var(--ls));
  }
  .life.rays b {
    inset: 0;
    background: var(--rp, repeating-conic-gradient(from 90deg, color-mix(in srgb, var(--lc) 90%, transparent) 0 0.6deg, transparent 0.6deg 6deg));
    -webkit-mask: radial-gradient(closest-side, transparent var(--r0, 8.4%), #000 calc(var(--r0, 8.4%) + 0.1%), transparent var(--r1, 47%));
    mask: radial-gradient(closest-side, transparent var(--r0, 8.4%), #000 calc(var(--r0, 8.4%) + 0.1%), transparent var(--r1, 47%));
    animation-name: life-fan;
    animation-duration: calc(38s * var(--ls));
    animation-direction: alternate-reverse;
  }
  .life.rays i + i {
    display: none;
  }
  @keyframes life-fan {
    from {
      transform: rotate(-58deg);
    }
    to {
      transform: rotate(58deg);
    }
  }

  /* Zifferblatt: der Sonnenschliff einer Uhr fängt das Licht, wenn man sie ganz leicht dreht */
  .life.dial i {
    width: 150%;
    aspect-ratio: 1;
    left: 50%;
    top: 50%;
    margin: -75% 0 0 -75%;
    background: conic-gradient(from 20deg, transparent, var(--af-lamp) 42deg, transparent 92deg 180deg, var(--af-lamp) 222deg, transparent 272deg);
    animation-name: life-tilt;
    animation-duration: calc(58s * var(--ls));
  }
  .life.dial i + i {
    background: conic-gradient(from 100deg, transparent, color-mix(in srgb, var(--lc) 7%, transparent) 38deg, transparent 80deg 180deg, color-mix(in srgb, var(--lc) 7%, transparent) 218deg, transparent 260deg);
    animation-duration: calc(43s * var(--ls));
    animation-direction: alternate-reverse;
  }
  @keyframes life-tilt {
    from {
      transform: rotate(-26deg);
    }
    to {
      transform: rotate(30deg);
    }
  }

  /* Lichtspur: ein weiches Licht wandert, und nur dort leuchtet das Raster des Stils auf (Raster steht, siehe rays) */
  .life.trace i {
    inset: 0;
    -webkit-mask: radial-gradient(circle at 50% 50%, #000, rgba(0, 0, 0, 0.35) 17%, transparent 32%);
    mask: radial-gradient(circle at 50% 50%, #000, rgba(0, 0, 0, 0.35) 17%, transparent 32%);
    animation-name: life-path;
    animation-duration: calc(83s * var(--ls));
  }
  .life.trace b {
    inset: 0;
    background: var(--lp) 0 0 / var(--lz, auto);
    animation-name: life-unpath;
    animation-duration: calc(83s * var(--ls));
  }
  .life.trace i + i,
  .life.trace i + i b {
    animation-duration: calc(107s * var(--ls));
    animation-direction: alternate-reverse;
  }
  @keyframes life-path {
    from {
      transform: translate(-44%, -30%);
    }
    35% {
      transform: translate(6%, 26%);
    }
    70% {
      transform: translate(38%, -22%);
    }
    to {
      transform: translate(20%, 38%);
    }
  }
  @keyframes life-unpath {
    from {
      transform: translate(44%, 30%);
    }
    35% {
      transform: translate(-6%, -26%);
    }
    70% {
      transform: translate(-38%, 22%);
    }
    to {
      transform: translate(-20%, -38%);
    }
  }

  /* Kerzenschein von unten, unregelmäßig */
  .life.candle i {
    width: 62%;
    height: 80%;
    bottom: -42%;
    left: -16%;
    background: radial-gradient(closest-side, color-mix(in srgb, var(--lc) 34%, transparent), transparent);
    transform-origin: 50% 100%;
    animation-name: life-candle;
    animation-duration: calc(11s * var(--ls));
    animation-direction: normal;
  }
  .life.candle i + i {
    left: auto;
    right: -16%;
    animation-duration: calc(14.6s * var(--ls));
  }
  @keyframes life-candle {
    0%,
    100% {
      opacity: 0.82;
    }
    14% {
      opacity: 1;
      transform: scale(1.04);
    }
    22% {
      opacity: 0.74;
    }
    31% {
      opacity: 0.95;
    }
    55% {
      opacity: 0.68;
      transform: scale(0.96);
    }
    63% {
      opacity: 0.9;
    }
    80% {
      opacity: 0.76;
    }
  }

  /* Glut: das Glas einer Röhre atmet */
  .life.ember i {
    width: 74%;
    aspect-ratio: 1.7;
    left: -8%;
    top: -16%;
    background: radial-gradient(closest-side, color-mix(in srgb, var(--lc) var(--le, 16%), transparent), transparent);
    animation-name: life-breath;
    animation-duration: calc(12s * var(--ls));
  }
  .life.ember i + i {
    left: 44%;
    top: 58%;
    animation-duration: calc(17s * var(--ls));
    animation-direction: alternate-reverse;
  }
  @keyframes life-breath {
    from {
      opacity: 0.25;
      transform: scale(0.94);
    }
  }

  /* Grundformen: Kreisbögen und ein Quadrat als feine Linien, sie drehen sich fast unmerklich */
  .life.shapes i {
    width: 46%;
    aspect-ratio: 1;
    left: 90%;
    top: 96%;
    margin: -23% 0 0 -23%;
    border-radius: 50%;
    border: 1.5px solid color-mix(in srgb, var(--af-ink) 34%, transparent);
    border-color: color-mix(in srgb, var(--af-ink) 34%, transparent) transparent;
    box-sizing: border-box;
    animation: life-turn calc(180s * var(--ls)) linear var(--at, 0s) infinite;
  }
  .life.shapes i b {
    inset: 14%;
    border-radius: 50%;
    border: 1.5px solid;
    border-color: transparent color-mix(in srgb, var(--lc) 60%, transparent);
    animation: none;
  }
  .life.shapes i + i {
    left: 57%;
    top: -2%;
    width: 24%;
    margin: -12% 0 0 -12%;
    border-radius: 0;
    border-color: color-mix(in srgb, var(--af-ink) 30%, transparent);
    animation-duration: calc(260s * var(--ls));
    animation-direction: reverse;
  }
  .life.shapes i + i b {
    display: none;
  }

  /* Wasserringe: aus einem Punkt wachsen feine Kreise und verlaufen */
  .life.ripple i,
  .life.ripple b {
    width: 96%;
    aspect-ratio: 1;
    left: var(--rx, 78%);
    top: var(--ry, 74%);
    margin: -48% 0 0 -48%;
    border-radius: 50%;
    border: var(--rw, 1.5px) solid color-mix(in srgb, var(--lc) var(--li, 62%), transparent);
    box-sizing: border-box;
    filter: blur(var(--rb, 0px));
    animation: life-ring calc(26s * var(--ls)) cubic-bezier(0.2, 0.5, 0.5, 1) var(--at, 0s) infinite;
  }
  .life.ripple i + i {
    animation-delay: calc(var(--at, 0s) - 13s * var(--ls));
  }
  .life.ripple b {
    display: none;
  }
  @keyframes life-ring {
    from {
      transform: scale(0.03);
      opacity: 0;
    }
    18% {
      opacity: 1;
    }
    to {
      transform: scale(1);
      opacity: 0;
    }
  }

  /* Bilderbuch: zwei flache Wolken aus Papier ziehen am Himmel entlang */
  .life.cloud i {
    width: 15%;
    aspect-ratio: 2.5;
    left: 0;
    top: 5%;
    background: var(--lw, rgba(255, 255, 255, 0.1));
    ${mask(`${CLOUD} 0 0 / 100% 100%`)}
    animation: life-sail calc(190s * var(--ls)) linear var(--at, 0s) infinite;
  }
  .life.cloud i + i {
    width: 9%;
    top: 13%;
    animation-duration: calc(270s * var(--ls));
  }
  @keyframes life-sail {
    from {
      transform: translateX(-110%);
    }
    to {
      transform: translateX(1250%);
    }
  }

  /* Farbkreise: große, flache Scheiben schweben und überlagern sich */
  .life.blobs i,
  .life.blobs b {
    border-radius: 50%;
  }
  .life.blobs i {
    width: 40%;
    aspect-ratio: 1;
    left: -9%;
    top: 46%;
    background: color-mix(in srgb, var(--lc) 15%, transparent);
    animation-name: life-float;
    animation-duration: calc(31s * var(--ls));
  }
  .life.blobs b {
    width: 52%;
    aspect-ratio: 1;
    left: 86%;
    top: 40%;
    background: color-mix(in srgb, var(--af-good, var(--lc)) 13%, transparent);
    animation-name: life-float-2;
    animation-duration: calc(43s * var(--ls));
  }
  .life.blobs i + i {
    left: 74%;
    top: -30%;
    background: color-mix(in srgb, var(--l2) 14%, transparent);
    animation-duration: calc(37s * var(--ls));
    animation-direction: alternate-reverse;
  }
  .life.blobs i + i b {
    left: -40%;
    top: 22%;
  }
  @keyframes life-float {
    to {
      transform: translate(14%, -16%) scale(1.08);
    }
  }
  @keyframes life-float-2 {
    to {
      transform: translate(-22%, 26%) scale(0.92);
    }
  }

  /* Leitlinie: auf den Linien des Stils gleitet ab und zu ein Glanz entlang */
  .life.route i {
    left: 0;
    right: 0;
    top: var(--t1, auto);
    bottom: var(--b1, auto);
    height: var(--lh, 2px);
    overflow: hidden;
    background: color-mix(in srgb, var(--lc) var(--lb, 0%), transparent);
  }
  .life.route i + i {
    top: auto;
    bottom: var(--b2, 0);
    display: var(--two, none);
  }
  .life.route b {
    inset: 0 auto 0 0;
    width: 34%;
    background: linear-gradient(90deg, transparent, var(--lg, var(--lc)), transparent);
    animation: life-glide calc(24s * var(--ls)) cubic-bezier(0.45, 0, 0.55, 1) var(--at, 0s) infinite;
  }
  .life.route i + i b {
    animation-direction: reverse;
  }
  @keyframes life-glide {
    from {
      transform: translateX(-100%);
    }
    70%,
    to {
      transform: translateX(300%);
    }
  }

  /* Bilderleuchten: zwei Lichtkegel von oben, mal das eine, mal das andere etwas heller */
  .life.spot i {
    width: 52%;
    height: 92%;
    left: -2%;
    top: -26%;
    background: radial-gradient(50% 78% at 50% 0%, var(--af-lamp), transparent);
    animation-name: life-breath;
    animation-duration: calc(29s * var(--ls));
  }
  .life.spot i + i {
    left: 50%;
    animation-direction: alternate-reverse;
  }

  @media (prefers-reduced-motion: reduce) {
    .life {
      display: none;
    }
  }
`;
