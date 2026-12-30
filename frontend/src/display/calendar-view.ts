/** Großer Kalender in der Großansicht: durch die Monate blättern, einen Tag ansehen, Termine eintragen und löschen */
import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { addDays, addEvent, colorOf, daysOf, deletable, endOf, eventsOn, firstWeekday, isOver, legendOf, loadSpan, monthDays, removeEvent, startOf, watchEvents, writable, type CalColor } from "../calendar";
import { isAllDay, type CalEvent, type DisplayContext } from "../data";
import { holidayNames, watchHolidays } from "../holidays";
import { iconSvg } from "../icons";
import { errText, locale, t } from "../i18n";
import type { Hass } from "../types";
import { dayDiff, fmtDate, fmtTime, nameOf, relDay, startOfDay } from "../util";
import { calendarStyles, HEAD, LANE, legend, monthView } from "../widgets/calendar-grid";
import { typeInto, type KeyEvent } from "./keys";
import { sheetStyles } from "./sheet-styles";

const SWIPE = 60;
const LENGTHS = [15, 30, 45, 60, 90, 120, 180, 240];
const KEEP = "ambiframe-calendar";
/** Zuletzt gewählter Kalender – je Gerät */
const lastUsed = (set?: string): string | null => {
  try {
    if (set) localStorage.setItem(KEEP, set);
    return localStorage.getItem(KEEP);
  } catch {
    return null; // gesperrter Speicher: dann eben der erste
  }
};

interface Draft {
  summary: string;
  day: Date;
  allDay: boolean;
  hour: number;
  minute: number;
  minutes: number;
  calendar: string;
}

export class AfCalendarBig extends LitElement {
  static properties = {
    hass: { attribute: false },
    ctx: { attribute: false },
    options: { attribute: false },
    control: { type: Boolean },
    portrait: { type: Boolean, reflect: true },
    month: { state: true },
    day: { state: true },
    draft: { state: true },
    events: { state: true },
    sure: { state: true },
    busySaving: { state: true },
    problem: { state: true },
    native: { state: true },
  };

  hass?: Hass;
  ctx?: DisplayContext;
  options: Record<string, any> = {};
  /** Bedienen erlaubt (nicht für Gäste, Kinder und „nur ansehen“) */
  control = false;
  portrait = false;
  private month = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  private day = startOfDay(new Date());
  private draft?: Draft;
  private events: CalEvent[] = [];
  /** Termin, bei dem „Löschen“ schon einmal gedrückt wurde */
  private sure?: CalEvent;
  private busySaving = false;
  private problem = "";
  /** Tastatur des Geräts statt der eigenen */
  private native = false;
  private unwatch: (() => void)[] = [];
  private size?: ResizeObserver;
  private from?: { x: number; y: number };
  private swiped = false;

  /** Beim Eintragen schließt sich die Großansicht nicht nach ein paar Sekunden Nachdenken */
  get busy(): boolean {
    return !!this.draft;
  }

  private get ids(): string[] {
    return (this.options.calendars ?? []) as string[];
  }
  private get people(): CalColor[] {
    return (this.options.people ?? []) as CalColor[];
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.unwatch = [watchEvents(() => this.load()), watchHolidays(() => this.requestUpdate())];
    if (typeof ResizeObserver !== "undefined") {
      this.size = new ResizeObserver(() => this.requestUpdate());
      this.size.observe(this);
    }
    this.addEventListener("pointerdown", this.onDown);
    this.addEventListener("pointerup", this.onUp);
    this.addEventListener("click", this.guard, true);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.unwatch.forEach((fn) => fn());
    this.size?.disconnect();
    this.removeEventListener("pointerdown", this.onDown);
    this.removeEventListener("pointerup", this.onUp);
    this.removeEventListener("click", this.guard, true);
  }

  private onDown = (e: PointerEvent): void => {
    this.swiped = false;
    this.from = { x: e.clientX, y: e.clientY };
  };
  /** Waagerecht wischen blättert den Monat */
  private onUp = (e: PointerEvent): void => {
    const f = this.from;
    this.from = undefined;
    if (!f || this.draft) return;
    const dx = e.clientX - f.x;
    if (Math.abs(dx) < SWIPE || Math.abs(dx) < Math.abs(e.clientY - f.y)) return;
    this.swiped = true;
    this.turn(dx < 0 ? 1 : -1);
  };
  /** Nach dem Wischen zählt das Loslassen nicht als Tippen */
  private guard = (e: Event): void => {
    if (!this.swiped) return;
    this.swiped = false;
    e.stopPropagation();
  };

