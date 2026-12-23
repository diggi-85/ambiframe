// Stehende Zeichnungen für „Jahreszeiten“ (Fernansicht und Vorschaubild im Studio) – aus wenigen Formen gerechnet, ohne Bilddateien.
import { nothing, svg } from "lit";

const around = (n: number, draw: (i: number, deg: number) => unknown, from = 0) => Array.from({ length: n }, (_, i) => draw(i, from + (i * 360) / n));
const at = (x: number, y: number, deg = 0, s = 1) => `translate(${x} ${y}) rotate(${deg}) scale(${s})`;

const LEAF = "M0 0C34 -28 40 -84 0 -128C-40 -84 -34 -28 0 0Z";
const leaf = (x: number, y: number, deg: number, s: number, fill: string) => svg`<g transform=${at(x, y, deg, s)}>
  <path d=${LEAF} fill=${fill} /><path d="M0 16V-108M0 -28L20 -48M0 -28L-20 -48M0 -56L19 -76M0 -56L-19 -76" fill="none" stroke="rgba(255, 255, 255, 0.45)" stroke-width="3" stroke-linecap="round" />
</g>`;
const blossom = (x: number, y: number, s: number, deg: number) => svg`<g transform=${at(x, y, deg, s)}>
  ${around(5, (_, d) => svg`<path d="M0 0C30 -16 34 -54 8 -62L0 -54L-8 -62C-34 -54 -30 -16 0 0Z" fill="#eba3ad" transform="rotate(${d})" />`)}
  ${around(5, (_, d) => svg`<path d="M0 -4V-26" stroke="#b9566a" stroke-width="3" stroke-linecap="round" transform="rotate(${d + 36})" />`)}
  <circle r="8" fill="#f3c95f" />
</g>`;
const burst = (x: number, y: number, r: number, n: number, color: string) => svg`<g transform=${at(x, y)} stroke=${color} fill=${color} stroke-linecap="round">
  ${around(n, (i, d) => {
    const len = i % 2 ? r * 0.72 : r;
    return svg`<g transform="rotate(${d})"><path d="M0 ${-r * 0.24}V${-len}" stroke-width=${r / 38} /><circle cy=${-len - r * 0.09} r=${r / 30} stroke="none" /></g>`;
  })}
</g>`;

