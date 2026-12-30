// Kachel „Sonne & Tageslicht“: Auf- und Untergang, wie lang Tag und Nacht sind, der Weg der Sonne in Echtzeit, Wissenswertes
// und der Ausblick auf die nächsten Tage. Alles wird am Display gerechnet, für das Zuhause oder einen gewählten Ort.
import { css, html, nothing, svg, type TemplateResult } from "lit";
import { locale, t } from "../i18n";
import { widgetStyles } from "../styles";
import { duration, fmtTime, nameOf, stateOf } from "../util";
import { AfTickingWidget, define } from "./base";
import { homeOf, julianDate, label, listOf, solarDay, solarNo, sunClock, sunTimes } from "./plus";

const MIN = 60e3;
const DAY = 864e5;
const RAD = Math.PI / 180;
/** Bei dieser Höhe berührt der obere Sonnenrand den Horizont */
const HORIZON = -0.833;

/** Mittag des Tages in i Tagen – über den Kalender, nicht über 24 Stunden (Zeitumstellung) */
const dayAt = (now: Date, i: number): Date => new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, 12);

/** Höhe der Sonne über dem Horizont in Grad */
export const sunHeight = (at: number, lat: number, lon: number): number => {
  const jd = at / DAY + 2440587.5;
  const { decl, transit } = solarDay(Math.round(jd - 2451545 + lon / 360), lon);
  return Math.asin(Math.sin(lat * RAD) * Math.sin(decl) + Math.cos(lat * RAD) * Math.cos(decl) * Math.cos((jd - transit) * 2 * Math.PI)) / RAD;
};

/** Höhe der Mittagssonne in Grad */
const noonHeight = (day: Date, lat: number, lon: number): number => 90 - Math.abs(lat - solarDay(solarNo(day), lon).decl / RAD);

/** Tageslänge in ms: Polartag 24 Stunden, Polarnacht 0 */
export const dayLength = (day: Date, lat: number, lon: number): number => {
  const s = sunTimes(day, lat, lon);
  return s ? s.set.getTime() - s.rise.getTime() : noonHeight(day, lat, lon) > HORIZON ? DAY : 0;
};

/** Länge der Nacht: vom Untergang an diesem Tag bis zum Aufgang am nächsten */
export const nightLength = (day: Date, lat: number, lon: number): number => {
  const [a, b] = [sunTimes(day, lat, lon), sunTimes(dayAt(day, 1), lat, lon)];
  return a && b ? b.rise.getTime() - a.set.getTime() : DAY - dayLength(day, lat, lon);
};

const span = (ms: number): string => (ms < MIN / 2 ? "0 min" : duration(ms));
/** „+1:02 h“, „−12 min“; unter einer halben Minute undefined */
const signed = (ms: number): string | undefined => (Math.abs(ms) < MIN / 2 ? undefined : `${ms > 0 ? "+" : "−"}${duration(Math.abs(ms))}`);
const dateOf = (d: Date, month: "long" | "short" = "long"): string => d.toLocaleDateString(locale(), { day: "numeric", month });

export interface SunFact {
  label: string;
  value: string;
  sub: string;
}

