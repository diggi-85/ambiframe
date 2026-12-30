// Der große Auftritt der Momente: Text und Zeichnung auf eigener Bühne – ruhig, im Stil, ohne Kartenrahmen.
// Drei Stufen: leise (Karte am Rand), normal (Bühne), dringend (ganze Fläche in der Warnfarbe).
import { css, html, nothing, type TemplateResult } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { momentArtStyles } from "../moment-art";
import { COMPOSITION, contrastOn, parseColor } from "../styles";
import type { EventConfig, MomentLook } from "../types";

/** Auftritt eines Moments; „classic“ = Vollbild und Anlass wie bis 1.3 */
export const lookOf = (ev: EventConfig, motif: string | undefined, classic: boolean): MomentLook | "classic" => {
  const own = ev.info_layout;
  if (ev.kind === "info") return own ?? (classic ? "card" : "stage");
  if (own === "card" || own === "headline" || (classic && !own)) return "classic";
  if (ev.kind === "alarm") return own === "urgent" || (!own && !ev.camera && motif !== "bell") ? "urgent" : "stage";
  return "stage";
};

/** So lange liest man: 12 s, bei langem Text mehr */
export const stageSecs = (text: string): number => Math.min(30, 12 + Math.max(0, text.length - 80) / 12);

/** Stile, deren Seiten auf einer Mittelachse stehen */
const centred = (theme: string) => ["axis", "enso"].includes(COMPOSITION[theme] ?? "");
/** Stile, die nie leuchten dürfen: nur Zeichnung und Kopfzeile in Warnfarbe */
const DIM = new Set(["nachtwache", "eink"]);

/** Tiefe Fassung der Warnfarbe des Stils – weiße Schrift bleibt darauf gut lesbar. Gerechnet, weil alte Tablets kein oklch kennen */
export const urgentColor = (alert: string): string => {
  const c = parseColor(alert);
  if (!c) return "#9f2a1c";
  const [r, g, b] = c.map((v, i) => (i < 3 ? v / 255 : v));
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  let h = d === 0 ? 6 : max === r ? (((g - b) / d) * 60 + 360) % 360 : max === g ? ((b - r) / d) * 60 + 120 : ((r - g) / d) * 60 + 240;
  // Orange würde abgedunkelt zu Braun – im Roten bleiben
  if (h > 10 && h < 180) h = 10;
  if (h >= 180 && h < 345) h = 345;
  const hex = (l: number) => {
    const a = 0.68 * Math.min(l, 1 - l);
    const f = (n: number) => {
      const k = (n + h / 30) % 12;
      return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, "0");
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  };
  let l = 0.42;
  while (l > 0.2 && (contrastOn("#ffffff", hex(l)) ?? 21) < 6.5) l -= 0.02;
  return hex(l);
};

export interface StageView {
  key: string;
  theme: string;
  /** zusätzliche Klassen: „ov notice“, „ov alarm“, „effect“ und die Art zu erscheinen */
  cls: string;
  style?: string;
  urgent?: boolean;
  alert?: string;
  night?: boolean;
  /** ohne jede Bewegung (Stillmodus, E-Ink) */
  calm?: boolean;
  /** Tür zu, Licht aus: die Zeichnung zeigt es */
  done?: boolean;
  eyebrow?: unknown;
  title: string;
  sub?: string;
  extra?: unknown;
  actions?: unknown;
  art?: unknown;
  /** Kamerabild über die ganze Fläche; Text und Knöpfe liegen darauf */
  camera?: unknown;
  bits?: unknown;
  click?: () => void;
}

