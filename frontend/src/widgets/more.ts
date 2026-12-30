// Übersicht-Widgets: Termine, Geräte, Rollläden
import { locale, t } from "../i18n";
import { css, html, nothing } from "lit";
import { anyIcon } from "../icons";
import { applianceOf, deviceIcon, hasDevice } from "./devices";
import { batteryIcon, calendarIcon, checkIcon, coverIcon } from "./scenes";
import { widgetStyles } from "../styles";
import type { HassEntity } from "../types";
import { BATTERY_URGENT_DAYS, batteryOverview, dayDiff, daysUntil, duration, fmt, fmtTime, nameOf, numberOf, parseDate, relDay, SOON, startOfDay, stateOf, untilText, valueOf, type BatteryItem } from "../util";
import { AfTickingWidget, DENSITY_LIMITS, define, type BigView } from "./base";
import { addDays, colorOf, eventsOn, firstWeekday, legendOf, loadSpan, monthDays, startOf, endOf, watchEvents, weekStart, withRecent } from "../calendar";
import { isAllDay, type CalEvent } from "../data";
import { calendarStyles, HEAD, LANE, legend, monthView, trimDays, weekView } from "./calendar-grid";
import { holidayNames, watchHolidays } from "../holidays";
import { insight, type BatteryForecasts } from "../insights";
import { isDryer, porthole, portholeStyles } from "./machine";

const rowStyles = css`
  .label {
    margin-bottom: 14px;
  }
  .row {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: calc(14px * var(--af-dense, 1)) 0;
    border-top: 1px solid var(--af-line);
  }
  .row > .ic {
    font-size: 26px;
    color: var(--af-accent);
    flex: none;
  }
  .grow {
    flex: 1;
    min-width: 0;
  }
  .a {
    font-size: calc(21px * var(--af-fs, 1));
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .b {
    font-size: calc(16px * var(--af-fs, 1));
    color: var(--af-ink-3);
    margin-top: 4px;
  }
  .end {
    text-align: right;
    flex: none;
    font-size: calc(19px * var(--af-fs, 1));
  }
  .meter {
    position: relative;
    height: 6px;
    border-radius: 3px;
    background: var(--af-line);
    overflow: hidden;
    margin-top: 10px;
  }
  .meter i {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    border-radius: 3px;
    background: var(--af-accent);
  }
  .calm {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: calc(20px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .calm .ic {
    color: var(--af-good);
    font-size: calc(24px * var(--af-fs, 1));
  }
`;

/* ───────── Termine ───────── */

/** „Dezember – Januar 2027“ über einer Ansicht, die in den nächsten Monat reicht */
const monthSpan = (days: Date[]): string => {
  const [a, b] = [days[0], days.at(-1)!];
  const name = (d: Date, year?: boolean) => d.toLocaleDateString(locale(), { month: "long", ...(year && { year: "numeric" }) });
  return a.getMonth() === b.getMonth() ? name(b, true) : `${name(a)} – ${name(b, true)}`;
};

/** Termine der nächsten Tage. Optionen: calendars [ids], days, max, location (bool), label; view (week | month), week_from, week_days, month_from, week_numbers, people, add. */
class AfAgenda extends AfTickingWidget {
  static styles = [
    widgetStyles,
    rowStyles,
    css`
      .day {
        font-size: calc(16px * var(--af-fs, 1));
        letter-spacing: var(--af-label-track, 0.14em);
        text-transform: var(--af-label-case, uppercase);
        color: var(--af-accent-text);
        margin: 18px 0 2px;
        display: flex;
        align-items: center;
        gap: 0.5em;
      }
      .day .ic {
        font-size: 1.9em;
      }
      .day:first-of-type {
        margin-top: 0;
      }
      /* Breit genug für „ganztags“ (hier kleiner gesetzt, passt auch in Monospace) – --af-time-col ist für die
         größere Schrift der Tagesvorschau bemessen und würde den Titeln hier nur Platz wegnehmen */
      .time {
        width: calc(92px * var(--af-fs, 1));
        flex: none;
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-2);
        white-space: nowrap;
      }
      .time.allday {
        font-size: calc(16px * var(--af-fs, 1));
        letter-spacing: 0.02em;
        /* „toute la journée“ steht zweizeilig, statt in den Termin zu laufen */
        white-space: normal;
        line-height: 1.15;
      }
      /* Viel Platz: links das Kalenderblatt, rechts die Termine – je weniger, desto größer (--g) */
      :host([density="full"]) {
        display: flex;
        flex-direction: column;
      }
      .wide {
        flex: 1 0 auto;
        display: flex;
        align-items: center;
        gap: 48px;
      }
      .sheet {
        flex: none;
        color: var(--af-accent-text);
        font-size: var(--sheet);
        line-height: 1;
      }
      .sheet .sc {
        stroke-width: 0.55;
      }
      .sheet .sc-fold {
        --curl: 0.3;
        stroke-width: 0.55;
      }
      /* deckend, damit beim Durchblättern nicht alle Tage übereinander durchscheinen */
      .sheet .sc-leaf path {
        fill: color-mix(in srgb, var(--af-accent) 14%, var(--af-bg));
      }
      .wide section {
        break-inside: avoid;
        padding: 9px 0;
      }
      .wide .two {
        columns: 2;
        column-gap: 40px;
      }
      .wide .day {
        margin: 0 0 2px;
        font-size: calc(16px * var(--af-fs, 1) * min(var(--g), 1.5));
      }
      .wide .row {
        gap: calc(16px * var(--g));
        padding: calc(14px * var(--af-dense, 1) * min(var(--g), 1.6)) 0;
      }
      .wide .day + .row {
        border-top: 0;
      }
      .wide .time {
        width: calc(var(--time) * var(--af-fs, 1) * var(--g));
        font-size: calc(19px * var(--af-fs, 1) * var(--g));
      }
      .wide .time.allday {
        font-size: calc(16px * var(--af-fs, 1) * var(--g));
      }
      .wide .a {
        font-size: calc(21px * var(--af-fs, 1) * var(--g));
        line-height: 1.3;
        white-space: normal;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }
      .wide .b {
        font-size: calc(16px * var(--af-fs, 1) * min(var(--g), 1.8));
      }
      .wide .none {
        font-size: calc(38px * var(--af-fs, 1));
        line-height: 1.25;
        color: var(--af-ink-2);
      }
      /* Woche und Monat: Kopfzeile, darunter füllt das Raster die Kachel */
      :host([view]) {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .calhead {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 2px 24px;
      }
      .calhead h2 {
        margin: 0;
        font-size: calc(30px * var(--af-fs, 1));
        font-weight: var(--af-display-weight, 400);
        line-height: 1.15;
      }
    `,
    calendarStyles,
  ];

