// Aussehen der Momente: Anlass-Effekt, Erscheinen, Erinnerungen, Klingel, Kamera und Hinweis (die Zeichnungen und die große Bühne stehen in moment-stage.ts)
import { css, unsafeCSS } from "lit";
import { ENSO } from "../styles";

/** Anlass-Effekt über allem */
export const effectStyles = css`
  /* Anlass-Effekt über allem */
  .effect {
    position: absolute;
    inset: 0;
    z-index: 40;
    display: grid;
    place-items: center;
    /* leichter Schleier, damit der Titel über der Seite lesbar bleibt */
    background: var(--af-veil);
    animation: fade-in 1s var(--af-ease-soft) both;
  }
  .effect af-ambient {
    position: absolute;
    inset: 0;
  }
  /* mit Titel tritt die Seite deutlich zurück – sonst konkurriert die Uhr mit dem Glückwunsch */
  .effect.titled {
    background: color-mix(in srgb, var(--af-bg) 55%, transparent);
    -webkit-backdrop-filter: blur(10px);
    backdrop-filter: blur(10px);
  }
  .effect-title {
    position: relative;
    text-align: center;
    font-size: 96px;
    line-height: 1.05;
    color: var(--af-ink);
    text-shadow: 0 4px 30px var(--af-bg);
    animation: title-pop 1s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s both;
  }
  @keyframes title-pop {
    from {
      opacity: 0;
      transform: scale(0.85);
    }
  }
  /* Anlass klingt aus, statt abzubrechen */
  .effect.leaving {
    animation-duration: 1.4s !important;
  }
  .effect-title small {
    display: block;
    margin-top: 16px;
    font-size: 34px;
    color: var(--af-ink-2);
  }
`;