export const stage = (v: StageView): TemplateResult => {
  const dim = v.night || DIM.has(v.theme);
  const cls = ["dm", v.cls.trim(), v.camera ? "cam" : v.urgent ? (dim ? "warned" : "loud") : "", v.camera || !centred(v.theme) ? "" : "c", v.night && !v.camera ? "night" : "", v.calm ? "calm" : "", v.done ? "done" : "", v.art ? "" : "noart"];
  const sig = v.urgent && !dim ? `--dm-sig:${urgentColor(v.alert ?? "")};` : "";
  const text = html`${v.eyebrow ? html`<div class="eye d1">${v.eyebrow}</div>` : nothing}
    ${keyed(v.title, html`<h2 class="display d2">${v.title}</h2>`)}
    ${v.sub ? html`<div class="dsub d3">${v.sub}</div>` : nothing}
    ${v.extra ?? nothing}`;
  return html`${keyed(
    v.key,
    html`<div class=${cls.filter(Boolean).join(" ")} style=${`${sig}${v.style ?? ""}`} role=${v.urgent ? "alert" : "status"} @click=${v.click ?? nothing}>
      ${v.camera
        ? html`${v.camera}<div class="dshade"></div>
            <svg class="dline" aria-hidden="true"><rect width="100%" height="100%" pathLength="1" /></svg>
            <div class="din"><div class="dtx">${text}</div>${v.actions ? html`<div class="dacts d4">${v.actions}</div>` : nothing}</div>`
        : html`<div class="dbg"></div>${v.bits ?? nothing}
            <div class="din">
              <div class="dtx">${text}${v.actions ? html`<div class="dacts d4">${v.actions}</div>` : nothing}</div>
              ${v.art ? html`<div class="dart">${v.art}</div>` : nothing}
            </div>`}
    </div>`,
  )}`;
};

/** Papierstücke in den Farben des Stils – nur neben und hinter dem Text, nie darüber */
export const paperBits = (theme: string): TemplateResult => {
  let x = 7;
  const rnd = () => (x = (x * 16807) % 2147483647) / 2147483647;
  const mid = centred(theme);
  return html`<div class="dbits" aria-hidden="true">
    ${Array.from({ length: 34 }, (_, i) => {
      const left = mid ? (i % 2 ? rnd() * 13 : 87 + rnd() * 13) : 56 + rnd() * 44;
      return html`<i class="b${i % 3}" style="left:${left.toFixed(1)}%;--t:${(4 + rnd() * 4).toFixed(1)}s;--dl:${(rnd() * 3).toFixed(1)}s;--r:${Math.round(rnd() * 900 - 450)}deg"></i>`;
    })}
  </div>`;
};

/** Jede Schrift läuft anders breit: so lange verkleinern, bis Titel und Knöpfe hineinpassen; ganz am Ende darf getrennt werden */
export const fitStage = (el: HTMLElement): void => {
  const h = el.querySelector<HTMLElement>("h2");
  const box = el.querySelector<HTMLElement>(".din");
  if (!h || !box) return;
  el.classList.remove("hy");
  el.style.setProperty("--k", "1");
  const over = () => h.scrollWidth > h.clientWidth + 1 || box.scrollHeight > box.clientHeight + 1;
  for (let k = 0.94; k > 0.4 && over(); k -= 0.06) el.style.setProperty("--k", k.toFixed(2));
  el.classList.toggle("hy", over());
};