  /** Wie stark die Schrift wächst: füllt die Höhe, aber der längste Titel soll in zwei Zeilen passen. Wird es zu voll: zwei Spalten */
  private growth(list: CalEvent[], time: number): { g: number; two: boolean } {
    const days = new Set(list.map((e) => startOf(e).toDateString())).size;
    const places = this.options.location === false ? 0 : list.filter((e) => e.location).length;
    const free = this.offsetHeight - 40;
    const need = days * 46 + list.length * 55 + places * 22;
    const two = days > 1 && need > free && this.offsetWidth >= 900;
    const width = this.offsetWidth * 0.66 * (two ? 0.47 : 1);
    const byHeight = (free * 0.95) / (two ? need * 0.6 : need);
    const byWidth = (width * 2) / (Math.max(...list.map((e) => e.summary.length)) * 11 + time * 2 + 32);
    // und das längste Wort in eine
    const word = Math.max(...list.flatMap((e) => e.summary.split(/\s+/)).map((w) => w.length));
    const byWord = (width - 20) / (word * 13 + time + 16);
    return { g: Math.round(Math.max(1, Math.min(2.8, byHeight, byWidth, byWord)) * 100) / 100, two };
  }

  private events: CalEvent[] = [];
  private loadedAt = 0;
  /** Mindestens einmal gelungen – vorher hieße „Keine Termine“ nur, dass der Kalender nicht antwortet */
  private loaded = false;
  private loading = false;
  private unwatch: (() => void)[] = [];
  private box?: ResizeObserver;
  private boxed = "";

  connectedCallback(): void {
    super.connectedCallback();
    this.unwatch = [watchEvents(() => ((this.loadedAt = 0), this.requestUpdate())), watchHolidays(() => this.view && this.requestUpdate())];
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.unwatch.forEach((fn) => fn());
    this.box?.disconnect();
    this.box = undefined;
  }

  protected shouldUpdate(): boolean {
    return true;
  }

  private get view(): "week" | "month" | undefined {
    return ["week", "month"].includes(this.options.view) ? this.options.view : undefined;
  }

  /** Antippen: der große Kalender zum Blättern (und Eintragen, wenn erlaubt) */
  bigView(): BigView | undefined {
    return (this.options.calendars ?? []).length ? { type: "calendar", items: [{}], index: 0 } : undefined;
  }

  protected updated(changed: Parameters<AfTickingWidget["updated"]>[0]): void {
    super.updated(changed);
    if (this.view === "week") trimDays(this.renderRoot);
  }

