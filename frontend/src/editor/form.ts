// Formular-Baukasten des Editors: Felder aus einem Schema, HA-Entitätssuche wenn verfügbar
import { t, tParts } from "../i18n";
import { dump, load } from "js-yaml";
import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { anyIcon, iconSvg } from "../icons";
import type { EventConfig, Hass, HolidayPlace } from "../types";
import { nameOf } from "../util";
import { define } from "../widgets/base";
import { isScene } from "../scenes";
import type { ColorSource } from "../styles";
import { momentArt, momentArtStyles, motifOf, wasteArt } from "../moment-art";
import { photoPicture, photoPictureCss } from "./photo-pictures";
import { MOTIF_GROUPS } from "./motif-groups";
import { sceneGallery, sceneGalleryCss, sceneLook } from "./scene-gallery";
import "./feed-check";
import "./holiday-place";
import "./airplay-pair";
import "./music-library";
import "./year-poster";

export type Field = {
  key: string;
  label: string;
  help?: string;
  when?: (value: Record<string, any>) => boolean;
  /** Zwischenüberschrift in langen Formularen */
  group?: string;
  /** Link unter dem Feld; öffnet einen neuen Tab, damit der Entwurf im Studio offen bleibt */
  link?: (value: Record<string, any>) => { href: string; text: string } | undefined;
} & (
  | { type: "text" | "textarea" | "icon" | "color"; placeholder?: string; suggestions?: [string, string][]; /** Rückmeldung unter dem Feld */ check?: "feed" | "video" }
  | { type: "number"; min?: number; max?: number; step?: number; placeholder?: string }
  | { type: "boolean"; default?: boolean }
  | { type: "select"; /** Knöpfe mit Bild statt einer Liste; moment und scene (bewegte Bilder) zum Aufklappen */ pictures?: "photo" | "moment" | "scene"; options: [string | number | boolean | undefined, string][] | ((value: Record<string, any>) => [string | undefined, string][]) }
  | { type: "entity"; domains?: string[]; /** nur Entitäten dieser Integration */ platform?: string; placeholder?: string; /** Koppeln-Knopf darunter (Apple TV) */ check?: "airplay" }
  | { type: "entities"; domains?: string[] }
  | { type: "list"; fields: Field[]; itemLabel?: (item: any, i: number) => string; addLabel?: string; newItem?: () => any; max?: number; /** Einträge kommen aus der Mediathek von Music Assistant */ library?: boolean }
  | { type: "object"; fields: Field[] }
  | { type: "autolist"; fields?: Field[]; domains?: string[]; autoLabel?: string; offValue?: unknown }
  | { type: "yaml" }
  /** Land und Region – gilt für alle Seiten, steht deshalb nicht in den Optionen der Kachel */
  | { type: "place" }
  /** Jahresbild als Poster speichern – steht nicht in den Optionen */
  | { type: "poster" }
  | { type: "conditions" }
  /** Mehrfachauswahl als Knöpfe; Optionen werden beim Zeichnen geholt */
  | { type: "multi"; pictures?: "photo"; options: (value: Record<string, any>, hass?: Hass) => [string, string][] }
);

/** Was Formulare über die Konfiguration wissen müssen (setzt der Editor) */
export const formContext: { displays: [string, string][]; pages: [string, string][]; dashboards: [string, string][]; themes: string[]; /** Sprachassistenten von HA, ohne Eintrag = der bevorzugte */ pipelines: [string | undefined, string][]; /** Seiten per Sprache ist an */ voicePages: boolean; /** Geräte mit der HA-App: notify-Aktion und Name */ apps: [string, string][]; holidays?: HolidayPlace; /** Stil des Displays in der Vorschau, hell oder dunkel */ theme?: string; mode?: "light" | "dark"; colors?: ColorSource } = { displays: [], pages: [], dashboards: [], themes: [], pipelines: [[undefined, "der bevorzugte von Home Assistant"]], voicePages: false, apps: [] };

export const getPath = (obj: any, path: string): any => path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);

/** Unveränderlich setzen; leere Werte entfernen den Schlüssel, damit die Konfiguration schlank bleibt. */
export const setPath = (obj: Record<string, any>, path: string, value: unknown): Record<string, any> => {
  const [head, ...rest] = path.split(".");
  const next = { ...(obj ?? {}) };
  if (rest.length) {
    next[head] = setPath(next[head] ?? {}, rest.join("."), value);
    if (!Object.keys(next[head]).length) delete next[head];
  } else if (value === undefined || value === "") {
    delete next[head];
  } else {
    next[head] = value;
  }
  return next;
};

let pickersReady: Promise<boolean> | undefined;

/** HAs Auswahlfelder (Entitäten, Icons) nachladen – über den Editor einer eingebauten Karte. */
export const ensureHaPickers = (): Promise<boolean> => {
  if (customElements.get("ha-entity-picker")) return Promise.resolve(true);
  const w = window as unknown as { loadCardHelpers?: () => Promise<{ createCardElement: (c: unknown) => Promise<any> }> };
  if (!w.loadCardHelpers) return Promise.resolve(false);
  pickersReady ??= (async () => {
    try {
      const helpers = await w.loadCardHelpers!();
      const card = await helpers.createCardElement({ type: "entities", entities: [] });
      await card.constructor.getConfigElement?.();
      await Promise.race([customElements.whenDefined("ha-entity-picker"), new Promise((r) => setTimeout(r, 4000))]);
      return !!customElements.get("ha-entity-picker");
    } catch {
      return false;
    }
  })();
  return pickersReady;
};

const ENTITY_CONDITIONS = ["state", "not_state", "numeric", "within_days", "changed"];