/** Kommen und Gehen der Einblendungen, je Stil eigen */
export const enterStyles = css`
  /* Geschlossene Einblendungen gleiten dorthin zurück, woher sie kamen */
  .leaving {
    pointer-events: none;
    animation: ov-out 0.4s var(--af-ease) forwards !important;
  }
  :is(.pip, .mcard, .mmini).leaving {
    animation-name: pip-out !important;
  }
  :is(.pip, .mcard, .mmini).leaving:is(.pos-bottom-left, .pos-top-left) {
    animation-name: pip-out-left !important;
  }
  :is(.mcard, .mmini).leaving:is(.lay-bar, .lay-pill, .lay-cover) {
    animation-name: ov-out !important;
  }
  @keyframes ov-out {
    to {
      opacity: 0;
    }
  }
  /* Momente mit eigenem Erscheinen (design.moments / Ereignis): sanft statt plötzlich */
  .m-in:is(.m-fade, .m-soft, .m-rise, .m-zoom, .m-t-rise, .m-t-fade, .m-t-ink, .m-t-lens, .m-t-flap, .m-t-glow, .m-t-type, .m-t-pixel, .m-t-pop, .m-t-unfold, .m-t-wipe) {
    animation: var(--m-anim) var(--m-in, var(--m-def, 0.8s)) var(--m-ease, var(--af-ease-soft, ease)) backwards !important;
  }
  /* Erscheinen je Stil (nichts eingestellt): eigene Bewegung, eigene Grunddauer */
  .m-t-rise {
    --m-anim: m-t-rise;
    --m-def: 0.9s;
  }
  .m-t-fade {
    --m-anim: m-fade;
    --m-def: 0.6s;
  }
  .m-t-ink {
    --m-anim: m-t-ink;
    --m-def: 1.4s;
  }
  .m-t-lens {
    --m-anim: m-t-lens;
    --m-def: 1s;
    --m-ease: cubic-bezier(0.2, 0.9, 0.25, 1.05);
  }
  .m-t-flap {
    --m-anim: m-t-flap;
    --m-def: 0.7s;
    --m-ease: cubic-bezier(0.5, 0, 0.2, 1.25);
    transform-origin: 50% 0;
  }
  .m-t-glow {
    --m-anim: m-t-glow;
    --m-def: 1.1s;
    --m-ease: linear;
  }
  .m-t-type {
    --m-anim: m-t-type;
    --m-def: 0.7s;
    --m-ease: steps(14, end);
  }
  .m-t-pixel {
    --m-anim: m-t-pixel;
    --m-def: 0.6s;
    --m-ease: steps(6, end);
  }
  .m-t-pop {
    --m-anim: m-t-pop;
    --m-def: 0.8s;
    --m-ease: cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  .m-t-unfold {
    --m-anim: m-t-unfold;
    --m-def: 1.1s;
    --m-ease: var(--af-ease-io, ease-in-out);
  }
  .m-t-wipe {
    --m-anim: m-t-wipe;
    --m-def: 0.7s;
    --m-ease: cubic-bezier(0.7, 0, 0.2, 1);
  }
  @keyframes m-t-rise {
    from {
      opacity: 0;
      transform: translateY(24px);
    }
  }
  @keyframes m-t-ink {
    from {
      opacity: 0;
      filter: blur(8px);
    }
    40% {
      opacity: 0.5;
    }
  }
  @keyframes m-t-lens {
    from {
      opacity: 0;
      transform: scale(0.92);
      filter: blur(12px) saturate(1.6);
    }
  }
  @keyframes m-t-flap {
    from {
      opacity: 0;
      transform: perspective(900px) rotateX(-88deg);
    }
    30% {
      opacity: 1;
    }
  }
  @keyframes m-t-glow {
    0% {
      opacity: 0;
      filter: brightness(2.2) blur(2px);
    }
    12% {
      opacity: 0.85;
    }
    20% {
      opacity: 0.2;
    }
    34% {
      opacity: 1;
    }
    44% {
      opacity: 0.55;
    }
    60% {
      opacity: 1;
      filter: brightness(1.4) blur(0.5px);
    }
  }
  @keyframes m-t-type {
    from {
      clip-path: inset(0 100% 0 0);
    }
    to {
      clip-path: inset(0 0 0 0);
    }
  }
  @keyframes m-t-pixel {
    from {
      opacity: 0;
      clip-path: inset(46% 46% 46% 46%);
    }
    20% {
      opacity: 1;
    }
    to {
      clip-path: inset(0 0 0 0);
    }
  }
  @keyframes m-t-pop {
    from {
      opacity: 0;
      transform: scale(0.6) rotate(-3deg);
    }
    50% {
      opacity: 1;
    }
  }
  @keyframes m-t-unfold {
    from {
      opacity: 0;
      clip-path: inset(0 50% 0 50%);
    }
    45% {
      opacity: 1;
    }
    to {
      clip-path: inset(0 0 0 0);
    }
  }
  @keyframes m-t-wipe {
    from {
      clip-path: inset(0 100% 0 0);
    }
    to {
      clip-path: inset(0 0 0 0);
    }
  }
  .m-fade {
    --m-anim: m-fade;
  }
  .m-soft {
    --m-anim: m-soft;
  }
  .m-rise {
    --m-anim: m-rise;
  }
  .m-zoom {
    --m-anim: m-zoom;
  }
  .m-in.m-none {
    animation: none !important;
  }
  .m-in.m-in.m-in.leaving {
    animation: ov-out var(--m-out, 0.4s) var(--af-ease-soft, ease) forwards !important;
  }
  @keyframes m-fade {
    from {
      opacity: 0;
    }
  }
  @keyframes m-soft {
    from {
      opacity: 0;
      filter: blur(14px);
      transform: scale(1.02);
    }
  }
  @keyframes m-rise {
    from {
      opacity: 0;
      transform: translateY(48px);
    }
  }
  @keyframes m-zoom {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
  }
  @keyframes pip-out {
    to {
      transform: translateX(calc(100% + 64px));
    }
  }
  @keyframes pip-out-left {
    to {
      transform: translateX(calc(-100% - 64px));
    }
  }
  @keyframes slide-in {
    from {
      opacity: 0;
      transform: translateX(4%);
    }
  }
  @keyframes slide-out {
    to {
      opacity: 0;
      transform: translateX(-4%);
    }
  }
  @keyframes zoom-in {
    from {
      opacity: 0;
      transform: scale(0.97);
    }
  }
  @keyframes zoom-out {
    to {
      opacity: 0;
      transform: scale(1.03);
    }
  }
`;

