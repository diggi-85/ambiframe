// „Bewegtes Bild“ (design.ambient „scene“ oder eine Art aus src/scenes.ts): Formen, Linien und Material statt Licht.
// Jede Zeichnung nimmt ihre Farben aus den Variablen des Stils, darum passt jedes Bild zu jedem Stil.
// Bewegt werden nur Lage, Drehung, Größe und Deckkraft fertiger Ebenen – gezeichnet wird jede Ebene ein einziges Mal.
import { LitElement, css, html } from "lit";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import { define } from "../widgets/base";
import { DRAW } from "./scene-draw";
import { stage } from "./scene-kit";

export class AfScene extends LitElement {
  static properties = {
    kind: {},
    w: { type: Number },
    h: { type: Number },
    strength: { type: Number },
    speed: {},
    at: { type: Number },
    tint: {},
    dark: { type: Boolean },
    night: { type: Boolean },
    p: { type: Number },
    rest: { type: Boolean, reflect: true },
    small: { type: Boolean, reflect: true },
  };

  kind = "";
  w = 1280;
  h = 800;
  strength: 1 | 2 | 3 = 1;
  speed: "slow" | "normal" = "slow";
  /** Zeitpunkt in der Bewegung nach der Uhr – so geht sie über den Seitenwechsel hinweg weiter, statt neu zu beginnen */
  at = 0;
  /** eigene Farbe statt der Akzentfarbe des Stils */
  tint?: string;
  dark = true;
  /** Sonne oder Mond gerade am Himmel, und wie weit auf ihrer Bahn (0 geht auf … 1 geht unter) */
  night = false;
  p = 0.5;
  /** Grafik schonen: steht, wo es gerade ist */
  rest = false;
  /** Vorschaubild: feine Linien bleiben sichtbar */
  small = false;

  private drawn = "";

  /** Neu gezeichnet wird nur, wenn sich das Bild selbst ändert – nicht bei jedem Schritt der Sonne */
  willUpdate(changed: Map<string, unknown>): void {
    if (["kind", "w", "h", "dark"].some((k) => changed.has(k))) this.drawn = this.w > 0 && this.h > 0 ? (DRAW[this.kind]?.(stage(this.w, this.h), this) ?? "") : "";
  }

  render() {
    if (!this.drawn) return undefined;
    const k = Math.min(3, Math.max(1, this.strength || 1)) - 1;
    // dezent, mittel, deutlich: jede Stufe etwa doppelt so viel Bewegung wie die davor – über Weg und Tempo
    // Bilderbuch: Es wandert nur, was gerade am Himmel steht; das andere wartet unsichtbar am Aufgang
    const orb = [0, 1].map((i) => {
      const p = i === (this.night ? 1 : 0) ? this.p : 0;
      return `--p${i}:${p.toFixed(4)};--q${i}:${((p - 0.5) ** 2).toFixed(4)};--o${i}:${Math.min(1, Math.min(p, 1 - p) * 48).toFixed(2)}`;
    });
    const style = `${this.kind === "storybook" ? `${orb.join(";")};` : ""}--at:-${this.at}s;--ls:${[2.2, 1, 0.5][k] * (this.speed === "normal" ? 0.6 : 1)};--amp:${[0.6, 1, 1.5][k]}${this.tint ? `;--a:${this.tint}` : ""}`;
    return html`<div class="all" style=${style}>${unsafeHTML(this.drawn)}</div>`;
  }

