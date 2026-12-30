// Was der Verlauf verrät: Akku-Vorhersage, Abweichungen vom Üblichen, übliche Läufe.
// Gerechnet wird in der Integration (custom_components/ambiframe/insights.py) – einmal für alle Displays.
import type { Hass } from "./types";

/** Akku: Zeitpunkt, an dem er leer ist, oder „hält noch über ein Jahr“ */
export type BatteryForecasts = Record<string, { until?: string; far?: boolean }>;

const REFRESH_MS = 5 * 60e3;
const cache = new Map<string, { at: number; data?: unknown; loading?: boolean; waiting: Set<() => void> }>();

/**
 * Ergebnis aus dem Zwischenspeicher, im Hintergrund alle fünf Minuten neu. undefined = noch nichts da oder die
 * Integration kennt den Befehl nicht – die Kachel bleibt dann bei dem, was sie ohne Verlauf weiß.
 */
export const insight = <T>(hass: Hass | undefined, what: "batteries" | "unusual" | "runs", done: () => void, entities?: string[]): T | undefined => {
  const key = [what, ...(entities ?? [])].join("|");
  const hit = cache.get(key) ?? { at: 0, waiting: new Set() };
  cache.set(key, hit);
  if (hit.loading) hit.waiting.add(done);
  else if (hass && Date.now() - hit.at > REFRESH_MS) {
    hit.loading = true;
    hit.waiting.add(done);
    void hass
      .callWS<T>({ type: "ambiframe/insights", what, ...(entities ? { entities } : {}) })
      .then((data) => (hit.data = data ?? undefined))
      .catch(() => undefined)
      .finally(() => {
        hit.at = Date.now();
        hit.loading = false;
        const waiting = [...hit.waiting];
        hit.waiting.clear();
        waiting.forEach((cb) => cb());
      });
  }
  return hit.data as T | undefined;
};

/** Nur für Tests */
export const forgetInsights = (): void => cache.clear();

/* ───────── Heute ist etwas anders ───────── */

export interface UnusualItem {
  id: string;
  kind: "temperature" | "humidity" | "energy" | "open";
  /** Raum bzw. Gerät */
  area: string;
  /** Fenster oder Tür */
  name?: string;
  /** °C, %, kWh oder bei „open“ Minuten */
  value: number;
  usual: number;
  unit?: string;
  /** Üblicher Bereich je Stunde und der Verlauf von heute */
  band?: ([number, number] | null)[];
  today?: [hour: number, value: number][];
}

export type UnusualGroup = { items: UnusualItem[]; above: boolean };

/** Dasselbe in drei Räumen ist eine Meldung (draußen ist es feucht), nicht drei */
export const groupUnusual = (items: UnusualItem[]): UnusualGroup[] => {
  const above = (i: UnusualItem) => i.value > i.usual;
  const same = (i: UnusualItem) => items.filter((x) => x.kind === i.kind && above(x) === above(i));
  const out: UnusualGroup[] = [];
  for (const i of items) {
    const all = ["temperature", "humidity"].includes(i.kind) ? same(i) : [i];
    if (all.length < 3) out.push({ items: [i], above: above(i) });
    else if (all[0] === i) out.push({ items: all, above: above(i) });
  }
  return out;
};

/* ───────── Beste Startzeit ───────── */

export interface UsualRun {
  /** So viele Läufe stecken dahinter; 0 = noch keiner beobachtet */
  runs: number;
  minutes?: number;
  kwh?: number;
  /** Anteil des Verbrauchs je Zehntel der Laufzeit */
  shape?: number[];
}

export interface StartPlan {
  start: Date;
  end: Date;
  /** € bei bestem Start und bei sofortigem (frühestem erlaubten) */
  cost: number;
  first: number;
  /** Anteil aus eigener Sonne, 0–1 */
  sun: number;
  /** Egal wann: der Unterschied ist zu klein */
  same: boolean;
}

const STEP_MS = 10 * 60e3;
const HORIZON_MS = 24 * 3600e3;

/**
 * Günstigster Start in den nächsten 24 Stunden. `price` in €/kWh (undefined = noch nicht bekannt), `sun` = Watt vom
 * Dach, die sonst niemand braucht, `hours` = erlaubte Zeit [von, bis] in Stunden (über Mitternacht erlaubt).
 */
export const bestStart = (
  run: { minutes: number; kwh: number; shape?: number[] },
  o: { now: number; price: (at: number) => number | undefined; sun?: (at: number) => number; hours: [number, number] },
): StartPlan | undefined => {
  const shape = run.shape?.length ? run.shape : Array<number>(10).fill(0.1);
  const part = (run.minutes * 60e3) / shape.length;
  const [from, to] = o.hours;
  const allowed = (at: number) => {
    const d = new Date(at);
    const h = d.getHours() + d.getMinutes() / 60;
    return from === to || (from < to ? h >= from && h <= to : h >= from || h <= to);
  };
  const plan = (start: number) => {
    let cost = 0;
    let own = 0;
    for (const [i, share] of shape.entries()) {
      const at = start + i * part;
      const price = o.price(at);
      if (price === undefined || !allowed(at) || !allowed(at + part)) return undefined;
      const kwh = run.kwh * share;
      const watts = (kwh * 1000 * 3600e3) / part;
      const free = watts > 0 ? Math.min(1, Math.max(0, o.sun?.(at) ?? 0) / watts) : 0;
      own += kwh * free;
      cost += kwh * (1 - free) * price;
    }
    return { start, cost, sun: run.kwh ? own / run.kwh : 0 };
  };
  let first: ReturnType<typeof plan>;
  let best: ReturnType<typeof plan>;
  for (let at = Math.ceil(o.now / STEP_MS) * STEP_MS; at <= o.now + HORIZON_MS; at += STEP_MS) {
    const p = plan(at);
    if (!p) continue;
    first ??= p;
    if (!best || p.cost < best.cost - 1e-6) best = p;
  }
  if (!first || !best) return undefined;
  // Zwei Cent lohnen kein Warten
  const same = first.cost - best.cost < 0.02;
  const pick = same ? first : best;
  return { start: new Date(pick.start), end: new Date(pick.start + run.minutes * 60e3), cost: pick.cost, first: first.cost, sun: pick.sun, same };
};
