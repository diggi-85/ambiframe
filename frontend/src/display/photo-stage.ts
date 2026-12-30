// Bühne für die Inszenierungen des Bilderrahmens (Ablauf: photo-scenes.ts). Bewegt werden nur transform und opacity, damit es auch auf Tablets flüssig bleibt.
import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { repeat } from "lit/directives/repeat.js";
import { t } from "../i18n";
import type { Photo } from "../types";
import { cssUrl } from "../util";
import { loadLuma, lumaOf } from "./cover";
import { kenBurns, photoCaption, tintStyles, type Rect } from "./photo-layout";
import { aspectOf, details, isTall, livePlan, liveState, lookAt, pingPong, stepSecs, storyImage, type LivePlan, type Pace } from "./photo-scenes";

/** Wozu Ort und Datum gehören: at = Foto im Blick, of = nur dieses, alle zusammen oder nichts (der Titel sagt es schon) */
export interface StageView {
  at: number;
  of: "one" | "all" | "none";
}

/** Abzüge auf dem Tisch: Versatz (Anteil der Fläche) und Drehung */
const LAY = [[-0.13, -0.05, -5], [0.12, 0.03, 4], [-0.04, 0.05, -1.5], [0.15, -0.06, 6], [-0.16, 0.04, 3], [0.03, -0.03, -3]];
const HANG = [0.88, 0.74, 0.8];
const FRAMES = ["black", "wood", "white"];
const differs = (a: unknown, b: unknown): boolean => JSON.stringify(a) !== JSON.stringify(b);

export class AfPhotoStage extends LitElement {
  static properties = {
    photo: { attribute: false },
    area: { attribute: false, hasChanged: differs },
    size: { attribute: false, hasChanged: differs },
    from: { attribute: false },
    pace: {},
    frame: {},
    motion: {},
    tint: {},
    headed: { type: Boolean },
    still: { type: Boolean, reflect: true },
    calm: { type: Boolean, reflect: true },
    step: { state: true },
  };

  /** Erstes Foto mit scene, secs und den weiteren in more – bleibt dasselbe Objekt, solange die Seite steht */
  photo?: Photo;
  /** Fläche der Bilder über der Zeile mit Uhr und Infos */
  area: Rect = { left: 0, top: 0, width: 1280, height: 800 };
  size = { w: 1280, h: 800 };
  /** performance.now(), ab dem die Seite weitgehend zu sehen ist – erst dann läuft der Takt */
  from?: number;
  pace?: Pace;
  frame?: string;
  /** Ken Burns: off, soft, normal, strong; calm = weder Zoomen noch Schweben */
  motion?: string;
  calm = false;
  tint?: string;
  /** In der Mitte ist Platz für den Titel einer Geschichte */
  headed = false;
  /** Standbild: E-Ink, nachts, Vorschaubild, „weniger Bewegung“ */
  still = false;
  private step = 0;
  private timer = 0;
  private photos: Photo[] = [];
  /** Hält die Bilder im Speicher: signierte Adressen laufen ab, eine angehaltene Seite zeigt sie trotzdem weiter */
  protected held: HTMLImageElement[] = [];
  private plan?: LivePlan & { wide: boolean };

  /** Titel „Juist · 12. Mai 2024 · 5 Fotos“, wenn alle Bilder vom selben Tag sind */
  private get heading() {
    if (this.photo?.scene !== "story" || !this.headed || this.still || !this.photo.taken || this.photos.some((p) => p.taken !== this.photo!.taken)) return undefined;
    return photoCaption(this.photo);
  }

