// Uhr, Datum, Text
import { lang, locale, t } from "../i18n";
import { css, html, nothing } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { anyIcon } from "../icons";
import { markdown, markdownStyles } from "../markdown";
import { alignStyles, widgetStyles } from "../styles";
import { TemplateWatch } from "../template";
import { fmtDate, fmtTime } from "../util";
import "./clocks";
import { AfTickingWidget, AfWidget, define } from "./base";

const COLORS: Record<string, string> = {
  ink: "var(--af-ink)",
  muted: "var(--af-ink-2)",
  faint: "var(--af-ink-3)",
  accent: "var(--af-accent)",
};
const color = (name: unknown, fallback: string): string => COLORS[String(name)] ?? (name ? String(name) : fallback);

/**
 * Uhr. Optionen: size (auto | small), seconds (bool), font (display | sans), color.
 * „auto“ füllt die Rasterzelle – je größer das Widget, desto größer die Uhr.
 */
class AfClock extends AfTickingWidget {
  static styles = [
    widgetStyles,
    alignStyles,
    css`
      :host {
        container-type: size;
      }
      .clock {
        line-height: 0.86;
        white-space: nowrap;
        /* breite Schriften (LED-Punkte, Monospace) setzen --af-wide kleiner, sonst ragt die Uhr aus der Kachel */
        font-size: min(110cqh, calc(35cqw * var(--af-wide, 1)));
      }
      .clock.small {
        font-size: calc(22px * var(--af-fs, 1));
        line-height: 1;
        color: var(--af-ink-2);
      }
      /* klein nicht so dünn wie die große Uhr, sonst kaum lesbar */
      .clock.small.display {
        font-weight: max(var(--af-clock-weight), 400);
        letter-spacing: 0;
      }
      af-flap {
        font-size: min(70cqh, 21cqw);
      }
      .col {
        color: var(--af-colon, inherit);
        opacity: var(--af-colon-opacity, 0.55);
        margin: 0 0.02em;
        animation: af-tick 4s ease-in-out infinite;
        animation-play-state: var(--af-live, paused);
      }
      @keyframes af-tick {
        50% {
          opacity: calc(var(--af-colon-opacity, 0.55) * 0.62);
        }
      }
      /* klein und grau wäre er sonst kurz ganz weg */
      .clock.small .col {
        animation: none;
      }
      /* neue Minute: die geänderte Ziffer kommt weich von unten */
      .turn {
        display: inline-block;
        animation: af-turn 0.9s cubic-bezier(0.22, 0.8, 0.24, 1) both;
      }
      @keyframes af-turn {
        from {
          opacity: 0;
          transform: translateY(0.16em);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .col,
        .turn {
          animation: none;
        }
      }
    `,
  ];

  /** Zuletzt gezeigte Uhrzeit – für die weiche neue Minute */
  private lastTime = "";
  private shownTime = "";
  private digits(text: string, at: number, before: string) {
    if (this.ctx?.motion?.idle !== "live" || this.ctx?.still || before.length < at + text.length) return text;
    return [...text].map((c, i) => (c === before[at + i] ? c : keyed(c, html`<span class="turn">${c}</span>`)));
  }

  private secTimer?: number;

  connectedCallback(): void {
    super.connectedCallback();
    if (this.options.seconds) this.secTimer = window.setInterval(() => this.requestUpdate(), 1000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.secTimer);
  }

  render() {
    const now = this.now;
    const [h, m] = fmtTime(now).split(":");
    const small = this.options.size === "small";
    // Auch die kleine Uhr in der Schrift des Stils für Uhr und Titel – nur „font: sans“ nimmt die Textschrift
    const font = this.options.font === "sans" ? "" : "display";
    const sec = this.options.seconds ? html`<span class="col">:</span>${String(now.getSeconds()).padStart(2, "0")}` : nothing;
    // Fallblatt: im Fallblatt-Stil oder mit style: flap (style: plain schaltet es ab)
    if (!small && (this.options.style === "flap" || (this.ctx?.flap && this.options.style !== "plain")))
      return html`<af-flap .text=${`${h}:${m}${this.options.seconds ? `:${String(now.getSeconds()).padStart(2, "0")}` : ""}`}></af-flap>`;
    const time = `${h}:${m}`;
    if (time !== this.shownTime) (this.lastTime = this.shownTime), (this.shownTime = time);
    return html`<div class="clock num ${font} ${small ? "small" : ""} ${this.options.seconds ? "tick" : ""}" style="color:${color(this.options.color, "")}">
      ${this.digits(h, 0, this.lastTime)}<span class="col">:</span>${this.digits(m, 3, this.lastTime)}${sec}
    </div>`;
  }
}

