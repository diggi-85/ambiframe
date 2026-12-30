// Seitenwechsel: welche es gibt, welche Kacheln dabei stehen bleiben und wie sie aussehen
import { css } from "lit";
import type { PageConfig, TransitionConfig, WidgetConfig } from "../types";
import { layoutOf, type Orientation, type Pos } from "./grid";

/** Sanfter Standard: erst ausblenden, dann einblenden, zusammen 2,4 s */
export const DEFAULT_TRANSITION: TransitionConfig = { type: "fade", duration: 2.4 };

/** „Zufällig“: jedes Mal ein anderer ruhiger Wechsel (ohne Würfel/Blättern – die wirken in Folge unruhig) */
export const RANDOM_TRANSITIONS: TransitionConfig["type"][] = ["fade", "blur", "slide", "zoom", "depth", "light", "cascade", "morph", "curtain", "circle", "rise"];

/**
 * Bleibende Widgets: gleiches Widget (Art, Optionen, Darstellung) an gleicher Stelle – mit moved auch an anderer („Verwandeln“) – auf alter und neuer Seite.
 * Nur bei gleichem Hintergrund – sonst wechselt er ohnehin sichtbar. Dieselbe Seite noch einmal: alles neu (Bewegung abspielen).
 */
export const staying = (a: PageConfig, b: PageConfig, o: Orientation, moved = false): { prev: Set<string>; next: Set<string>; pairs: Map<string, string> } | undefined => {
  const ba = a.background ?? { type: "none" };
  const bb = b.background ?? { type: "none" };
  if (a.id === b.id || ba.type !== bb.type || ba.color !== bb.color || ba.type === "camera" || a.palette !== b.palette || a.theme !== b.theme) return undefined;
  const la = layoutOf(a.widgets ?? [], o);
  const lb = layoutOf(b.widgets ?? [], o);
  const sig = (w: WidgetConfig, l: Record<string, Pos>) => (l[w.id] ? JSON.stringify([w.type, w.options ?? {}, w.look ?? {}, moved || l[w.id]]) : "");
  const old = new Map((a.widgets ?? []).map((w) => [sig(w, la), w.id] as const).filter(([k]) => k));
  const prev = new Set<string>();
  const next = new Set<string>();
  const pairs = new Map<string, string>();
  for (const w of b.widgets ?? []) {
    const id = old.get(sig(w, lb));
    if (!id) continue;
    prev.add(id);
    next.add(w.id);
    pairs.set(w.id, id);
    old.delete(sig(w, lb));
  }
  return next.size ? { prev, next, pairs } : undefined;
};

