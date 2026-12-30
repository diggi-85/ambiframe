// Bewegung der gezeichneten Szenen (scenes.ts). Steckt in widgetStyles, damit jede Kachel sie nutzen kann. Ohne das Attribut
// „lively“ an der Kachel (siehe AfWidget.lively) steht alles – die Ruhelage ist deshalb immer ein fertiges Bild.
import { css } from "lit";

export const sceneStyles = css`
  .sc {
    overflow: visible;
  }
  :host(:not([lively])) :is(.sc, .sc *) {
    animation: none !important;
    transition: none !important;
  }
  @media (prefers-reduced-motion: reduce) {
    .sc,
    .sc * {
      animation: none !important;
      transition: none !important;
    }
  }
  .sc {
    --sc-in: calc(var(--af-motion-wait, 0s) + 0.35s);
  }

  /* Abreißkalender: das Blatt von gestern löst sich, darunter steht heute */
  .sc-cal text {
    fill: currentColor;
    stroke: none;
    font-size: 8.4px;
    font-weight: 600;
    letter-spacing: 0;
    text-anchor: middle;
  }
  .sc-cal .sc-day {
    animation: sc-show 0.5s ease calc(var(--sc-in) + 0.35s) backwards;
  }
  .sc-cal .sc-leaf {
    opacity: 0;
    transform-origin: 5px 10px;
    animation: sc-tear 1.5s cubic-bezier(0.5, 0, 0.7, 0.6) calc(var(--sc-in) + var(--leaf, 0) * 0.55s) backwards;
  }
  .sc-cal .sc-leaf path {
    fill: color-mix(in srgb, currentColor 16%, transparent);
  }
  .sc-cal .sc-fold {
    fill: color-mix(in srgb, currentColor 45%, transparent);
    stroke-width: 1;
    transform-origin: 20.5px 20.5px;
    animation: sc-curl 4.5s ease-in-out infinite;
  }

  /* Mülltonne: Deckel klappt auf; am Abend vorher rollt sie an den Straßenrand */
  .sc-lid {
    transform-origin: 20px 6.8px;
  }
  .sc-open-lid .sc-lid {
    animation: sc-lid 9s ease-in-out calc(var(--sc-in) + 0.5s) infinite;
  }
  .sc-roll .sc-lid {
    animation-delay: calc(var(--sc-in) + 2.6s);
  }
  .sc-roll .sc-bin {
    transform-origin: 12px 22px;
    animation: sc-roll 2.4s cubic-bezier(0.2, 0.7, 0.3, 1) var(--sc-in) backwards;
  }
  .sc-curb {
    fill: none;
    stroke: currentColor;
    stroke-width: 1;
    stroke-linecap: round;
    opacity: 0.45;
  }

  /* Thermometer, Tropfen, Batterie */
  .sc-merc {
    fill: currentColor;
    stroke: none;
    transform-origin: 12px 18px;
    transform: scaleY(var(--l, 0.5));
    transition: transform 1.4s ease;
    animation: sc-rise 1.6s cubic-bezier(0.22, 0.8, 0.24, 1) var(--sc-in) backwards;
  }
  .sc-bulb {
    fill: currentColor;
    stroke: none;
  }
  .sc-damp > path {
    fill: color-mix(in srgb, currentColor 28%, transparent);
  }
  .sc-drip {
    fill: currentColor;
    stroke: none;
    opacity: 0;
    animation: sc-drip 3.4s ease-in infinite;
  }
  .sc-level {
    transition: transform 1.4s ease;
  }
  .sc-wave {
    fill: currentColor;
    stroke: none;
    opacity: 0.75;
    animation: sc-wave 3.2s linear infinite;
  }
  .sc-low {
    animation: sc-pulse 2s ease-in-out infinite;
  }

  /* Tür, Fenster, Schloss */
  .sc-wing {
    transition: transform 0.9s cubic-bezier(0.4, 0, 0.3, 1);
  }
  .sc-door .sc-wing {
    transform-origin: 6px 12px;
  }
  .sc-window .sc-wing {
    transform-origin: 19px 12px;
  }
  .sc-open .sc-wing {
    fill: color-mix(in srgb, currentColor 16%, transparent);
    animation: sc-unfold 1.1s cubic-bezier(0.3, 0, 0.3, 1) var(--sc-in) backwards;
  }
  .sc-door.sc-open .sc-wing {
    transform: skewY(9deg) scaleX(0.62);
  }
  .sc-window.sc-open .sc-wing {
    transform: skewY(-12deg) scaleX(0.6);
  }
  .sc-lock .sc-bow {
    transform-origin: 8px 10.5px;
    transition: transform 0.45s cubic-bezier(0.3, 1.9, 0.5, 1);
  }
  .sc-lock.sc-open .sc-bow {
    transform: translateY(-1px) rotate(-22deg);
  }

  /* Haken zeichnet sich */
  .sc-check :is(path, circle) {
    stroke-dasharray: 1;
    animation: sc-draw 0.7s ease-out var(--sc-in) backwards;
  }
  .sc-check path {
    animation-delay: calc(var(--sc-in) + 0.45s);
    animation-duration: 0.4s;
  }
  .sc-check.sc-now :is(path, circle) {
    animation-delay: 0s;
  }

  /* Münze, Balken, Schallplatte */
  .sc-coin {
    animation: sc-coin 5s ease-in-out infinite;
  }
  .sc-bars rect {
    fill: currentColor;
    stroke: none;
    transform-origin: 0 20px;
    animation: sc-bar 1.1s ease-in-out infinite alternate;
  }
  .sc-bars rect:nth-child(2) {
    animation-duration: 0.8s;
    animation-delay: -0.5s;
  }
  .sc-bars rect:nth-child(3) {
    animation-duration: 1.35s;
    animation-delay: -0.9s;
  }
  .sc-bars rect:nth-child(4) {
    animation-duration: 0.95s;
    animation-delay: -0.2s;
  }
  .sc-bars.sc-paused rect {
    animation: none;
    transform: scaleY(0.3);
  }
  .sc-disc {
    transform-origin: 50px 50px;
    animation: sc-turn 5s linear infinite;
  }
  .sc-paused .sc-disc {
    animation: none;
  }

  /* Auto mit Akku in der Karosserie */
  .sc-auto {
    --sc-paint: var(--af-accent);
    --sc-charge: #4fd681;
    filter: var(--af-bin-filter, var(--af-night-dim, none));
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .sc-auto .sc-paint {
    fill: var(--sc-paint);
  }
  .sc-auto :is(.sc-post, .sc-plug) {
    fill: color-mix(in srgb, var(--af-ink) 78%, var(--af-bg));
  }
  .sc-auto .sc-screen {
    fill: #101316;
  }
  .sc-auto .sc-cell {
    fill: color-mix(in srgb, var(--sc-charge) 55%, #101316);
    transform-origin: 0 312px;
    transform: scaleY(var(--l, 0));
    transition: transform 1.4s ease;
  }
  .sc-auto .sc-bolt {
    fill: #fff;
  }
  .sc-auto .sc-cable {
    stroke: color-mix(in srgb, var(--af-ink) 78%, var(--af-bg));
    stroke-width: 11;
  }
  .sc-auto .sc-flow {
    stroke: var(--sc-charge);
    stroke-width: 12;
    stroke-dasharray: 0.1 28;
    animation: sc-current 0.9s linear infinite;
  }
  .sc-auto .sc-spoke {
    transform-box: fill-box;
    transform-origin: 50% 50%;
  }
  .sc-auto.sc-go .sc-spoke {
    animation: sc-turn 0.9s linear infinite;
  }
  .sc-go > :is(img, af-turntable),
  .sc-auto.sc-go .sc-shell {
    animation: sc-ride 1.6s ease-in-out infinite;
  }
  .sc-auto .sc-speed {
    stroke: var(--af-ink-3);
    stroke-width: 7;
    stroke-dasharray: 60 50;
    animation: sc-road 0.6s linear infinite;
  }
  .sc-auto .sc-air {
    stroke: var(--af-alert);
    stroke-width: 9;
  }
  .sc-auto .sc-air.sc-cool {
    stroke: var(--af-cold);
  }
  .sc-auto .sc-air path {
    animation: dv-rise 2.6s ease-in-out infinite;
  }
  .sc-auto .sc-air path:nth-child(2) {
    animation-delay: 0.6s;
  }
  .sc-auto .sc-air path:nth-child(3) {
    animation-delay: 1.2s;
  }
  .sc-auto .sc-flap {
    animation: sc-show 0.9s ease var(--sc-in) backwards;
  }

  /* Geräte: bewegen sich nur, solange sie laufen (.sc-on) */
  .sc-dev :is(.dv-rise, .dv-fall, .dv-rays) {
    opacity: 0;
  }
  .sc-dev .dv-turn,
  .sc-dev .dv-turn2,
  .sc-dev .dv-swing {
    transform-origin: 12px 12px;
  }
  .sc-dev .dv-turn2 {
    transform-origin: 12px 14px;
  }
  .sc-on :is(.dv-rise, .dv-fall, .dv-rays) {
    opacity: 1;
  }
  .sc-on :is(.dv-glow, .dv-flame:first-child path) {
    fill: color-mix(in srgb, currentColor 24%, transparent);
  }
  .sc-on .dv-turn {
    animation: sc-turn calc(2.4s * var(--sc-t, 1)) linear infinite;
  }
  .sc-on .dv-turn2 {
    animation: sc-turn calc(3.4s * var(--sc-t, 1)) linear infinite;
  }
  .sc-on .dv-rise {
    animation: dv-rise 2.7s ease-in-out infinite;
  }
  .sc-on .dv-fall {
    animation: dv-fall 1.5s ease-in infinite;
  }
  .sc-on .dv-blink {
    animation: sc-twinkle 2.6s ease-in-out infinite;
  }
  .sc-on .dv-flicker {
    animation: dv-flicker 4.2s linear infinite;
  }
  .sc-on .dv-flame {
    transform-origin: 12px 20px;
    animation: sc-flicker 1.5s ease-in-out infinite;
  }
  .sc-on .dv-swing {
    animation: dv-swing 1.8s ease-in-out infinite;
  }
  .sc-on .dv-wave {
    animation: sc-sea 2.6s ease-in-out infinite alternate;
  }
  .sc-on .dv-ring {
    transform-origin: 12px 5px;
    animation: dv-ring 2.2s ease-in-out infinite;
  }
  .sc-on .dv-drive {
    animation: dv-drive 5s ease-in-out infinite;
  }
  .sc-on .d2 {
    animation-delay: 0.6s;
  }
  .sc-on .d3 {
    animation-delay: 1.2s;
  }

  /* Rollladen, Garagentor: der Behang steht auf der echten Position */
  .sc-slats {
    transition: transform 1.6s ease;
  }

  /* Photovoltaik: Strahlen und Glanz auf den Modulen, schneller bei mehr Leistung */
  .sc-pv .sc-rays,
  .sc-pv .sc-gleam {
    opacity: 0;
  }
  .sc-pv.sc-on .sc-rays {
    opacity: 1;
    animation: sc-twinkle calc(3s * var(--sc-t, 1)) ease-in-out infinite;
  }
  .sc-pv.sc-on .sc-gleam {
    animation: sc-gleam calc(4s * var(--sc-t, 1)) ease-in-out infinite;
  }
  .sc-house {
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .sc-house .sc-sun {
    fill: var(--af-sun, #f2b441);
    stroke: none;
  }
  .sc-house .sc-corona {
    stroke: var(--af-sun, #f2b441);
    transform-box: fill-box;
    transform-origin: 50% 50%;
    animation: sc-turn 40s linear infinite;
  }
  .sc-house .sc-beam,
  .sc-house .sc-current {
    stroke: var(--af-sun, #f2b441);
    stroke-width: 3;
    stroke-dasharray: 0.1 8;
    animation: sc-beam calc(1.6s * var(--sc-t, 1)) linear infinite;
  }
  .sc-house .sc-panel {
    fill: color-mix(in srgb, var(--af-cold, #4c7fb5) 45%, transparent);
    stroke-width: 1.4;
  }
  .sc-house .sc-gleam {
    fill: #fff;
    stroke: none;
  }
  .sc-house .sc-lamp {
    fill: color-mix(in srgb, var(--af-sun, #f2b441) 55%, transparent);
  }
  .sc-house .sc-store {
    fill: var(--af-good);
    stroke: none;
  }

  /* 3D-Drucker */
  .sc-print {
    fill: none;
    stroke: currentColor;
    stroke-width: 2.4;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .sc-print .sc-ghost {
    opacity: 0.35;
    stroke-width: 1.4;
    stroke-dasharray: 2 4;
  }
  .sc-print .sc-part {
    fill: var(--af-accent);
    stroke: none;
  }
  .sc-print .sc-gantry {
    transition: transform 2s ease;
  }
  .sc-print.sc-run .sc-head {
    animation: sc-head 2.8s ease-in-out infinite alternate;
  }
  .sc-print .sc-headbox {
    fill: currentColor;
  }

  /* Saugroboter: Bahn mit Staub davor und sauberer Spur dahinter */
  :host([bare]) :is(.sc-lane, .sc-road) {
    display: none;
  }
  .sc-lane {
    position: relative;
    height: 1.2em;
    margin-top: 5px;
  }
  .sc-lane .sc-dust {
    position: absolute;
    inset: 0 0 0 calc(var(--p, 0) * 1%);
    opacity: 0.4;
    background:
      radial-gradient(circle, currentColor 1.1px, transparent 1.7px) 3px 2px / 19px 11px,
      radial-gradient(circle, currentColor 0.8px, transparent 1.4px) 11px 8px / 13px 14px;
    transition: left 1.4s linear;
  }
  .sc-lane .sc-clean {
    position: absolute;
    inset: 0 auto 0 0;
    width: calc(var(--p, 0) * 1%);
    border-radius: 0.4em;
    background: var(--af-accent);
    opacity: 0.22;
    transition: width 1.4s linear;
  }
  .sc-lane .sc-bot {
    position: absolute;
    top: 0;
    left: calc(var(--p, 0) * 1% - var(--p, 0) * 0.012em);
    width: 1.2em;
    height: 1.2em;
    transition: left 1.4s linear;
  }
  .sc-lane .sc-bot svg {
    display: block;
    width: 100%;
    height: 100%;
    color: var(--af-accent);
    animation: sc-scrub 2.8s ease-in-out infinite;
  }
  /* Rasen statt Staub */
  .sc-lane.sc-lawn {
    color: var(--af-good);
  }
  .sc-lane.sc-lawn .sc-dust {
    opacity: 0.75;
    background: repeating-linear-gradient(100deg, currentColor 0 1.5px, transparent 1.5px 6px) 0 100% / 100% 55% no-repeat;
  }
  .sc-lane.sc-lawn .sc-clean {
    background: linear-gradient(currentColor, currentColor) 0 100% / 100% 20% no-repeat;
    opacity: 0.6;
  }
  .sc-lane.sc-lawn .sc-bot svg {
    color: var(--af-ink);
    animation: none;
  }
  .sc-lane.sc-free .sc-bot {
    left: 0;
    animation: sc-lap 14s ease-in-out infinite;
  }
  .sc-zz {
    position: absolute;
    right: -0.1em;
    top: -0.5em;
    font-size: 17px;
    line-height: 1;
    color: var(--af-ink-2);
    pointer-events: none;
  }
  .sc-zz i {
    position: absolute;
    font-style: normal;
    animation: sc-zz 4.4s ease-in-out infinite;
  }
  .sc-zz i + i {
    left: 0.6em;
    top: -0.5em;
    font-size: 0.75em;
    animation-delay: 1.1s;
  }

  /* Pendeln: Auto auf der Linie unter der Strecke */
  .sc-road {
    position: absolute;
    inset: auto 0 0 0;
    height: 15px;
    border-bottom: 1px solid var(--af-line);
    overflow: hidden;
    container-type: inline-size;
    color: var(--af-ink-2);
    pointer-events: none;
  }
  .sc-road svg {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 32px;
    height: 14px;
    fill: currentColor;
    transform: translateX(45cqw);
    animation: sc-drive var(--sc-t, 10s) linear infinite;
  }
  .sc-road.sc-jam {
    color: var(--af-alert);
  }
  .sc-road.sc-jam svg {
    animation-name: sc-crawl;
  }
  .sc-road svg:nth-child(2) {
    left: 40px;
  }
  .sc-road svg:nth-child(3) {
    left: 80px;
  }

  /* Piktogramme im Countdown – je näher der Tag, desto kürzer --sc-t */
  .sc-pic .sc-all {
    transform-origin: 24px 24px;
  }
  .sc-tree .t1,
  .sc-tree .t2 {
    stroke-width: 3.4;
    animation: sc-twinkle calc(1.8s * var(--sc-t, 1)) ease-in-out infinite;
  }
  .sc-tree .t2 {
    animation-delay: calc(-0.9s * var(--sc-t, 1));
  }
  .sc-cake .a {
    transform-box: fill-box;
    transform-origin: 50% 100%;
    animation: sc-flicker calc(1.1s * var(--sc-t, 1)) ease-in-out infinite;
  }
  :is(.sc-candle, .sc-lantern, .sc-menorah, .sc-wreath1, .sc-wreath2, .sc-wreath3, .sc-wreath4, .sc-rocket) .a {
    transform-box: fill-box;
    transform-origin: 50% 100%;
    animation: sc-flicker calc(1.1s * var(--sc-t, 1)) ease-in-out infinite;
  }
  .sc-party .c {
    stroke-width: 3.2;
    animation: sc-confetti calc(2.6s * var(--sc-t, 1)) ease-in infinite;
  }
  .sc-beach .w {
    animation: sc-sea calc(3s * var(--sc-t, 1)) ease-in-out infinite alternate;
  }
  .sc-sun .a {
    transform-origin: 24px 24px;
    animation: sc-turn calc(22s * var(--sc-t, 1)) linear infinite;
  }
  :is(.sc-plane, .sc-dove, .sc-bee, .sc-fish, .sc-turtle, .sc-balloons, .sc-rocket) .sc-all {
    animation: sc-fly calc(4s * var(--sc-t, 1)) ease-in-out infinite;
  }
  .sc-heart .sc-all {
    animation: sc-heart calc(1.7s * var(--sc-t, 1)) ease-in-out infinite;
  }
  .sc-ball .sc-all {
    animation: sc-bounce calc(1.5s * var(--sc-t, 1)) cubic-bezier(0.3, 0, 0.6, 1) infinite alternate;
  }
  :is(.sc-egg, .sc-baby, .sc-music, .sc-suitcase, .sc-gift, .sc-ticket, .sc-flower, .sc-flag, .sc-poppy, .sc-clover, .sc-leaf, .sc-mask, .sc-hand, .sc-cat, .sc-paw, .sc-bin, .sc-pirate, .sc-boot, .sc-bouquet, .sc-wheat, .sc-beer, .sc-cone, .sc-medal, .sc-letter, .sc-maypole) .sc-all {
    transform-origin: 24px 42px;
    animation: sc-rock calc(3.4s * var(--sc-t, 1)) ease-in-out infinite;
  }
  :is(.sc-train, .sc-car, .sc-bike, .sc-wagon) .sc-all {
    animation: sc-rattle calc(1.2s * var(--sc-t, 1)) ease-in-out infinite;
  }
  .sc-school .a {
    transform-origin: 44px 19px;
    animation: sc-swing calc(2.6s * var(--sc-t, 1)) ease-in-out infinite;
  }
  :is(.sc-pumpkin, .sc-home, .sc-tent, .sc-rings, .sc-calendar, .sc-mountain, .sc-star, .sc-drop, .sc-book, .sc-globe, .sc-camera, .sc-coffee, .sc-pasta, .sc-fireworks, .sc-crown, .sc-berlin, .sc-crescent, .sc-doctor, .sc-flask) .a {
    animation: sc-twinkle calc(2.6s * var(--sc-t, 1)) ease-in-out infinite;
  }

  /* Zählwerk: jede geänderte Ziffer rollt (AfWidget.roll) */
  .reel .rd {
    position: relative;
    display: inline-block;
    clip-path: inset(-0.04em -0.05em);
  }
  .reel .rd > i {
    visibility: hidden;
    font-style: inherit;
  }
  .reel .rd > span {
    position: absolute;
    left: 0;
    top: 0;
  }
  .reel .rd > span > i {
    display: block;
    font-style: inherit;
  }

  @keyframes dv-rise { 0% { opacity: 0; transform: translateY(2.5px); } 45% { opacity: 1; } 100% { opacity: 0; transform: translateY(-2.5px); } }
  @keyframes dv-fall { 0% { opacity: 0; transform: translateY(-1.5px); } 35% { opacity: 1; } 100% { opacity: 0; transform: translateY(4px); } }
  @keyframes dv-flicker { 0%, 100% { opacity: 1; } 12% { opacity: 0.6; } 20% { opacity: 0.95; } 47% { opacity: 0.7; } 53% { opacity: 1; } 78% { opacity: 0.8; } }
  @keyframes dv-swing { 0%, 100% { transform: scaleX(1); } 50% { transform: scaleX(0.25); } }
  @keyframes dv-ring { 0%, 50%, 100% { transform: none; } 6%, 22%, 38% { transform: rotate(13deg); } 14%, 30% { transform: rotate(-13deg); } 45% { transform: rotate(-4deg); } }
  @keyframes dv-drive { 0%, 100% { transform: translateX(-1.8px); } 50% { transform: translateX(1.8px); } }
  @keyframes sc-gleam { 0%, 20% { opacity: 0; transform: translateX(0); } 45% { opacity: 0.55; } 75%, 100% { opacity: 0; transform: translateX(var(--sc-way, 14px)); } }
  @keyframes sc-beam { to { stroke-dashoffset: -8.1; } }
  @keyframes sc-ride { 0%, 100% { transform: none; } 50% { transform: translateY(-2.5px); } }
  @keyframes sc-current { to { stroke-dashoffset: -28.1; } }
  @keyframes sc-road { to { stroke-dashoffset: 110; } }
  @keyframes sc-show { from { opacity: 0; } }
  @keyframes sc-show { from { opacity: 0; } }
  @keyframes sc-tear {
    0% { opacity: 1; transform: none; }
    30% { opacity: 1; transform: rotate(9deg); }
    100% { opacity: 0; transform: translate(3px, 9px) rotate(34deg); }
  }
  @keyframes sc-curl { 0%, 40%, 100% { transform: none; } 50% { transform: scale(calc(1 + 0.7 * var(--curl, 1))); } 60% { transform: scale(calc(1 + 0.1 * var(--curl, 1))); } 72% { transform: scale(calc(1 + 0.5 * var(--curl, 1))); } }
  @keyframes sc-lid { 0%, 14%, 100% { transform: none; } 4%, 9% { transform: rotate(30deg); } 12% { transform: rotate(-2deg); } }
  @keyframes sc-roll { from { opacity: 0; transform: translateX(-20px) rotate(-14deg); } 25% { opacity: 1; } 70% { transform: translateX(0) rotate(-12deg); } 88% { transform: rotate(3deg); } }
  @keyframes sc-rise { from { transform: scaleY(0); } }
  @keyframes sc-drip { 0% { opacity: 0; transform: translateY(-3px) scale(0.4); } 25% { opacity: 1; transform: none; } 70%, 100% { opacity: 0; transform: translateY(7px); } }
  @keyframes sc-wave { to { transform: translateX(7px); } }
  @keyframes sc-pulse { 50% { opacity: 0.35; } }
  @keyframes sc-unfold { from { transform: none; } }
  @keyframes sc-draw { from { stroke-dashoffset: 1; } }
  @keyframes sc-coin { 0%, 50%, 100% { transform: none; } 62.5%, 87.5% { transform: scaleX(0.08); } 75% { transform: none; } }
  @keyframes sc-bar { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
  @keyframes sc-turn { to { transform: rotate(360deg); } }
  @keyframes sc-head { from { transform: translateX(-13px); } to { transform: translateX(13px); } }
  @keyframes sc-scrub { 0%, 100% { transform: translateX(-3px) rotate(-16deg); } 50% { transform: translateX(3px) rotate(16deg); } }
  @keyframes sc-lap { 0%, 100% { left: 0; } 50% { left: calc(100% - 1.2em); } }
  @keyframes sc-zz { 0% { opacity: 0; transform: translate(-3px, 5px); } 35%, 60% { opacity: 1; } 100% { opacity: 0; transform: translate(4px, -9px); } }
  @keyframes sc-drive { from { transform: translateX(-40px); } to { transform: translateX(100cqw); } }
  @keyframes sc-crawl {
    0% { transform: translateX(-120px); }
    18%, 26% { transform: translateX(22cqw); }
    44%, 54% { transform: translateX(46cqw); }
    72%, 80% { transform: translateX(72cqw); }
    100% { transform: translateX(100cqw); }
  }
  @keyframes sc-twinkle { 50% { opacity: 0.25; } }
  @keyframes sc-flicker { 0%, 100% { transform: none; } 25% { transform: scale(0.85, 1.18) skewX(5deg); } 55% { transform: scale(1.1, 0.86) skewX(-6deg); } 80% { transform: scale(0.95, 1.1); } }
  @keyframes sc-confetti { 0% { opacity: 0; transform: translateY(-7px); } 25% { opacity: 1; } 75% { opacity: 1; } 100% { opacity: 0; transform: translateY(13px); } }
  @keyframes sc-sea { from { transform: translateX(-2.5px); } to { transform: translateX(2.5px); } }
  @keyframes sc-fly { 0%, 100% { transform: translate(-1.5px, 1.5px); } 50% { transform: translate(2px, -2.5px) rotate(3deg); } }
  @keyframes sc-heart { 0%, 40%, 100% { transform: none; } 12% { transform: scale(1.09); } 22% { transform: none; } 30% { transform: scale(1.05); } }
  @keyframes sc-bounce { from { transform: translateY(2px); } to { transform: translateY(-5px) rotate(24deg); } }
  @keyframes sc-rock { 0%, 55%, 100% { transform: none; } 10%, 30% { transform: rotate(-5deg); } 20%, 40% { transform: rotate(5deg); } }
  @keyframes sc-rattle { 0%, 100% { transform: none; } 30% { transform: translate(0.7px, -0.8px); } 65% { transform: translate(-0.7px, 0.3px); } }
  @keyframes sc-swing { 0%, 100% { transform: rotate(-9deg); } 50% { transform: rotate(9deg); } }
`;
