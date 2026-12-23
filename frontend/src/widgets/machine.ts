// Gezeichnete Waschmaschine und Trockner – für die Karten der Geräte-Kachel und die Fernansicht der Wäsche-Seite
import { css, html, nothing, svg } from "lit";

export const isDryer = (a: { name: string; icon?: string }): boolean => (a.icon ?? "").includes("dryer") || /trockn|dryer/i.test(a.name);

/**
 * Gezeichnete Maschine für die Karten: Waschmaschine (Wasser schwappt, Trommel dreht hin und her) oder Trockner
 * (Trommel dreht gleichmäßig, Wärme steigt auf). Steht still auf E-Ink und bei „weniger Bewegung“.
 */
export const machine = (dryer: boolean) => html`<svg class="sc mach ${dryer ? "dryer" : "washer"}" viewBox="0 0 100 120" aria-hidden="true">
  <rect class="case" x="6" y="6" width="88" height="108" rx="12"></rect>
  <path class="panel" d="M6 30h88"></path>
  <circle class="knob" cx="78" cy="18" r="5"></circle>
  <rect class="led" x="16" y="15" width="22" height="6" rx="3"></rect>
  <circle class="door" cx="50" cy="72" r="30"></circle>
  <clipPath id="glass-${dryer ? "d" : "w"}"><circle cx="50" cy="72" r="24"></circle></clipPath>
  <g clip-path="url(#glass-${dryer ? "d" : "w"})">
    <rect class="glass" x="20" y="42" width="60" height="60"></rect>
    ${dryer ? nothing : svg`<path class="water" d="M2 78q9-5 18 0t18 0 18 0 18 0 18 0 18 0v40H2z"></path>`}
    <g class="drum">
      <circle class="cloth c1" cx="40" cy="62" r="7"></circle>
      <circle class="cloth c2" cx="60" cy="68" r="6"></circle>
      <circle class="cloth c3" cx="48" cy="84" r="8"></circle>
      <circle class="bubble" cx="56" cy="56" r="2.5"></circle>
    </g>
  </g>
  ${dryer ? svg`<path class="heat h1" d="M36 0q-4-5 0-10t0-10"></path><path class="heat h2" d="M50 0q-4-5 0-10t0-10"></path><path class="heat h3" d="M64 0q-4-5 0-10t0-10"></path>` : nothing}
</svg>`;

export const machineStyles = css`
  .mach .case {
    fill: var(--af-card, var(--af-bg));
    stroke: var(--af-ink-3);
    stroke-width: 2;
  }
  .mach .panel,
  .mach .knob {
    fill: none;
    stroke: var(--af-ink-3);
    stroke-width: 2;
  }
  .mach .led {
    fill: var(--af-accent);
    animation: led 2s ease-in-out infinite;
  }
  .mach .door {
    fill: none;
    stroke: var(--af-ink-2);
    stroke-width: 4;
  }
  .mach .glass {
    fill: color-mix(in srgb, var(--af-ink) 8%, transparent);
  }
  .mach .water {
    fill: rgba(90, 160, 216, 0.55);
    animation: slosh 2.6s ease-in-out infinite;
  }
  .mach .drum {
    transform-origin: 50px 72px;
    animation: tumble 6s cubic-bezier(0.45, 0, 0.55, 1) infinite;
  }
  .mach.dryer .drum {
    animation: spin 2.8s linear infinite;
  }
  .mach .cloth {
    fill: var(--af-accent);
    opacity: 0.75;
  }
  .mach .c2 {
    fill: var(--af-ink-2);
  }
  .mach .c3 {
    opacity: 0.5;
  }
  .mach .bubble {
    fill: #fff;
    opacity: 0.6;
  }
  .mach.dryer .bubble {
    display: none;
  }
  .mach .heat {
    fill: none;
    stroke: var(--af-alert, #e07a3c);
    stroke-width: 2.5;
    stroke-linecap: round;
    opacity: 0;
    animation: heat 2.4s ease-in-out infinite;
  }
  .mach .h2 {
    animation-delay: 0.8s;
  }
  .mach .h3 {
    animation-delay: 1.6s;
  }
  @keyframes tumble {
    0% {
      transform: rotate(0);
    }
    42% {
      transform: rotate(540deg);
    }
    50% {
      transform: rotate(540deg);
    }
    92% {
      transform: rotate(0);
    }
  }
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
  @keyframes slosh {
    50% {
      transform: translateX(-18px) translateY(2px);
    }
  }
  @keyframes heat {
    0% {
      opacity: 0;
      transform: translateY(6px);
    }
    40% {
      opacity: 0.8;
    }
    100% {
      opacity: 0;
      transform: translateY(-10px);
    }
  }
  @keyframes led {
    50% {
      opacity: 0.35;
    }
  }
`;