  private get beat(): number {
    return stepSecs(this.photo!.scene!, this.photo!.secs ?? 45, this.photos.length, this.pace, !!this.heading);
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.run();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this.timer);
  }

  private run(): void {
    clearTimeout(this.timer);
    if (!this.photo?.scene || this.still || !this.isConnected || (this.photos.length < 2 && this.photo.scene !== "journey")) return;
    const tick = () => {
      this.step++;
      this.timer = window.setTimeout(tick, this.beat * 1000);
    };
    this.timer = window.setTimeout(tick, this.beat * 1000 + Math.max(0, (this.from ?? 0) - performance.now()));
  }

  protected willUpdate(changed: PropertyValues<this>): void {
    const { photo } = this;
    if (changed.has("photo")) {
      this.photos = photo ? [photo, ...(photo.more ?? [])] : [];
      this.held = this.photos.map((p) => Object.assign(new Image(), { src: p.url }));
      this.step = 0;
      this.plan = undefined;
      if (photo?.scene === "journey" && lumaOf(photo.url) === undefined) void loadLuma(photo.url).then(() => this.requestUpdate());
    }
    if (changed.has("photo") || changed.has("still") || changed.has("pace")) this.run();
    const wide = this.area.width >= this.area.height;
    // Kommt oder geht die Musik, ändert sich nur die Größe – die Aufteilung bleibt, sonst sprängen die Bilder
    if (photo?.scene === "live" && this.plan?.wide !== wide) this.plan = { ...livePlan(this.photos, this.area.width, this.area.height), wide };
  }

  private get view(): StageView {
    const n = this.photos.length;
    switch (this.photo?.scene) {
      case "live": {
        const now = liveState(this.photos, this.plan!.tall, this.step);
        const old = this.step ? liveState(this.photos, this.plan!.tall, this.step - 1) : now;
        return { at: Math.max(0, now.find((x, i) => x !== old[i]) ?? 0), of: "all" };
      }
      case "gallery":
        return { at: pingPong(this.step, n), of: "one" };
      case "prints":
        return { at: this.lastPrint % n, of: "one" };
      case "story":
        return { at: storyImage(this.step, n, this.heading ? 1 : 0) % n, of: this.heading ? "none" : "one" };
      default:
        return { at: this.step % n, of: "one" };
    }
  }

  private sent = "";
  protected updated(): void {
    if (!this.photo?.scene) return;
    const view = this.view;
    const key = JSON.stringify(view);
    if (key === this.sent) return;
    this.sent = key;
    this.dispatchEvent(new CustomEvent<StageView>("af-photo", { detail: view }));
  }

  private toned() {
    return this.tint === "accent" || this.tint === "duotone" ? html`<div class="tint ${this.tint}"><i></i><i></i><i></i></div>` : nothing;
  }

  /** Bild füllt sein Feld; bei Hochkant-Fotos oben etwas mehr behalten – dort sind die Gesichter */
  private img(p: Photo, cls = "", motion = this.motion) {
    return html`<i class="ph ${cls}" style="background-image:${cssUrl(p.url)};${isTall(p) ? "background-position:50% 30%;" : ""}${kenBurns(p.url, motion)}"></i>`;
  }

  /** Das ganze Foto, höchstens w×h groß */
  private fit(p: Photo, w: number, h: number): { width: number; height: number } {
    const width = Math.min(w, h * aspectOf(p));
    return { width, height: width / aspectOf(p) };
  }

  /** Dieses und das vorige Bild übereinander: das neue blendet darüber ein, das alte bleibt so lange stehen */
  private pair(at: number, tpl: (at: number) => unknown) {
    return repeat(at ? [at - 1, at] : [at], (s) => s, (s) => html`<div class="shot ${s && s === at ? "in" : ""}">${tpl(s)}</div>`);
  }

  /** Weichgezeichnete Vergrößerung dahinter: klein gerechnet und hochgezogen, so kostet die Unschärfe kaum etwas */
  private back(p: Photo) {
    return html`<div class="back" style="background-image:${cssUrl(p.url)}"></div><div class="veil"></div>`;
  }

  private live() {
    const { left, top, width, height } = this.area;
    const tall = this.plan!.tall;
    const now = liveState(this.photos, tall, this.step);
    const before = this.step ? liveState(this.photos, tall, this.step - 1) : now;
    // mehrere bewegte Bilder nebeneinander: höchstens sanft
    const motion = this.motion === "off" ? "off" : "soft";
    return this.plan!.at(width, height).map(
      (r, i) => html`<div class="cell" style="left:${left + r.left}px;top:${top + r.top}px;width:${r.width}px;height:${r.height}px">
        ${repeat([...new Set([before[i], now[i]])], (x) => x, (x) => this.img(this.photos[x], before[i] !== now[i] && x === now[i] ? "in" : "", motion))}${this.toned()}
      </div>`,
    );
  }

  private gallery() {
    const { left, top, width, height } = this.area;
    const at = pingPong(this.step, this.photos.length);
    const mid = top + height / 2;
    let x = 0;
    const pics = this.photos.map((p, i) => {
      const r = { ...this.fit(p, width * 0.62, height * HANG[i % 3]), x };
      x += r.width + Math.max(110, width * 0.13);
      return r;
    });
    return html`<div class="floor" style="top:${top + height + 14}px"></div>
      <div class="wall" style="transform:translateX(${left + width / 2 - pics[at].x - pics[at].width / 2}px);--t:${Math.min(5, this.beat * 0.55)}s">
        ${pics.map((r, i) =>
          // weit entfernte Bilder nicht zeichnen – sie kämen nur in den Speicher
          Math.abs(i - at) > 2
            ? nothing
            : html`<b class=${i === at ? "on" : ""} style="left:${r.x + r.width / 2}px;top:${mid}px;width:${r.width * 1.7}px;height:${height * 1.25}px"></b>
                <div class="hung fr-${this.frame === "mix" ? FRAMES[i % 3] : (this.frame ?? "black")}" style="left:${r.x}px;top:${mid - r.height / 2}px;width:${r.width}px;height:${r.height}px">${this.img(this.photos[i], "", "off")}${this.toned()}</div>`,
        )}
      </div>`;
  }

  private get lastPrint(): number {
    return this.still ? Math.min(3, this.photos.length - 1) : this.step + 1;
  }

  private prints() {
    const { left, top, width, height } = this.area;
    const last = this.lastPrint;
    const from = Math.max(0, last - 4);
    return repeat(
      Array.from({ length: last - from + 1 }, (_, k) => from + k),
      (i) => i,
      (i) => {
        const p = this.photos[i % this.photos.length];
        const f = this.fit(p, width * 0.56, height * 0.66); // gedreht braucht ein Abzug rund ein Fünftel mehr Höhe
        const [dx, dy, r] = LAY[i % LAY.length];
        const [w, h] = [f.width + 32, f.height + 62];
        return html`<div
          class="print ${i === last ? "" : "under"} ${i === last && i > 1 ? "drop" : ""}"
          style="left:${left + (width - w) / 2 + dx * width}px;top:${top + (height - h) / 2 + dy * height}px;width:${w}px;height:${h}px;--r:${r}deg;--x:${dx * 0.6 * width}px"
        >${this.img(p, "", "off")}${this.toned()}</div>`;
      },
    );
  }

  private float() {
    const { left, top, width, height } = this.area;
    return html`${this.pair(this.step, (s) => {
      const p = this.photos[s % this.photos.length];
      const f = this.fit(p, width * 0.86, height * 0.94);
      return html`${this.back(p)}<div class="front" style="left:${left + (width - f.width) / 2}px;top:${top + (height - f.height) / 2}px;width:${f.width}px;height:${f.height}px">${this.img(p, "", "off")}</div>`;
    })}${this.toned()}`;
  }

  private journey() {
    const p = this.photo!;
    const { w, h } = this.size;
    const bw = Math.max(w, h * aspectOf(p));
    const bh = bw / aspectOf(p);
    // nur so nah heran, wie das Foto scharf bleibt
    const near = Math.max(1.4, Math.min(2.1, ((p.w ?? 2400) / bw) * 1.3));
    const [a, b] = details(lumaOf(p.url));
    // ragt das Foto weit über das Display hinaus, beginnt der Blick oben und endet unten
    const far = bh > h * 1.25 ? [0, 1] : [0.5];
    const stops = [[0.5, far[0], 1.02], [a.x, a.y, near], [b.x, b.y, near * 0.9], ...far.slice(1).map((y) => [0.5, y, 1.02])];
    const [x, y, z] = stops[this.still ? 0 : this.step % stops.length];
    return html`<i class="ph trip" style="background-image:${cssUrl(p.url)};width:${bw}px;height:${bh}px;transform:${lookAt(x, y, z, bw, bh, w, h)};--t:${this.beat * 0.72}s"></i>${this.toned()}`;
  }

  private story() {
    const n = this.photos.length;
    const title = this.heading;
    const lead = title ? 1 : 0;
    const s = this.step % (n + lead);
    const { w, h } = this.size;
    return html`${this.pair(storyImage(this.step, n, lead), (i) => {
        const p = this.photos[i % n];
        if (aspectOf(p) > (w / h) * 0.72) return this.img(p, "full");
        const f = this.fit(p, w, h);
        return html`${this.back(p)}<div class="front plain" style="left:${(w - f.width) / 2}px;top:${(h - f.height) / 2}px;width:${f.width}px;height:${f.height}px">${this.img(p)}</div>`;
      })}${this.toned()}
      ${this.still || n < 2 ? nothing : html`<div class="bars" aria-hidden="true">${this.photos.map((_, i) => html`<b class=${i <= s - lead ? "done" : ""}></b>`)}</div>`}
      ${title ? html`<div class="title ${s ? "" : "on"}"><span>${title.title}</span><small>${[title.sub, t("{n} Fotos", { n })].filter(Boolean).join(" · ")}</small></div>` : nothing}`;
  }

  render() {
    const scene = this.photo?.scene;
    return scene ? html`<div class="stage ${scene}" style="width:${this.size.w}px;height:${this.size.h}px">${this[scene]()}</div>` : nothing;
  }

  static styles = [
    tintStyles,
    css`
      :host {
        position: absolute;
        inset: 0;
        display: block;
        overflow: hidden;
      }
      .stage {
        position: relative;
        overflow: hidden;
      }
      .stage > *,
      .wall > *,
      .shot > *,
      .ph {
        position: absolute;
        box-sizing: border-box;
      }
      .shot,
      .ph {
        inset: 0;
      }
      .ph {
        background: #0a0a0a center / cover no-repeat;
        animation: var(--af-photo-motion, stage-kb 70s linear both);
      }
      @keyframes stage-kb {
        from {
          transform: var(--kb-a);
        }
        to {
          transform: var(--kb-b);
        }
      }

      /* Lebende Collage */
      .cell {
        overflow: hidden;
        border-radius: calc(var(--af-moment-radius, 14px) * 0.5);
        box-shadow: 0 16px 36px rgba(0, 0, 0, 0.2);
        transition: left 0.9s, top 0.9s, width 0.9s, height 0.9s;
        transition-timing-function: cubic-bezier(0.22, 0.8, 0.24, 1);
      }
      .cell > .in {
        animation: unveil 2.2s cubic-bezier(0.3, 0.7, 0.2, 1) both, var(--af-photo-motion, stage-kb 70s linear both);
      }
      @keyframes unveil {
        from {
          opacity: 0;
          clip-path: inset(0 0 100% 0);
        }
        to {
          opacity: 1;
          clip-path: inset(0);
        }
      }

      /* Galeriefahrt: Wand und Boden in den Farben des Stils */
      .floor {
        left: 0;
        right: 0;
        bottom: 0;
        background: color-mix(in srgb, var(--af-ink) 5%, transparent);
        border-top: 1px solid color-mix(in srgb, var(--af-ink) 14%, transparent);
      }
      .wall {
        left: 0;
        top: 0;
        height: 100%;
        transition: transform var(--t) cubic-bezier(0.5, 0, 0.2, 1);
      }
      .wall > b {
        transform: translate(-50%, -56%);
        background: radial-gradient(closest-side, rgba(255, 243, 214, 0.3), transparent);
        opacity: 0.35;
        transition: opacity 2.5s ease;
      }
      .wall > b.on {
        opacity: 1;
      }
      .hung {
        --rim: #24201b;
        box-shadow: 0 0 0 14px #f6f3ec, 0 0 0 22px var(--rim), 0 34px 50px 10px rgba(0, 0, 0, 0.3);
      }
      .hung::after {
        content: "";
        position: absolute;
        inset: 0;
        box-shadow: inset 0 2px 7px rgba(0, 0, 0, 0.4);
      }
      .hung.fr-wood {
        --rim: #8b6239;
      }
      .hung.fr-white {
        --rim: #fffdf8;
      }
      .hung.fr-polaroid {
        box-shadow: 0 0 0 12px #faf8f3, 0 22px 0 12px #faf8f3, 0 34px 50px 10px rgba(0, 0, 0, 0.3);
      }
      .hung.fr-none {
        box-shadow: 0 34px 50px rgba(0, 0, 0, 0.34);
      }

      /* Abzüge auf dem Tisch */
      .stage.prints {
        background: radial-gradient(circle at 34% 24%, transparent 20%, color-mix(in srgb, var(--af-ink) 9%, transparent));
      }
      .print {
        background: #fbf8f1;
        transform: rotate(var(--r));
        box-shadow: 0 18px 30px rgba(0, 0, 0, 0.34);
      }
      .print > .ph,
      .print > .tint {
        inset: 16px 16px 46px;
      }
      .print::after {
        content: "";
        position: absolute;
        inset: 0;
        background: #14110c;
        opacity: 0;
        transition: opacity 1.6s ease;
      }
      .print.under::after {
        opacity: 0.3;
      }
      .print.drop {
        animation: drop 1.6s cubic-bezier(0.2, 0.8, 0.25, 1) backwards;
      }
      @keyframes drop {
        from {
          opacity: 0;
          transform: translate(var(--x), -46%) rotate(calc(var(--r) * -2.5)) scale(1.14);
        }
      }

      /* Schwebendes Foto, Geschichte */
      .shot.in {
        animation: appear 2.2s ease both;
      }
      @keyframes appear {
        from {
          opacity: 0;
        }
      }
      .back {
        left: -4%;
        top: -4%;
        width: 13.5%;
        height: 13.5%;
        transform: scale(8);
        transform-origin: 0 0;
        background: center / cover no-repeat;
        filter: blur(6px) brightness(0.62) saturate(1.15);
      }
      .veil {
        inset: 0;
        background: linear-gradient(to top, rgba(0, 0, 0, 0.5), transparent 46%);
      }
      .front {
        overflow: hidden;
        border-radius: calc(var(--af-moment-radius, 14px) * 0.7);
        box-shadow: 0 44px 80px rgba(0, 0, 0, 0.5);
        animation: hover 16s ease-in-out infinite alternate;
      }
      .front.plain {
        border-radius: 0;
        box-shadow: none;
        animation: none;
      }
      :host([calm]) .front {
        animation: none;
      }
      @keyframes hover {
        from {
          transform: translate(8px, 5px);
        }
        to {
          transform: translate(-8px, -5px);
        }
      }

      /* Detailreise */
      .stage > .trip {
        inset: 0 auto auto 0;
        transform-origin: 0 0;
        animation: none;
        transition: transform var(--t) cubic-bezier(0.45, 0, 0.25, 1);
      }

      /* Eine Geschichte */
      .stage.story::after {
        content: "";
        position: absolute;
        inset: 0 0 auto;
        height: 130px;
        background: linear-gradient(rgba(0, 0, 0, 0.38), transparent);
      }
      .stage > .bars {
        z-index: 1;
        left: 56px;
        right: 56px;
        top: 34px;
        display: flex;
        gap: 8px;
      }
      .bars b {
        flex: 1;
        height: 4px;
        border-radius: 4px;
        background: linear-gradient(#fff, #fff) 0 0 / 0 100% no-repeat rgba(255, 255, 255, 0.32);
        box-shadow: 0 0 6px rgba(0, 0, 0, 0.25);
      }
      .bars b.done {
        background-size: 100% 100%;
        transition: background-size 1.4s ease;
      }
      .stage > .title {
        inset: 0;
        display: grid;
        place-content: center;
        justify-items: center;
        gap: 14px;
        padding: 0 8%;
        text-align: center;
        color: #fff;
        background: rgba(0, 0, 0, 0.42);
        font-family: var(--af-display, var(--af-sans));
        font-variation-settings: var(--af-display-axes, normal);
        font-weight: var(--af-clock-weight, 300);
        font-size: calc(92px * var(--af-fs, 1));
        line-height: 1.05;
        opacity: 0;
        transition: opacity 1.6s ease;
      }
      .title.on {
        opacity: 1;
      }
      .title small {
        font-family: var(--af-sans);
        font-weight: 400;
        font-size: calc(28px * var(--af-fs, 1));
        line-height: 1.3;
      }

      :host([still]) *,
      :host([still]) *::after {
        animation: none !important;
        transition: none !important;
      }
    `,
  ];
}

if (!customElements.get("af-photo-stage")) customElements.define("af-photo-stage", AfPhotoStage);
