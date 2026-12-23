// Was passt zu diesem Zuhause? Vorschläge aus den vorhandenen Entitäten – für Assistent und Studio.
import { t } from "../i18n";
import type { AmbiframeConfig, EventConfig, Hass, PageConfig } from "../types";
import { areaOf } from "../util";
import { PAGE_KINDS } from "./profiles";
import { WASTE, bentoWidgets, energySources } from "./schemas";

const ids = (hass: Hass | undefined, ...domains: string[]) => Object.keys(hass?.states ?? {}).filter((id) => domains.includes(id.split(".")[0]));
const nameOf = (hass: Hass | undefined, id: string) => String(hass?.states[id]?.attributes.friendly_name ?? "");
const classOf = (hass: Hass | undefined, id: string) => String(hass?.states[id]?.attributes.device_class ?? "");
/** Da und meldet etwas – Unverfügbares wird angezeigt, aber nie vorausgewählt */
export const live = (hass: Hass | undefined, id: string): boolean => !["unavailable", "unknown", undefined].includes(hass?.states[id]?.state);

/* ───────── Räume ───────── */

/** Melder, die sagen, ob jemand im Raum ist (Präsenz zuerst, dann Bewegung) */
export const presenceSensors = (hass?: Hass): string[] => {
  const all = ids(hass, "binary_sensor");
  return [...all.filter((id) => ["occupancy", "presence"].includes(classOf(hass, id))), ...all.filter((id) => classOf(hass, id) === "motion")];
};
export const luxSensors = (hass?: Hass): string[] => ids(hass, "sensor").filter((id) => classOf(hass, id) === "illuminance");

/** Räume (Bereiche) aus HA, in denen es überhaupt etwas gibt */
export const roomsOf = (hass?: Hass): string[] =>
  hass ? [...new Set(Object.keys(hass.states).map((id) => areaOf(hass, id)).filter((n): n is string => !!n))].sort((a, b) => a.localeCompare(b)) : [];

const ROOM_PROFILE: [RegExp, string][] = [
  [/k[üu]che|kitchen|cuisine|keuken|ess(zimmer|bereich)|dining/i, "kitchen"],
  [/flur|diele|eingang|garderobe|hall|entr|couloir|gang/i, "hallway"],
  [/schlaf|bedroom|chambre|slaap/i, "bedroom"],
];

/** Was ein Raum für ein Display dort mitbringt: Name, Profil (falls klar), Melder und Lichtsensor */
export const roomSetup = (hass: Hass | undefined, room: string): { name: string; profile?: string; presence?: string; lux?: string } => {
  const here = (id: string) => !!hass && areaOf(hass, id) === room && live(hass, id);
  return { name: room, profile: ROOM_PROFILE.find(([re]) => re.test(room))?.[1], presence: presenceSensors(hass).find(here), lux: luxSensors(hass).find(here) };
};

/** hass, in dem die Geräte dieses Raums vorn und tote Entitäten hinten stehen – so greifen alle Vorlagen zuerst dorthin */
export const roomFirst = (hass: Hass | undefined, room: string): Hass | undefined => {
  if (!hass) return hass;
  const rank = (id: string) => (live(hass, id) ? 0 : 2) + (room && areaOf(hass, id) === room ? 0 : 1);
  return { ...hass, states: Object.fromEntries(Object.entries(hass.states).sort(([a], [b]) => rank(a) - rank(b))) };
};

/* ───────── Seiten ───────── */

export interface PageOffer {
  /** Vorlage aus PAGE_TEMPLATES */
  id: string;
  /** Seitenart in den Profilen (profiles.ts) – wählt ein Profil sie, ist die Seite vorausgewählt */
  kind?: string;
  /** Womit die Seite gefüllt wird (Namen aus HA), leer = braucht nichts */
  from: string[];
}

