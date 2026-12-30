// Stehende Zeichnungen für „Jahreszeiten“ (Fernansicht und Vorschaubild im Studio) – aus wenigen Formen gerechnet, ohne Bilddateien.
import { nothing, svg } from "lit";

const around = (n: number, draw: (i: number, deg: number) => unknown, from = 0) => Array.from({ length: n }, (_, i) => draw(i, from + (i * 360) / n));
const at = (x: number, y: number, deg = 0, s = 1) => `translate(${x} ${y}) rotate(${deg}) scale(${s})`;

/**
 * Alle Zeichnungen wie ein Stich im Pflanzenbuch: gleich feine Linien, darunter ein Hauch Farbe.
 * Die Linienstärke bleibt in jeder Größe gleich (vector-effect), damit Blatt und Blüte aus einem Guss wirken.
 */
const LEAF = "M0 0C34 -28 40 -84 0 -128C-40 -84 -34 -28 0 0Z";
const tint = (c: string, o = 0.2) => `fill:color-mix(in srgb, ${c} ${o * 100}%, transparent);stroke:${c}`;
const leaf = (x: number, y: number, deg: number, s: number, c: string, o = 0.2) => svg`<g transform=${at(x, y, deg, s)} style=${tint(c, o)}>
  <path d=${LEAF} /><path d="M0 18V-112" fill="none" /><path d="M0 -24L22 -48M0 -24L-22 -48M0 -46L25 -72M0 -46L-25 -72M0 -68L20 -92M0 -68L-20 -92" fill="none" stroke-opacity="0.55" />
</g>`;
const blossom = (x: number, y: number, s: number, deg: number) => svg`<g transform=${at(x, y, deg, s)} style=${tint("#e59aa8", 0.26)}>
  ${around(5, (_, d) => svg`<path d="M0 0C30 -16 34 -54 8 -62L0 -54L-8 -62C-34 -54 -30 -16 0 0Z" transform="rotate(${d})" />`)}
  ${around(10, (i, d) => svg`<g transform="rotate(${d + 18})"><path d=${`M0 -4V${i % 2 ? -20 : -27}`} /><circle cy=${i % 2 ? -22 : -29} r="1.8" fill="#e8bd62" stroke="none" /></g>`)}
</g>`;
/** Feuerwerk: viele haarfeine Strahlen, außen kleine Funken */
const burst = (x: number, y: number, r: number, n: number, color: string) => svg`<g transform=${at(x, y)} stroke=${color} fill=${color}>
  ${around(n, (i, d) => {
    const len = r * [1, 0.7, 0.86, 0.6][i % 4];
    return svg`<g transform="rotate(${d})"><path d="M0 ${-r * 0.2}V${-len}" stroke-opacity=${i % 2 ? 0.5 : 0.9} /><circle cy=${-len - r * 0.07} r=${r / (i % 2 ? 70 : 46)} stroke="none" /></g>`;
  })}
</g>`;
const HEART = "M0 150C-176 34 -168 -122 -78 -122C-36 -122 -10 -98 0 -66C10 -98 36 -122 78 -122C168 -122 176 34 0 150Z";
const EGG = "M0 -172C78 -172 126 -40 126 40C126 118 70 160 0 160C-70 160 -126 118 -126 40C-126 -40 -78 -172 0 -172Z";
const wave = (y: number, h: number) => `M-140 ${y}${Array.from({ length: 14 }, (_, i) => `q10 ${i % 2 ? h : -h} 20 0`).join("")}`;
const row = (y: number, n: number, draw: (x: number) => unknown) => Array.from({ length: n }, (_, i) => draw(-124 + (i * 248) / (n - 1))).map((d) => svg`<g transform="translate(0 ${y})">${d}</g>`);

