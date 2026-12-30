// „Unser Jahr als Bild“: je Tag ein Strich – Farbe = Wärme, nach oben (außen) = Sonne, nach unten (innen) = Strom.
// Dieselbe Zeichnung für die Kachel (widgets/year.ts) und das Poster zum Drucken (editor/year-poster.ts).
import { addDays, isoDay } from "./calendar";
import { startOfDay } from "./days";
import { locale, t } from "./i18n";
import type { Hass } from "./types";
import { fmt, fmtDate, stateOf } from "./util";

/** Eine Quelle im Energie-Dashboard. Bis HA 2026.2 stehen alle Netz-Zähler in einem Eintrag (flow_from, flow_to), danach jeder für sich */
export interface EnergySource {
  type?: string;
  stat_energy_from?: string | null;
  stat_energy_to?: string | null;
  stat_cost?: string | null;
  flow_from?: EnergySource[];
  flow_to?: EnergySource[];
}
/** Jeder Netz-Zähler für sich, egal in welcher Form HA sie liefert */
export const flatSources = (sources: EnergySource[]): EnergySource[] =>
  sources.flatMap((s) => (s.type === "grid" && (s.flow_from || s.flow_to) ? [...(s.flow_from ?? []), ...(s.flow_to ?? [])].map((x) => ({ ...x, type: "grid" })) : [s]));

export type YearPart = "warmth" | "sun" | "power";
export interface YearOptions {
  /** fehlt = dieses Jahr, im Januar noch das letzte */
  span?: "last" | "rolling";
  parts?: YearPart[];
  temperature?: string;
  sun?: string;
  power?: string;
}
export interface YearData {
  from: Date;
  /** Ende der Zeitachse (ausschließlich) */
  to: Date;
  /** Erster Tag, der noch kommt */
  next: Date;
  values: Partial<Record<YearPart, (number | null)[]>>;
  units: { sun: string; power: string };
  /** Werte sind Mittel statt Mengen: dann ist die Summe sinnlos */
  mean: { sun: boolean; power: boolean };
}

const DAY = 864e5;
/** Tage zwischen zwei Mitternachten, auch über die Zeitumstellung */
const daysBetween = (a: Date, b: Date): number => Math.round((b.getTime() - a.getTime()) / DAY);

export const yearSpan = (today: Date, span?: YearOptions["span"]): { from: Date; to: Date } => {
  if (span === "rolling") return { from: addDays(new Date(today.getFullYear() - 1, today.getMonth(), today.getDate()), 0), to: today };
  const y = today.getFullYear() - (span === "last" || !today.getMonth() ? 1 : 0);
  return { from: new Date(y, 0, 1), to: new Date(y + 1, 0, 1) };
};

/** Welche Zähler zählen: Verbrauch = Netz + Sonne + Akku leeren − einspeisen − Akku laden, wie im Energie-Dashboard */
export const yearMeters = (o: YearOptions, sources: EnergySource[]): Record<YearPart, { plus: string[]; minus: string[] }> => {
  const all = flatSources(sources);
  const ids = (type: string, side: "stat_energy_from" | "stat_energy_to") => all.filter((s) => s.type === type).flatMap((s) => s[side] || []);
  const own = (id?: string) => ({ plus: id ? [id] : [], minus: [] });
  const grid = ids("grid", "stat_energy_from");
  const wants = (p: YearPart) => !o.parts?.length || o.parts.includes(p);
  return {
    warmth: own(wants("warmth") ? o.temperature : ""),
    sun: !wants("sun") ? own() : o.sun ? own(o.sun) : { plus: ids("solar", "stat_energy_from"), minus: [] },
    power: !wants("power") ? own() : o.power ? own(o.power) : grid.length ? { plus: [...grid, ...ids("solar", "stat_energy_from"), ...ids("battery", "stat_energy_from")], minus: [...ids("grid", "stat_energy_to"), ...ids("battery", "stat_energy_to")] } : own(),
  };
};

type Row = { start: number; change?: number | null; mean?: number | null };

/** Tageswerte in Reihe: fehlt ein Tag, bleibt er leer (null) – nicht 0 */
export const yearValues = (rows: Record<string, Row[]>, m: { plus: string[]; minus: string[] }, from: Date, days: number): (number | null)[] => {
  const out: (number | null)[] = Array(days).fill(null);
  for (const [ids, sign] of [[m.plus, 1], [m.minus, -1]] as const)
    for (const id of ids)
      for (const r of rows[id] ?? []) {
        // Mittag des Tages: so stimmt er auch, wenn das Display in einer anderen Zeitzone steht als Home Assistant
        const i = daysBetween(from, startOfDay(new Date(r.start + DAY / 2)));
        const v = r.change ?? r.mean;
        if (i < 0 || i >= days || v == null || !Number.isFinite(v) || (sign < 0 && out[i] == null)) continue;
        out[i] = (out[i] ?? 0) + sign * v;
      }
  return out;
};

