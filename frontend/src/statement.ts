// „Was zählt gerade?“ – eine Aussage nach festen Regeln (keine KI): für die Fernansicht der Seiten (widgets/far.ts)
// und die Kachel „Das Wichtigste“ (widgets/important.ts). Nur reine Funktionen: Daten hinein, Aussagen heraus.
import { isAllDay, type CalEvent, type Forecast } from "./data";
import { t } from "./i18n";
import { weatherIcon, weatherLabel } from "./icons";
import type { AmbiframeConfig, Hass, PageConfig, WidgetConfig } from "./types";
import { checkConditions, dayDiff, dueWithin, fmt, fmtTime, fmtUnit, isAvailable, nameOf, numberOf, parseDate, stateOf, valueOf, warningLevel, warningsOf } from "./util";
import { wasteGroups } from "./widgets/home";
import { isDryer } from "./widgets/machine";
import { applianceOf } from "./widgets/devices";

export type Topic = "danger" | "warning" | "window" | "lock" | "waste" | "event" | "done" | "rain" | "running";

export interface Statement {
  /** Eine Zahl oder Uhrzeit, die riesig vor dem Satz steht („14°“, „11:45“) */
  big?: string;
  text: string;
  sub?: string;
  icon: string;
  tone?: "bad" | "warn";
  /** Gezeichnete Maschine statt des Symbols (Wäsche-Seite) */
  machine?: "washer" | "dryer";
  /** laufendes Gerät mit eigener Zeichnung (devices.ts) */
  device?: string;
  /** Der Termin beginnt gleich: die Ecke des Kalenderblatts wippt */
  soon?: boolean;
}
export interface Important extends Statement {
  topic: Topic;
  /** 0–100: höher steht vorn; ab URGENT auch als Zeile in der Fernansicht */
  weight: number;
}
/** „Gleich“ für Termine: 90 Minuten */
export const SOON = 90 * 60e3;
export const startsSoon = (events: CalEvent[] | undefined, now = new Date()): boolean => {
  const next = upcoming(events, now)[0];
  const left = next ? parseDate(next.start)!.getTime() - now.getTime() : -1;
  return left > 0 && left < SOON;
};
/** Ab hier drängt es: heute noch etwas zu tun oder zu wissen */
export const URGENT = 50;

export interface StatementData {
  hourly?: Forecast[];
  daily?: Forecast[];
  /** Termine der nächsten zwei Tage, ohne Müllkalender */
  events?: CalEvent[];
  now?: Date;
}

const WASTE = /waste|abfall|muell|müll|trash|garbage/i;
const WET = new Set(["rainy", "pouring", "lightning-rainy", "snowy-rainy", "hail"]);

export const andList = (names: string[]): string => (names.length > 1 ? `${names.slice(0, -1).join(", ")} ${t("und")} ${names.at(-1)}` : (names[0] ?? ""));

/** Kalender ohne Müll – gewählte oder die ersten drei */
export const calendarsOf = (hass: Hass | undefined, own?: string[]): string[] =>
  own?.length ? own : Object.keys(hass?.states ?? {}).filter((id) => id.startsWith("calendar.") && !WASTE.test(id)).slice(0, 3);

export const firstWeather = (hass: Hass | undefined): string | undefined => Object.keys(hass?.states ?? {}).find((id) => id.startsWith("weather."));

export interface Hour {
  t: Date;
  temp: number;
  cond?: string;
  pp: number;
}
export const toHours = (list: Forecast[] | undefined, now = Date.now()): Hour[] =>
  (list ?? [])
    .map((f) => ({ t: new Date(f.datetime), temp: Number(f.temperature), cond: f.condition, pp: f.precipitation_probability ?? 0 }))
    .filter((h) => h.t.getTime() > now - 30 * 60e3 && Number.isFinite(h.temp));

/** Regen: jetzt, als Nächstes oder gar nicht – ein Satz und eine Zeile dazu */
export const rainOf = (hours: Hour[], raining: boolean, threshold = 40): { title: string; sub: string; wet: boolean } => {
  const rainy = (h: Hour) => h.pp >= threshold || WET.has(h.cond ?? "");
  if (raining) {
    const dry = hours.find((h) => !rainy(h));
    return { title: t("Es regnet gerade"), sub: dry ? t("Trocken ab etwa {h} Uhr", { h: dry.t.getHours() }) : t("Bleibt vorerst nass"), wet: true };
  }
  const next = hours.find(rainy);
  if (next) return { title: t("Regen ab {h} Uhr", { h: next.t.getHours() }), sub: t("{n} % Wahrscheinlichkeit", { n: fmt(next.pp, 0) }), wet: true };
  const last = hours.at(-1);
  return { title: t("Trocken"), sub: last ? t("Kein Regen bis {h} Uhr", { h: last.t.getHours() }) : "", wet: false };
};

