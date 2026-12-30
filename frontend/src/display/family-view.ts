/** Große Blätter der Familienseiten: Essensplan ausfüllen, Sterne einlösen */
import { css, html, LitElement, nothing } from "lit";
import { addDays, isoDay } from "../calendar";
import type { DisplayContext } from "../data";
import { changeStars, FamilyLink, familyData, isDone, mealIcon, mealIdeas, setMeal, setTick, starsOf, taskIcon, tasksOf, worth, type Kid, type Reward, type Task } from "../family";
import { t } from "../i18n";
import { anyIcon, iconSvg } from "../icons";
import type { Hass } from "../types";
import { dayDiff, fmtDate, relDay, startOfDay } from "../util";
import { face, familyAct, familyStyles, kidColor } from "../widgets/family";
import { typeInto, type KeyEvent } from "./keys";
import { sheetStyles } from "./sheet-styles";

const DAYS = 14;

abstract class Sheet extends LitElement {
  static properties = {
    hass: { attribute: false },
    ctx: { attribute: false },
    options: { attribute: false },
    control: { type: Boolean },
    parents: { type: Boolean },
    portrait: { type: Boolean, reflect: true },
  };
  hass?: Hass;
  ctx?: DisplayContext;
  options: Record<string, any> = {};
  /** Bedienen erlaubt */
  control = false;
  /** Eltern dürfen hier ran: Bedienen erlaubt, oder es gibt eine PIN */
  parents = false;
  portrait = false;
  protected readonly link = new FamilyLink(this);
}

/* ───────── Essensplan ───────── */

export class AfMealsBig extends Sheet {
  static properties = { ...Sheet.properties, day: { state: true }, text: { state: true }, native: { state: true } };

  private day?: Date;
  private text = "";
  private native = false;

  get busy(): boolean {
    return !!this.text;
  }
  private get field(): HTMLInputElement | null {
    return this.renderRoot.querySelector("input");
  }
  private get days(): Date[] {
    const today = startOfDay(new Date());
    return Array.from({ length: DAYS }, (_, i) => addDays(today, i));
  }
  private meal(d: Date): string | undefined {
    return familyData()?.meals[isoDay(d)];
  }
  /** Ohne Wahl: der erste Tag, an dem noch nichts steht */
  private get current(): Date {
    return this.day ?? this.days.find((d) => !this.meal(d)) ?? this.days[0];
  }
  private pick(d: Date): void {
    this.day = d;
    this.text = "";
  }

  /** Speichern und gleich zum nächsten freien Tag – so ist eine Woche schnell geplant */
  private save(text: string): void {
    const day = this.current;
    familyAct(this, { text, run: (hass) => setMeal(hass, day, text.trim()) });
    this.text = "";
    this.day = text ? (this.days.find((d) => d > day && !this.meal(d)) ?? day) : day;
  }
  private submit = (e: Event): void => {
    e.preventDefault();
    if (this.text.trim()) this.save(this.text);
  };
  private onKeys = (e: Event): void => {
    const f = this.field;
    if (!f) return;
    if ((e as KeyEvent).detail.native) return void (this.native = true);
    this.text = typeInto(f, (e as KeyEvent).detail);
  };

  protected updated(changed: Map<string, unknown>): void {
    if (changed.has("native") && this.native) this.field?.focus();
  }

  render() {
    const edit = this.control && this.options.edit !== false;
    const current = this.current;
    const has = this.meal(current);
    const name = (d: Date) => (dayDiff(d) < 2 ? relDay(d) : fmtDate(d, "short"));
    const row = (d: Date) => {
      const text = this.meal(d);
      return html`<span class="day">${name(d)}</span>${anyIcon(text ? mealIcon(text) : "food")}<b>${text ?? "–"}</b>`;
    };
    return html`<div class="plan ${edit ? "" : "only"}">
      <div class="days">${this.days.map((d) =>
        edit
          ? html`<button class="row ${this.meal(d) ? "" : "open"} ${d.getTime() === current.getTime() ? "on" : ""}" aria-pressed=${d.getTime() === current.getTime() ? "true" : "false"} @click=${() => this.pick(d)}>${row(d)}</button>`
          : html`<div class="row ${this.meal(d) ? "" : "open"}">${row(d)}</div>`,
      )}</div>
      ${edit
        ? html`<form @submit=${this.submit}>
            <h3>${dayDiff(current) < 2 ? `${relDay(current)}, ${fmtDate(current)}` : fmtDate(current)}</h3>
            <div class="line">
              <input type="text" autocomplete="off" enterkeyhint="done" maxlength="120" inputmode=${this.native ? "text" : "none"} aria-label=${t("Was gibt es?")} placeholder=${has ?? t("Was gibt es?")} .value=${this.text} @input=${(e: Event) => (this.text = (e.target as HTMLInputElement).value)} />
              ${this.text.trim() ? html`<button type="submit" class="main">${t("Eintragen")}</button>` : has ? html`<button type="button" aria-label=${t("Leeren")} @click=${() => this.save("")}>${iconSvg("close")}</button>` : nothing}
            </div>
            <div class="chips ideas">${mealIdeas(familyData()?.meals ?? {}, this.text).slice(0, this.portrait ? 6 : 14).map((s) => html`<button type="button" class="chip" @click=${() => this.save(s)}>${s}</button>`)}</div>
            ${this.native ? html`<button type="button" class="chip own" @click=${() => (this.native = false)}>${t("Tastatur am Display")}</button>` : html`<af-keys .start=${!this.text} @af-key=${this.onKeys}></af-keys>`}
          </form>`
        : nothing}
    </div>`;
  }

