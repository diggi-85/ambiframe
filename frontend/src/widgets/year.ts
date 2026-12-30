// Kachel „Unser Jahr als Bild“: je Tag ein Strich aus Wärme, Sonne und Strom (Zeichnung und Daten: ../year.ts)
import { css, html, nothing, svg, type PropertyValues } from "lit";
import { t } from "../i18n";
import { widgetStyles } from "../styles";
import { drawYear, loadYear, yearFacts, yearTitle, type YearData, type YearLook, type YearPart, type YearShape } from "../year";
import { AfTickingWidget, AfWidget, define } from "./base";

/** Einfarbige Stile (und nachts): Blau bis Rot fiele dort heraus – ohne eigene Wahl nehmen sie ihre eigenen Farben */
const OWN_COLORS = new Set(["papier", "eink", "terminal", "roehre", "nachtwache"]);
const RETRY_MS = 5 * 60e3;

/** Zeichenerklärung: Farbverlauf, Striche nach oben, Striche nach unten */
const KEYS: Record<YearPart, unknown> = {
  warmth: html`<i class="ramp"></i>`,
  sun: svg`<svg viewBox="0 0 22 16" aria-hidden="true"><path d="M2 16V9h4v7zm8 0V1h4v15zm8 0V6h4v10z"/></svg>`,
  power: svg`<svg class="down" viewBox="0 0 22 16" aria-hidden="true"><path d="M2 0v7h4V0zm8 0v15h4V0zm8 0v10h4V0z"/></svg>`,
};

/**
 * Optionen: label, span (last, rolling), shape (stripes, ring; sonst passend zur Kachel), parts [warmth, sun, power],
 * temperature, sun, power (eigene Sensoren; sonst aus dem Energie-Dashboard), colors (style, warmth), facts (records, false).
 */
class AfYear extends AfTickingWidget {
  static properties = { ...AfWidget.properties, data: { state: true }, failed: { state: true } };

  private data?: YearData;
  private failed = false;
  private asked = "";
  private askedAt = 0;
  private drawn: unknown[] = [];
  private box?: ResizeObserver;
  private again = 0;

