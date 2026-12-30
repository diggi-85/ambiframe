// Kleine Bilder zu den Anordnungen des Bilderrahmens: zeigen, was sich bewegt (Studio und Assistent)
import { css, html, svg, type SVGTemplateResult } from "lit";

const P = (x: number, y: number, w: number, h: number, cls = "p", r = 2) => svg`<rect x=${x} y=${y} width=${w} height=${h} rx=${r} class=${cls} />`;
const HILL = svg`<path d="M0 60 26 34l18 16 20-24 32 34Z" class="m" /><circle cx="76" cy="16" r="6" class="s" />`;

const PICTURES: Record<string, SVGTemplateResult> = {
  one: svg`${P(0, 0, 96, 60, "p", 0)}${HILL}`,
  mat: svg`${P(18, 8, 60, 44, "w")}${P(26, 15, 44, 30)}<path d="m26 45 14-13 9 8 9-11 12 16Z" class="m" />`,
  collage: svg`${P(8, 9, 38, 42)}${P(50, 9, 38, 19, "q")}${P(50, 32, 38, 19)}`,
  row: svg`${P(9, 10, 23, 40)}${P(36.500, 10, 23, 40, "q")}${P(64, 10, 23, 40)}`,
  live: svg`${P(7, 8, 44, 27)}${P(55, 8, 34, 18, "q")}${P(7, 39, 20, 13, "q")}${P(31, 39, 20, 13)}${P(55, 30, 34, 22)}${P(7, 8, 44, 27, "a t1")}${P(55, 30, 34, 22, "a t2")}`,
  gallery: svg`<path d="M0 50h96" class="l" /><g class="glide">${P(10, 14, 34, 24, "w")}${P(13, 17, 28, 18)}${P(58, 10, 24, 32, "w")}${P(61, 13, 18, 26, "q")}${P(96, 14, 34, 24, "w")}${P(99, 17, 28, 18)}</g>`,
  prints: svg`<g transform="rotate(-7 40 30)">${P(18, 12, 42, 34, "w")}${P(21, 15, 36, 24)}</g><g transform="rotate(5 56 30)">${P(36, 14, 42, 34, "w")}${P(39, 17, 36, 24, "q")}</g><g class="fall">${P(27, 13, 42, 34, "w")}${P(30, 16, 36, 24, "a")}</g>`,
  float: svg`${P(0, 0, 96, 60, "q", 0)}<g class="hover">${P(20, 10, 56, 38)}<path d="m20 48 16-17 11 10 12-14 17 21Z" class="m" /></g>`,
  journey: svg`<g class="zoom">${P(0, 0, 96, 60, "p", 0)}${HILL}</g><path d="M10 18v-8h9M86 18v-8h-9M10 42v8h9M86 42v8h-9" class="l" />`,
  story: svg`${P(0, 0, 96, 60, "p", 0)}${HILL}${P(8, 7, 24, 2.500, "w", 1)}${P(36, 7, 24, 2.500, "w fill", 1)}${P(64, 7, 24, 2.500, "d", 1)}`,
  mix: svg`<g class="t3">${P(9, 10, 36, 40)}${P(51, 10, 36, 18, "q")}${P(51, 32, 36, 18)}</g><g class="t4">${P(20, 8, 56, 44, "w")}${P(27, 15, 42, 30, "a")}</g><path d="M70 45h6l5-7h7m-3-3 3 3-3 3M70 38h6l1.500 2m2 3 1.500 2h7m-3-3 3 3-3 3" class="l" />`,
};

export const photoPicture = (layout?: string) => html`<svg viewBox="0 0 96 60" aria-hidden="true">${PICTURES[layout ?? "one"]}</svg>`;

export const photoPictureCss = css`
  .pics {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
    gap: 10px;
  }
  .pics .pick {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 6px 6px 8px;
    border-radius: 12px;
    text-align: left;
    line-height: 1.25;
    color: var(--primary-text-color);
  }
  .pics .pick.on {
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--primary-color, #03a9f4) 14%, transparent);
    border-color: var(--primary-color, #03a9f4);
    box-shadow: inset 0 0 0 1px var(--primary-color, #03a9f4);
  }
  .pics .pick:focus-visible {
    outline: 2px solid var(--primary-color, #03a9f4);
    outline-offset: 2px;
  }
  .pics svg {
    --c: var(--primary-text-color, #888);
    display: block;
    width: 100%;
    border-radius: 7px;
    background: color-mix(in srgb, var(--c) 9%, transparent);
  }
  .pics .p {
    fill: color-mix(in srgb, var(--c) 42%, transparent);
  }
  .pics .q {
    fill: color-mix(in srgb, var(--c) 26%, transparent);
  }
  .pics .d {
    fill: color-mix(in srgb, #fff 40%, transparent);
  }
  .pics .m {
    fill: color-mix(in srgb, var(--c) 34%, transparent);
  }
  .pics .w {
    fill: #fbf8f1;
    filter: drop-shadow(0 1px 1.5px rgba(0, 0, 0, 0.35));
  }
  .pics .a,
  .pics .s {
    fill: var(--primary-color, #03a9f4);
  }
  .pics .l {
    fill: none;
    stroke: var(--primary-color, #03a9f4);
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  /* Standbild zeigt schon das Wesentliche; bewegt wird nur, wo Bewegung erlaubt ist */
  .pics .t2,
  .pics .t4 {
    opacity: 0;
  }
  @media (prefers-reduced-motion: no-preference) {
    .pics .t1,
    .pics .t3 {
      animation: pic-swap 6s ease-in-out infinite;
    }
    .pics .t2,
    .pics .t4 {
      animation: pic-swap 6s ease-in-out -3s infinite;
    }
    .pics .glide {
      animation: pic-glide 8s cubic-bezier(0.5, 0, 0.2, 1) infinite alternate;
    }
    .pics .fall {
      transform-origin: 48px 30px;
      animation: pic-fall 5s cubic-bezier(0.2, 0.8, 0.25, 1) infinite;
    }
    .pics .hover {
      animation: pic-hover 4s ease-in-out infinite alternate;
    }
    .pics .zoom {
      transform-origin: 76px 14px;
      animation: pic-zoom 5s ease-in-out infinite alternate;
    }
    .pics .fill {
      transform-origin: 36px 0;
      animation: pic-fill 4s linear infinite;
    }
  }
  @keyframes pic-swap {
    0%,
    38% {
      opacity: 1;
    }
    50%,
    88% {
      opacity: 0;
    }
  }
  @keyframes pic-glide {
    from {
      transform: translateX(6px);
    }
    to {
      transform: translateX(-46px);
    }
  }
  @keyframes pic-fall {
    from {
      opacity: 0;
      transform: translateY(-26px) rotate(-14deg) scale(1.15);
    }
    26%,
    88% {
      opacity: 1;
      transform: none;
    }
    to {
      opacity: 0;
    }
  }
  @keyframes pic-hover {
    from {
      transform: translate(2px, 1px);
    }
    to {
      transform: translate(-2px, -1.5px);
    }
  }
  @keyframes pic-zoom {
    to {
      transform: scale(1.7);
    }
  }
  @keyframes pic-fill {
    from {
      transform: scaleX(0);
    }
  }
`;