  /** Woche oder Monat: Wie viele Zeilen je Tag passen, hängt von der Größe der Kachel ab */
  private renderGrid(view: "week" | "month") {
    const o = this.options;
    const ids = (o.calendars ?? []) as string[];
    if (!this.box && typeof ResizeObserver !== "undefined") {
      this.box = new ResizeObserver(() => `${this.offsetWidth}x${this.offsetHeight}` !== this.boxed && this.requestUpdate());
      this.box.observe(this);
    }
    const [w, h] = [this.offsetWidth, this.offsetHeight];
    this.boxed = `${w}x${h}`;
    const fs = parseFloat(getComputedStyle(this).getPropertyValue("--af-fs")) || 1;
    const now = this.now;
    const today = startOfDay(now);
    const first = firstWeekday(this.hass, locale());
    const whole = o.week_from === "start";
    const n = whole ? 7 : Math.min(14, Math.max(2, Math.round(Number(o.week_days ?? 7))));
    // „ab dieser Woche“: am Monatsende stünde sonst fast nur Vergangenes da
    const rolling = o.month_from === "week";
    const days = view === "month" ? (rolling ? Array.from({ length: 35 }, (_, i) => addDays(weekStart(today, first), i)) : monthDays(today, first)) : Array.from({ length: n }, (_, i) => addDays(whole ? weekStart(today, first) : today, i));
    if (this.hass && ids.length)
      void loadSpan(this.hass, ids, days[0], addDays(days.at(-1)!, 1)).then((events) => {
        if (JSON.stringify(events) === JSON.stringify(this.events)) return;
        this.events = events;
        this.requestUpdate();
      });
    const people = (o.people ?? []) as Parameters<typeof colorOf>[1];
    const common = { events: this.events, now, color: (e: CalEvent) => colorOf(e, people, ids), holidays: o.holidays === false ? undefined : holidayNames(this.hass) };
    const names = legend(legendOf(people, ids, (id) => nameOf(this.hass, id)));
    if (view === "week") {
      const stacked = !!w && w / n < 118 * fs;
      const most = Math.max(1, ...days.map((d) => eventsOn(this.events, d).length));
      const scale = h ? Math.max(1, Math.min(1.4, stacked ? (h / n - 20) / 82 : Math.min((h - 100) / (most * 84 * fs), w / n / (128 * fs)))) : 1;
      return html`${o.label === false ? names : html`<div class="calhead"><div class="label">${o.label ?? t("Termine")}</div>${names}</div>`}
        ${weekView({ ...common, from: days[0], days: n, stacked, scale: Math.round(scale * 100) / 100, location: o.location })}`;
    }
    const head = o.label === false ? 0 : 46 * fs;
    const line = ((h - head - 30 * fs) / (days.length / 7) - 5 - HEAD * fs) / (LANE * fs);
    const rows = !h ? 3 : w / 7 < 92 * fs ? 0 : Math.max(0, Math.min(12, Math.floor(line)));
    return html`${o.label === false ? nothing : html`<div class="calhead"><h2 class="display">${o.label ?? rolling ? monthSpan(days) : today.toLocaleDateString(locale(), { month: "long", year: "numeric" })}</h2>${rows ? names : nothing}</div>`}
      ${monthView({ ...common, days, month: rolling ? undefined : today.getMonth(), rows, narrow: w / 7 < 124 * fs, weekNumbers: !!o.week_numbers && rows > 0 })}`;
  }

  private async load(): Promise<void> {
    const ids = (this.options.calendars ?? []) as string[];
    if (!this.hass || !ids.length || this.loading) return;
    this.loading = true;
    try {
      const res = await this.hass.callWS<{ response: Record<string, { events: Omit<CalEvent, "calendar">[] }> }>({
        type: "call_service",
        domain: "calendar",
        service: "get_events",
        target: { entity_id: ids },
        service_data: { duration: { days: Number(this.options.days ?? 7) } },
        return_response: true,
      });
      this.events = withRecent(Object.entries(res.response ?? {}).flatMap(([calendar, r]) => r.events.map((e) => ({ ...e, calendar }))), ids).sort(
        (a, b) => startOf(a).getTime() - startOf(b).getTime(),
      );
      this.loadedAt = Date.now();
      this.loaded = true;
    } catch {
      this.loadedAt = Date.now() - 9 * 60e3; // letzter Stand bleibt stehen, in einer Minute wieder
    } finally {
      this.loading = false;
      this.requestUpdate();
    }
  }

  render() {
    const view = this.view;
    view ? this.setAttribute("view", view) : this.removeAttribute("view");
    if (view) return this.renderGrid(view);
    if (Date.now() - this.loadedAt > 10 * 60e3) void this.load();
    const o = this.options;
    const now = Date.now();
    // kompakt: nur der nächste Termin
    const stage = this.density(DENSITY_LIMITS.agenda);
    const wide = stage === "full";
    const max = stage === "compact" ? 1 : Number(o.max ?? 6);
    const list = this.events
      .filter((e) => endOf(e).getTime() > now)
      .slice(0, max);
    const label = o.label === false ? nothing : html`<div class="label">${o.label ?? t("Termine")}</div>`;
    const sheet = (date: Date) => html`<div class="sheet" style="--sheet:${Math.round(Math.min(this.offsetHeight * 0.66, this.offsetWidth * 0.29))}px">${calendarIcon(date, true, Math.max(1, Math.min(6, dayDiff(date))))}</div>`;
    if (!list.length && wide && this.loaded) return html`${label}<div class="wide">${sheet(new Date())}<div class="none">${o.empty_text ?? t("Keine Termine in den nächsten Tagen")}</div></div>`;
    if (!list.length) return html`${label}<div class="calm">${anyIcon("check")}${this.loaded ? o.empty_text ?? t("Keine Termine in den nächsten Tagen") : t("Lädt …")}</div>`;
    // „ganztags“ braucht eine breitere Spalte als eine Uhrzeit
    const time = list.some((e) => !e.start.includes("T")) ? 84 : 60;
    const { g, two } = this.growth(list, time);
    let lastDay = "";
    const rows = list.map((e, i) => {
      const start = startOf(e);
      const allDay = isAllDay(e);
      const dayKey = start.toDateString();
      const near = dayDiff(start) <= 2;
      const full = start.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" });
      // groß steht das Datum des ersten Tages schon auf dem Kalenderblatt daneben
      const pic = wide && !i ? nothing : calendarIcon(start, start.getTime() > now && start.getTime() - now < SOON && !allDay);
      const head = dayKey !== lastDay ? html`<div class="day">${pic}${near ? relDay(start) : full}${near && wide && !two && this.offsetWidth >= 900 ? ` · ${full}` : ""}</div>` : nothing;
      lastDay = dayKey;
      return html`${head}
        <div class="row">
          <div class="time num ${allDay ? "allday" : ""}">${allDay ? t("ganztags") : fmtTime(start)}</div>
          <div class="grow">
            <div class="a">${e.summary}</div>
            ${o.location !== false && e.location ? html`<div class="b">${e.location.split(",")[0]}</div>` : nothing}
          </div>
        </div>`;
    });
    if (!wide) return html`${label}${rows}`;
    const byDay: unknown[][] = [];
    list.forEach((e, i) => (i && startOf(e).toDateString() === startOf(list[i - 1]).toDateString() ? byDay.at(-1)!.push(rows[i]) : byDay.push([rows[i]])));
    return html`${label}
      <div class="wide" style="--g:${g};--time:${time}px">
        ${sheet(startOf(list[0]))}
        <div class="grow"><div class=${two ? "two" : ""}>${byDay.map((d) => html`<section>${d}</section>`)}</div></div>
      </div>`;
  }
}

