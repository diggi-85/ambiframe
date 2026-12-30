// Räume und Geräte zum Bedienen: was ein Raum vorschlägt, wie Geräte zusammengefasst werden und welche Befehle sie bekommen
import { t } from "./i18n";
import type { Hass, HassEntity, RoomConfig, TapAction } from "./types";
import { areaIdOf, isAvailable, nameOf, readLocal, writeLocal } from "./util";

export const domainOf = (id: string): string => id.split(".")[0];
/** Was ein Raum anbietet. Sauger gehören zum Haus und stehen auf ihrer eigenen Kachel. */
export const OFFERED = ["light", "switch", "cover", "fan", "climate", "media_player", "scene"];
/** Angeboten, aber erst nach dem Anhaken dabei: Hinter einer Steckdose kann auch die Kühltruhe hängen */
const ASK_FIRST = new Set(["switch", "media_player"]);
/** Was sich von Hand ergänzen lässt */
export const ROOM_DOMAINS = [...OFFERED, "script", "vacuum"];

/** Nur diese fahren gemeinsam. Markise, Tür, Garage und Unbekanntes bekommt immer einen eigenen Knopf. */
const GROUP_COVERS = new Set(["shutter", "blind", "shade", "curtain"]);
const classOf = (s?: HassEntity): string => String(s?.attributes.device_class ?? "");
export const groupsCover = (s?: HassEntity): boolean => GROUP_COVERS.has(classOf(s));
/** Tür, Tor, Garage – und alles, was nicht sagt, was es ist: erst nachfragen */
export const askCover = (s?: HassEntity): boolean => ["", "garage", "gate", "door"].includes(classOf(s));

/** Fahrzeuge: melden Hauben und Klappen als Türen; ihre Fenster geben sich als Markise aus */
const carsOf = (hass: Hass): Set<string | undefined> =>
  new Set(
    Object.keys(hass.states)
      .filter((id) => id.startsWith("cover.") && classOf(hass.states[id]) === "door")
      .map((id) => hass.entities?.[id]?.device_id ?? undefined)
      .filter(Boolean),
  );
/** Rollläden, Markisen und Tore des Hauses – ohne die Fenster und Klappen des Autos */
export const houseCovers = (hass: Hass | undefined): string[] => {
  if (!hass) return [];
  const cars = carsOf(hass);
  return Object.keys(hass.states).filter((id) => id.startsWith("cover.") && !hass.entities?.[id]?.hidden && !cars.has(hass.entities?.[id]?.device_id ?? undefined));
};

/** Bereich eines Geräts. Eine Szene ohne Bereich gehört dorthin, wo alle ihre Geräte stehen – schaltet sie mehrere Räume, bleibt sie ohne. */
export const roomAreaOf = (hass: Hass, id: string): string | undefined => {
  const own = areaIdOf(hass, id);
  if (own || domainOf(id) !== "scene") return own ?? undefined;
  const members = [hass.states[id]?.attributes.entity_id ?? []].flat() as string[];
  const areas = new Set(members.map((m) => areaIdOf(hass, m) ?? undefined));
  return areas.size === 1 ? [...areas][0] : undefined;
};

/** Schaltet diese Szene mehr als einen Raum? Dann erst nachfragen („Alle Lichter aus“) */
export const spansRooms = (hass: Hass | undefined, id: string): boolean =>
  !!hass && domainOf(id) === "scene" && new Set(([hass.states[id]?.attributes.entity_id ?? []].flat() as string[]).map((m) => areaIdOf(hass, m)).filter(Boolean)).size > 1;