/** Wissenswertes für heute, in der Reihenfolge der Anzeige; was es am Ort nicht gibt (Äquator, Polarkreis), fehlt */
export const sunFacts = (now: Date, lat: number, lon: number): Record<string, SunFact> => {
  const BACK = 200;
  const all = Array.from({ length: BACK + 366 }, (_, k) => dayLength(dayAt(now, k - BACK), lat, lon));
  const len = (i: number) => all[i + BACK];
  const away = (i: number) => new Intl.RelativeTimeFormat(locale(), { numeric: "auto" }).format(i, "day");
  // Ein Jahr, das vor 30 Tagen beginnt: kurz nach der Sonnenwende ist „vor 9 Tagen“ näher als „in 356 Tagen“
  const year = Array.from({ length: 366 }, (_, k) => k - 30);
  const top = (value: (i: number) => number): number => {
    const v = year.map(value);
    const max = Math.max(...v);
    return year[v.indexOf(max)];
  };
  // Neigung zur Sonne, höchstens 0,4: entscheidet bei Polartag und Polarnacht, wo viele Tage gleich lang sind
  const tilt = (i: number) => solarDay(solarNo(dayAt(now, i)), lon).decl * Math.sign(lat);
  const out: Record<string, SunFact> = {};
  const today = sunTimes(now, lat, lon);
  const at = now.getTime();
  // An fernen Orten liegt der Aufgang von „heute“ schon gestern Abend: das nächste Ereignis aus drei Tagen
  const next = [-1, 0, 1]
    .flatMap((i) => Object.entries(sunTimes(dayAt(now, i), lat, lon) ?? {}))
    .sort(([, a], [, b]) => a.getTime() - b.getTime())
    .find(([, d]) => d.getTime() > at);
  if (today && next) out.left = { label: next[0] === "set" ? t("Noch hell") : t("Noch dunkel"), value: span(next[1].getTime() - at), sub: t("bis {time}", { time: sunClock(next[1]) }) };

  // Am Äquator sind alle Tage gleich lang
  if (Math.max(...all) - Math.min(...all) > 10 * MIN) {
    const long = top((i) => len(i) + tilt(i));
    const dark = top((i) => nightLength(dayAt(now, i), lat, lon) - tilt(i));
    out.longest = { label: t("Längster Tag"), value: dateOf(dayAt(now, long)), sub: `${duration(len(long))} · ${away(long)}` };
    out.night = { label: t("Längste Nacht"), value: dateOf(dayAt(now, dark)), sub: `${duration(nightLength(dayAt(now, dark), lat, lon))} · ${away(dark)}` };

    const week = len(0) - len(-7);
    const more = (ms: number) => (ms > 0 ? t("mehr Tageslicht") : t("weniger Tageslicht"));
    if (signed(week)) out.trend = { label: t("In den letzten 7 Tagen"), value: signed(week)!, sub: more(week) };

    let i = 0;
    const up = tilt(0) > tilt(-1);
    while (i > 1 - BACK && tilt(i) > tilt(i - 1) === up) i--;
    const gain = len(0) - len(i);
    if (signed(gain)) out.since = { label: t("Seit der Sonnenwende"), value: signed(gain)!, sub: more(gain) };

    const turn = year.find((k) => k > 0 && len(k) >= DAY / 2 !== len(k - 1) >= DAY / 2);
    // der Tag davor oder danach, je nachdem, was näher an zwölf Stunden liegt
    const equal = turn && (Math.abs(len(turn) - DAY / 2) < Math.abs(len(turn - 1) - DAY / 2) ? turn : turn - 1);
    if (equal) out.equal = { label: t("Tag und Nacht gleich lang"), value: dateOf(dayAt(now, equal)), sub: away(equal) };
  }

  const clock = (d: Date) => d.getHours() * 60 + d.getMinutes();
  const base = today ? clock(today.set) : 0;
  const hour = Math.floor(base / 60);
  for (let k = 1; today && k < 150; k++) {
    const set = sunTimes(dayAt(now, k), lat, lon)?.set;
    if (!set) break;
    // über Mitternacht hinweg: 23:58 → 00:01 ist später, nicht früher
    const then = Math.floor((base + ((clock(set) - base + 2160) % 1440) - 720) / 60);
    if (then === hour) continue;
    const later = then > hour;
    const mark = fmtTime(new Date(2000, 0, 1, later ? then : hour));
    out.evening = { label: t("Sonnenuntergang"), value: later ? t("nach {time}", { time: mark }) : t("vor {time}", { time: mark }), sub: t("ab {date}", { date: dateOf(dayAt(now, k)) }) };
    break;
  }

  const height = Math.round(noonHeight(now, lat, lon));
  if (height > 0) out.noon = { label: t("Mittagssonne"), value: t("{n}° hoch", { n: height }), sub: t("um {time}", { time: sunClock(julianDate(solarDay(solarNo(now), lon).transit)) }) };
  return out;
};

/** Höhen stauchen: Am Horizont bleibt die Kurve glatt, Mittag und Mitternacht rücken zusammen – sonst wäre der Winterbogen ein Strich */
const squash = (h: number): number => h / (1 + Math.abs(h) / 20);

/**
 * Sonne & Tageslicht. Optionen, alle an, wenn sie fehlen: times (Auf- und Untergang), day, night (Längen), path (Weg der Sonne in
 * Echtzeit), facts (Wissenswertes; fact_list = Auswahl aus sunFacts), outlook (Ausblick über days Tage, 30). Ort: place (Person,
 * Gerät mit Ortung oder Zone), sonst latitude/longitude, sonst Zuhause. Dazu label.
 */