  static styles = css`
    :host,
    .all,
    i {
      position: absolute;
      display: block;
      pointer-events: none;
    }
    :host,
    .all {
      inset: 0;
      overflow: hidden;
    }
    .all {
      --a: var(--af-accent);
      --b: var(--af-cold, var(--af-accent));
      --g: var(--af-good, var(--af-accent));
      --k: var(--af-ink);
      --w: var(--af-alert, var(--af-accent));
      /* Figuren mit eigenen Farben im Stil (Bauhaus, Bilderbuch) */
      --e1: var(--af-bg-art-1, color-mix(in srgb, var(--a) 60%, var(--af-bg)));
      --e2: var(--af-bg-art-2, color-mix(in srgb, var(--b) 30%, var(--af-bg)));
      --e3: var(--af-bg-art-3, color-mix(in srgb, var(--g) 24%, var(--af-bg)));
      --e4: var(--af-bg-art-4, color-mix(in srgb, var(--k) 30%, transparent));
      font-family: var(--af-display);
      /* Papierschnitt: der zweite, der dritte Bogen und der Grund – in anderen Stilen aus Hintergrund und Akzent gemischt */
      --h0: var(--af-paper-sheet, color-mix(in srgb, var(--a) 10%, var(--af-bg)));
      --h1: var(--af-paper-3, color-mix(in srgb, var(--a) 22%, var(--af-bg)));
      --h2: var(--af-paper-hole, color-mix(in srgb, var(--a) 42%, var(--af-bg)));
      --dp: calc(var(--af-paper-depth, 0.3) * 0.21);
    }
    svg {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    /* Nächstes Cover, anderer Farbton: blendet so weich über wie der Rest des Displays */
    svg :is([style*="fill:"], [style*="stroke:"], [style*="stop-color:"]) {
      transition:
        fill 2s ease,
        stroke 2s ease,
        stop-color 2s ease;
    }
    :host([rest]) i {
      animation-play-state: paused !important;
    }
    @media (prefers-reduced-motion: reduce) {
      :host {
        display: none;
      }
    }
    :host([small]) .f,
    :host([small]) .f * {
      stroke-width: 0.9px;
      vector-effect: non-scaling-stroke;
    }
    /* hin und zurück */
    @keyframes sway {
      from {
        transform: translate(calc(var(--x) * -1), calc(var(--y) * -1)) rotate(calc(var(--r) * -1));
      }
      to {
        transform: translate(var(--x), var(--y)) rotate(var(--r));
      }
    }
    @keyframes stretch {
      from {
        transform: scale(calc(var(--fx) * (1 - var(--sx))), calc(var(--fy) * (1 + var(--sy))));
      }
      to {
        transform: scale(calc(var(--fx) * (1 + var(--sx))), calc(var(--fy) * (1 - var(--sy))));
      }
    }
    @keyframes turn {
      to {
        transform: rotate(1turn);
      }
    }
    /* ein Stück weiter und nahtlos von vorn */
    @keyframes pass {
      to {
        transform: translate(var(--x), var(--y));
      }
    }
    /* erst ruhen, dann wechseln: Knopf und Farbe des Schalters */
    @keyframes knob {
      from,
      32% {
        transform: none;
      }
      68%,
      to {
        transform: translateX(var(--x));
      }
    }
    @keyframes lit {
      from,
      32% {
        opacity: 0;
      }
      68%,
      to {
        opacity: 1;
      }
    }
    @keyframes flap {
      from,
      82% {
        transform: none;
      }
      to {
        transform: scaleY(-1);
      }
    }
    /* Streifen am Rand: läuft in einem Drittel der Runde einmal über seine Kante, in Vielfachen der eigenen Länge (32 %) */
    @keyframes edge {
      from {
        transform: translate(calc(var(--x) * -1), calc(var(--y) * -1));
      }
      33%,
      to {
        transform: translate(calc(var(--x) * 3.125), calc(var(--y) * 3.125));
      }
    }
    @keyframes zoom {
      to {
        transform: scaleY(var(--q));
      }
    }
    @keyframes third {
      from {
        opacity: 0;
      }
      6%,
      33.4% {
        opacity: 1;
      }
      39.4%,
      to {
        opacity: 0;
      }
    }
    @keyframes bloom {
      from {
        transform: scale(0.08);
        opacity: 0;
      }
      25% {
        opacity: 1;
      }
      to {
        transform: none;
        opacity: 0;
      }
    }
    @keyframes signal {
      from {
        opacity: 0;
      }
      12% {
        opacity: 1;
        transform: none;
      }
      58% {
        opacity: 1;
        transform: translate(var(--x), var(--y));
      }
      66%,
      to {
        opacity: 0;
        transform: translate(var(--x), var(--y));
      }
    }
    @keyframes fly {
      50% {
        transform: translate(calc(var(--x) * 0.3), -60%);
      }
      to {
        transform: translateX(var(--x));
      }
    }
    @keyframes beat {
      from {
        opacity: var(--o);
      }
      to {
        opacity: var(--p);
      }
    }
  `;
}

define("af-scene", AfScene);
