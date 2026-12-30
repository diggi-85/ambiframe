// Formatierung, Zustandshilfen und Bedingungen
import { dayDiff } from "./days";
import { holidayData, holidayLines } from "./holidays";
import { locale, t } from "./i18n";
import type { BatteryForecasts } from "./insights";
import { templateCondition } from "./template";
export { dayDiff, startOfDay } from "./days";
import type { AmbiframeConfig, Condition, ConditionContext, Hass, HassEntity, HomeTickerItem, WidgetConfig } from "./types";


export const fmt = (n: unknown, digits = 1): string => {
  const v = typeof n === "number" ? n : parseFloat(String(n));
  return Number.isFinite(v)
    ? v.toLocaleString(locale(), { minimumFractionDigits: digits, maximumFractionDigits: digits })
    : "–";
};

/** Zahl mit Einheit – ohne Wert nur „–“, nie „– °“ */
export const fmtUnit = (n: unknown, digits: number, unit: string): string => {
  const s = fmt(n, digits);
  return s === "–" ? s : `${s}${unit}`;
};

export const fmtTime = (d: Date): string => d.toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit" });
export const fmtDate = (d: Date, style: "long" | "short" = "long"): string =>
  style === "long"
    ? d.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" })
    : d.toLocaleDateString(locale(), { weekday: "short", day: "numeric", month: "short" });
export const weekdayShort = (d: Date): string => d.toLocaleDateString(locale(), { weekday: "short" }).replace(".", "");

/** „Gleich“ für Termine: 90 Minuten */
export const SOON = 90 * 60e3;
export const relDay = (d: Date): string =>
  [t("heute"), t("morgen"), t("übermorgen")][dayDiff(d)] ?? d.toLocaleDateString(locale(), { weekday: "long" });

export const duration = (ms: number): string => {
  const m = Math.max(1, Math.round(ms / 60e3));
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")} h`;
};

export const compass = (b: unknown): string =>
  typeof b === "number" ? ["N", "NO", "O", "SO", "S", "SW", "W", "NW"][Math.round(b / 45) % 8] : String(b ?? "");

/** Datum aus Kalender-Attribut („2026-10-14 00:00:00“) oder ISO-String lesen. */
export const parseDate = (v: unknown): Date | null => {
  if (!v) return null;
  const d = new Date(String(v).replace(" ", "T"));
  return Number.isNaN(d.getTime()) ? null : d;
};

export const stateOf = (hass: Hass | undefined, id?: string): HassEntity | undefined =>
  id ? hass?.states[id] : undefined;

export const valueOf = (hass: Hass | undefined, id?: string, attribute?: string): unknown => {
  const s = stateOf(hass, id);
  if (!s) return undefined;
  return attribute ? s.attributes?.[attribute] : s.state;
};

export const numberOf = (hass: Hass | undefined, id?: string, attribute?: string): number | null => {
  const n = parseFloat(String(valueOf(hass, id, attribute)));
  return Number.isFinite(n) ? n : null;
};

export const nameOf = (hass: Hass | undefined, id?: string): string =>
  (stateOf(hass, id)?.attributes.friendly_name as string) ?? id ?? "";

export const isAvailable = (s?: HassEntity): boolean => !!s && s.state !== "unavailable" && s.state !== "unknown";

/** Bereich einer Entität (direkt oder über das Gerät). */
export const areaIdOf = (hass: Hass, id: string): string | undefined => {
  const entry = hass.entities?.[id];
  return entry?.area_id ?? (entry?.device_id ? hass.devices?.[entry.device_id]?.area_id : undefined) ?? undefined;
};

export const areaOf = (hass: Hass, id: string): string | undefined => {
  const areaId = areaIdOf(hass, id);
  return areaId ? hass.areas?.[areaId]?.name : undefined;
};

const minutesOf = (hhmm?: string): number | null => {
  const m = hhmm?.match(/^(\d{1,2}):(\d{2})$/);
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
};

export function checkCondition(hass: Hass | undefined, c: Condition, ctx?: ConditionContext): boolean {
  switch (c.condition) {
    case "and":
      return (c.conditions ?? []).every((x) => checkCondition(hass, x, ctx));
    case "or":
      return (c.conditions ?? []).some((x) => checkCondition(hass, x, ctx));
    case "not":
      return !(c.conditions ?? []).some((x) => checkCondition(hass, x, ctx));
    case "display":
      return !ctx?.display || !c.displays?.length || c.displays.includes(ctx.display);
    case "orientation":
      return !ctx?.orientation || ctx.orientation === c.orientation;
    case "template":
      return !!hass && !!c.value_template && templateCondition(hass, c.value_template);
    case "changed": {
      const s = stateOf(hass, c.entity);
      if (!s) return false;
      const wanted = c.state === undefined || c.state === "" ? null : (Array.isArray(c.state) ? c.state : [c.state]).map(String);
      if (wanted && !wanted.includes(s.state)) return false;
      return (ctx?.at ?? Date.now()) - new Date(s.last_changed).getTime() <= (Number(c.minutes) || 10) * 60e3;
    }
  }
  if (c.condition === "time") {
    const at = new Date(ctx?.at ?? Date.now());
    const now = at.getHours() * 60 + at.getMinutes();
    const after = minutesOf(c.after);
    const before = minutesOf(c.before);
    if (after !== null && before !== null && after > before) return now >= after || now < before; // über Mitternacht
    return (after === null || now >= after) && (before === null || now < before);
  }
  if (!hass) return true;
  switch (c.condition) {
    case "state":
    case "not_state": {
      const v = String(valueOf(hass, c.entity, c.attribute));
      const match = (Array.isArray(c.state) ? c.state : [c.state]).map(String).includes(v);
      return c.condition === "state" ? match : !match;
    }
    case "numeric": {
      const n = numberOf(hass, c.entity, c.attribute);
      if (n === null) return false;
      return (c.above === undefined || n > c.above) && (c.below === undefined || n < c.below);
    }
    case "any_state": {
      const wanted = (Array.isArray(c.state) ? c.state : [c.state]).map(String);
      return (c.entities ?? []).some((id) => wanted.includes(String(hass.states[id]?.state)));
    }
    case "within_days": {
      const d = parseDate(valueOf(hass, c.entity, c.attribute ?? (c.entity.startsWith("calendar.") ? "start_time" : undefined)));
      if (!d) return false;
      const diff = dayDiff(d, ctx?.at ? new Date(ctx.at) : undefined);
      return diff >= 0 && diff <= c.days;
    }
    default:
      return true;
  }
}