/** Seitenwechsel: Überblendungen, bleibende Kacheln, Würfel, Blättern … */
export const transitionStyles = css`
  /*
   * Seitenwechsel (Dauer --t für den ganzen Wechsel). Die alte Seite geht zuerst, die neue kommt
   * überlappend nach – Texte stehen nie gleichzeitig deutlich übereinander.
   */
  .layer {
    /* backwards: nach dem Einblenden keine eigene GPU-Ebene mehr (Android rastert sie sonst teils falsch skaliert) */
    animation: var(--in) calc(var(--t) * 0.62) var(--af-ease-soft) calc(var(--t) * 0.38) backwards;
  }
  .layer.out {
    animation: var(--out) calc(var(--t) * 0.48) var(--af-ease-soft) both;
  }
  .t-fade {
    --in: fade-in;
    --out: fade-out;
  }
  .t-blur {
    --in: blur-in;
    --out: blur-out;
  }
  .t-slide {
    --in: slide-in;
    --out: slide-out;
  }
  .t-zoom {
    --in: zoom-in;
    --out: zoom-out;
  }
  /* Würfel, Karte umdrehen, Blättern: in 3D, die Bühne hat Perspektive */
  .t-cube,
  .t-flip,
  .t-page {
    backface-visibility: hidden;
  }
  .t-cube {
    --in: cube-in;
    --out: cube-out;
    transform-origin: 50% 50% -640px;
  }
  .t-flip {
    --in: flip-in;
    --out: flip-out;
  }
  .t-page {
    --in: fade-in;
    --out: page-out;
    transform-origin: 0 50%;
  }
  /* ohne eigene Fläche kein Blatt, das einen Schatten wirft */
  .t-page.bare {
    --sheet: none;
  }
  /* Vorhang: die neue Seite wird von links aufgedeckt · Lichtkante: schräg, mit sehr breitem weichem Rand · Kreis: öffnet sich
     aus der Mitte. Alle über eine weiche Maske, nie mit harter Kante */
  .t-curtain,
  .t-light {
    --in: mask-in;
    --out: hold;
    --m: linear-gradient(90deg, #000 0 46%, transparent 54%) 0 0 / 250% 100% no-repeat;
  }
  .t-light {
    --m: linear-gradient(105deg, #000 0 34%, transparent 62%) 0 0 / 300% 100% no-repeat;
  }
  :is(.t-curtain, .t-light).back {
    --in: mask-in-back;
    --m: linear-gradient(270deg, #000 0 46%, transparent 54%) 100% 0 / 250% 100% no-repeat;
  }
  .t-light.back {
    --m: linear-gradient(255deg, #000 0 34%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  }
  .t-circle {
    --in: circle-in;
    --out: hold;
  }
  .t-rise {
    --in: fade-in;
    --out: rise-out;
  }
  @media (prefers-reduced-motion: no-preference) {
    /* Tiefe, Verwandeln, Kaskade und bei stehendem Hintergrund: die neue Seite kommt früher, sonst bliebe die Mitte leer */
    .layer:is(.t-depth, .t-morph, .t-cascade, .bare):not(.out, .keep) {
      animation-duration: calc(var(--t) * 0.8);
      animation-delay: calc(var(--t) * 0.12);
      animation-timing-function: cubic-bezier(0.3, 0.5, 0.25, 1);
    }
    .layer.t-cascade:not(.out, .keep) {
      animation-duration: calc(var(--t) * 0.4);
    }
    /* Aufdecken: die alte Seite bleibt darunter stehen, also gleich beginnen und die ganze Zeit nutzen */
    .layer:is(.t-curtain, .t-light, .t-circle):not(.out) {
      animation-duration: var(--t);
      animation-delay: 0s;
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    /* Steht der Hintergrund, ist die neue Seite durchsichtig: Die alte verschwindet genau dort, wo die neue erscheint */
    .layer.out.reveal:is(.t-curtain, .t-light, .t-circle) {
      --out: mask-in;
      animation-duration: var(--t);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    .layer.out.reveal:is(.t-curtain, .t-light).back {
      --out: mask-in-back;
    }
    .layer.out.reveal.t-circle {
      --out: circle-out;
    }
  }
  .layer.out.reveal.t-curtain {
    --m: linear-gradient(90deg, transparent 0 46%, #000 54%) 0 0 / 250% 100% no-repeat;
  }
  .layer.out.reveal.t-light {
    --m: linear-gradient(105deg, transparent 0 34%, #000 62%) 0 0 / 300% 100% no-repeat;
  }
  .layer.out.reveal.t-curtain.back {
    --m: linear-gradient(270deg, transparent 0 46%, #000 54%) 100% 0 / 250% 100% no-repeat;
  }
  .layer.out.reveal.t-light.back {
    --m: linear-gradient(255deg, transparent 0 34%, #000 62%) 100% 0 / 300% 100% no-repeat;
  }
  /* Kaskade: die Karten bewegen sich einzeln (page.ts), die Seite blendet nur über · Verwandeln ohne gemeinsame Kachel ebenso */
  .t-cascade {
    --in: fade-in;
    --out: rise-out;
  }
  .t-morph {
    --in: morph-in;
    --out: fade-out;
  }
  /* Tiefe: die alte Seite tritt zurück, die neue kommt von vorn an ihren Platz */
  .t-depth {
    --in: depth-in;
    --out: depth-out;
  }
  .t-depth.back {
    --in: depth-in-back;
    --out: depth-out-back;
  }
  /* Bleibende Widgets: die Seite selbst bewegt sich nicht – af-page blendet alles außer ihnen über */
  .layer.keep,
  .layer.keep.out {
    animation: none;
  }
  .layer.keep.out {
    z-index: 1;
    pointer-events: none;
  }
  @keyframes mask-in {
    from {
      -webkit-mask: var(--m);
      mask: var(--m);
      -webkit-mask-position: 100% 0;
      mask-position: 100% 0;
    }
    to {
      -webkit-mask: var(--m);
      mask: var(--m);
    }
  }
  @keyframes mask-in-back {
    from {
      -webkit-mask: var(--m);
      mask: var(--m);
      -webkit-mask-position: 0 0;
      mask-position: 0 0;
    }
    to {
      -webkit-mask: var(--m);
      mask: var(--m);
    }
  }
  @keyframes circle-in {
    from {
      -webkit-mask: radial-gradient(circle closest-side, #000 78%, transparent) 50% 50% / 0% 0% no-repeat;
      mask: radial-gradient(circle closest-side, #000 78%, transparent) 50% 50% / 0% 0% no-repeat;
    }
    to {
      -webkit-mask: radial-gradient(circle closest-side, #000 78%, transparent) 50% 50% / 340% 340% no-repeat;
      mask: radial-gradient(circle closest-side, #000 78%, transparent) 50% 50% / 340% 340% no-repeat;
    }
  }
  @keyframes circle-out {
    from {
      -webkit-mask: radial-gradient(circle closest-side, #000 78%, transparent) 50% 50% / 0% 0% no-repeat, linear-gradient(#000 0 0);
      mask: radial-gradient(circle closest-side, #000 78%, transparent) 50% 50% / 0% 0% no-repeat, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
    }
    to {
      -webkit-mask: radial-gradient(circle closest-side, #000 78%, transparent) 50% 50% / 340% 340% no-repeat, linear-gradient(#000 0 0);
      mask: radial-gradient(circle closest-side, #000 78%, transparent) 50% 50% / 340% 340% no-repeat, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
    }
  }
  @keyframes morph-in {
    from {
      opacity: 0;
      transform: scale(0.985);
    }
  }
  @keyframes depth-in {
    from {
      opacity: 0;
      transform: translateY(5%) scale(1.09);
    }
  }
  @keyframes depth-out {
    to {
      opacity: 0;
      transform: translateY(-1.5%) scale(0.88);
    }
  }
  @keyframes depth-in-back {
    from {
      opacity: 0;
      transform: translateY(-1.5%) scale(0.88);
    }
  }
  @keyframes depth-out-back {
    to {
      opacity: 0;
      transform: translateY(5%) scale(1.09);
    }
  }
  @keyframes hold {
    to {
      opacity: 1;
    }
  }
  @keyframes rise-out {
    70% {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }
  @keyframes cube-in {
    from {
      transform: rotateY(-90deg);
    }
  }
  @keyframes cube-out {
    to {
      transform: rotateY(90deg);
      opacity: 0.4;
    }
  }
  @keyframes flip-in {
    from {
      opacity: 0;
      transform: rotateY(-90deg) scale(0.92);
    }
  }
  @keyframes flip-out {
    to {
      opacity: 0;
      transform: rotateY(90deg) scale(0.92);
    }
  }
  @keyframes page-out {
    to {
      transform: rotateY(-115deg);
      opacity: 0.2;
      box-shadow: var(--sheet, 40px 0 60px rgba(0, 0, 0, 0.5));
    }
  }
`;