  static styles = [
    sheetStyles,
    css`
      .plan {
        height: 100%;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
        gap: 32px;
      }
      .only {
        grid-template-columns: minmax(0, 1fr);
      }
      .days {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-height: 0;
        overflow-y: auto;
        touch-action: pan-y;
        overscroll-behavior: contain;
        scrollbar-width: none;
      }
      .only .days {
        display: grid;
        grid-template-columns: 1fr 1fr;
        grid-auto-flow: column;
        grid-template-rows: repeat(7, auto);
        align-content: start;
        column-gap: 40px;
      }
      :host([portrait]) .only .days {
        display: flex;
      }
      .row {
        flex: 1 0 auto;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        gap: 14px;
        min-height: 44px;
        max-height: 66px;
        padding: 4px 16px 4px 12px;
        text-align: left;
        font-size: calc(21px * var(--af-fs, 1));
        line-height: 1.2;
      }
      button.row {
        width: 100%;
        border-color: transparent;
        background: none;
      }
      button.row.on {
        border-color: var(--af-accent);
        background: color-mix(in srgb, var(--af-accent) 18%, transparent);
      }
      .row .day {
        flex: none;
        width: 6em;
        font-size: 0.85em;
        color: var(--af-ink-2);
      }
      .day::first-letter {
        text-transform: uppercase;
      }
      .row .day {
        display: inline-block;
      }
      .row svg,
      .row ha-icon {
        flex: none;
        width: 26px;
        height: 26px;
        color: var(--af-accent);
      }
      .row b {
        min-width: 0;
        font-weight: 400;
        overflow-wrap: anywhere;
      }
      .open :is(b, svg) {
        color: var(--af-ink-3);
      }
      form {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-width: 0;
        min-height: 0;
      }
      h3 {
        min-height: 0;
      }
      h3::first-letter {
        text-transform: uppercase;
      }
      .line {
        display: flex;
        gap: 10px;
      }
      .line button {
        flex: none;
        min-width: 68px;
      }
      .line .main {
        padding: 0 24px;
      }
      input::placeholder {
        color: var(--af-ink-3);
      }
      .own {
        align-self: flex-start;
      }
      :host([portrait]) .plan:not(.only) {
        grid-template-columns: none;
        grid-template-rows: minmax(0, 1fr) auto;
      }
    `,
  ];
}
customElements.get("af-meals-big") ?? customElements.define("af-meals-big", AfMealsBig);

/* ───────── Sterne ───────── */

export class AfChoresBig extends Sheet {
  static properties = { ...Sheet.properties, sure: { state: true } };

  /** „Einlösen“ schon einmal gedrückt: Kind|Belohnung */
  private sure = "";

  private give(kid: Kid, n: number, text: string): void {
    this.sure = "";
    const name = kid.name!.trim();
    familyAct(this, { text: text || t("Sterne ändern"), parent: true, run: (hass, pin) => changeStars(hass, name, n, text, pin), done: text && t("Eingelöst: {name}", { name: text }) });
  }
  private redeem(kid: Kid, r: Reward): void {
    const key = `${kid.name}|${r.name}`;
    if (this.sure !== key) return void (this.sure = key);
    this.give(kid, -Number(r.stars), r.name!);
  }

