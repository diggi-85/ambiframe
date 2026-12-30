// „Unser Jahr als Bild“ zum Drucken: dieselbe Zeichnung wie die Kachel auf A3, mit Überschrift und den Schriften des Stils
import { LitElement, css, html, nothing } from "lit";
import { t } from "../i18n";
import { saveBlob } from "../share";
import { THEME_DEFS } from "../styles";
import type { Hass } from "../types";
import { define } from "../widgets/base";
import { drawYear, loadYear, yearFacts, yearTitle, type YearData, type YearLook, type YearShape } from "../year";

/** A3 mit 10 Bildpunkten je Millimeter (254 dpi) – darüber macht Safari auf dem iPad nicht mehr mit */
const A3 = [2970, 4200] as const;
const PAPER = {
  light: { bg: "#fbf8f2", ink: "#26221c", faint: "#8a8274" },
  dark: { bg: "#14161a", ink: "#f4f0e7", faint: "#8d919a" },
};
type Paper = keyof typeof PAPER;

export const posterSize = (shape: YearShape): [number, number] => (shape === "ring" ? [A3[0], A3[1]] : [A3[1], A3[0]]);

/** Schrift so groß wie möglich, höchstens `size` */
const fitText = (g: CanvasRenderingContext2D, text: string, font: (px: number) => string, size: number, width: number): void => {
  g.font = font(size);
  const w = g.measureText(text).width;
  if (w > width) g.font = font((size * width) / w);
};

export const drawPoster = (g: CanvasRenderingContext2D, d: YearData, o: { shape: YearShape; paper: Paper; title: string; facts: string[]; look: Omit<YearLook, "ink" | "faint" | "size"> }): void => {
  const [w, h] = posterSize(o.shape);
  const { bg, ink, faint } = PAPER[o.paper];
  const m = 260;
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  const ring = o.shape === "ring";
  const [top, height] = ring ? [m * 1.7, w - 2 * m] : [m, h * 0.62];
  g.save();
  g.translate(m, top);
  drawYear(g, w - 2 * m, height, d, { ...o.look, ink, faint, size: 54 }, o.shape);
  g.restore();
  const side = [d.values.warmth && t("Farbe: Wärme"), d.values.sun && (ring ? t("nach außen: Sonne") : t("nach oben: Sonne")), d.values.power && (ring ? t("nach innen: Strom") : t("nach unten: Strom"))];
  const lines: [string, number, string, string, string][] = [
    [ring ? o.title : `${o.title} ${yearTitle(d)}`, ring ? 230 : 210, ink, o.look.display, o.look.weight],
    [o.facts.join("   ·   "), 62, ink, o.look.sans, "400"],
    [[t("Jeder Strich ist ein Tag"), ...side.filter(Boolean)].join("   ·   "), 46, faint, o.look.sans, "400"],
  ];
  g.textAlign = ring ? "center" : "left";
  g.textBaseline = "alphabetic";
  let y = top + height + (ring ? 480 : 360);
  for (const [text, size, color, family, weight] of lines) {
    g.fillStyle = color;
    fitText(g, text, (px) => `${weight} ${px}px ${family}`, size, w - 2 * m);
    g.fillText(text, ring ? w / 2 : m, y);
    y += size > 100 ? 190 : 120;
  }
};

class AfYearPoster extends LitElement {
  static properties = { theme: {}, hass: { attribute: false }, options: { attribute: false }, data: { state: true }, title_: { state: true }, paper: { state: true }, shape: { state: true }, error: { state: true }, busy: { state: true } };

  /** Stil, dessen Schriften und Akzent das Poster bekommt */
  theme?: string;
  hass?: Hass;
  options: Record<string, any> = {};
  private data?: YearData;
  private title_ = "";
  private paper: Paper = "light";
  private shape?: YearShape;
  private error = false;
  private busy = false;
  private asked = "";

  protected willUpdate(): void {
    const { span, parts, temperature, sun, power } = this.options;
    const key = JSON.stringify([span, parts, temperature, sun, power]);
    if (!this.hass || key === this.asked) return;
    this.asked = key;
    loadYear(this.hass, this.options).then(
      (d) => key === this.asked && ((this.data = d), (this.error = false)),
      () => key === this.asked && (this.error = true),
    );
  }

  private get form(): YearShape {
    return this.shape ?? (this.options.shape === "stripes" ? "stripes" : "ring");
  }

