// Studio-Ansicht „Galerie“: Seiten, Stile und Momente aus der Community (gallery/index.json im GitHub-Repo)
// übernehmen – oder eine Datei bzw. einen Text von jemandem laden. Das Übernehmen selbst macht das Studio (Ereignis „import“).
import { LitElement, css, html, nothing } from "lit";
import { t } from "../i18n";
import { anyIcon } from "../icons";
import { pickFile } from "../share";
import { define } from "../widgets/base";

export const GALLERY_URL = "https://raw.githubusercontent.com/diggi-85/ambiframe/main/gallery/";
const SHARE_URL = "https://github.com/diggi-85/ambiframe/discussions";

interface GalleryItem {
  file: string;
  kind: "page" | "style" | "moment";
  name: string;
  description?: string;
  author?: string;
}

const KIND: Record<GalleryItem["kind"], [string, string]> = {
  page: ["mdi:file-document-outline", "Seite"],
  style: ["mdi:palette-outline", "Stil"],
  moment: ["mdi:bell-ring-outline", "Moment"],
};

export class AfGalleryView extends LitElement {
  static properties = { items: { state: true }, error: { state: true }, paste: { state: true } };
  items?: GalleryItem[];
  error = "";
  paste = false;

  static styles = css`
    :host {
      display: block;
      padding: 24px;
      max-width: 1100px;
      margin: 0 auto;
      color: var(--primary-text-color);
    }
    h2 {
      font-size: 18px;
      margin: 0 0 6px;
    }
    .muted {
      color: var(--secondary-text-color);
      font-size: 14px;
    }
    .row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin: 14px 0 22px;
    }
    button,
    a.btn {
      border: 1px solid var(--divider-color, #ccc);
      background: none;
      color: var(--primary-color);
      border-radius: 8px;
      padding: 6px 12px;
      font: inherit;
      font-size: 14px;
      cursor: pointer;
      text-decoration: none;
      display: inline-flex;
      gap: 6px;
      align-items: center;
    }
    textarea {
      width: 100%;
      min-height: 140px;
      font-family: monospace;
      font-size: 13px;
      box-sizing: border-box;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 14px;
    }
    .card {
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 14px;
      padding: 14px 16px;
      display: grid;
      gap: 8px;
      align-content: start;
    }
    .card .head {
      display: flex;
      gap: 8px;
      align-items: center;
      font-weight: 600;
    }
    .card .kind {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
  `;

  connectedCallback(): void {
    super.connectedCallback();
    if (!this.items) void this.load();
  }

  private async load(): Promise<void> {
    try {
      const res = await fetch(`${GALLERY_URL}index.json`, { cache: "no-cache" });
      if (!res.ok) throw new Error(String(res.status));
      this.items = ((await res.json()) as { items?: GalleryItem[] }).items ?? [];
    } catch {
      this.items = [];
      this.error = t("Die Galerie ist gerade nicht erreichbar – Dateien und Texte lassen sich trotzdem laden.");
    }
  }

  private emit(text: string, name?: string): void {
    this.dispatchEvent(new CustomEvent("import", { detail: { text, name } }));
  }

  private async take(item: GalleryItem): Promise<void> {
    // nur Dateien aus dem Galerie-Ordner – index.json kommt aus dem Netz
    if (!/^[\w-]+\.ya?ml$/.test(item.file)) return;
    try {
      const res = await fetch(GALLERY_URL + item.file, { cache: "no-cache" });
      if (!res.ok) throw new Error(String(res.status));
      this.emit(await res.text(), item.name);
    } catch {
      this.error = t("„{name}“ ließ sich nicht laden.", { name: item.name });
    }
  }

  render() {
    return html`
      <h2>${t("Galerie")}</h2>
      <p class="muted">${t("Seiten, Stile und Momente von anderen übernehmen. Fremde Entitäten tauschst du danach gegen deine eigenen; gespeichert wird erst mit „Speichern“.")}</p>
      <div class="row">
        <button @click=${async () => { const text = await pickFile(); if (text !== null) this.emit(text); }}>${anyIcon("mdi:file-upload-outline")} ${t("Datei laden …")}</button>
        <button @click=${() => (this.paste = !this.paste)}>${anyIcon("mdi:clipboard-text-outline")} ${t("Text einfügen")}</button>
        <a class="btn" href=${SHARE_URL} target="_blank" rel="noopener">${anyIcon("mdi:share-variant-outline")} ${t("Eigenes teilen (GitHub)")}</a>
      </div>
      ${this.paste
        ? html`<textarea placeholder="ambiframe_page: …"></textarea>
            <div class="row"><button @click=${() => this.emit(this.renderRoot.querySelector("textarea")!.value)}>${t("Übernehmen")}</button></div>`
        : nothing}
      ${this.error ? html`<p class="muted">${this.error}</p>` : nothing}
      ${this.items === undefined
        ? html`<p class="muted">${t("Lädt …")}</p>`
        : html`<div class="grid">
            ${this.items.map(
              (it) => html`<div class="card">
                <div class="head">${anyIcon(KIND[it.kind]?.[0] ?? "info")}<span>${it.name}</span></div>
                <span class="kind">${t(KIND[it.kind]?.[1] ?? "Seite")}${it.author ? ` · ${it.author}` : ""}</span>
                ${it.description ? html`<span class="muted">${it.description}</span>` : nothing}
                <div><button @click=${() => this.take(it)}>${t("Übernehmen")}</button></div>
              </div>`,
            )}
          </div>`}
    `;
  }
}

define("af-gallery-view", AfGalleryView);
