/** Familienseiten: Stundenplan, Essensplan und Aufgaben mit Sternen */
import { css, html, LitElement, nothing } from "lit";
import { addDays, COLORS, loadSpan, watchEvents, isoDay } from "../calendar";
import {
  bringFor, clockOf, FamilyLink, familyData, isDone, lessonsOn, mealIcon, nextReward, planDay, setTick, starsOf, subjectColors, subjectIcon, taskIcon, tasksOf, worth,
  type Child, type Kid, type Lesson, type Reward, type Task, type TimetableOptions,
} from "../family";
import { holidayData, watchHolidays } from "../holidays";
import { locale, t } from "../i18n";
import { anyIcon, iconSvg } from "../icons";
import { widgetStyles } from "../styles";
import type { Hass } from "../types";
import { dayDiff, fmtDate, fmtTime, relDay, startOfDay, weekdayShort } from "../util";
import { AfTickingWidget, define, type BigView } from "./base";

/** Aktion auf einer Familienseite: Das Display prüft, wer das darf (parent = mit PIN, wenn eine gesetzt ist) */
export interface FamilyAct {
  text: string;
  parent?: boolean;
  run: (hass: Hass, pin?: string) => Promise<void>;
  done?: string;
}
export const familyAct = (el: LitElement, detail: FamilyAct): boolean => el.dispatchEvent(new CustomEvent("af-family", { detail, bubbles: true, composed: true }));