const cache = new Map<string, Promise<YearData>>();

/** Tageswerte aus der Langzeit-Statistik – je Tag und Auswahl eine Abfrage, egal wie oft die Seite kommt */
export const loadYear = (hass: Hass, o: YearOptions, now = new Date()): Promise<YearData> => {
  // Der letzte Wert eines Tages steht erst kurz nach Mitternacht in der Statistik
  const today = startOfDay(new Date(now.getTime() - 15 * 60e3));
  const key = JSON.stringify([isoDay(today), o.span, o.parts, o.temperature, o.sun, o.power]);
  const hit = cache.get(key);
  if (hit) return hit;
  const run = (async (): Promise<YearData> => {
    const { from, to } = yearSpan(today, o.span);
    const end = to < today ? to : today;
    const wants = (p: YearPart) => !o.parts?.length || o.parts.includes(p);
    const auto = (wants("sun") && !o.sun) || (wants("power") && !o.power);
    // ohne Energie-Dashboard kennt HA den Befehl nicht oder meldet „not_found“
    const prefs = auto ? await hass.callWS<{ energy_sources?: EnergySource[] }>({ type: "energy/get_prefs" }).catch(() => ({}) as { energy_sources?: EnergySource[] }) : {};
    const m = yearMeters(o, prefs.energy_sources ?? []);
    const ids = [...new Set(Object.values(m).flatMap((x) => [...x.plus, ...x.minus]))];
    const days = daysBetween(from, end);
    const rows =
      ids.length && days > 0
        ? await hass.callWS<Record<string, Row[]>>({
            type: "recorder/statistics_during_period",
            start_time: from.toISOString(),
            end_time: end.toISOString(),
            statistic_ids: ids,
            period: "day",
            types: ["change", "mean"],
            units: { energy: "kWh", temperature: "°C" },
          })
        : {};
    const unit = (own?: string) => {
      const u = String((own && stateOf(hass, own)?.attributes.unit_of_measurement) || "kWh");
      return /Wh$/.test(u) ? "kWh" : u;
    };
    const mean = (x: { plus: string[] }) => x.plus.some((id) => (rows[id] ?? []).some((r) => r.change == null && r.mean != null));
    const values: YearData["values"] = {};
    for (const p of ["warmth", "sun", "power"] as const) {
      const list = yearValues(rows, m[p], from, days);
      if (list.some((v) => v != null)) values[p] = p === "warmth" ? list : list.map((v) => (v == null ? v : Math.max(0, v)));
    }
    return { from, to, next: end, values, units: { sun: unit(o.sun), power: unit(o.power) }, mean: { sun: mean(m.sun), power: mean(m.power) } };
  })();
  if (cache.size > 12) cache.clear();
  cache.set(key, run);
  run.catch(() => cache.delete(key));
  return run;
};
/** Nur für Tests */
export const forgetYear = (): void => cache.clear();

/* ───────── Worte dazu ───────── */

export interface YearFact {
  part: YearPart;
  text: string;
}
/** Eine Zeile je Größe: Summen des Jahres oder die besonderen Tage */
export const yearFacts = (d: YearData, records: boolean, fahrenheit: boolean): YearFact[] => {
  const deg = (v: number) => `${fmt(fahrenheit ? v * 1.8 + 32 : v, 0)}°`;
  return (["warmth", "sun", "power"] as const).flatMap((part): YearFact[] => {
    const list = d.values[part];
    if (!list) return [];
    const known = list.filter((v): v is number => v != null);
    const top = Math.max(...known);
    const day = fmtDate(addDays(d.from, list.indexOf(top)), "short");
    if (part === "warmth") return [{ part, text: records ? t("Wärmster Tag: {day}, {v}", { day, v: deg(top) }) : t("Wärme {low} bis {high}", { low: deg(Math.min(...known)), high: deg(top) }) }];
    const unit = d.units[part];
    const num = (v: number) => `${fmt(v, v < 10 ? 1 : 0)} ${unit}`;
    const sum = known.reduce((a, v) => a + v, 0);
    const v = d.mean[part] ? `Ø ${num(sum / known.length)}` : num(sum);
    if (part === "sun") return [{ part, text: records ? t("Sonnigster Tag: {day}, {v}", { day, v: num(top) }) : t("Sonne {v}", { v }) }];
    return [{ part, text: records ? t("Strom-Rekord: {day}, {v}", { day, v: num(top) }) : t("Strom {v}", { v }) }];
  });
};