/** Fällige Tonnen (heute = 0, morgen = 1) aus Tage-Sensoren oder einem Müllkalender */
const binsDue = (hass: Hass | undefined, days: number, own?: { name?: string; entity: string }[]): string[] => {
  const group = wasteGroups(hass, { bins: own, days: 1 }).find((g) => g.days === days);
  if (group) return group.bins.map((b) => b.name);
  if (own?.length) return [];
  return Object.keys(hass?.states ?? {})
    .filter((id) => id.startsWith("calendar.") && WASTE.test(id))
    .filter((id) => {
      const due = dueWithin(hass, id, 1);
      return !!due && dayDiff(due) === days;
    })
    .map((id) => String(valueOf(hass, id, "message") ?? t("Müll")));
};

interface Appliance {
  name: string;
  running?: string;
  end?: string;
  progress?: string;
  power?: string;
  cost?: string;
  icon?: string;
}
/** Geräte aus allen „Geräte“-Kacheln der Konfiguration, jedes einmal */
const appliancesOf = (config?: AmbiframeConfig): Appliance[] => {
  const all = (config?.pages ?? []).flatMap((p) => p.widgets ?? []).filter((w) => w.type === "appliances").flatMap((w) => (w.options?.items ?? []) as Appliance[]);
  return all.filter((a, i) => a.running && all.findIndex((b) => b.running === a.running) === i);
};
const endOf = (hass: Hass | undefined, a: Appliance): Date | null => parseDate(valueOf(hass, a.end));

const upcoming = (events: CalEvent[] | undefined, now: Date): CalEvent[] =>
  (events ?? []).filter((e) => {
    const start = parseDate(e.start);
    return !!start && !isAllDay(e) && dayDiff(start) === 0 && start.getTime() > now.getTime() - 10 * 60e3;
  });
const eventText = (e: CalEvent): string => `${fmtTime(parseDate(e.start)!)} ${e.summary}`;

export interface ImportantOptions extends StatementData {
  config?: AmbiframeConfig;
  weather?: string;
  bins?: { name?: string; entity: string }[];
  /** Diese Entitäten nie melden (z. B. ein Feuchtesensor in der Pflanze) */
  exclude?: string[];
  /** Gäste- und Kinder-Modus: nichts Privates (Termine, Türschloss) */
  discreet?: boolean;
  /** Themen, die nicht erscheinen sollen */
  off?: Topic[];
}

