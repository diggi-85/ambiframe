/** Mehrere Seiten (oder Displays) auf einmal ändern: ein Formular für alle, geschrieben wird nur, was man anfasst. */
import { css, html, LitElement, nothing } from "lit";
import { type Field, getPath, setPath } from "../editor/form";
import { PAGE_FIELDS, PAGE_MOTION_FIELDS } from "../editor/schemas";
import { t } from "../i18n";
import type { AmbiframeConfig, Hass } from "../types";

/** Steht im Formular, wo die Seiten sich unterscheiden – landet nie in der Konfiguration */
export const MIXED = "__verschieden";

/** Gehört zu genau einer Seite: Name, eigene Bedingungen, ihre Kamera … */
const SINGLE = new Set(["name", "css", "icon", "show_if", "boost_if", "background.entity", "background.url", "background.refresh", "background.name", "background.sources"]);
const FIELDS: Field[] = [...PAGE_FIELDS.filter((f) => !SINGLE.has(f.key)), ...PAGE_MOTION_FIELDS];
const inGroup = (id: string) => (f: Field) => {
  const g = PAGE_MOTION_FIELDS.includes(f) ? "motion" : f.key.startsWith("background.") ? "back" : ["duration", "tickers", "no_fixed", "kids", "private"].includes(f.key) ? "run" : "look";
  return g === id;
};
const GROUPS: [string, () => string][] = [
  ["run", () => t("Ablauf")],
  ["back", () => t("Hintergrund und Fotos")],
  ["motion", () => t("Bewegung")],
  ["look", () => t("Aussehen")],
];

const fits = (f: Field, p: object): boolean => !f.when || !!f.when(p as unknown as Record<string, any>);
type Option = [string | number | boolean | undefined, string];
const optionsOf = (f: Field, p: object): Option[] => (f.type !== "select" ? [] : typeof f.options === "function" ? f.options(p as unknown as Record<string, any>) : f.options);

/** Was die Seite (das Display) für diese Einstellung zeigt – ohne eigenen Wert die Vorgabe des Feldes */
const shown = (f: Field, p: object): unknown => {
  const v = getPath(p, f.key);
  if (v !== undefined) return v;
  if (f.type === "boolean") return f.default ?? false;
  const o = optionsOf(f, p);
  return o.some(([x]) => x === undefined) ? undefined : o[0]?.[0];
};

/** Formular über mehrere Seiten oder Displays: gleiche Werte stehen da, ungleiche als „verschieden“; was auf keine passt, fehlt */
export const bulkForm = (pages: object[], fields: Field[], some = "Gilt für {n} der {of} Seiten."): { fields: Field[]; value: Record<string, any> } => {
  let value: Record<string, any> = {};
  const out: Field[] = [];
  for (const f of fields) {
    const on = pages.filter((p) => fits(f, p));
    if (!on.length) continue;
    const mixed = new Set(on.map((p) => JSON.stringify(shown(f, p)) ?? "")).size > 1;
    let g: Field = { ...f, when: undefined };
    if (on.length < pages.length) {
      g.label = `${t(f.label)} · ${on.length}/${pages.length}`;
      g.help = [f.help && t(f.help), t(some, { n: on.length, of: pages.length })].filter(Boolean).join(" ");
    }
    if (f.type === "select" || (f.type === "boolean" && mixed)) {
      // Kamera braucht je Seite ihre eigene – die gibt es nur zur Wahl, wo alle schon eine haben
      const camera = !mixed && shown(f, on[0]) === "camera";
      const all: Option[] = f.type === "boolean" ? [[true, "an"], [false, "aus"]] : optionsOf(f, on[0]).filter(([id]) => f.key !== "background.type" || id !== "camera" || camera);
      const pictures = f.type === "select" ? f.pictures : undefined;
      g = { key: g.key, label: g.label, help: g.help, group: g.group, type: "select", pictures, options: mixed && !pictures ? [[MIXED, "verschieden"], ...all] : all };
    } else if (mixed) {
      if (g.type === "number") g.placeholder = "verschieden";
      else g.label = `${t(g.label)} (${t("verschieden")})`;
    }
    out.push(g);
    const v = mixed ? (g.type === "select" ? MIXED : undefined) : shown(f, on[0]);
    if (v !== undefined) value = setPath(value, f.key, v);
  }
  return { fields: out, value };
};

/** Was sich im Formular geändert hat, Einstellung für Einstellung */
export const changedValues = (fields: Field[], before: Record<string, any>, after: Record<string, any>): [string, unknown][] =>
  fields.map((f): [string, unknown] => [f.key, getPath(after, f.key)]).filter(([key, v]) => JSON.stringify(v) !== JSON.stringify(getPath(before, key)));

/** Ein Wert für alle, zu denen die Einstellung passt; „aus“ ohne eigene Vorgabe heißt kein Eintrag */
export const setEach = <T extends object>(items: T[], f: Field, v: unknown): T[] => {
  const next = v === false && f.type === "boolean" && !f.default ? undefined : v;
  return items.map((x) => (fits(f, x) ? (setPath(x, f.key, next) as T) : x));
};

/** Eine Einstellung auf alle gewählten Seiten schreiben, zu denen sie passt */
export const applyBulk = (d: AmbiframeConfig, ids: string[], key: string, v: unknown): void => {
  const f = FIELDS.find((x) => x.key === key);
  // Ohne Dauer ist eine Seite ungültig: das leere Feld beim Tippen lässt sie stehen
  if (!f || v === MIXED || (key === "duration" && !v)) return;
  d.pages = d.pages.map((p) => (ids.includes(p.id) ? setEach([p], f, v)[0] : p));
};