export const checkConditions = (hass: Hass | undefined, conds?: Condition[], ctx?: ConditionContext): boolean =>
  !conds?.length || conds.every((c) => checkCondition(hass, c, ctx));

/** Ist eine Entität im kommenden Zeitraum fällig? (Müll, Termine) */
export const dueWithin = (hass: Hass | undefined, id: string | undefined, days: number): Date | null => {
  if (!id) return null;
  const d = parseDate(valueOf(hass, id, id.startsWith("calendar.") ? "start_time" : undefined));
  if (!d) return null;
  const diff = dayDiff(d);
  return diff >= 0 && diff <= days ? d : null;
};

/** Einzelheiten hinter einer Laufband-Zeile (Antippen): Titel, Text und Wertepaare */
export interface TickerDetail {
  title: string;
  body?: string;
  rows?: { name: string; value: string }[];
}
export type TickerLine = { icon?: string; /** kleines Bild statt Icon (Musik-Cover) */ img?: string; /** Logo der Quelle (Warnungen: DWD, NINA) */ logo?: string; text: string; tone?: "warn" | "bad"; detail?: TickerDetail; /** Text ohne „seit …“ – für Zeilen, die nach dem Ende stehen bleiben */ base?: string; /** steht als Warnung fest, der Rest wechselt daneben */ pin?: boolean };

/** Stufen von NINA/Wetterwarnungen (severity) und der DWD (warning_N_level 1–4) → Wort und Farbe der Zeile */
// amtliche Stufen: auch die niedrigste ist eine Warnung (DWD-Stufe 1 „Wetterwarnung“), kein bloßer Hinweis
const WARN_LEVEL: Record<string, ["Warnung" | "Markante Warnung" | "Unwetter" | "Extrem", "warn" | "bad"]> = {
  minor: ["Warnung", "warn"],
  moderate: ["Markante Warnung", "warn"],
  severe: ["Unwetter", "bad"],
  extreme: ["Extrem", "bad"],
};

/** Eine aktive Warnung – gleich, ob sie von NINA (alt oder neu) oder vom DWD kommt */
export interface WarningItem {
  headline: string;
  level: "minor" | "moderate" | "severe" | "extreme";
  start?: Date | null;
  end?: Date | null;
  description?: string;
  instruction?: string;
  sender?: string;
  /** Art der Warnung (DWD: „FROST“) */
  event?: string;
  /** Woher die Warnung kommt – für das Logo */
  source?: "dwd" | "nina";
  /** Betroffene Gebiete (NINA) bzw. Region (DWD) */
  areas?: string;
  /** Messwerte des DWD („minimum temperature: 0 - -3 °C“) */
  params?: string[];
  /** Warnfarbe des DWD (#ffeb3b) */
  color?: string;
  /** Mehr Informationen (NINA) */
  url?: string;
}

const LEVELS = ["minor", "moderate", "severe", "extreme"] as const;
const levelOf = (v: unknown): WarningItem["level"] => {
  const l = String(v ?? "").toLowerCase();
  return (LEVELS as readonly string[]).includes(l) ? (l as WarningItem["level"]) : "moderate";
};

/**
 * Neue NINA-Integration: Der Binärsensor („Warnung 1“) trägt nur noch eine Kennung – Überschrift, Absender, Schweregrad …
 * stehen in eigenen Sensoren desselben Geräts mit derselben Nummer („Überschrift 1“). Erkannt am Übersetzungsschlüssel,
 * sonst an der Entitäts-ID (deutsch oder englisch).
 */
const ninaParts = (hass: Hass | undefined, id: string): Partial<Record<"headline" | "sender" | "severity" | "description" | "instruction" | "expires" | "areas" | "url", string>> => {
  const reg = hass?.entities;
  const dev = reg?.[id]?.device_id;
  const n = /_(\d+)$/.exec(id)?.[1];
  if (!reg || !dev || !n) return {};
  const out: Record<string, string> = {};
  for (const e of Object.values(reg)) {
    if (e.device_id !== dev || e.entity_id === id || !e.entity_id.startsWith("sensor.") || !e.entity_id.endsWith(`_${n}`)) continue;
    const key = `${e.translation_key ?? ""} ${e.entity_id}`;
    const kind = /headline|uberschrift|ueberschrift/.test(key)
      ? "headline"
      : /sender|absender/.test(key)
        ? "sender"
        : /severity|schweregrad/.test(key)
          ? "severity"
          : /description|beschreibung/.test(key)
            ? "description"
            : /recommended|instruction|empfehlung/.test(key)
              ? "instruction"
              : /expires|ablauf|gultig_bis/.test(key)
                ? "expires"
                : /affected|betroffen/.test(key)
                  ? "areas"
                  : /url|informationen|web/.test(key)
                    ? "url"
                    : "";
    const st = hass!.states[e.entity_id];
    if (kind && st && isAvailable(st)) out[kind] = st.state;
  }
  return out;
};

/** Woher Warnungen kommen – für Widgets, die bei jeder Änderung daran neu zeichnen sollen */
export const warningSources = (hass: Hass | undefined, ids?: string[]): string[] =>
  Object.values(hass?.states ?? {})
    .filter((s) =>
      ids?.length
        ? ids.includes(s.entity_id) || hass!.entities?.[s.entity_id]?.platform === "nina"
        : (s.entity_id.startsWith("binary_sensor.") && (s.attributes.device_class === "safety" || s.attributes.headline !== undefined)) ||
          s.attributes.warning_count !== undefined ||
          hass!.entities?.[s.entity_id]?.platform === "nina",
    )
    .map((s) => s.entity_id);

/**
 * Aktive Warnungen mit ihrem Inhalt: NINA (Attribute am Binärsensor oder – neue Integration – eigene Sensoren je
 * Meldung) und DWD (warning_count, warning_N_…). Ohne `ids` automatisch alles, was so aussieht. Dieselbe Meldung von
 * NINA und DWD erscheint nur einmal; schwere zuerst.
 */