  private turn(n: number): void {
    this.month = new Date(this.month.getFullYear(), this.month.getMonth() + n, 1);
    const today = startOfDay(new Date());
    this.pick(today.getMonth() === this.month.getMonth() && today.getFullYear() === this.month.getFullYear() ? today : this.month);
  }

  private pick(d: Date): void {
    this.day = d;
    this.sure = undefined;
    if (d.getMonth() !== this.month.getMonth()) this.month = new Date(d.getFullYear(), d.getMonth(), 1);
  }

  private get grid(): Date[] {
    return monthDays(this.month, firstWeekday(this.hass, locale()));
  }

  private load(): void {
    if (!this.hass || !this.ids.length) return;
    const days = this.grid;
    void loadSpan(this.hass, this.ids, days[0], addDays(days.at(-1)!, 1)).then((events) => {
      // schnell weitergeblättert: nur der Monat zählt, der jetzt dasteht
      if (days[0].getTime() === this.grid[0].getTime()) this.events = events;
    });
  }

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has("month") || changed.has("options")) this.load();
  }

  protected updated(changed: PropertyValues): void {
    if (changed.has("draft") && this.draft && !changed.get("draft")) this.field?.focus({ preventScroll: true });
    if (changed.has("native") && this.native) this.field?.focus();
  }

  private get field(): HTMLInputElement | null {
    return this.renderRoot.querySelector("input");
  }

  /* ───────── Eintragen ───────── */

  private open(): void {
    const now = new Date();
    const today = this.day.getTime() === startOfDay(now).getTime();
    const can = writable(this.hass, this.ids);
    const last = lastUsed();
    this.problem = "";
    this.draft = { summary: "", day: this.day, allDay: false, hour: today ? Math.min(23, now.getHours() + 1) : 9, minute: 0, minutes: 60, calendar: last && can.includes(last) ? last : can[0] };
  }

  private set(change: Partial<Draft>): void {
    this.draft = { ...this.draft!, ...change };
  }

  private onKeys = (e: Event): void => {
    const f = this.field;
    if (!f) return;
    if ((e as KeyEvent).detail.native) return void (this.native = true);
    this.set({ summary: typeInto(f, (e as KeyEvent).detail) });
  };

  /** Titel, die in diesem Kalender schon vorkamen – was man tippt, grenzt sie ein */
  private get ideas(): string[] {
    const typed = this.draft!.summary.trim().toLowerCase();
    const count = new Map<string, number>();
    for (const e of this.events) if (e.summary && e.calendar === this.draft!.calendar) count.set(e.summary, (count.get(e.summary) ?? 0) + 1);
    return [...count.keys()]
      .filter((s) => s.toLowerCase().includes(typed) && s.toLowerCase() !== typed)
      .sort((a, b) => count.get(b)! - count.get(a)!)
      .slice(0, this.portrait ? 4 : 10);
  }

  private get start(): Date {
    const d = this.draft!;
    return new Date(d.day.getFullYear(), d.day.getMonth(), d.day.getDate(), d.allDay ? 0 : d.hour, d.allDay ? 0 : d.minute);
  }

  private say(text: string, bad = false): void {
    this.dispatchEvent(new CustomEvent("af-say", { detail: { text, bad }, bubbles: true, composed: true }));
  }

  private save = async (): Promise<void> => {
    const d = this.draft!;
    const summary = d.summary.trim();
    if (!summary || this.busySaving || !this.hass) return;
    if (this.ctx?.preview) return this.say(t("Nur Vorschau – hier wird nichts geschaltet"));
    this.busySaving = true;
    this.problem = "";
    try {
      await addEvent(this.hass, { calendar: d.calendar, summary, start: this.start, minutes: d.allDay ? 0 : d.minutes });
      lastUsed(d.calendar);
      this.draft = undefined;
      this.pick(d.day);
      this.say(t("Eingetragen: {name}", { name: summary }));
    } catch (err) {
      // Das Getippte bleibt stehen
      this.problem = t("Fehlgeschlagen: {error}", { error: errText(err) });
    } finally {
      this.busySaving = false;
    }
  };

  private async erase(e: CalEvent): Promise<void> {
    if (this.sure !== e) return void (this.sure = e);
    if (this.busySaving || !this.hass) return;
    if (this.ctx?.preview) return this.say(t("Nur Vorschau – hier wird nichts geschaltet"));
    this.busySaving = true;
    try {
      const ok = await removeEvent(this.hass, e);
      this.say(ok ? t("Gelöscht: {name}", { name: e.summary }) : t("Dieser Termin lässt sich hier nicht löschen."), !ok);
    } catch (err) {
      this.say(t("Fehlgeschlagen: {error}", { error: errText(err) }), true);
    } finally {
      this.busySaving = false;
      this.sure = undefined;
    }
  }

  private renderForm() {
    const d = this.draft!;
    const start = this.start;
    const hour = new Intl.DateTimeFormat(locale(), { hour: "numeric" });
    const at = (h: number) => hour.format(new Date(2024, 0, 1, h)).replace(/\s?(Uhr|h|uur)$/, "");
    const chip = (label: string, on: boolean, run: () => void, style = "") => html`<button type="button" class="chip ${on ? "on" : ""}" style=${style} aria-pressed=${on ? "true" : "false"} @click=${run}>${label}</button>`;
    const cals = writable(this.hass, this.ids);
    const long = (m: number) => (m < 60 ? t("{n} min", { n: m }) : t("{n} Std.", { n: (m / 60).toLocaleString(locale()) }));
    const end = new Date(start.getTime() + d.minutes * 60e3);
    const day = `${dayDiff(d.day) >= 0 && dayDiff(d.day) < 3 ? `${relDay(d.day)}, ` : ""}${fmtDate(d.day)}`;
    return html`<form class="form" @submit=${(e: Event) => (e.preventDefault(), void this.save())}>
      <section class="what">
        <label for="was">${t("Was steht an?")}</label>
        <input
          id="was"
          type="text"
          autocomplete="off"
          enterkeyhint="done"
          maxlength="120"
          inputmode=${this.native ? "text" : "none"}
          .value=${d.summary}
          @input=${(e: Event) => this.set({ summary: (e.target as HTMLInputElement).value })}
        />
        <div class="chips ideas">${this.ideas.map((s) => chip(s, false, () => this.set({ summary: s })))}</div>
        ${this.native ? html`<button type="button" class="chip own" @click=${() => (this.native = false)}>${t("Tastatur am Display")}</button>` : html`<af-keys .start=${!d.summary} @af-key=${this.onKeys}></af-keys>`}
      </section>
      <section class="when">
        <div class="step">
          <button type="button" aria-label=${t("Tag früher")} @click=${() => this.set({ day: addDays(d.day, -1) })}>${iconSvg("back")}</button>
          <b>${day}</b>
          <button type="button" aria-label=${t("Tag später")} @click=${() => this.set({ day: addDays(d.day, 1) })}>${iconSvg("forward")}</button>
        </div>
        <div class="chips two">${chip(t("Mit Uhrzeit"), !d.allDay, () => this.set({ allDay: false }))}${chip(t("Ganztägig"), d.allDay, () => this.set({ allDay: true }))}</div>
        <div class="clock" ?inert=${d.allDay}>
          <div class="chips hours num" role="group" aria-label=${t("Stunde")}>${Array.from({ length: 24 }, (_, h) => chip(at(h), d.hour === h, () => this.set({ hour: h })))}</div>
          <div class="chips mins num" role="group" aria-label=${t("Minute")}>${[0, 15, 30, 45].map((m) => chip(`:${String(m).padStart(2, "0")}`, d.minute === m, () => this.set({ minute: m })))}</div>
          <div class="chips mins num" role="group" aria-label=${t("Dauer")}>${LENGTHS.map((m) => chip(long(m), d.minutes === m, () => this.set({ minutes: m })))}</div>
        </div>
        ${cals.length > 1 ? html`<div class="chips cals" role="group" aria-label=${t("Kalender")}>${cals.map((c) => chip(nameOf(this.hass, c), d.calendar === c, () => this.set({ calendar: c }), `--c:${colorOf({ summary: "", calendar: c }, this.people, this.ids)}`))}</div>` : nothing}
        ${this.problem ? html`<p class="bad" role="alert">${this.problem}</p>` : nothing}
        <div class="go">
          <button type="button" @click=${() => (this.draft = undefined)}>${t("Abbrechen")}</button>
          <button type="submit" class="main" ?disabled=${!d.summary.trim() || this.busySaving}>${t("Eintragen")}<small class="num">${fmtDate(d.day, "short")} · ${d.allDay ? t("ganztags") : `${fmtTime(start)} – ${fmtTime(end)}`}</small></button>
        </div>
      </section>
    </form>`;
  }

  /* ───────── Monat und Tag ───────── */

  private renderEvent(e: CalEvent) {
    const [a, b] = daysOf(e);
    const several = b > a;
    const when = isAllDay(e) ? (several ? `${fmtDate(a, "short")} – ${fmtDate(b, "short")}` : t("ganztags")) : several ? `${fmtDate(a, "short")} ${fmtTime(startOf(e))} – ${fmtDate(b, "short")} ${fmtTime(endOf(e))}` : `${fmtTime(startOf(e))} – ${fmtTime(endOf(e))}`;
    const mine = this.control && this.options.add && deletable(this.hass, e.calendar);
    return html`<li class=${isOver(e, new Date()) ? "gone" : ""} style="--c:${colorOf(e, this.people, this.ids)}">
      <div>
        <span class="t num">${when}</span>
        <b>${e.summary}</b>
        ${e.location ? html`<span class="t">${e.location.split(",")[0]}</span>` : nothing}
      </div>
      ${mine ? html`<button class="del ${this.sure === e ? "sure" : ""}" aria-label=${`${t("Löschen")}: ${e.summary}`} @click=${() => void this.erase(e)}>${this.sure === e ? t("Wirklich löschen?") : iconSvg("close")}</button>` : nothing}
    </li>`;
  }

  render() {
    if (this.draft) return this.renderForm();
    const now = new Date();
    const days = this.grid;
    const fs = parseFloat(getComputedStyle(this).getPropertyValue("--af-fs")) || 1;
    const box = { w: this.offsetWidth * (this.portrait ? 1 : 0.62), h: this.offsetHeight * (this.portrait ? 0.58 : 1) - 130 };
    const rows = box.w / 7 < 92 * fs ? 0 : Math.max(0, Math.floor((box.h / (days.length / 7) - 5 - HEAD * fs) / (LANE * fs)));
    const free = holidayNames(this.hass);
    const list = eventsOn(this.events, this.day);
    const holiday = free.get(`${this.day.getFullYear()}-${String(this.day.getMonth() + 1).padStart(2, "0")}-${String(this.day.getDate()).padStart(2, "0")}`);
    const near = dayDiff(this.day) >= 0 && dayDiff(this.day) < 3;
    const add = this.control && this.options.add && writable(this.hass, this.ids).length > 0;
    return html`<div class="cal">
      <div class="left">
        <div class="step">
          <button aria-label=${t("Monat zurück")} @click=${() => this.turn(-1)}>${iconSvg("back")}</button>
          <b class="display">${this.month.toLocaleDateString(locale(), { month: "long", year: "numeric" })}</b>
          <button aria-label=${t("Monat vor")} @click=${() => this.turn(1)}>${iconSvg("forward")}</button>
          <button class="now" @click=${() => this.pick(startOfDay(new Date()))}>${t("Heute")}</button>
        </div>
        ${monthView({ events: this.events, now, holidays: free, color: (e) => colorOf(e, this.people, this.ids), days, month: this.month.getMonth(), rows, narrow: box.w / 7 < 124 * fs, weekNumbers: !!this.options.week_numbers && rows > 0, selected: this.day, pick: (d) => this.pick(d) })}
        ${legend(legendOf(this.people, this.ids, (id) => nameOf(this.hass, id)))}
      </div>
      <aside>
        <h3 class="display">${near ? html`${relDay(this.day)}<small>${fmtDate(this.day)}</small>` : fmtDate(this.day)}</h3>
        ${holiday ? html`<p class="holiday">${holiday}</p>` : nothing}
        ${list.length ? html`<ul>${list.map((e) => this.renderEvent(e))}</ul>` : html`<p class="none">${t("Nichts eingetragen")}</p>`}
        ${add ? html`<button class="main add" @click=${() => this.open()}>${iconSvg("plus")}${t("Termin eintragen")}</button>` : nothing}
      </aside>
    </div>`;
  }

  static styles = [
    calendarStyles,
    sheetStyles,
    css`
      .cal,
      .form {
        height: 100%;
        box-sizing: border-box;
        display: grid;
        grid-template-columns: minmax(0, 1.65fr) minmax(0, 1fr);
        gap: 32px;
      }
      .left,
      aside,
      section {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-width: 0;
        min-height: 0;
      }
      .month button.mday {
        min-width: 0;
        min-height: 0;
        justify-content: flex-start;
        border: 0;
      }
      .month.dots button.mday {
        justify-content: center;
      }
      .step {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .step b {
        flex: 1;
        text-align: center;
        font-size: calc(24px * var(--af-fs, 1));
        font-weight: 500;
        line-height: 1.2;
      }
      .left .step b {
        flex: none;
        min-width: 9.5em;
        font-size: calc(30px * var(--af-fs, 1));
        font-weight: var(--af-display-weight, 400);
        font-family: var(--af-display, var(--af-sans));
      }
      .step .now {
        margin-left: auto;
        padding: 0 24px;
      }
      :is(h3, .step b)::first-letter {
        text-transform: uppercase;
      }
      h3 small {
        display: block;
        margin-top: 4px;
        font-family: var(--af-sans);
        font-size: calc(18px * var(--af-fs, 1));
        letter-spacing: 0;
        color: var(--af-ink-2);
      }
      .holiday,
      .none,
      .bad {
        margin: 0;
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .holiday {
        color: var(--af-accent-text);
      }
      .bad {
        color: var(--af-alert);
      }
      .none {
        flex: 1;
      }
      ul {
        flex: 1;
        min-height: 0;
        margin: 0;
        padding: 0;
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 10px;
        overflow-y: auto;
        touch-action: pan-y;
        overscroll-behavior: contain;
        scrollbar-width: none;
      }
      li {
        flex: none;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 14px 14px 14px 20px;
        background: linear-gradient(var(--c), var(--c)) 0 50% / 5px calc(100% - 20px) no-repeat, color-mix(in srgb, var(--c) 13%, transparent);
        border-radius: min(var(--af-card-radius, 14px), 14px);
      }
      li.gone {
        opacity: 0.6;
      }
      li div {
        flex: 1;
        min-width: 0;
        display: grid;
        gap: 2px;
      }
      li b {
        font-size: calc(23px * var(--af-fs, 1));
        font-weight: 500;
        line-height: 1.25;
        overflow-wrap: anywhere;
      }
      .t {
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .del {
        flex: none;
        min-width: 52px;
        min-height: 52px;
        border-color: transparent;
        background: none;
        color: var(--af-ink-2);
      }
      .del.sure {
        max-width: 130px;
        padding: 6px 14px;
        font-size: calc(17px * var(--af-fs, 1));
        line-height: 1.15;
        color: var(--af-ink);
        border-color: var(--af-alert);
      }
      .add {
        flex: none;
        min-height: 68px;
      }
      :host([portrait]) .cal {
        grid-template-columns: none;
        grid-template-rows: minmax(0, 1.4fr) minmax(0, 1fr);
      }

      /* ── Eintragen ── */
      .form {
        grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr);
      }
      :host([portrait]) .form {
        display: flex;
        flex-direction: column;
      }
      .own {
        align-self: flex-start;
      }
      .two .chip,
      .cals .chip {
        flex: 1;
      }
      .clock {
        display: grid;
        gap: 12px;
        transition: opacity 0.2s ease;
      }
      .clock[inert] {
        opacity: 0.3;
      }
      .hours {
        display: grid;
        grid-template-columns: repeat(8, minmax(0, 1fr));
        gap: 6px;
      }
      .mins {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 6px;
      }
      :is(.hours, .mins) .chip {
        padding: 0;
        min-height: 46px;
      }
      .cals .chip::before {
        content: "";
        width: 12px;
        height: 12px;
        border-radius: 4px;
        background: var(--c);
      }
      .go {
        display: flex;
        gap: 12px;
        margin-top: auto;
      }
      .go button {
        min-height: 72px;
        padding: 0 26px;
      }
      .go .main {
        flex: 1;
        flex-direction: column;
        gap: 2px;
      }
      .go small {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
    `,
  ];
}

if (!customElements.get("af-calendar-big")) customElements.define("af-calendar-big", AfCalendarBig);
