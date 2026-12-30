// Bullauge von Waschmaschine und Trockner – für die Karten der Geräte-Kachel und die Fernansicht der Wäsche-Seite
import { css, html, nothing, svg } from "lit";

export const isDryer = (a: { name: string; icon?: string }): boolean => (a.icon ?? "").includes("dryer") || /trockn|dryer/i.test(a.name);

/**
 * Bullauge, ganz groß: Trommel mit Wäsche, davor das Wasser oder die Wärme. Jede bewegte Schicht ist ein eigenes Element,
 * damit das Tablet sie nur verschiebt und nicht jedes Bild neu malt. progress (0–100) füllt den Ring.
 */
export const porthole = (kind: "washer" | "dryer" | undefined, o: { progress?: number; art?: unknown } = {}) => html`<div class="hole ${kind ?? ""}" aria-hidden="true">
  ${o.progress == null ? nothing : html`<svg class="way" viewBox="0 0 200 200"><circle cx="100" cy="100" r="97" pathLength="100" stroke-dasharray="${Math.min(100, Math.max(0, o.progress))} 100"></circle></svg>`}
  <div class="port">
    ${kind
      ? html`<svg class="sc trommel" viewBox="0 0 200 200">
            <circle class="dots" cx="100" cy="100" r="84" stroke-dasharray="0 17.6"></circle><circle class="dots" cx="100" cy="100" r="62" stroke-dasharray="0 16.2"></circle><circle class="dots" cx="100" cy="100" r="40" stroke-dasharray="0 15.7"></circle>
            ${[0, 120, 240].map((a) => svg`<path class="rib" transform="rotate(${a} 100 100)" d="M91 2h18l-5 26h-8z"></path>`)}
            <g transform="translate(66 74) rotate(-24)"><path class="s1" d="M-13-32Q0-22 13-32L24-28 44-10 33 3 23-5V32Q23 35 20 35H-20Q-23 35-23 32V-5L-33 3-44-10-24-28Z"></path><path class="line" d="M-13-32Q0-18 13-32M23-5V6M-23-5V6"></path></g>
            <g transform="translate(142 70) rotate(24) scale(1.1)"><path class="s2" d="M-9-28H9V4Q9 10 15 14L23 20Q28 31 15 33 2 35-6 25-10 20-9 10Z"></path><path class="line" d="M-9-19H9"></path></g>
            <g transform="translate(118 138) rotate(12)"><rect class="s3" x="-32" y="-19" width="64" height="38" rx="6"></rect><path class="line" d="M-20-19v38M-13-19v38"></path></g>
            <g transform="translate(74 152) rotate(200) scale(0.86)"><path class="s4" d="M-9-28H9V4Q9 10 15 14L23 20Q28 31 15 33 2 35-6 25-10 20-9 10Z"></path></g>
          </svg>
          ${kind === "dryer"
            ? html`<i class="sc glut"></i>`
            : html`<div class="sc becken"><svg class="sc welle hinten" viewBox="0 0 400 120" preserveAspectRatio="none"><path d="M0 16q25-14 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0V120H0Z"></path></svg><svg class="sc welle" viewBox="0 0 400 120" preserveAspectRatio="none"><path d="M0 16q50-16 100 0t100 0 100 0 100 0V120H0Z"></path></svg>
                ${[0, 1, 2, 3, 4].map((n) => html`<i class="sc blase" style="--n:${n}"></i>`)}</div>`}`
      : o.art}
  </div>
</div>`;

