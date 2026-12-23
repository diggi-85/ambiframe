// Bewegte Wetterbilder: gleiche Linienoptik wie die Icons (24er Raster), Bewegung je nach Zustand und Wind
import { css, nothing, svg, type SVGTemplateResult } from "lit";
import { unsafeSVG } from "lit/directives/unsafe-svg.js";
import { CLOUD, CLOUD_HI, iconSvg, weatherIcon } from "../icons";

/** Wind in km/h aus den Attributen der Wetter-Entität (m/s, mph, kn umgerechnet); null ohne Angabe */
export const windKmh = (a: Record<string, unknown>): number | null => {
  const v = Number(a.wind_speed);
  if (a.wind_speed == null || !Number.isFinite(v)) return null;
  const f: Record<string, number> = { "m/s": 3.6, mph: 1.609, kn: 1.852, "ft/s": 1.097 };
  return v * (f[String(a.wind_speed_unit ?? "km/h")] ?? 1);
};
/** Ab hier ziehen Wolken schneller und Regen fällt schräg */
export const GUSTY_KMH = 25;

const RAYS = "M12 2.6v2.1M12 19.3v2.1M2.6 12h2.1M19.3 12h2.1M5.4 5.4l1.5 1.5M17.1 17.1l1.5 1.5M5.4 18.6l1.5-1.5M17.1 6.9l1.5-1.5";
const SMALL_RAYS = "M8 3.2v1.3M3.2 8h1.3M4.6 4.6l.9.9M11.4 4.6l-.9.9";
const BOLT = "M12.8 15.2l-2.2 3.3h3l-2.2 3.3";

/** Tropfen/Flocken unter der Wolke: x-Lage und Versatz (Anteil eines Durchlaufs) */
const DROPS = [
  [8.6, 0],
  [12.6, 0.45],
  [16.6, 0.2],
  [10.6, 0.7],
  [14.6, 0.95],
] as const;

const drops = (n: number, kind: "drop" | "flake" | "hail" | "mix") =>
  DROPS.slice(0, n).map(([x, delay], i) => {
    const k = kind === "mix" ? (i % 2 ? "flake" : "drop") : kind;
    const shape = k === "drop" ? `<path d="M${x} 16.6l-0.7 1.9"/>` : `<circle cx="${x - 0.3}" cy="17.4" r="${k === "hail" ? 0.95 : 0.85}" fill="currentColor" stroke="none"/>`;
    return svg`<g class="p ${k}" style="animation-delay:-${(delay * (k === "flake" ? 3 : 1)).toFixed(2)}s">${unsafeSVG(shape)}</g>`;
  });

const cloud = (hi = true) => svg`<path class="cl" d=${hi ? CLOUD_HI : CLOUD}></path>`;
const flash = () => svg`<circle class="flash" cx="12" cy="10" r="9" fill="currentColor" stroke="none"></circle>`;

