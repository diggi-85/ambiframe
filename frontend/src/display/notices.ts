// Mitteilungszentrale: was auf den Displays erschienen ist, zum Nachlesen – samt Glocke mit der Zahl der neuen.
// HA führt die Liste für alle Displays gemeinsam; ohne den Befehl (ältere Fassung) reicht der Gerätespeicher.
// Ein Controller des Displays wie das Dock – das DOM bleibt im Shadow-Root des Displays.
import { css, html, nothing, type ReactiveController, type ReactiveControllerHost } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { locale, t } from "../i18n";
import { anyIcon } from "../icons";
import { keepLive } from "../live";
import type { DisplayConfig, EventConfig, Hass } from "../types";
import { fmtTime, mergeHistory, readHistory, readLocal, writeLocal, type HistoryEntry } from "../util";

/** Was die Mitteilungszentrale vom Display wissen muss – jedes Mal frisch gelesen */
export interface NoticeEnv {
  hass?: Hass;
  display?: DisplayConfig;
  preview: boolean;
  /** Klingel oder Nacht: keine Glocke */
  covered: boolean;
}

const groupOf = (h: HistoryEntry) => (h.kind === "alarm" ? "door" : h.kind === "live" ? "camera" : "info");

export class NoticeCenter implements ReactiveController {
  open = false;
  private entries: HistoryEntry[] = [];
  /** Für welches Display der Gerätespeicher schon gelesen ist */
  private loadedFor = "";
  private filter: "all" | "door" | "camera" | "info" = "all";
  private closeTimer?: number;
  /** „Verlauf leeren“ fragt am selben Knopf nach – fünf Sekunden lang */
  private clearAsk = false;
  private clearTimer?: number;
  private stop?: () => void;
  /** true, sobald HA die gemeinsame Liste geschickt hat – dann meldet das Display nur noch an HA */
  private shared = false;
  /** Am Display gesehen und geschlossen – zählt nicht mehr als neu (gilt bis zum Neuladen) */
  private acked = new Map<string, number>();

  constructor(
    private readonly host: ReactiveControllerHost,
    private readonly env: () => NoticeEnv,
  ) {
    host.addController(this);
  }

  hostDisconnected(): void {
    this.stop?.();
    this.stop = undefined;
    clearTimeout(this.clearTimer);
  }

  private get key(): string {
    return `ambiframe-history-${this.env().display?.id ?? ""}`;
  }

  private get seenKey(): string {
    return `${this.key}-seen`;
  }

  /** Liste von HA abonnieren und in den Gerätespeicher spiegeln */
  subscribe(): void {
    const { hass, display, preview } = this.env();
    if (preview || !display || !hass?.connection?.subscribeMessage) return;
    this.stop ??= keepLive<{ entries: HistoryEntry[]; seen: number }>(
      hass,
      (m) => {
        this.shared = true;
        this.entries = m.entries;
        this.loadedFor = this.key;
        writeLocal(this.key, JSON.stringify(m.entries));
        writeLocal(this.seenKey, String(m.seen));
        this.host.requestUpdate();
      },
      { type: "ambiframe/history/subscribe" },
    );
  }

  /** Bisherige Mitteilungen dieses Displays (überlebt ein Neuladen), nur innerhalb von history_hours */
  load(): HistoryEntry[] {
    if (this.shared || this.loadedFor === this.key) return this.entries;
    this.loadedFor = this.key;
    this.entries = readHistory(this.env().display?.id);
    return this.prune();
  }

  private prune(): HistoryEntry[] {
    const since = Date.now() - (this.env().display?.history_hours ?? 24) * 3600e3;
    // Alarme (Klingel) bleiben immer; von allem anderen die neuesten 100 – Bewegung verdrängt die Klingel nicht mehr
    const minor = this.entries.filter((h) => h.at >= since && h.kind !== "alarm").slice(-100);
    this.entries = this.entries.filter((h) => h.at >= since && (h.kind === "alarm" || minor.includes(h))).slice(-300);
    return this.entries;
  }

  /**
   * Was wirklich neu ist: seit dem letzten Öffnen der Mitteilungszentrale, am Display nicht schon weggetippt
   * und nicht älter als 6 Stunden – ein ruhiges Bild soll nicht tagelang eine Zahl zeigen.
   */
  get unread(): number {
    const seen = Math.max(Number(readLocal(this.seenKey) ?? 0), Date.now() - 6 * 3600e3);
    return this.load().filter((h) => h.at > Math.max(seen, this.acked.get(h.id) ?? 0)).length;
  }

  ack(...events: { id: string }[]): void {
    // etwas Luft: der gemeinsame Verlauf stempelt mit der Uhr von Home Assistant
    for (const ev of events) this.acked.set(ev.id, Date.now() + 5000);
  }