/* ───────── Geräte ───────── */

interface ApplianceConfig {
  name: string;
  running: string;
  icon?: string;
  power?: string;
  progress?: string;
  end?: string;
  cost?: string;
  /** Laufendes Programm (z. B. „Schnell / Mix“) */
  program?: string;
}

/** Home-Connect-Programme (Bosch/Siemens), falls HA keine Übersetzung liefert */
const PROGRAMS: Record<string, string> = {
  cotton: "Baumwolle",
  synthetic: "Pflegeleicht",
  mix: "Mix",
  super_40: "Super 40'",
  outdoor: "Outdoor",
  time_cold: "Zeitprogramm kalt",
  time_warm: "Zeitprogramm warm",
  jeans: "Jeans",
  down_feathers: "Daunen",
  pillow: "Kopfkissen",
  business_shirts: "Hemden",
  dessous: "Dessous",
  hygiene: "Hygiene",
  towels: "Handtücher",
  wool: "Wolle",
  delicate_silk: "Fein/Seide",
  quick_15: "Super 15'",
  sport_fitness: "Sport/Fitness",
  easy_care: "Pflegeleicht",
};

/** Programmname lesbar: HA-Übersetzung, sonst Home-Connect-Schlüssel → Name, sonst „schnell_mix“ → „Schnell mix“ */
export const programOf = (h: Parameters<typeof valueOf>[0], id?: string): string => {
  const st = id ? stateOf(h, id) : undefined;
  const v = String(st?.state ?? "");
  if (!v || ["unknown", "unavailable", "none", "off", "idle"].includes(v.toLowerCase())) return "";
  const shown = (h as { formatEntityState?: (s: unknown) => string } | undefined)?.formatEntityState?.(st);
  if (shown && shown !== v) return shown;
  const key = v.replace(/^.*_program_/, "");
  if (PROGRAMS[key]) return t(PROGRAMS[key]);
  const s = v.includes("_") && !v.includes(" ") ? key.replace(/_/g, " ") : v;
  return s.charAt(0).toUpperCase() + s.slice(1);
};

/** Laufende Haushaltsgeräte mit Details. Optionen: items [{name, running, icon, power, progress, end, cost}], label, empty_text, variant (cards = große Karten mit Animation). */
class AfAppliances extends AfTickingWidget {
  static styles = [
    widgetStyles,
    rowStyles,
    portholeStyles,
    css`
      /* Karten: je laufendem Gerät eine, nebeneinander (hochkant untereinander) – füllen die Kachel unter der Überschrift */
      :host([variant="cards"]) {
        display: flex;
        flex-direction: column;
        container: geraete / size;
      }
      .cards {
        flex: 1;
        min-height: 0;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(0, 1fr);
        gap: 18px;
      }
      .unit {
        /* Durchmesser des Bullauges */
        --d: min(46cqh, 78cqw);
        display: flex;
        flex-direction: column;
        align-items: center;
        /* oben ausgerichtet statt mittig: Maschinen und Namen stehen in allen Karten auf einer Höhe, auch wenn eine weniger Zeilen hat */
        justify-content: flex-start;
        text-align: center;
        gap: 18px;
        padding: max(12px, 5cqh) 20px 20px;
        container-type: size;
        border-radius: var(--af-card-radius, 24px);
        background: var(--af-surface);
        border: 1px solid var(--af-line);
        min-width: 0;
      }
      .info {
        min-width: 0;
        width: 100%;
      }
      .info .name {
        font-size: calc(26px * var(--af-fs, 1));
        font-weight: 500;
      }
      .info .prog {
        display: inline-block;
        margin-top: 6px;
        padding: 3px 12px;
        border-radius: 999px;
        font-size: calc(15px * var(--af-fs, 1));
        color: var(--af-accent-text);
        background: color-mix(in srgb, var(--af-accent) 14%, transparent);
      }
      .info .ready {
        font-size: min(clamp(48px, 13cqh, 96px), calc(24cqw * var(--af-wide, 1)));
        line-height: 1;
        margin-top: 12px;
      }
      .info .ready small {
        font-size: 0.4em;
        color: var(--af-ink-3);
        margin-left: 4px;
      }
      .info .done {
        font-size: calc(24px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .info .facts {
        margin-top: 10px;
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-2);
        display: grid;
        gap: 4px;
      }
      /* hochkant: Karten untereinander, Maschine links, Zahlen rechts */
      @container geraete (aspect-ratio < 1) {
        .cards {
          grid-auto-flow: row;
          grid-auto-columns: auto;
          grid-auto-rows: minmax(0, 1fr);
        }
        .unit {
          --d: min(78cqh, 40cqw);
          flex-direction: row;
          justify-content: center;
          gap: 40px;
          padding: 16px 36px;
          text-align: left;
        }
        .info {
          width: auto;
          flex: 0 1 320px;
        }
        .info .ready {
          font-size: min(clamp(44px, 22cqh, 96px), calc(18cqw * var(--af-wide, 1)));
        }
      }
    `,
  ];

