// Kamera (nativer HA-Stream mit MJPEG-Rückfall) und „HA-Karte“ (beliebige Lovelace-Karte)
import { countStall } from "../display/health";
import { iconSvg } from "../icons";
import { t } from "../i18n";
import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { widgetStyles } from "../styles";
import type { Hass } from "../types";
import { stateOf, videoRatio } from "../util";
import { YOUTUBE_REFERRER } from "./youtube";
import { AfWidget, define } from "./base";

declare global {
  interface Window {
    loadCardHelpers?: () => Promise<{ createCardElement: (config: Record<string, unknown>) => Promise<HTMLElement & { hass?: Hass }> }>;
  }
}

let streamReady: Promise<boolean> | undefined;

/** Sorgt dafür, dass HAs <ha-camera-stream> (WebRTC/HLS) geladen ist – über eine unsichtbare Bildkarte. */
const ensureCameraStream = (hass: Hass, entity: string): Promise<boolean> => {
  if (customElements.get("ha-camera-stream")) return Promise.resolve(true);
  if (!window.loadCardHelpers) return Promise.resolve(false);
  streamReady ??= (async () => {
    try {
      const helpers = await window.loadCardHelpers!();
      const card = await helpers.createCardElement({ type: "picture-entity", entity, camera_view: "live", show_name: false, show_state: false });
      card.hass = hass;
      card.style.cssText = "position:fixed;left:-9999px;width:10px;height:10px;opacity:0;pointer-events:none";
      document.body.appendChild(card);
      const ok = await Promise.race([
        customElements.whenDefined("ha-camera-stream").then(() => true),
        new Promise<boolean>((r) => setTimeout(() => r(false), 8000)),
      ]);
      card.remove();
      return ok;
    } catch {
      return false;
    }
  })();
  return streamReady;
};

/** Art eines Webcam-Links: YouTube, HLS-Stream, MJPEG-Strom oder einzelnes Bild */
export const webcamKind = (url: string): { kind: "youtube" | "hls" | "mjpeg" | "image"; id?: string } => {
  const yt = url.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?v=|live\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return { kind: "youtube", id: yt[1] };
  const channel = url.match(/youtube\.com\/channel\/(UC[\w-]+)/);
  if (channel) return { kind: "youtube", id: `live_stream?channel=${channel[1]}` };
  if (/\.m3u8(\?|$)/i.test(url)) return { kind: "hls" };
  if (/mjpe?g|video\.cgi|faststream|nphMotionJpeg/i.test(url)) return { kind: "mjpeg" };
  return { kind: "image" };
};

/**
 * Einzelbild einer Webcam: Bild-Links direkt, YouTube-Livestreams als Livebild von YouTube (i.ytimg.com).
 * Eingebettete YouTube-Videos verlangen auf Kiosk-Tablets ohne Anmeldung immer wieder eine Bot-Prüfung –
 * das Livebild nicht. Nur Kanal-Livestreams (ohne Video-ID) und HLS/MJPEG bleiben echtes Video.
 */
export const webcamStill = (url: string): string[] | null => {
  const w = webcamKind(url);
  if (w.kind === "image") return [url];
  if (w.kind === "youtube" && w.id && !w.id.startsWith("live_stream")) {
    return [`https://i.ytimg.com/vi/${w.id}/maxresdefault_live.jpg`, `https://i.ytimg.com/vi/${w.id}/hqdefault_live.jpg`];
  }
  return null;
};

