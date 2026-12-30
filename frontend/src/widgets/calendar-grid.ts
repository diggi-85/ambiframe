/** Woche und Monat zeichnen – dieselben Ansichten in der Termin-Kachel und im großen Kalender */
import { css, html, nothing } from "lit";
import { addDays, daysOf, eventsOn, isoDay, isOver, startOf, weekBars, weekNumber } from "../calendar";
import { isAllDay, type CalEvent } from "../data";
import { locale, t } from "../i18n";
import { fmtTime, startOfDay, weekdayShort } from "../util";

export interface GridOptions {
  events: CalEvent[];
  color: (e: CalEvent) => string;
  now: Date;
  /** Feiertage je Tag (JJJJ-MM-TT → Name) */
  holidays?: Map<string, string>;
}

const weekend = (d: Date): boolean => d.getDay() % 6 === 0;

/** Höhe einer Terminzeile und der Zahl darüber (Bühnen-Pixel bei normaler Schrift) */
export const LANE = 27;
export const HEAD = 36;

export interface MonthOptions extends GridOptions {
  days: Date[];
  /** fehlt = alle Tage gehören dazu */
  month?: number;
  /** Zeilen je Tag; 0 = nur Punkte */
  rows: number;
  weekNumbers?: boolean;
  /** schmale Tage: Titel ohne Uhrzeit */
  narrow?: boolean;
  selected?: Date;
  pick?: (d: Date) => void;
}
export const monthView = (o: MonthOptions) => {
  const weeks = Array.from({ length: o.days.length / 7 }, (_, i) => o.days.slice(i * 7, i * 7 + 7));
  const today = startOfDay(o.now).getTime();
  const kw = o.weekNumbers ? 1 : 0;
  return html`<div class="month ${kw ? "kw" : ""} ${o.rows ? "" : "dots"} ${o.narrow ? "narrow" : ""}" style="--weeks:${weeks.length};--rows:${o.rows}">
    <div class="wdays">${kw ? html`<span></span>` : nothing}${weeks[0].map((d) => html`<span class=${weekend(d) ? "we" : ""}>${weekdayShort(d)}</span>`)}</div>
    ${weeks.map((w) => {
      const bars = weekBars(o.events, w[0]);
      return html`<div class="week">
        ${kw ? html`<span class="no num">${weekNumber(w[0])}</span>` : nothing}
        ${w.map((d, i) => {
          const at = d.getTime();
          const list = bars.filter((b) => b.col <= i && i < b.col + b.span);
          const more = o.rows ? list.filter((b) => b.lane >= o.rows).length : 0;
          const free = o.holidays?.get(isoDay(d));
          const cls = `mday ${at === today ? "today" : at < today ? "past" : ""} ${o.month === undefined || d.getMonth() === o.month ? "" : "out"} ${weekend(d) || free ? "we" : ""} ${o.selected && at === o.selected.getTime() ? "sel" : ""}`;
          const inner = html`<b class="num">${o.month === undefined && d.getDate() === 1 ? d.toLocaleDateString(locale(), { day: "numeric", month: "numeric" }) : d.getDate()}</b>${free && o.rows ? html`<small>${free}</small>` : nothing}${more ? html`<em class="num">+${more}</em>` : nothing}
            ${o.rows || !list.length ? nothing : html`<span class="pts">${list.slice(0, 4).map((b) => html`<i style="--c:${o.color(b.e)}"></i>`)}</span>`}`;
          return o.pick
            ? html`<button class=${cls} style="grid-column:${i + 1 + kw}" aria-pressed=${cls.endsWith("sel") ? "true" : "false"} aria-label=${`${d.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" })}, ${t("Termine: {n}", { n: list.length })}`} @click=${() => o.pick!(d)}>${inner}</button>`
            : html`<div class=${cls} style="grid-column:${i + 1 + kw}">${inner}</div>`;
        })}
        ${o.rows
          ? bars
              .filter((b) => b.lane < o.rows)
              .map((b) => {
                const solid = b.span > 1 || isAllDay(b.e) || b.before || b.after;
                return html`<span class="ev ${solid ? "solid" : ""} ${b.before ? "before" : ""} ${b.after ? "after" : ""} ${isOver(b.e, o.now) ? "over" : ""}" style="grid-column:${b.col + 1 + kw} / span ${b.span};grid-row:${b.lane + 2};--c:${o.color(b.e)}">
                  ${solid ? nothing : html`<time class="num">${fmtTime(startOf(b.e))}</time>`}<span>${b.e.summary}</span></span>`;
              })
          : nothing}
      </div>`;
    })}
  </div>`;
};

export interface WeekOptions extends GridOptions {
  from: Date;
  days: number;
  /** schmal oder hochkant: die Tage stehen untereinander */
  stacked?: boolean;
  /** Schrift größer, wenn Platz ist */
  scale?: number;
  location?: boolean;
}
export const weekView = (o: WeekOptions) => {
  const today = startOfDay(o.now).getTime();
  return html`<div class="cols ${o.stacked ? "stacked" : ""}" style="--n:${o.days};--g:${o.scale ?? 1}">
    ${Array.from({ length: o.days }, (_, i) => addDays(o.from, i)).map((d) => {
      const at = d.getTime();
      const free = o.holidays?.get(isoDay(d));
      const list = eventsOn(o.events, d);
      return html`<section class="${at === today ? "today" : at < today ? "past" : ""} ${weekend(d) || free ? "we" : ""}">
        <header><span>${weekdayShort(d)}</span><b class="num">${d.getDate()}</b>${free ? html`<small>${free}</small>` : nothing}</header>
        <div class="list">
          ${list.map((e) => {
            const [a, b] = daysOf(e);
            const all = isAllDay(e) || (a < d && b > d);
            const time = all ? "" : a < d ? t("bis {time}", { time: fmtTime(new Date(e.end)) }) : fmtTime(startOf(e));
            return html`<div class="ev ${all ? "solid" : ""} ${isOver(e, o.now) ? "over" : ""}" style="--c:${o.color(e)}">
              ${time ? html`<time class="num">${time}</time>` : nothing}<span>${e.summary}</span>
              ${o.location !== false && e.location && !all ? html`<small>${e.location.split(",")[0]}</small>` : nothing}
            </div>`;
          })}
          <em class="num" hidden></em>
        </div>
      </section>`;
    })}
  </div>`;
};

/** Was in eine Tagesspalte nicht passt, weicht einem „+3“ – nie ein halb abgeschnittener Termin */
export const trimDays = (root: ParentNode): void => {
  for (const list of root.querySelectorAll<HTMLElement>(".cols .list")) {
    const items = [...list.querySelectorAll<HTMLElement>(".ev")];
    const more = list.querySelector<HTMLElement>("em")!;
    for (const i of items) i.style.removeProperty("display");
    more.hidden = true;
    const over = () => list.scrollHeight > list.clientHeight + 1;
    let n = 0;
    while (over() && items.length) {
      items.pop()!.style.display = "none";
      more.hidden = false;
      more.textContent = `+${++n}`;
    }
  }
};

export const legend = (list: { name: string; color: string }[]) => (list.length > 1 ? html`<div class="legend">${list.map((l) => html`<span style="--c:${l.color}">${l.name}</span>`)}</div>` : nothing);

export const calendarStyles = css`
  .month,
  .cols {
    --lane: calc(${LANE}px * var(--af-fs, 1));
    --cell: color-mix(in srgb, var(--af-ink) 5%, transparent);
    flex: 1;
    min-height: 0;
    min-width: 0;
  }
  .ev {
    --tint: color-mix(in srgb, var(--c) 24%, transparent);
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    box-sizing: border-box;
    border-radius: min(var(--af-card-radius, 8px), 7px);
    color: var(--af-ink);
  }
  .ev > span {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .ev time {
    flex: none;
    color: var(--af-ink-2);
  }
  .over {
    opacity: 0.5;
  }

  /* ── Monat ── */
  .month {
    display: grid;
    grid-template-rows: auto repeat(var(--weeks), minmax(0, 1fr));
    gap: 5px 0;
  }
  .wdays,
  .week {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    column-gap: 5px;
  }
  .kw :is(.wdays, .week),
  .kw.month > .wdays {
    grid-template-columns: 30px repeat(7, minmax(0, 1fr));
  }
  .wdays span {
    padding: 0 0 4px 10px;
    font-size: calc(16px * var(--af-fs, 1));
    letter-spacing: 0.04em;
    color: var(--af-ink-2);
  }
  .no {
    grid-row: 1;
    align-self: center;
    font-size: calc(14px * var(--af-fs, 1));
    color: var(--af-ink-3);
  }
  .week {
    grid-template-rows: calc(${HEAD}px * var(--af-fs, 1)) repeat(var(--rows), var(--lane)) minmax(0, 1fr);
    position: relative;
  }
  .mday {
    grid-row: 1 / -1;
    display: flex;
    align-items: center;
    align-content: flex-start;
    gap: 7px;
    height: 100%;
    min-width: 0;
    box-sizing: border-box;
    padding: 0 8px 0 6px;
    border: 0;
    border-radius: min(var(--af-card-radius, 10px), 10px);
    background: var(--cell);
    color: var(--af-ink);
    font: inherit;
    text-align: left;
  }
  /* Zahl und Feiertag stehen in der Kopfzeile, die Termine darunter liegen im Raster der Woche */
  .month:not(.dots) .mday {
    align-items: flex-start;
    line-height: calc(${HEAD}px * var(--af-fs, 1));
  }
  .mday b {
    flex: none;
    min-width: 1.5em;
    text-align: center;
    font-weight: 500;
    font-size: calc(18px * var(--af-fs, 1));
  }
  .mday small {
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-size: calc(14px * var(--af-fs, 1));
    color: var(--af-accent-text);
  }
  .mday em {
    margin-left: auto;
    font-style: normal;
    font-size: calc(15px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .mday.we {
    background: color-mix(in srgb, var(--af-ink) 9%, transparent);
  }
  .mday.past b {
    color: var(--af-ink-3);
  }
  .mday.out {
    background: none;
  }
  .mday.out b {
    color: var(--af-ink-3);
    opacity: 0.7;
  }
  .today b {
    color: var(--af-bg);
    background: var(--af-accent);
    border-radius: 999px;
  }
  .month:not(.dots) .mday b {
    line-height: 1.5;
    margin-top: calc(4px * var(--af-fs, 1));
  }
  .mday.today {
    box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--af-accent) 70%, transparent);
  }
  .month .ev {
    position: relative;
    pointer-events: none;
    height: calc(var(--lane) - 4px);
    margin: 0 5px;
    padding: 0 7px 0 10px;
    font-size: calc(15.5px * var(--af-fs, 1));
    line-height: 1.2;
  }
  .month .ev.solid {
    background: var(--tint);
    padding-left: 10px;
  }
  /* Farbstrich vorn – auch ohne Farbsinn trennt er die Termine */
  .month .ev:not(.before)::before,
  .cols .ev::before {
    content: "";
    position: absolute;
    left: 0;
    top: 15%;
    bottom: 15%;
    width: 3.5px;
    border-radius: 2px;
    background: var(--c);
  }
  .month .before {
    margin-left: 0;
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
  }
  .month .after {
    margin-right: 0;
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }
  .narrow .ev {
    padding: 0 3px 0 7px;
    margin: 0 2px;
    font-size: calc(14.5px * var(--af-fs, 1));
  }
  .narrow .ev time {
    display: none;
  }
  .narrow .mday {
    padding: 0 4px 0 2px;
    gap: 2px;
  }
  /* klein: nur Punkte unter der Zahl */
  .dots .week {
    grid-template-rows: minmax(0, 1fr);
  }
  .dots .mday {
    flex-direction: column;
    justify-content: center;
    gap: 3px;
    padding: 0;
  }
  .dots .wdays span {
    padding-left: 0;
    text-align: center;
  }
  .pts {
    display: flex;
    gap: 3px;
    height: 6px;
  }
  .pts i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--c);
  }
  button.mday {
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .mday.sel {
    background: color-mix(in srgb, var(--af-accent) 20%, transparent);
    box-shadow: inset 0 0 0 2px var(--af-accent);
  }
  button.mday:focus-visible {
    outline: 3px solid var(--af-accent);
    outline-offset: 1px;
  }

  /* ── Woche ── */
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--n), minmax(0, 1fr));
    gap: 8px;
  }
  .cols section {
    display: flex;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    padding: 10px 8px 8px;
    box-sizing: border-box;
    border-radius: min(var(--af-card-radius, 14px), 14px);
    background: var(--cell);
  }
  .cols section.we {
    background: color-mix(in srgb, var(--af-ink) 9%, transparent);
  }
  .cols section.today {
    box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--af-accent) 70%, transparent);
  }
  .cols section.past {
    opacity: 0.55;
  }
  .past .over {
    opacity: 1;
  }
  .cols header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 0 6px;
    padding: 0 4px 8px;
    font-size: calc(18px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .cols header b {
    font-weight: 500;
    font-size: calc(28px * var(--af-fs, 1) * var(--g, 1));
    line-height: 1.15;
    color: var(--af-ink);
  }
  .cols .today header b {
    padding: 0 0.35em;
    color: var(--af-bg);
  }
  .cols header small {
    flex-basis: 100%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-size: calc(14px * var(--af-fs, 1));
    color: var(--af-accent-text);
  }
  .cols .list {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: hidden;
  }
  .cols .ev {
    position: relative;
    flex: none;
    flex-direction: column;
    align-items: stretch;
    gap: 1px;
    padding: 7px 8px 8px 13px;
    font-size: calc(17px * var(--af-fs, 1) * var(--g, 1));
    line-height: 1.25;
    background: color-mix(in srgb, var(--c) 13%, transparent);
  }
  .cols .ev.solid {
    background: var(--tint);
  }
  .cols .ev > span {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    white-space: normal;
    overflow-wrap: anywhere;
    hyphens: auto;
  }
  .cols .ev time,
  .cols .ev small {
    font-size: calc(15px * var(--af-fs, 1) * var(--g, 1));
    color: var(--af-ink-2);
  }
  .cols .ev small {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .cols em {
    padding: 0 4px;
    font-style: normal;
    font-size: calc(16px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .cols.stacked {
    grid-template-columns: none;
    grid-template-rows: repeat(var(--n), minmax(0, 1fr));
  }
  .stacked section {
    flex-direction: row;
    gap: 14px;
    padding: 8px 10px;
  }
  .stacked header {
    flex: none;
    flex-direction: column;
    justify-content: flex-start;
    width: calc(84px * var(--af-fs, 1));
    padding: 0;
    gap: 0;
  }
  .stacked header small {
    flex-basis: auto;
    max-width: 100%;
  }
  .stacked .list {
    flex-direction: row;
    flex-wrap: wrap;
    align-content: flex-start;
  }
  .stacked .ev {
    max-width: 100%;
  }

  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 18px;
    font-size: calc(16px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  .legend span::before {
    content: "";
    display: inline-block;
    width: 10px;
    height: 10px;
    margin-right: 7px;
    border-radius: 3px;
    background: var(--c);
  }
`;