  protected watched() {
    return ((this.options.items ?? []) as ApplianceConfig[]).flatMap((i) => [i.running, i.power, i.progress, i.end, i.cost, i.program]);
  }

  render() {
    const o = this.options;
    const h = this.hass;
    const running = ((o.items ?? []) as ApplianceConfig[]).filter((i) => stateOf(h, i.running)?.state === "on");
    const label = o.label === false ? nothing : html`<div class="label">${o.label ?? t("Geräte")}</div>`;
    if (!running.length) return html`${label}<div class="calm">${checkIcon()}${o.empty_text ?? t("Nichts läuft gerade")}</div>`;
    this.toggleAttribute("variant", false);
    if (o.variant === "cards") this.setAttribute("variant", "cards");
    if (o.variant === "cards")
      return html`${label}
        <div class="cards">
          ${running.map((i) => {
            const since = parseDate(stateOf(h, i.running)?.last_changed);
            const watts = numberOf(h, i.power);
            const progress = numberOf(h, i.progress);
            const end = parseDate(valueOf(h, i.end));
            const cost = numberOf(h, i.cost);
            const program = programOf(h, i.program);
            const art = applianceOf(i);
            return html`<div class="unit">
              ${porthole(art && !["washer", "dryer"].includes(art) ? undefined : isDryer(i) ? "dryer" : "washer", { progress: progress ?? undefined, art: art && deviceIcon(art, true) })}
              <div class="info">
                <div class="name">${i.name}</div>
                ${program ? html`<div class="prog">${program}</div>` : nothing}
                ${end
                  ? html`<div class="ready display num">${fmtTime(end)}</div><div class="done">${t("fertig")}</div>`
                  : progress != null
                    ? html`<div class="ready display num">${fmt(progress, 0)}<small>%</small></div>`
                    : nothing}
                <div class="facts num">
                  ${since ? html`<span>${t("läuft seit {time}", { time: duration(Date.now() - since.getTime()) })}</span>` : nothing}
                  <span>${[watts != null ? `${fmt(watts, 0)} W` : "", cost != null && cost > 0 ? t("bisher {cost}", { cost: `${fmt(cost, 2)} €` }) : ""].filter(Boolean).join(" · ")}</span>
                </div>
              </div>
            </div>`;
          })}
        </div>`;
    return html`${label}
      ${running.map((i) => {
        const since = parseDate(stateOf(h, i.running)?.last_changed);
        const watts = numberOf(h, i.power);
        const progress = numberOf(h, i.progress);
        const end = parseDate(valueOf(h, i.end));
        const cost = numberOf(h, i.cost);
        const facts = [
          programOf(h, i.program),
          since ? t("seit {time}", { time: fmtTime(since) }) : "",
          end && progress != null ? `${fmt(progress, 0)} %` : "",
          watts != null ? `${fmt(watts, 0)} W` : "",
          cost != null && cost > 0 ? `${fmt(cost, 2)} €` : "",
        ].filter(Boolean);
        return html`<div class="row">
          ${hasDevice(applianceOf(i)) ? deviceIcon(applianceOf(i)!, true) : anyIcon(i.icon ?? "washer")}
          <div class="grow">
            <div class="a">${i.name}</div>
            <div class="b num">${facts.join(" · ")}</div>
            ${progress != null ? html`<div class="meter"><i style="width:${progress}%"></i></div>` : nothing}
          </div>
          ${end ? html`<div class="end num">${fmtTime(end)}</div>` : progress != null ? html`<div class="end num">${fmt(progress, 0)} %</div>` : nothing}
        </div>`;
      })}`;
  }
}

/* ───────── Rollläden ───────── */

