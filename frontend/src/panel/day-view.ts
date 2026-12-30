/** Dialog „Ein Tag im Zeitraffer“: wann welche Seite kommt, zum Durchfahren und Abspielen */
import { LitElement, css, html, nothing } from "lit";
import "../display/display";
import { DAY, NIGHT_PAGE, dayEntities, frozenWorld, pastWorld, simulateDay, whyNever, type DayStep, type World } from "../display/day";
import { Past, askHistory } from "../display/time-travel";
import type { WhyKind } from "../display/why";
import { t } from "../i18n";
import { iconSvg } from "../icons";
import type { AmbiframeConfig, Hass } from "../types";
import { fmtTime, startOfDay } from "../util";
import { define } from "../widgets/base";
import { dialogCss, openModal } from "./dialog-css";

const MIN = 60e3;
/** Kommt eine Seite spätestens nach dieser Zeit wieder, gilt sie als durchgehend dabei */
const JOIN = 45 * MIN;
/** Abspielen: der ganze Tag in gut einer Minute */
const TICK_MS = 100;
const TICK_STEP = 2 * MIN;
/** Beim Abspielen wechselt die Vorschau höchstens so oft */
const PREVIEW_MS = 1500;

const WHY: Partial<Record<WhyKind, () => string>> = {
  list: () => t("In der Runde dran"),
  chain: () => t("Folgt auf die Seite davor"),
  boost: () => t("Gerade wichtig – kommt nach jeder anderen wieder"),
  slot: () => t("Feste Uhrzeit"),
  night: () => t("Nachtmodus"),
};

export interface DayRow {
  page: string;
  /** wie oft sie erscheint */
  count: number;
  bands: [number, number][];
}

/** Balken je Seite, in der Reihenfolge der Liste. In der Runde wird daraus ein Band, feste Uhrzeiten bleiben einzeln. */
export const dayRows = (steps: DayStep[], order: string[]): DayRow[] => {
  const rows = new Map<string, DayRow & { slot?: boolean }>();
  for (const s of steps) {
    const row = rows.get(s.page) ?? { page: s.page, count: 0, bands: [] };
    rows.set(s.page, row);
    row.count++;
    const last = row.bands.at(-1);
    const slot = s.why === "slot";
    if (last && !slot && !row.slot && s.at - last[1] <= JOIN) last[1] = s.end;
    else row.bands.push([s.at, s.end]);
    row.slot = slot;
  }
  const pos = (id: string) => (order.includes(id) ? order.indexOf(id) : order.length);
  return [...rows.values()].sort((a, b) => pos(a.page) - pos(b.page)).map(({ page, count, bands }) => ({ page, count, bands }));
};