export const stageStyles = [
  momentArtStyles,
  css`
    .dm.dm {
      container-type: size;
      overflow: hidden;
      color: var(--af-ink);
      background: none;
      display: block;
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      cursor: default;
      --de: cubic-bezier(0.16, 1, 0.3, 1);
    }
    .dbg {
      position: absolute;
      inset: 0;
      background: var(--af-bg);
    }
    .dbg::after {
      content: "";
      position: absolute;
      inset: 0;
      background: var(--af-bg-art, none) 0 0 / var(--af-bg-size, auto);
      opacity: 0.8;
    }
    /* Art déco: der Fächer oben läge genau hinter der Zeichnung – dafür ein feiner Rahmen */
    :host([theme="artdeco"]) .dm .dbg::after {
      inset: 3cqh;
      background: none;
      border: 1px solid var(--af-accent);
      outline: 1px solid var(--af-accent);
      outline-offset: 5px;
      opacity: 0.45;
    }
    /* Die Zeichnung steht im Material des Stils: Farbfeld bis an den Rand, Ausschnitt im Papier, Teilkreis der Karte */
    :host(:is([theme="farbfeld"], [theme="papierschnitt"], [theme="sternkarte"])) .dart {
      position: relative;
      isolation: isolate;
    }
    :host(:is([theme="farbfeld"], [theme="papierschnitt"], [theme="sternkarte"])) .dm:not(.loud, .night) .dart::before {
      content: "";
      position: absolute;
      z-index: -1;
    }
    :host([theme="farbfeld"]) .dm:not(.loud, .night) .dart::before {
      /* als Schatten: zählt nicht als Überlauf, sonst würde fitStage den Titel verkleinern */
      inset: 0;
      box-shadow: 0 0 0 200vmax var(--af-field-4);
      background: var(--af-field-4);
      clip-path: inset(-100vmax -100vmax -100vmax -3.25cqw);
    }
    :host(:is([theme="papierschnitt"], [theme="sternkarte"])) .dm:not(.loud, .night) .dart::before {
      --disc: min(40cqw, 84cqh);
      left: 50%;
      top: 50%;
      width: var(--disc);
      height: var(--disc);
      margin: calc(var(--disc) / -2) 0 0 calc(var(--disc) / -2);
      border-radius: 50%;
    }
    :host([theme="papierschnitt"]) .dm:not(.loud, .night) .dart::before {
      background: var(--af-paper-2);
      box-shadow: inset 0 2cqh 3cqh rgba(0, 0, 0, var(--af-paper-depth, 0.3)), 0 0 0 1.6cqh var(--af-paper-1), 0 1cqh 3cqh 1.6cqh rgba(0, 0, 0, var(--af-paper-depth, 0.3));
    }
    :host([theme="sternkarte"]) .dm:not(.loud, .night) .dart::before {
      background: repeating-conic-gradient(from -0.2deg, var(--af-accent) 0 0.4deg, transparent 0.4deg 45deg), repeating-conic-gradient(from -0.15deg, var(--af-ink-3) 0 0.3deg, transparent 0.3deg 3deg);
      -webkit-mask: radial-gradient(closest-side, transparent 95.5%, #000 96% 99.5%, transparent);
      mask: radial-gradient(closest-side, transparent 95.5%, #000 96% 99.5%, transparent);
    }
    :host(:is([theme="papierschnitt"], [theme="sternkarte"])) .dart > .mart {
      max-width: 74%;
      margin-inline: auto;
    }
    .din {
      position: absolute;
      inset: 0;
      box-sizing: border-box;
      display: grid;
      grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
      align-items: center;
      gap: 6.5cqw;
      padding: 7cqh 7cqw;
    }
    .noart .din {
      grid-template-columns: minmax(0, 1fr);
    }
    .eye {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 0.2em 0.8em;
      font-size: calc(max(22px, 2.1cqw) * var(--af-fs, 1));
      color: var(--af-ink-2);
    }
    .dm h2 {
      /* num-drop: Newsreader sitzt zu hoch in seiner Zeile und klebte an der Uhrzeit darüber */
      margin: calc(0.22em + var(--af-num-drop, 0em)) 0 calc(0.3em - var(--af-num-drop, 0em));
      font-size: calc(min(8.2cqw, 17cqh) * var(--k, 1));
      line-height: 1.04;
      letter-spacing: -0.02em;
      text-wrap: balance;
      hyphens: manual;
    }
    .dm.hy h2 {
      hyphens: auto;
      overflow-wrap: anywhere;
    }
    .dsub {
      font-size: calc(max(24px, 2.4cqw) * var(--af-fs, 1) * (0.5 + var(--k, 1) * 0.5));
      line-height: 1.35;
      color: var(--af-ink-2);
      max-width: 24em;
      text-wrap: pretty;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 5;
      overflow: hidden;
    }
    .dmore {
      list-style: none;
      margin: 3cqh 0 0;
      padding: 0;
      display: grid;
      gap: 0.5em;
      font-size: calc(max(20px, 1.7cqw) * var(--af-fs, 1));
      color: var(--af-ink-2);
    }
    .dmore li {
      display: flex;
      align-items: center;
      gap: 0.7em;
    }
    .dmore span {
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
    .dmore .ic {
      flex: none;
      font-size: 1.25em;
      color: var(--af-accent);
    }
    .dacts {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 14px;
      margin-top: 5.5cqh;
    }
    .dnote {
      min-height: 68px;
      display: flex;
      align-items: center;
      font-size: calc(max(22px, 1.8cqw) * var(--af-fs, 1));
      color: var(--af-ink-2);
    }
    .db {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.6em;
      min-height: 68px;
      padding: 0 34px;
      border: 0;
      border-radius: min(var(--af-btn-radius), 34px);
      font: inherit;
      font-size: calc(max(21px, 1.7cqw) * var(--af-fs, 1));
      font-weight: 500;
      color: var(--af-ink);
      background: color-mix(in srgb, var(--af-ink) 9%, transparent);
      cursor: pointer;
      transition: transform 0.16s ease-out;
    }
    .db:active {
      transform: scale(0.97);
    }
    .db:focus-visible {
      outline: 3px solid var(--af-accent);
      outline-offset: 3px;
    }
    .db.p {
      background: var(--af-ink);
      color: var(--af-bg);
    }
    .db.q {
      padding: 0 18px;
      background: none;
      color: var(--af-ink-2);
    }
    .db :is(ha-icon, svg) {
      width: 1.25em;
      height: 1.25em;
      --mdc-icon-size: 1.25em;
    }
    .dart {
      min-width: 0;
      --own: 15cqw;
    }
    .dart > .mart {
      max-height: 72cqh;
    }
    .dart .own > svg:first-child {
      max-height: 72cqh;
    }
    .dpic {
      display: block;
      width: 100%;
      max-height: 68cqh;
      object-fit: cover;
      border-radius: var(--af-moment-radius);
    }

    /* Mittelachse */
    .dm.c .din {
      grid-template-columns: minmax(0, 1fr);
      align-content: center;
      justify-items: center;
      gap: 3.2cqh;
      text-align: center;
    }
    .dm.c .dtx {
      width: 100%;
    }
    .dm.c .dart {
      order: -1;
      --own: 14cqh;
    }
    .dm.c .dart > .mart {
      width: 32cqh;
    }
    .dm.c .dpic {
      width: auto;
      max-width: 60cqw;
      max-height: 34cqh;
    }
    .dm.c :is(.eye, .dacts, .dmore li) {
      justify-content: center;
    }
    .dm.c h2 {
      font-size: calc(min(6.8cqw, 13cqh) * var(--k, 1));
      letter-spacing: 0;
    }
    .dm.c .dsub {
      margin: auto;
    }
    .dm.c .dacts {
      margin-top: 4cqh;
    }
    @container (max-aspect-ratio: 1/1) {
      :host([theme="farbfeld"]) .dm:not(.loud, .night) .dart::before {
        clip-path: inset(-100vmax -100vmax -2.5cqh);
      }
      :host(:is([theme="papierschnitt"], [theme="sternkarte"])) .dm:not(.loud, .night) .dart::before {
        --disc: min(80cqw, 42cqh);
      }
      :host([theme="farbfeld"]) .dart > .mart {
        display: block;
        margin-inline: auto;
      }
      .dm .din {
        grid-template-columns: minmax(0, 1fr);
        align-content: center;
        gap: 5cqh;
      }
      .dart {
        order: -1;
        --own: 16cqh;
      }
      .dart > .mart {
        width: 36cqh;
        max-width: 100%;
      }
      /* Zeichnung bleibt samt Ecken im Teilkreis */
      :host([theme="sternkarte"]) .dart > .mart {
        width: 31cqh;
      }
      .dm:not(.c) h2 {
        font-size: calc(min(11.5cqw, 12cqh) * var(--k, 1));
      }
      .eye,
      .dsub {
        font-size: calc(max(26px, 3.4cqw) * var(--af-fs, 1));
      }
      .db,
      .dnote {
        font-size: calc(26px * var(--af-fs, 1));
      }
    }
    /* Niedrige und kleine Displays: Knöpfe und Kopfzeile geben nach, der Titel bleibt groß */
    @container (max-height: 520px) {
      .din {
        padding: 5cqh 5cqw;
      }
      .db,
      .dnote {
        min-height: 54px;
        padding-left: 22px;
        padding-right: 22px;
        font-size: calc(19px * var(--af-fs, 1));
      }
      .dnote {
        padding: 0;
      }
      .eye,
      .dsub {
        font-size: calc(20px * var(--af-fs, 1));
      }
      .dacts {
        gap: 10px;
      }
    }

    /* Dringend: die ganze Fläche in der tiefen Warnfarbe des Stils */
    .dm.loud {
      --af-bg: var(--dm-sig);
      --af-bg-art: none;
      --af-ink: #fff;
      --af-ink-2: rgba(255, 255, 255, 0.88);
      --af-ink-3: rgba(255, 255, 255, 0.78);
      --af-accent: #ffd9b0;
      --af-alert: #fff;
      --af-cold: #d5e8ff;
      --af-good: #d8f0d8;
    }
    /* Nachts, Nachtwache und E-Ink: dunkel bzw. weiß bleiben, nur Zeichnung und Kopfzeile warnen */
    .dm.warned {
      --af-accent: var(--af-alert);
    }
    .dm.warned .eye {
      color: var(--af-alert);
    }

    /* Klingel mit Kamera: ruhiges Bild, große Schrift, ein Licht läuft einmal um den Rand */
    .dm.cam {
      background: #000;
    }
    .dm.cam af-camera-view {
      position: absolute;
      inset: 0;
    }
    .dshade {
      position: absolute;
      inset: 42% 0 0;
      background: linear-gradient(transparent, rgba(8, 9, 11, 0.84));
    }
    .dline {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }
    .dline rect {
      fill: none;
      stroke: var(--af-accent);
      stroke-width: 12;
      stroke-dasharray: 0.34 0.66;
      opacity: 0;
      animation: dm-run 2.2s 0.2s cubic-bezier(0.4, 0, 0.2, 1) 3 both;
    }
    .dm.cam .din {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      align-content: flex-end;
      justify-content: space-between;
      gap: 3cqh 5cqw;
      padding: 5.5cqh 5cqw;
      --af-ink: #fff;
      --af-ink-2: rgba(255, 255, 255, 0.86);
      --af-bg: #111316;
      color: #fff;
    }
    .dm.cam .dtx {
      flex: 1 1 40cqw;
      min-width: 0;
    }
    .dm.cam h2 {
      margin: calc(0.1em + var(--af-num-drop, 0em)) 0 0;
      text-shadow: 0 2px 24px rgba(0, 0, 0, 0.4);
    }
    .dm.cam .dacts {
      margin: 0;
      justify-content: flex-end;
      max-width: 100%;
    }
    @container (max-aspect-ratio: 1/1) {
      .dm.cam .dacts {
        justify-content: flex-start;
      }
    }
    .dm.cam .db:not(.p) {
      background: rgba(20, 21, 24, 0.68);
      color: #fff;
    }
    .dm.cam .db[aria-pressed="true"] {
      background: var(--af-accent);
      color: #111316;
    }

    /* Anlass: Papierstücke */
    .dbits {
      position: absolute;
      inset: 0;
      overflow: hidden;
    }
    .dbits i {
      position: absolute;
      top: -5cqh;
      width: 0.8cqw;
      height: 2cqw;
      background: var(--af-accent);
      animation: dm-fall var(--t) var(--dl) cubic-bezier(0.3, 0.2, 0.6, 1) 3 both;
    }
    .dbits .b1 {
      background: var(--af-ink);
    }
    .dbits .b2 {
      background: color-mix(in srgb, var(--af-accent) 50%, var(--af-bg));
    }
    .effect.dm af-ambient {
      opacity: 0.7;
    }

    /* Leise: kleine Karte am Rand, die Seite bleibt sichtbar und bedienbar */
    .medge {
      position: absolute;
      right: 40px;
      bottom: max(40px, calc(var(--af-dock, 0px) + 24px));
      z-index: 30;
      box-sizing: border-box;
      width: min(560px, calc(100% - 80px));
      display: grid;
      grid-template-columns: 108px minmax(0, 1fr);
      gap: 6px 22px;
      align-items: center;
      padding: 20px 24px;
      border-radius: calc(var(--af-moment-radius) * 0.8);
      background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, var(--af-bg));
      border: var(--af-panel-border, 1px solid var(--af-line));
      box-shadow: var(--af-moment-shadow);
      color: var(--af-ink);
      touch-action: pan-y;
      animation: pip-in 0.75s var(--af-ease) backwards;
      --own: 48px;
    }
    .medge .dpic {
      height: 108px;
      border-radius: calc(var(--af-moment-radius) * 0.5);
    }
    .medge h2 {
      margin: 2px 0 0;
      font-size: 30px;
      line-height: 1.12;
      overflow-wrap: anywhere;
    }
    .medge .eye,
    .medge .dsub {
      font-size: calc(18px * var(--af-fs, 1));
    }
    .medge .dsub {
      margin-top: 4px;
      -webkit-line-clamp: 2;
    }
    .medge .dacts {
      grid-column: 1 / -1;
      margin-top: 10px;
      gap: 10px;
    }
    .medge .db {
      min-height: 52px;
      padding: 0 22px;
      font-size: calc(18px * var(--af-fs, 1));
    }
    .medge .dnote {
      min-height: 52px;
      font-size: calc(18px * var(--af-fs, 1));
    }
    .medge.leaving {
      animation: pip-out 0.4s var(--af-ease) forwards !important;
    }

    /* Nacheinander herein */
    .dm :is(.d1, .d2, .d3, .d4) {
      animation: dm-up 0.9s 0.26s var(--de) backwards;
    }
    .dm .d2 {
      animation-delay: 0.34s;
    }
    .dm .d3 {
      animation-delay: 0.46s;
    }
    .dm .d4 {
      animation-delay: 0.7s;
    }
    .dm .dart {
      animation: dm-art 1.1s 0.1s var(--de) backwards;
    }
    .dm.done :is(.d2, .d3) {
      animation-duration: 0.6s;
      animation-delay: 0s;
    }
    /* Hinaus: nichts zeichnet sich noch einmal */
    .leaving :is(.mart *, .d1, .d2, .d3, .d4, .dart, .dbits i, .dline rect) {
      animation: none !important;
    }
    /* Zeit um: die Bühne zieht sich in die kleine Erinnerung oben rechts zusammen */
    .dm.shrink.shrink.shrink.shrink.leaving {
      animation: dm-shrink 0.8s cubic-bezier(0.6, 0, 0.1, 1) forwards !important;
    }
    .dm.shrink .din {
      opacity: 0;
      transition: opacity 0.22s;
    }
    @keyframes dm-shrink {
      from {
        clip-path: inset(0 0 0 0 round 0);
      }
      82% {
        opacity: 1;
      }
      to {
        opacity: 0;
        clip-path: inset(var(--st, 3.5%) var(--sr, 3%) var(--sb, 91%) var(--sl, 74%) round 40px);
      }
    }
    @keyframes dm-up {
      from {
        opacity: 0;
        transform: translateY(22px);
      }
    }
    @keyframes dm-art {
      from {
        opacity: 0;
        transform: scale(0.94);
      }
    }
    @keyframes dm-run {
      0% {
        stroke-dashoffset: 1;
        opacity: 0;
      }
      15%,
      80% {
        opacity: 1;
      }
      100% {
        stroke-dashoffset: 0;
        opacity: 0;
      }
    }
    @keyframes dm-fall {
      from {
        transform: none;
      }
      to {
        transform: translateY(112cqh) rotate(var(--r));
      }
    }
    /* Stillmodus und E-Ink */
    .calm,
    .calm *,
    .calm.leaving {
      animation: none !important;
      transition: none !important;
    }
    .calm :is(.dbits, .dline) {
      display: none;
    }
    @media (prefers-reduced-motion: reduce) {
      .dm :is(.mart *, .d1, .d2, .d3, .d4, .dart),
      .medge :is(.mart *) {
        animation: none !important;
        transition: none !important;
      }
      .dbits,
      .dline {
        display: none;
      }
      .dm.shrink.shrink.shrink.shrink.leaving {
        animation: ov-out 0.2s linear forwards !important;
      }
    }
  `,
];
