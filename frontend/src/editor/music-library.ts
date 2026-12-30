// Auswahl aus der Mediathek von Music Assistant: Playlists und Radiosender mit Cover und Suche.
// Antippen meldet „pick“ – hinzufügen oder wieder entfernen macht die Liste darüber.
import { LitElement, css, html, nothing } from "lit";
import { iconSvg } from "../icons";
import { t } from "../i18n";
import type { Hass } from "../types";
import { define } from "../widgets/base";
import type { PlaylistItem } from "../widgets/playlists";

const PAGE = 200;
/** So viele Treffer auf einmal – der Rest über die Suche */
const SHOWN = 120;
const TYPES = ["playlist", "radio"] as const;

/** Alles aus der Mediathek, seitenweise; undefined = Music Assistant ist nicht eingerichtet */
export const loadLibrary = async (hass: Hass): Promise<PlaylistItem[] | undefined> => {
  const entries = (await hass.callWS<{ entry_id: string; state: string }[]>({ type: "config_entries/get", domain: "music_assistant" })).filter((e) => e.state === "loaded");
  if (!entries.length) return undefined;
  const all = async (config_entry_id: string, media_type: string): Promise<PlaylistItem[]> => {
    const out: PlaylistItem[] = [];
    for (;;) {
      const res = await hass.callWS<{ response?: { items?: { uri: string; name: string; image?: string | null }[] } }>({
        type: "call_service",
        domain: "music_assistant",
        service: "get_library",
        service_data: { config_entry_id, media_type, limit: PAGE, offset: out.length, order_by: "name" },
        return_response: true,
      });
      const items = res.response?.items ?? [];
      out.push(...items.map((x) => ({ uri: x.uri, media_type, name: x.name, ...(x.image ? { image: x.image } : {}) })));
      if (items.length < PAGE) return out;
    }
  };
  return (await Promise.all(entries.flatMap((e) => TYPES.map((type) => all(e.entry_id, type))))).flat();
};

class AfMusicLibrary extends LitElement {
  static properties = { hass: { attribute: false }, chosen: { attribute: false }, items: { state: true }, status: { state: true }, query: { state: true }, type: { state: true } };

  hass?: Hass;
  /** URIs, die schon in der Liste stehen */
  chosen: string[] = [];
  private items: PlaylistItem[] = [];
  private status: "loading" | "ready" | "none" | "error" = "loading";
  private query = "";
  private type: (typeof TYPES)[number] = "playlist";

  protected firstUpdated(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    this.status = "loading";
    try {
      const items = this.hass && (await loadLibrary(this.hass));
      this.items = items ?? [];
      this.status = items ? "ready" : "none";
    } catch {
      this.status = "error";
    }
  }

  render() {
    if (this.status === "loading") return html`<p>${t("Mediathek wird geladen …")}</p>`;
    if (this.status === "none") return html`<p>${t("Music Assistant ist in Home Assistant nicht eingerichtet oder gerade nicht verbunden.")}</p>`;
    if (this.status === "error") return html`<p>${t("Die Mediathek ließ sich nicht laden.")} <button class="tab" @click=${() => void this.load()}>${t("Noch einmal")}</button></p>`;
    const q = this.query.trim().toLowerCase();
    const hits = this.items.filter((x) => x.media_type === this.type && x.name!.toLowerCase().includes(q));
    return html`<div class="bar">
        ${TYPES.map((type) => html`<button class="tab ${this.type === type ? "on" : ""}" aria-pressed=${this.type === type ? "true" : "false"} @click=${() => (this.type = type)}>${type === "radio" ? t("Radiosender") : t("Playlists")}</button>`)}
        <input type="search" aria-label=${t("Mediathek durchsuchen")} placeholder=${t("Mediathek durchsuchen")} .value=${this.query} @input=${(e: Event) => (this.query = (e.target as HTMLInputElement).value)} />
      </div>
      <div class="hits">
        ${hits.slice(0, SHOWN).map((x) => {
          const on = this.chosen.includes(x.uri);
          return html`<button class="hit ${on ? "on" : ""}" aria-pressed=${on ? "true" : "false"} title=${x.name!} @click=${() => this.dispatchEvent(new CustomEvent("pick", { detail: x }))}>
            <span class="pic">${iconSvg("music")}${x.image ? html`<img src=${x.image} alt="" loading="lazy" referrerpolicy="no-referrer" @load=${(e: Event) => ((e.target as HTMLElement).hidden = false)} @error=${(e: Event) => ((e.target as HTMLElement).hidden = true)} />` : nothing}${on ? html`<i>${iconSvg("check")}</i>` : nothing}</span>
            <span class="name">${x.name}</span>
          </button>`;
        })}
      </div>
      ${hits.length ? nothing : html`<p>${t("Nichts gefunden")}</p>`}
      ${hits.length > SHOWN ? html`<p>${t("{n} weitere – über die Suche eingrenzen.", { n: hits.length - SHOWN })}</p>` : nothing}`;
  }

  static styles = css`
    :host {
      display: block;
      margin-top: 8px;
    }
    p {
      margin: 8px 0;
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    button,
    input {
      font: inherit;
      color: inherit;
    }
    button {
      cursor: pointer;
    }
    :is(button, input):focus-visible {
      outline: 2px solid color-mix(in srgb, #ee9a1f 70%, var(--primary-text-color));
      outline-offset: 2px;
    }
    .bar {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .tab,
    input {
      min-height: 36px;
      box-sizing: border-box;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 8px;
      background: none;
      padding: 4px 12px;
    }
    .tab.on {
      background: var(--primary-color);
      border-color: var(--primary-color);
      color: var(--text-primary-color, #000);
    }
    input {
      flex: 1 1 140px;
      min-width: 0;
    }
    .hits {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(88px, 1fr));
      gap: 12px 8px;
      max-height: 340px;
      overflow-y: auto;
      margin-top: 8px;
      padding: 4px;
    }
    .hit {
      min-width: 0;
      border: 0;
      background: none;
      padding: 0;
      text-align: left;
    }
    .pic {
      position: relative;
      display: grid;
      place-items: center;
      aspect-ratio: 1;
      border-radius: 8px;
      overflow: hidden;
      background: rgba(127, 127, 127, 0.18);
    }
    .pic .ic {
      width: 28px;
      height: 28px;
    }
    img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    i {
      position: absolute;
      right: 4px;
      bottom: 4px;
      display: grid;
      place-items: center;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: var(--primary-color);
      color: var(--text-primary-color, #000);
    }
    i .ic {
      width: 16px;
      height: 16px;
    }
    .hit.on .pic {
      box-shadow: 0 0 0 3px var(--primary-color);
    }
    .name {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      margin-top: 4px;
      font-size: 12px;
      line-height: 1.3;
      overflow-wrap: anywhere;
    }
  `;
}

define("af-music-library", AfMusicLibrary);
