// Neue Seite in zwei Schritten: aussuchen, dann anpassen – mit echter Vorschau.
// Arbeitet auf einer Kopie; erst „Seite anlegen“ meldet das Ergebnis („page-wizard-done“), Abbrechen ändert nichts.
import "../display/display";
import { LitElement, html, nothing, type TemplateResult } from "lit";
import { t } from "../i18n";
import { anyIcon, iconSvg } from "../icons";
import type { AmbiframeConfig, Condition, Hass, HolidayPlace, PageConfig } from "../types";
import { define } from "../widgets/base";
import type { Field } from "./form";
import type { AfHolidayPlace } from "./holiday-place";
import { EXTRA_FIELDS, NEEDS_EDITOR, RECIPES, WHEN, buildPage, fieldsFor, missingFor, suited, whenOf, type DraftPage, type NewPage, type Recipe } from "./page-recipes";
import { pickCss } from "./pick-css";
import { PAGE_FIELDS } from "./schemas";
import { roomFirst } from "./suggest";
import { pageThumb, styleThumbCss } from "./style-thumb";

const PREVIEW_ID = "neue_seite_vorschau";

export class AfPageWizard extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    displayId: { attribute: false },
    existing: { type: Boolean },
    find: { state: true },
    recipe: { state: true },
    page: { state: true },
    name: { state: true },
    displays: { state: true },
    when: { state: true },
    photos: { state: true },
    summary: { state: true },
    place: { state: true },
  };

  hass?: Hass;
  config?: AmbiframeConfig;
  /** Von diesem Display aus geöffnet – leer = aus der Bibliothek */
  displayId = "";
  /** Auch vorhandene Seiten anbieten, die auf diesem Display noch nicht laufen */
  existing = false;

  private find = "";
  private recipe: Recipe | null = null;
  private page: DraftPage | null = null;
  private name = "";
  private displays = new Set<string>();
  private when = "always";
  private photos?: AmbiframeConfig["photos"];
  private summary?: AmbiframeConfig["summary"];
  private place?: HolidayPlace;

  private get display() {
    return this.config?.displays.find((d) => d.id === this.displayId);
  }

  /** Geräte aus dem Raum des Displays zuerst */
  private get near(): Hass | undefined {
    const room = this.display?.room;
    return roomFirst(this.hass, (room && this.hass?.areas?.[room]?.name) || "");
  }

  private pick(r: Recipe): void {
    const page = buildPage(r, this.near);
    this.recipe = r;
    this.page = page;
    this.name = t(r.title);
    this.when = whenOf(page.show_if);
    const only = this.config!.displays.length === 1 ? this.config!.displays[0].id : "";
    this.displays = new Set([this.displayId || only].filter(Boolean));
    this.photos = this.summary = this.place = undefined;
    this.focusHead();
  }

  private back(): void {
    const id = this.recipe?.id;
    this.recipe = this.page = null;
    void this.updateComplete.then(() => this.renderRoot.querySelector<HTMLElement>(`[data-recipe="${id}"]`)?.focus());
  }

  private focusHead(): void {
    void this.updateComplete.then(() => {
      this.renderRoot.querySelector("main")?.scrollTo?.(0, 0);
      this.renderRoot.querySelector<HTMLElement>("h2")?.focus();
    });
  }

  private emit(type: string, detail?: unknown): void {
    this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
  }

  private get result(): NewPage {
    return {
      name: this.name.trim() || t(this.recipe!.title),
      page: this.page!,
      displays: [...this.displays],
      when: this.when,
      ...(this.photos && { photos: this.photos }),
      ...(this.summary && { summary: this.summary }),
      ...(this.place && { holidays: this.place }),
    };
  }

  private done(edit: boolean): void {
    if (this.missing) return;
    if (this.recipe!.extra === "holidays" && !this.config!.holidays) this.place ??= this.renderRoot.querySelector<AfHolidayPlace>("af-holiday-place")?.place;
    this.emit("page-wizard-done", { result: this.result, edit });
  }

  private get missing(): string {
    return missingFor(this.recipe!, this.page!, this.hass, this.config!);
  }

  /** Geänderte Antwort: Kacheln mit demselben Wert ziehen mit (zweites Wetter, Quellen des Laufbands), die Musik-Bedingung auch */
  private setWidget(id: string, options: Record<string, unknown>): void {
    const page = structuredClone(this.page!);
    const main = page.widgets.find((x) => x.id === id)!;
    for (const k of new Set([...Object.keys(main.options), ...Object.keys(options)])) {
      const was = JSON.stringify(main.options[k]);
      if (was === undefined || was === JSON.stringify(options[k])) continue;
      for (const o of page.widgets) if (o !== main && JSON.stringify(o.options?.[k]) === was) o.options = { ...o.options, [k]: options[k] };
    }
    main.options = options;
    if (main.type === "media") {
      const players = (options.entities ?? []) as string[];
      page.show_if = [{ condition: "or", conditions: players.map((entity) => ({ condition: "state", entity, state: "playing" })) } as Condition];
    }
    this.page = page;
  }

  /* ───────── Darstellung ───────── */

  private get dialog(): HTMLDialogElement | null {
    return this.renderRoot.querySelector("dialog");
  }

  protected updated(): void {
    if (this.dialog && !this.dialog.open) this.dialog.showModal?.();
  }

  private onCancel(e: Event): void {
    e.preventDefault();
    if (this.recipe) this.back();
    else this.emit("page-wizard-close");
  }

  protected render() {
    if (!this.config) return nothing;
    const r = this.recipe;
    const missing = r ? this.missing : "";
    return html`<dialog aria-labelledby="titel" @cancel=${this.onCancel}>
      <header>
        <b id="titel">${t("Neue Seite")}</b>
        <span class="muted" aria-live="polite">${r ? t("Schritt {n} von {all}: {name}", { n: 2, all: 2, name: t("Anpassen") }) : t("Schritt {n} von {all}: {name}", { n: 1, all: 2, name: t("Aussuchen") })}</span>
        <button class="icon" aria-label=${t("Schließen")} title=${t("Schließen")} @click=${() => this.emit("page-wizard-close")}>${iconSvg("close")}</button>
      </header>
      <main>${r ? this.renderAdjust(r, missing) : this.renderChoose()}</main>
      ${r
        ? html`<footer>
            <button class="ghost" @click=${() => this.back()}>${t("Zurück")}</button>
            <span class="grow"></span>
            ${NEEDS_EDITOR.has(r.id)
              ? nothing
              : html`<button ?disabled=${!!missing} @click=${() => this.done(true)}>${t("Anlegen und weiter gestalten")}</button>`}
            <button class="primary" ?disabled=${!!missing} @click=${() => this.done(NEEDS_EDITOR.has(r.id))}>${NEEDS_EDITOR.has(r.id) ? t("Anlegen und gestalten") : t("Seite anlegen")}</button>
          </footer>`
        : nothing}
    </dialog>`;
  }

  private card(r: Recipe) {
    const page = buildPage(r, this.near);
    const lack = missingFor(r, page, this.hass, this.config!);
    return html`<button class="card ${lack ? "lack" : ""}" data-recipe=${r.id} @click=${() => this.pick(r)}>
      ${this.picture(page, r.icon)}
      <span class="txt"><b>${t(r.title)}</b><span>${lack || t(r.hint)}</span></span>
    </button>`;
  }

  private picture(page: Pick<PageConfig, "widgets">, icon: string) {
    return html`<span class="pic" aria-hidden="true">${pageThumb(page)}<i>${anyIcon(icon)}</i></span>`;
  }

  private renderChoose() {
    const c = this.config!;
    const q = this.find.trim().toLowerCase();
    const hit = (...texts: string[]) => !q || texts.some((x) => x.toLowerCase().includes(q));
    const groups = RECIPES.map((g) => ({ label: g.label, items: g.items.filter((r) => hit(t(r.title), t(r.hint), t(g.label))) })).filter((g) => g.items.length);
    const best = q ? [] : suited(this.near, c);
    const running = new Set(this.display?.playlist.map((e) => e.page));
    const there = this.existing && this.display ? c.pages.filter((p) => !running.has(p.id) && hit(p.name)) : [];
    return html`<h2 tabindex="-1">${t("Was soll die Seite zeigen?")}</h2>
      <input class="find" type="search" placeholder=${t("Suchen, zum Beispiel Müll oder Musik")} aria-label=${t("Seite suchen")} .value=${this.find} @input=${(e: Event) => (this.find = (e.target as HTMLInputElement).value)} />
      ${best.length
        ? html`<section>
            <h3>${t("Passt zu deinem Zuhause")}</h3>
            <p class="muted">${t("Alles dafür ist in Home Assistant schon da.")}</p>
            <div class="cards live">
              ${best.map(
                (r) => html`<button class="card" data-recipe=${r.id} @click=${() => this.pick(r)}>
                  ${this.renderScreen(buildPage(r, this.near), r.id)}
                  <span class="txt"><b>${t(r.title)}</b><span>${t(r.hint)}</span></span>
                </button>`,
              )}
            </div>
          </section>`
        : nothing}
      ${groups.map((g) => this.section(t(g.label), g.items.map((r) => this.card(r))))}
      ${there.length
        ? this.section(
            t("Schon vorhanden"),
            there.map(
              (p) => html`<button class="card" @click=${() => this.emit("page-wizard-existing", p.id)}>
                <span class="pic" aria-hidden="true">${pageThumb(p)}</span><span class="txt"><b>${p.name}</b><span>${t("Auf „{name}“ zeigen", { name: this.display!.name })}</span></span>
              </button>`,
            ),
            t("Diese Seiten gibt es schon, sie laufen hier nur noch nicht."),
          )
        : nothing}
      ${!groups.length && !there.length ? html`<p class="muted">${t("Nichts gefunden.")}</p>` : nothing}`;
  }

  private section(title: string, cards: TemplateResult[], note = "") {
    return html`<section><h3>${title}</h3>${note ? html`<p class="muted">${note}</p>` : nothing}<div class="cards">${cards}</div></section>`;
  }

  private form(fields: Field[], value: Record<string, unknown>, onChange: (v: Record<string, any>) => void) {
    return html`<af-form
      .hass=${this.hass}
      .fields=${fields}
      .value=${value}
      @value-changed=${(e: CustomEvent) => {
        e.stopPropagation();
        const v = e.detail?.value;
        if (v && typeof v === "object" && !Array.isArray(v)) onChange(v);
      }}
    ></af-form>`;
  }

  private renderAdjust(r: Recipe, missing: string) {
    const c = this.config!;
    const page = this.page!;
    const asks = (r.asks ?? []).flatMap(([id, keys]) => {
      if (id === "page") return [this.form(fieldsFor("page", keys), page, (v) => (this.page = { ...page, ...v } as DraftPage))];
      const wd = page.widgets.find((x) => x.id === id);
      return wd ? [this.form(fieldsFor(wd.type, keys), wd.options, (v) => this.setWidget(id, v))] : [];
    });
    const own = !!(c.photos?.folder || c.photos?.icloud || c.photos?.google);
    if (r.extra === "photos" && !own)
      asks.unshift(html`<p class="muted">${t("Welche Fotos? Das Album gilt für alle Seiten mit Fotos. Ohne Angabe laufen Beispielbilder, dein Album siehst du nach dem Speichern.")}</p>`, this.form(EXTRA_FIELDS.photos!, { photos: this.photos ?? c.photos }, (v) => (this.photos = v.photos)));
    if (r.extra === "summary" && !c.summary?.enabled)
      asks.unshift(
        this.form(EXTRA_FIELDS.summary!, { summary: this.summary ?? c.summary ?? {} }, (v) => (this.summary = v.summary)),
        this.summary?.enabled ? html`` : html`<p class="muted">${t("Ohne die KI-Zusammenfassung bleibt der große Text auf dieser Seite leer.")}</p>`,
      );
    if (r.extra === "holidays" && !c.holidays)
      asks.unshift(html`<af-holiday-place .hass=${this.hass} .value=${this.place} @holiday-place=${(e: CustomEvent<HolidayPlace>) => (e.stopPropagation(), (this.place = e.detail))}></af-holiday-place>`);
    return html`<div class="adjust">
      <div class="look">
        ${this.renderScreen(page, "")}
        ${this.target ? html`<p class="muted">${t("Vorschau mit deinen echten Daten, im Stil von „{name}“.", { name: this.target.name })}</p>` : nothing}
      </div>
      <div class="ask">
        <h2 tabindex="-1">${t(r.title)}</h2>
        <p class="muted">${t(r.hint)}</p>
        ${missing ? html`<p class="lacking" role="status">${iconSvg("warning")}<span>${missing}</span></p>` : nothing}
        ${asks.length ? html`<h3>${t("Womit?")}</h3>${asks}` : nothing}
        <h3>${t("Wo und wann?")}</h3>
        ${c.displays.length > 1 || !this.displays.size
          ? html`<div class="chips" role="group" aria-label=${t("Displays")}>
                ${c.displays.map(
                  (d) => html`<label class="chip"><input type="checkbox" .checked=${this.displays.has(d.id)} @change=${() => {
                    const next = new Set(this.displays);
                    if (!next.delete(d.id)) next.add(d.id);
                    this.displays = next;
                  }} /><span>${d.name}</span></label>`,
                )}
              </div>
              ${this.displays.size ? nothing : html`<p class="muted">${t("Ohne Display liegt die Seite nur in der Bibliothek.")}</p>`}`
          : nothing}
        ${this.when === "custom"
          ? html`<p class="muted">${t("Erscheint von selbst, sobald Musik läuft.")}</p>`
          : html`<div class="chips" role="radiogroup" aria-label=${t("Wann?")}>
              ${WHEN.map((w) => html`<label class="chip"><input type="radio" name="when" .checked=${this.when === w.id} @change=${() => (this.when = w.id)} /><span>${t(w.name)}</span></label>`)}
            </div>`}
        ${this.form(
          PAGE_FIELDS.filter((f) => f.key === "duration" || f.key === "name"),
          { duration: page.duration, name: this.name },
          (v) => {
            this.name = v.name ?? "";
            if (v.duration !== page.duration) this.page = { ...page, duration: v.duration ?? buildPage(r, this.near).duration };
          },
        )}
      </div>
    </div>`;
  }

  /** Display, in dessen Stil die Vorschau steht */
  private get target() {
    const all = this.config!.displays;
    return all.find((x) => this.displays.has(x.id)) ?? this.display ?? all[0];
  }

  /** Echte Vorschau – neu gebaut nur, wenn sich an der Seite etwas ändert, sonst finge sie bei jedem Tastendruck von vorn an */
  private shown = new Map<string, { text: string; config: AmbiframeConfig }>();
  private renderScreen(draft: DraftPage, key: string) {
    const c = this.config!;
    const d = this.target;
    if (!d) return nothing;
    const text = JSON.stringify([draft, d.id]);
    if (this.shown.get(key)?.text !== text) {
      const { show_if: _, ...page } = structuredClone(draft);
      this.shown.set(key, { text, config: { ...c, pages: [{ id: PREVIEW_ID, name: "", ...page } as PageConfig], displays: [{ ...d, playlist: [{ page: PREVIEW_ID }], night: {} }] } });
    }
    return html`<span class="preview ${d.orientation === "portrait" ? "tall" : ""}" inert>
      <af-display preview .hass=${this.hass} .config=${this.shown.get(key)!.config} display-id=${d.id} .fixedPage=${PREVIEW_ID}></af-display>
    </span>`;
  }

  static styles = [styleThumbCss, pickCss];
}

define("af-page-wizard", AfPageWizard);