/** Fertige Vorschläge für den Editor (öffentlich, geprüft im Oktober 2026) */
export const WEBCAM_PRESETS: [string, string][] = [
  ["https://www.youtube.com/watch?v=w3zcgctSvFA", "Norderney – Hafen und Wattenmeer (Livebild von YouTube)"],
  ["https://www.youtube.com/watch?v=OmyDLXvaus4", "Hamburg – Michel mit Hafenpanorama (Livebild von YouTube)"],
  ["https://www.youtube.com/watch?v=JwEoLt8NXU8", "Hamburg – Stadt (Livebild von YouTube)"],
  ["https://www.youtube.com/watch?v=SZp1Q6LX7Wk", "Cuxhaven-Duhnen – Strand und Watt (Livebild von YouTube)"],
  ["https://www.youtube.com/watch?v=EH6GNSEvmQE", "Renesse – Strand (Livebild von YouTube)"],
  ["https://webcam.datacreate.de/hasenhorn/webcam-hasenhorn.jpg", "Todtnau im Schwarzwald – Ort und Hasenhorn (Bild)"],
  ["https://imgproxy.windy.com/_/full/plain/current/1615294555/original.jpg", "Amrum – Nebel, Blick aufs Wattenmeer und die Halligen (Bild)"],
  ["https://imgproxy.windy.com/_/full/plain/current/1279200146/original.jpg", "Feldberg im Schwarzwald – Todtnauer Hütte (Bild)"],
  ["https://imgproxy.windy.com/_/full/plain/current/1595461776/original.jpg", "Bostalsee im Saarland – Westufer mit Segelhafen (Bild)"],
  ["https://www.foto-webcam.eu/webcam/zugspitze/current/1200.jpg", "Zugspitze (Bild, alle 10 min)"],
  ["https://www.foto-webcam.eu/webcam/wendelstein-ost/current/1200.jpg", "Wendelstein Ost (Bild, alle 10 min)"],
  ["https://www.foto-webcam.eu/webcam/herzogstand/current/1200.jpg", "Herzogstand – Kochel- und Walchensee (Bild)"],
  ["https://www.foto-webcam.eu/webcam/muenchen/current/1200.jpg", "München – Panorama (Bild)"],
];

/**
 * Livebild einer Kamera. Eigenschaften: hass, entity, mode (live | snapshot), osd (Text für den Demo-Platzhalter),
 * url (Webcam-Link statt HA-Kamera), refresh (Standbild neu laden, Sekunden).
 * Reihenfolge: HA-Stream (WebRTC/HLS) → MJPEG über camera_proxy_stream → Platzhalter.
 * Live wird nie „vorab“ per MJPEG geöffnet: Jede MJPEG-Verbindung startet bei vielen Kameras (z. B. Tapo) eine eigene
 * Verbindung zur Kamera, und die schaffen oft nur 2 gleichzeitig – bei mehreren Displays kam dann der Platzhalter.
 * HAs Stream teilt sich dagegen eine Verbindung unter allen Betrachtern. MJPEG nur, wenn HAs Player fehlt.
 */
const STALL_MS = 15e3;
const STILL_EVERY = 3e3;
const RETRY_LIVE_MS = 60e3;
const PULL_EVERY = 1e3;

/** Video (HLS, WebRTC) oder Bild (MJPEG) in HAs Player – steckt je nach Version in verschachtelten Shadow-Roots */
export const deepMedia = (root: Element): HTMLVideoElement | HTMLImageElement | null => {
  const queue: (Element | ShadowRoot)[] = [root];
  while (queue.length) {
    const node = queue.shift()!;
    const host = node as Element;
    if (host.shadowRoot) queue.push(host.shadowRoot);
    for (const el of Array.from(node.querySelectorAll("*"))) {
      if (el instanceof HTMLVideoElement || el instanceof HTMLImageElement) return el;
      if (el.shadowRoot) queue.push(el.shadowRoot);
    }
  }
  return null;
};

export class AfCameraView extends LitElement {
  static properties = {
    hass: { attribute: false },
    entity: {},
    url: {},
    mode: {},
    osd: {},
    poster: {},
    refresh: { type: Number },
    fallback: {},
    pulled: { state: true },
    native: { state: true },
    shown: { state: true },
    broken: { state: true },
  };