export const warningsOf = (hass: Hass | undefined, ids?: string[]): WarningItem[] => {
  const states = hass?.states ?? {};
  const list = ids?.length ? ids : Object.keys(states);
  const items: WarningItem[] = [];
  const seen = new Set<string>();
  const add = (w: WarningItem) => {
    const key = w.headline.toLowerCase().replace(/\s+/g, " ").trim();
    if (!key || seen.has(key)) return;
    seen.add(key);
    items.push(w);
  };
  const text = (v: unknown) => (v == null || v === "" ? undefined : String(v).trim());
  for (const id of list) {
    const s = states[id];
    if (!s || !isAvailable(s)) continue;
    const a = s.attributes;
    if (id.startsWith("binary_sensor.") && s.state === "on") {
      const p = a.headline ? {} : ninaParts(hass, id);
      const known = a.headline ?? p.headline;
      // ohne Inhalt nur, wenn ausdrücklich gewählt – dann wenigstens mit Namen
      const headline = known ?? (ids?.length ? a.friendly_name : undefined);
      if (!headline || !(ids?.length || known)) continue;
      add({
        headline: String(headline),
        level: levelOf(a.severity ?? p.severity),
        start: parseDate(a.start ?? a.onset),
        end: parseDate(a.expires ?? p.expires),
        description: text(a.description ?? p.description),
        instruction: text(a.recommended_actions ?? a.instruction ?? p.instruction),
        sender: text(a.sender ?? p.sender),
        source: "nina",
        areas: text(a.affected_areas ?? p.areas),
        url: text(a.web ?? p.url),
      });
    } else if (id.startsWith("sensor.") && Number(a.warning_count) > 0) {
      for (let n = 1; n <= Number(a.warning_count); n++) {
        const headline = a[`warning_${n}_headline`] ?? a[`warning_${n}_name`];
        if (!headline) continue;
        add({
          headline: String(headline),
          level: LEVELS[Number(a[`warning_${n}_level`]) - 1] ?? "moderate",
          start: parseDate(a[`warning_${n}_start`]),
          end: parseDate(a[`warning_${n}_end`]),
          description: text(a[`warning_${n}_description`]),
          instruction: text(a[`warning_${n}_instruction`]),
          sender: "Deutscher Wetterdienst",
          source: "dwd",
          event: text(a[`warning_${n}_name`]),
          areas: text(a.region_name),
          color: text(a[`warning_${n}_color`]),
          params: Object.entries((a[`warning_${n}_parameters`] ?? {}) as Record<string, unknown>).map(([k, v]) => `${k}: ${String(v).replace(/\[(.+?)\]/g, "$1")}`),
        });
      }
    }
  }
  return items.sort((x, y) => LEVELS.indexOf(y.level) - LEVELS.indexOf(x.level));
};

/** Zeitraum einer Warnung: „heute 07:35 – 18:35“, „ab morgen 06:00“, „bis heute 18:00“ */
export const warningSpan = (w: WarningItem): string => {
  const when = (d: Date) => `${relDay(d)} ${fmtTime(d)}`;
  if (w.start && w.end) return dayDiff(w.start) === dayDiff(w.end) ? `${relDay(w.start)} ${fmtTime(w.start)} – ${fmtTime(w.end)}` : `${when(w.start)} – ${when(w.end)}`;
  if (w.start) return t("ab {when}", { when: when(w.start) });
  return w.end ? t("bis {when}", { when: when(w.end) }) : "";
};

/** Stufe einer Warnung als Wort und Farbe */
export const warningLevel = (w: WarningItem): [string, "warn" | "bad"] => {
  const [word, tone] = WARN_LEVEL[w.level];
  return [t(word), tone];
};

/** Logo der Warnquelle – dieselben Markenbilder, die HA bei seinen Integrationen zeigt */
export const sourceLogo = (source?: WarningItem["source"]): string | undefined =>
  source ? `https://brands.home-assistant.io/_/${source === "dwd" ? "dwd_weather_warnings" : "nina"}/icon.png` : undefined;

/** Aktive Warnungen als Zeilen fürs Laufband – mit Einzelheiten zum Antippen */
export const warningLines = (hass: Hass | undefined, ids?: string[]): TickerLine[] =>
  warningsOf(hass, ids).map((w) => {
    const [word, tone] = warningLevel(w);
    const headline = w.headline.replace(/\s+/g, " ").trim().slice(0, 160);
    const when = (d: Date) => `${relDay(d)} ${fmtTime(d)}`;
    const body = [w.description, w.instruction].filter(Boolean).join("\n\n").slice(0, 1200);
    const rows = [
      { name: t("Stufe"), value: word },
      ...(w.sender ? [{ name: t("Sender"), value: w.sender }] : []),
      ...(w.start ? [{ name: t("Gültig ab"), value: when(w.start) }] : []),
      ...(w.end ? [{ name: t("Gültig bis"), value: when(w.end) }] : []),
    ];
    return { icon: "mdi:alert", logo: sourceLogo(w.source), tone, text: `${word}: ${headline}${w.end ? ` · ${t("bis {when}", { when: when(w.end) })}` : ""}`, detail: { title: headline, body: body || undefined, rows } };
  });

const minutesSince = (s: HassEntity, now: number) => Math.floor((now - new Date(s.last_changed).getTime()) / 60e3);
const sinceText = (min: number) => (min >= 1 ? (min < 90 ? t("seit {n} min", { n: min }) : t("seit {n} h", { n: Math.round(min / 60) })) : "");
const nameOfEntity = (s: HassEntity | undefined, id?: string) => (s?.attributes.friendly_name as string | undefined) || id || "";