/** Seiten auf einem Display zeigen (hinten anstellen) oder dort weglassen; false = es bliebe keine übrig */
export const showOn = (d: AmbiframeConfig, display: string, ids: string[], on: boolean): boolean => {
  const x = d.displays.find((y) => y.id === display);
  if (!x) return false;
  if (on) {
    x.playlist.push(...ids.filter((id) => !x.playlist.some((e) => e.page === id)).map((page) => ({ page })));
    return true;
  }
  const rest = x.playlist.filter((e) => !ids.includes(e.page));
  if (!rest.length) return false;
  for (const e of rest) if (e.follows && ids.includes(e.follows)) delete e.follows;
  x.playlist = rest;
  return true;
};

export class AfBulkPages extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    ids: { attribute: false },
    mutate: { attribute: false },
    note: { state: true },
  };

  hass?: Hass;
  config!: AmbiframeConfig;
  ids: string[] = [];
  mutate!: (fn: (c: AmbiframeConfig) => void, key?: string) => void;
  private note = "";

  private change(fields: Field[], before: Record<string, any>, after: Record<string, any>): void {
    // je Einstellung ein Schritt für ↶, auch wenn man eine Zahl Ziffer für Ziffer tippt
    for (const [key, v] of changedValues(fields, before, after)) this.mutate((d) => applyBulk(d, this.ids, key, v), `bulk:${key}:${this.ids.join()}`);
  }

  private toggle(display: string, name: string, on: boolean): void {
    let ok = true;
    this.mutate((d) => void (ok = showOn(d, display, this.ids, on)), `bulk-on:${display}:${on}`);
    this.note = ok ? "" : t("„{name}“ braucht mindestens eine Seite.", { name });
  }

  render() {
    const c = this.config;
    const pages = c.pages.filter((p) => this.ids.includes(p.id));
    if (!pages.length) return nothing;
    const own = c.displays.flatMap((d) => d.playlist).filter((e) => e.duration && this.ids.includes(e.page)).length;
    return html`
      <section>
        <h3>${t("Zu sehen auf")}</h3>
        <div class="chips">
          ${c.displays.map((d) => {
            const n = pages.filter((p) => d.playlist.some((e) => e.page === p.id)).length;
            const state = n === pages.length ? "true" : n ? "mixed" : "false";
            return html`<button role="checkbox" aria-checked=${state} class=${state} @click=${() => this.toggle(d.id, d.name, n < pages.length)}>
              <i aria-hidden="true"></i>${d.name}<small>${n} / ${pages.length}</small>
            </button>`;
          })}
        </div>
        ${this.note ? html`<p class="hint" role="alert">${this.note}</p>` : nothing}
      </section>
      ${GROUPS.map(([id, title]) => {
        const { fields, value } = bulkForm(pages, FIELDS.filter((f) => inGroup(id)(f) && (f.key !== "no_fixed" || !!c.fixed?.length)));
        return fields.length
          ? html`<section>
              <h3>${title()}</h3>
              <af-form
                .hass=${this.hass}
                .fields=${fields}
                .value=${value}
                @value-changed=${(e: CustomEvent) => {
                  e.stopPropagation();
                  if (e.target === e.currentTarget && e.detail?.value) this.change(fields, value, e.detail.value);
                }}
              ></af-form>
              ${id === "run" && own
                ? html`<p class="hint">
                    ${t("Eigene Dauer auf einem Display: {n}× – sie gilt dort weiter.", { n: own })}
                    <button class="small" @click=${() => this.mutate((d) => d.displays.forEach((x) => x.playlist.forEach((e) => this.ids.includes(e.page) && delete e.duration)))}>${t("Eigene Dauer entfernen")}</button>
                  </p>`
                : nothing}
            </section>`
          : nothing;
      })}`;
  }

  static styles = css`
    :host {
      display: grid;
      gap: 28px;
    }
    section {
      display: grid;
      gap: 12px;
    }
    h3 {
      margin: 0;
      font-size: 15px;
      font-weight: 600;
    }
    .hint {
      margin: 0;
      font-size: 13px;
      line-height: 1.45;
      color: var(--s-mute);
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-height: 44px;
      padding: 0 14px;
      border: 1px solid var(--s-line);
      border-radius: 12px;
      font: inherit;
      color: inherit;
      background: var(--s-card);
      cursor: pointer;
    }
    button.small {
      min-height: 32px;
      margin-left: 6px;
      padding: 0 10px;
      border-radius: 9px;
    }
    button small {
      color: var(--s-mute);
      font-variant-numeric: tabular-nums;
    }
    i {
      width: 16px;
      height: 16px;
      box-sizing: border-box;
      border: 1.5px solid var(--s-mute);
      border-radius: 5px;
    }
    .true i {
      border-color: var(--s-acc);
      background: var(--s-acc);
    }
    .mixed i {
      border-color: var(--s-acc);
      background: linear-gradient(var(--s-acc), var(--s-acc)) center / 8px 2px no-repeat;
    }
    button:focus-visible {
      outline: 2px solid var(--s-acc);
      outline-offset: 2px;
    }
  `;
}

if (!customElements.get("af-bulk-pages")) customElements.define("af-bulk-pages", AfBulkPages);