export const portholeStyles = css`
  .hole {
    position: relative;
    flex: none;
    box-sizing: border-box;
    width: var(--d);
    height: var(--d);
    border-radius: 50%;
    /* der Rahmen: dieselbe Karte wie auf den Seiten des Stils */
    background:
      linear-gradient(var(--af-card, var(--af-surface)), var(--af-card, var(--af-surface))),
      var(--af-under, transparent);
    border: var(--af-card-border, 1px solid var(--af-line));
    box-shadow: var(--af-card-shadow, none);
  }
  .way {
    position: absolute;
    z-index: 1;
    inset: 0;
    fill: none;
    stroke: var(--af-accent);
    stroke-width: 6;
    stroke-linecap: round;
    transform: rotate(-90deg);
  }
  .port {
    position: absolute;
    inset: 6%;
    border-radius: 50%;
    overflow: hidden;
    isolation: isolate;
    display: grid;
    place-items: center;
    color: var(--af-accent);
    background: radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--af-ink) 5%, var(--af-bg)), color-mix(in srgb, var(--af-ink) 20%, var(--af-bg)));
    /* Stile in einer Farbe (Nachtwache, E-Ink) ziehen Wasser und Wärme mit */
    filter: var(--af-bin-filter, var(--af-night-dim, none));
  }
  /* Glas: Schatten der Tür und ein Lichtbogen */
  .port::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: radial-gradient(circle at 32% 20%, rgba(255, 255, 255, 0.34), transparent 34%);
    box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--af-ink) 26%, transparent), inset 0 calc(var(--d) * 0.03) calc(var(--d) * 0.07) rgba(0, 0, 0, 0.26);
  }
  .port > .ic {
    width: 46%;
    height: 46%;
    font-size: calc(var(--d) * 0.42);
  }
  .trommel {
    position: absolute;
    inset: 0;
    animation: trommel 14s cubic-bezier(0.45, 0, 0.55, 1) infinite;
  }
  .dryer .trommel {
    animation: rund 7s linear infinite;
  }
  .dots {
    fill: none;
    stroke: color-mix(in srgb, var(--af-ink) 22%, transparent);
    stroke-width: 4;
    stroke-linecap: round;
  }
  .rib {
    fill: color-mix(in srgb, var(--af-ink) 24%, var(--af-bg));
  }
  .s1 {
    fill: var(--af-accent);
  }
  .s2 {
    fill: color-mix(in srgb, var(--af-ink) 66%, var(--af-bg));
  }
  .s3 {
    fill: color-mix(in srgb, var(--af-accent) 34%, #fff);
  }
  .s4 {
    fill: color-mix(in srgb, var(--af-accent) 52%, var(--af-bg));
  }
  /* heller Saum: in Stilen mit nur einem Ton verschmelzen die Stücke sonst */
  :is(.s1, .s2, .s3, .s4) {
    stroke: color-mix(in srgb, var(--af-bg) 78%, transparent);
    stroke-width: 2.2;
  }
  .trommel .line {
    fill: none;
    stroke: color-mix(in srgb, var(--af-ink) 30%, transparent);
    stroke-width: 2.4;
  }
  /* das Becken kippt mit der Trommel */
  .becken {
    position: absolute;
    inset: 0;
    animation: kippen 14s cubic-bezier(0.45, 0, 0.55, 1) infinite;
  }
  .welle {
    position: absolute;
    left: 0;
    bottom: -8%;
    width: 200%;
    height: 56%;
    fill: rgba(74, 152, 214, 0.5);
    animation: welle 7s linear infinite;
  }
  .welle.hinten {
    height: 61%;
    fill: rgba(112, 182, 230, 0.36);
    animation-duration: 11s;
    animation-direction: reverse;
  }
  .blase {
    position: absolute;
    left: calc(22% + var(--n) * 13%);
    top: calc(66% + (var(--n) * 7%) * (2 - var(--n)) / 3);
    width: calc(var(--d) * (0.022 + 0.006 * var(--n)));
    aspect-ratio: 1;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.7);
    animation: blase 5s ease-in infinite;
    animation-delay: calc(var(--n) * -1.35s);
  }
  .glut {
    position: absolute;
    inset: 0;
    background: radial-gradient(72% 60% at 50% 104%, rgba(255, 140, 66, 0.62), rgba(255, 170, 96, 0.22) 60%, transparent);
    animation: glut 5s ease-in-out infinite;
  }
  @keyframes trommel {
    44%,
    50% {
      transform: rotate(360deg);
    }
    94%,
    100% {
      transform: none;
    }
  }
  @keyframes rund {
    to {
      transform: rotate(360deg);
    }
  }
  @keyframes kippen {
    20% {
      transform: rotate(-5deg);
    }
    47% {
      transform: none;
    }
    70% {
      transform: rotate(5deg);
    }
    97% {
      transform: none;
    }
  }
  @keyframes welle {
    to {
      transform: translateX(-50%);
    }
  }
  @keyframes blase {
    0% {
      opacity: 0;
      transform: translateY(160%);
    }
    25%,
    70% {
      opacity: 1;
    }
    100% {
      opacity: 0;
      transform: translateY(-420%);
    }
  }
  @keyframes glut {
    50% {
      opacity: 0.55;
    }
  }
`;
