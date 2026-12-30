/**
 * Zeichnungen der Bedienkacheln: jede zeigt den echten Zustand ihres Geräts – Lampen leuchten so hell, wie sie brennen, der
 * Rollladen steht auf seiner Höhe, der Bogen der Heizung läuft vom Ist zum Soll. Farben und Linien kommen aus dem Stil.
 */
import { css, html, nothing, svg } from "lit";

/** Pendelleuchten: je Lampe eine (höchstens fünf), an verschieden langen Kabeln */
const PENDANTS: [number, number][][] = [
  [[150, 92]],
  [[96, 74], [184, 116]],
  [[56, 66], [130, 122], [204, 84]],
  [[40, 62], [98, 112], [156, 76], [214, 126]],
  [[30, 60], [80, 108], [130, 72], [180, 124], [228, 84]],
];

/** `lamps`: brennt sie, und in welcher Farbe */
export const lampArt = (lamps: { on: boolean; rgb?: number[] }[]) => {
  // kräftige Farben gelten, wie sie sind; fast weißes Licht wärmt der Ton des Stils an, sonst sähe es grau aus
  const tone = (c: number[]) => (1 - Math.min(...c) / (Math.max(...c) || 1) > 0.42 ? `rgb(${c.join(" ")})` : `color-mix(in srgb, rgb(${c.join(" ")}) 40%, var(--glow))`);
  const spots = PENDANTS[Math.min(lamps.length, PENDANTS.length) - 1] ?? PENDANTS[0];
  return html`<svg class="art lamps" viewBox="0 0 250 270" preserveAspectRatio="xMaxYMin meet" aria-hidden="true">
    ${spots.map(([x, y], i) => {
      const { on, rgb } = lamps[i] ?? { on: false };
      // gleiche Farbe, gleicher Name: mehrere Zeichnungen auf einer Seite stören sich dann nicht
      const id = rgb?.join("-") ?? "stil";
      return svg`<g class="lamp ${on ? "lit" : ""}" transform="translate(${x} ${y})" style=${rgb ? `--lamp:${tone(rgb)}` : ""}>
        <defs>
          <linearGradient id=${`kegel-${id}`} x1="0" y1="0" x2="0" y2="1"><stop class="hell" offset="0" stop-opacity=".62" /><stop class="hell" offset="1" stop-opacity="0" /></linearGradient>
          <radialGradient id=${`schein-${id}`}><stop class="hell" offset="0" stop-opacity=".5" /><stop class="hell" offset="1" stop-opacity="0" /></radialGradient>
        </defs>
        <g class="light"><circle r="86" cy="10" fill=${`url(#schein-${id})`} /><path d="M-19 1H19L64 156H-64z" fill=${`url(#kegel-${id})`} /></g>
        <path class="ln" d="M0-140V-25M-24 0a24 25 0 0 1 48 0z" /><path class="bulb" d="M-8 1a8 7 0 0 0 16 0z" />
      </g>`;
    })}
  </svg>`;
};

/** Fenster mit Rollladen; `open` 0–100, dahinter Tag oder Nacht */
export const shutterArt = (open: number, moving: boolean, day: boolean) => html`<span class="art window ${moving ? "moving" : ""} ${day ? "day" : ""}" style="--open:${open}" aria-hidden="true">
  <i class="sky"></i><i class="orb"></i><i class="hill"></i><i class="bar-v"></i><i class="slats"></i>
</span>`;

/** Markise von der Seite: Tuch fährt aus */
export const awningArt = (open: number, day: boolean) => html`<svg class="art awning ${day ? "day" : ""}" viewBox="0 0 170 190" style="--out:${open / 100}" aria-hidden="true">
  <circle class="sun" cx="126" cy="42" r="17" /><path class="ln" d="M28 14V176M10 176H162" />
  <g class="cloth"><path class="tuch" d="M28 40L132 78V96L28 58z" /><path class="ln" d="M28 40L132 78V96M28 104L104 74" /></g>
</svg>`;

/** Tür, Tor, Garage */
export const gateArt = (open: number, moving: boolean) => html`<span class="art window gate ${moving ? "moving" : ""}" style="--open:${open}" aria-hidden="true"><i class="slats"></i></span>`;