const CONDITION_FIELDS: Field[] = [
  {
    key: "condition",
    label: "Art",
    type: "select",
    options: [
      ["state", "Zustand ist"],
      ["not_state", "Zustand ist nicht"],
      ["numeric", "Zahl über/unter"],
      ["changed", "Kürzlich geändert"],
      ["within_days", "Termin in den nächsten Tagen"],
      ["any_state", "Eine von mehreren ist"],
      ["time", "Uhrzeit von – bis"],
      ["or", "Mindestens eine von … (oder)"],
      ["and", "Alle von … (und)"],
      ["not", "Keine von … (nicht)"],
      ["template", "Vorlage (Jinja)"],
      ["display", "Nur auf Display …"],
      ["orientation", "Nur im Hoch-/Querformat"],
    ],
  },
  { key: "after", label: "ab", type: "text", placeholder: "05:00", when: (v) => v.condition === "time" },
  { key: "before", label: "bis", type: "text", placeholder: "11:00", when: (v) => v.condition === "time" },
  { key: "entity", label: "Entität", type: "entity", when: (v) => ENTITY_CONDITIONS.includes(v.condition) },
  { key: "entities", label: "Entitäten", type: "entities", when: (v) => v.condition === "any_state" },
  { key: "state", label: "Zustand", type: "text", placeholder: "on", when: (v) => ["state", "not_state", "any_state"].includes(v.condition) },
  { key: "minutes", label: "in den letzten … Minuten", type: "number", min: 1, placeholder: "10", when: (v) => v.condition === "changed" },
  { key: "state", label: "zu Zustand (optional)", type: "text", placeholder: "beliebig", when: (v) => v.condition === "changed" },
  { key: "attribute", label: "Attribut (optional)", type: "text", when: (v) => ["state", "not_state", "numeric", "within_days"].includes(v.condition) },
  { key: "above", label: "über", type: "number", when: (v) => v.condition === "numeric" },
  { key: "below", label: "unter", type: "number", when: (v) => v.condition === "numeric" },
  { key: "days", label: "Tage", type: "number", min: 0, when: (v) => v.condition === "within_days" },
  {
    key: "value_template",
    label: "Vorlage",
    type: "textarea",
    placeholder: "{{ is_state('person.alex', 'home') and now().hour >= 18 }}",
    help: "Erfüllt bei true, on, Zahl ≠ 0",
    when: (v) => v.condition === "template",
  },
  { key: "displays", label: "Displays", type: "multi", options: () => formContext.displays, when: (v) => v.condition === "display" },
  {
    key: "orientation",
    label: "Format",
    type: "select",
    options: [
      ["landscape", "Querformat"],
      ["portrait", "Hochformat"],
    ],
    when: (v) => v.condition === "orientation",
  },
  { key: "conditions", label: "", type: "conditions", when: (v) => ["and", "or", "not"].includes(v.condition) },
];

/** Kurzbeschreibung einer Bedingung für die Liste */
export const conditionLabel = (c: Record<string, any>): string => {
  const list = (x: unknown) => (Array.isArray(x) ? x.join("/") : String(x ?? ""));
  switch (c.condition) {
    case "state":
      return `${c.entity ?? "…"} = ${list(c.state)}`;
    case "not_state":
      return `${c.entity ?? "…"} ≠ ${list(c.state)}`;
    case "numeric":
      return `${c.entity ?? "…"}${c.above !== undefined ? ` > ${c.above}` : ""}${c.below !== undefined ? ` < ${c.below}` : ""}`;
    case "changed":
      return t("{entity} geändert ({n} min)", { entity: c.entity ?? "…", n: c.minutes ?? 10 });
    case "within_days":
      return t("{entity} in {n} Tagen", { entity: c.entity ?? "…", n: c.days ?? 0 });
    case "any_state":
      return t("eine von {n} = {state}", { n: (c.entities ?? []).length, state: list(c.state) });
    case "time":
      return t("Uhrzeit {from}–{to}", { from: c.after ?? "…", to: c.before ?? "…" });
    case "or":
    case "and":
    case "not":
      return `${t({ or: "oder", and: "und", not: "nicht" }[c.condition as "or"])} (${(c.conditions ?? []).length})`;
    case "template":
      return t("Vorlage");
    case "display":
      return t("nur auf {names}", { names: (c.displays ?? []).map((id: string) => formContext.displays.find(([d]) => d === id)?.[1] ?? id).join(", ") || "…" });
    case "orientation":
      return c.orientation === "portrait" ? t("nur Hochformat") : t("nur Querformat");
    default:
      return t("Bedingung");
  }
};

export class AfForm extends LitElement {
  static properties = {
    hass: { attribute: false },
    fields: { attribute: false },
    value: { attribute: false },
    pickers: { state: true },
    highlight: { attribute: false },
    openHelp: { state: true },
    openItems: { state: true },
    artsOpen: { state: true },
    inherit: { attribute: false },
    unlocked: { state: true },
  };

  hass?: Hass;
  fields: Field[] = [];
  value: Record<string, any> = {};
  /** Schlüssel eines Felds, das angesteuert werden soll (Suche nach Einstellungen) */
  highlight = "";
  /** Felder mit aufgeklapptem Hilfetext (i) */
  openHelp = new Set<string>();
  /** Aufgeklappte Listeneinträge, je Liste ihre Nummern */
  openItems = new Map<string, Set<number>>();
  /** Bildauswahl der Momente aufgeklappt */
  artsOpen = false;
  /** Gemeinsame Werte („wie alle Displays“): gesetzt = jedes Feld zeigt den gemeinsamen Wert, „Nur hier anders“ gibt es frei */
  inherit?: Record<string, any>;
  /** Felder, die per „Nur hier anders“ freigegeben sind, aber noch keinen eigenen Wert haben */
  unlocked = new Set<string>();

