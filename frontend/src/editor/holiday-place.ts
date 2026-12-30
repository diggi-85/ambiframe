// Land und Region für Feiertage: in der Kachel „Feiertage“ und als Rückfrage beim Anlegen der Seite
import { LitElement, css, html, nothing } from "lit";
import { iconSvg } from "../icons";
import { t } from "../i18n";
import type { Hass, HolidayPlace } from "../types";
import { define } from "../widgets/base";

interface Regions {
  /** Land aus Home Assistant, falls unterstützt */
  home: string | null;
  school: string[];
  countries: Record<string, [string, string][]>;
}
const NAMES: Record<string, string> = {
  DE: "Deutschland", AT: "Österreich", CH: "Schweiz", LI: "Liechtenstein", LU: "Luxemburg", BE: "Belgien", NL: "Niederlande",
  FR: "Frankreich", GB: "Vereinigtes Königreich", IE: "Irland", US: "USA", CA: "Kanada", AU: "Australien", NZ: "Neuseeland",
};

let known: Promise<Regions> | undefined;

/** Meldet jede Änderung als „holiday-place“ (HolidayPlace) nach oben – das Studio trägt sie in den Entwurf ein. */
export class AfHolidayPlace extends LitElement {
  static properties = { hass: { attribute: false }, value: { attribute: false }, regions: { state: true }, found: { state: true } };
  hass?: Hass;
  value?: HolidayPlace;
  regions?: Regions;
  found?: "busy" | "ok" | "none";

  protected updated(): void {
    if (this.regions || !this.hass) return;
    known ??= this.hass.callWS<Regions>({ type: "ambiframe/holiday_regions" });
    known.then((r) => (this.regions = r)).catch(() => (known = undefined));
  }

  /** Was gerade gilt: gewählt, sonst das Land aus Home Assistant */
  get place(): HolidayPlace | undefined {
    return this.value ?? (this.regions?.home ? { country: this.regions.home } : undefined);
  }

  private pick(place: HolidayPlace): void {
    this.value = place;
    this.dispatchEvent(new CustomEvent("holiday-place", { detail: place, bubbles: true, composed: true }));
  }

  private async locate(): Promise<void> {
    this.found = "busy";
    const hit = await this.hass!.callWS<{ country: string; region: string | null } | null>({ type: "ambiframe/holiday_regions", locate: true }).catch(() => null);
    this.found = hit ? "ok" : "none";
    if (hit) this.pick({ country: hit.country, ...(hit.region && { region: hit.region }) });
  }

  render() {
    const r = this.regions;
    if (!r) return html`<p class="hint">${t("Wird geladen …")}</p>`;
    const p = this.place;
    const list = p ? (r.countries[p.country] ?? []) : [];
    const regionLabel = p?.country === "DE" || p?.country === "AT" ? t("Bundesland") : p?.country === "CH" ? t("Kanton") : t("Region");
    return html`
      <label><span>${t("Land")}</span>
        <select @change=${(e: Event) => (e.target as HTMLSelectElement).value && ((this.found = undefined), this.pick({ country: (e.target as HTMLSelectElement).value }))}>
          ${p ? nothing : html`<option value="" selected>${t("bitte wählen")}</option>`}
          ${Object.keys(NAMES).map((c) => html`<option value=${c} ?selected=${c === p?.country}>${t(NAMES[c])}</option>`)}
        </select>
      </label>
      ${list.length
        ? html`<label><span>${regionLabel}</span>
            <select @change=${(e: Event) => ((this.found = undefined), this.pick({ country: p!.country, ...((e.target as HTMLSelectElement).value && { region: (e.target as HTMLSelectElement).value }) }))}>
              <option value="" ?selected=${!p?.region}>${t("keine – nur landesweite Feiertage")}</option>
              ${list.map(([id, name]) => html`<option value=${id} ?selected=${id === p?.region}>${name}</option>`)}
            </select>
          </label>`
        : nothing}
      <button type="button" ?disabled=${this.found === "busy"} @click=${() => this.locate()}>${iconSvg("pin")}<span>${this.found === "busy" ? t("Suche …") : t("Region aus meinem Standort")}</span></button>
      <p class="hint" aria-live="polite">${this.found === "ok"
        ? t("Gefunden – bitte kurz prüfen, ob es stimmt.")
        : this.found === "none"
          ? t("Der Standort ließ sich nicht zuordnen. Bitte von Hand wählen.")
          : t("Der Knopf fragt einmal OpenStreetMap, mit auf rund 10 km gerundeten Koordinaten. Ohne Klick geht nichts hinaus.")}</p>
      ${p && !r.school.includes(p.country) ? html`<p class="hint">${t("Schulferien gibt es für dieses Land leider nicht.")}</p>` : nothing}
    `;
  }

  static styles = css`
    :host { display: grid; gap: 12px; font-size: 14px; }
    label { display: grid; grid-template-columns: minmax(90px, 0.6fr) 1fr; gap: 12px; align-items: center; }
    select, button { font: inherit; color: var(--primary-text-color); background: var(--secondary-background-color, color-mix(in srgb, currentColor 5%, transparent)); border: 1px solid var(--divider-color, color-mix(in srgb, currentColor 16%, transparent)); border-radius: 10px; padding: 9px 11px; min-height: 40px; min-width: 0; width: 100%; box-sizing: border-box; }
    button { display: flex; gap: 8px; align-items: center; justify-content: center; cursor: pointer; }
    button:disabled { opacity: 0.6; }
    select:focus-visible, button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    .ic { width: 18px; height: 18px; }
    .hint { margin: 0; font-size: 12.5px; line-height: 1.45; color: var(--secondary-text-color); }
  `;
}
define("af-holiday-place", AfHolidayPlace);