/** Bewegtes Wetterbild für einen HA-Zustand (sunny, rainy, lightning …); unbekannt = ruhiges Icon */
export const weatherArt = (cond: string | undefined, wind: number | null = null, size?: number): SVGTemplateResult => {
  const gusty = wind != null && wind >= GUSTY_KMH ? "gusty" : "";
  let body: SVGTemplateResult | SVGTemplateResult[];
  switch (cond) {
    case "sunny":
      body = svg`<circle class="disc" cx="12" cy="12" r="4.2"></circle><path class="rays" d=${RAYS}></path>`;
      break;
    case "clear-night":
      body = svg`<path d="M19.5 14.6A7.8 7.8 0 0 1 9.4 4.5a7.8 7.8 0 1 0 10.1 10.1z"></path>
        <circle class="star" cx="18" cy="4.6" r="0.75" fill="currentColor" stroke="none"></circle>
        <circle class="star s2" cx="21" cy="8.6" r="0.55" fill="currentColor" stroke="none"></circle>
        <circle class="star s3" cx="15.2" cy="2.4" r="0.45" fill="currentColor" stroke="none"></circle>`;
      break;
    case "partlycloudy":
      body = svg`<path class="rays-s" d=${SMALL_RAYS}></path><path d="M5.4 10.6A3 3 0 1 1 10.9 6.9"></path>
        <path class="cl" d="M9.2 19.5h8.3a3.4 3.4 0 0 0 .4-6.78 4.6 4.6 0 0 0-8.9 1.2 2.8 2.8 0 0 0 .2 5.58z"></path>`;
      break;
    case "cloudy":
      body = svg`<path class="cl back" d="M13 9.2h6a2.6 2.6 0 0 0 .3-5.2 3.6 3.6 0 0 0-6.9 1" opacity="0.55"></path>${cloud(false)}`;
      break;
    case "rainy":
      body = [cloud(), svg`<g class="fall rain">${drops(3, "drop")}</g>`];
      break;
    case "pouring":
      body = [cloud(), svg`<g class="fall pour">${drops(5, "drop")}</g>`];
      break;
    case "snowy":
      body = [cloud(), svg`<g class="fall snow">${drops(4, "flake")}</g>`];
      break;
    case "snowy-rainy":
      body = [cloud(), svg`<g class="fall mix">${drops(4, "mix")}</g>`];
      break;
    case "hail":
      body = [cloud(), svg`<g class="fall hail">${drops(4, "hail")}</g>`];
      break;
    case "lightning":
    case "exceptional":
      body = [flash(), cloud(), svg`<path class="bolt" d=${BOLT}></path>`];
      break;
    case "lightning-rainy":
      body = [flash(), cloud(), svg`<path class="bolt" d=${BOLT}></path>`, svg`<g class="fall rain">${drops(5, "drop").filter((_, i) => i !== 1)}</g>`];
      break;
    case "fog":
      body = svg`<path class="fog f1" d="M4 8.5h16"></path><path class="fog f2" d="M6.5 12.5h11"></path><path class="fog f3" d="M4 16.5h16"></path>`;
      break;
    case "windy":
    case "windy-variant":
      body = svg`<path class="gust g1" d="M3 8.5h10.5A2.5 2.5 0 1 0 11 6"></path><path class="gust g2" d="M3 12.5h15a2.5 2.5 0 1 1-2.5 2.5"></path><path class="gust g3" d="M3 16.5h7"></path>`;
      break;
    default:
      return iconSvg(weatherIcon(cond));
  }
  // size: als eingebettetes Bild in einer Grafik (z. B. Stundenkurve) feste Größe statt 1em
  return svg`<svg class="ic art ${cond} ${gusty}" width=${size ?? nothing} height=${size ?? nothing} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
};

/** Bewegung der Wetterbilder – nur, wenn Bewegung erlaubt ist (still/E-Ink zeigen das ruhige Icon) */
export const weatherArtStyles = css`
  .art {
    overflow: visible;
  }
  @media (prefers-reduced-motion: no-preference) {
    .art .rays {
      transform-origin: 12px 12px;
      animation: wa-spin 40s linear infinite;
    }
    .art .disc {
      transform-origin: 12px 12px;
      animation: wa-pulse 5s ease-in-out infinite alternate;
    }
    .art .rays-s {
      transform-origin: 8px 8px;
      animation: wa-spin 30s linear infinite;
    }
    .art .star {
      animation: wa-twinkle 3.2s ease-in-out infinite alternate;
    }
    .art .s2 {
      animation-delay: -1.1s;
    }
    .art .s3 {
      animation-delay: -2.2s;
    }
    .art .cl {
      animation: wa-drift 9s ease-in-out infinite alternate;
    }
    .art .cl.back {
      animation-duration: 13s;
      animation-direction: alternate-reverse;
    }
    .art.gusty .cl {
      animation-duration: 3.5s;
    }
    /* Niederschlag: jedes Teil fällt aus der Wolke und verblasst */
    .art .p {
      animation: wa-fall 1.1s linear infinite;
    }
    .art .pour .p {
      animation-duration: 0.62s;
    }
    .art .hail .p {
      animation-duration: 0.7s;
    }
    .art .p.flake {
      animation: wa-flake 3s linear infinite;
    }
    .art.gusty .fall {
      transform: skewX(-18deg);
      transform-origin: 12px 17px;
    }
    .art .bolt {
      animation: wa-bolt 4.5s linear infinite;
    }
    .art .flash {
      opacity: 0;
      animation: wa-flash 4.5s linear infinite;
    }
    .art .fog {
      animation: wa-fog 7s ease-in-out infinite alternate;
    }
    .art .f2 {
      animation-delay: -2.5s;
      animation-direction: alternate-reverse;
    }
    .art .f3 {
      animation-delay: -4.5s;
    }
    .art .gust {
      stroke-dasharray: 16 5;
      animation: wa-gust 2.2s linear infinite;
    }
    .art .g2 {
      animation-duration: 2.9s;
    }
    .art .g3 {
      animation-duration: 1.7s;
    }
  }
  .art .flash {
    opacity: 0;
  }
  @keyframes wa-spin {
    to {
      transform: rotate(360deg);
    }
  }
  @keyframes wa-pulse {
    to {
      transform: scale(1.08);
    }
  }
  @keyframes wa-twinkle {
    from {
      opacity: 0.15;
    }
    to {
      opacity: 1;
    }
  }
  @keyframes wa-drift {
    from {
      transform: translateX(-0.7px);
    }
    to {
      transform: translateX(0.7px);
    }
  }
  @keyframes wa-fall {
    from {
      transform: translate(0, -1px);
      opacity: 0;
    }
    20% {
      opacity: 1;
    }
    to {
      transform: translate(-0.9px, 4.6px);
      opacity: 0;
    }
  }
  @keyframes wa-flake {
    from {
      transform: translate(0, -1px);
      opacity: 0;
    }
    15% {
      opacity: 1;
    }
    50% {
      transform: translate(0.9px, 2px);
    }
    to {
      transform: translate(-0.4px, 5px);
      opacity: 0;
    }
  }
  @keyframes wa-bolt {
    0%,
    60%,
    66%,
    100% {
      opacity: 1;
    }
    62%,
    68% {
      opacity: 0.15;
    }
  }
  @keyframes wa-flash {
    0%,
    63%,
    69%,
    100% {
      opacity: 0;
    }
    64%,
    70% {
      opacity: 0.22;
    }
  }
  @keyframes wa-fog {
    from {
      transform: translateX(-1.6px);
      opacity: 0.55;
    }
    to {
      transform: translateX(1.6px);
      opacity: 1;
    }
  }
  @keyframes wa-gust {
    to {
      stroke-dashoffset: -21;
    }
  }
`;