/** Alles, was gerade zählt – das Wichtigste zuerst */
export const importantOf = (hass: Hass | undefined, o: ImportantOptions = {}): Important[] => {
  if (!hass) return [];
  const now = o.now ?? new Date();
  const hour = now.getHours();
  const states = Object.values(hass.states).filter((s) => isAvailable(s) && !o.exclude?.includes(s.entity_id));
  const out: Important[] = [];

  const on = (...classes: string[]) => states.filter((s) => s.entity_id.startsWith("binary_sensor.") && s.state === "on" && classes.includes(s.attributes.device_class));
  for (const s of on("smoke", "gas", "carbon_monoxide", "moisture")) {
    const kind = s.attributes.device_class;
    const text = kind === "moisture" ? t("Wasser gemeldet") : kind === "smoke" ? t("Rauch gemeldet") : t("Gas gemeldet");
    out.push({ topic: "danger", weight: 100, tone: "bad", icon: "warning", text, sub: nameOf(hass, s.entity_id) });
  }

  const w = warningsOf(hass)[0];
  if (w) {
    const [word, tone] = warningLevel(w);
    out.push({
      topic: "warning",
      weight: w.level === "extreme" ? 98 : w.level === "severe" ? 95 : w.level === "moderate" ? 80 : 45,
      tone,
      icon: "warning",
      text: w.headline.replace(/\s+/g, " ").trim(),
      sub: [word, w.end ? t("bis {when}", { when: fmtTime(w.end) }) : ""].filter(Boolean).join(" · "),
    });
  }

  const sky = stateOf(hass, o.weather ?? firstWeather(hass));
  const raining = WET.has(sky?.state ?? "");
  const hours = toHours(o.hourly, now.getTime());
  const within = (h: number) => hours.filter((x) => x.t.getTime() < now.getTime() + h * 3600e3);
  const windows = on("window");
  const soon = rainOf(within(1.5), raining, 50);
  if (windows.length && soon.wet)
    out.push({
      topic: "window",
      weight: 85,
      tone: "warn",
      icon: "window",
      text: windows.length === 1 ? t("{name} schließen", { name: nameOf(hass, windows[0].entity_id) }) : t("{n} Fenster schließen", { n: windows.length }),
      sub: soon.title,
    });

  if (!o.discreet && (hour >= 22 || hour < 5))
    for (const s of states.filter((x) => x.entity_id.startsWith("lock.") && ["unlocked", "open"].includes(x.state)))
      out.push({ topic: "lock", weight: 75, tone: "warn", icon: "lock", text: t("{name} ist nicht abgeschlossen", { name: nameOf(hass, s.entity_id) }) });

  const today = binsDue(hass, 0, o.bins);
  const tomorrow = binsDue(hass, 1, o.bins);
  if (today.length && hour < 9) out.push({ topic: "waste", weight: 72, icon: "bin", text: t("{bins} an die Straße", { bins: andList(today) }), sub: t("Abholung {when}", { when: t("heute") }) });
  if (tomorrow.length)
    out.push({ topic: "waste", weight: hour >= 15 ? 70 : 25, icon: "bin", text: t("{bins} rausstellen", { bins: andList(tomorrow) }), sub: hour >= 15 ? t("Abholung {when}", { when: t("morgen") }) : t("heute Abend") });

  const next = o.discreet ? undefined : upcoming(o.events, now)[0];
  if (next) {
    const min = Math.round((parseDate(next.start)!.getTime() - now.getTime()) / 60e3);
    out.push({ topic: "event", weight: min <= 90 ? 65 : 30, icon: "calendar", soon: min > 0 && min <= 90, text: eventText(next), sub: min > 0 && min <= 90 ? t("in {n} min", { n: min }) : t("heute") });
  }

  for (const a of appliancesOf(o.config)) {
    const s = stateOf(hass, a.running);
    if (!s || !isAvailable(s)) continue;
    const since = parseDate(s.last_changed);
    const end = endOf(hass, a);
    // fertig nur, wenn das Ende auch zur gemeldeten Endzeit passt – nach einem HA-Neustart springt last_changed
    if (s.state !== "on" && end && since && now.getTime() - since.getTime() < 3600e3 && Math.abs(since.getTime() - end.getTime()) < 30 * 60e3)
      out.push({ topic: "done", weight: 55, icon: a.icon ?? "washer", text: t("{name} ist fertig", { name: a.name }), sub: t("seit {time}", { time: fmtTime(since) }) });
    else if (s.state === "on" && end && end > now) out.push({ topic: "running", weight: 20, icon: a.icon ?? "washer", text: t("{name} fertig um {time}", { name: a.name, time: fmtTime(end) }) });
  }

  const rain = rainOf(within(4), raining, 50);
  if (rain.wet && !raining) out.push({ topic: "rain", weight: 40, icon: "rain", text: rain.title, sub: rain.sub });

  return out.filter((x) => !o.off?.includes(x.topic)).sort((a, b) => b.weight - a.weight);
};

/* ───────── Fernansicht: eine Hauptaussage je Seite ───────── */

const MAIN = new Set(["weather", "appliances", "today", "balance"]);
const area = (w: WidgetConfig) => w.w * w.h;
/** Beiwerk, das von weitem fehlen darf: Überschrift, kleine Uhr, Datum, Infozeile */
const extra = (w: WidgetConfig) => ["infoline", "date", "important"].includes(w.type) || (w.type === "clock" && area(w) <= 6) || (w.type === "text" && w.options?.style === "label");
/** Gibt es zu dieser Kachel gerade etwas zu sagen? */
const says = (hass: Hass | undefined, w: WidgetConfig): boolean =>
  w.type === "weather"
    ? isAvailable(stateOf(hass, w.options?.entity)) && w.options?.variant !== "line"
    : w.type === "appliances"
      ? ((w.options?.items ?? []) as Appliance[]).some((a) => stateOf(hass, a.running)?.state === "on")
      : true;

/**
 * Die Kachel, die aus der Ferne für die ganze Seite spricht – oder nichts, dann zeigt die Seite alles wie immer.
 * Von selbst nur, wenn sonst nur Beiwerk auf der Seite steht (page.distance „far“ erzwingt es, „near“ schaltet es ab).
 */
export const farMain = (hass: Hass | undefined, page: PageConfig | undefined, where?: { display?: string; orientation?: "landscape" | "portrait" }): WidgetConfig | undefined => {
  if (!page || page.distance === "near" || page.palette === "night") return;
  const forced = page.distance === "far";
  if (!forced && !["none", "color"].includes(page.background?.type ?? "none")) return;
  const shown = (page.widgets ?? []).filter((w) => checkConditions(hass, w.show_if, where));
  const main = shown.filter((w) => MAIN.has(w.type) && says(hass, w)).sort((a, b) => area(b) - area(a))[0];
  if (!main || (!forced && shown.some((w) => w.type !== main.type && !extra(w)))) return;
  return main;
};

