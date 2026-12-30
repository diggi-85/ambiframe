// Was passt zu diesem Zuhause? Vorschläge aus den vorhandenen Entitäten – für Assistent und Studio.
import { t } from "../i18n";
import type { AmbiframeConfig, Condition, EventConfig, Hass, PageConfig } from "../types";
import { groupsCover, houseCovers } from "../rooms";
import { areaIdOf, areaOf } from "../util";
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

/** Was ein Raum für ein Display dort mitbringt: Name und Profil (falls klar) */
export const roomSetup = (room: string): { name: string; profile?: string } => ({ name: room, profile: ROOM_PROFILE.find(([re]) => re.test(room))?.[1] });

/** hass, in dem die Geräte dieses Raums vorn und tote Entitäten hinten stehen – so greifen alle Vorlagen zuerst dorthin */
export const roomFirst = (hass: Hass | undefined, room: string): Hass | undefined => {
  if (!hass) return hass;
  const rank = (id: string) => (live(hass, id) ? 0 : 2) + (room && areaOf(hass, id) === room ? 0 : 1);
  return { ...hass, states: Object.fromEntries(Object.entries(hass.states).sort(([a], [b]) => rank(a) - rank(b))) };
};

/** Was es in diesem Zuhause zu zeigen gibt – kurz, für die Begrüßung. Nur, was gerade etwas meldet. */
export const homeFinds = (hass?: Hass): { icon: string; text: string }[] => {
  const some = (...domains: string[]) => ids(hass, ...domains).filter((id) => live(hass, id));
  const waste = some("calendar", "sensor").some((id) => WASTE.test(`${id} ${nameOf(hass, id)}`));
  const count = (icon: string, n: number, one: string, many: string) => n > 0 && { icon, text: n === 1 ? one : many.replace("{n}", String(n)) };
  const out = [
    count("home", roomsOf(hass).length, t("1 Raum"), t("{n} Räume")),
    some("weather").length > 0 && { icon: "partly", text: t("Wetter") },
    count("calendar", some("calendar").filter((id) => !WASTE.test(id)).length, t("1 Kalender"), t("{n} Kalender")),
    waste && { icon: "bin", text: t("Müllabfuhr") },
    count("bulb", some("light").length, t("1 Lampe"), t("{n} Lampen")),
    count("cam", some("camera").length, t("1 Kamera"), t("{n} Kameras")),
    Object.keys(energySources(hass)).length > 0 && { icon: "plug", text: t("Strom") },
    count("music", some("media_player").length, t("1 Player"), t("{n} Player")),
    count("person", some("person").length, t("1 Person"), t("{n} Personen")),
  ];
  return out.filter((x): x is { icon: string; text: string } => !!x);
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

/** `needs`: Auslöser, Bedingung und Knopf gehören zusammen – gewählt wird das Gerät, nicht der Auslöser */
export interface MomentTemplate {
  id: string;
  name: string;
  /** Was er tut, in einem Satz */
  hint: string;
  icon: string;
  needs?: boolean;
  /** Was fehlt, wenn es die Geräte dafür nicht gibt */
  why?: string;
  /** Bedingung, die mitkommt, als Satz */
  only?: string;
  event: Partial<EventConfig>;
}
/** Vorlagen für neue Momente – Wenn … dann … */
export const MOMENT_TEMPLATES: MomentTemplate[] = [
  { id: "klingel", name: "Es klingelt", hint: "Kamera groß auf dem Display, mit Gong", icon: "bell", event: { kind: "alarm", to: "on", title: "Es klingelt", sound: "gong" } },
  { id: "bewegung", name: "Bewegung an der Tür", hint: "Das Kamerabild klein in der Ecke", icon: "cam", event: { kind: "live", to: "on", title: "Bewegung", duration: 30, cooldown: 120 } },
  { id: "waesche", name: "Wäsche ist fertig", hint: "Auch für Trockner und Spülmaschine", icon: "washer", event: { kind: "info", from: "on", to: "off", title: "Wäsche fertig", icon: "washer" } },
  { id: "musik", name: "Musik läuft", hint: "Cover und Titel, solange etwas spielt", icon: "music", event: { kind: "media", style: "mini" } },
  { id: "geburtstag", name: "Geburtstag", hint: "Konfetti, wenn ein Termin im Geburtstagskalender beginnt", icon: "sparkle", event: { kind: "effect", effect: "confetti", to: "on", title: "Alles Gute!" } },
  { id: "warnung", name: "Wetterwarnung", hint: "Unwetter und amtliche Warnungen, auch nachts", icon: "warning", event: { kind: "info", to: "on", title: "Wetterwarnung", icon: "warning", info_layout: "urgent", at_night: true } },
  { id: "taste", name: "Taste blättert weiter", hint: "Ein Wandtaster oder Drehrad steuert das Display", icon: "forward", event: { kind: "control", to: "*", title: "" } },
  // ruhige Hinweise: sanft statt plötzlich
  { id: "zuhause", name: "Willkommen zuhause", hint: "Ein Gruß, wenn jemand nach Hause kommt", icon: "home", event: { kind: "info", to: "home", title: "Willkommen zuhause", icon: "home", enter: "soft", duration: 12 } },
  { id: "nacht", name: "Gute Nacht", hint: "Ein leiser Gruß, wenn der Nachtmodus angeht", icon: "moon", event: { kind: "info", to: "on", title: "Gute Nacht", icon: "moon", enter: "fade", enter_duration: 2.5, exit_duration: 3, duration: 15, at_night: true } },
  { id: "muell", name: "Müll morgen", hint: "Am Vorabend daran denken, die Tonne rauszustellen", icon: "bin", event: { kind: "info", to: "on", title: "Morgen ist Müll", icon: "bin", enter: "rise" } },
  { id: "fenster", name: "Fenster offen bei Regen", hint: "Meldet sich, wenn es regnet und noch ein Fenster offen ist", icon: "window", needs: true, why: "Dafür fehlen Fensterkontakte oder ein Wetterdienst in Home Assistant.", only: "Nur wenn noch ein Fenster offen ist.", event: { kind: "info", to: "on", title: "Fenster offen – es regnet", icon: "rain", at_night: true } },
  { id: "strom", name: "Strom gerade günstig", hint: "Der richtige Moment für Waschmaschine und Auto", icon: "bolt", event: { kind: "info", to: "on", title: "Strom ist gerade günstig", icon: "bolt", info_layout: "edge", cooldown: 3600 } },
  { id: "post", name: "Post ist da", hint: "Wenn der Briefkasten aufgeht oder ein Paket kommt", icon: "door", event: { kind: "info", to: "on", title: "Post ist da", icon: "door", enter: "rise", cooldown: 1800 } },
  // mit passendem Knopf: Hinweis und Handgriff in einem
  { id: "heizung", name: "Fenster auf, Heizung läuft", hint: "Mit einem Knopf, der die Heizung ausschaltet", icon: "thermo", needs: true, why: "Dafür fehlen ein Fensterkontakt und eine Heizung im selben Raum.", only: "Nur wenn die Heizung läuft.", event: { kind: "info", to: "on", title: "Fenster offen – die Heizung läuft", icon: "window" } },
  { id: "markise", name: "Regen, Markise draußen", hint: "Mit einem Knopf, der sie einfährt", icon: "awning", needs: true, why: "Dafür fehlen eine Markise oder ein Wetterdienst in Home Assistant.", only: "Nur wenn die Markise ausgefahren ist.", event: { kind: "info", to: "on", title: "Es regnet – die Markise ist draußen", icon: "rain" } },
  { id: "rolladen", name: "Abends Rollläden schließen", hint: "Bei Sonnenuntergang, mit einem Knopf für alle", icon: "shutter", needs: true, why: "Dafür fehlen Rollläden in Home Assistant.", only: "Nur wenn noch einer offen ist.", event: { kind: "info", to: "below_horizon", title: "Die Sonne ist untergegangen", icon: "moon", enter: "soft" } },
  { id: "garage", name: "Abends Garage noch offen", hint: "Bei Sonnenuntergang, mit einem Knopf zum Schließen", icon: "door", needs: true, why: "Dafür fehlt ein Garagentor in Home Assistant.", only: "Nur wenn die Garage noch offen ist.", event: { kind: "info", to: "below_horizon", title: "Die Garage ist noch offen", icon: "door" } },
  { id: "seite", name: "Seite zeigen", hint: "Eine deiner Seiten nach vorn holen, zum Beispiel bei Bewegung im Flur", icon: "page", event: { kind: "page", to: "on", title: "", duration: 60 } },
  { id: "eigen", name: "Eigener Moment", hint: "Irgendein Gerät meldet sich, du bestimmst den Rest", icon: "plus", event: { kind: "info", to: "on", title: "" } },
];

/** Tür, Leck oder Akku der Waschmaschine sagen nicht, dass sie fertig ist */
const APPLIANCE = /w[aä]sch|\bwama\b|washer|washing|trockner|dryer|sp[üu]l|dishwash/i;
const spoken = (hass: Hass | undefined, id: string) => `${id.slice(id.indexOf(".") + 1).replace(/_/g, " ")} ${nameOf(hass, id)}`;
export const applianceCandidates = (hass: Hass | undefined): string[] =>
  [...ids(hass, "input_boolean"), ...ids(hass, "binary_sensor")].filter((id) => ["", "running", "power"].includes(classOf(hass, id)) && APPLIANCE.test(spoken(hass, id)));
/** Zustand, mit dem ein Gerät „fertig“ sagt */
const FINISHED = /^(finished|complete|completed|done|end|ended|fertig|beendet)$/i;
export const finishedOf = (options: string[]): string | undefined => options.find((o) => FINISHED.test(o));
const optionsOf = (hass: Hass | undefined, id: string) => (hass?.states[id]?.attributes.options as string[] | undefined) ?? [];
/** Titel, Erinnerung und Symbol passend zum Gerät */
export const applianceLook = (hass: Hass | undefined, id: string): { title: string; chip: string; icon: string } => {
  const text = spoken(hass, id);
  if (/trockner|dryer/i.test(text)) return { title: t("Trockner fertig"), chip: t("Trockner fertig"), icon: "dryer" };
  if (/sp[üu]l|dishwash/i.test(text)) return { title: t("Spülmaschine fertig"), chip: t("Spülmaschine fertig"), icon: "washer" };
  return { title: t("Waschmaschine fertig"), chip: t("Wäsche fertig"), icon: "washer" };
};

/** Wann ist das Gerät fertig? Meist, wenn „läuft“ ausgeht; ein Helfer „Waschmaschine fertig“ geht dafür an */
export const applianceTrigger = (hass: Hass | undefined, id: string): { to: string; from?: string } => {
  const done = finishedOf(optionsOf(hass, id));
  return done ? { to: done, from: undefined } : /fertig|finished|\bdone\b|beendet/i.test(spoken(hass, id)) ? { to: "on", from: undefined } : { to: "off", from: "on" };
};

/** Regen: ein Melder, sonst das Wetter */
const rainOf = (hass: Hass | undefined): { entity: string; to: string } | undefined => {
  // Batterie, Deckel oder Funk des Regenmelders heißen auch nach Regen, melden aber keinen
  const at = (domain: string, re: RegExp) => ids(hass, domain).filter((e) => re.test(spoken(hass, e)) && ["", "moisture"].includes(classOf(hass, e)) && !/batter|akku|tamper|sabotage|firmware|update|verbind|connect|online/i.test(spoken(hass, e))).sort((a, b) => Number(live(hass, b)) - Number(live(hass, a)))[0];
  const rain = at("binary_sensor", /regen|rain|pluie/i);
  const weather = at("weather", /./);
  return rain ? { entity: rain, to: "on" } : weather ? { entity: weather, to: "rainy" } : undefined;
};

/** Fenster mit Heizung im selben Raum */
const heatedWindows = (hass: Hass | undefined): { window: string; climate: string }[] =>
  !hass
    ? []
    : ids(hass, "binary_sensor")
        .filter((e) => classOf(hass, e) === "window" && areaIdOf(hass, e))
        .flatMap((window) => {
          const climate = ids(hass, "climate").find((c) => areaIdOf(hass, c) === areaIdOf(hass, window) && ((hass.states[c].attributes.hvac_modes as string[]) ?? []).includes("off"));
          return climate ? [{ window, climate }] : [];
        });

/** Geräte, unter denen man bei einer Vorlage mit festem Auslöser wählen kann (`needs`) */
export const momentDevices = (hass: Hass | undefined, id: string): string[] => {
  switch (id) {
    case "fenster":
      return ids(hass, "binary_sensor").filter((e) => classOf(hass, e) === "window" && live(hass, e));
    case "heizung":
      return heatedWindows(hass).map((p) => p.window);
    case "markise":
      return houseCovers(hass).filter((c) => classOf(hass, c) === "awning");
    case "rolladen":
      return houseCovers(hass).filter((c) => groupsCover(hass!.states[c]));
    case "garage":
      return houseCovers(hass).filter((c) => classOf(hass, c) === "garage");
    default:
      return [];
  }
};

/** Passende Entität für eine Vorlage aus dem, was es in HA gibt (erste, die passt; was etwas meldet, zuerst) */
export const guessTrigger = (hass: Hass | undefined, id: string, events: EventConfig[] = [], only?: string[]): Partial<EventConfig> => {
  // Was noch keinen Moment hat, kommt vor dem, was schon einen auslöst
  const used = new Set(events.flatMap((e) => [e.entity, ...(e.entities ?? [])]));
  const rank = (e: string) => (live(hass, e) ? 0 : 2) + (used.has(e) ? 1 : 0);
  const all = Object.keys(hass?.states ?? {}).sort((a, b) => rank(a) - rank(b));
  // Nur der Name zählt, nicht die Domäne: „bin“ steckt sonst in jedem binary_sensor
  const text = (e: string) => spoken(hass, e);
  const devices = only ?? momentDevices(hass, id);
  const find = (domains: string[], re: RegExp, deviceClass?: string) => {
    const pool = all.filter((e) => domains.includes(e.split(".")[0]));
    const byClass = deviceClass ? pool.filter((e) => classOf(hass, e) === deviceClass) : pool;
    return byClass.find((e) => re.test(text(e))) ?? (deviceClass ? byClass[0] : undefined);
  };
  const camera = all.find((e) => e.startsWith("camera.") && /t[uü]r|door|front|haus|eingang/i.test(text(e)));
  switch (id) {
    case "klingel": {
      const entity = find(["binary_sensor", "event"], /klingel|doorbell|\bring\b|besucher|visitor|\bbell\b/i);
      // event.*: der Zustand ist ein Zeitstempel und nie „on“
      return { entity, camera, ...(entity?.startsWith("event.") && { to: "*" }) };
    }
    case "bewegung":
      return { entity: find(["binary_sensor"], /t[uü]r|door|front|eingang|einfahrt/i, "motion"), camera };
    case "waesche": {
      const runs = applianceCandidates(hass).sort((a, b) => rank(a) - rank(b))[0];
      // Sonst ein Status-Sensor, der „fertig“ kennt – Leistung oder Restzeit melden das nie
      const entity = runs ?? all.find((e) => e.startsWith("sensor.") && APPLIANCE.test(text(e)) && finishedOf(optionsOf(hass, e)));
      if (!entity) return {};
      const look = applianceLook(hass, entity);
      return { entity, name: look.title, ...look, ...applianceTrigger(hass, entity) };
    }
    case "musik":
      return { entities: all.filter((e) => e.startsWith("media_player.")) };
    case "geburtstag":
      return { entity: find(["calendar"], /geburtstag|birthday|anniversaire|verjaardag/i) };
    case "warnung":
      return { entity: find(["binary_sensor"], /\bnina\b|warnung|warning|\bdwd\b|unwetter/i) };
    case "zuhause":
      return { entity: find(["person"], /./) ?? find(["device_tracker"], /./) };
    case "nacht":
      return { entity: find(["input_boolean", "binary_sensor"], /nacht|night|schlaf|sleep/i) };
    case "muell": {
      const entity = find(["binary_sensor", "input_boolean"], /m(ü|ue|u)ll|abfall|tonne\b|waste|trash|garbage|\bbins?\b/i);
      if (entity) return { entity };
      // Müllkalender zählen oft die Tage herunter: morgen ist die Tonne dran, wenn „1“ dort steht
      const [first, ...more] = ids(hass, "sensor").filter((e) => WASTE.test(text(e)) && /tage|days|jours|dagen/i.test(text(e)) && /^\d+$/.test(hass!.states[e].state));
      return first ? { entity: first, ...(more.length && { entities: more }), to: "1" } : {};
    }
    case "fenster": {
      const rain = rainOf(hass);
      if (!rain || !devices.length) return {};
      const open: Condition = { condition: "any_state", entities: devices, state: "on" };
      // Mit Regenmelder in beide Richtungen: es fängt an zu regnen – oder jemand öffnet bei Regen ein Fenster
      return rain.to === "on" ? { ...rain, entities: devices, show_if: [open, { condition: "state", entity: rain.entity, state: "on" }] } : { ...rain, show_if: [open] };
    }
    case "strom":
      return { entity: find(["binary_sensor", "input_boolean"], /g(ü|ue|u)nstig|cheap|tibber|strompreis|energy price/i) };
    case "post":
      return { entity: find(["binary_sensor"], /\bpost\b|briefkasten|mailbox|letterbox|paket|parcel/i) };
    case "heizung": {
      // Fenster und Heizung im selben Raum; ist einer schon versorgt, kommt der nächste dran
      const pairs = heatedWindows(hass).filter((p) => devices.includes(p.window));
      const hit = pairs.find((p) => !events.some((ev) => ev.entity === p.window && ev.answers?.length)) ?? pairs[0];
      if (!hit) return {};
      return {
        entity: hit.window,
        where: areaOf(hass!, hit.window) ?? "",
        show_if: [{ condition: "not_state", entity: hit.climate, state: ["off", "unavailable", "unknown"] }],
        answers: [{ action: "perform", perform: "climate.set_hvac_mode", entity: hit.climate, data: { hvac_mode: "off" }, name: t("Heizung aus"), icon: "mdi:radiator-off" }],
      };
    }
    case "markise": {
      const awning = devices[0];
      const rain = rainOf(hass);
      if (!awning || !rain) return {};
      return {
        ...rain,
        show_if: [{ condition: "not_state", entity: awning, state: ["closed", "unavailable", "unknown"] }],
        answers: [{ action: "perform", perform: "cover.close_cover", entity: awning, name: t("Einfahren"), icon: "mdi:awning-outline" }],
      };
    }
    case "rolladen": {
      const entities = devices;
      if (!entities.length || !hass?.states["sun.sun"]) return {};
      return {
        entity: "sun.sun",
        show_if: [{ condition: "any_state", entities, state: "open" }],
        answers: [{ action: "perform", perform: "cover.close_cover", data: { entity_id: entities }, name: t("Alle schließen"), icon: "mdi:window-shutter" }],
      };
    }
    case "garage": {
      const garage = devices[0];
      if (!garage || !hass?.states["sun.sun"]) return {};
      return {
        entity: "sun.sun",
        show_if: [{ condition: "state", entity: garage, state: "open" }],
        answers: [{ action: "perform", perform: "cover.close_cover", entity: garage, name: t("Schließen"), icon: "mdi:garage" }],
      };
    }
    case "seite":
      return { entity: find(["binary_sensor"], /bewegung|motion|flur|hall/i, "motion") ?? find(["binary_sensor"], /./, "occupancy") };
    default:
      return {};
  }
};

/** Fertiger Moment aus einer Vorlage, mit gefundenem Auslöser */
export const momentFrom = (hass: Hass | undefined, m: MomentTemplate, id: string, events: EventConfig[] = []): EventConfig => {
  const guess = Object.fromEntries(Object.entries(guessTrigger(hass, m.id, events)).filter(([, v]) => v !== undefined && !(Array.isArray(v) && !v.length)));
  const ev = { id, name: t(m.name), enabled: true, where: "", ...structuredClone(m.event), title: m.event.title ? t(m.event.title) : "", ...guess } as EventConfig;
  // „vorher an“ gilt nur für den Auslöser der Vorlage, nicht für einen Status-Sensor
  if (guess.to && !guess.from) delete ev.from;
  return ev;
};

/** Im Assistenten: ohne die dort eigens gezeigten */
const WIZARD_MOMENTS = ["warnung", "muell", "post", "zuhause", "musik", "geburtstag", "strom", "nacht", "heizung", "markise", "rolladen", "garage"];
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