/** Gemeinsame Überblendungen und zurückgeblättert: gespiegelt */
export const transitionBackStyles = css`
  @keyframes fade-in {
    from {
      opacity: 0;
    }
  }
  @keyframes fade-out {
    to {
      opacity: 0;
    }
  }
  @keyframes blur-in {
    from {
      opacity: 0;
      filter: blur(16px);
      transform: scale(1.012);
    }
  }
  @keyframes blur-out {
    to {
      opacity: 0;
      filter: blur(16px);
    }
  }
  /* Zurückgeblättert: gespiegelt */
  .t-slide.back {
    --in: slide-in-back;
    --out: slide-out-back;
  }
  .t-cube.back {
    --in: cube-in-back;
    --out: cube-out-back;
  }
  .t-flip.back {
    --in: flip-in-back;
    --out: flip-out-back;
  }
  .t-page.back {
    --in: page-in-back;
    --out: fade-out;
  }
  @keyframes slide-in-back {
    from {
      opacity: 0;
      transform: translateX(-4%);
    }
  }
  @keyframes slide-out-back {
    to {
      opacity: 0;
      transform: translateX(4%);
    }
  }
  @keyframes cube-in-back {
    from {
      transform: rotateY(90deg);
    }
  }
  @keyframes cube-out-back {
    to {
      transform: rotateY(-90deg);
      opacity: 0.4;
    }
  }
  @keyframes flip-in-back {
    from {
      opacity: 0;
      transform: rotateY(90deg) scale(0.92);
    }
  }
  @keyframes flip-out-back {
    to {
      opacity: 0;
      transform: rotateY(-90deg) scale(0.92);
    }
  }
  @keyframes page-in-back {
    from {
      transform: rotateY(-115deg);
      opacity: 0.2;
    }
  }
`;
