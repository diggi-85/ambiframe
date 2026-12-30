// Aussehen des Displays selbst: Bühne, kleine Karten zum Antippen, Dashboard – Momente, Musik, Menü und Seitenwechsel haben eigene Dateien
import { css } from "lit";

/** Bühne, Abendschleier, Raumlicht, Zustand ohne Verbindung */
export const baseStyles = css`
  /* E-Ink: die alte Seite sofort weg – sonst stünden kurz zwei Seiten übereinander */
  :host([asleep])::after {
    content: "";
    position: fixed;
    inset: 0;
    z-index: 2147483647;
    background: #000;
  }
  :host([eink]) .layer.out {
    display: none;
  }
  /* E-Ink: Farben wechseln hart (hell/dunkel), nicht in zwei Sekunden Überblendung */
  :host([eink]) {
    transition: none !important;
  }
  :host {
    position: relative;
    display: block;
    width: 100%;
    height: 100%;
    overflow: hidden;
    /* Momente (Kamera-Bild-im-Bild, Musik-Karte, Hinweis) als eine Familie: Ecken folgen dem Stil */
    --af-moment-radius: min(var(--af-card-radius, 30px), 32px);
    --af-moment-shadow: var(--af-panel-shadow, var(--af-shadow));
    /* Knöpfe eckig wie die Karten: ab etwa 20 px Eckenradius werden sie zur Pille */
    --af-btn-radius: calc(var(--af-card-radius, 30px) * 1.3);
    --af-moment-pad: 26px;
    --af-moment-label: calc(15px * var(--af-fs, 1));
    /* Falls doch Ränder bleiben (extreme Seitenverhältnisse): in der Farbe des Stils statt schwarz */
    background: var(--af-bg);
    /* Cover-Farben und Stilwechsel weich überblenden (die Werte sind als <color> angemeldet) */
    transition:
      --af-accent 2s ease,
      --af-bg 2s ease,
      --af-cover-tint 2s ease,
      --af-cover-1 2s ease,
      --af-cover-2 2s ease,
      --af-cover-3 2s ease;
    -webkit-tap-highlight-color: transparent;
    user-select: none;
    /* Android/Fully: kein automatisches Vergrößern einzelner Textblöcke („Text-Autosizing“) */
    -webkit-text-size-adjust: none;
    text-size-adjust: none;
  }
  .empty {
    color: #888;
    font: 16px system-ui;
    padding: 24px;
  }
  /* Abend fließend: warmer Schleier, der dem Sonnenstand folgt (über den Seiten, unter allen Einblendungen) */
  .dusk {
    position: absolute;
    inset: 0;
    z-index: 2; /* auch über den festen Kacheln */
    pointer-events: none;
    background: #ff8a2a;
    mix-blend-mode: multiply;
    transition: opacity 120s linear;
  }
  .stage {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 1280px;
    height: 800px;
    background-color: var(--af-bg);
    color: var(--af-ink);
    font-family: var(--af-sans);
    font-variant-numeric: lining-nums;
    font-size-adjust: var(--af-text-adjust, none);
    overflow: hidden;
    -webkit-font-smoothing: antialiased;
  }
  .display {
    font-family: var(--af-display);
    font-size-adjust: none;
    font-variation-settings: var(--af-display-axes, normal);
    font-weight: calc(var(--af-clock-weight) + var(--af-clock-weight-shift, 0));
    letter-spacing: var(--af-clock-track);
  }
  .tick {
    font-variant-numeric: tabular-nums lining-nums;
  }
  .faint {
    color: var(--af-ink-3);
  }
  .ic {
    width: 1em;
    height: 1em;
    flex: none;
  }
  /* Hell/Dunkel-Wechsel: kurz ausblenden statt hart umschalten */
  .stage {
    transition: opacity 1.5s var(--af-ease-soft);
    perspective: 2400px;
  }
  /* Raumlicht und Ruhen: Schwarz über allem, weich – Tippen geht hindurch */
  .dimmer {
    position: absolute;
    inset: 0;
    background: #000;
    pointer-events: none;
    z-index: 9000;
    transition: opacity 6s ease;
  }
  /* Angetippt: sofort hell, nicht erst nach Sekunden */
  .stage.touched .dimmer {
    transition-duration: 0.4s;
  }
  /* Ohne Verbindung zu HA: Kacheln gedämpft, ein ruhiger Hinweis unten */
  .stage.offline :is(af-page, af-ground, af-fixed) {
    filter: saturate(0.3) brightness(0.86);
    transition: filter 2s ease;
  }
  .offline-note {
    position: absolute;
    left: 50%;
    bottom: 34px;
    translate: -50% 0;
    z-index: 8000;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 18px;
    border-radius: 999px;
    font-size: calc(15px * var(--af-fs, 1));
    color: var(--af-ink-2);
    background: color-mix(in srgb, var(--af-bg, #000) 82%, transparent);
    border: 1px solid var(--af-line);
    animation: m-fade 1.2s ease both;
  }
  .offline-note .ic {
    width: 18px;
    height: 18px;
    opacity: 0.8;
  }
  .ov.notice .box .pic {
    width: min(100%, 440px);
    max-height: 46cqh;
    object-fit: cover;
    border-radius: calc(var(--af-radius, 18px) * 0.7);
    margin: 0 auto 14px;
    display: block;
  }
  .stage.dim {
    opacity: 0;
  }
`;

