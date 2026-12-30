// Foto-Rätsel: „Welches Jahr war das?“ über einem eigenen Foto. Antippen löst auf, sonst tut es die Zeit.
import { css, html, LitElement, nothing } from "lit";
import { t } from "../i18n";
import type { Photo } from "../types";
import type { Grid } from "./grid";
import { photoCaption, type Busy, type Rect } from "./photo-layout";

export interface Quiz {
  kind: "year" | "place";
  answer: string;
  options: string[];
  /** Sekunden bis zur Auflösung */
  secs: number;
}

const apart = (a: Rect, b: Rect): boolean => a.left + a.width <= b.left || b.left + b.width <= a.left || a.top + a.height <= b.top || b.top + b.height <= a.top;

/** Freier Platz für die Frage: unten, sonst oben, notfalls schmaler; ist alles belegt, weichen ihr die Kacheln (blocked) */
export const quizSpot = (g: Grid, cells: Rect[], busy: Busy | undefined, kind: Quiz["kind"]): Rect & { align: "left" | "center" | "right"; top: number; low: boolean; blocked: boolean } => {
  const taken = busy?.w ? [...cells, { left: busy.left ? 0 : g.w - busy.w - g.padX, top: busy.top ? 0 : g.h - busy.h - g.padY, width: busy.w + g.padX, height: busy.h + g.padY }] : cells;
  const height = kind === "place" ? 270 : 220;
  const spot = (width: number, align: "left" | "center" | "right", low: boolean) => ({
    width,
    height,
    align,
    low,
    left: align === "left" ? g.padX : align === "right" ? g.w - g.padX - width : (g.w - width) / 2,
    top: low ? g.h - g.padY - height : g.padY,
  });
  const widths = [820, 600, 460].map((w) => Math.min(w, g.w - 2 * g.padX));
  for (const width of widths)
    for (const low of [true, false])
      for (const align of ["center", "left", "right"] as const) {
        const s = spot(width, align, low);
        if (taken.every((c) => apart(s, c))) return { ...s, blocked: false };
      }
  return { ...spot(widths[0], "center", true), blocked: true };
};

export class AfPhotoQuiz extends LitElement {
  static properties = {
    photo: { attribute: false },
    from: { attribute: false },
    still: { type: Boolean, reflect: true },
    solved: { type: Boolean, reflect: true },
    picked: { state: true },
  };

  photo?: Photo;
  /** performance.now(), ab dem die Seite zu sehen ist – erst dann läuft die Zeit */
  from?: number;
  still = false;
  solved = false;
  private picked?: string;
  private timer = 0;

