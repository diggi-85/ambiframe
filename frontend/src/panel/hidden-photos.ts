/** Ausgeblendete Fotos im Studio: am Display weggetippt, hier wieder zu holen (gilt sofort, gehört nicht zum Entwurf). */
import { css, html, LitElement, nothing } from "lit";
import { photoKey } from "../data";
import { errText, t } from "../i18n";
import { iconSvg } from "../icons";
import type { AmbiframeConfig, Hass, Photo } from "../types";

export class AfHiddenPhotos extends LitElement {
  static properties = { hass: { attribute: false }, config: { attribute: false }, ids: { state: true }, pics: { state: true }, note: { state: true } };

  hass?: Hass;
  config!: AmbiframeConfig;
  private ids: string[] = [];
  /** Bild je Kennung; null = gerade nicht zu finden (Foto gelöscht oder anderes Album) */
  private pics = new Map<string, string | null>();
  private note = "";

  protected firstUpdated(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    const hass = this.hass;
    const ids = await hass?.callWS<string[]>({ type: "ambiframe/photos/hidden" }).catch(() => []);
    if (!hass || !ids?.length) return;
    this.ids = [...ids].reverse();
    // Gemerkt sind nur Kennungen – das Bild dazu steht im Album
    const used = [this.config.photos, ...this.config.displays.map((d) => d.photos)];
    const albums = (["icloud", "google"] as const).flatMap((kind) => [...new Set(used.map((p) => p?.[kind]))].filter(Boolean).map((url) => ({ type: `ambiframe/photos/${kind}`, url })));
    const found = (await Promise.all(albums.map((msg) => hass.callWS<Photo[]>(msg).catch(() => [])))).flat();
    const url = new Map(found.map((p) => [photoKey(p), p.url.replace(/=w\d+-h\d+$/, "=w400-h400")]));
    const pics = await Promise.all(
      this.ids.map(async (id): Promise<[string, string | null]> => {
        if (!id.startsWith("media-source://")) return [id, url.get(id) ?? (/^(https?:\/)?\//.test(id) ? id : null)];
        return [id, await hass.callWS<{ url: string }>({ type: "media_source/resolve_media", media_content_id: id }).then((r) => r.url, () => null)];
      }),
    );
    this.pics = new Map(pics);
  }

  private async back(id: string): Promise<void> {
    try {
      await this.hass!.callWS({ type: "ambiframe/photos/hide", photo: id, on: false });
      this.ids = this.ids.filter((x) => x !== id);
      this.note = t("Das Foto kommt wieder");
    } catch (err) {
      this.note = t("Fehlgeschlagen: {error}", { error: errText(err) });
    }
  }

  render() {
    if (!this.ids.length && !this.note) return nothing;
    return html`${this.ids.length ? html`<h3>${t("Ausgeblendete Fotos ({n})", { n: this.ids.length })}</h3>` : nothing}
      <div class="grid">
        ${this.ids.map((id) => {
          const url = this.pics.get(id);
          return html`<figure>
            ${url ? html`<img src=${url} alt="" loading="lazy" />` : html`<span class="none">${url === null ? t("nicht mehr im Album") : nothing}</span>`}
            <button @click=${() => void this.back(id)}>${iconSvg("eye")}${t("Wieder zeigen")}</button>
          </figure>`;
        })}
      </div>
      ${this.note ? html`<p role="status">${this.note}</p>` : nothing}`;
  }

  static styles = css`
    h3 {
      margin: 18px 0 10px;
      font-size: 15px;
      font-weight: 600;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 12px;
      max-height: 420px;
      overflow-y: auto;
    }
    figure {
      margin: 0;
      border: 1px solid var(--s-line);
      border-radius: 12px;
      overflow: hidden;
      background: var(--s-card);
    }
    img,
    .none {
      display: grid;
      place-items: center;
      width: 100%;
      height: 110px;
      box-sizing: border-box;
      padding: 0 10px;
      object-fit: cover;
      text-align: center;
      font-size: 13px;
      color: var(--s-mute);
    }
    img {
      padding: 0;
    }
    button {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      min-height: 44px;
      border: 0;
      border-top: 1px solid var(--s-line);
      background: none;
      color: inherit;
      font: inherit;
      font-size: 14px;
      cursor: pointer;
    }
    button:focus-visible {
      outline: 2px solid var(--s-acc);
      outline-offset: -3px;
    }
    svg {
      width: 18px;
      height: 18px;
    }
    p {
      margin: 8px 0 0;
      font-size: 13px;
      color: var(--s-mute);
    }
  `;
}

if (!customElements.get("af-hidden-photos")) customElements.define("af-hidden-photos", AfHiddenPhotos);