  /** Jede Beschriftung gehört zu ihrem Feld: das erste Eingabefeld über „for“, alle weiteren (und HA-Auswahlfelder) über ihren Namen */
  private nameControls(): void {
    for (const field of this.renderRoot.querySelectorAll<HTMLElement>(".field")) {
      const label = field.querySelector<HTMLLabelElement>(":scope > .lbl > label");
      if (!label) continue;
      const controls = [...field.querySelectorAll<HTMLElement>(":scope > .ctl :is(input, select, textarea, ha-entity-picker, ha-icon-picker)")].filter((el) => !el.closest(".item, .add"));
      controls.forEach((el, i) => {
        if (el.localName.startsWith("ha-")) return el.setAttribute("aria-label", label.textContent!.trim());
        if (i === 0) el.id = label.htmlFor;
        else el.setAttribute("aria-labelledby", label.id);
      });
    }
  }

  protected updated(changed: Map<string, unknown>): void {
    this.nameControls();
    if (!changed.has("highlight") || !this.highlight) return;
    const field = this.renderRoot.querySelector<HTMLElement>(`.field[data-key="${CSS.escape(this.highlight)}"]`);
    if (!field) return;
    // zugeklappte Abschnitte („Töne“, „Videostream“) öffnen, dann hinscrollen und kurz aufleuchten lassen
    const details = this.closest("details");
    if (details) details.open = true;
    field.scrollIntoView({ block: "center", behavior: "smooth" });
    field.classList.remove("hl");
    void field.offsetWidth;
    field.classList.add("hl");
  }
  private pickers = !!customElements.get("ha-entity-picker");

  constructor() {
    super();
    // HA-Auswahlfelder (Entität, Icon) melden „value-changed“ über Komponentengrenzen hinweg. Nach außen darf nur
    // unser eigenes Ereignis mit dem ganzen Formularwert dringen – sonst landet z. B. der Entitätsname als Wert
    // im Editor. Dieser Listener ist der erste am Element und hält fremde Ereignisse auf.
    this.addEventListener("value-changed", (e) => {
      if (e.composedPath()[0] !== this) e.stopImmediatePropagation();
    });
  }

  connectedCallback(): void {
    super.connectedCallback();
    if (!this.pickers) void ensureHaPickers().then((ok) => (this.pickers = ok));
  }