  static styles = css`
    :host {
      position: absolute;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      gap: 22px;
      font-family: var(--af-sans);
      color: #fff;
    }
    /* weicher Schatten dahinter: auf hellen Fotos bleibt die Frage lesbar */
    :host {
      isolation: isolate;
    }
    :host::before {
      content: "";
      position: absolute;
      /* quer über das ganze Display, zum Rand hin dunkler */
      inset: -110px -3000px -160px;
      z-index: -1;
      pointer-events: none;
      background: linear-gradient(to top, rgb(0 0 0 / 0.62), rgb(0 0 0 / 0.36) 55%, transparent);
    }
    :host(.top)::before {
      inset: -160px -3000px -110px;
      background: linear-gradient(to bottom, rgb(0 0 0 / 0.62), rgb(0 0 0 / 0.36) 55%, transparent);
    }
    :host(.top) {
      justify-content: flex-start;
    }
    .q {
      font-family: var(--af-display, var(--af-sans));
      font-weight: var(--af-display-weight, 400);
      font-size: calc(54px * var(--af-fs, 1));
      line-height: 1.08;
      text-shadow: var(--af-photo-shadow, 0 2px 24px rgb(0 0 0 / 0.5));
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    :host([data-align="center"]) {
      text-align: center;
    }
    :host([data-align="center"]) .row {
      justify-content: center;
    }
    :host([data-align="right"]) {
      text-align: right;
    }
    :host([data-align="right"]) .row {
      justify-content: flex-end;
    }
    button {
      all: unset;
      box-sizing: border-box;
      min-width: 108px;
      padding: 14px 24px;
      text-align: center;
      font-size: calc(26px * var(--af-fs, 1));
      line-height: 1.2;
      font-variant-numeric: tabular-nums;
      cursor: pointer;
      border-radius: min(var(--af-card-radius, 24px), 32px);
      border: 1px solid rgb(255 255 255 / 0.34);
      background: rgb(12 14 16 / 0.42);
      backdrop-filter: blur(16px);
      transition: opacity 0.5s, background-color 0.5s, border-color 0.5s, color 0.5s, transform 0.15s;
    }
    button:active {
      transform: scale(0.96);
    }
    button:focus-visible {
      outline: 3px solid #fff;
      outline-offset: 3px;
    }
    :host([solved]) button {
      opacity: 0.42;
      cursor: default;
    }
    :host([solved]) button.right {
      opacity: 1;
      background: #fff;
      border-color: #fff;
      color: #14171a;
      font-weight: 600;
    }
    :host([solved]) button.wrong {
      opacity: 0.7;
      text-decoration: line-through;
    }
    /* Zeit bis zur Auflösung; danach steht an derselben Stelle, wann und wo es war */
    .foot {
      height: calc(30px * var(--af-fs, 1));
      font-size: calc(22px * var(--af-fs, 1));
      line-height: calc(30px * var(--af-fs, 1));
      text-shadow: var(--af-photo-shadow, 0 2px 24px rgb(0 0 0 / 0.5));
    }
    .time {
      display: block;
      width: 220px;
      height: 3px;
      border-radius: 2px;
      background: rgb(255 255 255 / 0.28);
      overflow: hidden;
    }
    :host([data-align="center"]) .time {
      margin: 0 auto;
    }
    :host([data-align="right"]) .time {
      margin-left: auto;
    }
    .time i {
      display: block;
      height: 100%;
      background: #fff;
      transform-origin: left;
      animation: run var(--secs) linear var(--wait) both;
    }
    .said {
      animation: said 0.6s ease both;
    }
    @keyframes run {
      to {
        transform: scaleX(0);
      }
    }
    @keyframes said {
      from {
        opacity: 0;
      }
    }
    :host([still]) :is(.time, .time i, .said, button) {
      animation: none;
      transition: none;
    }
    :host([still]) .time {
      display: none;
    }
    @media (prefers-reduced-motion: reduce) {
      .time {
        display: none !important;
      }
      .said,
      button {
        animation: none;
        transition: none;
      }
    }
  `;

  private get wait(): number {
    return Math.max(0, (this.from ?? 0) - performance.now());
  }

  connectedCallback(): void {
    super.connectedCallback();
    if (!this.solved && this.photo?.quiz) this.timer = window.setTimeout(() => this.solve(), this.wait + this.photo.quiz.secs * 1000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this.timer);
  }

  /** Antwort – oder ohne eine: die Zeit ist um. true = es war noch offen */
  solve(picked?: string): boolean {
    if (this.solved) return false;
    clearTimeout(this.timer);
    this.picked = picked;
    this.solved = true;
    return true;
  }

  render() {
    const q = this.photo?.quiz;
    if (!q) return nothing;
    const c = photoCaption(this.photo!);
    const title = !this.solved ? (q.kind === "year" ? t("Welches Jahr war das?") : t("Wo war das?")) : this.picked === q.answer ? t("Richtig!") : q.kind === "year" ? t("Das war {n}", { n: q.answer }) : q.answer;
    return html`<div class="q" role="status">${title}</div>
      <div class="row">
        ${q.options.map((o) => html`<button data-guess=${o} class=${!this.solved ? "" : o === q.answer ? "right" : o === this.picked ? "wrong" : ""} ?disabled=${this.solved}>${o}</button>`)}
      </div>
      <div class="foot num">
        ${this.solved ? html`<span class="said">${[c?.title, c?.sub].filter((x) => x && x !== title).join(" · ")}</span>` : html`<span class="time" style="--secs:${q.secs}s;--wait:${Math.round(this.wait)}ms"><i></i></span>`}
      </div>`;
  }
}
if (!customElements.get("af-photo-quiz")) customElements.define("af-photo-quiz", AfPhotoQuiz);