class AfSunlight extends AfTickingWidget {
  protected watched() {
    return [this.options.place, "zone.home"];
  }

  /** Ohne Standort der gewählten Person (Ortung aus) zählt das Zuhause */
  private where(): { lat: number; lon: number; name?: string } | null {
    const s = stateOf(this.hass, this.options.place);
    const [lat, lon] = [s?.attributes.latitude, s?.attributes.longitude].map((x) => (x == null ? NaN : Number(x)));
    return Number.isFinite(lat) && Number.isFinite(lon) ? { lat, lon, name: nameOf(this.hass, this.options.place) } : homeOf(this.hass, this.options);
  }

  private fact(kind: string, name: string, value: string): TemplateResult {
    return html`<div class="f ${kind}"><span class="k">${name}</span><b class="display num">${value}</b></div>`;
  }

  /** Auf- und Untergang, Tag und Nacht – im Bild der Sonne an ihrem Platz, sonst nebeneinander */
  private numbers(now: Date, lat: number, lon: number): unknown[] {
    const o = this.options;
    const s = sunTimes(now, lat, lon);
    const day = dayLength(now, lat, lon);
    const none = day ? t("geht nicht unter") : t("geht nicht auf");
    return [
      o.times === false ? nothing : s ? [this.fact("rise", t("Aufgang"), sunClock(s.rise)), this.fact("set", t("Untergang"), sunClock(s.set))] : this.fact("polar", t("Die Sonne"), none),
      o.day === false && o.night === false
        ? nothing
        : html`<div class="len">
            ${o.day === false ? nothing : this.fact("day", t("Tag"), span(day))}
            ${o.night === false ? nothing : this.fact("night", t("Nacht"), span(nightLength(now, lat, lon)))}
          </div>`,
    ];
  }

  /** Der Tag von 0 bis 24 Uhr: Höhe der Sonne, Horizont, was schon vorbei ist und wo sie gerade steht */
  private course(now: Date, lat: number, lon: number): TemplateResult {
    const from = new Date(now).setHours(0, 0, 0, 0);
    const wide = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() - from;
    const x = (at: number) => ((((at - from) % wide) + wide) % wide) / wide;
    const points = Array.from({ length: 145 }, (_, i) => squash(sunHeight(from + (i / 144) * wide, lat, lon)));
    const edge = squash(HORIZON);
    const [top, low] = [Math.max(...points, edge), Math.min(...points, edge)];
    const y = (h: number) => 70 + ((top - h) / (top - low)) * 860;
    const line = points.map((h, i) => `${((i / 144) * 1000).toFixed(1)} ${y(h).toFixed(1)}`).join("L");
    const area = `M0 ${y(edge)}L${line}L1000 ${y(edge)}Z`;
    const at = now.getTime();
    const gone = x(at) * 1000;
    const height = sunHeight(at, lat, lon);
    const s = sunTimes(now, lat, lon);
    const [r, e] = s ? [x(s.rise.getTime()), x(s.set.getTime())] : [0, 1];
    // Neben und unter den Bogen passen die Zahlen nur, wenn dort Platz ist – sonst stehen sie darüber in einer Reihe
    const inside = !!s && r >= 0.22 && e <= 0.78 && e - r >= 0.24;
    const pct = (v: number) => `${(v * 100).toFixed(2)}%`;
    return html`<div class="stage ${inside ? "inside" : ""}" style="--r:${pct(r)};--e:${pct(e)};--m:${pct((r + e) / 2)};--h:${(y(edge) / 10).toFixed(2)}%">
      <div class="pic">
        ${svg`<svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop class="hi" offset="0"></stop><stop class="lo" offset="1"></stop></linearGradient>
            <clipPath id="up"><rect x="0" y="0" width="1000" height=${y(edge)}></rect></clipPath>
            <clipPath id="down"><rect x="0" y=${y(edge)} width="1000" height=${1000 - y(edge)}></rect></clipPath>
            <clipPath id="gone"><rect x="0" y="0" width=${gone} height="1000"></rect></clipPath>
          </defs>
          <g clip-path="url(#down)"><path class="dark" d=${area}></path></g>
          <g clip-path="url(#up)"><path fill="url(#g)" d=${area}></path><g clip-path="url(#gone)"><path fill="url(#g)" d=${area}></path></g></g>
          <path class="way" d="M${line}"></path>
          <g clip-path="url(#up)"><g clip-path="url(#gone)"><path class="way sun" d="M${line}"></path></g></g>
        </svg>`}
        <i class="horizon"></i>
        <i class="orb ${height > HORIZON ? "" : "below"}" style="left:${(gone / 10).toFixed(2)}%;top:${(y(squash(height)) / 10).toFixed(2)}%"></i>
      </div>
      <div class="nums">${this.numbers(now, lat, lon)}</div>
    </div>`;
  }