export const kidColor = (k: { color?: string }, i: number): string => k.color || COLORS[1 + (i % (COLORS.length - 1))];
/** Bild der Person aus HA, sonst der Anfangsbuchstabe */
export const face = (hass: Hass | undefined, k: { name?: string; person?: string }) => {
  const pic = k.person && hass?.states[k.person]?.attributes.entity_picture;
  return html`<span class="face" aria-hidden="true">${pic ? html`<img src=${pic} alt="" />` : (k.name ?? "?").trim().charAt(0).toLocaleUpperCase()}</span>`;
};
export const familyStyles = css`
  .face {
    flex: none;
    display: grid;
    place-items: center;
    width: 1.9em;
    height: 1.9em;
    border-radius: 50%;
    overflow: hidden;
    font-weight: 500;
    line-height: 1;
    color: var(--af-ink);
    background: color-mix(in srgb, var(--c) 32%, transparent);
    box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--c) 80%, transparent);
  }
  .face img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const cap = (s: string): string => s.charAt(0).toLocaleUpperCase() + s.slice(1);
/** „Heute“, „Morgen, Montag“, „Montag, 11. Januar“ */
const dayTitle = (d: Date): string => {
  const n = dayDiff(d);
  return n === 0 ? cap(t("heute")) : n === 1 ? `${cap(t("morgen"))}, ${d.toLocaleDateString(locale(), { weekday: "long" })}` : n < 7 ? cap(relDay(d)) : fmtDate(d);
};

/** Zeichnet neu, wenn sich die Größe der Kachel ändert – die Anordnung hängt daran */
abstract class AfSizedWidget extends AfTickingWidget {
  private box?: ResizeObserver;
  private last = "";
  protected get size(): { w: number; h: number; fs: number } {
    if (!this.box && typeof ResizeObserver !== "undefined") {
      this.box = new ResizeObserver(() => `${this.offsetWidth}x${this.offsetHeight}` !== this.last && this.requestUpdate());
      this.box.observe(this);
    }
    this.last = `${this.offsetWidth}x${this.offsetHeight}`;
    return { w: this.offsetWidth, h: this.offsetHeight, fs: parseFloat(getComputedStyle(this).getPropertyValue("--af-fs")) || 1 };
  }
  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.box?.disconnect();
    this.box = undefined;
  }
}

/* ───────── Stundenplan ───────── */

/** Fächer des nächsten Schultags oder der ganzen Woche. Optionen: children [{name, color, person, mo … sa, bring}], times, length, view (week), week_ab, next_from, school_free, label. */
class AfTimetable extends AfSizedWidget {
  protected grows = true;
  private unwatch?: () => void;

  connectedCallback(): void {
    super.connectedCallback();
    this.unwatch = watchHolidays(() => this.requestUpdate());
  }
  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.unwatch?.();
  }

  private get kids(): Child[] {
    return ((this.options.children ?? []) as Child[]).filter((c) => c.name || c.mo || c.tu || c.we || c.th || c.fr);
  }

  /** Aus Home Assistant kommen nur die Bilder der Personen */
  protected watched() {
    return this.kids.map((c) => c.person);
  }

  /** Antippen: die ganze Woche */
  bigView(): BigView | undefined {
    return this.kids.length && this.options.view !== "week" ? { items: [{ view: "week" }], index: 0 } : undefined;
  }

  private renderDay(o: TimetableOptions, colors: Map<string, string>) {
    const now = this.now;
    const { day, free } = planDay(o, now, holidayData(this.hass));
    if (!day) return html`<div class="calm">${t("Kein Unterricht in Sicht")}</div>`;
    if (free !== undefined) return html`<div class="holiday">${iconSvg("sun")}<h2 class="display">${free || t("Schulfrei")}</h2><p>${t("Schule wieder am {day}", { day: fmtDate(day) })}</p></div>`;
    const min = dayDiff(day) === 0 ? now.getHours() * 60 + now.getMinutes() : -1;
    const kids = this.kids.map((c, i) => ({ c, i, list: lessonsOn(c, day, o) }));
    return html`<h2 class="display title">${dayTitle(day)}</h2>
      <div class="kids">
        ${kids.map(({ c, i, list }) => {
          const end = list.at(-1)?.end;
          const bring = bringFor(c, list);
          return html`<section style="--c:${kidColor(c, i)}">
            <header>${face(this.hass, c)}<b>${c.name}</b>${end !== undefined ? html`<em class="num">${t("bis {time}", { time: fmtTime(clockOf(end)) })}</em>` : nothing}</header>
            ${list.length
              ? html`<ol>${list.map((l) => {
                  const state = min < 0 || l.start === undefined || l.end === undefined ? "" : min >= l.end ? "past" : min >= l.start ? "now" : "";
                  return html`<li class=${state} style="--s:${colors.get(l.subject) ?? "var(--af-accent)"}">
                    <time class="num">${l.start === undefined ? (l.to > l.from ? `${l.from + 1}–${l.to + 1}` : l.from + 1) : fmtTime(clockOf(l.start))}</time>
                    <span class="sub">${anyIcon(subjectIcon(l.subject))}${l.subject}</span>
                  </li>`;
                })}</ol>`
              : html`<p class="calm">${t("Frei")}</p>`}
            ${bring.length ? html`<p class="bring">${iconSvg("backpack")}<span>${bring.join(", ")}</span></p>` : nothing}
          </section>`;
        })}
      </div>`;
  }

  private renderWeek(o: TimetableOptions, colors: Map<string, string>) {
    const today = startOfDay(this.now);
    // am Wochenende steht schon die nächste Woche da
    const wd = today.getDay();
    const monday = addDays(today, wd === 0 ? 1 : wd === 6 ? 2 : 1 - wd);
    const kids = this.kids;
    const days = Array.from({ length: kids.some((c) => c.sa) ? 6 : 5 }, (_, i) => addDays(monday, i));
    const times = String(o.times ?? "").split(",").map((x) => x.trim());
    const plans = kids.map((c) => days.map((d) => lessonsOn(c, d, o)));
    // gleich viele Zeilen für alle, damit dieselbe Stunde überall auf einer Höhe steht
    const rows = Math.max(1, ...plans.flat(2).map((l) => l.to + 1));
    return html`<div class="tables">${kids.map((c, i) => {
      const cols = plans[i];
      return html`<section style="--c:${kidColor(c, i)}">
        ${kids.length > 1 || c.name ? html`<header>${face(this.hass, c)}<b>${c.name}</b></header>` : nothing}
        <div class="table" style="--rows:${rows};--days:${days.length}">
          ${days.map((d, x) => html`<span class="dh ${d.getTime() === today.getTime() ? "today" : ""}" style="grid-column:${x + 2}">${weekdayShort(d)}</span>`)}
          ${Array.from({ length: rows }, (_, y) => html`<span class="hour num" style="grid-row:${y + 2}">${times[y] || y + 1}</span>`)}
          ${cols.map((list, x) => list.map((l: Lesson) => html`<span class="cell ${days[x].getTime() === today.getTime() ? "today" : ""}" style="grid-column:${x + 2};grid-row:${l.from + 2} / span ${l.to - l.from + 1};--s:${colors.get(l.subject) ?? "var(--af-accent)"}">${l.subject}</span>`))}
        </div>
      </section>`;
    })}</div>`;
  }

  render() {
    const o = this.options as TimetableOptions & { view?: string; label?: string | false };
    const kids = this.kids;
    if (!kids.length) return html`<div class="calm">${t("Trag im Studio ein Kind und seine Fächer ein.")}</div>`;
    const { w, h } = this.size;
    const week = o.view === "week";
    // nebeneinander, solange jedes Kind genug Breite hat
    this.toggleAttribute("stacked", !!w && kids.length > 1 && (week ? w / kids.length < 430 : w / kids.length < 200 || h > w * 1.4));
    const colors = subjectColors(kids);
    return html`${o.label ? html`<div class="label">${o.label}</div>` : nothing}${week ? this.renderWeek(o, colors) : this.renderDay(o, colors)}`;
  }

  static styles = [
    widgetStyles,
    familyStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        gap: calc(14px * var(--af-dense, 1));
      }
      .title {
        margin: 0;
        font-size: calc(36px * var(--af-fs, 1));
        font-weight: var(--af-display-weight, 400);
        line-height: 1.15;
      }
      .kids,
      .tables {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(0, 1fr);
        gap: 28px;
        flex: 1;
        min-height: 0;
      }
      :host([stacked]) :is(.kids, .tables) {
        grid-auto-flow: row;
        grid-auto-columns: auto;
        grid-auto-rows: auto;
        align-content: start;
        gap: calc(36px * var(--af-dense, 1));
      }
      :host([stacked]) .tables {
        grid-auto-rows: minmax(0, 1fr);
        align-content: stretch;
      }
      section {
        min-width: 0;
      }
      header {
        display: flex;
        align-items: center;
        gap: 12px;
        padding-bottom: calc(10px * var(--af-dense, 1) + 2px);
        font-size: calc(24px * var(--af-fs, 1));
      }
      header b {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        font-weight: 500;
      }
      header em {
        font-style: normal;
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      ol {
        margin: 0;
        padding: 0;
        list-style: none;
      }
      li {
        position: relative;
        display: flex;
        align-items: center;
        gap: 14px;
        padding: calc(9px * var(--af-dense, 1)) 0;
        border-top: 1px solid var(--af-line);
        font-size: calc(24px * var(--af-fs, 1));
        line-height: 1.2;
      }
      li time {
        flex: none;
        min-width: 2.9em;
        font-size: 0.78em;
        color: var(--af-ink-2);
      }
      .sub {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .sub .ic {
        flex: none;
        width: 1.15em;
        height: 1.15em;
        color: var(--s);
      }
      li.past {
        opacity: 0.45;
      }
      li.now {
        font-weight: 500;
      }
      li.now::before {
        content: "";
        position: absolute;
        inset: 2px -12px;
        z-index: -1;
        border-radius: min(var(--af-card-radius, 12px), 12px);
        background: color-mix(in srgb, var(--s) 20%, transparent);
      }
      section {
        position: relative;
        z-index: 0;
      }
      .bring {
        display: flex;
        align-items: center;
        gap: 10px;
        margin: calc(10px * var(--af-dense, 1)) 0 0;
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-accent-text);
      }
      .bring .ic {
        flex: none;
        width: 1.3em;
        height: 1.3em;
      }
      .holiday {
        margin: auto 0;
        display: grid;
        justify-items: start;
        gap: 8px;
      }
      .holiday .ic {
        width: calc(64px * var(--af-fs, 1));
        height: calc(64px * var(--af-fs, 1));
        color: var(--af-accent);
      }
      .holiday h2 {
        margin: 0;
        font-size: calc(48px * var(--af-fs, 1));
        font-weight: var(--af-display-weight, 400);
        line-height: 1.1;
      }
      .holiday p {
        margin: 0;
        font-size: calc(24px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }

      /* ── Woche ── */
      .tables section {
        display: flex;
        flex-direction: column;
        min-height: 0;
      }
      .table {
        flex: 1;
        min-height: 0;
        display: grid;
        grid-template-columns: auto repeat(var(--days), minmax(0, 1fr));
        align-content: start;
        grid-template-rows: auto repeat(var(--rows), minmax(calc(28px * var(--af-fs, 1)), 72px));
        gap: 5px;
      }
      .dh,
      .hour {
        align-self: center;
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .dh {
        padding-bottom: 4px;
        text-align: center;
      }
      .dh.today {
        color: var(--af-accent-text);
        font-weight: 500;
      }
      .hour {
        grid-column: 1;
        padding-right: 8px;
        font-size: calc(16px * var(--af-fs, 1));
      }
      .cell {
        display: grid;
        place-items: center;
        min-width: 0;
        padding: 0 6px;
        overflow: hidden;
        text-align: center;
        font-size: calc(18px * var(--af-fs, 1));
        line-height: 1.15;
        overflow-wrap: anywhere;
        hyphens: auto;
        border-radius: min(var(--af-card-radius, 10px), 10px);
        background: color-mix(in srgb, var(--s) 20%, transparent);
      }
      .cell.today {
        background: color-mix(in srgb, var(--s) 38%, transparent);
      }
    `,
  ];
}
define("af-timetable", AfTimetable);