interface CoverConfig {
  entity: string;
  name?: string;
  /** Antrieb meldet andersherum (offen ↔ zu) */
  invert?: boolean;
}

/** Rollläden mit Position. Optionen: covers [{entity, name}], label, only_open (bool). */
class AfCovers extends AfTickingWidget {
  protected grows = true;
  static styles = [
    widgetStyles,
    rowStyles,
    css`
      .sum {
        font-size: 44px;
        line-height: 1;
        margin-bottom: 14px;
      }
      .sum small {
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-3);
        font-family: var(--af-sans);
        letter-spacing: 0;
        margin-left: 8px;
      }
      .row {
        padding: calc(10px * var(--af-dense, 1)) 0;
      }
      .a {
        font-size: calc(18px * var(--af-fs, 1));
      }
      .row > .ic {
        font-size: 28px;
        color: var(--af-ink-2);
      }
      .row.shut > .ic {
        color: var(--af-accent);
      }
      .pos {
        height: 3px;
        border-radius: 2px;
        background: var(--af-line);
        margin-top: 7px;
        overflow: hidden;
      }
      .pos i {
        display: block;
        height: 100%;
        background: var(--af-ink-3);
      }
      .end {
        font-size: calc(17px * var(--af-fs, 1));
        color: var(--af-ink-2);
        min-width: calc(74px * var(--af-fs, 1));
        white-space: nowrap;
      }
    `,
  ];

  protected watched() {
    return ((this.options.covers ?? []) as CoverConfig[]).map((c) => c.entity);
  }

  bigView(): BigView {
    return { type: "controls", index: 0, items: [{ title: this.options.label || t("Rollläden"), entities: this.watched() }] };
  }

  render() {
    const o = this.options;
    const list = ((o.covers ?? []) as CoverConfig[])
      .map((c) => ({ ...c, s: stateOf(this.hass, c.entity) }))
      .filter((c) => c.s);
    /** Öffnung 0–100 (100 = offen bzw. Markise ausgefahren); null = unbekannt */
    const pos = (c: CoverConfig & { s?: HassEntity }): number | null => {
      const s = c.s!;
      let p: number | null =
        typeof s.attributes.current_position === "number"
          ? s.attributes.current_position
          : s.state === "closed" || s.state === "closing"
            ? 0
            : s.state === "open" || s.state === "opening"
              ? 100
              : null;
      if (p != null && c.invert) p = 100 - p;
      return p;
    };
    const awning = (c: { s?: HassEntity }) => c.s!.attributes.device_class === "awning";
    // Markisen zählen nicht als „geschlossen“ – gemeint sind Fenster und Türen
    const windows = list.filter((c) => !awning(c));
    const closed = windows.filter((c) => (pos(c) ?? 100) < 10).length;
    const shown = o.only_open ? list.filter((c) => (pos(c) ?? 100) >= 10) : list;
    return html`${o.label === false ? nothing : html`<div class="label">${o.label ?? t("Rollläden")}</div>`}
      ${windows.length ? html`<div class="sum display num">${closed}<small>${t("von {n} geschlossen", { n: windows.length })}</small></div>` : nothing}
      ${shown.map((c) => {
        const p = pos(c);
        const isAwning = awning(c);
        const shut = p != null && p <= 2;
        const icon = isAwning ? (p != null && p > 2 ? "awning_out" : "awning") : shut ? "shutter" : "shutter_open";
        const text =
          p == null
            ? "–"
            : isAwning
              ? p <= 2
                ? t("eingefahren")
                : p >= 98
                  ? t("ausgefahren")
                  : `${fmt(p, 0)} %`
              : p >= 98
                ? t("offen")
                : p <= 2
                  ? t("zu")
                  : `${fmt(p, 0)} %`;
        return html`<div class="row ${shut ? "shut" : ""}">
          ${!isAwning && p != null ? coverIcon(p, c.s!.attributes.device_class === "garage") : anyIcon(icon)}
          <div class="grow">
            <div class="a">${c.name ?? c.s!.attributes.friendly_name}</div>
            ${p != null && p > 2 && p < 98 ? html`<div class="pos"><i style="width:${isAwning ? p : 100 - p}%"></i></div>` : nothing}
          </div>
          <div class="end num">${text}</div>
        </div>`;
      })}`;
  }
}

/* ───────── Akkus ───────── */

/**
 * Akkus: Geräte (iPhone, iPad, Watch …) immer mit Stand und Ladezustand, darunter Zubehör unter `threshold` %.
 * Optionen: label, devices [{entity, name}] (leer = automatisch), threshold (21), exclude [ids], max (Zubehör-Zeilen).
 */