/** Symbol einer Szene, die in HA keins hat, nach ihrem Namen. Reihenfolge zählt: „Filmabend“ ist Film, „Abendessen“ Essen, „Kochlicht abends“ Abend. */
const SCENE_WORDS: [string, RegExp][] = [
  ["film", /film|kino|movie|cin[ée]ma|bioscoop/i],
  ["tv", /fernseh|\btv\b|t[ée]l[ée]vision|televisie/i],
  ["power", /\b(all\w*|everything|tout\w*)\b.*(\b(aus|off|uit)\b|[ée]teint|[ée]teindre)|^(aus|off|uit)$/i],
  ["food", /\bessen\b|(abend|mittag)essen|fr[üu]hst[üu]ck|dinner|lunch|breakfast|brunch|d[îi]ner|d[ée]jeuner|avondeten|ontbijt|\beten\b/i],
  ["moon", /nacht|night|\bnuit|schlaf|sleep|sommeil|slapen|abend|evening|\bsoir|avond/i],
  ["dawn", /morgen|morning|matin|ochtend|aufstehen|aufwachen|wake|r[ée]veil/i],
  ["sun", /tageslicht|\btags?(\b|[üu]ber)|daylight|\bday\b|\bjour\b|\bdag\b|\bhell\b|bright|sonne|sunny|soleil/i],
  ["food", /koch|cook|cuisin|koken/i],
  ["music", /party|musik|music|musique|muziek|disco|f[êe]te|feest/i],
  ["sofa", /gem[üu]tlich|entspann|relax|chill|cozy|cosy|couch|sofa|gezellig|d[ée]tente|wohnlich/i],
  ["book", /lesen|lektüre|reading|\bread\b|lecture|lezen/i],
  ["timer", /timer|nachlauf|minuten|minutes|minuterie|naloop/i],
  ["reload", /abgleich|sync|reset|zur[üu]cksetz|neu ?start|restart/i],
  ["door", /abwesen|verlassen|\bweg\b|\baway\b|leaving|absen[ct]|afwezig|vertrek/i],
  ["home", /zu ?hause|heimkomm|ankommen|\bhome\b|maison|\bthuis\b/i],
  ["person", /g[äa]ste|besuch|guests?\b|invit[ée]|gasten|visite/i],
  ["shutter", /rolll?[äa]den|jalousie|blinds|shutters|volets|rolluik/i],
  ["wind", /l[üu]ft(en|ung)|ventilat|a[ée]rer/i],
  ["thermo", /heiz|heating|chauffage|verwarm|\bwarm/i],
  ["bulb", /licht|lampe|leuchte|light|lamp|lumi[èe]re|verlichting/i],
];
export const sceneIcon = (name: string): string => SCENE_WORDS.find(([, re]) => re.test(name))?.[0] ?? "sparkle";

/** Bedienbare Geräte eines Bereichs – ohne Versteckte, Einstellungen (Status-LEDs) und Fahrzeuge */
export const foundIn = (hass: Hass | undefined, area: string): string[] => {
  if (!hass) return [];
  const cars = carsOf(hass);
  return Object.keys(hass.states)
    .filter((id) => {
      const e = hass.entities?.[id];
      return OFFERED.includes(domainOf(id)) && roomAreaOf(hass, id) === area && !e?.hidden && !e?.entity_category && !cars.has(e?.device_id ?? undefined);
    })
    .sort((a, b) => nameOf(hass, a).localeCompare(nameOf(hass, b)));
};

/** Neuer Raum: alles Gefundene ist an – außer was doppelt wäre oder erst angesehen werden sollte */
export const suggestRoom = (hass: Hass, area: string): RoomConfig => {
  const found = foundIn(hass, area);
  const s = (id: string) => hass.states[id];
  // Lampen, die eine Gruppe schon mitschaltet (Lichtgruppe: IDs, Hue: Namen)
  const inGroup = new Set(found.flatMap((id) => (id.startsWith("light.") ? [s(id).attributes.entity_id ?? [], s(id).attributes.lights ?? []].flat() : [])) as string[]);
  const skip = found.filter((id) => {
    if (ASK_FIRST.has(domainOf(id))) return true;
    if (id.startsWith("light.")) return inGroup.has(id) || inGroup.has(nameOf(hass, id));
    if (!id.startsWith("cover.")) return false;
    // derselbe Motor ein zweites Mal („Rollladen“ und „Rollladen langsam“)
    const twin = found.some((o) => o !== id && o.startsWith("cover.") && !!hass.entities?.[id]?.device_id && hass.entities[id].device_id === hass.entities[o]?.device_id && nameOf(hass, id).startsWith(`${nameOf(hass, o)} `));
    return twin || askCover(s(id));
  });
  return { id: area, name: hass.areas?.[area]?.name ?? area, entities: found.filter((id) => !skip.includes(id)), ...(skip.length ? { skip } : {}) };
};

