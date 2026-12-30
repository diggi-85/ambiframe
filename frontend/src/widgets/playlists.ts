// Playlists und Radiosender aus Music Assistant: Cover antippen startet sie auf dem festgelegten Player.
import { css, html, nothing } from "lit";
import { t } from "../i18n";
import { iconSvg } from "../icons";
import { widgetStyles } from "../styles";
import type { TapAction } from "../types";
import { isAvailable, nameOf, stateOf } from "../util";
import { AfWidget, define } from "./base";

/** Ein Eintrag – Name und Cover stehen in der Konfiguration, das Display muss die Mediathek nicht laden */
export interface PlaylistItem {
  uri: string;
  media_type?: string;
  name?: string;
  image?: string;
  /** eigener Player, sonst der der Kachel */
  entity?: string;
}

/** Der Befehl zum Starten; undefined = kein Player festgelegt */
export const playAction = (o: Record<string, any>, it: PlaylistItem): (TapAction & { entity: string }) | undefined => {
  const entity = it.entity || (o.entity as string | undefined);
  if (!entity || !it.uri) return undefined;
  const type = it.media_type ?? "playlist";
  return {
    action: "perform",
    perform: "music_assistant.play_media",
    entity,
    // ausdrücklich auch false: Music Assistant merkt sich die zufällige Reihenfolge je Player
    data: { media_id: it.uri, media_type: type, enqueue: "replace", ...(type === "radio" ? {} : { shuffle: o.shuffle !== false }) },
  };
};

const GAP = 18;
const MIN = 64;
const MAX = 320;
/**
 * Spaltenzahl und Kantenlänge, mit der n Cover (darunter `text` px Beschriftung) am größten in die Fläche passen –
 * hochkant gewinnt unter fast gleich großen das breitere Raster, sonst bliebe rechts ein Drittel leer
 */
export const coverGrid = (n: number, w: number, h: number, text: number): { cols: number; size: number } => {
  let best = { cols: 1, size: 0 };
  let top = 0;
  for (let cols = 1; cols <= n; cols++) {
    const rows = Math.ceil(n / cols);
    const size = Math.min((w - GAP * (cols - 1)) / cols, (h - GAP * (rows - 1)) / rows - text);
    if (size > best.size || (h > w && size >= MIN && size > top * 0.85)) best = { cols, size };
    top = Math.max(top, size);
  }
  if (best.size >= MIN) return { cols: best.cols, size: Math.floor(Math.min(MAX, best.size)) };
  return { cols: Math.max(1, Math.floor((w + GAP) / (MIN + GAP))), size: MIN };
};

class AfPlaylists extends AfWidget {
  static properties = { ...AfWidget.properties, starting: { state: true } };