/** Bogen der Heizung: Skala, Weg vom Ist zum Soll und beide Marken */
const ARC = 270;
export const heatArt = (min: number, max: number, is: number | undefined, target: number | undefined, on: boolean) => {
  const at = (v: number) => Math.min(1, Math.max(0, (v - min) / (max - min || 1)));
  const dot = (v: number, r: number, cls: string, size: number) => {
    const a = ((135 + at(v) * ARC) * Math.PI) / 180;
    return svg`<circle class=${cls} cx=${(100 + r * Math.cos(a)).toFixed(1)} cy=${(100 + r * Math.sin(a)).toFixed(1)} r=${size} />`;
  };
  const from = target === undefined ? 0 : Math.min(at(target), is === undefined ? 0 : at(is));
  const to = target === undefined ? 0 : Math.max(at(target), is === undefined ? 0 : at(is));
  const d = "M36.400 163.600A90 90 0 1 1 163.600 163.600";
  return html`<svg class="art arc ${on ? "heats" : ""}" viewBox="0 0 200 178" aria-hidden="true">
    <path class="scale" d=${d} />
    ${target === undefined ? nothing : svg`<path class="way" d=${d} pathLength="100" stroke-dasharray="0 ${(from * 100).toFixed(1)} ${((to - from) * 100).toFixed(1)} 200" />`}
    ${is === undefined ? nothing : dot(is, 90, "is", 4)}${target === undefined ? nothing : dot(target, 90, "goal", 9)}
  </svg>`;
};

/** Flügel drehen sich so schnell wie die Stufe */
export const fanArt = (level: number) => html`<svg class="art fan ${level > 0 ? "turns" : ""}" style="--turn:${(3.4 - Math.min(1, level) * 2.4).toFixed(2)}s" viewBox="-100 -100 200 200" aria-hidden="true">
  <g class="blades">${[0, 90, 180, 270].map((a) => svg`<path class="blade" transform="rotate(${a})" d="M-5-9C-20-34-30-72-14-88C6-100 44-88 46-70C46-48 18-28 7-7z" />`)}</g><circle class="hub" r="13" /><circle class="ln" r="21" />
</svg>`;

/** Steckdose: Licht im Ring, wenn sie Strom führt */
export const plugArt = (on: boolean) => html`<svg class="art plug ${on ? "lit" : ""}" viewBox="0 0 160 160" aria-hidden="true">
  <rect class="ln" x="14" y="14" width="132" height="132" rx="26" /><circle class="ring" cx="80" cy="80" r="45" /><circle class="hole" cx="62" cy="80" r="6" /><circle class="hole" cx="98" cy="80" r="6" />
</svg>`;

/** Saugroboter von oben; fährt nur, wenn er wirklich saugt */
export const robotArt = (busy: boolean) => html`<svg class="art robot ${busy ? "busy" : ""}" viewBox="0 0 200 160" aria-hidden="true">
  <g class="bot"><path class="trail" d="M-600 70H100" /><circle class="body" cx="100" cy="70" r="46" /><path class="ln" d="M60 48a46 46 0 0 1 80 0" /><circle class="ln" cx="100" cy="70" r="15" /><circle class="eye" cx="100" cy="70" r="5" /></g>
</svg>`;