  private emit(value: Record<string, any>): void {
    this.value = value;
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { value } }));
  }

  private set(key: string, v: unknown): void {
    this.emit(setPath(this.value, key, v));
  }

  /** Gleichbleibende Funktion je Integration – sonst baut HAs Auswahlfeld seine Liste bei jedem Zeichnen neu */
  private filters = new Map<string, (s: { entity_id: string }) => boolean>();
  private ofPlatform(platform: string) {
    if (!this.filters.has(platform)) this.filters.set(platform, (s) => this.hass?.entities?.[s.entity_id]?.platform === platform);
    return this.filters.get(platform)!;
  }

  private entityInput(value: string | undefined, domains: string[] | undefined, onChange: (v: string | undefined) => void, placeholder = "", platform?: string) {
    if (this.pickers && this.hass) {
      return html`<ha-entity-picker
        .hass=${this.hass}
        .value=${value ?? ""}
        .includeDomains=${domains}
        .entityFilter=${platform ? this.ofPlatform(platform) : undefined}
        allow-custom-entity
        @value-changed=${(e: CustomEvent) => onChange(e.detail.value || undefined)}
      ></ha-entity-picker>`;
    }
    const listId = `ents-${(domains ?? ["alle"]).join("-")}${platform ? `__${platform}` : ""}`;
    const name = value ? (this.hass?.states[value]?.attributes.friendly_name as string | undefined) : undefined;
    return html`<input
        list=${listId}
        .value=${value ?? ""}
        placeholder=${placeholder || (domains ? `${domains.join(", ")}.…` : "entity_id")}
        @change=${(e: Event) => onChange((e.target as HTMLInputElement).value.trim() || undefined)}
      />${name ? html`<div class="hint">${name}</div>` : nothing}`;
  }

  private datalists(): TemplateResult[] {
    if (this.pickers || !this.hass) return [];
    const domainSets = new Set<string>();
    const walk = (fields: Field[]) =>
      fields.forEach((f) => {
        if (f.type === "entity" || f.type === "entities" || f.type === "autolist") domainSets.add((("domains" in f && f.domains) || ["alle"]).join("-") + ("platform" in f && f.platform ? `__${f.platform}` : ""));
        if (f.type === "conditions") domainSets.add("alle");
      });
    walk(this.fields);
    const ids = Object.keys(this.hass.states).sort();
    return [...domainSets].map((set) => {
      const [kinds, platform] = set.split("__");
      const domains = kinds === "alle" ? null : kinds.split("-");
      const list = ids.filter((id) => (!domains || domains.includes(id.split(".")[0])) && (!platform || this.ofPlatform(platform)({ entity_id: id })));
      return html`<datalist id=${`ents-${set}`}>${list.map((id) => html`<option value=${id}>${this.hass!.states[id].attributes.friendly_name ?? ""}</option>`)}</datalist>`;
    });
  }

  private renderList(f: Extract<Field, { type: "list" }>, items: any[], onChange: (items: any[]) => void) {
    // Ab drei Einträgen zugeklappt – sonst wird z. B. das Laufband eine endlose Liste
    const open = this.openItems.get(f.key) ?? new Set(items.length < 3 && !f.library ? items.map((_, i) => i) : []);
    const setOpen = (next: Set<number>) => (this.openItems = new Map(this.openItems).set(f.key, next));
    const toggle = (i: number) => {
      const next = new Set(open);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      setOpen(next);
    };
    const move = (i: number, d: number) => {
      const next = [...items];
      const [x] = next.splice(i, 1);
      next.splice(i + d, 0, x);
      // offene Einträge wandern mit
      setOpen(new Set([...open].map((n) => (n === i ? i + d : n === i + d ? i : n))));
      onChange(next);
    };
    const remove = (i: number) => {
      setOpen(new Set([...open].filter((n) => n !== i).map((n) => (n > i ? n - 1 : n))));
      onChange(items.filter((_, j) => j !== i));
    };
    const onOff = f.fields.some((x) => x.key === "enabled" && x.type === "boolean");
    // Ältere Konfigurationen speichern Einträge als reinen Text (z. B. Quellen: "tagesschau") – als { value } bearbeiten,
    // sonst zerlegt setPath den Text beim ersten Tippen in Buchstaben ("0": "t", "1": "a" …)
    const asItem = (item: any) => (typeof item === "string" ? { value: item } : (item ?? {}));
    return html`<div class="list">
      ${items.map(asItem).map((item, i) => {
        const title = f.itemLabel?.(item, i) ?? `#${i + 1}`;
        // Ohne eigenen Namen steht dort die Entitäts-ID – besser der Name aus Home Assistant
        const name = this.hass?.states[title] ? nameOf(this.hass, title) : t(title);
        return html`<div class="item ${open.has(i) ? "open" : ""} ${onOff && item.enabled === false ? "off" : ""}">
          <div class="item-head">
            <button class="item-title" aria-expanded=${open.has(i) ? "true" : "false"} @click=${() => toggle(i)}>
              <span class="chev">${iconSvg("forward")}</span>${f.library && item.image ? html`<img src=${item.image} alt="" referrerpolicy="no-referrer" @load=${(e: Event) => ((e.target as HTMLElement).hidden = false)} @error=${(e: Event) => ((e.target as HTMLElement).hidden = true)} />` : nothing}<span>${name}</span>
            </button>
            <span class="tools">
              ${onOff
                ? html`<label class="switch small" title=${t("Zeigen")}
                    ><input
                      type="checkbox"
                      aria-label=${`${t("Zeigen")}: ${name}`}
                      .checked=${item.enabled !== false}
                      @change=${(e: Event) => onChange(items.map((x, j) => (j === i ? { ...asItem(x), enabled: (e.target as HTMLInputElement).checked } : x)))}
                    /><span></span
                  ></label>`
                : nothing}
              <button title=${t("nach oben")} aria-label=${`${t("nach oben")}: ${name}`} ?disabled=${i === 0} @click=${() => move(i, -1)}>${iconSvg("back", "up")}</button>
              <button title=${t("nach unten")} aria-label=${`${t("nach unten")}: ${name}`} ?disabled=${i === items.length - 1} @click=${() => move(i, 1)}>${iconSvg("back", "down")}</button>
              <button title=${t("entfernen")} aria-label=${`${t("entfernen")}: ${name}`} @click=${() => remove(i)}>${iconSvg("close")}</button>
            </span>
          </div>
          ${open.has(i)
            ? html`<af-form
            .hass=${this.hass}
            .fields=${f.fields}
            .value=${item}
            @value-changed=${(e: CustomEvent) => onChange(items.map((x, j) => (j === i ? e.detail.value : x)))}
          ></af-form>`
            : nothing}
        </div>`;
      })}
      ${f.library
        ? html`<af-music-library
            .hass=${this.hass}
            .chosen=${items.map((x) => x.uri)}
            @pick=${(e: CustomEvent) => {
              const at = items.findIndex((x) => x.uri === e.detail.uri);
              if (at < 0) onChange([...items, e.detail]);
              else remove(at);
            }}
          ></af-music-library>`
        : items.length >= (f.max ?? Infinity)
        ? nothing
        : html`<button
        class="add"
        @click=${() => {
          setOpen(new Set([...open, items.length]));
          onChange([...items, f.newItem?.() ?? {}]);
        }}
      >+ ${t(f.addLabel ?? "Hinzufügen")}</button>`}
    </div>`;
  }

  private renderField(f: Field): TemplateResult | typeof nothing {
    const ownV = getPath(this.value, f.key);
    // „wie alle Displays“: ohne eigenen Wert steht der gemeinsame Wert gesperrt da
    const shared = !!this.inherit && f.type !== "list" && f.type !== "conditions";
    const locked = shared && ownV === undefined && !this.unlocked.has(f.key);
    const v = locked ? getPath(this.inherit, f.key) : ownV;
    if (f.type === "place") return html`<af-holiday-place .hass=${this.hass} .value=${formContext.holidays}></af-holiday-place>`;
    if (f.type === "poster") return html`<af-year-poster .theme=${formContext.theme} .hass=${this.hass} .options=${this.value}></af-year-poster>`;
    let control: TemplateResult;
    switch (f.type) {
      case "text": {
        // Vorschläge als Auswahlliste unter dem Feld (eigene Eingabe bleibt möglich)
        const list = f.suggestions?.length ? `sug-${f.key.replace(/\W/g, "-")}` : undefined;
        control = html`<input
            .value=${v ?? ""}
            list=${list ?? nothing}
            placeholder=${t(f.placeholder ?? "")}
            @input=${(e: Event) => this.set(f.key, (e.target as HTMLInputElement).value || undefined)}
          />${list ? html`<datalist id=${list}>${f.suggestions!.map(([value, label]) => html`<option value=${value}>${t(label)}</option>`)}</datalist>` : nothing}`;
        break;
      }
      case "textarea":
        control = html`<textarea rows="3" .value=${v ?? ""} @input=${(e: Event) => this.set(f.key, (e.target as HTMLTextAreaElement).value || undefined)}></textarea>`;
        break;
      case "number":
        control = html`<input
          type="number"
          .value=${v ?? ""}
          min=${f.min ?? ""}
          max=${f.max ?? ""}
          step=${f.step ?? "any"}
          placeholder=${t(f.placeholder ?? "")}
          @input=${(e: Event) => {
            const raw = (e.target as HTMLInputElement).value;
            this.set(f.key, raw === "" ? undefined : Number(raw));
          }}
        />`;
        break;
      case "boolean":
        control = html`<label class="switch"
          ><input type="checkbox" .checked=${v ?? f.default ?? false} @change=${(e: Event) => this.set(f.key, (e.target as HTMLInputElement).checked)} /><span></span
        ></label>`;
        break;
      case "select": {
        const options = typeof f.options === "function" ? f.options(this.value) : f.options;
        if (f.pictures === "moment") {
          const pic = (id: unknown) => {
            const own = id === "icon" ? undefined : ((id as string | undefined) ?? motifOf(this.value as EventConfig, this.hass));
            const waste = wasteArt(own === "bins" ? [String(this.value.title ?? "")] : []);
            return id === "none" ? html`<span class="mart none">–</span>` : momentArt(own, this.value.icon, waste.tones, waste.sacks);
          };
          const now = options.find(([val]) => val === v) ?? options[0];
          const pick = ([val, label]: (typeof options)[number]) => html`<button type="button" class="pick ${v === val ? "on" : ""}" aria-pressed=${v === val ? "true" : "false"} @click=${() => this.set(f.key, val)}>${pic(val)}<span>${t(label)}</span></button>`;
          // Über 150 Bilder: erst zeichnen, wenn jemand aufklappt
          control = html`<details class="arts" @toggle=${(e: Event) => (this.artsOpen = (e.target as HTMLDetailsElement).open)}>
            <summary>${pic(v)}<span>${t(now[1])}</span></summary>
            ${this.artsOpen
              ? html`<div class="artgrid">
                  ${options.slice(0, 3).map(pick)}
                  ${MOTIF_GROUPS.map(([name, ids]) => html`<h4>${t(name)}</h4>${ids.map((id) => pick(options.find(([val]) => val === id)!))}`)}
                </div>`
              : nothing}
          </details>`;
          break;
        }
        if (f.pictures === "scene") {
          const mode = formContext.mode ?? "dark";
          const now = options.find(([val]) => val === v) ?? options[0];
          control = html`<details class="arts scenes">
            <summary><span>${t(now[1])}</span></summary>
            <div class="plain">
              ${options
                .filter(([val]) => !isScene(val as string | undefined))
                .map(([val, label]) => html`<button type="button" class="pick ${v === val ? "on" : ""}" aria-pressed=${v === val ? "true" : "false"} @click=${() => this.set(f.key, val)}>${t(label)}</button>`)}
            </div>
            <div style=${sceneLook(this.value.theme ?? formContext.theme ?? "signature", mode, this.value.theme ? { ...formContext.colors, set: undefined } : formContext.colors)}>${sceneGallery(v as string | undefined, (k) => this.set(f.key, k), mode)}</div>
          </details>`;
          break;
        }
        if (f.pictures) {
          control = html`<div class="pics">
            ${options.map(
              ([val, label]) => html`<button type="button" class="pick ${v === val ? "on" : ""}" aria-pressed=${v === val ? "true" : "false"} @click=${() => this.set(f.key, val)}>
                ${photoPicture(val as string | undefined)}<span>${t(label)}</span>
              </button>`,
            )}
          </div>`;
          break;
        }
        control = html`<select
          @change=${(e: Event) => {
            const i = (e.target as HTMLSelectElement).selectedIndex;
            this.set(f.key, options[i][0]);
          }}
        >
          ${options.map(([val, label]) => html`<option ?selected=${v === val || (v === undefined && val === undefined)}>${tParts(label)}</option>`)}
        </select>`;
        break;
      }
      case "icon":
        control = customElements.get("ha-icon-picker") && this.hass
          ? html`<ha-icon-picker .hass=${this.hass} .value=${v ?? ""} @value-changed=${(e: CustomEvent) => this.set(f.key, e.detail.value || undefined)}></ha-icon-picker>`
          : html`<div class="with-icon">
              <span class="preview">${anyIcon(v)}</span>
              <input .value=${v ?? ""} placeholder=${t("mdi:… oder washer, car, bell …")} @change=${(e: Event) => this.set(f.key, (e.target as HTMLInputElement).value || undefined)} />
            </div>`;
        break;
      case "color":
        control = html`<div class="with-icon">
          <input type="color" .value=${/^#[0-9a-f]{6}$/i.test(v ?? "") ? v : "#f4b14a"} @input=${(e: Event) => this.set(f.key, (e.target as HTMLInputElement).value)} />
          <input .value=${v ?? ""} placeholder=${t("Standard")} @change=${(e: Event) => this.set(f.key, (e.target as HTMLInputElement).value || undefined)} />
        </div>`;
        break;
      case "entity":
        control = this.entityInput(v, f.domains, (x) => this.set(f.key, x), f.placeholder, f.platform);
        break;
      case "entities": {
        const list: string[] = Array.isArray(v) ? v : [];
        control = html`<div class="chips">
            ${list.map(
              (id) => html`<span class="chip">${this.hass?.states[id]?.attributes.friendly_name ?? id}<button title=${t("entfernen")} aria-label=${`${t("entfernen")}: ${this.hass?.states[id]?.attributes.friendly_name ?? id}`} @click=${() => this.set(f.key, list.filter((x) => x !== id))}>${iconSvg("close")}</button></span>`,
            )}
          </div>
          ${this.entityInput(undefined, f.domains, (x) => x && !list.includes(x) && this.set(f.key, [...list, x]), t("Entität hinzufügen …"))}`;
        break;
      }
      case "multi": {
        const list: string[] = Array.isArray(v) ? v : [];
        control = html`<div class=${f.pictures ? "pics" : "chips"}>
          ${f.options(this.value, this.hass).map(
            ([val, label]) => html`<button
              class="pick ${list.includes(val) ? "on" : ""}"
              aria-pressed=${list.includes(val) ? "true" : "false"}
              @click=${() => this.set(f.key, list.includes(val) ? list.filter((x) => x !== val) : [...list, val])}
            >
              ${f.pictures ? photoPicture(val) : nothing}<span>${label}</span>
            </button>`,
          )}
        </div>`;
        break;
      }
      case "list":
        control = this.renderList(f, Array.isArray(v) ? v : [], (items) => this.set(f.key, items));
        break;
      case "object":
        control = html`<div class="nested">
          <af-form .hass=${this.hass} .fields=${f.fields} .value=${v ?? {}} @value-changed=${(e: CustomEvent) => this.set(f.key, Object.keys(e.detail.value).length ? e.detail.value : undefined)}></af-form>
        </div>`;
        break;
      case "autolist": {
        const auto = v === "auto";
        const off = v === undefined || v === false || v === f.offValue;
        const mode = auto ? "auto" : off ? "off" : "list";
        control = html`<select
            @change=${(e: Event) => {
              const m = (e.target as HTMLSelectElement).value;
              this.set(f.key, m === "auto" ? "auto" : m === "off" ? (f.offValue ?? undefined) : []);
            }}
          >
            <option value="auto" ?selected=${mode === "auto"}>${t(f.autoLabel ?? "Automatisch")}</option>
            <option value="list" ?selected=${mode === "list"}>${t("Selbst auswählen")}</option>
            <option value="off" ?selected=${mode === "off"}>${t("Aus")}</option>
          </select>
          ${mode === "list"
            ? f.fields
              ? this.renderList({ key: f.key, label: f.label, type: "list", fields: f.fields, itemLabel: (it) => it.name ?? it.entity ?? t("Eintrag") }, v as any[], (items) => this.set(f.key, items))
              : html`<af-form
                  .hass=${this.hass}
                  .fields=${[{ key: "list", label: "", type: "entities", domains: f.domains } as Field]}
                  .value=${{ list: v }}
                  @value-changed=${(e: CustomEvent) => this.set(f.key, e.detail.value.list ?? [])}
                ></af-form>`
            : nothing}`;
        break;
      }
      case "yaml":
        control = html`<textarea
          class="code"
          rows="8"
          .value=${v === undefined ? "" : dump(v, { lineWidth: 100 })}
          @change=${(e: Event) => {
            const ta = e.target as HTMLTextAreaElement;
            try {
              this.set(f.key, ta.value.trim() ? load(ta.value) : undefined);
              ta.setCustomValidity("");
            } catch (err) {
              ta.setCustomValidity(String(err));
              ta.reportValidity();
            }
          }}
        ></textarea>`;
        break;
      case "conditions":
        control = this.renderList(
          { key: f.key, label: f.label, type: "list", fields: CONDITION_FIELDS, addLabel: "Bedingung", itemLabel: (c) => conditionLabel(c), newItem: () => ({ condition: "state", state: "on" }) },
          Array.isArray(v) ? v : [],
          (items) => this.set(f.key, items.length ? items : undefined),
        );
        break;
    }
    const pictured = "pictures" in f && !!f.pictures;
    const wide = pictured || ["list", "object", "autolist", "yaml", "conditions", "textarea", "entities"].includes(f.type);
    const group = !!f.label && (pictured || ["list", "object", "conditions", "entities", "multi", "autolist"].includes(f.type));
    // Kurze Hilfe steht gleich da, lange erst über (i) – so bleibt das Formular ruhig
    const help = f.help ? t(f.help) : "";
    const link = f.link?.(this.value);
    const short = help.length <= 70;
    const open = short || this.openHelp.has(f.key);
    const scope = shared
      ? locked
        ? html`<button class="scope" title=${t("Gilt für alle Displays – hier einen eigenen Wert einstellen")} @click=${() => (this.unlocked = new Set(this.unlocked).add(f.key))}>
            ${t("Nur hier anders")}
          </button>`
        : html`<button
            class="scope own"
            title=${t("Eigenen Wert entfernen – wieder wie alle Displays")}
            @click=${() => {
              const next = new Set(this.unlocked);
              next.delete(f.key);
              this.unlocked = next;
              this.set(f.key, undefined);
            }}
          >
            ${t("nur hier")} ↺
          </button>`
      : nothing;
    return html`<div class="field ${wide ? "wide" : ""} ${locked ? "locked" : ""} ${shared && !locked ? "own" : ""}" data-key=${f.key}>
      ${f.label
        ? html`<div class="lbl">
            <label id=${`l-${f.key}`} for=${`c-${f.key}`}>${t(f.label)}</label>
            ${help && !short
              ? html`<button
                  class="info ${open ? "on" : ""}"
                  aria-expanded=${open ? "true" : "false"}
                  aria-label=${`${t("Hilfe")}: ${t(f.label)}`}
                  title=${t("Hilfe")}
                  @click=${() => {
                    const s = new Set(this.openHelp);
                    if (s.has(f.key)) s.delete(f.key);
                    else s.add(f.key);
                    this.openHelp = s;
                  }}
                >
                  ?
                </button>`
              : nothing}
          </div>`
        : nothing}
      <div class="ctl" role=${group ? "group" : nothing} aria-labelledby=${group ? `l-${f.key}` : nothing}>${control}${scope}</div>
      ${help && open ? html`<div class="help">${help}</div>` : nothing}
      ${link ? html`<a class="more-link" href=${link.href} target="_blank" rel="noopener">${t(link.text)} ↗</a>` : nothing}
      ${f.type === "text" && f.check ? html`<af-feed-check .hass=${this.hass} .video=${f.check === "video"} .feed=${v ?? ""}></af-feed-check>` : nothing}
      ${f.type === "entity" && f.check === "airplay" ? html`<af-airplay-pair .hass=${this.hass} .entity=${v ?? ""}></af-airplay-pair>` : nothing}
    </div>`;
  }

  render() {
    const shown = this.fields.filter((f) => !f.when || f.when(this.value));
    // Feste Reihenfolge, damit beim Tippen nichts wandert: erst alles ohne Gruppe, dann Gruppe für Gruppe
    const groups = [...new Set([undefined, ...shown.map((f) => f.group)])].filter((g) => shown.some((f) => f.group === g));
    return html`${this.datalists()}${groups.map((g) => html`${g && groups.length > 1 ? html`<h4>${t(g)}</h4>` : nothing}${shown.filter((f) => f.group === g).map((f) => this.renderField(f))}`)}`;
  }

  static styles = [photoPictureCss, momentArtStyles, sceneGalleryCss, css`
    /* Zeichnungen der Momente: ruhig, unter der Maus einmal in Bewegung */
    .arts {
      --af-ink: var(--primary-text-color, currentColor);
      --af-bg: var(--card-background-color, var(--s-card, #fff));
      --af-accent: var(--primary-color, #03a9f4);
      --af-good: #4c9a63;
      --af-alert: #d0453a;
      --af-cold: #4a90c2;
    }
    /* Bewegte Bilder: oben die schlichten Möglichkeiten, darunter die Galerie */
    .scenes .plain {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin: 10px 0 14px;
    }
    .arts summary {
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
    }
    .arts summary .mart {
      flex: none;
      width: 56px;
    }
    .artgrid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
      gap: 8px;
      max-height: 420px;
      margin-top: 10px;
      padding: 2px;
      overflow: auto;
    }
    .artgrid h4 {
      grid-column: 1 / -1;
      margin: 14px 2px 2px;
      font-size: 13px;
      font-weight: 600;
    }
    .artgrid .pick {
      display: grid;
      align-content: start;
      gap: 6px;
      padding: 10px 8px 8px;
      border-radius: 12px;
      font-size: 12px;
      line-height: 1.25;
      text-align: center;
      color: inherit;
    }
    .artgrid .pick.on {
      color: inherit;
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 14%, transparent);
      border-color: var(--primary-color, #03a9f4);
    }
    .artgrid .mart,
    .mart.none {
      --own: 28px;
      box-sizing: border-box;
      padding: 0 8px;
    }
    .mart.none {
      display: grid;
      place-items: center;
      aspect-ratio: 1;
      font-size: 24px;
      opacity: 0.5;
    }
    .arts summary .mart *,
    .artgrid .pick:not(:hover, :focus-visible) .mart * {
      animation: none !important;
    }
    @media (prefers-reduced-motion: reduce) {
      .artgrid .mart * {
        animation: none !important;
      }
    }
    :host {
      display: block;
      font-size: 14px;
      color: var(--primary-text-color);
    }
    .field {
      display: grid;
      grid-template-columns: 136px minmax(0, 1fr);
      gap: 8px 12px;
      align-items: center;
      padding: 8px 0;
    }
    .item-title img {
      width: 32px;
      height: 32px;
      border-radius: 6px;
      object-fit: cover;
      flex: none;
    }
    .field.wide {
      grid-template-columns: minmax(0, 1fr);
    }
    /* gefunden über „Einstellung suchen“ */
    .field.hl {
      animation: hl 2.4s ease-out;
      border-radius: 8px;
    }
    @keyframes hl {
      0%,
      40% {
        background: color-mix(in srgb, var(--primary-color) 22%, transparent);
        box-shadow: 0 0 0 6px color-mix(in srgb, var(--primary-color) 22%, transparent);
      }
    }
    .lbl {
      color: var(--secondary-text-color);
      font-size: 14px;
    }
    .more-link {
      grid-column: 1 / -1;
      justify-self: start;
      color: var(--primary-color);
      font-size: 13px;
      padding: 4px 0;
    }
    .help {
      grid-column: 1 / -1;
      color: var(--secondary-text-color);
      font-size: 12px;
      line-height: 1.45;
      margin-top: -2px;
    }
    .lbl {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    /* lange Wörter („Mitteilungszentrale“) trennen, sonst liegt das ? auf dem Schalter */
    .lbl label {
      min-width: 0;
      overflow-wrap: break-word;
      hyphens: auto;
    }
    .info {
      width: 24px;
      height: 24px;
      flex: none;
      border-radius: 50%;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
      background: none;
      color: var(--secondary-text-color);
      font: inherit;
      font-size: 13px;
      line-height: 1;
      padding: 0;
      cursor: pointer;
    }
    .info.on {
      background: var(--primary-color);
      border-color: var(--primary-color);
      color: var(--text-primary-color, #000);
    }
    /* „Nur hier anders“: gemeinsamer Wert gedämpft, eigener Wert mit Knopf zum Zurücksetzen */
    .field.locked .ctl > :not(.scope) {
      opacity: 0.55;
    }
    .ctl:has(> .scope) {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .ctl:has(> .scope) > :not(.scope) {
      flex: 1 1 160px;
      min-width: 0;
    }
    .field.locked .ctl {
      pointer-events: none;
    }
    .scope {
      pointer-events: auto;
      flex: none;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 999px;
      background: none;
      color: var(--secondary-text-color);
      font: inherit;
      font-size: 12px;
      padding: 6px 12px;
      min-height: 32px;
      cursor: pointer;
    }
    .scope.own {
      border-color: var(--primary-color);
      color: color-mix(in srgb, #ee9a1f 70%, var(--primary-text-color));
    }
    /* Ruhiger: „Nur hier anders“ erst beim Überfahren oder Fokus der Zeile; ein eigener Wert trägt einen Punkt in Akzentfarbe */
    .scope:not(.own) {
      opacity: 0;
      transition: opacity 0.15s;
    }
    .field:hover .scope,
    .field:focus-within .scope {
      opacity: 1;
    }
    /* Tastatur: sichtbarer Ring, auch auf hellem Grund */
    :is(input, select, textarea, button):focus-visible,
    .switch input:focus-visible + span {
      outline: 2px solid color-mix(in srgb, #ee9a1f 70%, var(--primary-text-color));
      outline-offset: 2px;
    }
    .field.own > .lbl::after,
    .scope.own::before {
      content: "";
      display: inline-block;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--primary-color);
      vertical-align: middle;
    }
    .field.own > .lbl::after {
      margin-left: 6px;
    }
    .scope.own::before {
      margin-right: 6px;
    }
    /* Touch: kein Überfahren – dezent immer sichtbar */
    @media (hover: none) {
      .scope:not(.own) {
        opacity: 1;
        border-color: transparent;
        font-size: 12px;
        padding: 4px 8px;
        min-height: 28px;
      }
    }
    /* Zwischenüberschrift langer Formulare */
    h4 {
      margin: 24px 0 4px;
      font-size: 14px;
      font-weight: 600;
    }
    /* Schmal (Handy, enge Spalte): Beschriftung über dem Feld */
    :host {
      container-type: inline-size;
    }
    @container (max-width: 430px) {
      .field {
        grid-template-columns: minmax(0, 1fr);
        gap: 6px;
      }
      input,
      select {
        min-height: 42px;
      }
    }
    input,
    select,
    textarea {
      width: 100%;
      box-sizing: border-box;
      font: inherit;
      color: var(--primary-text-color);
      background: var(--af-input, rgba(127, 127, 127, 0.08));
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 8px;
      padding: 8px 8px;
    }
    textarea.code {
      font: 12px/1.45 ui-monospace, Menlo, monospace;
    }
    input[type="color"] {
      width: 44px;
      flex: none;
      padding: 2px;
      height: 34px;
    }
    .with-icon {
      display: flex;
      gap: 8px;
      align-items: center;
    }
    .preview {
      font-size: 22px;
      width: 28px;
      display: grid;
      place-items: center;
    }
    .preview .ic {
      width: 1em;
      height: 1em;
    }
    .hint {
      font-size: 12px;
      color: var(--secondary-text-color);
      margin-top: 4px;
    }
    ha-entity-picker,
    ha-icon-picker {
      display: block;
      width: 100%;
    }
    .switch {
      position: relative;
      display: inline-block;
      width: 44px;
      height: 24px;
    }
    .switch input {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      margin: 0;
      opacity: 0;
      cursor: pointer;
    }
    .switch span {
      position: absolute;
      inset: 0;
      border-radius: 12px;
      background: rgba(127, 127, 127, 0.5);
      transition: background 0.2s;
      pointer-events: none;
    }
    .switch span::before {
      content: "";
      position: absolute;
      width: 18px;
      height: 18px;
      left: 3px;
      top: 3px;
      border-radius: 50%;
      background: #fff;
      transition: transform 0.2s;
    }
    .switch input:checked + span {
      background: var(--primary-color, #03a9f4);
    }
    .switch input:checked + span::before {
      transform: translateX(20px);
    }
    .list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .item {
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
      border-radius: 10px;
      padding: 4px 12px 8px;
    }
    .item-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      color: var(--secondary-text-color);
      padding: 4px 0;
    }
    .item-title {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 8px;
      border: 0;
      background: none;
      padding: 6px 0;
      min-height: 36px;
      font: inherit;
      font-size: 14px;
      color: var(--primary-text-color);
      text-align: left;
      cursor: pointer;
    }
    .item-title span:last-child {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .item-title .chev {
      flex: none;
      width: 14px;
      transition: transform 0.15s;
    }
    .item.open .item-title .chev {
      transform: rotate(90deg);
    }
    .item.off .item-title {
      color: var(--secondary-text-color);
    }
    .item .tools {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      flex: none;
    }
    .switch.small {
      margin-right: 4px;
    }
    .tools button,
    .chip button,
    .add {
      font: inherit;
      font-size: 12px;
      color: var(--primary-text-color);
      background: transparent;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 6px;
      padding: 2px 6px;
      min-width: 28px;
      min-height: 28px;
      cursor: pointer;
      margin-left: 4px;
    }
    .tools .ic,
    .chip .ic,
    .chev .ic {
      width: 14px;
      height: 14px;
      vertical-align: -2px;
    }
    .ic.up {
      transform: rotate(90deg);
    }
    .ic.down {
      transform: rotate(-90deg);
    }
    .tools button:disabled {
      opacity: 0.35;
      cursor: default;
    }
    .add {
      align-self: flex-start;
      padding: 8px 12px;
      border-style: dashed;
      margin-left: 0;
    }
    .nested {
      border-left: 2px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      padding-left: 12px;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 8px;
    }
    .pick {
      font: inherit;
      font-size: 14px;
      color: var(--primary-text-color);
      background: transparent;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 8px;
      padding: 4px 12px;
      cursor: pointer;
    }
    .pick.on {
      background: var(--primary-color, #03a9f4);
      border-color: transparent;
      color: var(--text-primary-color, #fff);
    }
    .chip {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      border-radius: 8px;
      padding: 4px 4px 4px 12px;
      background: rgba(127, 127, 127, 0.12);
    }
  `];
}

define("af-form", AfForm);