  /** Wissenswertes, drei auf einmal; sind mehr gewählt, wechseln sie jede Minute */
  private facts(now: Date, lat: number, lon: number): TemplateResult | typeof nothing {
    const chosen = listOf(this.options.fact_list);
    const known = sunFacts(now, lat, lon);
    const list = Object.keys(known).filter((id) => !chosen.length || chosen.includes(id));
    if (!list.length) return nothing;
    const first = list.length > 3 ? Math.floor(now.getTime() / MIN) * 3 : 0;
    return html`<div class="facts">${Array.from({ length: Math.min(3, list.length) }, (_, i) => known[list[(first + i) % list.length]]).map(
      (f) => html`<div class="fact"><span class="k">${f.label}</span><b class="display num">${f.value}</b><span class="s num">${f.sub}</span></div>`,
    )}</div>`;
  }

  /** Wie die Tageslänge weitergeht: Kurve mit Anfang, Ende und Wendepunkt */
  private outlook(now: Date, lat: number, lon: number): TemplateResult {
    const days = Math.min(365, Math.max(2, Math.round(Number(this.options.days ?? 30)) || 30));
    const len = Array.from({ length: days + 1 }, (_, i) => dayLength(dayAt(now, i), lat, lon));
    const [max, min] = [Math.max(...len), Math.min(...len)];
    // Mindestens 30 Minuten hoch: Um die Sonnenwende sähen ein paar Sekunden sonst nach viel aus
    const room = Math.max(max - min, 30 * MIN);
    const y = (ms: number) => 88 - ((ms - (max + min) / 2) / room + 0.5) * 76;
    const line = len.map((ms, i) => `${((i / days) * 1000).toFixed(1)} ${y(ms).toFixed(2)}`).join("L");
    const turns = [max, min]
      .map((ms) => len.indexOf(ms))
      .filter((i) => i > days * 0.14 && i < days * 0.86 && Math.min(Math.abs(len[i] - len[0]), Math.abs(len[i] - len[days])) > 2 * MIN);
    const end = dayAt(now, days);
    const s = sunTimes(end, lat, lon);
    const diff = len[days] - len[0];
    const times = this.options.times !== false && s ? html`<span class="s num">${sunClock(s.rise)} – ${sunClock(s.set)}</span>` : nothing;
    const say =
      days >= 365
        ? html`<span class="k">${t("Im Lauf des Jahres")}</span><b class="display num">${duration(max - min)}</b><span class="s">${t("zwischen kürzestem und längstem Tag")}</span>`
        : html`<span class="k">${t("In {n} Tagen", { n: days })}</span><b class="display num">${signed(diff) ?? "±0 min"}</b><span class="s">${!signed(diff) ? t("gleich lang hell") : diff > 0 ? t("mehr Tageslicht") : t("weniger Tageslicht")}</span>${times}`;
    const foot = (i: number, name: string) => html`<span class=${i === 0 ? "a" : i === days ? "z" : "turn"} style="left:${((i / days) * 100).toFixed(1)}%">${name}<b class="num">${span(len[i])}</b></span>`;
    return html`<div class="out">
      <div class="say">${say}</div>
      <div class="chart">
        <div class="plot chart-reveal">
          ${svg`<svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
            <defs><linearGradient id="o" x1="0" y1="0" x2="0" y2="1"><stop class="hi" offset="0"></stop><stop class="lo" offset="1"></stop></linearGradient></defs>
            <path class="fill" fill="url(#o)" d="M0 100L${line}L1000 100Z"></path><path class="way sun" d="M${line}"></path>
          </svg>`}
          ${[0, ...turns, days].map((i) => html`<i class="dot" style="left:${((i / days) * 100).toFixed(1)}%;top:${y(len[i]).toFixed(1)}%"></i>`)}
        </div>
        <div class="feet">${foot(0, t("heute"))}${turns.map((i) => foot(i, dateOf(dayAt(now, i), "short")))}${foot(days, dateOf(end, "short"))}</div>
      </div>
    </div>`;
  }