/** Datum. Optionen: format (long | short), color, size (px), style (line | card). */
class AfDate extends AfTickingWidget {
  static styles = [
    widgetStyles,
    alignStyles,
    css`
      .date {
        line-height: 1.2;
      }
      .card .day {
        font-size: 128px;
        line-height: 0.9;
        margin-top: auto;
      }
      .card .month {
        font-size: 28px;
        margin-top: 16px;
      }
    `,
  ];

  render() {
    const now = this.now;
    if (this.options.style === "card") {
      return html`<div class="card" style="width:100%">
        <div class="label">${now.toLocaleDateString(locale(), { weekday: "long" })}</div>
        <div class="day display num">${now.getDate()}</div>
        <div class="month">${now.toLocaleDateString(locale(), { month: "long", year: "numeric" })}</div>
      </div>`;
    }
    const size = Number(this.options.size) || 26;
    const fallback = this.options.color ? "" : "var(--af-ink-2)";
    return html`<div class="date" style="font-size:${size}px;color:${color(this.options.color, fallback)}">
      ${fmtDate(now, this.options.format === "short" ? "short" : "long")}
    </div>`;
  }
}

/** Tageszeit in Worten – grob genug, dass man sie ohne Uhr versteht */
export const dayPart = (hour: number): string =>
  hour >= 5 && hour < 10
    ? "Morgen"
    : hour >= 10 && hour < 12
      ? "Vormittag"
      : hour >= 12 && hour < 14
        ? "Mittag"
        : hour >= 14 && hour < 18
          ? "Nachmittag"
          : hour >= 18 && hour < 22
            ? "Abend"
            : "Nacht";

// Eigene Schlüssel: „Morgen“ heißt in den Übersetzungen schon „tomorrow“
const PART_NAMES: Record<string, () => string> = {
  Morgen: () => t("Tageszeit: Morgen"),
  Vormittag: () => t("Tageszeit: Vormittag"),
  Mittag: () => t("Tageszeit: Mittag"),
  Nachmittag: () => t("Tageszeit: Nachmittag"),
  Abend: () => t("Tageszeit: Abend"),
  Nacht: () => t("Tageszeit: Nacht"),
};
const partName = (hour: number): string => (lang() === "de" ? dayPart(hour) : PART_NAMES[dayPart(hour)]());

/**
 * Tagesuhr für Senioren: Wochentag und Tageszeit groß in Worten („Dienstag – Nachmittag“), darunter das Datum.
 * Ohne Ziffern-Uhr, damit man auf einen Blick weiß, welcher Tag ist. Optionen: date (false = ohne Datum),
 * time (true = Uhrzeit klein dazu), color.
 */
class AfDayClock extends AfTickingWidget {
  static styles = [
    widgetStyles,
    alignStyles,
    css`
      :host {
        container-type: size;
      }
      /* so groß wie möglich, ohne Umbruch: --n = Zeichen des längeren Worts (Wochentag oder Tageszeit) */
      .day,
      .part {
        line-height: 1;
        white-space: nowrap;
        font-size: min(28cqh, calc(100cqw / (var(--n, 10) * 0.66)));
      }
      .part {
        color: var(--af-accent-text);
        margin-top: 0.12em;
      }
      .date {
        font-size: min(9cqh, 5.5cqw);
        color: var(--af-ink-2);
        margin-top: min(6cqh, 3cqw);
      }
    `,
  ];