/** Einzelheiten, Rückfragen und kurze Meldungen */
export const popupStyles = css`
  .ptitle {
    font-size: 34px;
    margin: 4px 4px 18px;
  }
  /* Einzelheiten einer Laufband-Zeile */
  .tdetail .tbody {
    margin: 0 4px 18px;
    font-size: 21px;
    line-height: 1.45;
    color: var(--af-ink-2);
    white-space: pre-line;
  }
  .tdetail .trows {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 10px 28px;
    margin: 0 4px;
    font-size: 22px;
    color: var(--af-ink-2);
  }
  .tdetail .trows b {
    font-weight: 500;
    color: var(--af-ink);
    text-align: right;
  }
  .ask {
    z-index: 45;
  }
  .ask h2 {
    font-size: 40px;
    overflow-wrap: anywhere;
  }
  .choices {
    display: flex;
    justify-content: center;
    gap: 16px;
    margin-top: 34px;
  }
  .choices button {
    font: 500 22px/1 var(--af-sans);
    padding: 18px 40px;
    border-radius: var(--af-btn-radius);
    border: 1px solid var(--af-line);
    background: transparent;
    color: var(--af-ink);
    cursor: pointer;
  }
  .choices .yes {
    background: var(--af-accent);
    border-color: transparent;
    color: var(--af-bg);
  }
  .toast {
    position: absolute;
    z-index: 60;
    left: 50%;
    bottom: max(34px, calc(var(--af-dock, 0px) + 14px));
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 13px 22px;
    border-radius: 999px;
    background: var(--af-chip);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid var(--af-line);
    color: var(--af-ink);
    font-size: calc(18px * var(--af-fs, 1));
    white-space: nowrap;
    animation: toast 2.6s var(--af-ease) both;
    pointer-events: none;
  }
  /* über einem Raum und der Klingel oben – unten stünde er auf den Szenen oder den Antworten */
  .toast.head {
    top: 26px;
    bottom: auto;
  }
  .toast.night {
    background: var(--af-bg);
  }
  .toast.undo {
    padding: 8px 8px 8px 22px;
    animation-duration: 8s;
    pointer-events: auto;
  }
  .toast button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 52px;
    margin-left: 10px;
    padding: 0 22px;
    border: 0;
    border-radius: 999px;
    background: color-mix(in srgb, var(--af-accent) 24%, var(--af-bg));
    color: var(--af-ink);
    font: inherit;
    font-weight: 600;
    cursor: pointer;
  }
  .toast button:focus-visible {
    outline: 3px solid var(--af-accent);
    outline-offset: 2px;
  }
  .toast.hint {
    animation: toast-in 0.6s 3s var(--af-ease) both;
  }
  @keyframes toast-in {
    from {
      opacity: 0;
      transform: translate(-50%, 10px);
    }
  }
  .toast .ic {
    color: var(--af-good);
    font-size: calc(20px * var(--af-fs, 1));
  }
  .toast.bad .ic {
    color: var(--af-alert);
  }
  @keyframes toast {
    0% {
      opacity: 0;
      transform: translate(-50%, 10px);
    }
    12%,
    82% {
      opacity: 1;
      transform: translate(-50%, 0);
    }
    100% {
      opacity: 0;
      transform: translate(-50%, 0);
    }
  }
`;