  /** Ereignis in den Verlauf schreiben (nicht in Vorschauen, nicht bei abgeschaltetem Verlauf) */
  remember(ev: EventConfig): void {
    const { hass, display, preview } = this.env();
    if (preview || display?.history === false || ev.history === false) return;
    const title = ev.title || ev.name || ev.chip || ev.id;
    if (this.shared && display) {
      // HA fasst zusammen (auch dieselbe Meldung von mehreren Displays) und schickt allen die neue Liste
      void hass?.callWS({ type: "ambiframe/history/add", display_id: display.id, entry: { id: ev.id, kind: ev.kind, title, icon: ev.icon ?? null, where: ev.where || null } }).catch(() => undefined);
      return;
    }
    this.load();
    const now = Date.now();
    // Derselbe Moment – oder ein anderer mit gleichem Titel (zwei Bewegungsmelder „Bewegung“) – innerhalb von 15 min
    const prev = this.entries.map((h) => h.id === ev.id || (h.title === title && h.kind === ev.kind)).lastIndexOf(true);
    const p = this.entries[prev];
    if (p && now - p.at < 15 * 60e3) {
      // Wiederholung: vorhandene Zeile hochzählen und nach oben holen statt eine neue anzulegen; Orte sammeln
      const where = [...new Set([...(p.where ?? "").split(", "), ev.where ?? ""].filter(Boolean))].join(", ") || undefined;
      this.entries = [...this.entries.filter((_, i) => i !== prev), { ...p, title, where, count: (p.count ?? 1) + 1, first: p.first ?? p.at, at: now }];
    } else this.entries = [...this.entries, { id: ev.id, kind: ev.kind, icon: ev.icon, title, where: ev.where || undefined, at: now }];
    this.prune();
    writeLocal(this.key, JSON.stringify(this.entries));
    this.host.requestUpdate();
  }

  toggle(open: boolean): void {
    clearTimeout(this.closeTimer);
    clearTimeout(this.clearTimer);
    this.clearAsk = false;
    this.open = open;
    this.filter = "all";
    if (open) {
      writeLocal(this.seenKey, String(Date.now()));
      // Gelesen gilt für alle Displays
      if (this.shared) void this.env().hass?.callWS({ type: "ambiframe/history/seen" }).catch(() => undefined);
      this.closeTimer = window.setTimeout(() => this.toggle(false), 60e3);
    }
    this.host.requestUpdate();
  }

  /** Tipp bei offener Liste: leeren, filtern; false = Schließen oder daneben */
  tap(path: HTMLElement[]): boolean {
    const filter = path.find((el) => el.dataset?.hfilter)?.dataset.hfilter;
    if (path.some((el) => el.dataset?.hclear)) this.clear();
    else if (filter) this.filter = filter as typeof this.filter;
    else return !path.some((el) => el.dataset?.hclose) && path.some((el) => el.classList?.contains("hcenter"));
    this.host.requestUpdate();
    return true;
  }

  private clear(): void {
    clearTimeout(this.clearTimer);
    this.clearAsk = !this.clearAsk;
    if (this.clearAsk) {
      this.clearTimer = window.setTimeout(() => ((this.clearAsk = false), this.host.requestUpdate()), 5000);
      return;
    }
    if (this.shared) void this.env().hass?.callWS({ type: "ambiframe/history/clear" }).catch(() => undefined);
    this.entries = [];
    writeLocal(this.key, "[]");
  }

  /** Glocke mit Zahl der neuen Mitteilungen oben links – Antippen öffnet die Mitteilungszentrale */
  renderBadge() {
    const { display, preview, covered } = this.env();
    if (preview || covered || this.open || display?.history === false || display?.history_badge === false) return nothing;
    const n = this.unread;
    // keyed: bei jeder neuen Mitteilung entsteht die Glocke neu – so schwingt sie einmal kurz an
    const pos = display?.history_badge_pos ?? "top-left";
    return n ? keyed(n, html`<button class="hbadge ${pos}" data-history="1" aria-label=${t("Mitteilungen")}>${anyIcon("bell")}<span class="num">${n > 99 ? "99+" : n}</span></button>`) : nothing;
  }

  /** Liste wie die Mitteilungszentrale bei iOS: neueste oben, nach Tagen gruppiert */
  render() {
    if (!this.open) return nothing;
    const all = mergeHistory(this.load());
    const groups = (["door", "camera", "info"] as const).filter((g) => all.some((h) => groupOf(h) === g));
    const list = this.filter === "all" ? all : all.filter((h) => groupOf(h) === this.filter);
    const names = { all: t("Alle"), door: t("Tür"), camera: t("Kameras"), info: t("Hinweise") };
    const day = (at: number) => {
      const d = new Date(at);
      const today = new Date();
      const diff = Math.round((new Date(today.toDateString()).getTime() - new Date(d.toDateString()).getTime()) / 864e5);
      return diff === 0 ? t("Heute") : diff === 1 ? t("Gestern") : d.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" });
    };
    let last = "";
    return html`<div class="hcenter" role="dialog" aria-label=${t("Mitteilungen")}>
      <div class="qhead">
        <span>${t("Mitteilungen")}</span>
        <button class="qclose" data-hclose="1" aria-label=${t("Schließen")}>${anyIcon("close")}</button>
      </div>
      ${groups.length > 1
        ? html`<div class="hfilter">${(["all", ...groups] as const).map((g) => html`<button class=${this.filter === g ? "on" : ""} data-hfilter=${g}>${names[g]}</button>`)}</div>`
        : nothing}
      <div class="hlist">
        ${list.length
          ? list.map((h) => {
              const label = day(h.at);
              const head = label !== last ? html`<div class="hday">${label}</div>` : nothing;
              last = label;
              return html`${head}<div class="hrow">
                  ${anyIcon(h.icon ?? (h.kind === "alarm" ? "bell" : h.kind === "live" ? "cam" : "info"))}
                  <div class="htext"><div>${h.title}${(h.count ?? 1) > 1 ? html` <span class="hcount num">${h.count}×</span>` : nothing}</div>${h.where ? html`<div class="faint">${h.where}</div>` : nothing}</div>
                  <span class="faint num">${h.first ? `${fmtTime(new Date(h.first))}–` : ""}${fmtTime(new Date(h.at))}</span>
                </div>`;
            })
          : html`<div class="hempty">${t("Keine Mitteilungen")}</div>`}
      </div>
      ${all.length ? html`<button data-hclear="1" class=${`hclear ${this.clearAsk ? "ask" : ""}`}>${!this.clearAsk ? t("Verlauf leeren") : this.shared ? t("Für alle Displays leeren?") : t("Wirklich leeren?")}</button>` : nothing}
    </div>`;
  }
}