  static styles = css`
    :host {
      position: relative;
      display: block;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }
    img,
    ha-camera-stream,
    .ph {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    /* Video immer ganz (nichts abgeschnitten) und mittig – HAs Player setzt es sonst oben an */
    ha-camera-stream {
      --video-max-height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    /* Bis das erste echte Bild läuft, bleibt das Standbild sichtbar – sonst zeigt Android eine graue Fläche mit
       durchgestrichener Kamera, wenn der Stream auf dem Gerät nicht anläuft */
    ha-camera-stream:not(.playing) {
      opacity: 0;
    }
    /* Läuft das Video, wird das Standbild zum unscharfen, dunklen Hintergrund für die freien Ränder – scharf sah es
       wie doppelte Bildzeilen aus */
    :host([streaming]) img.poster {
      object-fit: cover;
      filter: blur(28px) brightness(0.5) saturate(1.2);
      transform: scale(1.15);
    }
    :host([streaming]) .ph.poster .ic,
    :host([streaming]) .ph.poster span {
      display: none;
    }
    /* Vollbild-Kamera: ganzes Bild im Originalformat, Ränder zeigen den Hintergrund des Stils */
    :host([contain]) img,
    :host([contain]) .ph {
      object-fit: contain;
    }
    /* Videos im Originalformat (wie object-fit: contain) – freie Ränder zeigen den Hintergrund des Stils */
    :host {
      container-type: size;
    }
    iframe {
      position: absolute;
      left: 50%;
      top: 50%;
      width: min(100cqw, 177.78cqh);
      height: min(100cqh, 56.25cqw);
      transform: translate(-50%, -50%);
      border: 0;
      pointer-events: none;
    }
    /* Webcam-Video so groß wie möglich im eigenen Seitenverhältnis (--ar aus den Metadaten), mittig, Ecken am Bild selbst */
    video {
      position: absolute;
      inset: 0;
      margin: auto;
      width: min(100cqw, calc(100cqh * var(--ar, 1.7778)));
      height: min(100cqh, calc(100cqw / var(--ar, 1.7778)));
      object-fit: contain;
      border-radius: var(--af-radius, 0);
    }
    /* Platzhalter bis zum ersten Kamerabild: ruhige dunkle Fläche mit kleinem Kamera-Zeichen – kein großes Logo */
    .ph {
      background: radial-gradient(ellipse 60% 70% at 50% 45%, rgba(255, 255, 255, 0.045), transparent 72%),
        linear-gradient(180deg, #1c1d20 0%, #141517 55%, #0e0f11 100%);
    }
    .ph .ic {
      position: absolute;
      inset: 0;
      margin: auto;
      /* Rückfall für Geräte ohne Container-Einheiten – sonst wäre das SVG 300×150 groß */
      width: 36px;
      height: 36px;
      width: clamp(24px, 9cqmin, 48px);
      height: clamp(24px, 9cqmin, 48px);
      color: rgba(255, 255, 255, 0.26);
    }
    .ph span {
      position: absolute;
      right: 24px;
      top: 22px;
      font: 500 13px/1 ui-monospace, Menlo, monospace;
      color: rgba(255, 255, 255, 0.55);
      letter-spacing: 0.06em;
    }
  `;

  hass?: Hass;
  entity?: string;
  url?: string;
  /** Webcam-Bild, das gerade angezeigt wird – das nächste wird erst vorgeladen */
  private shown?: string;
  mode: "live" | "snapshot" = "live";
  /** Vorschaubild bis zum ersten Live-Bild: vorgegeben (z. B. das eine Standbild von „Wer war an der Tür?“), "" = keins –
   *  sonst holt jede Ansicht ein eigenes Standbild von der Kamera (weckt Akku-Kameras jedes Mal) */
  poster?: string;
  osd = "";
  refresh = 0;
  /** Kein Livebild: „proxy“ = nach STALL_MS eigene Standbilder; „retry“ = nur das Video neu versuchen;
   *  „shared“ (Klingel) = Video neu versuchen und bis es läuft jede Sekunde das gemeinsame Standbild von HA */
  fallback: "proxy" | "retry" | "shared" = "proxy";
  private pulled?: string;
  private pulling = false;
  private pullTimer?: number;
  private attempt = 0;
  private refreshTimer?: number;
  private native = false;
  /** HAs Videoplayer (ha-camera-stream) ließ sich nicht laden – dann MJPEG als Rückfall */
  private nativeFailed = false;
  private src?: string;
  /** Bild ließ sich nicht laden (Kamera weg, Schlüssel abgelaufen) – Platzhalter statt Safaris „zerrissenem Blatt“ */
  private broken = false;
  private retryTimer?: number;
  /** Livebild läuft auf diesem Gerät nicht an: bis zum nächsten Versuch Standbilder im Abstand von STILL_EVERY */
  private stalled = false;
  private watch?: number;
  private watchStart = 0;
  private stillTimer?: number;
  private liveTimer?: number;
  /** Standbild-Adresse nur im Takt neu – nicht bei jedem HA-Update (sonst lädt jede Zustandsänderung ein Bild) */
  private stillSrc?: string;

  private onBroken = (): void => {
    if (!this.isConnected) return; // beim Abbau setzt disconnectedCallback die Quelle bewusst auf „data:,“
    this.broken = true;
    this.src = undefined; // beim nächsten Versuch mit frischem Zugriffsschlüssel
    clearTimeout(this.retryTimer);
    this.retryTimer = window.setTimeout(() => (this.broken = false), 20e3);
  };