  connectedCallback(): void {
    super.connectedCallback();
    if (typeof ResizeObserver === "undefined") return;
    this.box = new ResizeObserver(() => this.requestUpdate());
    this.box.observe(this);
  }
  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.box?.disconnect();
    clearTimeout(this.again);
    this.drawn = [];
  }

  private get shape(): YearShape {
    const own = this.options.shape;
    return own === "ring" || own === "stripes" ? own : this.offsetWidth && this.offsetWidth < this.offsetHeight * 1.25 ? "ring" : "stripes";
  }

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    if (!this.hass) return;
    // einmal je Tag und Auswahl; ging es schief, nach fünf Minuten noch einmal
    const o = this.options;
    const key = JSON.stringify([new Date(Date.now() - 15 * 60e3).toDateString(), o.span, o.parts, o.temperature, o.sun, o.power]);
    if (key === this.asked && !(this.failed && Date.now() - this.askedAt > RETRY_MS)) return;
    this.asked = key;
    this.askedAt = Date.now();
    loadYear(this.hass, o).then(
      (data) => key === this.asked && ((this.data = data), (this.failed = false)),
      () => key === this.asked && (this.failed = true),
    );
  }

  render() {
    const o = this.options;
    const d = this.data;
    const label = o.label === false ? nothing : html`<div class="label">${o.label ?? t("Unser Jahr")}</div>`;
    if (!d) return html`${label}${this.failed ? html`<p class="calm">${t("Die Statistik von Home Assistant ist gerade nicht erreichbar.")}</p>` : nothing}`;
    const facts = yearFacts(d, o.facts === "records", this.hass?.config?.unit_system?.temperature === "°F");
    if (!facts.length) return html`${label}<p class="calm">${t("Noch keine Werte. Wähl im Studio einen Temperatursensor oder richte in Home Assistant das Energie-Dashboard ein.")}</p>`;
    const shape = this.shape;
    this.setAttribute("shape", shape);
    this.toggleAttribute("wide", this.offsetWidth > this.offsetHeight * 1.25);
    const words = facts.map((f) => f.text).join(", ");
    return html`<header>
        <div>${label}${shape === "stripes" ? html`<b class="yr">${yearTitle(d)}</b>` : nothing}</div>
        ${o.facts === false || this.ctx?.far ? nothing : html`<ul>${facts.map((f) => html`<li>${KEYS[f.part]}<span>${f.text}</span></li>`)}</ul>`}
      </header>
      <div class="pic ${shape === "stripes" ? "chart-reveal" : "show"}"><canvas role="img" aria-label="${t("Unser Jahr")} ${yearTitle(d)}: ${words}"></canvas></div>`;
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    this.draw();
    // Der Akzent gleitet beim Stilwechsel zwei Sekunden lang (display-styles.ts), das Bild soll die fertige Farbe haben
    clearTimeout(this.again);
    this.again = window.setTimeout(() => this.draw(), 2200);
  }

  /** Nur neu, wenn sich Größe, Werte oder Aussehen geändert haben */
  private draw(): void {
    const canvas = this.renderRoot.querySelector("canvas");
    const d = this.data;
    if (!canvas || !d) return;
    const css = getComputedStyle(this);
    const get = (name: string, or: string) => css.getPropertyValue(name).trim() || or;
    const box = canvas.parentElement!;
    // echte Bildpunkte: Die Bühne ist skaliert, sonst wären die feinen Striche verwaschen
    const zoom = Math.min(3, ((this.getBoundingClientRect().width || 1) / (this.offsetWidth || 1)) * (window.devicePixelRatio || 1)) || 1;
    const [w, h] = [Math.round(box.clientWidth * zoom), Math.round(box.clientHeight * zoom)];
    if (w < 8 || h < 8) return;
    const colors = this.options.colors;
    const look: YearLook = {
      ink: get("--af-ink", "#fff"),
      faint: get("--af-ink-3", "#888"),
      accent: get("--af-accent", "#f4b14a"),
      sans: get("--af-sans", "sans-serif"),
      display: get("--af-display", "sans-serif"),
      weight: get("--af-clock-weight", "400"),
      own: colors === "style" || (colors !== "warmth" && (!!this.ctx?.night || OWN_COLORS.has(this.ctx?.theme ?? ""))),
      size: Math.max(17, Math.min(24, box.clientWidth / 46)) * (parseFloat(get("--af-fs", "1")) || 1) * zoom,
    };
    this.toggleAttribute("own", !!look.own);
    const shape = this.shape;
    const key = [d, w, h, shape, JSON.stringify(look)];
    if (key.every((v, i) => v === this.drawn[i])) return;
    this.drawn = key;
    const paint = () => {
      canvas.width = w; // leert ihn auch
      canvas.height = h;
      const g = canvas.getContext("2d");
      if (g) drawYear(g, w, h, d, look, shape);
    };
    paint();
    // Der Canvas wartet nicht auf Schriften
    void document.fonts?.load(`${look.weight} 40px ${look.display}`).then((f) => f.length && this.drawn === key && paint(), () => {});
  }

  static styles = [
    widgetStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        gap: calc(18px * var(--af-dense, 1));
        height: 100%;
      }
      header {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        justify-content: space-between;
        gap: 10px 40px;
      }
      .yr {
        display: block;
        font-family: var(--af-display);
        font-weight: var(--af-clock-weight, 400);
        font-size: calc(64px * var(--af-fs, 1));
        line-height: 1;
        letter-spacing: -0.02em;
        margin-top: 8px;
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-wrap: wrap;
        gap: 6px 32px;
      }
      li {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      li svg,
      .ramp {
        flex: none;
        width: 26px;
        height: 18px;
        fill: var(--af-ink-2);
      }
      li svg.down {
        opacity: 0.55;
      }
      .ramp {
        height: 12px;
        border-radius: 2px;
        background: linear-gradient(90deg, #4d7fae, #8ab5aa, #d9c674, #e2974a, #b83e2e);
      }
      :host([own]) .ramp {
        background: linear-gradient(90deg, var(--af-ink-3), var(--af-accent));
      }
      .pic {
        flex: 1;
        min-height: 0;
        overflow: hidden;
      }
      .pic.show {
        animation: af-show calc(1.4s * var(--af-tempo, 1)) ease both;
        animation-delay: var(--af-motion-wait);
      }
      canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
      .calm {
        margin: 0;
        font-size: calc(24px * var(--af-fs, 1));
        color: var(--af-ink-2);
        max-width: 34em;
      }
      /* Ring auf breiter Fläche: das Bild links, die Worte daneben */
      :host([shape="ring"][wide]) {
        flex-direction: row-reverse;
        align-items: center;
        gap: 40px;
      }
      :host([shape="ring"][wide]) .pic {
        align-self: stretch;
      }
      :host([shape="ring"][wide]) header {
        flex-direction: column;
        align-items: flex-start;
        gap: 22px;
        max-width: 34%;
      }
      :host([shape="ring"][wide]) ul {
        flex-direction: column;
        gap: 14px;
      }
    `,
  ];
}
define("af-year", AfYear);