  static styles = [
    widgetStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
      }
      .label {
        margin-bottom: 14px;
      }
      .label span {
        opacity: 0.75;
      }
      .grid {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: repeat(var(--cols, 4), var(--size, 140px));
        gap: ${GAP}px;
        align-content: start;
        align-content: safe center;
        overflow: hidden auto;
        scrollbar-width: none;
      }
      button {
        all: unset;
        cursor: pointer;
        min-width: 0;
        -webkit-tap-highlight-color: transparent;
      }
      button:disabled {
        cursor: default;
        opacity: 0.45;
      }
      .cover {
        position: relative;
        display: grid;
        place-items: center;
        width: var(--size, 140px);
        height: var(--size, 140px);
        border-radius: min(18px, var(--af-radius, 18px));
        overflow: hidden;
        background: color-mix(in srgb, var(--af-ink) 10%, transparent);
        color: var(--af-ink-2);
        font-size: calc(var(--size, 140px) * 0.4);
        transition: transform 0.15s ease;
      }
      button:active .cover {
        transform: scale(0.96);
      }
      button:focus-visible .cover {
        outline: 3px solid var(--af-accent);
        outline-offset: -3px;
      }
      img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .go {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        background: rgba(0, 0, 0, 0.5);
        color: #fff;
      }
      :host([lively]) .go .ic {
        animation: beat 1s ease-in-out infinite alternate;
      }
      @keyframes beat {
        to {
          transform: scale(1.18);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        :host([lively]) .go .ic {
          animation: none;
        }
      }
      .n,
      .s {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .n {
        margin-top: 8px;
        height: 24px;
        font-size: calc(18px * var(--af-fs, 1));
        line-height: 24px;
        font-weight: 600;
      }
      .s {
        height: 21px;
        font-size: calc(16px * var(--af-fs, 1));
        line-height: 21px;
        color: var(--af-ink-2);
      }
    `,
  ];

  /** Gerade angetippt: bis der Player etwas Neues spielt, höchstens 10 s */
  private starting?: { uri: string; entity: string; before: unknown };
  private timer?: number;

  private get items(): PlaylistItem[] {
    return ((this.options.items ?? []) as PlaylistItem[]).filter((it) => it?.uri);
  }

  protected watched() {
    return [this.options.entity, ...this.items.map((it) => it.entity)];
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.settle();
  }

  private settle(): void {
    clearTimeout(this.timer);
    this.starting = undefined;
  }

  protected willUpdate(): void {
    const s = this.starting && stateOf(this.hass, this.starting.entity);
    if (s?.state === "playing" && s.attributes.media_content_id !== this.starting!.before) this.settle();
  }

  pickItem(path: EventTarget[]): boolean {
    const i = path.map((el) => (el as HTMLElement).dataset?.item).find((x) => x !== undefined);
    const it = i === undefined ? undefined : this.items[Number(i)];
    if (!it) return false;
    const action = playAction(this.options, it);
    if (!action || this.starting?.uri === it.uri || !isAvailable(stateOf(this.hass, action.entity))) return true;
    action.title = `${it.name ?? t("Playlist")} → ${nameOf(this.hass, action.entity)}`;
    // Das Display lehnt ab (Kinder- oder Gäste-Modus, nur ansehen), indem es das Ereignis abbricht
    const ok = this.dispatchEvent(new CustomEvent("af-action", { detail: { action, guard: { guests: !!this.options.guests } }, bubbles: true, composed: true, cancelable: true }));
    if (ok) {
      clearTimeout(this.timer);
      this.starting = { uri: it.uri, entity: action.entity, before: stateOf(this.hass, action.entity)?.attributes.media_content_id };
      this.timer = window.setTimeout(() => this.settle(), 10e3);
    }
    return true;
  }

  protected fitToBox(): void {
    const grid = this.renderRoot.querySelector<HTMLElement>(".grid");
    if (grid?.clientWidth && grid.clientHeight) {
      const { cols, size } = coverGrid(this.items.length, grid.clientWidth, grid.clientHeight, grid.querySelector(".s") ? 53 : 32);
      grid.style.setProperty("--cols", String(cols));
      grid.style.setProperty("--size", `${size}px`);
    }
    super.fitToBox();
  }

  render() {
    const o = this.options;
    const items = this.items;
    const own = items.some((it) => it.entity && it.entity !== o.entity);
    const where = !own && o.entity ? nameOf(this.hass, o.entity) : "";
    const label = o.label || where ? html`<div class="label">${o.label}${o.label && where ? " · " : ""}${where ? html`<span>${where}</span>` : nothing}</div>` : nothing;
    if (!items.length) return html`${label}<div class="calm">${t("Playlists wählen")}</div>`;
    return html`${label}
      <div class="grid">
        ${items.map((it, i) => {
          const entity = it.entity || o.entity;
          const ready = !!entity && isAvailable(stateOf(this.hass, entity));
          const name = it.name ?? it.uri;
          const sub = !entity ? t("Player fehlt") : !ready ? t("nicht erreichbar") : own ? nameOf(this.hass, entity) : "";
          return html`<button data-item=${i} ?disabled=${!ready} aria-label=${t("{name} abspielen", { name })}>
            <div class="cover">
              ${iconSvg("music")}
              ${it.image ? html`<img src=${it.image} alt="" referrerpolicy="no-referrer" @load=${(e: Event) => ((e.target as HTMLElement).hidden = false)} @error=${(e: Event) => ((e.target as HTMLElement).hidden = true)} />` : nothing}
              ${this.starting?.uri === it.uri ? html`<span class="go">${iconSvg("play")}</span>` : nothing}
            </div>
            <div class="n">${name}</div>
            ${sub ? html`<div class="s">${sub}</div>` : nothing}
          </button>`;
        })}
      </div>`;
  }
}

define("af-playlists", AfPlaylists);