/* ───────── Essensplan ───────── */

/** Was es zu essen gibt. Optionen: view (today), days, calendar (statt der eigenen Einträge, z. B. aus Mealie), edit (bool), label. */
class AfMeals extends AfSizedWidget {
  protected grows = true;
  private readonly link = new FamilyLink(this);
  private fromCalendar?: Record<string, string>;
  private unwatch?: () => void;

  connectedCallback(): void {
    super.connectedCallback();
    this.unwatch = watchEvents(() => this.requestUpdate());
  }
  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.unwatch?.();
  }

  /** Antippen: die nächsten zwei Wochen, zum Eintragen – aus einem Kalender kommt der Plan von woanders */
  bigView(): BigView | undefined {
    return this.options.calendar ? undefined : { items: [{}], index: 0 };
  }

  private get meals(): Record<string, string> {
    const id = this.options.calendar as string | undefined;
    if (!id) return familyData()?.meals ?? {};
    const today = startOfDay(this.now);
    if (this.hass)
      void loadSpan(this.hass, [id], today, addDays(today, 15)).then((events) => {
        const next: Record<string, string> = {};
        for (const e of events) {
          const key = e.start.slice(0, 10);
          next[key] = next[key] ? `${next[key]}, ${e.summary}` : e.summary;
        }
        if (JSON.stringify(next) === JSON.stringify(this.fromCalendar)) return;
        this.fromCalendar = next;
        this.requestUpdate();
      });
    return this.fromCalendar ?? {};
  }

  render() {
    const o = this.options;
    void this.link;
    const meals = this.meals;
    const today = startOfDay(this.now);
    const head = o.label === false ? nothing : html`<div class="label">${o.label ?? t("Essensplan")}</div>`;
    const { w, h, fs } = this.size;
    if (o.view === "today") {
      const [a, b] = [meals[isoDay(today)], meals[isoDay(addDays(today, 1))]];
      return html`${head}<div class="big">${a ? anyIcon(mealIcon(a)) : iconSvg("food")}
        <h2 class="display">${a ?? t("Noch nichts geplant")}</h2>
        ${b ? html`<p><span>${cap(t("morgen"))}</span> ${b}</p>` : nothing}</div>`;
    }
    const n = Math.min(14, Math.max(2, Math.round(Number(o.days ?? 7))));
    // breit und flach: Tage nebeneinander, sonst untereinander
    this.toggleAttribute("wide", !!w && w > h * 1.7 && w / n > 130 * fs);
    return html`${head}
      <ol style="--n:${n}">${Array.from({ length: n }, (_, i) => addDays(today, i)).map((d, i) => {
        const text = meals[isoDay(d)];
        return html`<li class="${i ? "" : "today"} ${text ? "" : "open"}"><span class="day">${i ? weekdayShort(d) : cap(t("heute"))}</span>${anyIcon(text ? mealIcon(text) : "food")}<b>${text ?? "–"}</b></li>`;
      })}</ol>`;
  }

  static styles = [
    widgetStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
      }
      ol {
        flex: 1;
        min-height: 0;
        margin: 10px 0 0;
        padding: 0;
        list-style: none;
        display: flex;
        flex-direction: column;
      }
      li {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: calc(11px * var(--af-dense, 1)) 0;
        border-top: 1px solid var(--af-line);
        font-size: calc(26px * var(--af-fs, 1));
        line-height: 1.2;
      }
      .day {
        flex: none;
        width: 3em;
        font-size: 0.8em;
        color: var(--af-ink-2);
      }
      li .ic {
        flex: none;
        width: 1.3em;
        height: 1.3em;
        color: var(--af-accent);
      }
      li b {
        min-width: 0;
        font-weight: 400;
        overflow-wrap: anywhere;
      }
      .open {
        color: var(--af-ink-3);
      }
      .open .ic {
        color: inherit;
        opacity: 0.5;
      }
      .today {
        border-top: 0;
        font-size: calc(34px * var(--af-fs, 1));
      }
      .today .day {
        width: calc(3em * 26 / 34);
        color: var(--af-accent-text);
      }
      .today .ic {
        width: 1em;
        height: 1em;
      }
      :host([wide]) ol {
        display: grid;
        grid-template-columns: repeat(var(--n), minmax(0, 1fr));
        gap: 10px;
      }
      :host([wide]) li {
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
        padding: 16px 14px;
        border: 0;
        border-radius: min(var(--af-card-radius, 14px), 14px);
        background: color-mix(in srgb, var(--af-ink) 5%, transparent);
        font-size: calc(23px * var(--af-fs, 1));
        hyphens: auto;
      }
      :host([wide]) .today {
        background: color-mix(in srgb, var(--af-accent) 18%, transparent);
      }
      :host([wide]) .day {
        width: auto;
      }
      :host([wide]) li .ic {
        width: 1.9em;
        height: 1.9em;
      }
      .big {
        margin: auto 0;
      }
      .big .ic {
        width: calc(72px * var(--af-fs, 1));
        height: calc(72px * var(--af-fs, 1));
        color: var(--af-accent);
      }
      .big h2 {
        margin: 12px 0 0;
        font-size: calc(54px * var(--af-fs, 1));
        font-weight: var(--af-display-weight, 400);
        line-height: 1.08;
        overflow-wrap: anywhere;
      }
      .big p {
        margin: 16px 0 0;
        font-size: calc(24px * var(--af-fs, 1));
      }
      .big p span {
        margin-right: 0.5em;
        color: var(--af-ink-2);
      }
    `,
  ];
}
define("af-meals", AfMeals);

/* ───────── Aufgaben mit Sternen ───────── */

/** Kinder haken ab und sammeln Sterne. Optionen: kids [{name, color, person}], tasks [{name, icon, kids, days, turn, stars}], rewards [{name, stars}], stars (bool), label. */
class AfChores extends AfSizedWidget {
  protected grows = true;
  private readonly link = new FamilyLink(this);
  /** Kind, das gerade eben alles geschafft hat – dafür fliegt der Stern */
  private cheer = "";

  /** Aus Home Assistant kommen nur die Bilder der Personen */
  protected watched() {
    return ((this.options.kids ?? []) as Kid[]).map((k) => k.person);
  }

  bigView(): BigView | undefined {
    return this.options.stars !== false && (this.options.kids ?? []).length ? { items: [{}], index: 0 } : undefined;
  }

  private tap(e: Event, kid: Kid, x: Task, all: Task[]): void {
    e.stopPropagation(); // nicht die Großansicht öffnen
    const day = startOfDay(this.now);
    const on = !isDone(familyData(), day, kid, x);
    const name = kid.name!.trim();
    this.cheer = on && all.every((y) => y === x || isDone(familyData(), day, kid, y)) ? name : "";
    familyAct(this, { text: x.name!, run: (hass) => setTick(hass, { day, kid: name, task: x.name!.trim(), on, stars: this.options.stars === false ? 0 : worth(x) }) });
  }

  render() {
    const o = this.options;
    void this.link;
    const kids = ((o.kids ?? []) as Kid[]).filter((k) => k.name?.trim());
    const tasks = (o.tasks ?? []) as Task[];
    if (!kids.length || !tasks.length) return html`<div class="calm">${t("Trag im Studio Kinder und Aufgaben ein.")}</div>`;
    const d = familyData();
    const day = startOfDay(this.now);
    const stars = o.stars !== false;
    const { w, h } = this.size;
    this.toggleAttribute("stacked", !!w && kids.length > 1 && (w / kids.length < 220 || h > w * 1.4));
    return html`${o.label === false ? nothing : html`<div class="label">${o.label ?? t("Aufgaben heute")}</div>`}
      <div class="kids">
        ${kids.map((kid, i) => {
          const list = tasksOf(tasks, kids, kid, day);
          const done = list.filter((x) => isDone(d, day, kid, x)).length;
          const all = list.length > 0 && done === list.length;
          const have = starsOf(d, kid);
          const goal = stars ? nextReward((o.rewards ?? []) as Reward[], have) : undefined;
          return html`<section class="${all ? "all" : ""} ${all && this.cheer === kid.name!.trim() ? "cheer" : ""}" style="--c:${kidColor(kid, i)};--done:${list.length ? done / list.length : 0}">
            <header><span class="ring">${face(this.hass, kid)}</span><b>${kid.name}</b>${stars ? html`<span class="stars num" aria-label=${t("Sterne: {n}", { n: have })}>${iconSvg("star")}${have}</span>` : nothing}</header>
            ${list.map((x) => {
              const on = isDone(d, day, kid, x);
              const n = worth(x);
              return html`<button class=${on ? "on" : ""} role="checkbox" aria-checked=${on ? "true" : "false"} @click=${(e: Event) => this.tap(e, kid, x, list)}>
                <i class="box">${on ? iconSvg("tick") : nothing}</i>${anyIcon(taskIcon(x), "kind")}<span>${x.name}</span>${stars && n > 1 ? html`<small class="num">+${n}</small>` : nothing}
              </button>`;
            })}
            ${all ? html`<p class="yay">${iconSvg("star")}${t("Alles geschafft!")}</p>` : list.length ? nothing : html`<p class="calm">${t("Heute nichts zu tun")}</p>`}
            ${goal
              ? html`<div class="goal"><span>${have >= Number(goal.stars) ? t("Reicht für: {name}", { name: goal.name! }) : goal.name}</span><b class="num">${have} / ${goal.stars}</b><i style="--p:${Math.min(1, have / Number(goal.stars))}"></i></div>`
              : nothing}
          </section>`;
        })}
      </div>`;
  }

  static styles = [
    widgetStyles,
    familyStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        gap: calc(12px * var(--af-dense, 1));
      }
      .kids {
        flex: 1;
        min-height: 0;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(0, 1fr);
        gap: 28px;
      }
      :host([stacked]) .kids {
        grid-auto-flow: row;
        grid-auto-columns: auto;
        align-content: start;
        gap: calc(44px * var(--af-dense, 1));
      }
      section {
        position: relative;
        min-width: 0;
        display: flex;
        flex-direction: column;
      }
      header {
        display: flex;
        align-items: center;
        gap: 14px;
        padding-bottom: calc(12px * var(--af-dense, 1));
        font-size: calc(26px * var(--af-fs, 1));
      }
      header b {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        font-weight: 500;
      }
      /* Ring um das Gesicht: so viel ist geschafft */
      .ring {
        position: relative;
        display: grid;
        padding: 7px;
      }
      .ring::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: 50%;
        background: conic-gradient(var(--c) calc(var(--done) * 360deg), color-mix(in srgb, var(--c) 22%, transparent) 0);
        -webkit-mask: radial-gradient(closest-side, transparent calc(100% - 4.5px), #000 calc(100% - 4px));
        mask: radial-gradient(closest-side, transparent calc(100% - 4.5px), #000 calc(100% - 4px));
      }
      .ring .face {
        box-shadow: none;
      }
      .stars {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .stars .ic,
      .yay .ic {
        width: 1.1em;
        height: 1.1em;
        fill: var(--af-accent);
        color: var(--af-accent);
      }
      button {
        display: flex;
        align-items: center;
        gap: 14px;
        width: 100%;
        min-height: calc(40px + 16px * var(--af-dense, 1));
        padding: calc(6px * var(--af-dense, 1)) 4px;
        border: 0;
        border-top: 1px solid var(--af-line);
        background: none;
        color: inherit;
        font: inherit;
        font-size: calc(24px * var(--af-fs, 1));
        line-height: 1.2;
        text-align: left;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }
      button:focus-visible {
        outline: 3px solid var(--af-accent);
        outline-offset: -3px;
        border-radius: 8px;
      }
      button span {
        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
      }
      button small {
        font-size: 0.75em;
        color: var(--af-accent-text);
      }
      .kind {
        flex: none;
        width: 1.2em;
        height: 1.2em;
        color: var(--af-ink-2);
      }
      .box {
        flex: none;
        display: grid;
        place-items: center;
        width: 1.35em;
        height: 1.35em;
        border-radius: 50%;
        box-shadow: inset 0 0 0 2px var(--af-ink-3);
        transition: background 0.25s ease, box-shadow 0.25s ease;
      }
      .on .box {
        background: var(--c);
        box-shadow: none;
        color: #fff;
      }
      .box svg {
        width: 0.95em;
        height: 0.95em;
        stroke-width: 2.6;
      }
      .on span,
      .on .kind {
        color: var(--af-ink-3);
      }
      .yay {
        display: flex;
        align-items: center;
        gap: 10px;
        margin: calc(14px * var(--af-dense, 1)) 0 0;
        font-size: calc(24px * var(--af-fs, 1));
        font-weight: 500;
      }
      .goal {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 0 12px;
        margin-top: auto;
        padding-top: calc(14px * var(--af-dense, 1));
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .goal b {
        font-weight: 400;
      }
      .goal i {
        flex: 0 0 100%;
        height: 6px;
        margin-top: 8px;
        border-radius: 3px;
        background: linear-gradient(90deg, var(--af-accent) calc(var(--p) * 100%), color-mix(in srgb, var(--af-ink) 12%, transparent) 0);
      }
      .cheer .yay .ic {
        animation: cheer 1.1s var(--af-ease, ease) both;
      }
      .cheer .box {
        animation: pop 0.5s var(--af-ease, ease) both;
      }
      @keyframes cheer {
        0% {
          transform: scale(0) rotate(-140deg);
        }
        60% {
          transform: scale(1.7) rotate(12deg);
        }
        100% {
          transform: none;
        }
      }
      @keyframes pop {
        50% {
          transform: scale(1.22);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .cheer :is(.box, .ic) {
          animation: none;
        }
      }
    `,
  ];
}
define("af-chores", AfChores);