const ART: Record<string, () => unknown> = {
  "saison-winter": () => svg`<g transform="translate(200 200)" stroke="var(--af-accent)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none">
    ${around(6, (_, d) => svg`<g transform="rotate(${d})"><path d="M0 0V-172M0 -64L30 -90M0 -64L-30 -90M0 -100L38 -134M0 -100L-38 -134M0 -138L20 -158M0 -138L-20 -158" /><path d="M0 -44L38.1 -22" /></g>`)}
  </g>`,
  "saison-weihnachten": () => svg`<g transform="translate(200 190)">
    ${[0, 1, 2].map((k) => around(22, (i, d) => svg`<g transform="rotate(${d}) translate(0 ${-(118 + k * 18)}) rotate(${k === 1 ? 68 : k ? 38 : 108})"><path d=${LEAF} transform="scale(0.44)" fill=${["#2f6b4c", "#4b8a63", "#3b7a56"][(i + k) % 3]} /></g>`, k * 5))}
    ${around(7, (i, d) => svg`<g transform="rotate(${d}) translate(0 ${-134 - (i % 2) * 14})"><circle r="9" fill="#c0473c" /><circle cx="15" cy="9" r="7" fill="#d9695c" /></g>`, 26)}
    <path d="M0 146C-26 112 -78 104 -82 138C-84 172 -28 168 0 146C26 112 78 104 82 138C84 172 28 168 0 146Z" fill="#c0473c" />
    <path d="M-6 150L-44 206L-24 202L-16 216L4 158ZM6 150L44 206L24 202L16 216L-4 158Z" fill="#a8382f" /><circle cy="146" r="15" fill="#d9695c" />
  </g>`,
  "saison-silvester": () => svg`${burst(170, 226, 150, 28, "var(--af-accent)")}${burst(318, 92, 66, 18, "#b79be8")}${burst(74, 74, 44, 14, "#7fa6e8")}`,
  "saison-valentin": () => svg`<g transform="translate(200 214)">
    <path d="M0 150C-176 34 -168 -122 -78 -122C-36 -122 -10 -98 0 -66C10 -98 36 -122 78 -122C168 -122 176 34 0 150Z" fill="var(--af-accent)" />
    <path d="M0 150C-176 34 -168 -122 -78 -122C-36 -122 -10 -98 0 -66C10 -98 36 -122 78 -122C168 -122 176 34 0 150Z" fill="none" stroke="rgba(255, 255, 255, 0.55)" stroke-width="4" transform="translate(0 2) scale(0.82)" />
  </g>`,
  "saison-ostern": () => svg`<g transform="translate(200 206) rotate(12)">
    <clipPath id="egg"><path d="M0 -172C78 -172 126 -40 126 40C126 118 70 160 0 160C-70 160 -126 118 -126 40C-126 -40 -78 -172 0 -172Z" /></clipPath>
    <g clip-path="url(#egg)">
      <rect x="-140" y="-180" width="280" height="350" fill="#f0c66a" />
      <rect x="-140" y="-92" width="280" height="54" fill="#8fb98b" /><rect x="-140" y="42" width="280" height="54" fill="#e59a8c" />
      <path d=${`M-140 2 ${Array.from({ length: 14 }, (_, i) => `L${-130 + i * 20} ${i % 2 ? 18 : -14}`).join(" ")}`} fill="none" stroke="#fffaf0" stroke-width="9" stroke-linejoin="round" />
      ${Array.from({ length: 9 }, (_, i) => svg`<circle cx=${-128 + i * 32} cy="-65" r="8" fill="#fffaf0" /><circle cx=${-128 + i * 32} cy="69" r="8" fill="#fffaf0" />`)}
    </g>
  </g>`,
  "saison-halloween": () => svg`<g transform="translate(200 214)">
    <path d="M-10 -96C-16 -132 4 -152 34 -160L42 -136C22 -128 16 -116 18 -94Z" fill="#6f7f45" />
    <ellipse cx="-92" cy="20" rx="72" ry="104" fill="#c9621f" /><ellipse cx="92" cy="20" rx="72" ry="104" fill="#c9621f" />
    <ellipse cx="-48" cy="18" rx="70" ry="114" fill="#dd7428" /><ellipse cx="48" cy="18" rx="70" ry="114" fill="#dd7428" /><ellipse cy="18" rx="58" ry="118" fill="#ee8a36" />
    <g fill="#33180a"><path d="M-84 -4L-54 -48L-26 -4ZM84 -4L54 -48L26 -4ZM-13 24L0 2L13 24Z" /><path d="M-96 42C-50 66 50 66 96 42C82 98 40 112 0 112C-40 112 -82 98 -96 42Z" /></g>
    <path d="M-34 57H-10V78H-34ZM14 112V92H38V107Z" fill="#ee8a36" />
  </g>`,
  "saison-fruehling": () => svg`<path d="M52 380C110 300 150 250 232 196C286 160 322 110 344 40M170 246C196 262 236 268 280 262M128 288C104 256 92 220 94 178" fill="none" stroke="#8a6a55" stroke-width="9" stroke-linecap="round" />
    ${leaf(212, 208, -34, 0.46, "#86a96b")}${leaf(306, 132, 74, 0.44, "#9dbb7c")}${leaf(116, 272, 112, 0.42, "#86a96b")}
    ${blossom(246, 178, 1.12, 10)}${blossom(290, 262, 0.94, 40)}${blossom(94, 166, 1, 0)}${blossom(338, 58, 0.84, 24)}${blossom(158, 254, 0.72, 52)}`,
  "saison-sommer": () => svg`<g transform="translate(200 200)">
    ${around(20, (_, d) => svg`<path d=${LEAF} fill="#dd9420" transform="rotate(${d}) translate(0 -58) scale(0.62 0.98)" />`, 9)}
    ${around(20, (_, d) => svg`<path d=${LEAF} fill="#f2b632" transform="rotate(${d}) translate(0 -54) scale(0.6 0.86)" />`)}
    <circle r="76" fill="#6b4226" />
    ${Array.from({ length: 90 }, (_, i) => {
      const r = 7.4 * Math.sqrt(i + 0.5);
      const a = i * 2.39996;
      return svg`<circle cx=${(r * Math.cos(a)).toFixed(1)} cy=${(r * Math.sin(a)).toFixed(1)} r=${i > 55 ? 3.2 : 2.5} fill=${i > 55 ? "#d99a4a" : "#a06a3a"} />`;
    })}
  </g>`,
  "saison-herbst": () => svg`${leaf(214, 346, 16, 2.25, "#c8642c")}${leaf(150, 300, -46, 1.35, "#dba23a")}${leaf(292, 330, 62, 1.05, "#8f3f2b")}`,
};

export const seasonArt = (theme?: string) => {
  const draw = ART[theme ?? ""];
  return draw ? svg`<svg class="season" viewBox="0 0 400 400" aria-hidden="true">${draw()}</svg>` : nothing;
};