  render() {
    const now = this.now;
    const o = this.options;
    const name = now.toLocaleDateString(locale(), { weekday: "long" });
    // Als Überschrift groß – Französisch und Niederländisch schreiben Wochentage sonst klein
    const day = name.charAt(0).toLocaleUpperCase(locale()) + name.slice(1);
    const part = partName(now.getHours());
    return html`<div style="color:${color(o.color, "")};--n:${Math.max(day.length, part.length)}">
      <div class="day display">${day}</div>
      <div class="part display">${part}</div>
      ${o.date === false && !o.time
        ? nothing
        : html`<div class="date num">
            ${o.date === false ? "" : now.toLocaleDateString(locale(), { day: "numeric", month: "long", year: "numeric" })}${o.date !== false && o.time ? " · " : ""}${o.time
              ? fmtTime(now)
              : ""}
          </div>`}
    </div>`;
  }
}

const TEXT_STYLES: Record<string, string> = {
  label: "font-size: calc(16px * var(--af-fs, 1));letter-spacing:var(--af-label-track,.16em);text-transform:var(--af-label-case,uppercase);font-weight:var(--af-label-weight,500);color:var(--af-ink-3)",
  title: "font-size:44px;line-height:1.05",
  body: "font-size: calc(21px * var(--af-fs, 1));line-height:1.45;color:var(--af-ink-2)",
  big: "font-size:84px;line-height:1",
  // füllt das Feld – lesbar von weit weg (--n: Zahl der Zeichen)
  huge: "font-size:min(62cqh, calc(165cqw / var(--n, 8)));line-height:1.05;white-space:nowrap;width:100%;text-align:center",
};

/**
 * Freier Text. Optionen: text (darf Jinja enthalten: {{ states('sensor.x') }}), markdown (Formatierung), style
 * (label | title | body | big), color, size, icon, font (display | sans).
 */
class AfText extends AfWidget {
  static styles = [
    widgetStyles,
    alignStyles,
    markdownStyles,
    css`
      .md {
        width: 100%;
      }
      :host([huge]) {
        container-type: size;
        justify-content: center;
      }
      .wait {
        opacity: 0.35;
      }
      .cursor {
        animation: blink 1s steps(1) infinite;
        color: var(--af-accent-text);
        margin-left: 0.04em;
      }
      @keyframes blink {
        50% {
          opacity: 0;
        }
      }
    `,
  ];

  private tpl = new TemplateWatch(this);
  /** Schreibmaschine: so viele Zeichen sind schon „getippt“ */
  private typed = 0;
  private typedFor = "";
  private typeTimer?: number;

  protected willUpdate(): void {
    this.tpl.set(this.hass, this.options.text);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.typeTimer);
    this.typeTimer = undefined;
    this.typedFor = "";
  }

  /** Text Zeichen für Zeichen erscheinen lassen – neu, sobald sich der Text ändert */
  private typewriter(text: string): string {
    if (text !== this.typedFor) {
      this.typedFor = text;
      this.typed = 0;
      clearInterval(this.typeTimer);
      this.typeTimer = window.setInterval(() => {
        this.typed++;
        if (this.typed >= this.typedFor.length) {
          clearInterval(this.typeTimer);
          this.typeTimer = undefined;
        }
        this.requestUpdate();
      }, 55);
    }
    return text.slice(0, this.typed);
  }

  render() {
    const o = this.options;
    const style = TEXT_STYLES[o.style] ?? TEXT_STYLES.body;
    const text = this.tpl.text(o.text);
    const huge = o.style === "huge";
    this.toggleAttribute("huge", huge);
    const extra = [o.size && !huge ? `font-size:${Number(o.size)}px` : "", o.color ? `color:${color(o.color, "")}` : "", huge ? `--n:${Math.max(2, ...(text ?? "").split("\n").map((l) => l.length))}` : ""].join(";");
    const font = o.font === "display" || o.style === "title" || o.style === "big" || huge ? "display" : "";
    if (text === undefined) return html`<div class="wait" style="${style};${extra}">…</div>`;
    const icon = o.icon ? html`${anyIcon(o.icon)} ` : nothing;
    if (o.markdown) return html`<div style="${style};${extra};width:100%">${icon}${markdown(text)}</div>`;
    if (o.typewriter && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      return html`<div class="${font}" style="${style};${extra};white-space:pre-line">${icon}${this.typewriter(text)}<span class="cursor">▍</span></div>`;
    return html`<div class="${font}" style="${style};${extra};white-space:pre-line">${icon}${text}</div>`;
  }
}

define("af-clock", AfClock);
define("af-date", AfDate);
define("af-dayclock", AfDayClock);
define("af-text", AfText);