/** Bereiche, in denen es etwas zu bedienen gibt */
export const controlAreas = (hass?: Hass): { id: string; name: string }[] => {
  const used = new Set(Object.keys(hass?.states ?? {}).filter((id) => OFFERED.includes(domainOf(id))).map((id) => roomAreaOf(hass!, id)));
  return Object.values(hass?.areas ?? {})
    .filter((a) => used.has(a.area_id) && foundIn(hass, a.area_id).length)
    .map((a) => ({ id: a.area_id, name: a.name }))
    .sort((a, b) => a.name.localeCompare(b.name));
};

/** Umbenannt statt verschwunden? Nur wenn genau ein noch unbekanntes Gerät derselben Art in Frage kommt */
export const replacementFor = (hass: Hass | undefined, r: RoomConfig, gone: string): string | undefined => {
  const known = new Set([...r.entities, ...(r.skip ?? [])]);
  const free = foundIn(hass, r.id).filter((id) => domainOf(id) === domainOf(gone) && !known.has(id));
  return free.length === 1 ? free[0] : undefined;
};

export const roomName = (hass: Hass | undefined, r: RoomConfig): string => hass?.areas?.[r.id]?.name ?? r.name;

/** „3 Lampen · 1 Rollladen“ */
export const countText = (hass: Hass | undefined, ids: string[]): string => {
  const n = (d: string) => ids.filter((id) => domainOf(id) === d).length;
  const awning = (id: string) => classOf(hass?.states[id]) === "awning";
  const awnings = ids.filter(awning).length;
  // Tore und Türen beim Namen nennen – „1 Rollladen“ wäre bei der Garage falsch
  const gates = ids.filter((id) => domainOf(id) === "cover" && hass?.states[id] && !awning(id) && !groupsCover(hass.states[id]));
  const covers = n("cover") - awnings - gates.length;
  const scenes = n("scene") + n("script");
  return [
    n("light") && (n("light") === 1 ? t("1 Lampe") : t("{n} Lampen", { n: n("light") })),
    n("switch") && (n("switch") === 1 ? t("1 Schalter") : t("{n} Schalter", { n: n("switch") })),
    covers && (covers === 1 ? t("1 Rollladen") : t("{n} Rollläden", { n: covers })),
    awnings && (awnings === 1 ? t("1 Markise") : t("{n} Markisen", { n: awnings })),
    ...gates.map((id) => nameOf(hass, id)),
    n("fan") && (n("fan") === 1 ? t("1 Ventilator") : t("{n} Ventilatoren", { n: n("fan") })),
    n("climate") && (n("climate") === 1 ? t("1 Heizung") : t("{n} Heizungen", { n: n("climate") })),
    n("media_player") && t("Musik"),
    scenes && (scenes === 1 ? t("1 Szene") : t("{n} Szenen", { n: scenes })),
    n("vacuum") && (n("vacuum") === 1 ? t("1 Sauger") : t("{n} Sauger", { n: n("vacuum") })),
  ]
    .filter(Boolean)
    .join(" · ");
};

/** Was gerade los ist: „2 Lampen an · 1 Rollladen offen“, sonst „alles aus“ */
export const roomState = (hass: Hass | undefined, ids: string[]): string => {
  const count = (d: string, states: string[]) => ids.filter((id) => domainOf(id) === d && states.includes(hass?.states[id]?.state ?? "")).length;
  const lights = count("light", ["on"]);
  return lights ? (lights === 1 ? t("1 Lampe an") : t("{n} Lampen an", { n: lights })) : ids.some((id) => id.startsWith("light.")) ? t("Licht aus") : countText(hass, ids);
};

/* ───────── Zeilen eines Raums ───────── */

