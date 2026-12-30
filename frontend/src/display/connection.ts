// Verbindung zu Home Assistant: ruhiger Hinweis, wenn sie fehlt, und so lange die letzten guten Werte
import type { ReactiveController } from "lit";
import type { AfDisplay } from "./display";
import type { Hass } from "../types";
import { StaleStates } from "./presence";

export class Connection implements ReactiveController {
  /** Seit wann weg (0 = da), bis wann danach noch die letzten guten Werte gelten */
  since = 0;
  holdUntil = 0;
  stale = new StaleStates();
  private conn?: object;

  constructor(private readonly d: AfDisplay) {
    d.addController(this);
  }

  hostDisconnected(): void {
    this.unwatch();
  }

  private onDown = (): void => {
    if (!this.since) this.since = Date.now();
    this.check();
  };

  private onUp = (): void => {
    if (this.since) this.holdUntil = Date.now() + (this.d.display?.offline?.keep ?? 10) * 60e3;
    this.since = 0;
    this.check();
  };

  /** Hinweis nach `after` s, danach `keep` min letzte gute Werte (HA startet neu) */
  watch(): void {
    type Conn = { addEventListener?: (e: string, cb: () => void) => void; removeEventListener?: (e: string, cb: () => void) => void; connected?: boolean };
    const conn = this.d.hass?.connection as unknown as Conn | undefined;
    if (!conn?.addEventListener || conn === this.conn) return;
    this.unwatch();
    this.conn = conn;
    conn.addEventListener("disconnected", this.onDown);
    conn.addEventListener("ready", this.onUp);
    if (conn.connected === false) this.onDown();
  }

  private unwatch(): void {
    const old = this.conn as { removeEventListener?: (e: string, cb: () => void) => void } | undefined;
    old?.removeEventListener?.("disconnected", this.onDown);
    old?.removeEventListener?.("ready", this.onUp);
    this.conn = undefined;
  }

  check(now = Date.now()): void {
    const o = this.d.display?.offline;
    const show = !this.d.preview && !!this.since && (o?.look ?? "calm") !== "none" && now - this.since >= (o?.after ?? 15) * 1000;
    if (show !== this.d.offlineShown) this.d.offlineShown = show;
    if (this.holdUntil && now > this.holdUntil) {
      this.holdUntil = 0;
      this.d.requestUpdate();
    }
  }

  /** Für die Kacheln: ohne Verbindung und kurz danach die letzten guten Werte statt „nicht verfügbar“ */
  get hass(): Hass | undefined {
    return this.since || this.holdUntil > Date.now() ? this.stale.patch(this.d.hass) : this.d.hass;
  }
}