/** Erinnerungen, Klingel, Kamera im Bild und im Vollbild */
export const momentStyles = css`
  .chips {
    position: absolute;
    top: 30px;
    right: 40px;
    display: flex;
    gap: 10px;
    z-index: 20;
  }
  .chip {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 18px 10px 14px;
    border-radius: 999px;
    background: var(--af-chip);
    border: 1px solid var(--af-line);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    font-size: calc(17px * var(--af-fs, 1));
    animation: chip-in 0.6s var(--af-ease) backwards;
    cursor: pointer;
  }
  .chip .ic {
    font-size: calc(20px * var(--af-fs, 1));
    color: var(--af-accent);
  }
  /* Stapel wie bei iOS: oberste Erinnerung, darunter angedeutete Karten, Zahl in der Ecke */
  .chips.stack {
    position: absolute;
    cursor: pointer;
  }
  .chips.stack .chip {
    position: relative;
    z-index: 2;
  }
  .chips.stack .layer {
    position: absolute;
    left: 10px;
    right: 10px;
    height: 100%;
    border-radius: 999px;
    background: var(--af-chip);
    border: 1px solid var(--af-line);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
  }
  .chips.stack .l1 {
    top: 9px;
    z-index: 1;
    opacity: 0.85;
    transform: scale(0.95);
  }
  .chips.stack .l2 {
    top: 17px;
    z-index: 0;
    opacity: 0.6;
    transform: scale(0.88);
  }
  .chips.stack .count {
    position: absolute;
    top: -9px;
    right: -9px;
    z-index: 3;
    min-width: 26px;
    height: 26px;
    padding: 0 7px;
    box-sizing: border-box;
    border-radius: 999px;
    display: grid;
    place-items: center;
    font-size: 14px;
    font-weight: 600;
    color: var(--af-bg, #000);
    background: var(--af-accent);
  }
  .chips.open {
    flex-direction: column;
    align-items: flex-end;
  }
  .chip.clear {
    opacity: 0.8;
  }
  @keyframes chip-in {
    from {
      opacity: 0;
      transform: translateY(-8px) scale(0.96);
    }
  }

  .ov {
    position: absolute;
    inset: 0;
    animation: ov-in 0.35s var(--af-ease) backwards;
  }
  @keyframes ov-in {
    from {
      opacity: 0;
    }
  }
  .live {
    position: absolute;
    left: 40px;
    top: 36px;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 16px;
    border-radius: 999px;
    background: rgba(0, 0, 0, 0.42);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    /* dunkle Pille über dem Kamerabild: helle Schrift auch im hellen Modus */
    color: #fff;
    font-size: calc(16px * var(--af-fs, 1));
    letter-spacing: var(--af-label-track, 0.14em);
    text-transform: var(--af-label-case, uppercase);
    font-weight: 500;
    z-index: 2;
  }
  .live.small {
    left: 16px;
    top: 16px;
    font-size: calc(14px * var(--af-fs, 1));
    padding: 7px 12px;
  }
  .live i {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--af-alert);
    animation: blink 1.6s ease-in-out infinite;
  }
  @keyframes blink {
    50% {
      opacity: 0.25;
    }
  }
  .timer {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 3px;
    background: rgba(255, 255, 255, 0.08);
    z-index: 2;
  }
  .timer i {
    display: block;
    height: 100%;
    transform-origin: left center;
    animation: shrink linear both;
  }
  @keyframes shrink {
    from {
      transform: scaleX(1);
    }
    to {
      transform: scaleX(0);
    }
  }

  .alarm {
    z-index: 40;
    background: #000;
  }
  .alarm af-camera-view {
    position: absolute;
    inset: 0;
    animation: cam-in 0.6s var(--af-ease) backwards;
  }
  /* Das scharfe Bild erscheint erst, wenn es läuft – bis dahin bleibt das schnelle darunter sichtbar */
  .alarm af-camera-view.hd {
    animation: none;
  }
  .alarm af-camera-view.hd:not([streaming]) {
    opacity: 0;
  }
  @keyframes cam-in {
    from {
      transform: scale(1.05);
    }
  }
  .alarm .plain {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse 70% 60% at 30% 70%, var(--af-accent-soft), transparent 70%), var(--af-bg);
  }
  .alarm .shade {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, color-mix(in srgb, var(--af-bg) 92%, transparent), transparent 52%), linear-gradient(to bottom, color-mix(in srgb, var(--af-bg) 55%, transparent), transparent 22%);
  }
  .msg {
    position: absolute;
    left: 64px;
    right: 64px;
    bottom: 66px;
    display: flex;
    align-items: center;
    gap: 34px;
  }
  .msg > :last-child {
    flex: 1;
    min-width: 0;
  }
  .bell {
    position: relative;
    width: 96px;
    height: 96px;
    border-radius: min(50%, calc(var(--af-card-radius, 30px) * 3));
    background: var(--af-accent);
    color: var(--af-bg);
    display: grid;
    place-items: center;
    font-size: 46px;
    flex: none;
  }
  .bell::before,
  .bell::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    border: 2px solid var(--af-accent);
    animation: ring 2.4s var(--af-ease) infinite;
  }
  .bell::after {
    animation-delay: 1.2s;
  }
  @keyframes ring {
    from {
      transform: scale(1);
      opacity: 0.75;
    }
    to {
      transform: scale(1.9);
      opacity: 0;
    }
  }
  /* über dem Kamerabild: helle Schrift auch im hellen Modus (Farbe sonst von der Bühne geerbt) */
  .alarm.onphoto {
    color: var(--af-ink);
  }
  .alarm h1 {
    margin: 0;
    font-size: 84px;
    line-height: 1;
  }
  .alarm p {
    margin: 12px 0 0;
    font-size: calc(24px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .alarm .answers {
    margin-top: 20px;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }
  .alarm .answers button {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-height: 56px;
    padding: 0 22px;
    border-radius: min(var(--af-btn-radius), 30px);
    border: 1px solid color-mix(in srgb, var(--af-accent) 55%, transparent);
    background: color-mix(in srgb, var(--af-bg) 55%, transparent);
    backdrop-filter: blur(12px);
    color: var(--af-ink);
    font: inherit;
    font-size: calc(19px * var(--af-fs, 1));
    cursor: pointer;
  }
  .alarm .answers ha-icon,
  .alarm .answers svg {
    width: 1.2em;
    height: 1.2em;
  }
  .alarm .ahd {
    right: 48px;
    top: 116px;
    font-weight: 600;
  }
  .alarm .ahd[aria-pressed="true"] {
    color: var(--af-bg);
  }
  .alarm .aclose {
    right: 48px;
    top: 40px;
  }
  .alarm :is(.aclose, .ahd) {
    position: absolute;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-height: 60px;
    padding: 0 26px 0 20px;
    border-radius: min(var(--af-btn-radius), 30px);
    border: 1px solid color-mix(in srgb, var(--af-accent) 55%, transparent);
    background: color-mix(in srgb, var(--af-bg) 60%, transparent);
    backdrop-filter: blur(12px);
    color: var(--af-ink);
    font: inherit;
    font-size: calc(20px * var(--af-fs, 1));
    cursor: pointer;
  }
  .camfull .live,
  .alarm.onphoto :is(.live, .aclose, .ahd, .answers button) {
    background: color-mix(in srgb, var(--af-bg) 72%, transparent);
  }
  .alarm .ahd[aria-pressed="true"],
  .alarm.onphoto .ahd[aria-pressed="true"] {
    background: var(--af-accent);
  }

  /* Waagerechtes Wischen gehört der Einblendung (wegwischen), senkrecht bleibt dem Browser */
  .pip,
  .mcard,
  .chip,
  .ov.notice .box,
  .ov.notice .hl,
  .ov.alarm {
    touch-action: pan-y;
  }
  :is(.pip, .camfull) .snz {
    display: flex;
    gap: 8px;
    margin-top: 8px;
  }
  :is(.pip, .camfull) .snz button {
    font: inherit;
    font-size: calc(17px * var(--af-fs, 1));
    min-height: 48px;
    padding: 0 18px;
    border-radius: min(var(--af-btn-radius), 24px);
    border: 1px solid var(--af-line);
    background: var(--af-chip);
    color: var(--af-ink);
    cursor: pointer;
  }
  .pip {
    position: absolute;
    right: 40px;
    bottom: 40px;
    width: 540px;
    z-index: 27;
    border-radius: var(--af-moment-radius);
    overflow: hidden;
    /* Fläche deckend: sonst scheinen Zahlen der Seite durch den Text */
    background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-bg);
    border: var(--af-panel-border, 1px solid var(--af-line));
    box-shadow: var(--af-moment-shadow);
    animation: pip-in 0.75s var(--af-ease) backwards;
    cursor: pointer;
  }
  @keyframes pip-in {
    from {
      transform: translateX(calc(100% + 64px));
    }
  }
  .pip .v {
    position: relative;
    height: 304px;
  }
  .pip .m {
    padding: 20px var(--af-moment-pad) var(--af-moment-pad);
  }
  .pip .r {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: calc(22px * var(--af-fs, 1));
    font-weight: 500;
  }
  .pip .r .ic {
    color: var(--af-accent);
    font-size: calc(24px * var(--af-fs, 1));
  }
  .pip .tm {
    margin-left: auto;
    font-size: var(--af-moment-label);
    color: var(--af-ink-3);
    font-weight: 400;
  }
  .pip .q {
    font-size: calc(18px * var(--af-fs, 1));
    color: var(--af-ink-2);
    margin-top: 8px;
  }

  /* Bild-im-Bild nur als Bild: Titel liegt unten auf dem Video */
  .pip.lay-video .vt {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 40px 20px 16px;
    background: linear-gradient(transparent, rgba(0, 0, 0, 0.6));
    color: #fff;
    font-size: calc(20px * var(--af-fs, 1));
    font-weight: 500;
  }
  .pip.lay-video .vt .tm {
    margin-left: auto;
    color: rgba(255, 255, 255, 0.75);
    font-weight: 400;
  }
  .pip.lay-video .m {
    padding: 4px 20px 14px;
  }
  /* Kamera im Vollbild: angetippt oder „gleich im Vollbild“ – bis zur eingestellten Zeit oder bis man schließt */
  .camfull {
    position: absolute;
    inset: 0;
    z-index: 26;
    background-color: var(--af-bg);
    background-image: var(--af-bg-art, none);
    background-size: var(--af-bg-size, auto);
    color: #fff;
    cursor: pointer;
    animation: ov-in 0.5s var(--af-ease) backwards;
  }
  .camfull .v,
  .camfull af-camera-view {
    position: absolute;
    inset: 0;
  }
  /* Zwei Kameras gleichzeitig: Streams nebeneinander */
  .v.two {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4px;
  }
  .pip.pip.two {
    width: min(1080px, calc(100% - 80px));
  }
  .v.two af-camera-view {
    position: relative;
    inset: auto;
    min-width: 0;
    height: 100%;
  }
  /* Hülle je Kamera – nur im geteilten Vollbild eine eigene Karte, sonst ohne Einfluss auf die Anordnung */
  .cam {
    display: contents;
  }
  /* Zwei Kameras im Vollbild: gleich große Karten auf dem gemeinsamen Hintergrund des Stils. Bildschirmhälften mit je
     eigenem unscharfem Rand wirkten zerrissen, sobald eine Kamera hell und die andere dunkel war */
  .camfull .v.two {
    align-content: center;
    gap: 28px;
    padding: 0 36px;
  }
  :host([orient="portrait"]) .camfull .v.two {
    grid-template-columns: 1fr;
  }
  .camfull .two .cam {
    display: block;
    min-width: 0;
  }
  .camfull .two af-camera-view {
    height: auto;
    aspect-ratio: 16 / 9;
    border-radius: var(--af-moment-radius);
    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.14);
  }
  .cn {
    margin-top: 16px;
    text-align: center;
    font-size: calc(24px * var(--af-fs, 1));
    font-weight: 500;
  }
  /* Klein in der Ecke: ebenso zwei Karten statt zweier Hälften, die aneinanderstoßen */
  .pip:not(.lay-video) .v.two {
    gap: 16px;
    padding: 16px 16px 0;
    box-sizing: border-box;
  }
  .pip:not(.lay-video) .two .live {
    top: 28px;
    left: 28px;
  }
  .pip:not(.lay-video) .two af-camera-view {
    border-radius: calc(var(--af-moment-radius) * 0.6);
    box-shadow: 0 0 0 1px var(--af-line);
  }
  /* Das Muster heller Stile passt nicht zur dunklen Fassung über Kamerabildern */
  :host([mode="light"]) .camfull.two {
    background-image: none;
  }
  .cf-top,
  .cf-bottom {
    position: absolute;
    left: 0;
    right: 0;
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 28px 36px;
    z-index: 2;
  }
  .cf-top {
    top: 0;
    background: linear-gradient(color-mix(in srgb, var(--af-bg) 70%, transparent), transparent);
  }
  .cf-bottom {
    bottom: 0;
    padding-top: 60px;
    background: linear-gradient(transparent, color-mix(in srgb, var(--af-bg) 85%, transparent));
  }
  .cf-top .live {
    position: static;
  }
  .cf-t {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1;
    min-width: 0;
    font-size: calc(26px * var(--af-fs, 1));
    font-weight: 500;
  }
  .cf-t .tm {
    color: rgba(255, 255, 255, 0.75);
    font-size: calc(18px * var(--af-fs, 1));
    font-weight: 400;
  }
  .cf-x {
    width: 56px;
    height: 56px;
    border-radius: min(var(--af-btn-radius), 50%);
    border: 1px solid color-mix(in srgb, var(--af-accent) 55%, transparent);
    display: grid;
    place-items: center;
    font-size: 24px;
    background: color-mix(in srgb, var(--af-bg) 72%, transparent);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
  }
  .cf-bottom .q {
    flex: 1;
    font-size: calc(20px * var(--af-fs, 1));
  }
  .cf-bottom .hint {
    font-size: calc(16px * var(--af-fs, 1));
    color: rgba(255, 255, 255, 0.7);
  }
  .cf-bottom .snz {
    margin: 0;
  }
  /* Vollbild: Knöpfe als dunkles Glas über dem Kamerabild – helle Schrift auch im hellen Modus */
  .camfull .snz button {
    background: color-mix(in srgb, var(--af-bg) 72%, transparent);
    border-color: color-mix(in srgb, var(--af-accent) 55%, transparent);
    color: #fff;
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
  }
  .camfull .timer {
    z-index: 3;
  }

  .notice {
    z-index: 30;
    display: grid;
    place-items: center;
    background: var(--af-veil);
    backdrop-filter: blur(22px) saturate(1.1);
    -webkit-backdrop-filter: blur(22px) saturate(1.1);
  }
  .popup {
    z-index: 25;
    display: grid;
    place-items: center;
    background: var(--af-veil);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
  }
  .pbox {
    width: min(760px, 86%);
    max-height: 86%;
    overflow: auto;
    padding: 28px;
    border-radius: 36px;
    background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
    border: 1px solid var(--af-line);
    box-shadow: var(--af-shadow);
    animation: box-in 0.5s var(--af-ease) backwards;
  }
`;

