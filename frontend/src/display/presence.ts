/**
 * Haus-Logik der Displays ohne DOM: Anwesenheit, Helligkeit nach Raumlicht, Momente über mehrere Displays verteilen
 * und letzte gute Werte, solange Home Assistant (neu) startet.
 */
import type { AmbiframeConfig, DisplayConfig, EventConfig, Hass, HassEntity } from "../types";

/** Unbekannt zählt als „jemand da“ – lieber einmal zu oft wach als grundlos dunkel (wie screen_off) */
const PRESENT = new Set(["on", "home", "detected", "occupied", "unknown", "unavailable"]);

export const isPresent = (hass: Hass | undefined, ids: string[] = []): boolean =>
  ids.some((id) => {
    const s = hass?.states[id]?.state;
    if (s === undefined) return false;
    const n = Number(s);
    return PRESENT.has(s) || (s !== "" && Number.isFinite(n) && n > 0);
  });

/**
 * Helligkeit 0–1 aus dem Raumlicht: logarithmisch zwischen „dunkel bis“ und „hell ab“ (Lux), begrenzt auf min/max %.
 * Logarithmisch, weil das Auge so empfindet – zwischen 5 und 50 lx ändert sich so viel wie zwischen 50 und 500 lx.
 */
export const luxLevel = (lux: number, o: NonNullable<DisplayConfig["brightness"]> = {}): number => {
  const min = (o.min ?? 20) / 100;
  const max = Math.max(min, (o.max ?? 100) / 100);
  const dark = Math.max(0.1, o.dark_lux ?? 5);
  const bright = Math.max(dark * 1.01, o.bright_lux ?? 300);
  const x = (Math.log(Math.max(lux, 0.1)) - Math.log(dark)) / (Math.log(bright) - Math.log(dark));
  return Math.round((min + (max - min) * Math.min(1, Math.max(0, x))) * 100) / 100;
};

/** Größter Abstand bei „nacheinander“: so bleibt es in der Mitteilungszentrale ein Eintrag (HA fasst 60 s zusammen) */
export const WAVE_MAX_S = 55;

/**
 * Moment über mehrere Displays: Verzögerung in s für dieses Display, null = hier nicht zeigen.
 * present: nur dort, wo gerade jemand ist – ist nirgends jemand (oder hat kein Display Melder), überall.
 * wave: nacheinander in der Reihenfolge der Displays.
 */
export const spreadDelay = (config: AmbiframeConfig | undefined, displayId: string | undefined, ev: EventConfig, hass: Hass | undefined): number | null => {
  const mode = ev.target ?? "all";
  if (mode === "all" || !config || !displayId) return 0;
  const notify = ev.id.startsWith("notify-");
  const targets = config.displays.filter(
    (d) => (!ev.displays?.length || ev.displays.includes(d.id)) && (notify || d.events === "all" || d.events.includes(ev.id)),
  );
  const me = targets.findIndex((d) => d.id === displayId);
  if (me < 0) return 0;
  if (mode === "wave") return Math.min(me * (ev.wave_delay ?? 6), WAVE_MAX_S);
  const here = (d: DisplayConfig) => !!d.presence?.entities?.length && isPresent(hass, d.presence.entities);
  if (here(targets[me])) return 0;
  return targets.some(here) ? null : 0;
};

const UNSET = new Set(["unavailable", "unknown"]);

/**
 * Letzte gute Werte: startet HA neu, sind Entitäten kurz „nicht verfügbar“ – die Kacheln zeigen so lange den
 * letzten Wert statt leer zu sein. Gilt nur für die Anzeige, nie für Bedingungen oder Momente.
 */
export class StaleStates {
  private good = new Map<string, HassEntity>();

  remember(hass: Hass | undefined, prev?: Hass): void {
    if (!hass) return;
    for (const [id, s] of Object.entries(hass.states)) {
      if (prev?.states[id] === s) continue;
      if (!UNSET.has(s.state)) this.good.set(id, s);
    }
  }

  /** hass mit den letzten guten Werten für alles, was gerade nicht verfügbar ist (dasselbe Objekt, wenn nichts fehlt) */
  patch(hass: Hass | undefined): Hass | undefined {
    if (!hass) return hass;
    let out: Record<string, HassEntity> | undefined;
    for (const [id, s] of Object.entries(hass.states)) {
      const g = UNSET.has(s.state) ? this.good.get(id) : undefined;
      if (g) (out ??= { ...hass.states })[id] = g;
    }
    return out ? ({ ...hass, states: out } as Hass) : hass;
  }
}
