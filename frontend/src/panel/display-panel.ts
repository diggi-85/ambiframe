// Panel „ambiframe-display“: Vollbild-Anzeige für Tablet/TV, URL /ambiframe-display?display=<id>
// Meldet sich bei HA an (Herzschlag, aktuelle Seite), nimmt Befehle entgegen und lädt sich nach Updates neu.
import { resolveLang, setLang, t } from "../i18n";
import { keepLive } from "../live";
import { triggersOf } from "../events";
import { effectiveConfig } from "../util";
import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { keyed } from "lit/directives/keyed.js";
import "../display/display";
import type { AfDisplay } from "../display/display";
import "../display/safe";
import { deviceHealth, healthLog, logHealth, logStart, markAlive, markReload, memoryUse } from "../display/health";
import type { AmbiframeConfig, EventConfig, Hass } from "../types";
import { define } from "../widgets/base";
import { tilesFailed } from "../widgets/registry";

type FullscreenDoc = Document & { webkitFullscreenEnabled?: boolean; webkitFullscreenElement?: Element };
type FullscreenEl = HTMLElement & { webkitRequestFullscreen?: () => void };
type Command =
  | { command: "hello"; version?: string; paused?: boolean; until?: string | null; guest?: boolean; kids?: boolean; pin?: number }
  | { command: "guest"; on: boolean }
  | { command: "kids"; on: boolean }
  | { command: "pin"; length: number }
  | { command: "photo"; id: string; hidden: boolean }
  | { command: "show_page"; page: string; voice?: boolean }
  | { command: "next" | "resume" | "reload" }
  | { command: "pause"; until?: string | null }
  | { command: "safe"; on: boolean }
  | { command: "event"; id: string }
  | { command: "test"; event: EventConfig }
  | { command: "done"; ids: string[] }
  | ({ command: "notify" } & Parameters<AfDisplay["showMessage"]>[0]);

const VERSION = __WB_VERSION__;
const HASS_EVERY_MS = 250;
const HEARTBEAT_MS = 30e3;

/* Notfallmodus: so viele Fehler in diesem Zeitraum gelten als „kaputt“ – Neuladungen zählen nicht (Fully, Watchdog, Bildschirm an …) */
const CRASH_ERRORS = 5;
const CRASH_WINDOW_MS = 2 * 60e3;
/** Danach wird die normale Anzeige wieder versucht */
const SAFE_RETRY_MS = 15 * 60e3;
/** So lange ohne sichtbare Seite → Notfallmodus */
const NO_PAGE_MS = 90e3;
/** Selbstheilung: höchstens so oft neu laden in diesem Zeitraum – sonst Schleife */
const HEAL_MAX = 3;
const HEAL_WINDOW_MS = 30 * 60e3;

/**
 * Display und Stream-Modus aus der Adresse: ?display=küche&stream=1 – oder als Pfad /ambiframe-display/küche/stream
 * (der Pfad übersteht auch Werkzeuge wie Puppet, die Abfrageparameter selbst verwenden).
 */
const urlParts = (() => {
  const q = new URLSearchParams(location.search);
  const path = location.pathname.split("/").filter(Boolean).slice(1).map(decodeURIComponent);
  return { display: q.get("display") ?? path[0] ?? null, stream: q.has("stream") || path[1] === "stream" };
})();

/** Speicher im Browser – kann fehlen (privates Fenster), dann eben ohne */
const local = {
  get: (key: string): string | null => {
    try {
      // Früherer Name „Wandbild“: dessen Werte weiter gelten (Geräte-Kennung, gewähltes Display)
      return localStorage.getItem(key) ?? localStorage.getItem(key.replace(/^ambiframe-/, "wandbild-"));
    } catch {
      return null;
    }
  },
  set: (key: string, value: string): void => {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* egal */
    }
  },
};

const serverUp = (): Promise<boolean> => fetch("/ambiframe_static/version.json", { cache: "no-store" }).then((r) => r.ok, () => false);

/** Feste Kennung dieses Geräts, damit HA es nach Neuladen wiedererkennt */
const CLIENT_ID = (() => {
  let id = local.get("ambiframe-client");
  if (!id) {
    id = globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
    local.set("ambiframe-client", id);
  }
  return id;
})();

/** Geräte-ID in Fully – damit HA das Fully-Gerät zu diesem Display findet */
const fullyDeviceId = (): string | null => {
  try {
    return (window as unknown as { fully?: { getDeviceId?: () => string } }).fully?.getDeviceId?.() || null;
  } catch {
    return null;
  }
};

