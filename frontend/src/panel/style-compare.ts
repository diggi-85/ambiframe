/** Dialog „Zwei Stile vergleichen“: dieselbe Seite mit den eigenen Inhalten in zwei Stilen nebeneinander */
import { LitElement, css, html, nothing } from "lit";
import "../display/display";
import { RECOMMENDED, themeGroups } from "../editor/style-thumb";
import { t } from "../i18n";
import { iconSvg } from "../icons";
import { THEME_DEFS } from "../styles";
import type { AmbiframeConfig, Hass } from "../types";
import { define } from "../widgets/base";
import { dialogCss, openModal } from "./dialog-css";

const nameOf = (id: string) => t(THEME_DEFS.find((x) => x.id === id)?.name ?? id);

export class AfStyleCompare extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    display: {},
    portrait: { type: Boolean },
    theme: {},
    page: {},
    mode: {},
    withTheme: { attribute: false },
    pair: { state: true },
  };
  hass?: Hass;
  /** Entwurf – nur, um zu merken, dass sich etwas geändert hat */
  config?: AmbiframeConfig;
  display = "";
  portrait = false;
  /** Stil, der gerade gilt */
  theme = "";
  page = "";
  mode: "light" | "dark" | undefined;
  /** Entwurf so, wie ihn die Vorschau mit diesem Stil zeigt */
  withTheme!: (theme: string) => AmbiframeConfig | undefined;
  private pair: string[] = [];
  /** af-display baut bei jeder neuen Konfiguration neu auf – gleiche Eingabe, gleiches Objekt */
  private built = new Map<string, AmbiframeConfig | undefined>();

  static styles = [dialogCss, css`
    dialog {
      width: min(1320px, calc(100vw - 24px));
      max-height: calc(100vh - 24px);
    }
    .bar {
      display: flex;
      flex-wrap: wrap;
      gap: 10px 16px;
      align-items: center;
      margin-bottom: 16px;
    }
    .bar label {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
      color: var(--s-mute);
    }
    .seg {
      display: flex;
      border: 1px solid var(--s-line);
      border-radius: 10px;
      overflow: hidden;
    }
    .seg button {
      border: 0;
      border-radius: 0;
    }
    .seg button[aria-pressed="true"] {
      background: var(--s-acc);
      color: var(--s-on-acc);
    }
    select {
      min-width: 0;
      max-width: 100%;
      min-height: 40px;
      padding: 0 10px;
      border: 1px solid var(--s-line);
      border-radius: 10px;
      background: var(--s-bg);
      color: var(--s-ink);
      font: inherit;
    }
    .two {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 20px;
    }
    .side {
      display: grid;
      gap: 12px;
      align-content: start;
      margin: 0;
    }
    .pick {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      gap: 6px;
    }
    .pick button {
      display: grid;
      place-items: center;
      width: 40px;
      padding: 0;
    }
    .pick .ic {
      width: 18px;
      height: 18px;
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
      max-height: 56vh;
      justify-self: center;
    }
    .screen af-display {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .take:disabled {
      opacity: 1;
      color: var(--s-mute);
    }
    /* Handy: untereinander, jeder so breit wie der Schirm */
    @media (max-width: 760px) {
      .two {
        grid-template-columns: minmax(0, 1fr);
      }
      .dbody {
        padding: 0 16px 16px;
      }
    }
  `];

  private get ids(): string[] {
    return themeGroups().flatMap(([, ids]) => ids);
  }

  protected willUpdate(p: Map<string, unknown>): void {
    if (p.has("config") || p.has("display")) this.built.clear();
    if (this.pair.length) return;
    const other = (themeGroups().find(([g]) => g === RECOMMENDED)?.[1] ?? this.ids).find((id) => id !== this.theme);
    this.pair = [this.theme, other ?? this.theme];
  }

  private choose(side: number, id: string): void {
    this.pair = this.pair.map((x, i) => (i === side ? id : x));
  }

  private step(side: number, by: number): void {
    const ids = this.ids;
    this.choose(side, ids[(ids.indexOf(this.pair[side]) + by + ids.length) % ids.length]);
  }

  /** Seiten, auf denen sich Stile unterscheiden: kein Foto dahinter, kein eigener Stil */
  private get pages() {
    return (this.config?.pages ?? []).filter((p) => p.background?.type !== "photo" && !p.theme && p.widgets.length);
  }

  private configFor(theme: string): AmbiframeConfig | undefined {
    if (!this.built.has(theme)) this.built.set(theme, this.withTheme(theme));
    return this.built.get(theme);
  }

  private renderSide(side: number) {
    const id = this.pair[side];
    const label = side ? t("Rechter Stil") : t("Linker Stil");
    return html`<section class="side" aria-label=${label}>
      <div class="pick">
        <button title=${t("Vorheriger Stil")} aria-label=${`${label}: ${t("Vorheriger Stil")}`} @click=${() => this.step(side, -1)}>${iconSvg("back")}</button>
        <select aria-label=${label} .value=${id} @change=${(e: Event) => this.choose(side, (e.target as HTMLSelectElement).value)}>
          ${themeGroups().map(([g, ids]) => html`<optgroup label=${t(g)}>${ids.map((x) => html`<option value=${x} ?selected=${x === id}>${nameOf(x)}</option>`)}</optgroup>`)}
        </select>
        <button title=${t("Nächster Stil")} aria-label=${`${label}: ${t("Nächster Stil")}`} @click=${() => this.step(side, 1)}>${iconSvg("forward")}</button>
      </div>
      <div class="screen ${this.portrait ? "portrait" : ""}">
        <af-display preview .hass=${this.hass} .config=${this.configFor(id)} display-id=${this.display} .fixedPage=${this.shownPage ?? null} .modeOverride=${this.mode}></af-display>
      </div>
      <button class="take ${id === this.theme ? "" : "primary"}" ?disabled=${id === this.theme} @click=${() => this.dispatchEvent(new CustomEvent("pick", { detail: id }))}>
        ${id === this.theme ? t("Dein jetziger Stil") : t("„{name}“ übernehmen", { name: nameOf(id) })}
      </button>
    </section>`;
  }

  private get shownPage(): string | undefined {
    const pages = this.pages;
    return (pages.find((p) => p.id === this.page) ?? pages[0])?.id;
  }

  render() {
    const pages = this.pages;
    return html`<dialog aria-labelledby="ct" ${openModal()} @close=${() => this.dispatchEvent(new CustomEvent("close"))}>
      <div class="dhead">
        <h2 id="ct">${t("Zwei Stile vergleichen")}</h2>
        <button class="x" aria-label=${t("Schließen")} @click=${() => this.renderRoot.querySelector("dialog")?.close()}>${iconSvg("close")}</button>
      </div>
      <div class="dbody">
        <div class="bar">
          ${pages.length > 1
            ? html`<label>${t("Seite")}
                <select @change=${(e: Event) => (this.page = (e.target as HTMLSelectElement).value)}>
                  ${pages.map((p) => html`<option value=${p.id} ?selected=${p.id === this.shownPage}>${p.name}</option>`)}
                </select></label>`
            : nothing}
          <div class="seg">
            ${([[undefined, "Automatisch"], ["light", "Hell"], ["dark", "Dunkel"]] as const).map(
              ([m, name]) => html`<button aria-pressed=${this.mode === m ? "true" : "false"} @click=${() => (this.mode = m)}>${t(name)}</button>`,
            )}
          </div>
        </div>
        <div class="two">${this.renderSide(0)} ${this.renderSide(1)}</div>
      </div>
    </dialog>`;
  }
}

define("af-style-compare", AfStyleCompare);