/** Hinweis als Karte und als Schlagzeile */
export const hintStyles = css`
  .box {
    width: 620px;
    padding: calc(var(--af-moment-pad) * 2) calc(var(--af-moment-pad) * 2) calc(var(--af-moment-pad) * 1.6);
    border-radius: var(--af-moment-radius);
    background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
    border: var(--af-panel-border, 1px solid var(--af-line));
    box-shadow: var(--af-moment-shadow);
    text-align: center;
    animation: box-in 0.6s var(--af-ease) backwards;
  }
  @keyframes box-in {
    from {
      transform: translateY(18px) scale(0.98);
    }
  }
  /* Gestapelte Hinweise: Kartenkanten darunter, „+N“ am Symbol, die übrigen als ruhige Zeilen */
  .box.stacked {
    box-shadow:
      0 14px 0 -7px color-mix(in srgb, var(--af-panel-base, var(--af-panel)) 82%, transparent),
      var(--af-moment-shadow);
  }
  .box.stacked.s2 {
    box-shadow:
      0 14px 0 -7px color-mix(in srgb, var(--af-panel-base, var(--af-panel)) 82%, transparent),
      0 28px 0 -14px color-mix(in srgb, var(--af-panel-base, var(--af-panel)) 60%, transparent),
      var(--af-moment-shadow);
  }
  .icw .more {
    position: absolute;
    right: -6px;
    top: -4px;
    min-width: 40px;
    height: 40px;
    padding: 0 8px;
    border-radius: 20px;
    display: grid;
    place-items: center;
    font-size: 19px;
    font-weight: 600;
    color: #fff;
    background: var(--af-accent);
    box-shadow: 0 0 0 4px var(--af-panel-base, var(--af-panel));
  }
  .stack {
    list-style: none;
    margin: 22px 0 0;
    padding: 14px 0 0;
    border-top: 1px solid var(--af-line);
    display: grid;
    gap: 10px;
    text-align: left;
  }
  .stack li {
    display: grid;
    grid-template-columns: 28px 1fr auto;
    align-items: center;
    gap: 12px;
    font-size: 21px;
    color: var(--af-ink-2);
    animation: box-in 0.5s var(--af-ease) backwards;
  }
  .stack li svg {
    width: 26px;
    height: 26px;
    color: var(--af-accent);
  }
  .stack li span {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    color: var(--af-ink);
  }
  .stack time {
    color: var(--af-ink-3, var(--af-ink-2));
  }
  .icw {
    position: relative;
    width: 112px;
    height: 112px;
    margin: 0 auto;
    border-radius: min(50%, calc(var(--af-card-radius, 30px) * 3));
    display: grid;
    place-items: center;
    background: var(--af-accent-soft);
    color: var(--af-accent);
    font-size: 56px;
  }
  /* Das Zeichen trägt das Motiv der Fernansicht (COMPOSITION), damit auch der Hinweis nach dem Stil aussieht */
  :host(:is([theme="bauhaus"], [theme="wohnapp"], [theme="swiss"], [theme="analog"], [theme="verspielt"], [theme="boho"], [theme="bilderbuch"])) .icw {
    background: var(--af-accent);
    color: var(--af-on-accent, #fff);
  }
  :host([theme="bauhaus"]) .icw {
    border-radius: 50%;
  }
  :host([theme="verspielt"]) .icw {
    width: 150px;
    border-radius: 999px;
    color: var(--af-pill-ink, #2a1b3d);
  }
  :host([theme="boho"]) .icw {
    height: 130px;
    border-radius: 999px 999px 10px 10px;
    color: var(--af-bg);
    box-shadow: inset 0 0 0 6px var(--af-accent), inset 0 0 0 7px color-mix(in srgb, var(--af-bg) 55%, transparent);
  }
  :host([theme="bilderbuch"]) .icw {
    border-radius: 56% 44% 48% 52% / 50% 56% 44% 50%;
    border: var(--af-card-border, 0);
    color: var(--af-card);
  }
  :host([theme="leitsystem"]) .icw {
    background: var(--af-f-sign, #ffc400);
    color: #141414;
  }
  :host(:is([theme="klartext"], [theme="eink"])) .icw {
    background: var(--af-ink);
    color: var(--af-bg);
  }
  :host([theme="softui"]) .icw {
    border-radius: 28%;
    background: var(--af-bg);
    box-shadow: inset 6px 6px 14px var(--af-well-dark, rgba(0, 0, 0, 0.4)), inset -6px -6px 14px var(--af-well-light, rgba(255, 255, 255, 0.07));
  }
  :host([theme="galerie"]) .icw {
    border-radius: 0;
    border: 6px solid color-mix(in srgb, var(--af-ink) 82%, var(--af-bg));
    background: var(--af-bg);
    font-size: 48px;
  }
  :host(:is([theme="artdeco"], [theme="lobby"], [theme="landhaus"], [theme="aurora"], [theme="papier"])) .icw {
    border-radius: 50%;
    background: none;
    border: 1px solid var(--af-accent);
  }
  :host([theme="fallblatt"]) .icw {
    border-radius: 10px;
    color: var(--af-flap-ink);
    background: linear-gradient(transparent calc(50% - 1px), rgba(0, 0, 0, 0.72) 0 calc(50% + 2px), transparent 0), var(--af-flap-bg);
  }
  :host([theme="roehre"]) .icw {
    width: 96px;
    height: 130px;
    border-radius: 34px 34px 8px 8px;
    border: 1px solid color-mix(in srgb, var(--af-accent) 34%, transparent);
    background: radial-gradient(75% 55% at 50% 52%, color-mix(in srgb, var(--af-accent) 26%, transparent), transparent);
  }
  :host(:is([theme="terminal"], [theme="arcade"])) .icw {
    background: none;
    border: 3px solid var(--af-accent);
  }
  :host([theme="japandi"]) .icw {
    width: 132px;
    height: 132px;
    background: none;
    color: var(--af-ink);
  }
  :host([theme="japandi"]) .icw::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--af-ink);
    opacity: 0.82;
    -webkit-mask: ${unsafeCSS(ENSO)} center / contain no-repeat;
    mask: ${unsafeCSS(ENSO)} center / contain no-repeat;
  }
  :host([theme="cockpit"]) .icw {
    width: 132px;
    height: 132px;
    border-radius: 50%;
    background: none;
  }
  :host([theme="cockpit"]) .icw::before {
    content: "";
    position: absolute;
    inset: 0;
    background: repeating-conic-gradient(from 239deg, var(--af-ink) 0 2deg, transparent 2deg 24deg);
    -webkit-mask: radial-gradient(closest-side, transparent 88%, #000 89%);
    mask: radial-gradient(closest-side, transparent 88%, #000 89%);
    clip-path: inset(0 0 24% 0);
  }
  :host([theme="farbfeld"]) .icw {
    border-radius: 0;
    background: var(--af-field-2);
    color: var(--af-heat-ink);
  }
  :host([theme="papierschnitt"]) .icw {
    width: 132px;
    height: 132px;
    border-radius: 50%;
    color: var(--af-ink);
    background: var(--af-paper-3);
    box-shadow: inset 0 9px 14px rgba(0, 0, 0, calc(var(--af-paper-depth, 0.3) * 1.3)), inset 0 0 0 9px var(--af-paper-2), inset 0 10px 16px 8px rgba(0, 0, 0, var(--af-paper-depth, 0.3));
  }
  :host([theme="sternkarte"]) .icw {
    width: 140px;
    height: 140px;
    border-radius: 50%;
    background: none;
  }
  :host([theme="sternkarte"]) .icw::before {
    content: "";
    position: absolute;
    inset: 0;
    background: repeating-conic-gradient(from -0.5deg, var(--af-accent) 0 1.4deg, transparent 1.4deg 45deg), repeating-conic-gradient(from -0.4deg, var(--af-ink-3) 0 1deg, transparent 1deg 5deg);
    -webkit-mask: radial-gradient(closest-side, transparent 89%, #000 90% 99%, transparent);
    mask: radial-gradient(closest-side, transparent 89%, #000 90% 99%, transparent);
  }
  .box h2 {
    margin: 28px 0 0;
    font-size: 56px;
    line-height: 1.05;
  }
  .box .sub {
    font-size: calc(21px * var(--af-fs, 1));
    color: var(--af-ink-2);
    margin-top: 12px;
  }
  .stats {
    display: flex;
    justify-content: center;
    gap: 64px;
    margin-top: 34px;
  }
  .stats .k {
    font-size: var(--af-moment-label);
    letter-spacing: var(--af-label-track, 0.14em);
    text-transform: var(--af-label-case, uppercase);
    color: var(--af-ink-3);
  }
  .stats .val {
    font-size: 34px;
    margin-top: 6px;
  }
  .pill {
    display: inline-block;
    margin-top: 38px;
    padding: 17px 44px;
    border: 0;
    border-radius: var(--af-btn-radius);
    font-family: inherit;
    background: var(--af-ink);
    color: var(--af-bg);
    font-size: calc(19px * var(--af-fs, 1));
    font-weight: 500;
    cursor: pointer;
  }
  /* Knöpfe am Hinweis: die Aktion voll, „Erledigt“ daneben zurückhaltend */
  .do {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 14px;
    margin-top: 38px;
  }
  .headline .do {
    justify-content: flex-start;
  }
  .do .pill {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    min-height: 60px;
    margin: 0;
    padding: 0 34px;
  }
  .do .pill.plain {
    border: 1px solid var(--af-line);
    background: none;
    color: var(--af-ink);
  }
  .do :is(ha-icon, svg) {
    width: 1.3em;
    height: 1.3em;
    --mdc-icon-size: 1.3em;
  }
  .fine {
    font-size: calc(16px * var(--af-fs, 1));
    color: var(--af-ink-3);
    margin-top: 18px;
  }
  /* „Später erinnern“: leiser als „Erledigt“ – Umriss statt Fläche */
  .later {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    margin-top: 16px;
  }
  .notice.headline .later {
    justify-content: flex-start;
  }
  .lbtn {
    padding: 12px 22px;
    border-radius: var(--af-btn-radius);
    border: 1px solid var(--af-line);
    background: none;
    color: var(--af-ink-2);
    font: inherit;
    font-size: calc(16px * var(--af-fs, 1));
    cursor: pointer;
  }
  /* Hinweis als Schlagzeile: keine Karte, Titel riesig über die Seite, Seite dahinter dunkel und unscharf */
  .notice.headline {
    container-type: size;
    place-items: center start;
    background: color-mix(in srgb, var(--af-bg) 82%, transparent);
    backdrop-filter: blur(44px) saturate(0.9);
    -webkit-backdrop-filter: blur(44px) saturate(0.9);
  }
  .notice.headline .hl {
    box-sizing: border-box;
    width: 100%;
    padding: 0 7cqw;
    animation: box-in 0.8s var(--af-ease) backwards;
  }
  .notice.headline h2 {
    /* Unterlängen („g“) ragen aus der engen Zeile – ohne Polster schneidet die Begrenzung sie ab */
    margin: 0 0 -0.2em;
    padding-bottom: 0.2em;
    font-size: min(24cqh, var(--hl-fs, 10cqw));
    line-height: 0.98;
    hyphens: auto;
    -webkit-hyphens: auto;
    overflow-wrap: break-word;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  /* Mit Zeichnung: Titel etwas kleiner, das längste Wort passt in die Zeile; das Bild steht rechts, hochkant darüber */
  .hart {
    position: absolute;
    right: 7cqw;
    top: 50%;
    width: min(30cqw, 66cqh);
    transform: translateY(-50%);
  }
  .hart .dpic {
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: var(--af-moment-radius);
  }
  .notice.headline.pic .hl {
    padding-right: 40cqw;
  }
  .notice.headline.pic h2 {
    font-size: min(22cqh, var(--hl-fs, 10cqw) * 0.7, max(6cqw, 82cqw / var(--hl-word, 10)));
  }
  @container (aspect-ratio < 1) {
    .hart {
      left: 7cqw;
      right: auto;
      top: 7cqh;
      width: min(56cqw, 32cqh);
      transform: none;
    }
    .notice.headline.pic .hl {
      padding: 34cqh 7cqw 0;
    }
    .notice.headline.pic h2 {
      font-size: min(14cqh, var(--hl-fs, 10cqw), max(8cqw, 138cqw / var(--hl-word, 10)));
    }
  }
  .notice.headline .sub {
    font-size: calc(26px * var(--af-fs, 1));
    color: var(--af-ink-2);
    margin-top: 0.9em;
  }
  .notice.headline .stats {
    justify-content: flex-start;
  }
`;
