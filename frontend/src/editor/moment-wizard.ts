// Neuer Moment in zwei Schritten: aussuchen, dann anpassen – die Vorschau zeigt ihn so, wie er aufs Display kommt.
// Arbeitet auf einer Kopie; erst „Moment anlegen“ meldet das Ergebnis („moment-wizard-done“), Abbrechen ändert nichts.
import "../display/display";
import type { AfDisplay } from "../display/display";
import { LitElement, css, html, nothing, svg } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { t } from "../i18n";
import { anyIcon, iconSvg } from "../icons";
import { CAMERA_KEYS, CAMERA_MOODS, MUSIC_KEYS, MUSIC_MOODS, applyEventMood, eventMood, type EventMood } from "../panel/studio-guide";
import type { AmbiframeConfig, EventConfig, Hass, PageConfig } from "../types";
import { define } from "../widgets/base";
import type { Field } from "./form";
import { MANY_DEVICES, MOMENT_GROUPS, TRIGGER_DOMAINS, draftMoment, missingInMoment, momentFields, momentTemplate, onlyNumbers, statesOf, suitedMoments, withDevices, withState, withTrigger, type NewMoment } from "./moment-recipes";
import { entityName, momentSentence, stateText, whenText } from "./moment-text";
import { pickCss } from "./pick-css";
import { styleThumbCss } from "./style-thumb";
import { applianceLook, applianceTrigger, guessTrigger, momentDevices, type MomentTemplate } from "./suggest";

const PREVIEW_ID = "neuer_moment_vorschau";
const BLANK = { id: PREVIEW_ID, name: "", duration: 30, background: { type: "none" }, palette: "normal", widgets: [] } as unknown as PageConfig;

const INFO_KEYS = ["kind", "info_layout", "effect", "page"] as const;
const INFO_LOOKS: EventMood[] = [
  { id: "stage", name: "Groß", hint: "Mit Zeichnung, danach eine kleine Erinnerung", set: { kind: "info" } },
  { id: "edge", name: "Leise", hint: "Eine kleine Karte am Rand", set: { kind: "info", info_layout: "edge" } },
  { id: "urgent", name: "Dringend", hint: "In der Warnfarbe, bis jemand reagiert", set: { kind: "info", info_layout: "urgent" } },
  { id: "headline", name: "Schlagzeile", hint: "Der Titel riesig, daneben die Zeichnung", set: { kind: "info", info_layout: "headline" } },
];
const OWN_LOOKS: EventMood[] = [
  ...INFO_LOOKS.filter((l) => l.id !== "urgent"),
  { id: "alarm", name: "Vollbild", hint: "In der Warnfarbe, kommt auch nachts", set: { kind: "alarm" } },
  { id: "effect", name: "Konfetti", hint: "Für einen Anlass, mit großem Titel", set: { kind: "effect", effect: "confetti" } },
];

/** Kleines Bild: wo und wie groß der Moment auf dem Display erscheint */
const lookThumb = (ev: Partial<EventConfig>) => {
  const box = { alarm: [0, 0, 12, 8], live: [7, 4.2, 4.4, 3.2], info: ev.info_layout === "edge" ? [7, 5, 4.4, 2.4] : ev.info_layout === "card" ? [2.5, 2, 7, 4] : [0, 0, 12, 8], page: [0.6, 0.6, 10.8, 6.8], media: [6.4, 5.6, 5, 1.8] }[ev.kind as string];
  return html`<svg class="thumb" viewBox="0 0 12 8" aria-hidden="true">
    ${box ? svg`<rect x=${box[0]} y=${box[1]} width=${box[2]} height=${box[3]} rx="0.5" />` : nothing}
    ${ev.kind === "effect" ? [[1.5, 2], [4, 1], [6.5, 5.8], [9, 1.6], [10.5, 4.6], [2.4, 5.6]].map(([x, y]) => svg`<rect x=${x} y=${y} width="0.9" height="0.9" rx="0.2" />`) : nothing}
  </svg>`;
};