/** Fertige Seiten, für die es in HA etwas gibt und die noch fehlen */
export const pageOffers = (hass: Hass | undefined, pages: PageConfig[]): PageOffer[] => {
  const names = (list: string[]) => list.filter((id) => live(hass, id)).map((id) => nameOf(hass, id) || id);
  const uses = (...types: string[]) => pages.some((p) => p.widgets.some((w) => types.includes(w.type)));
  const kind = (k: string) => pages.some((p) => PAGE_KINDS[k](p));
  const calendars = names(ids(hass, "calendar").filter((id) => !WASTE.test(id)));
  const players = names(ids(hass, "media_player"));
  const lights = names(ids(hass, "light", "lock", "switch"));
  const energy = energySources(hass);
  const out: (PageOffer | false)[] = [
    calendars.length > 0 && !uses("today") && { id: "tagesvorschau", kind: "agenda", from: calendars },
    bentoWidgets(hass).length > 3 && !pages.some((p) => p.id.startsWith("bento")) && { id: "bento", from: [] },
    Object.keys(energy).length > 0 && !kind("energy") && { id: "energie", kind: "energy", from: names(Object.values(energy)) },
    ids(hass, "person").length > 0 && !kind("persons") && { id: "personen", kind: "persons", from: names(ids(hass, "person")) },
    lights.length > 2 && !uses("hometiles") && { id: "mein-zuhause", from: lights },
    players.length > 0 && !uses("media") && { id: "musik", from: players },
    ids(hass, "camera").length > 0 && !kind("camera") && { id: "kamera", kind: "camera", from: names(ids(hass, "camera")) },
    !kind("news") && { id: "news", kind: "news", from: [] },
    // Braucht eine KI in HA – ohne bliebe die Seite leer
    ids(hass, "ai_task").length > 0 && !kind("morning") && { id: "morgen", from: names(ids(hass, "ai_task")) },
  ];
  return out.filter((x): x is PageOffer => !!x);
};

/* ───────── Momente ───────── */

/** Vorlagen für neue Momente – Wenn … dann … */
export const MOMENT_TEMPLATES: { id: string; name: string; icon: string; event: Partial<EventConfig> }[] = [
  { id: "klingel", name: "Es klingelt", icon: "bell", event: { kind: "alarm", to: "on", title: "Es klingelt", sound: "gong" } },
  { id: "bewegung", name: "Bewegung an der Tür", icon: "cam", event: { kind: "live", to: "on", title: "Bewegung", duration: 30, cooldown: 120 } },
  { id: "waesche", name: "Wäsche ist fertig", icon: "washer", event: { kind: "info", from: "on", to: "off", title: "Wäsche fertig", icon: "washer" } },
  { id: "musik", name: "Musik läuft", icon: "music", event: { kind: "media", style: "mini" } },
  { id: "geburtstag", name: "Geburtstag", icon: "sparkle", event: { kind: "effect", effect: "confetti", to: "on", title: "Alles Gute!" } },
  { id: "warnung", name: "Wetterwarnung", icon: "warning", event: { kind: "info", to: "on", title: "Wetterwarnung", icon: "warning", at_night: true } },
  { id: "taste", name: "Taste blättert weiter", icon: "forward", event: { kind: "control", to: "*", title: "" } },
  // ruhige Hinweise: sanft statt plötzlich
  { id: "zuhause", name: "Willkommen zuhause", icon: "home", event: { kind: "info", to: "home", title: "Willkommen zuhause", icon: "home", enter: "soft", duration: 12 } },
  { id: "nacht", name: "Gute Nacht", icon: "moon", event: { kind: "info", to: "on", title: "Gute Nacht", icon: "moon", enter: "fade", enter_duration: 2.5, exit_duration: 3, duration: 15 } },
  { id: "muell", name: "Müll morgen", icon: "bin", event: { kind: "info", to: "on", title: "Morgen ist Müll", icon: "bin", enter: "rise" } },
  { id: "fenster", name: "Fenster offen bei Regen", icon: "window", event: { kind: "info", to: "on", title: "Fenster offen – es regnet", icon: "rain", at_night: true } },
  { id: "strom", name: "Strom gerade günstig", icon: "bolt", event: { kind: "info", to: "on", title: "Strom ist gerade günstig", icon: "bolt", enter: "soft", cooldown: 3600 } },
  { id: "post", name: "Post ist da", icon: "door", event: { kind: "info", to: "on", title: "Post ist da", icon: "door", enter: "rise", cooldown: 1800 } },
];