/** „2026“ oder „2026/27“ */
export const yearTitle = (d: YearData): string => {
  const [a, b] = [d.from.getFullYear(), addDays(d.to, -1).getFullYear()];
  return a === b ? String(a) : `${a}/${String(b).slice(2)}`;
};

/* ───────── Zeichnung ───────── */

export type YearShape = "stripes" | "ring";
export interface YearLook {
  ink: string;
  faint: string;
  accent: string;
  /** Schrift für die Monate und die Jahreszahl */
  sans: string;
  display: string;
  weight: string;
  /** Farben des Stils statt Blau bis Rot */
  own?: boolean;
  /** Schriftgröße der Monate in Bildpunkten der Zeichnung */
  size: number;
}

type Rgb = [number, number, number];
/** Tagesmittel in °C – feste Punkte, damit sich Jahre vergleichen lassen */
const RAMP: [number, Rgb][] = [
  [-10, [52, 66, 128]],
  [0, [78, 127, 174]],
  [8, [138, 181, 170]],
  [15, [217, 198, 116]],
  [22, [226, 151, 74]],
  [30, [184, 62, 46]],
];
/** Ohne Thermometer: alle Tage in Sonnengold */
const SUN: Rgb = [228, 170, 62];
const mix = (a: Rgb, b: Rgb, k: number): Rgb => [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * k)) as Rgb;
export const warmthColor = (v: number): Rgb => {
  const i = RAMP.findIndex(([at]) => v <= at);
  if (i === 0) return RAMP[0][1];
  if (i < 0) return RAMP[RAMP.length - 1][1];
  const [[a, from], [b, to]] = [RAMP[i - 1], RAMP[i]];
  return mix(from, to, (v - a) / (b - a));
};

/** Jede CSS-Farbe als Zahlen – der Canvas rechnet sie um, auch color-mix() */
const rgbOf = (color: string): Rgb => {
  const c = document.createElement("canvas");
  c.width = c.height = 1;
  const g = c.getContext("2d", { willReadFrequently: true });
  if (!g) return [128, 128, 128];
  g.fillStyle = color;
  g.fillRect(0, 0, 1, 1);
  return [...g.getImageData(0, 0, 1, 1).data.slice(0, 3)] as Rgb;
};

/** 0–1; ein einzelner Ausreißer (Zählertausch) macht nicht alle anderen Tage flach */
export const scaled = (list: (number | null)[] | undefined): (number | null)[] | undefined => {
  if (!list) return;
  const known = list.filter((v): v is number => v != null).sort((a, b) => a - b);
  const [usual, max] = [known[Math.ceil((known.length - 1) * 0.98)], known[known.length - 1]];
  const top = (max > usual * 1.5 ? usual : max) || 1;
  return list.map((v) => (v == null ? null : Math.min(1, v / top)));
};

export const monthName = (m: number, style: "short" | "narrow" = "short"): string => new Date(2026, m, 1).toLocaleDateString(locale(), { month: style }).replace(".", "");