class AfBatteries extends AfTickingWidget {
  protected grows = true;
  static styles = [
    widgetStyles,
    rowStyles,
    css`
      /* Für den Blick aus ein paar Metern: große Zeilen */
      .row {
        padding: calc(18px * var(--af-dense, 1)) 0;
        gap: 20px;
      }
      .row > .ic {
        font-size: 34px;
        color: var(--af-ink-2);
      }
      /* Neutral, nur Laden (grün) und Schwach (Warnfarbe) fallen auf – die Akzentfarbe kann rot sein */
      .meter i {
        background: var(--af-ink-2);
      }
      .a {
        font-size: calc(27px * var(--af-fs, 1));
      }
      .pct {
        font-size: calc(30px * var(--af-fs, 1));
        min-width: 3.2em;
      }
      .meter {
        height: 8px;
        border-radius: 4px;
        margin-top: 12px;
      }
      .row .bolt {
        font-size: 0.8em;
        color: var(--af-good-text);
        margin-left: 6px;
        vertical-align: -0.08em;
      }
      .meter i.low {
        background: var(--af-alert);
      }
      .meter i.charging {
        background: var(--af-good);
      }
      .sub {
        margin: 18px 0 4px;
        font-size: calc(15px * var(--af-fs, 1));
        letter-spacing: var(--af-label-track, 0.12em);
        text-transform: var(--af-label-case, uppercase);
        color: var(--af-ink-3);
      }
      .lowrow > .ic,
      .lowrow .pct {
        color: var(--af-alert);
      }
      .until {
        font-size: calc(21px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 6px;
      }
      :host {
        container-type: inline-size;
      }
      .short {
        display: none;
      }
      /* schmale Kachel: „bis 8. Nov.“ statt ganzer Sätze */
      @container (max-width: 520px) {
        .long {
          display: none;
        }
        .short {
          display: inline;
        }
      }
      .until {
        white-space: nowrap;
      }
      /* sehr schmal: Name und Datum zählen mehr als die Prozentzahl */
      @container (max-width: 340px) {
        .pct.quiet {
          display: none;
        }
        .row:has(.until),
        .row:has(.until) .grow {
          gap: 10px !important;
        }
        .row:has(.until) .a {
          font-size: calc(23px * var(--af-fs, 1));
        }
      }
      /* alle Zeilen darunter sind weggefallen */
      .sub:has(+ .row[style*="none"]) {
        display: none;
      }
      /* flache Kachel: Datum neben dem Namen statt darunter */
      :host([bare]) .grow:has(.until) {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 18px;
      }
      :host([bare]) .until {
        margin-top: 0;
      }
      :host([bare]) .row:has(.until) {
        padding: calc(9px * var(--af-dense, 1)) 0;
      }
      :host([bare]) .row:has(.until) > .ic {
        font-size: 27px;
      }
      .lowrow .until {
        color: var(--af-alert);
      }
      .pct.quiet {
        font-size: calc(21px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .calm {
        margin-top: 14px;
      }
      .more {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        padding-top: 8px;
      }
    `,
  ];

  // Bekannte Akkus sofort; neu schwache Batterien kommen spätestens mit dem Minutentakt dazu
  protected watched() {
    const { devices, low } = this.overview();
    return [...devices.flatMap((d) => [d.id, d.id.replace(/_level$/, "_state")]), ...low.map((l) => l.id)];
  }

  private overview() {
    const forecasts = this.options.forecast === false ? undefined : insight<BatteryForecasts>(this.hass, "batteries", () => this.requestUpdate());
    return batteryOverview(this.hass, this.options, forecasts);
  }

  private row(b: BatteryItem, warn: boolean) {
    const threshold = Number(this.options.threshold ?? 21);
    const low = b.level != null && b.level < threshold;
    const until = b.charging ? "" : untilText(b);
    // Mit Vorhersage steht das Datum vorn, die Prozentzahl tritt zurück; rot erst, wenn es drängt
    if (until && b.level != null) {
      const urgent = !!b.until && daysUntil(b.until) <= BATTERY_URGENT_DAYS;
      return html`<div class="row ${urgent ? "lowrow" : ""}">
        ${batteryIcon(b.level, urgent)}
        <div class="grow">
          <div class="a">${b.name}</div>
          <div class="until"><span class="long">${until}</span><span class="short">${untilText(b, true)}</span></div>
        </div>
        <div class="end pct quiet num">${fmt(b.level, 0)} %</div>
      </div>`;
    }
    return html`<div class="row ${warn ? "lowrow" : ""}">
      ${(warn || b.kind === "other") && b.level != null ? batteryIcon(b.level, low || warn) : anyIcon(warn || b.kind === "other" ? "battery" : b.kind)}
      <div class="grow">
        <div class="a">${b.name}${b.charging ? anyIcon("charge", "bolt") : nothing}</div>
        ${b.level != null
          ? html`<div class="meter"><i class=${b.charging ? "charging" : low || warn ? "low sc sc-low" : ""} style="width:${Math.max(2, Math.min(100, b.level))}%"></i></div>`
          : nothing}
      </div>
      <div class="end pct num">${b.level != null ? `${fmt(b.level, 0)} %` : t("schwach")}</div>
    </div>`;
  }

