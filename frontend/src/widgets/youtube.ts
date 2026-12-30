/**
 * YouTube im offiziellen, eingebetteten Player. Startet stumm von selbst; das Vorschaubild steht, bis das Video wirklich läuft.
 * Startet es nicht (angekündigt, Einbetten gesperrt, „Bestätige, dass du kein Bot bist“), kommt das nächste Video an die Reihe,
 * am Ende bleibt das Vorschaubild; in der Schleife geht es nach einer Pause von vorn los. Nach außen wie ein <video>: paused, play(), pause(), Ereignisse „ended“, „error“, „timeupdate“.
 */
import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { logHealth } from "../display/health";
import { t } from "../i18n";
import { define } from "./base";

const HOST = "https://www.youtube-nocookie.com";
/** HA verschickt keine Herkunftsadresse („Referrer-Policy: no-referrer“) – ohne sie zeigt YouTube nur „Fehler 153“ */
export const YOUTUBE_REFERRER = "strict-origin-when-cross-origin";
/** So lange darf ein Video zum Starten brauchen */
const START_MS = 15e3;
/**
 * iPad, iPhone und Safari: Livestreams bleiben beim Start oft beim Laden hängen oder gelten sofort als beendet. Ein neuer Anlauf hilft –
 * mit jedem Mal mehr Geduld, damit auch ein langsames Tablet zum Zug kommt.
 */
const LIVE_MS = [5e3, 5e3, 10e3, 15e3];
/** Ging nichts und die Seite steht noch: neuer Player nach dieser Pause, die sich bis auf eine Minute verdoppelt */
const PAUSE_MS = 5e3;
/** Ab dieser Länge geht es beim nächsten Mal dort weiter, wo es aufgehört hat */
const LONG_S = 300;
/** Livestream: ohne Ende */
export const endless = (duration: number): boolean => duration > 4 * 3600;

/** Was die Großansicht zum Abspielen braucht – beides kann play(), pause(), paused und die Ereignisse dazu */
export type ScreenVideo = HTMLVideoElement | AfYoutube;

/** Stelle je Video, solange die Anzeige läuft */
const spots = new Map<string, number>();
/** Schon im Protokoll des Displays vermerkt – je Video einmal, solange die Anzeige läuft */
const told = new Set<string>();
export const spotOf = (key: string): number => spots.get(key) ?? 0;
export const keepSpot = (key: string, at: number, duration: number): void => {
  if (!(duration >= LONG_S) || endless(duration)) return;
  // die letzten Sekunden nicht merken – sonst käme beim nächsten Mal nur noch der Abspann
  if (at > duration - 10) spots.delete(key);
  else spots.set(key, Math.floor(at));
};

export class AfYoutube extends LitElement {
  static properties = {
    ids: { attribute: false },
    loop: { type: Boolean },
    controls: { type: Boolean },
    n: { state: true },
    playing: { state: true },
  };

  /** Video-IDs, die beste zuerst */
  ids: string[] = [];
  loop = false;
  /** Bedienleiste des Players und Antippen erlauben (Großansicht) */
  controls = false;
  /** Ton an, sobald es läuft – nur nach einem Antippen erlaubt */
  sound = false;
  /** Länge in Sekunden, 0 = noch unbekannt */
  duration = 0;
  /** Welches Video gerade versucht wird; ids.length = keines ging */
  private n = 0;
  private playing = false;
  /** Zustand des Players: -2 = hat sich noch nicht gemeldet, -1 = nicht gestartet, 0 = zu Ende, 1 = läuft, 2 = angehalten, 3 = lädt */
  private state = -2;
  private at = 0;
  private live = false;
  /** Wievielter Anlauf bei einem Livestream */
  private tries = 0;
  /** Wie oft schon alles vergeblich war */
  private rounds = 0;
  /** Fehlernummer des Players, z. B. 150 = Einbetten gesperrt */
  private code?: number;
  private loudAt = 0;
  private timer?: number;

  get paused(): boolean {
    return this.state !== 1 && this.state !== 3;
  }

  connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener("message", this.onMessage);
    if (this.hasUpdated) this.begin(0);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("message", this.onMessage);
    clearTimeout(this.timer);
  }

  protected willUpdate(changed: PropertyValues): void {
    if (!changed.has("ids")) return;
    // Alle zehn Minuten kommt die Liste noch einmal: Was läuft, läuft zu Ende – auch wenn der Kanal inzwischen Neues hat
    const now = this.playing ? this.ids.indexOf((changed.get("ids") as string[] | undefined)?.[this.n] ?? "") : -1;
    if (now >= 0) this.n = now;
    else this.begin(0);
  }

  play(): void {
    this.command("playVideo");
  }

  pause(): void {
    this.command("pauseVideo");
  }

  private get frame(): HTMLIFrameElement | null {
    return this.renderRoot.querySelector("iframe");
  }

  private command(func: string, args: unknown[] = []): void {
    this.frame?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), HOST);
  }

  private begin(n: number): void {
    clearTimeout(this.timer);
    this.n = n;
    this.playing = this.live = false;
    if (n >= this.ids.length && this.ids.length) {
      const id = this.ids[0];
      // An der Wand sieht man nur das Vorschaubild – der Grund steht im Studio unter „Zustand“. Bei ausgeschaltetem Bildschirm startet nie etwas.
      if (!document.hidden && !told.has(id)) {
        told.add(id);
        logHealth("error", t("YouTube-Video {id} startet nicht (Code {code})", { id, code: this.code ?? `S${this.state}` }));
      }
      this.dispatchEvent(new Event("error"));
      // Mit Fehlernummer (gelöscht, Einbetten gesperrt) hilft kein neuer Anlauf
      if (this.loop && !this.code) this.timer = window.setTimeout(() => this.begin(0), Math.min(PAUSE_MS * 2 ** this.rounds++, 60e3));
    }
    this.state = -2;
    this.code = undefined;
    this.duration = this.at = this.tries = 0;
    if (n < this.ids.length) this.timer = window.setTimeout(this.skip, START_MS);
  }

  private skip = (): void => this.begin(this.n + 1);

  private awaitLive(): void {
    clearTimeout(this.timer);
    this.timer = window.setTimeout(this.again, LIVE_MS[this.tries]);
  }

  private again = (): void => {
    if (++this.tries < LIVE_MS.length) this.reload();
    else this.skip();
  };

  private reload(): void {
    this.command("loadVideoById", [this.ids[this.n]]);
    this.awaitLive();
  }

  /** Der Player meldet sich erst, wenn man ihn darum bittet */
  private listen = (): void => this.frame?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), HOST);

  private onMessage = (e: MessageEvent): void => {
    if (e.origin !== HOST || !this.frame || e.source !== this.frame.contentWindow) return;
    let msg: { event?: string; info?: { playerState?: number; duration?: number; currentTime?: number; videoData?: { isLive?: boolean } } | number | null };
    try {
      msg = JSON.parse(String(e.data));
    } catch {
      return;
    }
    if (msg.event === "onError") {
      this.code = Number(msg.info);
      return this.skip();
    }
    const info = msg.info;
    if (!info || typeof info !== "object") return;
    // Bei Livestreams meldet YouTube als Länge, wie lange er schon läuft
    if (info.videoData) {
      if (info.videoData.isLive && !this.live && !this.playing) this.awaitLive();
      this.live = !!info.videoData.isLive;
    }
    if (info.duration || this.live) this.duration = this.live ? Infinity : info.duration!;
    if (info.currentTime !== undefined) {
      this.at = info.currentTime;
      if (this.playing) {
        keepSpot(this.ids[this.n], this.at, this.duration);
        this.dispatchEvent(new Event("timeupdate"));
      }
    }
    if (info.playerState === undefined || info.playerState === this.state) return;
    this.state = info.playerState;
    if (this.state === 1) {
      clearTimeout(this.timer);
      this.playing = true;
      this.rounds = 0;
      if (this.sound && !this.loudAt) {
        this.loudAt = Date.now();
        this.command("unMute");
      }
      this.dispatchEvent(new Event("play"));
    } else if (this.state === 2) {
      // iPad: ohne Antippen im Player selbst hält er beim Einschalten des Tons an – dann lieber stumm weiter
      if (this.loudAt && Date.now() - this.loudAt < 2000) {
        this.command("mute");
        return this.play();
      }
      this.dispatchEvent(new Event("pause"));
    }
    if (this.state === 0 && this.live && !this.playing) return this.again(); // „zu Ende“, bevor es losging
    if (this.state === 0 && this.playing) {
      if (!this.loop) this.dispatchEvent(new Event("ended"));
      else if (this.n) this.begin(0); // inzwischen gibt es ein neueres
      else if (this.live) {
        // Abgerissen: Zurückspulen gibt es hier nicht, der Stream muss neu geladen werden
        this.playing = false;
        this.tries = 0;
        this.reload();
      } else {
        this.command("seekTo", [0, true]);
        this.play();
      }
    }
  };

  render() {
    const id = this.ids[this.n];
    const poster = id ?? this.ids[0];
    const start = id ? spotOf(id) : 0;
    const src = `${HOST}/embed/${id}?autoplay=1&mute=1&controls=${this.controls ? 1 : 0}&playsinline=1&rel=0&iv_load_policy=3&enablejsapi=1${start ? `&start=${start}` : ""}`;
    return html`${poster && !this.playing ? html`<img src="https://i.ytimg.com/vi/${poster}/hqdefault.jpg" alt="" />` : nothing}
      ${id
        ? keyed(id, html`<iframe class=${this.playing ? "on" : ""} src=${this.srcOnce(id, src)} referrerpolicy=${YOUTUBE_REFERRER} allow="autoplay; encrypted-media; picture-in-picture" title="YouTube" tabindex=${this.controls ? 0 : -1} @load=${this.listen}></iframe>`)
        : nothing}`;
  }

  /** Adresse je Video nur einmal bilden: Die gemerkte Stelle wandert weiter, der Player soll deshalb nicht neu laden */
  private srcOnce(id: string, src: string): string {
    if (this.srcOf?.id !== id) this.srcOf = { id, src };
    return this.srcOf.src;
  }
  private srcOf?: { id: string; src: string };

  static styles = css`
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      background: #000;
    }
    img,
    iframe {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 0;
      object-fit: cover;
    }
    /* Auf der Kachel gehört jede Berührung der Anzeige: blättern, lange drücken, groß öffnen */
    iframe {
      opacity: 0;
      pointer-events: none;
    }
    iframe.on {
      opacity: 1;
    }
    :host([controls]) iframe.on {
      pointer-events: auto;
    }
  `;
}
define("af-youtube", AfYoutube);