  render() {
    const kids = ((this.options.kids ?? []) as Kid[]).filter((k) => k.name?.trim());
    const rewards = ((this.options.rewards ?? []) as Reward[]).filter((r) => r.name && Number(r.stars) > 0).sort((a, b) => Number(a.stars) - Number(b.stars));
    const tasks = (this.options.tasks ?? []) as Task[];
    const d = familyData();
    const yesterday = addDays(startOfDay(new Date()), -1);
    return html`<div class="kids">${kids.map((kid, i) => {
      const have = starsOf(d, kid);
      const missed = tasksOf(tasks, kids, kid, yesterday).filter((x) => !isDone(d, yesterday, kid, x));
      const last = d?.log.find((l) => l.kid === kid.name!.trim() && l.stars < 0 && l.text);
      return html`<section style="--c:${kidColor(kid, i)}">
        <header>${face(this.hass, kid)}<h3>${kid.name}</h3></header>
        <div class="count">
          ${this.parents ? html`<button aria-label=${t("Einen Stern abziehen")} ?disabled=${!have} @click=${() => this.give(kid, -1, "")}>${iconSvg("minus")}</button>` : nothing}
          <span class="num" aria-label=${t("Sterne: {n}", { n: have })}>${iconSvg("star")}${have}</span>
          ${this.parents ? html`<button aria-label=${t("Einen Stern schenken")} @click=${() => this.give(kid, 1, "")}>${iconSvg("plus")}</button>` : nothing}
        </div>
        <div class="scroll">
          ${rewards.map((r) => {
            const need = Number(r.stars);
            const ok = have >= need;
            const sure = this.sure === `${kid.name}|${r.name}`;
            return html`<div class="reward ${ok ? "ok" : ""}">
              <div><b>${r.name}</b><small class="num">${ok ? t("Sterne: {n}", { n: need }) : t("noch {n} von {all}", { n: need - have, all: need })}</small><i style="--p:${Math.min(1, have / need)}"></i></div>
              ${ok && this.parents ? html`<button class="main ${sure ? "sure" : ""}" @click=${() => this.redeem(kid, r)}>${sure ? t("Wirklich einlösen?") : t("Einlösen")}</button>` : nothing}
            </div>`;
          })}
          ${rewards.length ? nothing : html`<p>${t("Belohnungen trägst du im Studio ein.")}</p>`}
          ${last ? html`<p>${t("Zuletzt eingelöst: {name}", { name: `${last.text}, ${fmtDate(new Date(last.at), "short")}` })}</p>` : nothing}
          ${this.parents && missed.length
            ? html`<h4>${t("Gestern vergessen abzuhaken?")}</h4>
                <div class="chips">${missed.map((x) => html`<button class="chip" @click=${() => familyAct(this, { text: `${kid.name}: ${x.name}`, parent: true, run: (hass, pin) => setTick(hass, { day: yesterday, kid: kid.name!.trim(), task: x.name!.trim(), on: true, stars: worth(x), pin }) })}>${anyIcon(taskIcon(x))}${x.name}</button>`)}</div>`
            : nothing}
        </div>
      </section>`;
    })}</div>`;
  }

  static styles = [
    sheetStyles,
    familyStyles,
    css`
      .kids {
        height: 100%;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(0, 1fr);
        gap: 32px;
      }
      :host([portrait]) .kids {
        grid-auto-flow: row;
        grid-auto-columns: auto;
        grid-auto-rows: minmax(0, 1fr);
      }
      section {
        display: flex;
        flex-direction: column;
        gap: 16px;
        min-width: 0;
        min-height: 0;
      }
      header {
        display: flex;
        align-items: center;
        gap: 14px;
        font-size: calc(28px * var(--af-fs, 1));
      }
      h3 {
        min-height: 0;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .count {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 20px;
        max-width: 700px;
        padding: 14px;
        border-radius: min(var(--af-card-radius, 18px), 18px);
        background: color-mix(in srgb, var(--c) 14%, transparent);
      }
      .count .num {
        flex: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 14px;
        font-family: var(--af-display, var(--af-sans));
        font-weight: var(--af-display-weight, 400);
        font-size: calc(58px * var(--af-fs, 1));
        line-height: 1.1;
      }
      .count .num svg {
        width: 0.8em;
        height: 0.8em;
        color: var(--af-accent);
        fill: var(--af-accent);
      }
      .scroll {
        flex: 1;
        min-height: 0;
        max-width: 728px;
        overflow-y: auto;
        touch-action: pan-y;
        overscroll-behavior: contain;
        scrollbar-width: none;
      }
      .reward {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 14px 0;
        border-top: 1px solid var(--af-line);
      }
      .reward > div {
        flex: 1;
        min-width: 0;
        display: grid;
        gap: 4px;
      }
      .reward b {
        font-weight: 500;
        font-size: calc(23px * var(--af-fs, 1));
        line-height: 1.2;
        overflow-wrap: anywhere;
      }
      .reward small,
      p {
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .reward i {
        height: 6px;
        margin-top: 4px;
        border-radius: 3px;
        background: linear-gradient(90deg, var(--af-accent) calc(var(--p) * 100%), color-mix(in srgb, var(--af-ink) 12%, transparent) 0);
      }
      .reward .main {
        flex: none;
        padding: 0 22px;
      }
      h4 {
        margin: 20px 0 10px;
        font-size: calc(18px * var(--af-fs, 1));
        font-weight: 500;
        color: var(--af-ink-2);
      }
      .chip svg {
        width: 22px;
        height: 22px;
      }
    `,
  ];
}
customElements.get("af-chores-big") ?? customElements.define("af-chores-big", AfChoresBig);