export const artStyles = css`
  .art {
    position: absolute;
    z-index: 0;
    pointer-events: none;
    color: var(--af-ink-3);
  }
  .art :is(.ln, .scale) {
    fill: none;
    stroke: currentColor;
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  /* Lampen */
  .lamps {
    overflow: visible;
    top: 0;
    right: 84px;
    height: 100%;
    width: 56%;
    --glow: var(--af-pendant, var(--af-sun, #ffc766));
  }
  /* eigener Verlauf je Lampe: Er erbt die Farbe von dort, wo er steht, nicht von dort, wo er gebraucht wird */
  .hell {
    stop-color: var(--lamp, var(--glow));
  }
  .lamp .light {
    opacity: 0;
    transition: opacity 0.7s var(--af-ease, ease);
  }
  .lamp.lit .light {
    /* auch schwaches Licht ist zu sehen */
    opacity: calc(0.22 + var(--v, 1) * 0.78);
  }
  .lamp .ln {
    fill: var(--shade);
  }
  .lamp.lit .ln {
    color: var(--af-ink-2);
  }
  .bulb {
    fill: var(--af-ink-3);
    opacity: 0.5;
  }
  .lamp.lit .bulb {
    fill: var(--lamp, var(--glow));
    opacity: 1;
  }

  /* Fenster */
  .window {
    /* Stile in einer Farbe (Nachtwache, E-Ink) ziehen Himmel und Cover mit */
    filter: var(--af-bin-filter, var(--af-night-dim, none));
    inset: 94px 100px 24px 24px;
    box-sizing: border-box;
    overflow: hidden;
    border: 1.6px solid currentColor;
    border-radius: min(var(--af-card-radius, 10px), 14px);
  }
  .window i {
    position: absolute;
    inset: 0;
  }
  .sky {
    background: linear-gradient(color-mix(in srgb, #1b2a47 80%, var(--af-bg)), color-mix(in srgb, #46587c 76%, var(--af-bg)));
  }
  .day .sky {
    background: linear-gradient(color-mix(in srgb, #9cc1da 84%, var(--af-bg)), color-mix(in srgb, #f2e2c6 84%, var(--af-bg)));
  }
  .window .orb {
    inset: 16% 14% auto auto;
    width: 30px;
    aspect-ratio: 1;
    border-radius: 50%;
    background: #e6ebf5;
  }
  .day .orb {
    background: #fff4d6;
  }
  .window .hill {
    inset: 70% -20% -50% -45%;
    border-radius: 50% 50% 0 0;
    background: color-mix(in srgb, #1a2438 80%, var(--af-bg));
  }
  .day .hill {
    background: color-mix(in srgb, #93a58c 80%, var(--af-bg));
  }
  .window .bar-v {
    inset: 0 auto 0 50%;
    width: 1.6px;
    background: currentColor;
  }
  .window .slats {
    background:
      repeating-linear-gradient(transparent 0 12px, color-mix(in srgb, var(--af-ink) 26%, transparent) 12px 14px),
      var(--shade);
    border-bottom: 4px solid color-mix(in srgb, var(--af-ink) 44%, var(--af-bg));
    box-sizing: border-box;
    transform: translateY(calc(var(--open) * -1%));
    transition: transform 1.6s var(--af-ease, ease);
  }
  .window.moving .slats {
    animation: fahrt 1.1s linear infinite;
  }
  @keyframes fahrt {
    to {
      background-position: 0 14px, 0 0;
    }
  }
  .gate {
    background: var(--af-ink-3);
  }

  /* Markise */
  .awning {
    inset: 78px 96px 16px 20px;
    width: calc(100% - 116px);
    height: calc(100% - 94px);
  }
  .awning .sun {
    fill: var(--af-sun, #ffc766);
    opacity: 0.25;
  }
  .awning.day .sun {
    opacity: 0.9;
  }
  .cloth {
    transform-origin: 28px 40px;
    transform: scaleX(max(0.12, var(--out)));
    transition: transform 1.6s var(--af-ease, ease);
  }
  .tuch {
    fill: var(--go);
    opacity: 0.7;
  }

  /* Heizung */
  .arc {
    inset: 0;
    margin: auto;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .arc .scale {
    stroke-width: 3;
    opacity: 0.55;
  }
  .way {
    fill: none;
    stroke: var(--go);
    stroke-width: 5;
    transition: stroke-dasharray 0.5s var(--af-ease, ease);
  }
  .arc .is {
    fill: var(--af-ink-2);
  }
  .arc .goal {
    fill: var(--go);
    stroke: var(--shade);
    stroke-width: 3;
  }
  .heats .way {
    animation: glut 3.2s ease-in-out infinite;
  }
  @keyframes glut {
    50% {
      opacity: 0.45;
    }
  }

  /* Ventilator */
  .fan {
    top: 50%;
    right: -58px;
    height: min(116%, 340px);
    translate: 0 -50%;
  }
  .blade {
    fill: color-mix(in srgb, var(--af-ink) 9%, transparent);
    stroke: color-mix(in srgb, var(--af-ink) 22%, transparent);
    stroke-width: 1.4;
  }
  .turns .blade {
    fill: color-mix(in srgb, var(--go) 26%, transparent);
    stroke: color-mix(in srgb, var(--go) 55%, transparent);
  }
  .turns .blades {
    animation: dreh var(--turn) linear infinite;
  }
  @keyframes dreh {
    to {
      transform: rotate(360deg);
    }
  }
  .hub {
    fill: currentColor;
  }

  /* Steckdose */
  .plug {
    right: 24px;
    bottom: 24px;
    height: min(46%, 150px);
  }
  .plug .ring {
    fill: var(--shade);
    stroke: currentColor;
    stroke-width: 1.6;
    transition: stroke 0.4s;
  }
  .plug.lit .ring {
    stroke: var(--go);
    stroke-width: 5;
  }
  .hole {
    fill: currentColor;
  }

  /* Sauger */
  .robot {
    right: 30px;
    top: 50%;
    height: min(62%, 190px);
    translate: 0 -58%;
    overflow: visible;
  }
  .trail {
    fill: none;
    stroke: var(--go);
    stroke-width: 74;
    opacity: 0;
  }
  .busy .trail {
    opacity: 0.12;
  }
  .bot .body {
    fill: var(--shade);
    stroke: currentColor;
    stroke-width: 1.6;
  }
  .eye {
    fill: currentColor;
  }
  .busy .eye {
    fill: var(--go);
  }
  .busy .bot {
    animation: runde 7s ease-in-out infinite alternate;
  }
  @keyframes runde {
    from {
      transform: translateX(-34px);
    }
    to {
      transform: translateX(34px);
    }
  }
  :host([calm]) .art,
  :host([calm]) .art * {
    animation: none;
    transition: none;
  }
  @media (prefers-reduced-motion: reduce) {
    .art,
    .art * {
      animation: none !important;
      transition: none !important;
    }
  }
`;