const ART: Record<string, () => unknown> = {
  "saison-winter": () => svg`<g transform="translate(200 200)" style=${tint("var(--af-accent)", 0.12)}>
    ${around(6, (_, d) => svg`<g transform="rotate(${d})"><path d="M0 -34V-176M0 -62L24 -84M0 -62L-24 -84M0 -86L34 -118M0 -86L-34 -118M0 -112L30 -140M0 -112L-30 -140M0 -138L18 -156M0 -138L-18 -156" fill="none" />
      <path d="M0 -34L16 -9.2L0 0L-16 -9.2Z" transform="translate(0 -2)" /><circle cy="-182" r="3.4" /><circle cx="37" cy="-121" r="2" /><circle cx="-37" cy="-121" r="2" /></g>`)}
    <circle r="50" fill="none" stroke-opacity="0.4" />
  </g>`,
  // Kranz: ein feiner Goldreif, das Grün nur unten und zu den Seiten hin feiner werdend
  "saison-weihnachten": () => svg`<g transform="translate(200 196)">
    <circle r="146" fill="none" stroke="var(--af-accent)" /><circle r="139" fill="none" stroke="var(--af-accent)" stroke-opacity="0.4" />
    ${Array.from({ length: 19 }, (_, i) => i - 9).map((i) => {
      const side = i < 0 ? -1 : 1;
      const s = 0.52 - Math.abs(i) * 0.03;
      return svg`<g transform="rotate(${180 - i * 13.5}) translate(0 -142)">
        ${leaf(0, 0, side * 58, s, ["#5f9a78", "#7fb08c", "#4d8767"][Math.abs(i) % 3], 0.3)}${leaf(0, 0, side * 118, s * 0.92, ["#7fb08c", "#4d8767", "#5f9a78"][Math.abs(i) % 3], 0.22)}
      </g>`;
    })}
    ${[-62, -37, -14, 9, 31, 58].map((d, i) => svg`<g transform="rotate(${180 + d}) translate(0 ${i % 2 ? -152 : -134})" style=${tint("#d0574a", 0.75)}><circle r=${i % 2 ? 6 : 7.5} /><circle cx="14" cy="5" r="5" /></g>`)}
  </g>`,
  "saison-silvester": () => svg`${burst(176, 226, 158, 48, "var(--af-accent)")}${burst(322, 92, 70, 32, "#b79be8")}${burst(76, 78, 46, 24, "#7fa6e8")}`,
  // Herz aus feinen, ineinanderliegenden Linien
  "saison-valentin": () => svg`<g transform="translate(200 210)" style=${tint("var(--af-accent)", 0.1)}>
    ${[1.12, 0.96, 0.8, 0.64, 0.48, 0.32].map((k, i) => svg`<path d=${HEART} transform="translate(0 ${(1 - k) * 8}) scale(${k})" stroke-opacity=${1 - i * 0.13} />`)}
  </g>`,
  "saison-ostern": () => svg`<g transform="translate(200 206) rotate(12)" style=${tint("var(--af-accent)", 0.12)}>
    <clipPath id="egg"><path d=${EGG} /></clipPath>
    <path d=${EGG} />
    <g clip-path="url(#egg)" fill="none">
      ${[-104, -98, -44, -38, 26, 32, 86, 92].map((y) => svg`<path d="M-140 ${y}H140" stroke-opacity="0.7" />`)}
      <g style=${tint("#d9b04e", 0.35)}>${row(-71, 9, (x) => svg`<path d=${`M${x} -17L${x + 11} 0L${x} 17L${x - 11} 0Z`} />`)}</g>
      <path d=${wave(-6, 22)} /><path d=${wave(-6, -22)} stroke-opacity="0.5" />
      <g style=${tint("#7fb08c", 0.4)}>${row(59, 9, (x) => svg`<circle cx=${x} r="9" /><circle cx=${x} r="2" />`)}</g>
    </g>
  </g>`,
  // Kürbis im Mondlicht
  "saison-halloween": () => svg`<circle cx="262" cy="136" r="118" style=${tint("var(--af-ink)", 0.05)} stroke-opacity="0.35" />
  <g transform="translate(182 236) scale(1.06)" style=${tint("var(--af-accent)", 0.16)}>
    <path d="M-8 -84C-12 -118 6 -136 38 -142C30 -132 28 -126 32 -120C16 -116 12 -104 14 -84" /><path d="M14 -96C44 -108 58 -92 52 -78C48 -68 36 -72 40 -80" fill="none" />
    <path d="M0 -86C-26 -106 -66 -100 -84 -84C-128 -80 -150 -30 -146 18C-142 72 -112 106 -80 108C-56 124 -24 124 0 116C24 124 56 124 80 108C112 106 142 72 146 18C150 -30 128 -80 84 -84C66 -100 26 -106 0 -86Z" style="fill:var(--af-bg);stroke:none" /><path d="M0 -86C-26 -106 -66 -100 -84 -84C-128 -80 -150 -30 -146 18C-142 72 -112 106 -80 108C-56 124 -24 124 0 116C24 124 56 124 80 108C112 106 142 72 146 18C150 -30 128 -80 84 -84C66 -100 26 -106 0 -86Z" />
    <path d="M0 -86C-34 -40 -34 70 0 116M0 -86C34 -40 34 70 0 116M-84 -84C-108 -30 -106 62 -80 108M84 -84C108 -30 106 62 80 108M-34 -98C-76 -40 -74 72 -38 119M34 -98C76 -40 74 72 38 119" fill="none" stroke-opacity="0.6" />
  </g>`,
  "saison-fruehling": () => svg`<g style="stroke:#a5836c" fill="none"><path d="M52 384C108 304 150 252 232 196C286 160 322 110 346 36M58 388C116 308 156 258 236 202C290 164 326 114 346 36" /><path d="M170 244C196 262 236 268 284 262M128 288C104 256 92 220 94 172" /></g>
    ${leaf(212, 208, -34, 0.5, "#86a96b")}${leaf(306, 132, 74, 0.48, "#9dbb7c")}${leaf(116, 272, 112, 0.46, "#86a96b")}${leaf(340, 60, -52, 0.34, "#9dbb7c")}
    ${blossom(246, 178, 1.12, 10)}${blossom(290, 262, 0.94, 40)}${blossom(94, 166, 1, 0)}${blossom(338, 58, 0.84, 24)}${blossom(158, 254, 0.72, 52)}`,
  "saison-sommer": () => svg`<g transform="translate(200 200)" style=${tint("var(--af-accent)", 0.14)}>
    ${around(21, (_, d) => svg`<path d=${LEAF} transform="rotate(${d}) translate(0 -58) scale(0.6 0.98)" stroke-opacity="0.6" />`, 8.6)}
    ${around(21, (_, d) => svg`<g transform="rotate(${d}) translate(0 -58) scale(0.56 0.82)"><path d=${LEAF} /><path d="M0 -14V-96" stroke-opacity="0.45" /></g>`)}
    <circle r="66" fill="none" stroke-opacity="0.7" />
    ${Array.from({ length: 110 }, (_, i) => {
      const r = 5.9 * Math.sqrt(i + 0.5);
      const a = i * 2.39996;
      return svg`<circle cx=${(r * Math.cos(a)).toFixed(1)} cy=${(r * Math.sin(a)).toFixed(1)} r=${(1.1 + i / 90).toFixed(2)} fill="var(--af-accent)" stroke="none" />`;
    })}
  </g>`,
  "saison-herbst": () => svg`${leaf(214, 346, 16, 2.25, "#cf7a40")}${leaf(150, 300, -46, 1.35, "#d9a441")}${leaf(292, 330, 62, 1.05, "#b5563c", 0.26)}`,
};

export const seasonArt = (theme?: string) => {
  const draw = ART[theme ?? ""];
  return draw ? svg`<svg class="season" viewBox="0 0 400 400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${draw()}</svg>` : nothing;
};