  render() {
    const o = this.options;
    const spot = this.where();
    const head = label(o, `${t("Sonne & Tageslicht")}${spot?.name ? ` · ${spot.name}` : ""}`);
    if (!spot) return html`${head}<div class="calm">${t("Kein Ort – Zuhause in HA eintragen oder Breite/Länge angeben.")}</div>`;
    const { lat, lon } = spot;
    const now = new Date();
    const path = o.path !== false;
    const numbers = [o.times, o.day, o.night].some((v) => v !== false);
    const parts = [
      path ? this.course(now, lat, lon) : numbers ? html`<div class="nums row">${this.numbers(now, lat, lon)}</div>` : nothing,
      o.facts === false ? nothing : this.facts(now, lat, lon),
      o.outlook === false ? nothing : this.outlook(now, lat, lon),
    ].filter((x) => x !== nothing);
    if (!parts.length) return html`${head}<div class="calm">${t("Hier ist noch alles ausgeschaltet.")}</div>`;
    return html`${head}<div class="body n${parts.length} ${path ? "path" : ""}">${parts}</div>`;
  }

  static styles = [
    widgetStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        gap: calc(14px * var(--af-dense, 1));
        container-type: size;
        --sun: var(--af-sun, #f2b441);
      }
      .body {
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: min(28px, 3.6cqh);
      }
      .k,
      .s {
        display: block;
        font-size: max(15px, min(calc(19px * var(--af-fs, 1)), 2.6cqw));
        line-height: 1.3;
        color: var(--af-ink-3);
      }
      .s {
        color: var(--af-ink-2);
      }
      b {
        display: block;
        font-weight: 500;
        color: var(--af-ink);
        white-space: nowrap;
      }

      /* ── Weg der Sonne ── */
      .stage {
        flex: 1.7;
        min-height: 0;
        display: flex;
        flex-direction: column-reverse;
        gap: 12px;
        position: relative;
        container-type: size;
      }
      .pic {
        position: relative;
        flex: 1;
        min-height: 0;
      }
      svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        overflow: visible;
      }
      .hi {
        stop-color: var(--sun);
        stop-opacity: 0.42;
      }
      .lo {
        stop-color: var(--sun);
        stop-opacity: 0.03;
      }
      .dark {
        fill: var(--af-ink);
        opacity: 0.05;
      }
      .way {
        fill: none;
        stroke: var(--af-ink-3);
        stroke-width: 1.5;
        stroke-linecap: round;
        vector-effect: non-scaling-stroke;
      }
      .way.sun {
        stroke: var(--sun);
        stroke-width: 3.5;
      }
      .horizon {
        position: absolute;
        left: 0;
        right: 0;
        top: var(--h);
        height: 1px;
        background: var(--af-ink-3);
        opacity: 0.55;
      }
      .orb {
        position: absolute;
        width: min(34px, 9cqh);
        aspect-ratio: 1;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        background: var(--sun);
        box-shadow: 0 0 0 min(9px, 2.4cqh) color-mix(in srgb, var(--sun) 24%, transparent);
      }
      /* unter dem Horizont: nur noch der Umriss */
      .orb.below {
        background: color-mix(in srgb, var(--af-ink) 12%, transparent);
        box-shadow: inset 0 0 0 2px var(--af-ink-2);
      }