  private paint(canvas: HTMLCanvasElement, width: number): void {
    const [w, h] = posterSize(this.form);
    canvas.width = width;
    canvas.height = Math.round((width * h) / w);
    const g = canvas.getContext("2d");
    const d = this.data;
    if (!g || !d) return;
    g.scale(width / w, width / w);
    const def = THEME_DEFS.find((x) => x.id === this.theme) ?? THEME_DEFS[0];
    drawPoster(g, d, {
      shape: this.form,
      paper: this.paper,
      title: this.title_.trim() || t("Unser Jahr"),
      facts: yearFacts(d, this.options.facts === "records", this.hass?.config?.unit_system?.temperature === "°F").map((f) => f.text),
      look: { accent: def[this.paper].accent, display: def.shared.display, sans: def.shared.sans, weight: def.shared["clock-weight"] ?? "400", own: this.options.colors === "style" },
    });
  }

  protected updated(): void {
    const canvas = this.renderRoot.querySelector("canvas");
    if (!canvas || !this.data) return;
    const def = THEME_DEFS.find((x) => x.id === this.theme) ?? THEME_DEFS[0];
    this.paint(canvas, 560);
    void document.fonts?.load(`${def.shared["clock-weight"] ?? "400"} 40px ${def.shared.display}`).then((f) => f.length && this.paint(canvas, 560), () => {});
  }

  private async save(): Promise<void> {
    this.busy = true;
    try {
      const canvas = document.createElement("canvas");
      this.paint(canvas, posterSize(this.form)[0]);
      const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/png"));
      canvas.width = 0; // gibt den Speicher gleich frei
      if (blob) saveBlob(`ambiframe-${yearTitle(this.data!).replace("/", "-")}.png`, blob);
      this.error = !blob;
    } finally {
      this.busy = false;
    }
  }

  render() {
    if (this.error) return html`<p>${t("Die Statistik von Home Assistant ist gerade nicht erreichbar.")}</p>`;
    if (!this.data) return nothing;
    if (!yearFacts(this.data, false, false).length) return html`<p>${t("Sobald es Werte gibt, kannst du das Bild hier als Poster speichern.")}</p>`;
    const pick = <T extends string>(label: string, value: T, all: [T, string][], set: (v: T) => void) =>
      html`<label><span>${label}</span><select @change=${(e: Event) => set((e.target as HTMLSelectElement).value as T)}>${all.map(([v, text]) => html`<option value=${v} ?selected=${v === value}>${text}</option>`)}</select></label>`;
    return html`<canvas role="img" aria-label=${t("Vorschau des Posters")}></canvas>
      <div class="set">
        <label><span>${t("Überschrift")}</span><input maxlength="60" .value=${this.title_} placeholder=${t("Unser Jahr")} @input=${(e: Event) => (this.title_ = (e.target as HTMLInputElement).value)} /></label>
        ${pick<YearShape>(t("Form"), this.form, [["ring", t("Ring, hochkant")], ["stripes", t("Streifen, quer")]], (v) => (this.shape = v))}
        ${pick<Paper>(t("Papier"), this.paper, [["light", t("hell")], ["dark", t("dunkel")]], (v) => (this.paper = v))}
        <button ?disabled=${this.busy} @click=${() => void this.save()}>${t("Poster speichern (A3)")}</button>
      </div>`;
  }

  static styles = css`
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      align-items: flex-start;
    }
    canvas {
      width: min(240px, 100%);
      border-radius: 4px;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2), 0 8px 24px rgba(0, 0, 0, 0.16);
    }
    .set {
      flex: 1 1 200px;
      display: grid;
      gap: 12px;
    }
    label {
      display: grid;
      gap: 4px;
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    input,
    select,
    button {
      font: inherit;
      font-size: 15px;
      color: var(--primary-text-color);
      background: var(--secondary-background-color, color-mix(in srgb, currentColor 5%, transparent));
      border: 1px solid var(--divider-color, color-mix(in srgb, currentColor 16%, transparent));
      border-radius: 10px;
      padding: 9px 11px;
      min-height: 40px;
      min-width: 0;
      width: 100%;
      box-sizing: border-box;
    }
    button {
      cursor: pointer;
    }
    button:disabled {
      opacity: 0.6;
    }
    :is(input, select, button):focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    p {
      margin: 0;
      font-size: 14px;
      color: var(--secondary-text-color);
    }
  `;
}
define("af-year-poster", AfYearPoster);