/** Zustand als lesbarer Text: Zeitpunkte als Uhrzeit (morgen/Wochentag), Zahlen mit Einheit, unbekannt als „–“ */
const stateText = (hass: Hass | undefined, s: HassEntity | undefined): string => {
  if (!isAvailable(s)) return "–";
  const unit = s!.attributes.unit_of_measurement as string | undefined;
  if (s!.attributes.device_class === "timestamp") {
    const d = parseDate(s!.state);
    return d ? `${dayDiff(d) === 0 ? "" : `${relDay(d)} `}${fmtTime(d)}` : "–";
  }
  const n = Number(s!.state);
  if (s!.state !== "" && Number.isFinite(n)) return `${fmt(n, Math.abs(n) >= 100 || Number.isInteger(n) ? 0 : 1)}${unit ? ` ${unit}` : ""}`;
  // Zustände wie Home Assistant sie anzeigt („Hauptbürste blockiert“ statt „main_brush_jammed“)
  const format = (hass as { formatEntityState?: (s: HassEntity) => string } | undefined)?.formatEntityState;
  return format ? format(s!) : s!.state;
};

/**
 * Platzhalter im Text einer Zeile: {state} = Zustand der Entität, {message} = eines ihrer Attribute,
 * {sensor.ladestand} = Zustand einer anderen Entität. Unbekanntes bleibt stehen, damit Tippfehler auffallen.
 */
export const fillText = (hass: Hass | undefined, text: string, s?: HassEntity): string =>
  text.replace(/\{([a-z_]+(?:\.[a-z0-9_]+)?)\}/g, (m, key: string) => {
    if (key.includes(".")) return hass?.states[key] ? stateText(hass, hass.states[key]) : m;
    if (key === "state") return stateText(hass, s);
    const v = s?.attributes[key];
    return v == null ? m : String(v);
  });

/** Trifft die Bedingung der Zeile (Zustand oder Schwelle, „erst nach“) für diese Entität zu? */
const matches = (s: HassEntity | undefined, it: HomeTickerItem, now: number): s is HassEntity => {
  if (!isAvailable(s)) return false;
  const numeric = it.above != null || it.below != null;
  const n = parseFloat(s!.state);
  // Zustand: mehrere mit Komma („cleaning,returning“), „!“ davor = alle außer diesen („!none“)
  const want = String(it.state ?? "on").trim();
  const not = want.startsWith("!");
  const list = (not ? want.slice(1) : want).split(",").map((x) => x.trim());
  const hit = numeric ? Number.isFinite(n) && (it.above == null || n > Number(it.above)) && (it.below == null || n < Number(it.below)) : list.includes(s!.state) !== not;
  return hit && !(it.after && minutesSince(s!, now) < Number(it.after));
};

/** Wert einer Entität als Text (mit Einheit) oder „seit …“ bei Zuständen */
const valueText = (s: HassEntity, it: HomeTickerItem, now: number) => {
  if (it.above != null || it.below != null) {
    const n = parseFloat(s.state);
    const unit = s.attributes.unit_of_measurement as string | undefined;
    return `${fmt(n, Math.abs(n) >= 100 ? 0 : 1)}${unit ? ` ${unit}` : ""}`;
  }
  return sinceText(minutesSince(s, now)) || t("gerade");
};

/**
 * Musik im Laufband: eine Zeile je laufendem Titel (Gruppen zeigen ihn nur einmal) – mit kleinem Cover.
 * Text: {title}, {artist}, {album}, {where}; Standard „Titel – Künstler · Raum“.
 */