const range = (d?: Forecast): string => (d?.temperature == null ? "" : d.templow == null ? fmtUnit(d.temperature, 0, "°") : t("{lo}° bis {hi}°", { lo: fmt(d.templow, 0), hi: fmt(d.temperature, 0) }));

/** Hauptaussage der Seite aus ihrer Hauptkachel; „balance“ zeichnet sich selbst (die Zahlen kommen aus dem Verlauf) */
export const farOf = (hass: Hass | undefined, w: WidgetConfig, d: StatementData = {}): Statement | undefined => {
  const now = d.now ?? new Date();
  const o = w.options ?? {};
  const hours = toHours(d.hourly, now.getTime()).slice(0, 12);
  const day = (d.daily ?? []).find((f) => dayDiff(new Date(f.datetime)) === 0);
  if (w.type === "weather") {
    const s = stateOf(hass, o.entity);
    if (!s) return;
    const raining = WET.has(s.state);
    const rain = rainOf(hours, raining, 50);
    return {
      big: fmtUnit(s.attributes.temperature, 0, "°"),
      icon: weatherIcon(s.state),
      text: rain.wet ? rain.title : weatherLabel(s.state),
      sub: [rain.wet && !raining ? weatherLabel(s.state) : rain.sub, range(day)].filter(Boolean).join(" · "),
    };
  }
  if (w.type === "appliances") {
    const run = ((o.items ?? []) as Appliance[])
      .filter((a) => stateOf(hass, a.running)?.state === "on")
      .map((a) => ({ a, end: endOf(hass, a) }))
      .sort((x, y) => (x.end?.getTime() ?? Infinity) - (y.end?.getTime() ?? Infinity));
    if (!run.length) return;
    const [{ a, end }, ...rest] = run;
    const progress = numberOf(hass, a.progress);
    const watts = numberOf(hass, a.power);
    const cost = numberOf(hass, a.cost);
    const power = watts != null ? `${fmt(watts, 0)} W` : undefined;
    const big = end ? fmtTime(end) : progress != null ? `${fmt(progress, 0)} %` : power;
    return {
      big,
      icon: a.icon ?? "washer",
      device: applianceOf(a),
      machine: isDryer(a) ? "dryer" : /wasch|wash|\bwama\b/i.test(`${a.icon ?? "washer"} ${a.name}`) && !/dish|spül/i.test(`${a.icon} ${a.name}`) ? "washer" : undefined,
      text: end ? t("{name} fertig", { name: a.name }) : t("{name} läuft", { name: a.name }),
      sub: [
        power !== big ? power : "",
        cost != null && cost > 0 ? t("bisher {cost}", { cost: `${fmt(cost, 2)} €` }) : "",
        ...rest.map((r) => (r.end ? `${r.a.name} ${fmtTime(r.end)}` : t("{name} läuft", { name: r.a.name }))),
      ]
        .filter(Boolean)
        .join(" · "),
    };
  }
  if (w.type === "today") {
    const bins = binsDue(hass, 1, o.bins);
    const gone = now.getHours() < 9 ? binsDue(hass, 0, o.bins) : [];
    const events = upcoming(d.events, now);
    const allDay = (d.events ?? []).find((e) => {
      const start = parseDate(e.start);
      return !!start && isAllDay(e) && dayDiff(start) <= 0 && (parseDate(e.end)?.getTime() ?? 0) > now.getTime();
    });
    const parts = [
      gone.length ? t("{bins} an die Straße", { bins: andList(gone) }) : "",
      events.length ? eventText(events[0]) : "",
      bins.length ? t("{bins} rausstellen", { bins: andList(bins) }) : "",
      allDay?.summary ?? "",
    ].filter(Boolean);
    const s = stateOf(hass, o.weather ?? firstWeather(hass));
    const rain = s && rainOf(hours.filter((h) => dayDiff(h.t) === 0), WET.has(s.state), 50);
    const sky = s ? [range(day) || fmtUnit(s.attributes.temperature, 0, "°"), rain?.wet ? rain.title : weatherLabel(day?.condition ?? s.state)] : [];
    return {
      icon: gone.length ? "bin" : events.length ? "calendar" : bins.length ? "bin" : allDay ? "calendar" : "check",
      soon: startsSoon(events, now),
      text: parts[0] ?? t("Heute steht nichts an"),
      sub: [parts[1] ?? "", ...sky].filter(Boolean).join(" · "),
    };
  }
  return;
};