/** Start-URL und Bildschirmschoner-Hintergrund aus Fully – HA merkt sie sich vor der ersten Änderung, um sie
 * später genau so zurückzustellen. Braucht in Fully „JavaScript-Schnittstelle aktivieren“; sonst null. */
const fullySettings = (): Record<string, string> | null => {
  const fully = (window as unknown as { fully?: { getStringSetting?: (key: string) => string } }).fully;
  if (!fully?.getStringSetting) return null;
  const out: Record<string, string> = {};
  for (const key of ["startURL", "screensaverWallpaperURL"]) {
    try {
      const value = fully.getStringSetting(key);
      if (typeof value === "string") out[key] = value;
    } catch {
      /* ältere Fully-Version */
    }
  }
  return Object.keys(out).length ? out : null;
};

/** Lesbarer Gerätename für den Editor, z. B. „Fully Kiosk · Küche“ oder „iPad · Safari“ */
const deviceName = (): string => {
  const ua = navigator.userAgent;
  const fully = (window as unknown as { fully?: { getDeviceName?: () => string } }).fully;
  if (fully) {
    let name = "";
    try {
      name = fully.getDeviceName?.() ?? "";
    } catch {
      /* ältere Fully-Version */
    }
    return name ? `Fully Kiosk · ${name}` : "Fully Kiosk";
  }
  const ipad = /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  if (/Home ?Assistant\//.test(ua)) return ipad ? "HA-App · iPad" : /iPhone/.test(ua) ? "HA-App · iPhone" : "HA-App";
  const device = ipad ? "iPad" : /iPhone/.test(ua) ? "iPhone" : /Android/.test(ua) ? "Android" : /Mac/.test(ua) ? "Mac" : /Windows/.test(ua) ? "Windows" : "Browser";
  const browser = /Edg\//.test(ua) ? "Edge" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "";
  return browser ? `${device} · ${browser}` : device;
};

/**
 * Braucht dieser Browser einen Tipp für echtes Vollbild? (Safari auf dem iPad, Desktop-Browser)
 * Nicht nötig in Fully Kiosk, der HA-App oder als Web-App vom Home-Bildschirm.
 */
const needsFullscreen = (): boolean => {
  const d = document as FullscreenDoc;
  const enabled = d.fullscreenEnabled ?? d.webkitFullscreenEnabled ?? false;
  const active = d.fullscreenElement ?? d.webkitFullscreenElement;
  const standalone = matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
  const kiosk = "fully" in window || /Home Assistant\//.test(navigator.userAgent);
  return enabled && !active && !standalone && !kiosk;
};

class AmbiframeDisplayPanel extends LitElement {
  static properties = {
    hass: { attribute: false },
    narrow: { attribute: false },
    route: { attribute: false },
    panel: { attribute: false },
    display: { attribute: false },
    config: { state: true },
    error: { state: true },
    hint: { state: true },
    displayId: { state: true },
    autoSafe: { state: true },
    forcedSafe: { state: true },
    reloadOffer: { state: true },
  };

  static styles = css`
    :host {
      position: fixed;
      inset: 0;
      z-index: 100;
      display: block;
      background: #000;
      -webkit-text-size-adjust: none;
      text-size-adjust: none;
    }
    af-display {
      width: 100%;
      height: 100%;
    }
    .reload-offer {
      position: fixed;
      left: 50%;
      bottom: 16px;
      transform: translateX(-50%);
      z-index: 10;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 12px 10px 16px;
      border-radius: 14px;
      background: rgba(20, 20, 24, 0.88);
      color: #fff;
      font: 15px/1.3 system-ui, sans-serif;
      max-width: calc(100vw - 32px);
    }
    .reload-offer button {
      border: 0;
      border-radius: 10px;
      padding: 8px 14px;
      font: inherit;
      background: #fff;
      color: #111;
      cursor: pointer;
    }
    .reload-offer button.later {
      background: transparent;
      color: #fff;
    }
    .error {
      color: #ddd;
      font: 18px/1.5 system-ui, sans-serif;
      padding: 48px;
    }
    .hint {
      position: absolute;
      left: 50%;
      top: 22px;
      transform: translateX(-50%);
      z-index: 2;
      padding: 10px 18px;
      border-radius: 999px;
      background: rgba(10, 10, 10, 0.72);
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: rgba(255, 255, 255, 0.82);
      font: 15px system-ui, sans-serif;
      pointer-events: none;
      animation: hint 7s ease both;
    }
    @keyframes hint {
      0%,
      80% {
        opacity: 1;
      }
      100% {
        opacity: 0;
      }
    }
    /* Auswahl beim ersten Öffnen, wenn es mehrere Displays gibt */
    .pick {
      position: absolute;
      inset: 0;
      display: grid;
      place-content: center;
      gap: 28px;
      padding: 32px;
      color: #f2efe8;
      font-family: system-ui, -apple-system, sans-serif;
      text-align: center;
      background: radial-gradient(ellipse 70% 60% at 50% 30%, #1d1c19, #0a0a0a);
    }
    .pick .code {
      font-size: 56px;
      font-weight: 600;
      letter-spacing: 0.2em;
      font-variant-numeric: tabular-nums;
    }
    .pick h1 {
      margin: 0;
      font-weight: 300;
      font-size: clamp(28px, 4vw, 44px);
    }
    .pick p {
      margin: 0;
      color: rgba(242, 239, 232, 0.6);
      font-size: 17px;
    }
    .pick .list {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 14px;
    }
    .pick button {
      font: 500 20px system-ui, -apple-system, sans-serif;
      color: inherit;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 20px;
      padding: 22px 34px;
      min-width: 200px;
      cursor: pointer;
    }
  `;

  hass?: Hass;
  private config?: AmbiframeConfig;
  private error = "";
  private hint = false;
  private displayId = "";
  /** Fest vorgegebenes Display – von der Dashboard-Karte (z. B. iPad mit Kiosk-Modus der HA-App) */
  display?: string;
  /** Läuft in der Dashboard-Karte: Neuladen träfe ganz Home Assistant – nur wenn erlaubt (Karte oder Studio) */
  inCard = false;
  /** `auto_reload` aus der Karte; fehlt es, gilt „iPad/HA-App: selbst neu laden“ des Displays im Studio */
  autoReload?: boolean;
  /** Grund, warum neu geladen werden sollte – in der Karte als Hinweis mit Knopf statt automatisch */
  private reloadOffer = "";
  private swallowClick = false;
  private stopConfig?: () => void;
  private stopDisplay?: () => void;
  private connectedTo = "";
  private heartbeat?: number;
  private reloadTimer?: number;
  /** Pause laut HA – wird an die Anzeige weitergereicht, sobald sie da ist */
  private paused = false;
  /** Gäste-Modus aus HA (gilt für alle Displays) */
  private guest = false;
  private kids = false;
  /** Stellen der PIN (0 = keine) */
  private pin = 0;
  /** Notfallmodus: automatisch (Grund), aus HA erzwungen oder per ?safe=1 */
  private autoSafe = "";
  private forcedSafe = false;
  /** Ereignis, wegen dem HA Ambiframe gerade nach vorn geholt hat */
  private pendingEvent = "";
  private readonly urlSafe = new URLSearchParams(location.search).has("safe");
  /** Vom Videostream (Puppet) geöffnet: kein Vollbild-Hinweis, keine Neustart-Zählung, ohne Bedienelemente */
  private readonly streamMode = urlParts.stream;
  /** Zuletzt übernommene Konfiguration als Text – gleiche Fassung löst keinen Neustart der Anzeige aus */
  private configText = "";
  private safeTimer?: number;
  private watchTimer?: number;
  private errors: number[] = [];
  private noPageSince = 0;

  /** Grund für den Notfallmodus – leer, wenn alles normal läuft */
  private get safeReason(): string {
    if (this.urlSafe) return "per Link (?safe=1)";
    if (this.forcedSafe) return "aus Home Assistant eingeschaltet";
    return this.autoSafe;
  }

  /** Automatisch in den Notfallmodus; nach retryMs wird die normale Anzeige wieder versucht */
  private enterSafe(reason: string, retryMs = SAFE_RETRY_MS): void {
    if (this.autoSafe) return;
    this.autoSafe = reason;
    logHealth("safe", reason);
    void this.report();
    clearTimeout(this.safeTimer);
    this.safeTimer = window.setTimeout(() => this.leaveSafe(), retryMs);
  }

  private leaveSafe(): void {
    clearTimeout(this.safeTimer);
    this.autoSafe = "";
    this.errors = [];
    this.noPageSince = 0;
    void this.report();
  }

  /** Fehler aus Ambiframe zählen – häufen sie sich, ist die normale Anzeige kaputt */
  private onError = (e: ErrorEvent | PromiseRejectionEvent): void => {
    const err = "reason" in e ? e.reason : e.error;
    const where = `${"filename" in e ? e.filename : ""} ${(err as Error)?.stack ?? ""}`;
    if (!/ambiframe/i.test(where)) return;
    logHealth("error", String((err as Error)?.message ?? ("message" in e ? e.message : err) ?? "Fehler"));
    const now = Date.now();
    this.errors = [...this.errors.filter((t) => now - t < CRASH_WINDOW_MS), now];
    if (this.errors.length >= CRASH_ERRORS && !this.safeReason) this.enterSafe("Anzeigefehler");
  };

  /** Kommt nach dem Laden nie eine Seite auf den Schirm (z. B. nur Seiten mit unerfüllten Bedingungen)? */
  private watchPage = (): void => {
    if (this.safeReason || !this.config || !this.displayId || document.hidden) {
      this.noPageSince = 0;
      return;
    }
    if (this.disp?.currentPageId) {
      this.noPageSince = 0;
      return;
    }
    this.noPageSince ||= Date.now();
    if (Date.now() - this.noPageSince > NO_PAGE_MS) this.enterSafe("keine Seite sichtbar", 5 * 60e3);
  };

  private get disp(): AfDisplay | null {
    return this.renderRoot.querySelector("af-display");
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.hint = !this.streamMode && needsFullscreen();
    // Der erste Tipp schaltet ins Vollbild, statt den Bedienmodus zu öffnen
    this.addEventListener("pointerdown", this.onPointerDown, { capture: true });
    this.addEventListener("click", this.onClick, { capture: true });
    this.addEventListener("af-page", this.onPage);
    this.addEventListener("af-done", this.onDone);
    document.addEventListener("fullscreenchange", this.onFullscreenChange);
    document.addEventListener("webkitfullscreenchange", this.onFullscreenChange);
    document.addEventListener("visibilitychange", this.onVisibility);
    window.addEventListener("error", this.onError);
    window.addEventListener("unhandledrejection", this.onError);
    this.watchTimer = window.setInterval(this.watchPage, 15e3);
    this.healTimer = window.setInterval(this.heal, 60e3);
    window.addEventListener("pagehide", this.onPageHide);
    logStart();
    this.requestUpdate(); // wieder eingehängt: neu anmelden, auch wenn sich im Haus gerade nichts ändert
  }

  private onPageHide = (): void => markAlive(true);
  private healTimer?: number;
  private offlineSince = 0;

  /**
   * Selbstheilung (display.self_heal, Standard an): Verbindung zu HA lange weg, Speicher fast voll, nächtlicher
   * Neustart. Lädt nur neu, wenn HA erreichbar ist (sonst bliebe eine Fehlerseite stehen), und höchstens HEAL_MAX-mal
   * in HEAL_WINDOW_MS.
   */
  private heal = (): void => {
    markAlive();
    const cfg = this.config?.displays.find((d) => d.id === this.displayId)?.self_heal;
    if (cfg?.enabled === false || this.streamMode) return;
    const now = Date.now();
    const connected = (this.hass?.connection as unknown as { connected?: boolean } | undefined)?.connected !== false;
    this.offlineSince = connected ? 0 : this.offlineSince || now;
    const offlineMin = Number(cfg?.offline ?? 5);
    let reason = "";
    if (offlineMin > 0 && this.offlineSince && now - this.offlineSince > offlineMin * 60e3) reason = t("Verbindung zu Home Assistant verloren");
    else if (cfg?.memory !== false && (memoryUse() ?? 0) > 0.85) reason = t("Speicher fast voll");
    else if (cfg?.nightly && new Date().toTimeString().slice(0, 5) === cfg.nightly && performance.now() > 3600e3) reason = t("Nächtlicher Neustart");
    if (reason) void this.healReload(reason);
    else void tilesFailed().then((yes) => void (yes && this.healReload(t("Ein Teil der Anzeige wurde nicht geladen"))));
  };

  private async healReload(reason: string): Promise<void> {
    const recent = healthLog().filter((l) => l.kind === "heal" && Date.now() - l.at < HEAL_WINDOW_MS).length;
    if (recent >= HEAL_MAX) return;
    // Nur wenn HA antwortet – ein Neuladen ohne Server ließe eine Fehlerseite ohne Rückweg stehen
    if (!(await serverUp())) return;
    logHealth("heal", reason);
    this.reloadWhenIdle(reason);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener("pointerdown", this.onPointerDown, { capture: true });
    this.removeEventListener("click", this.onClick, { capture: true });
    this.removeEventListener("af-page", this.onPage);
    this.removeEventListener("af-done", this.onDone);
    document.removeEventListener("fullscreenchange", this.onFullscreenChange);
    document.removeEventListener("webkitfullscreenchange", this.onFullscreenChange);
    document.removeEventListener("visibilitychange", this.onVisibility);
    window.removeEventListener("pagehide", this.onPageHide);
    markAlive(true); // ordentlich verlassen – ein späterer Start ist kein Absturz
    window.removeEventListener("error", this.onError);
    window.removeEventListener("unhandledrejection", this.onError);
    clearInterval(this.watchTimer);
    clearInterval(this.healTimer);
    clearTimeout(this.safeTimer);
    this.stopConfig?.();
    this.stopConfig = undefined;
    this.stopPair?.();
    this.stopPair = undefined;
    this.disconnectDisplay();
    clearTimeout(this.reloadTimer);
  }

  /* ───────── Vollbild ───────── */

  private onPointerDown = (e: PointerEvent): void => {
    // In der Dashboard-Karte nie: Vollbild träfe die ganze HA-Seite
    if (this.inCard || !needsFullscreen()) return;
    // In der Display-Auswahl soll der erste Tipp auch gleich wählen
    if (!this.displayId) {
      this.goFullscreen();
      return;
    }
    e.stopPropagation();
    this.swallowClick = true;
    this.goFullscreen();
  };

  private goFullscreen(): void {
    const el = document.documentElement as FullscreenEl;
    try {
      const request = el.requestFullscreen?.bind(el) ?? el.webkitRequestFullscreen?.bind(el);
      void Promise.resolve(request?.()).catch(() => undefined);
    } catch {
      /* Vollbild nicht erlaubt – dann eben mit Leiste */
    }
  }

  private onClick = (e: MouseEvent): void => {
    if (!this.swallowClick) return;
    this.swallowClick = false;
    e.stopPropagation();
  };

  private onFullscreenChange = (): void => {
    this.hint = needsFullscreen();
  };

  /* ───────── Welches Display? ───────── */

  /** URL → auf diesem Gerät gespeichert → das einzige Display → Auswahl */
  private resolveDisplay(config: AmbiframeConfig): string {
    const ids = config.displays.map((d) => d.id);
    const fromUrl = this.display || urlParts.display;
    if (fromUrl && ids.includes(fromUrl)) return fromUrl;
    const saved = local.get("ambiframe-display");
    if (!fromUrl && saved && ids.includes(saved)) return saved;
    if (ids.length !== 1) return "";
    // Merken – sonst fragt das Gerät, sobald ein zweites Display angelegt wird
    local.set("ambiframe-display", ids[0]);
    return ids[0];
  }

  /** Kopplungscode für die Display-Auswahl – im Studio eingeben, dann wählt HA das Display */
  private pairCode = String(Math.floor(1000 + Math.random() * 9000));
  private stopPair?: () => void;

  private waitForPair(): void {
    if (!this.hass?.connection?.subscribeMessage) return;
    this.stopPair ??= keepLive<{ display_id: string }>(this.hass, (m) => {
      this.stopPair?.();
      this.stopPair = undefined;
      if (this.config?.displays.some((d) => d.id === m.display_id)) this.choose(m.display_id);
    }, { type: "ambiframe/pair/wait", code: this.pairCode });
  }

  private choose(id: string): void {
    local.set("ambiframe-display", id);
    // Die Adresse gehört in der Karte dem Dashboard – dort nur merken, nicht umschreiben
    if (!this.inCard) {
      const url = new URL(location.href);
      url.searchParams.set("display", id);
      history.replaceState(history.state, "", url);
    }
    this.displayId = id;
  }

  /* ───────── Verbindung zu HA ───────── */

  private hassAt = 0;
  private hassTimer?: number;

  /**
   * In einem Haus mit vielen Sensoren meldet HA mehrmals je Sekunde etwas, und jedes Mal rechnete die ganze Seite neu.
   * Eine einzelne Änderung kommt sofort an, ein Schwall höchstens viermal je Sekunde – der letzte Stand immer.
   * Auslöser von Momenten warten nie: Eine Klingel ist oft kürzer an als die Viertelsekunde.
   */
  protected shouldUpdate(changed: PropertyValues): boolean {
    const old = changed.get("hass") as Hass | undefined;
    if (changed.size === 1 && old && this.disp && !this.config?.events.some((ev) => triggersOf(ev).some((id) => old.states[id]?.state !== this.hass?.states[id]?.state))) {
      const wait = this.hassAt + HASS_EVERY_MS - Date.now();
      if (wait > 0) {
        this.hassTimer ??= window.setTimeout(() => {
          this.hassTimer = undefined;
          this.requestUpdate();
        }, wait);
        return false;
      }
    }
    this.hassAt = Date.now();
    return true;
  }

  protected updated(): void {
    // Ausgehängt (HA baut die Ansicht neu auf) – sonst meldet sich die alte hier wieder an und läuft unsichtbar weiter
    if (!this.isConnected) return;
    if (this.hass)
      this.stopConfig ??= keepLive<{ config: AmbiframeConfig }>(
        this.hass,
        (msg) => {
          // Nach Wiederverbinden (HA-Neustart) kommt dieselbe Konfiguration erneut – dann einfach weiterlaufen
          const text = JSON.stringify(msg.config);
          if (text !== this.configText) {
            this.configText = text;
            this.config = msg.config;
          }
          const id = this.resolveDisplay(msg.config);
          if (id !== this.displayId) this.displayId = id;
          if (this.autoSafe === "Ambiframe nicht erreichbar") this.leaveSafe();
        },
        { type: "ambiframe/config/subscribe" },
        (err) => {
          console.warn("Ambiframe nicht erreichbar:", err.message ?? err);
          // Ohne Konfiguration nur Uhr und Wetter; mit Konfiguration (HA startet gerade neu) läuft die Anzeige weiter
          if (!this.config) this.enterSafe("Ambiframe nicht erreichbar", 60e3);
        },
      );
    if (this.hass && this.displayId !== this.connectedTo) this.connectDisplay();
    this.disp?.setPaused(this.paused);
    this.disp?.setGuest(this.guest);
    this.disp?.setKids(this.kids);
    if (this.disp) this.disp.pin.length = this.pin;
    this.firePending();
  }

  private firePending(): void {
    const ev = this.pendingEvent && this.config?.events.find((e) => e.id === this.pendingEvent);
    if (!this.disp || !ev) return;
    this.pendingEvent = "";
    this.disp.fire(ev);
  }

  private connectDisplay(): void {
    this.disconnectDisplay();
    const id = this.displayId;
    this.connectedTo = id;
    if (!this.hass || !id) return;
    const msg = {
      type: "ambiframe/display/connect",
      display_id: id,
      client_id: CLIENT_ID,
      name: this.streamMode ? t("Videostream") : deviceName(),
      version: VERSION,
      fully: fullyDeviceId(),
      origin: location.origin,
    };
    const settings = fullySettings();
    const connect = (m: Record<string, unknown>) => keepLive<Command>(this.hass!, (cmd) => this.onCommand(cmd), m, (err) => {
      // Älterer Server (Update eingespielt, HA noch nicht neu gestartet) kennt „fully_settings“ nicht
      if (!("fully_settings" in m) || err.code !== "invalid_format") return;
      this.stopDisplay?.();
      this.stopDisplay = connect(msg);
    });
    this.stopDisplay = connect(settings ? { ...msg, fully_settings: settings } : msg);
    this.heartbeat = window.setInterval(() => void this.report(), HEARTBEAT_MS);
  }

  private disconnectDisplay(): void {
    clearInterval(this.heartbeat);
    this.stopDisplay?.();
    this.stopDisplay = undefined;
    this.connectedTo = "";
  }

  /** Zählt hoch, wenn die Anzeige frisch aufgebaut werden soll */
  private mountGen = 0;

  /**
   * HA kennt dieses Display nicht mehr (Integration neu geladen, die Verbindung steht noch): neu anmelden und die Anzeige
   * frisch aufbauen, damit auch Kacheln neu fragen, deren Abruf beim Start von HA scheiterte.
   */
  private reconnect(): void {
    if (this.disp?.busy) return; // Klingel oder Bedienung läuft – der nächste Herzschlag versucht es wieder
    this.disconnectDisplay();
    this.mountGen++;
    this.requestUpdate();
  }

  /** Herzschlag: aktuelle Seite und ob der Bildschirm aus ist; die Antwort enthält die installierte Version. */
  private async report(): Promise<void> {
    if (!this.hass || !this.connectedTo) return;
    const msg = {
      type: "ambiframe/display/report",
      display_id: this.connectedTo,
      client_id: CLIENT_ID,
      page: this.disp?.currentPageId ?? null,
      hidden: document.hidden,
      version: VERSION,
      safe: this.safeReason || null,
    };
    try {
      let res: { version?: string; known?: boolean } | undefined;
      try {
        // „Warum diese Seite?“ reist im Gerätezustand mit – die Zustand-Seite im Studio zeigt es
        res = await this.hass.callWS<{ version?: string; known?: boolean }>({ ...msg, health: { ...(await deviceHealth()), saver: !!this.disp?.ctx?.saver, why: this.disp?.explain(), ...(this.inCard && { card: true }) } });
      } catch {
        // Älterer Server (z. B. nach Update noch nicht neu gestartet) kennt „health“ nicht – der Herzschlag muss trotzdem ankommen
        res = await this.hass.callWS<{ version?: string; known?: boolean }>(msg);
      }
      this.checkVersion(res?.version);
      if (res?.known === false) this.reconnect();
    } catch {
      /* nächster Versuch beim nächsten Herzschlag */
    }
  }

  private onPage = (): void => void this.report();
  private onVisibility = (): void => void this.report();
  /** Am Display erledigt → HA sagt es den anderen Geräten (ältere Fassung ohne den Befehl: bleibt hier) */
  private onDone = (e: Event): void => {
    if (this.connectedTo) void this.hass?.callWS({ type: "ambiframe/display/done", display_id: this.connectedTo, client_id: CLIENT_ID, ids: (e as CustomEvent<string[]>).detail.slice(0, 50) }).catch(() => undefined);
  };

  private onCommand(cmd: Command): void {
    const disp = this.disp;
    switch (cmd.command) {
      case "hello":
        this.offlineSince = 0; // heal schaut nur jede Minute nach – ein kurzer Abriss genau dann ist kein langer Ausfall
        this.forcedSafe = !!(cmd as { safe?: boolean }).safe;
        this.paused = !!cmd.paused;
        disp?.setPaused(this.paused);
        this.guest = !!cmd.guest;
        disp?.setGuest(this.guest);
        this.kids = !!cmd.kids;
        disp?.setKids(this.kids);
        this.pin = cmd.pin ?? 0;
        if (disp) disp.pin.length = this.pin;
        this.checkVersion(cmd.version);
        void this.report();
        break;
      case "guest":
        this.guest = cmd.on;
        disp?.setGuest(cmd.on);
        break;
      case "kids":
        this.kids = cmd.on;
        disp?.setKids(cmd.on);
        break;
      case "pin":
        this.pin = cmd.length;
        if (disp) disp.pin.length = cmd.length;
        break;
      case "photo":
        disp?.photoHidden(cmd.id, cmd.hidden);
        break;
      case "show_page":
        disp?.showPage(cmd.page, cmd.voice);
        break;
      case "next":
        disp?.next();
        break;
      case "pause":
      case "resume":
        this.paused = cmd.command === "pause";
        disp?.setPaused(this.paused);
        break;
      case "reload":
        this.reloadWhenIdle(t("Neu laden aus dem Studio angefordert"));
        break;
      case "event":
        // Aus dem Dashboard geholt (Bildschirmschoner-Modus) → auslösendes Ereignis zeigen, sobald die Anzeige steht
        this.pendingEvent = cmd.id;
        this.firePending();
        break;
      case "test":
        disp?.testEvent(cmd.event);
        break;
      case "notify":
        // Benachrichtigung aus HA (notify.ambiframe_*, ambiframe.notify)
        disp?.showMessage(cmd);
        break;
      case "done":
        disp?.doneElsewhere(cmd.ids);
        break;
      case "safe":
        this.forcedSafe = cmd.on;
        if (!cmd.on) this.leaveSafe();
        void this.report();
        break;
    }
  }

  /** Neue Ambiframe-Version installiert → einmal neu laden (keine Endlosschleife, falls der Cache hängt). */
  private checkVersion(server?: string): void {
    if (!server || server === VERSION || server === this.wanted) return;
    try {
      if (sessionStorage.getItem("ambiframe-reloaded-for") === server) return;
    } catch {
      /* ohne Speicher trotzdem versuchen */
    }
    this.wanted = server;
    this.reloadWhenIdle();
  }

  /** Neue Version, auf die dieses Display gerade wartet */
  private wanted = "";

  private reloadNow(reason: string): void {
    try {
      if (this.wanted) sessionStorage.setItem("ambiframe-reloaded-for", this.wanted);
    } catch {
      /* privates Fenster */
    }
    markReload(reason);
    location.reload();
  }

  /**
   * Verbunden und fertig gestartet? Mitten im Neustart von HA bliebe das iPad auf einer halb geladenen Seite stehen.
   * Länger als eine Minute ohne Verbindung: Dann ist das Neuladen gerade die Rettung (heal), es muss nur HA antworten.
   */
  private get haReady(): boolean {
    const { connection, config } = this.hass ?? {};
    if ((connection as { connected?: boolean } | undefined)?.connected === false) return !!this.offlineSince && Date.now() - this.offlineSince > 60e3;
    return (config?.state ?? "RUNNING") === "RUNNING";
  }

  /** Nicht mitten in Klingel, Kamera oder Bedienung neu laden – und nie bei ausgeschaltetem Bildschirm */
  private reloadWhenIdle(reason = t("Neue Version installiert")): void {
    clearTimeout(this.reloadTimer);
    const allowed = this.autoReload ?? this.config?.displays.find((d) => d.id === this.displayId)?.card_reload === true;
    if (this.inCard && !allowed) {
      this.reloadOffer = reason;
      return;
    }
    // Im Videostream (Puppet) ist die Seite nie „sichtbar“ – dort gleich neu laden
    if (document.hidden && !this.streamMode) {
      // Android lässt eine neu geladene Seite bei aus­geschaltetem Bildschirm nicht anlaufen – erst wenn er wieder an ist
      const onVisible = () => {
        if (document.hidden) return;
        document.removeEventListener("visibilitychange", onVisible);
        this.reloadWhenIdle(reason);
      };
      document.addEventListener("visibilitychange", onVisible);
      return;
    }
    const later = () => (this.reloadTimer = window.setTimeout(() => this.reloadWhenIdle(reason), 10e3));
    if (this.disp?.busy || !this.haReady) return void later();
    // HA liefert das Bundle ohne Cache-Vorgabe – erst frisch holen, sonst lädt der Browser evtl. die alte Fassung neu
    const fresh = fetch(import.meta.url, { cache: "reload" }).catch(() => undefined);
    const timeout = new Promise((r) => setTimeout(r, 8000));
    void Promise.race([fresh, timeout]).then(async () => {
      const up = await serverUp();
      if (!this.isConnected) return;
      if (up && this.haReady) this.reloadNow(reason);
      else later();
    });
  }

  /** Wetter für den Notfallmodus: das erste Wetter-Widget der Konfiguration, sonst irgendeins */
  private get safeWeather(): string {
    for (const page of this.config?.pages ?? []) {
      const w = page.widgets?.find((x) => x.type === "weather" && x.options?.entity);
      if (w) return String(w.options.entity);
    }
    return "";
  }

  render() {
    if (this.config && !this.displayId) this.waitForPair();
    setLang(resolveLang(effectiveConfig(this.config, this.displayId)?.design.language, this.hass?.language));
    if (this.safeReason) return html`<af-safe .hass=${this.hass} .reason=${this.safeReason} .weather=${this.safeWeather}></af-safe>`;
    if (this.error) return html`<div class="error">${this.error}</div>`;
    if (this.config && !this.displayId) {
      return html`<div class="pick">
        <h1>${t("Welches Display ist das?")}</h1>
        <p>${t("Die Wahl wird auf diesem Gerät gespeichert.")}</p>
        <div class="list">${this.config.displays.map((d) => html`<button @click=${() => this.choose(d.id)}>${d.name}</button>`)}</div>
        <p>${t("Oder im Studio unter „Gerät verbinden“ diesen Code eingeben:")}</p>
        <div class="code">${this.pairCode}</div>
      </div>`;
    }
    return html`${this.hint ? html`<div class="hint">${t("Einmal tippen für Vollbild")}</div>` : nothing}
      ${this.reloadOffer
        ? html`<div class="reload-offer" role="status">
            <span>${this.reloadOffer} – ${t("Ambiframe sollte neu geladen werden.")}</span>
            <button @click=${() => this.reloadNow(t("Am Gerät neu geladen"))}>${t("Neu laden")}</button>
            <button class="later" @click=${() => (this.reloadOffer = "")}>${t("Später")}</button>
          </div>`
        : nothing}
      ${keyed(this.mountGen, html`<af-display .hass=${this.hass} .config=${this.config} display-id=${this.displayId} ?stream-mode=${this.streamMode} ?in-card=${this.inCard}></af-display>`)}`;
  }
}

define("ambiframe-display-panel", AmbiframeDisplayPanel);