/** Passende Entität für eine Vorlage aus dem, was es in HA gibt (erste, die passt; was etwas meldet, zuerst) */
export const guessTrigger = (hass: Hass | undefined, id: string): Partial<EventConfig> => {
  const all = Object.keys(hass?.states ?? {}).sort((a, b) => Number(live(hass, b)) - Number(live(hass, a)));
  // Nur der Name zählt, nicht die Domäne: „bin“ steckt sonst in jedem binary_sensor
  const text = (e: string) => `${e.slice(e.indexOf(".") + 1).replace(/_/g, " ")} ${nameOf(hass, e)}`;
  const find = (domains: string[], re: RegExp, deviceClass?: string) => {
    const pool = all.filter((e) => domains.includes(e.split(".")[0]));
    const byClass = deviceClass ? pool.filter((e) => classOf(hass, e) === deviceClass) : pool;
    return byClass.find((e) => re.test(text(e))) ?? (deviceClass ? byClass[0] : undefined);
  };
  const camera = all.find((e) => e.startsWith("camera.") && /t[uü]r|door|front|haus|eingang/i.test(text(e)));
  switch (id) {
    case "klingel":
      return { entity: find(["binary_sensor", "event"], /klingel|doorbell|\bring\b|besucher|visitor|\bbell\b/i), camera };
    case "bewegung":
      return { entity: find(["binary_sensor"], /t[uü]r|door|front|eingang|einfahrt/i, "motion"), camera };
    case "waesche":
      return { entity: find(["input_boolean", "binary_sensor", "sensor"], /wasch|wama|washer|w[aä]sche/i) };
    case "musik":
      return { entities: all.filter((e) => e.startsWith("media_player.")) };
    case "geburtstag":
      return { entity: find(["calendar"], /geburtstag|birthday|anniversaire|verjaardag/i) };
    case "warnung":
      return { entity: find(["binary_sensor"], /\bnina\b|warnung|warning|\bdwd\b|unwetter/i) };
    case "zuhause":
      return { entity: find(["person", "device_tracker"], /./) };
    case "nacht":
      return { entity: find(["input_boolean", "binary_sensor"], /nacht|night|schlaf|sleep/i) };
    case "muell":
      return { entity: find(["binary_sensor", "input_boolean"], /m(ü|ue|u)ll|abfall|tonne\b|waste|trash|garbage|\bbins?\b/i) };
    case "fenster":
      return { entity: find(["binary_sensor"], /fenster|window/i, "window") };
    case "strom":
      return { entity: find(["binary_sensor", "input_boolean"], /g(ü|ue|u)nstig|cheap|tibber|strompreis|energy price/i) };
    case "post":
      return { entity: find(["binary_sensor"], /\bpost\b|briefkasten|mailbox|letterbox|paket|parcel/i) };
    default:
      return {};
  }
};

/** Fertiger Moment aus einer Vorlage, mit gefundenem Auslöser */
export const momentFrom = (hass: Hass | undefined, m: (typeof MOMENT_TEMPLATES)[number], id: string): EventConfig => {
  const guess = Object.fromEntries(Object.entries(guessTrigger(hass, m.id)).filter(([, v]) => v !== undefined && !(Array.isArray(v) && !v.length)));
  return { id, name: t(m.name), enabled: true, where: "", ...structuredClone(m.event), title: m.event.title ? t(m.event.title) : "", ...guess } as EventConfig;
};

/** Im Assistenten: ohne „Fenster bei Regen“ (braucht einen eigenen Sensor) und ohne die dort eigens gezeigten */
const WIZARD_MOMENTS = ["warnung", "muell", "post", "zuhause", "musik", "geburtstag", "strom", "nacht"];
/** Eindeutig genug, um von sich aus an zu sein – der Rest ist Geschmackssache */
export const SURE_MOMENTS = new Set(["warnung", "muell", "post"]);

/** Weitere Momente, für die es einen Auslöser gibt, der etwas meldet und noch nicht benutzt wird */
export const momentOffers = (hass: Hass | undefined, events: AmbiframeConfig["events"]): { id: string; name: string; icon: string; from: string }[] => {
  const used = new Set(events.flatMap((e) => [e.entity, ...(e.entities ?? [])]));
  return WIZARD_MOMENTS.flatMap((id) => {
    const m = MOMENT_TEMPLATES.find((x) => x.id === id)!;
    const g = guessTrigger(hass, id);
    const trigger = (g.entities ?? [g.entity]).filter((e): e is string => !!e && live(hass, e) && !used.has(e));
    return trigger.length ? [{ id, name: m.name, icon: m.icon, from: trigger.map((e) => nameOf(hass, e) || e).join(", ") }] : [];
  });
};
