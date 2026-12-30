// Der Bildschirm selbst: aus, wenn alle unterwegs sind · ruhen, wenn niemand davor steht · Helligkeit nach dem Licht im Raum
import type { ReactiveController } from "lit";
import type { AfDisplay } from "./display";
import { isPresent, luxLevel } from "./presence";

export class ScreenState implements ReactiveController {
  private screenOff = false;
  /** Zuletzt jemand da (ms) */
  lastPresent = Date.now();
  blindUntil = 0;
  /** Fully: gestellte Helligkeit und die von vorher */
  private hwLevel?: number;
  private fullyBefore?: number;

  constructor(private readonly d: AfDisplay) {
    d.addController(this);
  }

  hostConnected(): void {
    this.d.addEventListener("pointerdown", this.onTouchWake);
  }

  hostDisconnected(): void {
    this.d.removeEventListener("pointerdown", this.onTouchWake);
  }

  /**
   * Bildschirm aus, solange alle unter screen_off.away unterwegs sind – außer während Klingel, Bild-im-Bild oder
   * einer eingeblendeten Seite. Unbekannte Zustände zählen nicht als weg, damit der Bildschirm nicht grundlos ausgeht.
   */
  wantsOff(): boolean {
    const away = this.d.display?.screen_off?.away ?? [];
    const gone = (id: string) => !["home", "unknown", "unavailable", undefined].includes(this.d.hass?.states[id]?.state);
    const allAway = away.length > 0 && away.every(gone);
    const restOff = this.d.resting && this.d.display?.presence?.idle === "off";
    return !this.d.preview && !this.d.streamMode && (allAway || restOff) && !this.d.alarm && !this.d.pip && !this.d.takeover;
  }

  updateOff(): void {
    const want = this.wantsOff();
    if (want === this.screenOff) return;
    this.screenOff = want;
    this.d.toggleAttribute("asleep", want);
    const f = (window as unknown as { fully?: { turnScreenOff?: (keepAlive?: boolean) => void; turnScreenOn?: () => void } }).fully;
    try {
      if (want) f?.turnScreenOff?.(true);
      else f?.turnScreenOn?.();
    } catch {
      /* ältere Fully-Version – dann bleibt nur die schwarze Fläche */
    }
  }

  /**
   * Anwesenheit (display.presence): ist `idle_after` Minuten niemand davor, ruht das Display – auf Wunsch abgedunkelt, aus oder
   * mit Ruheseite. Kommt jemand, wacht es auf und zeigt auf Wunsch einmal die Aufwach-Seite.
   */
  updatePresence(now = Date.now()): void {
    const p = this.d.display?.presence;
    if (!p?.entities?.length || this.d.preview || this.d.streamMode) {
      if (this.d.resting) this.setResting(false);
      return;
    }
    if (isPresent(this.d.hass, p.entities)) {
      this.lastPresent = now;
      if (!this.d.resting) return;
      this.setResting(false);
      const page = this.d.pageById(p.wake_page);
      if (page && this.d.pageAllowed(page) && this.d.started && !this.d.night && !this.d.fixedPage && !this.d.takeover)
        this.d.openTakeover({ id: "__wake", kind: "page", enabled: true, title: "", where: "", page: page.id, duration: p.wake_seconds ?? 30 }, true);
    } else if (!this.d.resting && now - this.lastPresent > (p.idle_after ?? 10) * 60e3) this.setResting(true);
  }

  private setResting(on: boolean): void {
    this.d.resting = on;
    // Ruheseite: die Wiedergabeliste macht Platz wie bei der Nachtseite
    if (this.d.display?.presence?.idle === "page" && this.d.started) this.d.restart();
  }

  /** Ein Moment (mit presence.wake_touch auch eine Berührung) weckt ein ruhendes Display und zählt als „jemand da“ */
  wakeUp(): void {
    this.lastPresent = Date.now();
    if (this.d.resting) this.setResting(false);
  }

  /** Auf schwarzem Bildschirm sieht man nicht, was man trifft: der Tipp weckt nur, sein Klick löst nichts aus */
  onTouchWake = (): void => {
    if (!this.d.display?.presence?.wake_touch) return;
    if (this.screenOff) this.blindUntil = Date.now() + 1000;
    this.wakeUp();
  };

  /**
   * Helligkeit nach Raumlicht (display.brightness): erst ab spürbarem Unterschied (kein Flackern), weich überblendet.
   * Mit „hardware“ stellt Fully die Bildschirmhelligkeit; ausgeschaltet kommt deren alter Wert zurück.
   */
  updateLevel(): void {
    const b = this.d.display?.brightness;
    const lux = b?.entity ? parseFloat(this.d.hass?.states[b.entity]?.state ?? "") : NaN;
    const want = !this.d.preview && Number.isFinite(lux) ? luxLevel(lux, b) : 1;
    if (Math.abs(want - this.d.level) >= 0.05 || ((want === 1 || want === (b?.min ?? 20) / 100) && want !== this.d.level)) this.d.level = want;
    const f = (window as unknown as { fully?: { setScreenBrightness?: (v: number) => void; getScreenBrightness?: () => number } }).fully;
    if (!f?.setScreenBrightness) return;
    try {
      if (b?.hardware && Number.isFinite(lux) && !this.d.preview) {
        this.fullyBefore ??= Number(f.getScreenBrightness?.());
        const hw = Math.round(this.d.level * 255);
        if (hw !== this.hwLevel) f.setScreenBrightness(hw);
        this.hwLevel = hw;
      } else if (this.fullyBefore !== undefined) {
        if (Number.isFinite(this.fullyBefore)) f.setScreenBrightness(this.fullyBefore);
        this.fullyBefore = this.hwLevel = undefined;
      }
    } catch {
      /* ältere Fully-Version – dann bleibt das Abdunkeln */
    }
  }

  /** Abdunkeln über allem (0 = aus): Raumlicht (wenn nicht Fully es macht) und Ruhen „abdunkeln“ */
  shade(): number {
    const b = this.d.display?.brightness;
    const hw = !!b?.hardware && this.hwLevel !== undefined;
    const p = this.d.display?.presence;
    const rest = this.d.resting && p?.idle === "dim" ? (p?.dim ?? 25) / 100 : 1;
    return Math.round((1 - Math.min(hw ? 1 : this.d.level, rest)) * 100) / 100;
  }
}