export const noticeStyles = css`
  .hcenter {
    position: absolute;
    top: 30px;
    right: 40px;
    bottom: 30px;
    z-index: 58;
    width: min(560px, calc(100% - 80px));
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    padding: 18px 20px 20px;
    border-radius: 30px;
    background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, transparent);
    border: 1px solid var(--af-line);
    box-shadow: var(--af-shadow);
    backdrop-filter: blur(28px) saturate(1.2);
    -webkit-backdrop-filter: blur(28px) saturate(1.2);
    animation: pip-in 0.5s var(--af-ease) backwards;
  }
  .hlist {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
  }
  .hday {
    margin: 14px 4px 6px;
    font-size: calc(14px * var(--af-fs, 1));
    letter-spacing: var(--af-label-track, 0.12em);
    text-transform: var(--af-label-case, uppercase);
    color: var(--af-ink-3);
  }
  .hrow {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 12px 14px;
    margin-bottom: 8px;
    border-radius: 18px;
    background: var(--af-chip);
    border: 1px solid var(--af-line);
    font-size: calc(18px * var(--af-fs, 1));
  }
  .hrow .ic {
    font-size: 24px;
    color: var(--af-accent);
  }
  .htext {
    flex: 1;
    min-width: 0;
  }
  .htext .faint {
    font-size: 0.8em;
  }
  .hempty {
    padding: 40px 0;
    text-align: center;
    color: var(--af-ink-3);
  }
  .hbadge {
    position: absolute;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 5px 12px 5px 10px;
    border: 0;
    border-radius: 999px;
    background: var(--af-chip);
    color: var(--af-ink);
    font: 600 17px / 1 var(--af-sans);
    -webkit-backdrop-filter: blur(16px);
    backdrop-filter: blur(16px);
  }
  /* oben im Rand, damit Seitentitel und Uhr frei bleiben */
  .hbadge.top-left {
    top: 4px;
    left: 40px;
  }
  .hbadge.top-right {
    top: 4px;
    right: 40px;
  }
  .hbadge.bottom-left {
    bottom: 70px;
    left: 40px;
  }
  .hbadge.bottom-right {
    bottom: 70px;
    right: 40px;
  }
  .hbadge .ic {
    width: 20px;
    height: 20px;
    transform-origin: 50% 10%;
    animation: af-bell 1.4s ease-in-out 0.3s 2;
  }
  .hbadge {
    animation: af-bell-in 0.4s ease-out;
  }
  @keyframes af-bell {
    0%, 60%, 100% { transform: rotate(0); }
    10% { transform: rotate(14deg); }
    20% { transform: rotate(-12deg); }
    30% { transform: rotate(8deg); }
    40% { transform: rotate(-5deg); }
    50% { transform: rotate(2deg); }
  }
  @keyframes af-bell-in {
    from { opacity: 0; transform: scale(0.85); }
  }
  @media (prefers-reduced-motion: reduce) {
    .hbadge,
    .hbadge .ic {
      animation: none;
    }
  }
  .hfilter {
    display: flex;
    gap: 8px;
    padding: 0 4px 10px;
    flex-wrap: wrap;
  }
  .hfilter button {
    border: 1px solid var(--af-line);
    background: none;
    color: var(--af-ink-2);
    border-radius: 999px;
    padding: 6px 14px;
    font: 500 15px / 1 var(--af-sans);
  }
  .hfilter button.on {
    background: var(--af-accent);
    border-color: var(--af-accent);
    color: #fff;
  }
  .hcount {
    color: var(--af-ink-2);
    font-weight: 600;
  }
  .hcenter .hclear,
  .hcenter .qclose {
    font: inherit;
    color: var(--af-ink);
    background: var(--af-surface, transparent);
    border: 1px solid var(--af-line);
    border-radius: 999px;
    cursor: pointer;
  }
  .hcenter .hclear {
    margin-top: 12px;
    padding: 10px;
  }
`;