const musicLines = (hass: Hass | undefined, it: HomeTickerItem): TickerLine[] => {
  const ids = it.entities?.length ? it.entities : Object.keys(hass?.states ?? {}).filter((id) => id.startsWith("media_player."));
  const seen = new Set<string>();
  const out: TickerLine[] = [];
  for (const id of ids) {
    const s = stateOf(hass, id);
    const a = s?.attributes ?? {};
    if (s?.state !== "playing" || !a.media_title) continue;
    const key = `${a.media_title}|${a.media_artist ?? ""}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const where = nameOfEntity(s, id);
    const text = it.text
      ? it.text.replace(/\{title\}/g, String(a.media_title)).replace(/\{artist\}/g, String(a.media_artist ?? "")).replace(/\{album\}/g, String(a.media_album_name ?? "")).replace(/\{where\}/g, where)
      : [[a.media_title, a.media_artist].filter(Boolean).join(" – "), where].join(" · ");
    const pic = it.cover === false ? undefined : (a.entity_picture as string | undefined);
    const line: TickerLine = { icon: it.icon ?? (pic ? undefined : "music"), img: pic, text, base: text };
    const rows = [
      [t("Titel"), a.media_title],
      [t("Künstler"), a.media_artist],
      [t("Album"), a.media_album_name],
      [t("Raum"), where],
    ]
      .filter(([, v]) => v)
      .map(([name, value]) => ({ name: String(name), value: String(value) }));
    out.push(it.detail === false ? line : { ...line, detail: { title: String(a.media_title), rows } });
  }
  return out;
};

const RAIN = ["rainy", "pouring", "lightning-rainy", "snowy-rainy", "hail"];

/**
 * „Passt nicht zusammen“: offene Fenster/Türen, während im selben Bereich die Heizung läuft, es regnet oder
 * niemand zu Hause ist. Fenster = binary_sensor mit device_class window/door/opening (oder `entities`).
 */
const conflictLines = (hass: Hass | undefined, it: HomeTickerItem, now: number): TickerLine[] => {
  if (!hass) return [];
  const checks = it.checks?.length ? it.checks : ["heating", "rain", "away"];
  const after = Number(it.after ?? 2);
  const ids = it.entities?.length
    ? it.entities
    : Object.keys(hass.states).filter((id) => id.startsWith("binary_sensor.") && ["window", "door", "opening"].includes(String(hass.states[id].attributes.device_class)));
  const open = ids.filter((id) => !it.exclude?.includes(id) && hass.states[id]?.state === "on" && minutesSince(hass.states[id], now) >= after);
  if (!open.length) return [];
  const where = (id: string) => areaOf(hass, id) || nameOfEntity(hass.states[id], id);
  const rows = (list: string[]) => list.map((id) => ({ name: `${where(id)} · ${nameOfEntity(hass.states[id], id)}`, value: sinceText(minutesSince(hass.states[id], now)) || t("gerade") }));
  const line = (icon: string, text: string, list: string[]): TickerLine => {
    const l: TickerLine = { icon: it.icon ?? icon, text, base: text, tone: "warn" };
    return it.detail === false ? l : { ...l, detail: { title: text, rows: rows(list) } };
  };
  const out: TickerLine[] = [];
  if (checks.includes("heating")) {
    const heating = Object.keys(hass.states).filter((id) => {
      const s = hass.states[id];
      if (!id.startsWith("climate.") || !isAvailable(s)) return false;
      const a = s.attributes;
      return a.hvac_action != null ? a.hvac_action === "heating" : s.state === "heat" && Number(a.temperature) > Number(a.current_temperature);
    });
    const rooms = new Map<string, string[]>();
    for (const c of heating) {
      const area = areaOf(hass, c);
      const hits = area ? open.filter((id) => areaOf(hass, id) === area) : [];
      if (area && hits.length) rooms.set(area, [...new Set([...(rooms.get(area) ?? []), ...hits])]);
    }
    for (const [area, list] of rooms) out.push(line("mdi:radiator", (it.text || t("{area}: Fenster offen, Heizung läuft")).replace(/\{area\}/g, area), list));
  }
  const places = [...new Set(open.map(where))].join(", ");
  const weather = Object.values(hass.states).find((s) => s.entity_id.startsWith("weather.") && isAvailable(s));
  if (checks.includes("rain") && weather && RAIN.includes(weather.state)) out.push(line("mdi:weather-pouring", t("Regen – offen: {places}", { places }), open));
  const persons = Object.values(hass.states).filter((s) => s.entity_id.startsWith("person."));
  if (checks.includes("away") && persons.length && !persons.some((s) => s.state === "home")) out.push(line("mdi:home-export-outline", t("Niemand zu Hause – offen: {places}", { places }), open));
  return out;
};

/** Letzte Mitteilungen des Displays (Mitteilungszentrale im Speicher des Geräts), neueste zuerst, höchstens 5 */
const historyLines = (it: HomeTickerItem, now: number, displayId?: string): TickerLine[] => {
  let list: { kind: string; icon?: string; title: string; at: number; count?: number }[] = [];
  try {
    list = JSON.parse(localStorage.getItem(`ambiframe-history-${displayId ?? ""}`) ?? "[]");
  } catch {
    return [];
  }
  const since = now - (Number(it.minutes) || 60) * 60e3;
  // Gleiche Titel zu einer Zeile (Zahl addiert, Zeit der letzten)
  const merged: typeof list = [];
  for (const h of list.filter((h) => h.at >= since).reverse()) {
    const same = merged.find((x) => x.title === h.title);
    if (same) same.count = (same.count ?? 1) + (h.count ?? 1);
    else merged.push({ ...h });
  }
  return merged.slice(0, 5).map((h) => {
    const base = `${h.title}${(h.count ?? 1) > 1 ? ` ${h.count}×` : ""}`;
    return { icon: h.icon ?? (h.kind === "alarm" ? "mdi:doorbell" : h.kind === "live" ? "mdi:cctv" : it.icon ?? "mdi:bell-outline"), text: `${base} · ${ago(new Date(h.at))}`, base: h.title };
  });
};

/** Zeilen einer einzelnen Konfigurationszeile, die jetzt zutreffen */
const hitLines = (hass: Hass | undefined, it: HomeTickerItem, now: number, displayId?: string): TickerLine[] => {
  const withDetail = (l: TickerLine, detail: TickerDetail): TickerLine => (it.detail === false ? l : { ...l, detail });
  if (it.kind === "history") return historyLines(it, now, displayId);
  if (it.kind === "conflicts") return conflictLines(hass, it, now);
  if (it.kind === "holidays")
    return holidayLines(holidayData(hass), it).map((l) => withDetail({ icon: it.icon ?? l.icon, text: l.text }, { title: l.text, body: l.info || undefined }));
  if (it.kind === "warnings") return warningLines(hass, it.warn_entities).map((l) => ({ ...l, icon: it.icon ?? l.icon, detail: it.detail === false ? undefined : l.detail }));
  if (it.kind === "batteries") {
    const low = batteryOverview(hass, { threshold: Number(it.below ?? 15), exclude: it.exclude }).low;
    const rows = low.map((b) => ({ name: b.name, value: b.level == null ? t("schwach") : `${fmt(b.level, 0)} %` }));
    return low.map((b) => withDetail({ icon: it.icon ?? "mdi:battery-alert", text: `${it.text || t("Akku")} ${b.name}${b.level == null ? "" : ` ${fmt(b.level, 0)} %`}` }, { title: t("Schwache Akkus"), rows }));
  }
  if (it.kind === "music") return musicLines(hass, it);
  if (it.kind === "group") {
    const hits = (it.entities ?? []).map((id) => ({ id, s: stateOf(hass, id) })).filter((h) => matches(h.s, it, now)) as { id: string; s: HassEntity }[];
    if (hits.length < Math.max(1, Number(it.min) || 1)) return [];
    const names = it.names === "area" ? [...new Set(hits.map((h) => (hass && areaOf(hass, h.id)) || nameOfEntity(h.s, h.id)))] : hits.map((h) => nameOfEntity(h.s, h.id));
    const text = (it.text || "{names}").replace(/\{n\}/g, String(hits.length)).replace(/\{names\}/g, names.join(", "));
    const rows = hits.map((h) => ({ name: it.names === "area" ? `${(hass && areaOf(hass, h.id)) || nameOfEntity(h.s, h.id)} · ${nameOfEntity(h.s, h.id)}` : nameOfEntity(h.s, h.id), value: valueText(h.s, it, now) }));
    return [withDetail({ icon: it.icon, text, base: text }, { title: text, rows })];
  }
  const s = stateOf(hass, it.entity);
  if (!matches(s, it, now)) return [];
  const numeric = it.above != null || it.below != null;
  const n = parseFloat(s.state);
  const min = minutesSince(s, now);
  const name = it.text ? fillText(hass, it.text, s) : nameOfEntity(s, it.entity);
  const unit = s.attributes.unit_of_measurement as string | undefined;
  // Bei Werten ist last_changed die letzte Änderung des Werts, nicht der Moment der Überschreitung – daher ohne „seit“
  // Eigener Text mit Platzhaltern ({state}, {attribut}) bringt den Wert schon mit – nichts anhängen
  const tail = numeric && it.text && /\{[a-z_.0-9]+\}/.test(it.text) ? "" : numeric ? ` ${fmt(n, Math.abs(n) >= 100 ? 0 : 1)}${unit ? ` ${unit}` : ""}` : min >= 1 ? ` · ${sinceText(min)}` : "";
  const when = new Date(s.last_changed);
  return [
    withDetail({ icon: it.icon, text: `${name}${tail}`, base: name }, {
      title: name,
      rows: [{ name: t("Zustand"), value: numeric ? `${fmt(n, 1)}${unit ? ` ${unit}` : ""}` : s.state }, { name: t("Seit"), value: `${fmtTime(when)} · ${ago(when)}` }],
    }),
  ];
};

/** Zuletzt gezeigte Zeilen je Eintrag – damit Ereignisse nach ihrem Ende noch `hold` Minuten stehen bleiben */
export type TickerMemory = Map<string, { at: number; line: TickerLine }>;

/**
 * Nächste Zeile für das laufende Band: zuerst eine, die in dieser Runde noch nicht lief (neue Meldungen kommen so
 * direkt hinter die gerade sichtbare), sonst beginnt eine neue Runde. Zahlen zählen nicht zur Identität –
 * „Laden 41 %“ und „Laden 42 %“ sind dieselbe Zeile, „Fenster 1“ und „Fenster 2“ nicht.
 */
export const tickerKey = (l: TickerLine): string => `${l.icon ?? ""}|${(l.base ?? l.text).replace(/\d+([.,]\d+)?\s*(%|°\w?|kWh|kW|W|km|min|h|€)/g, "#")}`;

export const nextInRound = <T>(items: T[], seen: Set<string>, key: (item: T) => string): T => {
  let item = items.find((i) => !seen.has(key(i)));
  if (!item) {
    seen.clear();
    item = items[0];
  }
  seen.add(key(item));
  return item;
};

export const nextTickerLine = (lines: TickerLine[], seen: Set<string>): TickerLine => nextInRound(lines, seen, tickerKey);

/**
 * Zeilen des Laufbands für Zuhause, die gerade zutreffen – oder noch stehen bleiben (hold). Warnungen laufen vorweg.
 * shortcut: das Erinnern liegt im Speicher der Seite; nach einem Neuladen erkennen nur Ein/Aus-Sensoren (Bewegung,
 * Klingel) ein gerade beendetes Ereignis wieder (über ihre letzte Änderung).
 */
export const tickerLines = (hass: Hass | undefined, items?: HomeTickerItem[], now = Date.now(), displayId?: string, memory?: TickerMemory): TickerLine[] => {
  const out: TickerLine[] = [];
  (items ?? []).forEach((it, idx) => {
    if (it.enabled === false || (it.displays?.length && displayId && !it.displays.includes(displayId))) return;
    // Eigene Kombinationen: Zeile nur, wenn außerdem diese Bedingungen gelten (z. B. Fenster offen UND Heizung an)
    if (it.show_if?.length && !checkConditions(hass, it.show_if, { display: displayId })) return;
    const lines = hitLines(hass, it, now, displayId);
    const hold = Number(it.hold) || 0;
    if (hold > 0) {
      const seen = new Set<string>();
      for (const l of lines) {
        const key = `${idx}|${l.base ?? l.text}`;
        seen.add(key);
        memory?.set(key, { at: now, line: l });
      }
      for (const [key, m] of memory ?? []) {
        if (!key.startsWith(`${idx}|`) || seen.has(key) || now - m.at >= hold * 60e3) continue;
        lines.push({ ...m.line, text: `${m.line.base ?? m.line.text} · ${ago(new Date(m.at))}` });
        seen.add(key);
      }
      // Nach einem Neuladen: ein Ein/Aus-Sensor, der gerade wieder auf „aus“ ging, war eben noch an
      const s = !it.kind ? stateOf(hass, it.entity) : undefined;
      if (!lines.length && s && isAvailable(s) && (it.state ?? "on") === "on" && s.state === "off" && /^(binary_sensor|input_boolean|switch)\./.test(it.entity ?? "") && now - new Date(s.last_changed).getTime() < hold * 60e3)
        lines.push({ icon: it.icon, text: `${it.text || nameOfEntity(s, it.entity)} · ${ago(new Date(s.last_changed))}`, base: it.text || nameOfEntity(s, it.entity) });
    }
    out.push(...(it.pin ? lines.map((l) => ({ ...l, pin: true, tone: l.tone ?? ("bad" as const) })) : lines));
  });
  if (memory) for (const [k, m] of memory) if (now - m.at > 3600e3) memory.delete(k);
  // Warnungen laufen vorweg
  return out.sort((a, b) => (b.tone === "bad" ? 2 : b.tone ? 1 : 0) - (a.tone === "bad" ? 2 : a.tone ? 1 : 0));
};

/** „gerade“, „vor 12 min“, „vor 3 h“, „gestern 18:04“ */
export const ago = (iso?: string | Date, now = Date.now()): string => {
  if (!iso) return "";
  const when = typeof iso === "string" ? new Date(iso) : iso;
  const min = Math.round((now - when.getTime()) / 60e3);
  if (min < 1) return t("gerade");
  if (min < 60) return t("vor {n} min", { n: min });
  if (min < 12 * 60) return t("vor {n} h", { n: Math.round(min / 60) });
  return dayDiff(when) === -1 ? t("gestern {time}", { time: fmtTime(when) }) : when.toLocaleDateString(locale(), { weekday: "short", day: "numeric", month: "short" });
};

/** Zustand einer Person/eines Trackers lesbar: home → Zuhause, not_home → Unterwegs, Zone → Name der Zone. */
export const placeOf = (hass: Hass | undefined, state?: string): string => {
  if (!state) return "–";
  if (state === "home") return t("Zuhause");
  if (state === "not_home") return t("Unterwegs");
  const zone = Object.values(hass?.states ?? {}).find((s) => s.entity_id.startsWith("zone.") && (s.attributes.friendly_name === state || s.entity_id === `zone.${state}`));
  return (zone?.attributes.friendly_name as string) ?? state;
};

/** Entfernung in km zwischen zwei Koordinaten (Haversine). */
export const distanceKm = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const r = (d: number) => (d * Math.PI) / 180;
  const a = Math.sin(r(lat2 - lat1) / 2) ** 2 + Math.cos(r(lat1)) * Math.cos(r(lat2)) * Math.sin(r(lon2 - lon1) / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

/** Tage bis zur Abholung: Zahl, Datum „TT.MM.JJJJ“ oder Datums-Attribute (waste_collection_schedule) */
export const binDays = (hass: Hass | undefined, id: string): number | null => {
  const s = stateOf(hass, id);
  if (!s) return null;
  const n = parseFloat(s.state);
  if (Number.isFinite(n) && /^\d+(\.\d+)?$/.test(s.state.trim())) return n;
  const m = s.state.match(/(\d{1,2})\.(\d{1,2})\.(\d{4})/);
  if (m) return dayDiff(new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1])));
  const dates = Object.keys(s.attributes).filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k)).sort();
  const next = dates.map((d) => parseDate(d)).find((d) => d && dayDiff(d) >= 0);
  return next ? dayDiff(next) : null;
};

/** Eigenes CSS in einem Shadow-Root halten (ein <style>, nur bei Änderung neu) */
export const customStyle = (root: ParentNode, text?: string): void => {
  let el = [...(root as Element).children].find((x) => x.classList.contains("af-custom")) as HTMLStyleElement | undefined;
  if (!text?.trim()) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("style");
    el.className = "af-custom";
    root.appendChild(el);
  }
  if (el.textContent !== text) el.textContent = text;
};

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

/** Objekte zusammenführen: Werte aus `over` gewinnen, verschachtelte Objekte (Farben, Schriften) werden gemischt. */
const merge = <T extends Record<string, unknown>>(base: T, over?: Record<string, unknown>): T => {
  if (!over) return base;
  const out: Record<string, unknown> = { ...base };
  for (const [k, v] of Object.entries(over)) {
    if (v === undefined || v === null || v === "") continue;
    out[k] = isObj(v) && isObj(out[k]) ? merge(out[k] as Record<string, unknown>, v) : v;
  }
  return out as T;
};

/** Alle Kacheln: die der Seiten und die festen, die auf jeder Seite stehen */
export const allTiles = (config?: Pick<AmbiframeConfig, "pages" | "fixed">): WidgetConfig[] => [...(config?.pages ?? []).flatMap((p) => p.widgets ?? []), ...(config?.fixed ?? [])];

/** Konfiguration aus Sicht eines Displays: dessen Design- und Foto-Vorgaben über die allgemeinen gelegt. */
export const effectiveConfig = (config: AmbiframeConfig | undefined, displayId?: string): AmbiframeConfig | undefined => {
  const d = config?.displays.find((x) => x.id === displayId);
  if (!config || !d || (!d.design && !d.photos)) return config;
  const design = merge(config.design as Record<string, unknown>, d.design as Record<string, unknown>) as AmbiframeConfig["design"];
  // Eigenes CSS ergänzt das allgemeine statt es zu ersetzen
  if (d.design?.css && config.design.css) design.css = `${config.design.css}\n${d.design.css}`;
  return {
    ...config,
    design,
    photos: merge(config.photos as Record<string, unknown>, d.photos as Record<string, unknown>) as AmbiframeConfig["photos"],
  };
};

/* ───────── Akkus ───────── */

export interface BatteryItem {
  id: string;
  name: string;
  /** Prozent, null bei reinem „schwach“-Melder */
  level: number | null;
  charging: boolean;
  kind: "phone" | "tablet" | "watch" | "other";
  /** Vorhersage aus dem Verlauf: wann er leer ist, oder hält noch über ein Jahr */
  until?: Date;
  far?: boolean;
}

export interface BatteryOptions {
  /** Immer zeigen (z. B. iPhones, iPads, Watches); leer = automatisch aus der Companion-App */
  devices?: (string | { entity: string; name?: string })[];
  /** Zubehör erscheint unter diesem Wert (Standard 21 %) */
  threshold?: number;
  exclude?: string[];
  /** false = nur Prozent, keine Vorhersage */
  forecast?: boolean;
  /** Zubehör erscheint auch, wenn es laut Vorhersage in so vielen Wochen leer ist (Standard 6) */
  weeks?: number;
}

/** Ab hier drängt es: Batterie besorgen */
export const BATTERY_URGENT_DAYS = 14;
export const daysUntil = (d: Date): number => (d.getTime() - Date.now()) / 864e5;

/** Vorhersage in Worten: tagesgenau nur, solange es nah ist; kurz für schmale Kacheln */
export const untilText = (b: Pick<BatteryItem, "until" | "far">, short = false): string => {
  if (!b.until) return !b.far ? "" : short ? t("über 1 Jahr") : t("reicht noch über ein Jahr");
  const days = daysUntil(b.until);
  if (days < 5) return short ? t("wenige Tage") : t("nur noch wenige Tage");
  if (short) return days <= 45 ? t("bis {day}", { day: b.until.toLocaleDateString(locale(), { day: "numeric", month: "short" }) }) : t("bis {month}", { month: b.until.toLocaleDateString(locale(), days > 270 ? { month: "short", year: "numeric" } : { month: "long" }) });
  if (days <= 45) return t("reicht bis etwa {day}", { day: b.until.toLocaleDateString(locale(), { day: "numeric", month: "long" }) });
  return t("reicht bis etwa {month}", { month: b.until.toLocaleDateString(locale(), days > 270 ? { month: "long", year: "numeric" } : { month: "long" }) });
};

const BATTERY_SUFFIX = /\s*(battery level|batteriestand|batterie|battery|akku)\s*$/i;
const LOW_TEXT = /^(low|niedrig|schwach|critical|kritisch)$/i;

const batteryKind = (text: string): BatteryItem["kind"] =>
  /watch/i.test(text) ? "watch" : /ipad|tablet|tab[ _]/i.test(text) ? "tablet" : /iphone|phone|pixel|galaxy/i.test(text) ? "phone" : "other";

/**
 * Akku-Übersicht: Geräte (immer, mit Ladezustand) und Zubehör, dessen Batterie unter `threshold` liegt
 * (oder das „schwach“ meldet). Geräte der Companion-App: …_battery_level mit passendem …_battery_state.
 */
export const batteryOverview = (hass: Hass | undefined, o: BatteryOptions = {}, forecasts: BatteryForecasts = {}): { devices: BatteryItem[]; low: BatteryItem[] } => {
  const states = hass?.states ?? {};
  const soon = Number(o.weeks ?? 6) * 7;
  const forecast = (id: string): Pick<BatteryItem, "until" | "far"> => {
    const f = o.forecast === false ? undefined : forecasts[id];
    return f?.until ? { until: new Date(f.until) } : f?.far ? { far: true } : {};
  };
  const threshold = Number(o.threshold ?? 21);
  const exclude = new Set(o.exclude ?? []);
  const nameOfState = (id: string) => String(states[id]?.attributes.friendly_name ?? id).replace(BATTERY_SUFFIX, "").trim();
  const listed = (o.devices ?? []).map((d) => (typeof d === "string" ? { entity: d } : d)).filter((d) => d.entity);
  const auto = Object.keys(states)
    .filter((id) => id.startsWith("sensor.") && id.endsWith("_battery_level") && states[id.replace(/_level$/, "_state")])
    .map((entity) => ({ entity, name: undefined as string | undefined }));
  const devices = (listed.length ? listed : auto)
    .filter((d) => states[d.entity] && !exclude.has(d.entity))
    .map((d): BatteryItem => {
      const s = states[d.entity];
      const level = parseFloat(s.state);
      const charge = states[d.entity.replace(/_level$/, "_state")]?.state ?? "";
      const name = d.name || nameOfState(d.entity);
      return {
        id: d.entity,
        name,
        level: Number.isFinite(level) ? level : null,
        charging: /^(charging|full|lädt|voll)$/i.test(charge) || s.attributes.is_charging === true,
        kind: batteryKind(`${d.entity} ${name}`),
        ...forecast(d.entity),
      };
    });
  const skip = new Set(devices.flatMap((d) => [d.id, d.id.replace(/_level$/, "_state")]));
  const low: BatteryItem[] = [];
  for (const [id, s] of Object.entries(states)) {
    if (skip.has(id) || exclude.has(id) || s.attributes.device_class !== "battery") continue;
    if (s.state === "unavailable" || s.state === "unknown") continue;
    if (id.startsWith("binary_sensor.")) {
      if (s.state === "on") low.push({ id, name: nameOfState(id), level: null, charging: false, kind: "other" });
      continue;
    }
    if (!id.startsWith("sensor.")) continue;
    const level = parseFloat(s.state);
    const f = forecast(id);
    const ends = !!f.until && daysUntil(f.until) <= soon;
    if (Number.isFinite(level) ? s.attributes.unit_of_measurement === "%" && (level < threshold || ends) : LOW_TEXT.test(s.state)) {
      low.push({ id, name: nameOfState(id), level: Number.isFinite(level) ? level : null, charging: false, kind: "other", ...f });
    }
  }
  // Das Dringendste zuerst; ohne Vorhersage zählt ein Prozent wie ein Tag
  const rank = (b: BatteryItem) => (b.until ? daysUntil(b.until) : b.far ? 366 : b.level ?? -1);
  low.sort((a, b) => rank(a) - rank(b));
  return { devices, low };
};

/** Sendezeit einer Ausgabe: „20:00“, an einem anderen Tag „Mo 20:00“; leer ohne gültige Angabe */
export const editionTime = (iso?: string): string => {
  const d = new Date(iso || NaN);
  return Number.isNaN(d.getTime()) ? "" : dayDiff(d) ? `${weekdayShort(d)} ${fmtTime(d)}` : fmtTime(d);
};

/** Seitenverhältnis eines Videos als --ar an das Element (für Größe im Originalformat per CSS) */
export const videoRatio = (e: Event): void => {
  const v = e.target as HTMLVideoElement;
  if (v.videoWidth && v.videoHeight) v.style.setProperty("--ar", String(v.videoWidth / v.videoHeight));
};

/** Gerätespeicher – in privaten Fenstern gesperrt, dann gilt alles nur bis zum Neuladen */
export const readLocal = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
export const writeLocal = (key: string, value: string): void => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* privates Fenster */
  }
};

/** Eintrag der Mitteilungszentrale (was auf einem Display erschienen ist) */
export interface HistoryEntry {
  id: string;
  kind: string;
  icon?: string;
  title: string;
  where?: string;
  at: number;
  /** Wiederholungen innerhalb von 15 min sind eine Zeile: wie oft, und wann das erste Mal */
  count?: number;
  first?: number;
}

/** Mitteilungen eines Displays aus dem Speicher des Geräts (älteste zuerst) */
export const readHistory = (displayId?: string): HistoryEntry[] => {
  try {
    return JSON.parse(localStorage.getItem(`ambiframe-history-${displayId ?? ""}`) ?? "[]") as HistoryEntry[];
  } catch {
    return [];
  }
};

/** Neueste zuerst; gleiche Meldungen (außer Alarmen, deren Uhrzeit zählt) je Tag zu einer Zeile, Orte gesammelt */
export const mergeHistory = (list: HistoryEntry[]): HistoryEntry[] => {
  const out: HistoryEntry[] = [];
  const places = (...w: (string | undefined)[]) => [...new Set(w.flatMap((x) => (x ?? "").split(", ")).filter(Boolean))].join(", ") || undefined;
  for (const h of [...list].reverse()) {
    const same = h.kind !== "alarm" && out.find((x) => x.kind === h.kind && x.title === h.title && new Date(x.at).toDateString() === new Date(h.at).toDateString());
    if (!same) out.push({ ...h });
    else {
      same.count = (same.count ?? 1) + (h.count ?? 1);
      same.first = h.first ?? h.at;
      same.where = places(same.where, h.where);
    }
  }
  return out;
};

/** Bildadresse für CSS – Anführungszeichen und Klammern darin bleiben harmlos */
export const cssUrl = (u: string): string => `url(${JSON.stringify(u)})`;