export interface ControlRow {
  kind: "light" | "switch" | "cover" | "fan" | "climate" | "media" | "vacuum";
  ids: string[];
}

/** Höchstens je eine Zeile für Licht, Schalter, Rollläden und Musik; alles, was für sich steht, bekommt eine eigene */
export const rowsOf = (hass: Hass | undefined, ids: string[]): ControlRow[] => {
  const known = ids.filter((id) => hass?.states[id]);
  const of = (d: string) => known.filter((id) => domainOf(id) === d);
  const together = of("cover").filter((id) => groupsCover(hass!.states[id]));
  const rows: ControlRow[] = [
    { kind: "light", ids: of("light") },
    { kind: "switch", ids: of("switch") },
    { kind: "cover", ids: together },
    ...of("cover").filter((id) => !together.includes(id)).map((id) => ({ kind: "cover" as const, ids: [id] })),
    ...of("fan").map((id) => ({ kind: "fan" as const, ids: [id] })),
    ...of("climate").map((id) => ({ kind: "climate" as const, ids: [id] })),
    { kind: "media", ids: of("media_player") },
    ...of("vacuum").map((id) => ({ kind: "vacuum" as const, ids: [id] })),
  ];
  return rows.filter((r) => r.ids.length);
};

const usable = (hass: Hass | undefined, ids: string[]) => ids.filter((id) => isAvailable(hass?.states[id]));
const call = (perform: string, ids: string[], data: Record<string, unknown> = {}): TapAction | undefined =>
  ids.length ? { action: "perform", perform, data: { entity_id: ids, ...data } } : undefined;

/** Dimmbar ist alles, was mehr kann als an und aus */
export const dimmable = (s?: HassEntity): boolean => ((s?.attributes.supported_color_modes as string[] | undefined) ?? []).some((m) => m !== "onoff" && m !== "unknown");

/** Mittlere Helligkeit der brennenden, dimmbaren Lampen in % */
export const brightnessOf = (hass: Hass | undefined, ids: string[]): number | undefined => {
  const on = ids.map((id) => hass?.states[id]).filter((s) => s?.state === "on" && dimmable(s) && typeof s.attributes.brightness === "number");
  return on.length ? Math.max(1, Math.round((on.reduce((a, s) => a + Number(s!.attributes.brightness), 0) / on.length / 255) * 100)) : undefined;
};

export const lightAction = (hass: Hass | undefined, ids: string[], on: boolean): TapAction | undefined => call(on ? "light.turn_on" : "light.turn_off", usable(hass, ids));

/** Helligkeit nur für das, was brennt; ist alles aus, gehen die dimmbaren Lampen damit an */
export const dimAction = (hass: Hass | undefined, ids: string[], pct: number): TapAction | undefined => {
  const dim = usable(hass, ids).filter((id) => dimmable(hass!.states[id]));
  const on = dim.filter((id) => hass!.states[id].state === "on");
  return call("light.turn_on", on.length ? on : dim, { brightness_pct: pct });
};

/** Was davon gerade brennt – die Zahl auf dem Knopf und das, was er schaltet, sind dieselbe Liste */
export const litOf = (hass: Hass | undefined, ids: string[]): string[] => [...new Set(ids)].filter((id) => id.startsWith("light.") && hass?.states[id]?.state === "on");