/** Dashboard, Hochformat und „weniger Bewegung“ – steht zuletzt, damit es die übrigen Regeln überstimmt */
export const lastStyles = css`
  .control {
    z-index: 26;
    background: var(--af-bg);
    color: var(--af-ink);
    font-family: var(--af-sans);
  }
  .control.covered {
    visibility: hidden;
  }
  .control iframe {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
    /* Stilfarbe statt Grau, solange das Dashboard lädt – der Wechsel bleibt ruhig */
    background: var(--af-bg);
  }
  /* nur der Knopf: „back“ tragen auch zurückgeblätterte Seiten (.layer.back) */
  .control .back {
    position: absolute;
    left: 50%;
    bottom: 22px;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 13px 22px;
    border-radius: 999px;
    background: var(--af-chip);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid var(--af-line);
    font-size: calc(17px * var(--af-fs, 1));
    font-weight: 500;
    cursor: pointer;
  }
  .control .back span {
    color: var(--af-ink-3);
    font-weight: 400;
  }

  /* Hochformat: Overlays auf die schmale Bühne anpassen */
  :host([orient="portrait"]) .msg {
    left: 48px;
    right: 48px;
    bottom: 120px;
    flex-direction: column;
    align-items: flex-start;
    gap: 26px;
  }
  :host([orient="portrait"]) .alarm h1 {
    font-size: 68px;
  }
  :host([orient="portrait"]) .pip,
  :host([orient="portrait"]) .mmini {
    left: 32px;
    right: 32px;
    width: auto;
  }
  :host([orient="portrait"]) .mcard {
    right: 32px;
    left: 32px;
    width: auto;
    bottom: 40px;
  }
  :host([orient="portrait"]) :is(.mmini, .mcard).lay-cover {
    width: 340px;
  }
  :host([orient="portrait"]) :is(.mmini, .mcard).lay-cover:is(.pos-bottom-right, .pos-top-right) {
    left: auto;
  }
  :host([orient="portrait"]) .pip .v {
    height: 420px;
  }
  :host([orient="portrait"]) .box {
    width: auto;
    margin: 0 40px;
  }

  @media (prefers-reduced-motion: reduce) {
    /* Seitenwechsel: kurz überblenden statt hart umschalten */
    .layer {
      animation: fade-in 0.3s ease backwards;
    }
    .layer.out {
      animation: fade-out 0.3s ease both;
    }
    .leaving.leaving.leaving.leaving {
      animation: ov-out 0.2s linear forwards !important;
    }
    /* Momente: nur überblenden, ohne Bewegung und Unschärfe */
    .m-in:is(.m-soft, .m-rise, .m-zoom, .m-t-rise, .m-t-ink, .m-t-lens, .m-t-flap, .m-t-glow, .m-t-type, .m-t-pixel, .m-t-pop, .m-t-unfold, .m-t-wipe) {
      --m-anim: m-fade;
      --m-ease: ease;
    }
    .pip,
    .mcard,
    .mbg,
    .art,
    .box,
    .notice.headline .hl,
    .hart *,
    .alarm af-camera-view,
    .bell::before,
    .bell::after,
    .live i {
      animation-duration: 0.01s;
    }
  }
`;