export class AfDayView extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    display: {},
    at: { state: true },
    playing: { state: true },
    world: { state: true },
  };
  hass?: Hass;
  config?: AmbiframeConfig;
  display = "";
  private at = Date.now();
  private playing = false;
  private world?: World;
  private noHistory = false;
  private steps: DayStep[] = [];
  private rows: DayRow[] = [];
  private from = startOfDay(new Date()).getTime();
  private timer = 0;
  private shown?: string;
  private shownAt = 0;

  static styles = [dialogCss, css`
    dialog {
      width: min(1080px, calc(100vw - 24px));
      height: min(860px, calc(100vh - 24px));
      max-height: none;
      --name: 170px;
      --count: 48px;
      --gap: 12px;
    }
    .now {
      display: grid;
      grid-template-columns: minmax(0, 340px) minmax(0, 1fr);
      gap: 24px;
      align-items: center;
      padding: 0 24px 16px;
    }
    .screen {
      position: relative;
      aspect-ratio: 16 / 10;
      border-radius: 12px;
      overflow: hidden;
      background: #000;
    }
    .screen.portrait {
      aspect-ratio: 10 / 16;
      max-height: 300px;
      justify-self: center;
    }
    .screen af-display {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .now p {
      margin: 4px 0 0;
      color: var(--s-mute);
      line-height: 1.45;
    }
    .time {
      font-size: 40px;
      font-weight: 300;
      line-height: 1.1;
      font-variant-numeric: tabular-nums;
    }
    .name {
      font-size: 18px;
      font-weight: 600;
      overflow-wrap: anywhere;
    }
    .play {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-top: 14px;
    }
    .play .ic {
      width: 18px;
      height: 18px;
    }
    .row {
      display: grid;
      grid-template-columns: var(--name) minmax(0, 1fr) var(--count);
      gap: var(--gap);
      align-items: center;
    }
    .scrub {
      padding: 0 24px 8px;
      border-bottom: 1px solid var(--s-line);
    }
    /* Der Griff steht mittig über seiner Uhrzeit: die Leiste ragt links und rechts um den halben Griff heraus */
    input[type="range"] {
      width: calc(100% + 16px);
      margin: 0 -8px;
      height: 32px;
      accent-color: var(--s-acc);
    }
    .hours {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: var(--s-mute);
      font-variant-numeric: tabular-nums;
    }
    .hours span {
      width: 0;
      display: flex;
      justify-content: center;
    }
    .rows {
      position: relative;
      padding: 8px 0;
    }
    .rows .row {
      min-height: 30px;
    }
    .cursor {
      position: absolute;
      inset-block: 0;
      width: 2px;
      margin-left: -1px;
      background: var(--s-acc);
      pointer-events: none;
      left: calc(var(--name) + var(--gap) + (100% - var(--name) - var(--count) - 2 * var(--gap)) * var(--f));
    }
    dialog .rows button {
      min-height: 30px;
      padding: 0;
      border: 0;
      border-radius: 4px;
      text-align: left;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .rows .on button {
      font-weight: 600;
      color: var(--s-acc);
    }
    .track {
      position: relative;
      height: 12px;
      border-radius: 6px;
      background: var(--s-bg);
      overflow: hidden;
    }
    .track i {
      position: absolute;
      inset-block: 0;
      min-width: 3px;
      border-radius: 3px;
      background: var(--s-mute);
    }
    .on .track i {
      background: var(--s-acc);
    }
    .count {
      font-size: 12px;
      text-align: right;
      color: var(--s-mute);
      font-variant-numeric: tabular-nums;
    }
    h3 {
      margin: 16px 0 8px;
      font-size: 15px;
      font-weight: 600;
    }
    .never {
      margin: 0 0 16px;
      padding: 0;
      list-style: none;
    }
    .never li {
      display: flex;
      flex-wrap: wrap;
      gap: 2px 10px;
      padding: 6px 0;
      border-top: 1px solid var(--s-line);
    }
    .never span {
      color: var(--s-mute);
    }
    @media (max-width: 760px) {
      dialog {
        --name: 96px;
        --count: 34px;
        --gap: 8px;
      }
      .now {
        grid-template-columns: minmax(0, 1fr);
        gap: 12px;
        padding: 0 16px 12px;
      }
      .screen {
        max-height: 24vh;
        width: auto;
        justify-self: center;
        height: 24vh;
      }
      .time {
        font-size: 28px;
      }
      .play {
        margin-top: 8px;
      }
      .scrub {
        padding: 0 16px 8px;
      }
      .dbody {
        padding: 0 16px 16px;
      }
      .rows .row {
        font-size: 13px;
      }
      .hours span:nth-child(even) {
        visibility: hidden;
      }
    }
  `];

  connectedCallback(): void {
    super.connectedCallback();
    void this.load();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.stop();
  }

  private get to(): number {
    return this.from + DAY;
  }

  /** Zustände der letzten 24 Stunden – ohne Verlauf wird mit denen von jetzt gerechnet */
  private async load(): Promise<void> {
    await this.updateComplete;
    const hass = this.hass!;
    const now = Date.now();
    const { plain, attrs } = dayEntities(this.config!, this.display);
    try {
      const [a, b] = await Promise.all([askHistory(hass, now - DAY, plain, false), askHistory(hass, now - DAY, attrs, true)]);
      const rows = { ...a, ...b };
      this.world = pastWorld(new Past(hass, rows), hass, Object.keys(rows), now);
    } catch {
      this.noHistory = true;
      this.world = frozenWorld(hass);
    }
  }

  protected willUpdate(p: Map<string, unknown>): void {
    if (!this.world || !(p.has("world") || p.has("config") || p.has("display"))) return;
    this.steps = simulateDay(this.config!, this.display, this.world, this.from, this.to);
    this.rows = dayRows(this.steps, this.list.map((e) => e.page));
  }

  private get list() {
    return this.config?.displays.find((d) => d.id === this.display)?.playlist ?? [];
  }

  private nameOf(id: string): string {
    return this.config?.pages.find((p) => p.id === id)?.name ?? (id === NIGHT_PAGE ? t("Nachtuhr") : id);
  }

  private stop(): void {
    clearInterval(this.timer);
    this.playing = false;
  }

  private play(): void {
    if (this.playing) return this.stop();
    if (this.at >= this.to - TICK_STEP) this.at = this.from;
    this.playing = true;
    this.timer = window.setInterval(() => {
      this.at = Math.min(this.to - 1, this.at + TICK_STEP);
      if (this.at >= this.to - 1) this.stop();
    }, TICK_MS);
  }

  /** Zum nächsten Mal, dass diese Seite kommt – nach dem letzten wieder zum ersten */
  private jump(page: string): void {
    const hits = this.steps.filter((s) => s.page === page);
    this.stop();
    this.at = (hits.find((s) => s.at > this.at) ?? hits[0]).at;
  }

  private stepAt(): number {
    const next = this.steps.findIndex((s) => s.at > this.at);
    return (next < 0 ? this.steps.length : next) - 1;
  }

  /** Seite der Vorschau; beim Abspielen ruhiger als der Zeiger */
  private preview(page?: string): string | undefined {
    if (page !== this.shown && (!this.playing || Date.now() - this.shownAt >= PREVIEW_MS)) {
      this.shown = page;
      this.shownAt = Date.now();
    }
    return this.shown;
  }

  private pct = (x: number): number => ((x - this.from) / DAY) * 100;

  private renderBody() {
    const i = this.stepAt();
    const step = this.steps[i];
    const portrait = this.config!.displays.find((d) => d.id === this.display)?.orientation === "portrait";
    const seen = new Set(this.steps.map((s) => s.page));
    const never = this.list.filter((e, n) => !seen.has(e.page) && this.list.findIndex((x) => x.page === e.page) === n);
    const after = this.steps.slice(i + 1, i + 4).map((s) => this.nameOf(s.page));
    const time = fmtTime(new Date(this.at));
    return html`
      <div class="now">
        <div class="screen ${portrait ? "portrait" : ""}">
          <af-display preview .hass=${this.hass} .config=${this.config} display-id=${this.display} .fixedPage=${this.preview(step?.page) ?? null}></af-display>
        </div>
        <div>
          <div class="time">${time}</div>
          <div class="name">${step ? this.nameOf(step.page) : t("keine Seite")}</div>
          <p>${step ? WHY[step.why]?.() : t("Keine Seite erfüllt gerade ihre Bedingung.")}</p>
          ${after.length ? html`<p>${t("Danach: {pages}", { pages: after.join(" · ") })}</p>` : nothing}
          <button class="play" @click=${this.play}>${iconSvg(this.playing ? "pause" : "play")} ${this.playing ? t("Anhalten") : t("Tag abspielen")}</button>
        </div>
      </div>
      <div class="scrub">
        <div class="row">
          <span></span>
          <input
            type="range"
            min="0"
            max="1439"
            aria-label=${t("Uhrzeit")}
            aria-valuetext=${`${time}, ${step ? this.nameOf(step.page) : t("keine Seite")}`}
            .value=${String(Math.floor((this.at - this.from) / MIN))}
            @input=${(e: Event) => (this.stop(), (this.at = this.from + Number((e.target as HTMLInputElement).value) * MIN))}
          />
          <span></span>
          <span></span>
          <div class="hours" aria-hidden="true">${[0, 3, 6, 9, 12, 15, 18, 21, 24].map((h) => html`<span>${h}</span>`)}</div>
        </div>
      </div>
      <div class="dbody">
        <div class="rows">
          ${this.rows.map(
            (r) => html`<div class="row ${step?.page === r.page ? "on" : ""}">
              <button title=${t("Zum nächsten Mal springen")} @click=${() => this.jump(r.page)}>${this.nameOf(r.page)}</button>
              <div class="track">${r.bands.map(([a, b]) => html`<i style="left:${this.pct(a)}%;width:${this.pct(b) - this.pct(a)}%"></i>`)}</div>
              <span class="count">${t("{n}×", { n: r.count })}</span>
            </div>`,
          )}
          ${this.rows.length ? html`<div class="cursor" style="--f:${(this.at - this.from) / DAY}"></div>` : nothing}
        </div>
        ${never.length
          ? html`<h3>${t("Kommt heute nicht ({n})", { n: never.length })}</h3>
              <ul class="never">
                ${never.map((e) => html`<li><b>${this.nameOf(e.page)}</b><span>${whyNever(this.config!, this.display, e, this.world!, this.at)}</span></li>`)}
              </ul>`
          : nothing}
        <p>
          ${this.noHistory
            ? t("Gerechnet mit deinen Regeln. Der Verlauf ist nicht lesbar, darum gelten den ganzen Tag die Zustände von jetzt.")
            : t("Gerechnet mit deinen Regeln und den Zuständen der letzten 24 Stunden. Nach jetzt gilt also, was gestern um diese Zeit war.")}
          ${t("Momente, Antippen und Pausen kommen dazu.")}
        </p>
      </div>`;
  }

  render() {
    return html`<dialog aria-labelledby="dt" ${openModal()} @close=${() => this.dispatchEvent(new CustomEvent("close"))}>
      <div class="dhead">
        <h2 id="dt">${t("Ein Tag im Zeitraffer")}</h2>
        <button class="x" aria-label=${t("Schließen")} @click=${() => this.renderRoot.querySelector("dialog")?.close()}>${iconSvg("close")}</button>
      </div>
      ${this.world ? this.renderBody() : html`<div class="dbody"><p role="status">${t("Rechne den Tag durch …")}</p></div>`}
    </dialog>`;
  }
}

define("af-day-view", AfDayView);