export class AfMomentWizard extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    displayId: { attribute: false },
    find: { state: true },
    recipe: { state: true },
    ev: { state: true },
    devices: { state: true },
    displays: { state: true },
  };

  hass?: Hass;
  config?: AmbiframeConfig;
  /** Von diesem Display aus geöffnet – leer = von „Alle Displays“ */
  displayId = "";

  private find = "";
  private recipe: MomentTemplate | null = null;
  private ev: EventConfig | null = null;
  /** Vorlagen mit festem Auslöser: die gewählten Geräte */
  private devices: string[] = [];
  private displays = new Set<string>();

  private pick(m: MomentTemplate): void {
    const all = momentDevices(this.hass, m.id);
    this.recipe = m;
    this.ev = draftMoment(this.hass, m, this.config!);
    // Eines aus mehreren: das, das die Vorlage genommen hat
    const answer = this.ev.answers?.[0]?.entity;
    this.devices = MANY_DEVICES.has(m.id) ? all : all.filter((id) => id === this.ev!.entity || id === answer).slice(0, 1);
    this.displays = new Set(this.config!.displays.map((d) => d.id));
    this.focusHead();
    this.replay(900);
  }

  private back(): void {
    const id = this.recipe?.id;
    clearTimeout(this.timer);
    this.recipe = this.ev = null;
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

  private get missing(): string {
    return missingInMoment(this.recipe!, this.ev!, this.hass, this.config!) || (this.displays.size ? "" : t("Wähle mindestens ein Display."));
  }

  private done(edit: boolean): void {
    if (this.missing) return;
    const own = this.recipe!.id === "eigen";
    const result: NewMoment = { event: own ? { ...this.ev!, name: "" } : this.ev!, displays: [...this.displays] };
    this.emit("moment-wizard-done", { result, edit });
  }

  /* ───────── Ändern ───────── */

  private set(ev: EventConfig, wait = 250): void {
    this.ev = ev;
    this.replay(wait);
  }

  private setEntity(entity: string | undefined): void {
    const ev = this.ev!;
    if (entity === ev.entity) return;
    const next = withTrigger(this.hass, ev, entity || undefined);
    // Trockner statt Waschmaschine: der Titel zieht mit, solange er nicht selbst geschrieben ist
    if (this.recipe!.id === "waesche" && entity && (!ev.entity || ev.title === applianceLook(this.hass, ev.entity).title || ev.title === t(this.recipe!.event.title!))) Object.assign(next, { name: applianceLook(this.hass, entity).title }, applianceLook(this.hass, entity));
    if (this.recipe!.id === "waesche" && entity) Object.assign(next, applianceTrigger(this.hass, entity));
    this.set(next);
  }

  private setDevices(devices: string[]): void {
    this.devices = devices;
    this.set(withDevices(this.hass, this.recipe!, this.ev!, devices));
  }

  /* ───────── Vorschau ───────── */

  private timer = 0;
  /** Nach einer Änderung noch einmal erscheinen lassen; beim Tippen erst, wenn man fertig ist */
  private replay(wait: number): void {
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.play(), wait);
  }

  /** Von selbst immer ohne Ton – Ton nur auf Knopfdruck */
  private play(sound = false): void {
    const ev = this.ev;
    if (!ev || !this.shows) return;
    const { sound: _, ...silent } = structuredClone(ev);
    this.renderRoot.querySelector<AfDisplay>("af-display")?.testEvent({
      ...silent,
      ...(sound && ev.sound && { sound: ev.sound, sound_repeat: "once" }),
      id: PREVIEW_ID,
      title: ev.title || (ev.kind === "media" ? "" : t(this.recipe!.name)),
      // stehen lassen, solange man anpasst
      ...(ev.kind !== "media" && { duration: 900, max: 900 }),
    } as EventConfig);
  }

  /** Eine Taste blendet nichts ein, eine Seite steht selbst in der Vorschau */
  private get shows(): boolean {
    return this.ev!.kind !== "control" && this.ev!.kind !== "page";
  }

  private shown?: { text: string; config: AmbiframeConfig };
  private renderScreen() {
    const c = this.config!;
    const ev = this.ev!;
    const d = c.displays.find((x) => this.displays.has(x.id)) ?? c.displays.find((x) => x.id === this.displayId) ?? c.displays[0];
    if (!d) return nothing;
    const page = c.pages.find((p) => p.id === (ev.kind === "page" ? ev.page : d.playlist[0]?.page)) ?? c.pages[0] ?? BLANK;
    const text = `${d.id}|${page.id}`;
    // Neu gebaut nur bei anderem Display oder anderer Seite – sonst finge die Vorschau bei jeder Änderung von vorn an
    if (this.shown?.text !== text) this.shown = { text, config: { ...c, events: [], pages: [{ ...page, show_if: [] }], displays: [{ ...d, playlist: [{ page: page.id }], night: {} }] } };
    // Andere Art: frisches Display, damit ein noch offenes Vollbild den nächsten Moment nicht zurückhält
    const kind = [text, this.recipe!.id, ev.kind, ev.info_layout, ev.open_full, ev.style, ev.mini_layout].join("|");
    if (this.lastKind !== kind) {
      this.lastKind = kind;
      this.replay(900);
    }
    return keyed(
      kind,
      html`<span class="preview ${d.orientation === "portrait" ? "tall" : ""}" inert>
        <af-display preview .hass=${this.hass} .config=${this.shown!.config} display-id=${d.id} .fixedPage=${page.id}></af-display>
      </span>`,
    );
  }
  private lastKind = "";

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this.timer);
  }

  /* ───────── Darstellung ───────── */

  protected updated(): void {
    const dialog = this.renderRoot.querySelector("dialog");
    if (dialog && !dialog.open) dialog.showModal?.();
  }

  private onCancel(e: Event): void {
    e.preventDefault();
    if (this.recipe) this.back();
    else this.emit("moment-wizard-close");
  }

  protected render() {
    if (!this.config) return nothing;
    const m = this.recipe;
    const missing = m ? this.missing : "";
    return html`<dialog aria-labelledby="titel" @cancel=${this.onCancel}>
      <header>
        <b id="titel">${t("Neuer Moment")}</b>
        <span class="muted" aria-live="polite">${m ? t("Schritt {n} von {all}: {name}", { n: 2, all: 2, name: t("Anpassen") }) : t("Schritt {n} von {all}: {name}", { n: 1, all: 2, name: t("Aussuchen") })}</span>
        <button class="icon" aria-label=${t("Schließen")} title=${t("Schließen")} @click=${() => this.emit("moment-wizard-close")}>${iconSvg("close")}</button>
      </header>
      <main>${m ? this.renderAdjust(m, missing) : this.renderChoose()}</main>
      ${m
        ? html`<footer>
            <button class="ghost" @click=${() => this.back()}>${t("Zurück")}</button>
            <span class="grow"></span>
            <button ?disabled=${!!missing} @click=${() => this.done(true)}>${t("Anlegen und mehr einstellen")}</button>
            <button class="primary" ?disabled=${!!missing} @click=${() => this.done(false)}>${t("Moment anlegen")}</button>
          </footer>`
        : nothing}
    </dialog>`;
  }

  private card(m: MomentTemplate, hint: string, lack = false) {
    return html`<button class="card ${lack ? "lack" : ""}" data-recipe=${m.id} @click=${() => this.pick(m)}>
      <span class="pic" aria-hidden="true">${lookThumb(m.event)}<i>${anyIcon(m.icon)}</i></span>
      <span class="txt"><b>${t(m.name)}</b><span>${hint}</span></span>
    </button>`;
  }

  private renderChoose() {
    const q = this.find.trim().toLowerCase();
    const best = q ? [] : suitedMoments(this.hass, this.config!.events);
    const top = new Set(best.map((b) => b.template.id));
    const groups = MOMENT_GROUPS.map((g) => ({
      label: g.label,
      items: g.ids.map(momentTemplate).filter((m) => !top.has(m.id) && (!q || [t(m.name), t(m.hint), t(g.label)].some((x) => x.toLowerCase().includes(q)))),
    })).filter((g) => g.items.length);
    return html`<h2 tabindex="-1">${t("Wann soll sich dein Display melden?")}</h2>
      <input class="find" type="search" placeholder=${t("Suchen, zum Beispiel Klingel oder Fenster")} aria-label=${t("Moment suchen")} .value=${this.find} @input=${(e: Event) => (this.find = (e.target as HTMLInputElement).value)} />
      ${best.length
        ? html`<section>
            <h3>${t("Passt zu deinem Zuhause")}</h3>
            <p class="muted">${t("Alles dafür ist in Home Assistant schon da.")}</p>
            <div class="cards">${best.map((b) => this.card(b.template, b.entity ? t("Mit „{name}“", { name: entityName(this.hass, b.entity) }) : t(b.template.hint)))}</div>
          </section>`
        : nothing}
      ${groups.map(
        (g) => html`<section>
          <h3>${t(g.label)}</h3>
          <div class="cards">${g.items.map((m) => {
            const lack = !!m.needs && !guessTrigger(this.hass, m.id).entity;
            return this.card(m, lack ? t(m.why!) : t(m.hint), lack);
          })}</div>
        </section>`,
      )}
      ${groups.length ? nothing : html`<p class="muted">${t("Nichts gefunden.")}</p><div class="cards">${this.card(momentTemplate("eigen"), t(momentTemplate("eigen").hint))}</div>`}`;
  }

  private form(fields: Field[], value: object, onChange: (v: Record<string, any>) => void) {
    return fields.length
      ? html`<af-form
          .hass=${this.hass}
          .fields=${fields}
          .value=${value}
          @value-changed=${(e: CustomEvent) => {
            e.stopPropagation();
            const v = e.detail?.value;
            if (v && typeof v === "object" && !Array.isArray(v)) onChange(v);
          }}
        ></af-form>`
      : nothing;
  }

  /** Felder des Moments selbst */
  private fields(...keys: string[]) {
    return this.form(momentFields(this.config!, this.ev!, keys), this.ev!, (v) => this.set(v as EventConfig, 700));
  }

  private looks(name: string, list: EventMood[], keys: readonly string[]) {
    const now = eventMood(this.ev!, list, keys);
    return html`<div class="looks" role="group" aria-label=${name}>
      ${list.map(
        (m) => html`<button class="look-pick" aria-pressed=${now === m.id ? "true" : "false"} @click=${() => this.set(applyEventMood(this.ev!, m, keys))}><b>${t(m.name)}</b><span>${t(m.hint)}</span></button>`,
      )}
    </div>`;
  }

  private renderWhen(m: MomentTemplate) {
    const ev = this.ev!;
    if (ev.kind === "media") return this.fields("entities");
    if (m.needs) {
      const options = momentDevices(this.hass, m.id).map((id) => [id, entityName(this.hass, id)] as [string, string]);
      if (options.length < 2) return nothing;
      return MANY_DEVICES.has(m.id)
        ? this.form([{ key: "list", label: "Welche?", type: "multi", options: () => options }], { list: this.devices }, (v) => this.setDevices(v.list ?? []))
        : this.form([{ key: "one", label: "Welches Gerät?", type: "select", options }], { one: this.devices[0] }, (v) => this.setDevices([v.one]));
    }
    const states = ev.entity ? statesOf(this.hass, ev.entity) : [];
    const says = (to: string) => whenText(this.hass, { ...ev, to });
    const now = ev.entity ? this.hass?.states[ev.entity]?.state : undefined;
    return html`${this.form([{ key: "entity", label: "Welches Gerät?", type: "entity", domains: TRIGGER_DOMAINS[m.id] }], { entity: ev.entity }, (v) => this.setEntity(v.entity))}
      ${!ev.entity
        ? nothing
        : states.length > 3
          ? this.form([{ key: "to", label: "Wobei?", type: "select", options: states.map((s) => [s, says(s)] as [string, string]) }], { to: ev.to }, (v) => this.set(withState(ev, v.to)))
          : states.length > 1
            ? html`<div class="chips" role="radiogroup" aria-label=${t("Wobei?")}>
                ${states.map((s) => html`<label class="chip"><input type="radio" name="to" .checked=${ev.to === s} @change=${() => this.set(withState(ev, s))} /><span>${says(s)}</span></label>`)}
              </div>`
            : states.length
              ? nothing
              : this.form([{ key: "to", label: "Bei welchem Zustand?", type: "text", placeholder: now }], { to: ev.to }, (v) => this.set(withState(ev, v.to ?? ""), 700))}
      ${ev.to === "*" && ev.entity?.startsWith("event.") ? this.fields("event_types") : nothing}
      ${ev.entity && onlyNumbers(this.hass, ev.entity) ? html`<p class="muted">${t("Dieses Gerät meldet Zahlen. Der Moment kommt nur bei genau diesem Wert. Für „mehr als“ oder „weniger als“ lege in Home Assistant einen Schwellwert-Helfer an.")}</p>` : nothing}
      ${now !== undefined && ev.to !== "*" ? html`<p class="muted">${t("Gerade: {state}", { state: stateText(this.hass, ev.entity, now) })}</p>` : nothing}`;
  }

  private renderAdjust(m: MomentTemplate, missing: string) {
    const c = this.config!;
    const ev = this.ev!;
    const own = m.id === "eigen";
    const when = this.renderWhen(m);
    return html`<div class="adjust">
      <div class="look">
        ${this.renderScreen()}
        ${this.shows
          ? html`<div class="again">
              <button @click=${() => this.play()}>${iconSvg("play")}${t("Noch einmal zeigen")}</button>
              ${ev.sound && ev.kind !== "media" ? html`<button @click=${() => this.play(true)}>${iconSvg("bell")}${t("Mit Ton")}</button>` : nothing}
            </div>`
          : html`<p class="muted">${ev.kind === "page" ? t("Diese Seite kommt nach vorn, danach läuft alles weiter wie vorher.") : t("Eine Taste blendet nichts ein, sie steuert nur das Display.")}</p>`}
      </div>
      <div class="ask">
        <h2 tabindex="-1">${t(m.name)}</h2>
        <p class="muted">${t(m.hint)}</p>
        ${missing ? html`<p class="lacking" role="status">${iconSvg("warning")}<span>${missing}</span></p>` : html`<p class="says" role="status">${m.needs ? this.needsText(m, ev) : `${momentSentence(this.hass, ev, c.pages)}.`}</p>`}
        ${when === nothing ? nothing : html`<h3>${t("Wann?")}</h3>${when}`}
        <h3>${t("Was passiert?")}</h3>
        ${this.fields("action", "page", "camera", "effect")}
        ${ev.kind === "live"
          ? this.looks(t("Darstellung"), CAMERA_MOODS, CAMERA_KEYS)
          : ev.kind === "media"
            ? this.looks(t("Darstellung"), MUSIC_MOODS, MUSIC_KEYS)
            : own || ev.kind === "info"
              ? this.looks(t("Darstellung"), own ? OWN_LOOKS : INFO_LOOKS, INFO_KEYS)
              : nothing}
        ${this.fields("title", ...(own ? ["icon"] : []), "sound", ...(ev.kind === "alarm" ? [] : ["duration"]), "at_night")}
        ${c.displays.length > 1
          ? html`<h3>${t("Auf welchen Displays?")}</h3>
              <div class="chips" role="group" aria-label=${t("Displays")}>
                ${c.displays.map(
                  (d) => html`<label class="chip"><input type="checkbox" .checked=${this.displays.has(d.id)} @change=${() => {
                    const next = new Set(this.displays);
                    if (!next.delete(d.id)) next.add(d.id);
                    this.displays = next;
                  }} /><span>${d.name}</span></label>`,
                )}
              </div>`
          : nothing}
      </div>
    </div>`;
  }

  /** Fester Auslöser: der Satz nennt auch Bedingung und Knopf */
  private needsText(m: MomentTemplate, ev: EventConfig): string {
    // „oder … weitere“ sagt hier nichts: die Bedingung nennt die Fenster schon
    const says = `${momentSentence(this.hass, { ...ev, entities: undefined }, this.config!.pages)}. ${t(m.only!)}`;
    const button = ev.answers?.[0]?.name;
    return button ? `${says} ${t("Knopf am Hinweis: „{name}“.", { name: button })}` : says;
  }

  static styles = [
    styleThumbCss,
    pickCss,
    css`
      .says {
        margin: 14px 0 0;
        padding: 12px 14px;
        font-size: 15px;
        line-height: 1.4;
        border-radius: 10px;
        background: color-mix(in srgb, var(--acc) 12%, transparent);
      }
      .again {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .again button {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
      }
      .looks {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 8px;
        margin: 0 0 14px;
      }
      .look-pick {
        display: grid;
        gap: 2px;
        align-content: start;
        text-align: left;
        border-radius: 12px;
      }
      .look-pick b {
        font-size: 14px;
        font-weight: 600;
      }
      .look-pick span {
        color: var(--mute);
        font-size: 13px;
        line-height: 1.35;
      }
      .look-pick[aria-pressed="true"] {
        border-color: var(--acc);
        box-shadow: inset 0 0 0 1px var(--acc);
      }
    `,
  ];
}

define("af-moment-wizard", AfMomentWizard);