/** Zeichnet das Jahr in das Rechteck 0,0 – w,h */
export const drawYear = (g: CanvasRenderingContext2D, w: number, h: number, d: YearData, look: YearLook, shape: YearShape): void => {
  const total = daysBetween(d.from, d.to);
  const { warmth } = d.values;
  const sun = scaled(d.values.sun);
  const power = scaled(d.values.power);
  const [faint, accent] = [rgbOf(look.faint), rgbOf(look.accent)];
  // ohne Sonne trägt die Wärme die Höhe, ohne beides der Strom allein
  const up = sun ?? warmth?.map((v) => (v == null ? null : Math.max(0, Math.min(1, (v + 10) / 40))));
  const color = (i: number): Rgb => {
    const v = warmth?.[i];
    if (v == null) return warmth ? faint : look.own ? accent : SUN;
    return look.own ? mix(faint, accent, Math.max(0, Math.min(1, (v + 5) / 30))) : warmthColor(v);
  };
  const paint = (i: number, alpha: number) => (g.fillStyle = g.strokeStyle = `rgba(${color(i).join(",")},${alpha})`);
  const known = daysBetween(d.from, d.next);
  g.lineCap = "butt";
  g.font = `400 ${look.size}px ${look.sans}`;
  const months = Array.from({ length: 12 }, (_, k) => new Date(d.from.getFullYear(), d.from.getMonth() + k, 1)).filter((x) => x >= d.from && x < d.to);

  if (shape === "stripes") {
    const foot = look.size * 1.9;
    const step = w / total;
    // unter vier Bildpunkten je Tag flimmern Lücken – dann stehen die Striche dicht
    const bar = step >= 4 ? step * 0.74 : step + 0.35;
    const plot = h - foot;
    const base = up && power ? plot * 0.62 : up ? plot : 0;
    const gap = up && power ? Math.max(1, h * 0.004) : 0;
    for (let i = 0; i < known; i++) {
      const [a, b] = [up?.[i], power?.[i]];
      const x = i * step;
      if (a != null) (paint(i, 1), g.fillRect(x, base - gap - (base - gap) * (0.05 + 0.95 * a), bar, (base - gap) * (0.05 + 0.95 * a)));
      if (b != null) (paint(i, up ? 0.5 : 1), g.fillRect(x, base + gap, bar, (plot - base - gap) * (0.05 + 0.95 * b)));
    }
    g.fillStyle = look.faint;
    if (known < total) g.fillRect(known * step, base - gap / 2 - 0.5, w - known * step, Math.max(1, gap));
    g.textAlign = "left";
    g.textBaseline = "alphabetic";
    const narrow = w / 12 < look.size * 2.6;
    for (const m of months) g.fillText(monthName(m.getMonth(), narrow ? "narrow" : "short"), daysBetween(d.from, m) * step, h - look.size * 0.3);
    if (known > 0 && known < total) dot(g, known * step, base - gap / 2, look.size * 0.26, look.accent);
    return;
  }

  // Ring: Januar beginnt oben, jeder Tag liegt immer an derselben Stelle – auch bei „letzte 12 Monate“
  const [cx, cy] = [w / 2, h / 2];
  const R = Math.min(w, h) / 2 - look.size * 1.9;
  const r0 = R * (up && power ? 0.6 : up ? 0.48 : 0.96);
  const inner = power && !up ? R * 0.55 : r0 * 0.36;
  const gap = up && power ? Math.max(1, R * 0.006) : 0;
  const angle = (day: Date) => (daysBetween(new Date(day.getFullYear(), 0, 1), day) / 365.25) * 2 * Math.PI - Math.PI / 2;
  const width = (2 * Math.PI) / 365.25;
  const stroke = (a: number, from: number, to: number) => {
    const at = (r: number, x: number) => [cx + Math.cos(x) * r, cy + Math.sin(x) * r] as const;
    // innen berühren sich die Tage, nach außen öffnen sie sich zu Strahlen
    const half = (width / 2) * (from * width >= 3 ? 0.76 : 1.05);
    g.beginPath();
    g.moveTo(...at(from, a - half));
    g.lineTo(...at(to, a - half));
    g.lineTo(...at(to, a + half));
    g.lineTo(...at(from, a + half));
    g.fill();
  };
  for (let i = 0; i < known; i++) {
    const a = angle(addDays(d.from, i));
    const [s, p] = [up?.[i], power?.[i]];
    if (s != null) (paint(i, 1), stroke(a, r0 + gap, r0 + gap + (R - r0 - gap) * (0.05 + 0.95 * s)));
    if (p != null) (paint(i, up ? 0.5 : 1), stroke(a, r0 - gap - inner * (0.05 + 0.95 * p), r0 - gap));
  }
  g.strokeStyle = look.faint;
  g.lineWidth = Math.max(1, gap);
  if (known < total) {
    g.beginPath();
    g.arc(cx, cy, r0, angle(d.next), 1.5 * Math.PI);
    g.stroke();
  }
  g.fillStyle = look.faint;
  g.textAlign = "center";
  g.textBaseline = "middle";
  for (let m = 0; m < 12; m++) {
    const a = angle(new Date(2026, m, 15));
    g.fillText(monthName(m), cx + Math.cos(a) * (R + look.size * 1.05), cy + Math.sin(a) * (R + look.size * 1.05));
  }
  if (known > 0 && (d.next < d.to || d.from.getMonth() || d.from.getDate() > 1)) dot(g, cx + Math.cos(angle(d.next)) * r0, cy + Math.sin(angle(d.next)) * r0, look.size * 0.26, look.accent);
  const title = yearTitle(d);
  const hole = r0 - gap - inner;
  g.fillStyle = look.ink;
  g.font = `${look.weight} ${(hole * 3.1) / Math.max(4, title.length)}px ${look.display}`;
  g.fillText(title, cx, cy + hole * 0.04);
};

const dot = (g: CanvasRenderingContext2D, x: number, y: number, r: number, color: string): void => {
  g.fillStyle = color;
  g.beginPath();
  g.arc(x, y, r, 0, 2 * Math.PI);
  g.fill();
};