      /* ── Zahlen ── */
      .nums {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(150px, 45%), 1fr));
        gap: 12px 28px;
        --n: min(calc(64px * var(--af-fs, 1)), 9cqw, 34cqh);
      }
      .len {
        display: contents;
      }
      .f b {
        font-size: var(--n);
        line-height: 1.05;
      }
      .f.polar {
        grid-column: span 2;
      }
      .f.polar b {
        font-size: calc(var(--n) * 0.7);
      }
      /* flache Kachel: nur die Zahlen */
      @container (max-height: 149px) {
        .stage {
          justify-content: center;
        }
        .stage > .pic {
          display: none;
        }
        .stage > .nums {
          --n: min(calc(64px * var(--af-fs, 1)), 7cqw, 58cqh);
        }
      }
      @container (min-height: 150px) and (min-width: 480px) {
        .inside .pic {
          position: absolute;
          inset: 0;
        }
        .inside .nums {
          position: absolute;
          inset: 0;
          display: block;
          --n: max(24px, min(calc(80px * var(--af-fs, 1)), 6.2cqw, 19cqh));
        }
        .inside .f {
          position: absolute;
        }
        .inside .rise,
        .inside .set {
          bottom: calc(100% - var(--h) + min(12px, 2.5cqh));
        }
        .inside .rise {
          right: calc(100% - var(--r) + 1.8cqw);
          text-align: right;
        }
        .inside .set {
          left: calc(var(--e) + 1.8cqw);
        }
        .inside .len {
          position: absolute;
          display: block;
          left: var(--m);
          top: calc(var(--h) + min(16px, 3cqh));
          transform: translateX(-50%);
        }
        .inside .len .f {
          position: static;
          display: flex;
          align-items: baseline;
          justify-content: center;
          gap: 0.6em;
        }
        .inside .night b {
          font-size: max(19px, calc(var(--n) * 0.6));
          color: var(--af-ink-2);
        }
        .inside .len .f:only-child b {
          font-size: var(--n);
          color: var(--af-ink);
        }
      }

      /* nur die Zahlen auf einer großen Kachel */
      @container (min-height: 420px) and (min-width: 480px) {
        .n1 .row {
          grid-template-columns: repeat(2, auto);
          gap: 6cqh 28px;
          --n: min(calc(150px * var(--af-fs, 1)), 12cqw, 24cqh);
        }
        .n1 .fact b {
          font-size: min(calc(52px * var(--af-fs, 1)), 5.4cqw);
        }
      }

      /* ── Wissenswertes ── */
      .facts {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(190px, 100%), 1fr));
        grid-template-rows: auto;
        grid-auto-rows: 0;
        overflow: hidden;
        column-gap: 28px;
      }
      .fact {
        min-width: 0;
        overflow: hidden;
        border-top: 1px solid var(--af-line);
        padding-top: 12px;
      }
      .fact b {
        font-size: min(calc(30px * var(--af-fs, 1)), 5.4cqw);
        line-height: 1.25;
      }

      /* ── Ausblick ── */
      .out {
        flex: 1;
        min-height: 0;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 2.2fr);
        gap: 14px 36px;
        align-items: center;
      }
      .say b {
        font-size: min(calc(52px * var(--af-fs, 1)), 7cqw);
        line-height: 1.12;
      }
      .chart {
        align-self: stretch;
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-height: 0;
      }
      .plot {
        position: relative;
        flex: 1;
        min-height: 0;
      }
      .dot {
        position: absolute;
        width: 11px;
        height: 11px;
        border-radius: 50%;
        background: var(--sun);
        transform: translate(-50%, -50%);
      }
      .feet {
        position: relative;
        height: calc(46px * max(1, var(--af-fs, 1)));
        font-size: max(15px, calc(17px * var(--af-fs, 1)));
        line-height: 1.3;
        color: var(--af-ink-3);
      }
      .feet span {
        position: absolute;
        white-space: nowrap;
      }
      .feet .turn {
        transform: translateX(-50%);
        text-align: center;
      }
      .feet .z {
        transform: translateX(-100%);
        text-align: right;
      }
      @container (max-width: 620px) {
        .out {
          grid-template-columns: minmax(0, 1fr);
          align-content: stretch;
          grid-template-rows: auto minmax(0, 1fr);
        }
        .feet .turn {
          display: none;
        }
      }
      /* Wird es eng, bleibt der Weg der Sonne groß: erst gehen die Fakten, dann die Kurve des Ausblicks */
      @container (max-height: 520px) {
        .n3 .facts {
          display: none;
        }
      }
      @container (max-height: 400px) {
        .path .chart {
          display: none;
        }
        .path .out {
          flex: none;
          display: block;
        }
        .path .say {
          display: flex;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 0 12px;
        }
        .path .say b {
          font-size: calc(26px * var(--af-fs, 1));
        }
      }
      @container (max-height: 210px) {
        .path .out,
        .path .facts {
          display: none;
        }
      }
    `,
  ];
}

define("af-sunlight", AfSunlight);