  private onLoaded = (): void => {
    if (this.broken) this.broken = false;
  };

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has("entity")) {
      this.src = undefined;
      this.stalled = false;
      this.pulled = undefined;
      clearInterval(this.stillTimer);
    }
    if (this.fallback === "shared" && this.hass && this.entity && !this.pullTimer) {
      void this.pull();
      this.pullTimer = window.setInterval(() => void this.pull(), PULL_EVERY);
    }
    if (changed.has("url")) {
      this.shown = undefined;
      if (this.url && webcamStill(this.url)) this.loadWebcamImage();
    }
    if (changed.has("refresh") || changed.has("url")) {
      clearInterval(this.refreshTimer);
      const every = this.url ? this.refresh || 60 : this.refresh;
      if (every > 0) {
        this.refreshTimer = window.setInterval(() => {
          if (this.url) this.loadWebcamImage();
          else {
            this.src = undefined;
            this.requestUpdate();
          }
        }, every * 1000);
      }
    }
    if (this.hass && this.entity && !this.url && this.mode === "live" && !this.native && !this.nativeFailed) {
      // Schon geladen: sofort nutzen (sonst stünde für einen Moment doch ein MJPEG-Bild)
      if (customElements.get("ha-camera-stream")) this.native = true;
      else
        void ensureCameraStream(this.hass, this.entity).then((ok) => {
          if (ok) this.native = true;
          else this.nativeFailed = true;
          this.requestUpdate();
        });
    }
  }

  /** Nächstes gemeinsames Standbild – das Video hat Vorrang: läuft es, wird nichts mehr geholt */
  private async pull(): Promise<void> {
    const entity = this.entity;
    if (this.pulling || this.nativeFailed || this.hasAttribute("streaming") || !this.hass?.callWS) return;
    this.pulling = true;
    try {
      const { image } = await this.hass.callWS<{ image: string }>({ type: "ambiframe/still", entity });
      // erst fertig entschlüsseln, dann tauschen – sonst blitzt es zwischen zwei Bildern
      const img = new Image();
      img.src = image;
      await img.decode?.();
      if (this.isConnected && entity === this.entity && !this.hasAttribute("streaming")) this.pulled = image;
    } catch {
      // Kamera wacht noch auf: das letzte Bild bleibt stehen, gleich der nächste Versuch
    } finally {
      this.pulling = false;
    }
  }

  /** Webcam-Bild erst laden, dann tauschen – kein Flackern, und bei Fehlern bleibt das alte Bild stehen */
  private loadWebcamImage(candidates = this.url ? webcamStill(this.url) : null): void {
    const url = this.url;
    if (!url || !candidates?.length) return;
    const [first, ...rest] = candidates;
    const next = `${first}${first.includes("?") ? "&" : "?"}_=${Math.floor(Date.now() / 1000)}`;
    const img = new Image();
    img.onload = () => {
      if (this.url === url) this.shown = next;
    };
    // z. B. kein HD-Livebild → kleineres versuchen
    img.onerror = () => {
      if (this.url === url && rest.length) this.loadWebcamImage(rest);
    };
    img.src = next;
  }

  private renderWebcam(url: string) {
    if (webcamStill(url)) return this.shown ? html`<img src=${this.shown} alt="" />` : this.placeholder();
    const w = webcamKind(url);
    switch (w.kind) {
      case "youtube": {
        const live = w.id!.startsWith("live_stream");
        const params = "autoplay=1&mute=1&controls=0&playsinline=1&modestbranding=1&rel=0&iv_load_policy=3";
        const src = live ? `https://www.youtube-nocookie.com/embed/${w.id}&${params}` : `https://www.youtube-nocookie.com/embed/${w.id}?${params}&loop=1&playlist=${w.id}`;
        return html`<iframe src=${src} referrerpolicy=${YOUTUBE_REFERRER} allow="autoplay; encrypted-media" title="Webcam"></iframe>`;
      }
      case "hls":
        return html`<video src=${url} autoplay muted playsinline loop @loadedmetadata=${videoRatio}></video>`;
      case "mjpeg":
        return this.broken ? this.renderBroken() : html`<img src=${url} alt="" @error=${this.onBroken} />`;
      default:
        return this.shown ? html`<img src=${this.shown} alt="" />` : this.placeholder();
    }
  }

  private renderBroken() {
    return this.placeholder();
  }

  /** Noch kein Kamerabild: das vorgegebene Standbild, sonst dunkle Fläche mit kleinem Kamera-Zeichen */
  private placeholder() {
    return this.poster ? html`<img class="poster" src=${this.poster} alt="" />` : html`<div class="ph">${iconSvg("cam")}<span>${this.osd}</span></div>`;
  }

  /** Wächter für HAs Player: läuft das Video, bekommt er .playing; kommt in STALL_MS kein Bild (oder ein Fehler), Standbilder */
  protected updated(): void {
    const player = this.renderRoot.querySelector("ha-camera-stream");
    if (!player) {
      clearInterval(this.watch);
      this.watch = undefined;
      this.removeAttribute("streaming");
      return;
    }
    if (this.watch) return;
    this.watchStart = Date.now();
    this.watch = window.setInterval(() => {
      const media = deepMedia(player);
      const failed = media instanceof HTMLVideoElement && !!media.error;
      const ok = media instanceof HTMLVideoElement ? !failed && media.readyState >= 2 : !!media && media.complete && media.naturalWidth > 0;
      player.classList.toggle("playing", ok);
      this.toggleAttribute("streaming", ok);
      if (ok) this.watchStart = Date.now();
      else if (failed || Date.now() - this.watchStart > STALL_MS) this.stall();
    }, 1000);
  }

  private stall(): void {
    countStall();
    clearInterval(this.watch);
    this.watch = undefined;
    if (this.fallback !== "proxy") {
      this.attempt++; // Player neu aufbauen: das Video sofort wieder versuchen
      this.requestUpdate();
      return;
    }
    this.stalled = true;
    const next = () => {
      const token = stateOf(this.hass, this.entity)?.attributes.access_token as string | undefined;
      this.stillSrc = token ? `/api/camera_proxy/${this.entity}?token=${token}&t=${Date.now()}` : undefined;
      this.requestUpdate();
    };
    next();
    clearInterval(this.stillTimer);
    this.stillTimer = window.setInterval(next, STILL_EVERY);
    // Nach einer Weile wieder mit dem Livebild versuchen – oft war die Kamera nur kurz zu langsam
    clearTimeout(this.liveTimer);
    this.liveTimer = window.setTimeout(() => {
      clearInterval(this.stillTimer);
      this.stalled = false;
      this.requestUpdate();
    }, RETRY_LIVE_MS);
  }

  render() {
    if (this.url) return this.renderWebcam(this.url);
    const s = stateOf(this.hass, this.entity);
    if (this.broken) return this.renderBroken();
    // image.* (z. B. Modellbild des 3D-Druckers): ganzes Bild zeigen, nicht beschneiden
    if (s && this.entity?.startsWith("image.")) {
      const pic = s.attributes.entity_picture as string | undefined;
      return pic
        ? html`<img src=${pic} alt="" style="object-fit:contain;background:var(--af-surface)" @error=${this.onBroken} @load=${this.onLoaded} />`
        : this.placeholder();
    }
    if (!s) return this.placeholder();
    // Standbild darunter, bis der Live-Player das erste Bild hat (Türklingel: Stream braucht oft Sekunden)
    const still = this.pulled ?? this.poster ?? (s.attributes.entity_picture as string | undefined);
    const poster = still ? html`<img class="poster" src=${still} alt="" />` : html`<div class="ph poster">${iconSvg("cam")}<span>${t("Kamera wird verbunden …")}</span></div>`;
    // Kein Livebild auf diesem Gerät: Standbilder im Takt, darunter das erste als Rückfall
    if (this.mode === "live" && this.stalled) return this.stillSrc ? html`${poster}<img src=${this.stillSrc} alt="" />` : poster;
    if (this.mode === "live" && this.native) {
      return html`${poster}${keyed(this.attempt, html`<ha-camera-stream .hass=${this.hass} .stateObj=${s} .muted=${true} .controls=${false} .fitMode=${"contain"} allow-exoplayer></ha-camera-stream>`)}`;
    }
    // Live: auf HAs Player warten statt eine eigene MJPEG-Verbindung zur Kamera zu öffnen
    if (this.mode === "live" && !this.nativeFailed) return poster;
    // Token nur einmal übernehmen, sonst baut sich der Stream bei jedem Token-Wechsel neu auf
    const token = s.attributes.access_token as string | undefined;
    if (!this.src && token) {
      const path = this.mode === "live" ? "camera_proxy_stream" : "camera_proxy";
      this.src = `/api/${path}/${this.entity}?token=${token}${this.mode === "snapshot" ? `&t=${Date.now()}` : ""}`;
    }
    return this.src ? html`<img src=${this.src} alt="" @error=${this.onBroken} @load=${this.onLoaded} />` : this.placeholder();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    // MJPEG-Verbindung sofort beenden
    this.renderRoot.querySelector("img")?.setAttribute("src", "data:,");
    clearInterval(this.refreshTimer);
    clearTimeout(this.retryTimer);
    clearInterval(this.watch);
    clearInterval(this.stillTimer);
    clearTimeout(this.liveTimer);
    clearInterval(this.pullTimer);
    this.pullTimer = undefined;
    this.watch = undefined;
    this.stalled = false;
    this.src = undefined;
  }
}