/** Lampen hinter einer Gruppe (Lichtgruppe: IDs, Hue: Namen); lässt sich eine nicht zuordnen, bleibt es bei der Gruppe */
const membersOf = (hass: Hass, id: string): string[] => {
  const a = hass.states[id]?.attributes ?? {};
  if (Array.isArray(a.entity_id)) return a.entity_id.filter((x: string) => x !== id && hass.states[x]);
  if (!Array.isArray(a.lights)) return [];
  const all = Object.keys(hass.states).filter((x) => x.startsWith("light.") && x !== id);
  const hits = a.lights.map((n: string) => all.find((x) => hass.states[x].attributes.friendly_name === n));
  return hits.every(Boolean) ? (hits as string[]) : [];
};
/** Vor dem Ausschalten gemerkt: Befehle, die genau die Lampen wieder anmachen, die an waren – so hell wie vorher */
export const relight = (hass: Hass | undefined, ids: string[]): TapAction[] => {
  const by = new Map<number | undefined, string[]>();
  const seen = new Set<string>();
  const walk = (id: string) => {
    if (seen.has(id) || !hass) return;
    seen.add(id);
    const members = membersOf(hass, id);
    if (members.length) return members.forEach(walk);
    const s = hass.states[id];
    if (s?.state !== "on") return;
    const v = typeof s.attributes.brightness === "number" ? s.attributes.brightness : undefined;
    by.set(v, [...(by.get(v) ?? []), id]);
  };
  ids.forEach(walk);
  return [...by].map(([brightness, entity_id]) => ({ action: "perform", perform: "light.turn_on", data: { entity_id, ...(brightness === undefined ? {} : { brightness }) } }));
};

/** Was ein Player kann (supported_features) */
export const PLAYER = { pause: 1, volume_set: 4, prev: 16, next: 32, volume_step: 1024, stop: 4096, play: 16384, grouping: 524288 } as const;
export const playerCan = (s: HassEntity | undefined, what: number): boolean => !!(Number(s?.attributes.supported_features ?? 0) & what);
/** Der Player, um den es gerade geht: was spielt, sonst was pausiert, sonst was an ist */
export const activePlayer = (hass: Hass | undefined, ids: string[]): string | undefined =>
  ["playing", "paused", "on", "buffering"].map((st) => ids.find((id) => hass?.states[id]?.state === st)).find(Boolean);

const FEATURE = { open: 1, close: 2, stop: 8 } as const;
export type CoverMove = keyof typeof FEATURE;
export const canMove = (hass: Hass | undefined, ids: string[], move: CoverMove): string[] =>
  usable(hass, ids).filter((id) => Number(hass!.states[id].attributes.supported_features ?? 0) & FEATURE[move]);
export const coverAction = (hass: Hass | undefined, ids: string[], move: CoverMove): TapAction | undefined => call(`cover.${move}_cover`, canMove(hass, ids, move));
/** Wie weit offen, im Mittel (0–100); ohne gemeldete Stellung zählt der Zustand */
export const openOf = (hass: Hass | undefined, ids: string[]): number =>
  ids.reduce((sum, id) => {
    const s = hass?.states[id];
    const pos = s?.attributes.current_position;
    return sum + (typeof pos === "number" ? pos : s?.state === "closed" ? 0 : ["opening", "closing"].includes(s?.state ?? "") ? 50 : 100);
  }, 0) / (ids.length || 1);
/** Ist es draußen hell? */
export const isDay = (hass: Hass | undefined, h = new Date().getHours()): boolean => {
  const sun = hass?.states["sun.sun"]?.state;
  return sun ? sun === "above_horizon" : h > 6 && h < 20;
};
export const moving = (hass: Hass | undefined, ids: string[]): boolean => ids.some((id) => ["opening", "closing"].includes(hass?.states[id]?.state ?? ""));

/** Nächste Solltemperatur in der Schrittweite des Geräts, in seinen Grenzen */
export const nextTemp = (s: HassEntity, now: number, dir: 1 | -1): number => {
  // feiner als ein halbes Grad wäre an der Wand eine Tipperei
  const step = Math.max(0.5, Number(s.attributes.target_temp_step) || 0.5);
  const next = Math.round((now + dir * step) / step) * step;
  return Math.min(Number(s.attributes.max_temp ?? 30), Math.max(Number(s.attributes.min_temp ?? 5), Math.round(next * 10) / 10));
};
/** Womit eine ausgeschaltete Heizung wieder angeht */
export const heatMode = (s?: HassEntity): string | undefined => {
  const modes = (s?.attributes.hvac_modes as string[] | undefined) ?? [];
  return ["heat", "auto", "heat_cool"].find((m) => modes.includes(m)) ?? modes.find((m) => m !== "off");
};