  render() {
    const o = this.options;
    const { devices, low } = this.overview();
    const part: "both" | "devices" | "low" = o.part ?? "both";
    const max = Number(o.max ?? (part === "low" ? 7 : 5));
    this.dropRows = part !== "devices"; // nach Dringlichkeit sortiert: lieber die letzte Zeile weglassen als halb zeigen
    const lowTitle = low.some((l) => l.until) ? t("Als Nächstes leer") : t("Batterie wechseln");
    const title = part === "low" ? lowTitle : t("Akkus");
    const label = o.label === false ? nothing : html`<div class="label">${o.label ?? title}</div>`;
    const lows = low.length
      ? html`${part === "both" ? html`<div class="sub">${lowTitle}</div>` : nothing}
          ${low.slice(0, max).map((l) => this.row(l, true))}
          ${low.length > max ? html`<div class="more">${t("+ {n} weitere", { n: low.length - max })}</div>` : nothing}`
      : html`<div class="calm">${anyIcon("check")}${part === "low" ? t("Alle Batterien in Ordnung") : t("Zubehör: alle Batterien in Ordnung")}</div>`;
    return html`${label} ${part !== "low" ? devices.map((d) => this.row(d, false)) : nothing} ${part !== "devices" ? lows : nothing}`;
  }
}

/* ───────── Größte Verbraucher ───────── */

interface ConsumerRow {
  id: string;
  name: string;
  kwh: number;
}

/**
 * Größte Verbraucher des Tages aus der Langzeit-Statistik (Verbrauch seit Mitternacht).
 * Geräte: die Einzelgeräte aus dem Energie-Dashboard von HA oder eine eigene Liste.
 * Optionen: label, count (3), devices [{entity, name}], exclude [ids].
 */
class AfConsumers extends AfTickingWidget {
  protected grows = true;
  static styles = [
    widgetStyles,
    rowStyles,
    css`
      .row > .rank {
        width: 1.4em;
        flex: none;
        font-size: calc(22px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .pct {
        font-size: calc(22px * var(--af-fs, 1));
      }
      .meter i {
        background: var(--af-accent);
      }
    `,
  ];

  private rows: ConsumerRow[] = [];
  private loaded = false;
  private key = "";

  protected willUpdate(): void {
    // Neu rechnen: neuer Tag, alle 10 Minuten oder geänderte Optionen
    const key = `${new Date().toDateString()}|${Math.floor(Date.now() / 600e3)}|${JSON.stringify([this.options.devices, this.options.exclude])}`;
    if (this.hass && key !== this.key) {
      this.key = key;
      void this.load();
    }
  }

  private async devices(): Promise<{ id: string; name?: string }[]> {
    const own = ((this.options.devices ?? []) as { entity: string; name?: string }[]).filter((d) => d.entity);
    if (own.length) return own.map((d) => ({ id: d.entity, name: d.name }));
    try {
      const prefs = await this.hass!.callWS<{ device_consumption?: { stat_consumption: string; name?: string }[] }>({ type: "energy/get_prefs" });
      return (prefs.device_consumption ?? []).map((d) => ({ id: d.stat_consumption, name: d.name }));
    } catch {
      return [];
    }
  }

  private async load(): Promise<void> {
    const exclude = new Set((this.options.exclude ?? []) as string[]);
    const list = (await this.devices()).filter((d) => !exclude.has(d.id));
    const rows = await Promise.all(
      list.map(async (d): Promise<ConsumerRow | null> => {
        try {
          const r = await this.hass!.callWS<{ change?: number | null }>({
            type: "recorder/statistic_during_period",
            statistic_id: d.id,
            calendar: { period: "day" },
            types: ["change"],
          });
          let kwh = typeof r.change === "number" ? r.change : NaN;
          const unit = String(stateOf(this.hass, d.id)?.attributes.unit_of_measurement ?? "kWh");
          if (unit === "Wh") kwh /= 1000;
          if (unit === "MWh") kwh *= 1000;
          if (!Number.isFinite(kwh) || kwh <= 0) return null;
          const name = d.name || String(stateOf(this.hass, d.id)?.attributes.friendly_name ?? d.id).replace(/\s*(energie|energy|energieverbrauch|verbrauch)$/i, "");
          return { id: d.id, name, kwh };
        } catch {
          return null;
        }
      }),
    );
    this.rows = rows.filter((r): r is ConsumerRow => !!r).sort((a, b) => b.kwh - a.kwh);
    this.loaded = true;
    this.requestUpdate();
  }

  render() {
    const o = this.options;
    const top = this.rows.slice(0, Number(o.count ?? 3));
    const max = top[0]?.kwh ?? 1;
    const label = o.label === false ? nothing : html`<div class="label">${o.label ?? t("Größte Verbraucher heute")}</div>`;
    if (!top.length) return html`${label}<div class="calm">${anyIcon("plug")}${this.loaded ? t("Heute noch kein Verbrauch gemessen") : t("Wird berechnet …")}</div>`;
    return html`${label}
      ${top.map(
        (r, i) => html`<div class="row">
          <div class="rank num">${i + 1}</div>
          <div class="grow">
            <div class="a">${r.name}</div>
            <div class="meter"><i style="width:${Math.max(3, (r.kwh / max) * 100)}%"></i></div>
          </div>
          <div class="end pct num">${fmt(r.kwh, r.kwh < 10 ? 2 : 1)} kWh</div>
        </div>`,
      )}`;
  }
}

define("af-agenda", AfAgenda);
define("af-consumers", AfConsumers);
define("af-batteries", AfBatteries);
define("af-appliances", AfAppliances);
define("af-covers", AfCovers);