/** Kamera als Widget. Optionen: entity oder url (Webcam), mode (live | snapshot), refresh (s), radius (px), title, text (Entität für die Unterschrift). */
class AfCamera extends AfWidget {
  static styles = [
    widgetStyles,
    css`
      :host {
        position: relative;
      }
      af-camera-view {
        border-radius: var(--af-radius, 28px);
      }
      .cap {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 40px 22px 18px;
        border-radius: 0 0 var(--af-radius, 28px) var(--af-radius, 28px);
        background: linear-gradient(to top, rgba(0, 0, 0, 0.75), transparent);
        color: #fff;
      }
      .cap b {
        display: block;
        font-size: calc(19px * var(--af-fs, 1));
        font-weight: 500;
      }
      .cap span {
        display: block;
        font-size: calc(16px * var(--af-fs, 1));
        opacity: 0.8;
        margin-top: 4px;
      }
    `,
  ];

  protected shouldUpdate(): boolean {
    return true;
  }

  render() {
    const radius = this.options.radius ?? 28;
    const o = this.options;
    const textState = o.text ? this.hass?.states[o.text] : undefined;
    const raw = textState?.state;
    // Übersetzt wie im HA-Dashboard, z. B. „printing“ → „Druckt“
    const text = textState && raw && raw !== "unknown" && raw !== "unavailable" ? (this.hass?.formatEntityState?.(textState) ?? raw) : undefined;
    return html`<af-camera-view style="--af-radius:${radius}px" .hass=${this.hass} .entity=${o.url ? undefined : o.entity} .url=${o.url}
        .mode=${o.mode ?? "live"} .refresh=${Number(o.refresh ?? 0)} .osd=${t(o.url ? "Webcam" : "Kamera").toUpperCase()}></af-camera-view>
      ${o.title || text ? html`<div class="cap">${o.title ? html`<b>${o.title}</b>` : ""}${text ? html`<span>${text}</span>` : ""}</div>` : ""}`;
  }
}