const VACUUM = { pause: 4, dock: 16, start: 8192, area: 16384 };
export const vacuumCan = (s: HassEntity | undefined, what: keyof typeof VACUUM): boolean => !!(Number(s?.attributes.supported_features ?? 0) & VACUUM[what]);

/**
 * Räume, in die sich ein Sauger einzeln schicken lässt. In Home Assistant sind dafür die Zimmer seiner Karte Bereichen zugeordnet;
 * [] = er könnte es, aber zugeordnet ist noch nichts. undefined = er kann es nicht oder HA weiß es nicht.
 */
export const vacuumAreas = async (hass: Hass, id: string): Promise<{ id: string; name: string }[] | undefined> => {
  if (!vacuumCan(hass.states[id], "area")) return undefined;
  const entry = await hass
    .callWS<{ options?: { vacuum?: { area_mapping?: Record<string, string[]> } } }>({ type: "config/entity_registry/get", entity_id: id })
    .catch(() => undefined);
  if (!entry) return undefined;
  return Object.entries(entry.options?.vacuum?.area_mapping ?? {})
    .filter(([area, parts]) => parts.length && hass.areas?.[area])
    .map(([area]) => ({ id: area, name: hass.areas![area].name }))
    .sort((a, b) => a.name.localeCompare(b.name));
};

/* ───────── Was hier oft benutzt wird ───────── */

const HALF_LIFE_MS = 14 * 864e5;
/** Mehrmals hintereinander gedrückt (heller, heller, heller) ist einmal benutzt */
const ONCE_MS = 60e3;
type Used = Record<string, [score: number, at: number]>;
const usedKey = (display?: string): string => `ambiframe-used-${display ?? ""}`;
const fade = ([score, at]: [number, number], now: number): number => score * 0.5 ** ((now - at) / HALF_LIFE_MS);
const loadUsed = (display?: string): Used => {
  try {
    return JSON.parse(readLocal(usedKey(display)) ?? "{}") ?? {};
  } catch {
    return {};
  }
};
/** Merken, was an diesem Display geschaltet wurde – bleibt im Gerät; was lange niemand anfasst, verblasst */
export const countUse = (display: string | undefined, ids: string[], now = Date.now()): void => {
  const used = loadUsed(display);
  const fresh = ids.filter((id) => !(now - (used[id]?.[1] ?? 0) < ONCE_MS));
  if (!fresh.length) return;
  for (const id of fresh) used[id] = [(used[id] ? fade(used[id], now) : 0) + 1, now];
  writeLocal(usedKey(display), JSON.stringify(Object.fromEntries(Object.entries(used).filter(([, u]) => fade(u, now) > 0.2))));
};
/** Wie weit nach vorn: 0 = kaum benutzt, jede Stufe doppelt so oft – so tauschen zwei ähnlich oft benutzte Geräte nicht ständig den Platz */
export const useRanks = (display: string | undefined, now = Date.now()): ((ids: string[]) => number) => {
  const used = loadUsed(display);
  return (ids) => {
    const best = Math.max(0, ...ids.map((id) => (used[id] ? fade(used[id], now) : 0)));
    return best < 3 ? 0 : Math.floor(Math.log2(best));
  };
};

/** Das hat der Befehl erreicht (oder ist dabei) – undefined: lässt sich nicht sagen, dann nie „reagiert nicht“ */
export const reached = (perform: string, s?: HassEntity): boolean | undefined => {
  if (!s || s.attributes.assumed_state) return undefined;
  const want: Record<string, string[]> = {
    "light.turn_on": ["on"],
    "light.turn_off": ["off"],
    "switch.turn_on": ["on"],
    "switch.turn_off": ["off"],
    "fan.turn_on": ["on"],
    "fan.turn_off": ["off"],
    "cover.open_cover": ["opening", "open"],
    "cover.close_cover": ["closing", "closed"],
    "vacuum.start": ["cleaning", "returning"],
    "vacuum.clean_area": ["cleaning", "returning"],
    "vacuum.return_to_base": ["returning", "docked"],
    "vacuum.pause": ["paused", "idle", "docked"],
  };
  return want[perform]?.includes(s.state);
};