/** Beliebige Lovelace-Karte als Widget. Optionen: card (Karten-Konfiguration wie im Dashboard). */
class AfCard extends AfWidget {
  static styles = [
    widgetStyles,
    css`
      :host {
        --ha-card-background: var(--af-surface);
        --card-background-color: var(--af-surface);
        --ha-card-border-color: var(--af-line);
        --ha-card-border-radius: 28px;
        --ha-card-box-shadow: none;
        --primary-text-color: var(--af-ink);
        --secondary-text-color: var(--af-ink-2);
        --primary-color: var(--af-accent);
        --state-icon-color: var(--af-accent);
        --divider-color: var(--af-line);
        overflow: hidden;
      }
      .hint {
        color: var(--af-ink-3);
        font-size: calc(16px * var(--af-fs, 1));
      }
    `,
  ];

  private card?: HTMLElement & { hass?: Hass };
  private cardKey = "";
  private error = "";

  protected shouldUpdate(): boolean {
    return true;
  }

  protected updated(): void {
    const key = JSON.stringify(this.options.card ?? null);
    if (key !== this.cardKey) {
      this.cardKey = key;
      void this.createCard();
    }
    if (this.card && this.hass) this.card.hass = this.hass;
  }

  private async createCard(): Promise<void> {
    const config = this.options.card;
    this.card = undefined;
    this.error = "";
    if (!config?.type) {
      this.error = t("Keine Karte konfiguriert");
    } else if (!window.loadCardHelpers) {
      this.error = t("Karte „{type}“ (nur in Home Assistant sichtbar)", { type: String(config.type) });
    } else {
      try {
        const helpers = await window.loadCardHelpers();
        this.card = await helpers.createCardElement(config);
        this.card.hass = this.hass;
      } catch (err) {
        this.error = t("Karte nicht ladbar: {error}", { error: String(err) });
      }
    }
    this.requestUpdate();
  }

  render() {
    return this.card ?? (this.error ? html`<div class="hint">${this.error}</div>` : nothing);
  }
}

define("af-camera-view", AfCameraView);
define("af-camera", AfCamera);
define("af-card", AfCard);
