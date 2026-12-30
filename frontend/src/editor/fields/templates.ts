// Vorlagen und Startwerte: neue Kacheln, Seiten und Momente, passend zu den Geräten im Haus
import { t } from "../../i18n";
import { houseCovers } from "../../rooms";
import type { AmbiframeConfig, EventConfig, Hass, PageConfig, WidgetConfig } from "../../types";
import { areaOf } from "../../util";
import { defaultFeeds, defaultVideo } from "../../widgets/news";

const firstOf = (hass: Hass | undefined, domain: string): string | undefined =>
  Object.keys(hass?.states ?? {}).find((id) => id.startsWith(`${domain}.`));

const allOf = (hass: Hass | undefined, domain: string): string[] => Object.keys(hass?.states ?? {}).filter((id) => id.startsWith(`${domain}.`));

/** Sinnvolle Startwerte für ein neues Widget. */
export const defaultOptions = (type: string, hass?: Hass): Record<string, any> => {
  switch (type) {
    case "weather":
      return { entity: firstOf(hass, "weather"), variant: "card" };
    case "camera":
      return { entity: firstOf(hass, "camera") };
    case "calendar":
      return { entity: firstOf(hass, "calendar") };
    case "text":
      return { text: t("Text"), style: "title" };
    case "headline":
      return { text: t("Schlagzeile"), subtitle: t("Zeile darunter") };
    case "status":
      return { windows: "auto", lights: "auto" };
    case "chart": {
      const temp = allOf(hass, "sensor").find((id) => hass?.states[id]?.attributes.device_class === "temperature");
      return { entities: temp ? [{ entity: temp }] : [] };
    }
    case "gauge": {
      const pct = allOf(hass, "sensor").find((id) => hass?.states[id]?.attributes.unit_of_measurement === "%");
      return pct ? { entity: pct } : {};
    }
    case "persons":
      return { persons: allOf(hass, "person").map((entity) => ({ entity })) };
    case "vacuum":
      return { vacuums: allOf(hass, "vacuum").map((entity) => ({ entity })) };
    case "activity":
      return { entities: "auto" };
    case "balance":
      return { energy: meterKinds(hass) };
    case "year": {
      const temperature = outdoorSensor(hass);
      return temperature ? { temperature } : {};
    }
    case "agenda":
      return { calendars: allOf(hass, "calendar").slice(0, 1) };
    case "timetable":
      return { times: "08:00, 08:50, 09:55, 10:45, 11:40, 12:30", children: [{ name: t("Kind {n}", { n: 1 }), mo: t("Deutsch, Mathe, Mathe, Sport"), tu: t("Mathe, Englisch, Kunst, Kunst"), we: t("Deutsch, Deutsch, Sachunterricht, Musik"), th: t("Mathe, Deutsch, Sport, Sport"), fr: t("Englisch, Mathe, Deutsch, Musik"), bring: t("Sport: Turnbeutel") }] };
    case "chores":
      return {
        kids: [1, 2].map((n) => ({ name: t("Kind {n}", { n }) })),
        tasks: [{ name: t("Zähne putzen") }, { name: t("Bett machen") }, { name: t("Hausaufgaben"), days: "school", stars: 2 }, { name: t("Tisch decken"), turn: true }],
        rewards: [{ name: t("Kinoabend"), stars: 30 }],
      };
    case "media":
      return { entities: allOf(hass, "media_player") };
    case "covers":
      return { covers: allOf(hass, "cover").map((entity) => ({ entity })) };
    case "infoline":
      return { items: [{ type: "weather", entity: firstOf(hass, "weather") }] };
    case "news":
      return { feeds: defaultFeeds() };
    case "card":
      return { card: { type: "entities", entities: [] } };
    default:
      return {};
  }
};

/** Wofür es Zähler gibt – Werte und Kosten holt die Tagesbilanz dann aus dem Energie-Dashboard */
const meterKinds = (hass?: Hass): string[] =>
  Object.entries({ power: "energy", gas: "gas", water: "water" }).filter(([, kind]) => allOf(hass, "sensor").some((id) => hass!.states[id].attributes.device_class === kind)).map(([key]) => key);

export const slug = (text: string): string =>
  text
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "") || "neu";

export const uniqueId = (base: string, taken: Iterable<string>): string => {
  const set = new Set(taken);
  if (!set.has(base)) return base;
  let n = 2;
  while (set.has(`${base}_${n}`)) n++;
  return `${base}_${n}`;
};

const w = (id: string, type: string, x: number, y: number, ww: number, h: number, options: Record<string, any> = {}): WidgetConfig => ({ id, type, x, y, w: ww, h, options });

/** Müllkalender – gehören nicht zu den Terminen */
export const WASTE = /waste|abfall|muell|müll|trash|garbage/i;

/** Leistungssensoren (W) für den Energiefluss: Sonne, Netz, Akku, Auto – nur eindeutig benannte, keine Prognosen */
export const energySources = (hass?: Hass): Partial<Record<"solar" | "grid" | "battery" | "car", string>> => {
  const text = (id: string) => `${id.replace(/_/g, " ")} ${hass?.states[id]?.attributes.friendly_name ?? ""}`;
  const power = allOf(hass, "sensor").filter(
    (id) => hass?.states[id]?.attributes.device_class === "power" && Number.isFinite(Number(hass.states[id].state)) && !/prognose|forecast|estimat|solcast|peak|max/i.test(text(id)),
  );
  const find = (re: RegExp) => power.find((id) => re.test(text(id)));
  const found = {
    solar: find(/\bpv\b|solar|photovolt/i),
    grid: find(/\bgrid\b|\bnetz(bezug|leistung)?\b|smart ?meter|stromz(ä|ae)hler/i),
    battery: find(/hausakku|speicher|powerwall|home battery|battery power|batterieleistung/i),
    car: find(/wallbox|\bevcc\b|charger power/i),
  };
  // Ohne Sonne oder Netz gibt es keinen Fluss
  return found.solar || found.grid ? (Object.fromEntries(Object.entries(found).filter(([, v]) => v)) as Partial<Record<"solar" | "grid" | "battery" | "car", string>>) : {};
};

/** Tageswerte für den Rückblick: Zahlen-Sensoren mit „heute“/„today“/„daily“ im Namen, höchstens fünf */
export const dailyValues = (hass?: Hass): string[] =>
  Object.values(hass?.states ?? {})
    .filter(
      (s) =>
        s.entity_id.startsWith("sensor.") &&
        Number.isFinite(Number(s.state)) &&
        /heute|today|daily|tages/i.test(`${s.entity_id} ${s.attributes.friendly_name ?? ""}`),
    )
    .map((s) => s.entity_id)
    .slice(0, 5);

/** Geräte der Alltagsseiten finden – nur Eindeutiges; der Seiten-Assistent zeigt alles zum Ändern */
const textOf = (hass: Hass | undefined, id: string): string => `${id.slice(id.indexOf(".") + 1).replace(/_/g, " ")} ${hass?.states[id]?.attributes.friendly_name ?? ""}`;

const nameFor = (hass: Hass | undefined, id: string): string => String(hass?.states[id]?.attributes.friendly_name ?? id.slice(id.indexOf(".") + 1).replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()));

const isLive = (hass: Hass | undefined, id: string): boolean => !["unavailable", "unknown", undefined].includes(hass?.states[id]?.state);

/** Tonnen: Sensoren mit den Tagen bis zur Abholung */
export const wasteBins = (hass?: Hass): { entity: string; name: string }[] =>
  allOf(hass, "sensor")
    .filter((id) => WASTE.test(textOf(hass, id)) && /^\d{1,3}$/.test(hass!.states[id].state) && !hass!.states[id].attributes.device_class)
    .slice(0, 6)
    .map((entity) => ({ entity, name: nameFor(hass, entity) }));

/** Thermometer draußen – lieber eins, das eine Langzeit-Statistik führt */
const outdoorSensor = (hass?: Hass): string | undefined => {
  const found = allOf(hass, "sensor").filter(
    (id) => hass!.states[id].attributes.device_class === "temperature" && isLive(hass, id) && /outdoor|outside|au(ß|ss)en|drau(ß|ss)en|balkon|terrasse|garten|garden|ext[ée]rieur|buiten/i.test(textOf(hass, id)) && !/vorlauf|wasser|water|pool|taupunkt|dew|gefühlt|feels|cpu/i.test(textOf(hass, id)),
  );
  return found.find((id) => hass!.states[id].attributes.state_class) ?? found[0];
};

/** Räume mit Temperatur, dazu Luftfeuchte aus demselben Bereich */
export const climateRooms = (hass?: Hass): { name: string; temperature: string; humidity?: string }[] => {
  const of = (dc: string) => allOf(hass, "sensor").filter((id) => hass!.states[id].attributes.device_class === dc && isLive(hass, id));
  const humidity = of("humidity");
  const seen = new Set<string>();
  return of("temperature")
    .filter((id) => !/outdoor|aussen|außen|draussen|draußen|cpu|battery|akku|prozessor|chip|vorlauf|kühl|fridge|freezer/i.test(textOf(hass, id)))
    .flatMap((temperature) => {
      const area = areaOf(hass!, temperature);
      const name = area ?? (nameFor(hass, temperature).replace(/\s*(temperatur|temperature)\s*/i, " ").trim() || temperature);
      if (seen.has(name)) return [];
      seen.add(name);
      const damp = area && humidity.find((id) => areaOf(hass!, id) === area);
      return [{ name, temperature, ...(damp && { humidity: damp }) }];
    })
    .slice(0, 8);
};

/** Waschmaschine, Trockner, Spülmaschine: Schalter oder Melder, die „läuft“ sagen */
export const runningAppliances = (hass?: Hass): { name: string; running: string; icon: string }[] =>
  [...allOf(hass, "binary_sensor"), ...allOf(hass, "input_boolean")]
    .filter((id) => /wasch|washer|washing|trockner|dryer|sp[üu]l|dishwash/i.test(textOf(hass, id)) && !/t(ü|ue|u)r|door|leck|leak|problem|update|connect/i.test(textOf(hass, id)))
    .slice(0, 4)
    .map((running) => ({ name: nameFor(hass, running), running, icon: /trockner|dryer/i.test(textOf(hass, running)) ? "mdi:tumble-dryer" : /sp[üu]l|dishwash/i.test(textOf(hass, running)) ? "mdi:dishwasher" : "mdi:washing-machine" }));

/** Waschmaschine und Co. mit Leistungssensor – daraus lernt Ambiframe die übliche Laufzeit */
const startItems = (hass?: Hass): Record<string, unknown>[] => {
  const running = runningAppliances(hass);
  return allOf(hass, "sensor")
    .filter((id) => hass!.states[id].attributes.device_class === "power" && /wasch|washer|washing|trockner|dryer|sp[üu]l|dishwash/i.test(textOf(hass, id)))
    .slice(0, 3)
    .map((power) => {
      const kind = [/trockner|dryer/i, /sp[üu]l|dishwash/i].findIndex((re) => re.test(textOf(hass, power)));
      const icon = ["mdi:washing-machine", "mdi:tumble-dryer", "mdi:dishwasher"][kind + 1];
      const own = running.filter((r) => r.icon === icon);
      return { name: nameFor(hass, power).replace(/\s*(leistung|power|puissance|vermogen)\s*$/i, ""), icon, power, ...(own.length === 1 && { running: own[0].running }) };
    });
};

/** Zähler der Integration: wie viele Werte gerade vom Üblichen abweichen */
const unusualSensor = (hass?: Hass): string | undefined => Object.values(hass?.entities ?? {}).find((e) => e.platform === "ambiframe" && e.translation_key === "unusual")?.entity_id;

/** Auto: Akku- und Reichweiten-Sensor, die zusammengehören (gleiches Gerät oder gleicher Namensanfang) */
export const carEntities = (hass?: Hass): Record<string, string> => {
  const range = allOf(hass, "sensor").find((id) => /reichweite|\brange\b|autonomie|actieradius/i.test(textOf(hass, id)) && /^(km|mi)$/.test(String(hass!.states[id].attributes.unit_of_measurement ?? "km")));
  if (!range) return {};
  const device = hass?.entities?.[range]?.device_id;
  const stem = range.slice(range.indexOf(".") + 1).replace(/_?(rated_|estimated_|battery_)?(reichweite|range|autonomie|actieradius).*$/, "");
  const near = (id: string) => (device ? hass?.entities?.[id]?.device_id === device : !!stem && id.slice(id.indexOf(".") + 1).startsWith(stem));
  const find = (domain: string, re?: RegExp, dc?: string) => allOf(hass, domain).find((id) => near(id) && (!dc || hass!.states[id].attributes.device_class === dc) && (!re || re.test(textOf(hass, id))));
  const found = {
    battery: find("sensor", undefined, "battery"),
    range,
    location: find("device_tracker"),
    charging: find("binary_sensor", /l(ä|ae|a)dt|charging/i),
    lock: find("lock"),
  };
  // Ohne Akku ist es kein Auto, das man hier zeigen könnte
  return found.battery ? (Object.fromEntries(Object.entries(found).filter(([, v]) => v)) as Record<string, string>) : {};
};

/** Reisezeit-Sensoren (Waze, Google, HERE): Minuten mit Entfernung oder Route */
export const travelTimes = (hass?: Hass): { entity: string }[] =>
  allOf(hass, "sensor")
    .filter((id) => ["distance", "route", "destination", "destination_name"].some((k) => k in hass!.states[id].attributes) && Number.isFinite(Number(hass!.states[id].state)) && ["min", undefined].includes(hass!.states[id].attributes.unit_of_measurement))
    .slice(0, 3)
    .map((entity) => ({ entity }));

const head = (title: string): WidgetConfig[] => [w("titel", "text", 0, 0, 6, 1, { text: title, style: "label" }), w("uhr", "clock", 9, 0, 3, 1, { size: "small", align: "end" })];

const plain = (duration: number, widgets: WidgetConfig[]): Omit<PageConfig, "id" | "name"> => ({ duration, background: { type: "none" }, palette: "normal", widgets });

export const PAGE_TEMPLATES: { id: string; name: string; build: (hass?: Hass) => Omit<PageConfig, "id" | "name"> }[] = [
  { id: "leer", name: "Leere Seite", build: () => ({ duration: 30, background: { type: "none" }, palette: "normal", widgets: [] }) },
  // „near“: alle Kacheln statt eines großen Satzes – genau das verspricht die Auswahl
  { id: "wetter", name: "Wetter", build: (hass) => ({ ...plain(20, [...head(t("Wetter")), w("wetter", "weather", 0, 1, 12, 7, { entity: firstOf(hass, "weather") })]), distance: "near" }) },
  { id: "sonne", name: "Sonne & Tageslicht", build: () => ({ ...plain(25, [w("sonne", "sunlight", 0, 0, 12, 8, {})]), distance: "near" }) },
  {
    id: "termine",
    name: "Termine",
    build: (hass) => plain(25, [w("termine", "agenda", 0, 0, 12, 8, { calendars: allOf(hass, "calendar").filter((id) => !WASTE.test(textOf(hass, id))).slice(0, 4) })]),
  },
  {
    id: "kalender",
    name: "Kalender",
    build: (hass) => plain(30, [w("kalender", "agenda", 0, 0, 12, 8, { view: "month", calendars: allOf(hass, "calendar").filter((id) => !WASTE.test(textOf(hass, id))).slice(0, 4) })]),
  },
  { id: "stundenplan", name: "Stundenplan", build: (hass) => plain(30, [w("plan", "timetable", 0, 0, 12, 8, defaultOptions("timetable", hass))]) },
  { id: "essensplan", name: "Essensplan", build: () => plain(30, [w("essen", "meals", 0, 0, 12, 8, {})]) },
  { id: "aufgaben", name: "Aufgaben mit Sternen", build: (hass) => ({ ...plain(30, [w("aufgaben", "chores", 0, 0, 12, 8, defaultOptions("chores", hass))]), kids: true }) },
  {
    id: "muell",
    name: "Müll",
    // Sensoren mit Tagen bis zur Abholung zeigen jede Tonne einzeln; sonst der Müllkalender
    build: (hass) => {
      const bins = wasteBins(hass);
      const calendar = allOf(hass, "calendar").find((id) => WASTE.test(textOf(hass, id)));
      return plain(20, [!bins.length && calendar ? w("muell", "calendar", 0, 0, 12, 8, { entity: calendar, waste: true }) : w("muell", "waste", 0, 0, 12, 8, { bins })]);
    },
  },
  { id: "liste", name: "Einkaufsliste", build: (hass) => plain(25, [w("liste", "todo", 0, 0, 12, 8, { entity: firstOf(hass, "todo"), max: 8 })]) },
  {
    id: "countdown",
    name: "Countdown",
    build: () => plain(25, [w("countdown", "countdown", 0, 0, 12, 8, { items: [{ name: t("Neujahr"), date: `${new Date().getFullYear() + 1}-01-01` }] })]),
  },
  { id: "raumklima", name: "Raumklima", build: (hass) => plain(25, [w("raumklima", "rooms", 0, 0, 12, 8, { rooms: climateRooms(hass), advice: true })]) },
  { id: "rolllaeden", name: "Rollläden", build: (hass) => plain(20, [w("rolllaeden", "covers", 0, 0, 12, 8, { covers: houseCovers(hass).slice(0, 8).map((entity) => ({ entity })) })]) },
  { id: "haushalt", name: "Haushaltsgeräte", build: (hass) => ({ ...plain(25, [w("geraete", "appliances", 0, 0, 12, 8, { variant: "cards", items: runningAppliances(hass) })]), distance: "near" }) },
  { id: "startzeit", name: "Beste Startzeit", build: (hass) => ({ ...plain(25, [w("start", "beststart", 0, 0, 12, 8, { items: startItems(hass) })]), distance: "near" }) },
  { id: "akkus", name: "Akkus und Batterien", build: () => plain(25, [w("akkus", "batteries", 0, 0, 12, 8, { max: 6 })]) },
  {
    id: "anders",
    name: "Heute ist etwas anders",
    // Erscheint nur, wenn etwas abweicht
    build: (hass) => {
      const entity = unusualSensor(hass);
      return { ...plain(25, [w("anders", "unusual", 0, 0, 12, 8)]), ...(entity && { show_if: [{ condition: "numeric", entity, above: 0 }] }) };
    },
  },
  { id: "auto", name: "Auto", build: (hass) => plain(25, [w("auto", "car", 0, 0, 12, 8, carEntities(hass))]) },
  { id: "weg", name: "Weg zur Arbeit", build: (hass) => plain(25, [w("weg", "commute", 0, 0, 12, 8, { routes: travelTimes(hass) })]) },
  {
    id: "mitteilungen",
    name: "Mitteilungen",
    build: () => ({ duration: 30, background: { type: "none" }, palette: "normal", widgets: [w("mitteilungen", "notifications", 0, 0, 12, 8, {})] }),
  },
  {
    id: "kinder",
    name: "Für Kinder",
    // Uhr lesen lernen, Tagesablauf und Wetter – im Kinder-Modus sichtbar
    build: (hass) => ({
      duration: 45,
      kids: true,
      background: { type: "none" },
      palette: "normal",
      widgets: [w("uhr", "analog", 0, 0, 6, 8, {}), w("tag", "dayclock", 6, 0, 6, 4, {}), w("wetter", "weather", 6, 4, 6, 4, { entity: firstOf(hass, "weather") })],
    }),
  },
  {
    id: "wortuhr",
    name: "Wortuhr",
    build: () => ({ duration: 60, background: { type: "none" }, palette: "normal", widgets: [w("wortuhr", "wordclock", 0, 0, 12, 8, { face: "black" })] }),
  },
  {
    id: "fern_uhr",
    name: "Fernseite: Uhrzeit",
    build: () => ({
      duration: 30,
      background: { type: "none" },
      palette: "normal",
      widgets: [w("uhr", "clock", 0, 1, 12, 5, { align: "center", valign: "center" }), w("datum", "date", 0, 6, 12, 1, { align: "center", size: 44 })],
    }),
  },
  {
    id: "fern_wert",
    name: "Fernseite: ein Wert",
    // Startwert: Außentemperatur des ersten Wetters – die Entität lässt sich im Widget tauschen
    build: (hass) => ({
      duration: 30,
      background: { type: "none" },
      palette: "normal",
      widgets: [w("wert", "value", 0, 0, 12, 8, { style: "huge", entity: firstOf(hass, "weather"), attribute: "temperature", name: t("Draußen"), unit: "°", decimals: 0 })],
    }),
  },
  {
    id: "fern_satz",
    name: "Fernseite: ein Satz",
    build: () => ({
      duration: 30,
      background: { type: "none" },
      palette: "normal",
      widgets: [w("satz", "text", 0, 0, 12, 8, { style: "huge", text: t("Guten Tag") })],
    }),
  },
  {
    id: "schlagzeile",
    name: "Schlagzeile",
    // Nächster Termin des ersten Kalenders – ohne Kalender ein Gruß nach Tageszeit; beides im Widget änderbar
    build: (hass) => {
      const cal = firstOf(hass, "calendar");
      const options = cal
        ? { text: `{{ state_attr('${cal}', 'message') or "${t("Heute nichts geplant")}" }}`, subtitle: t("Nächster Termin"), icon: "mdi:calendar" }
        : { text: `{{ "${t("Guten Morgen")}" if now().hour < 11 else "${t("Guten Tag")}" if now().hour < 18 else "${t("Guten Abend")}" }}`, subtitle: "{{ now().strftime('%d.%m.%Y') }}" };
      return { duration: 30, background: { type: "none" }, palette: "normal", widgets: [w("schlagzeile", "headline", 0, 1, 12, 6, { size: "huge", valign: "center", ...options })] };
    },
  },
  {
    id: "foto",
    name: "Bilderrahmen",
    build: (hass) => ({
      duration: 90,
      background: { type: "photo" },
      palette: "normal",
      widgets: [
        w("wichtig", "important", 0, 3, 8, 1),
        w("uhr", "clock", 0, 4, 6, 2, { valign: "end" }),
        w("datum", "date", 0, 6, 7, 1),
        w("zeile", "infoline", 0, 7, 8, 1, { items: [{ type: "weather", entity: firstOf(hass, "weather") }] }),
      ],
    }),
  },
  {
    id: "standby",
    name: "StandBy",
    build: (hass) => ({
      duration: 60,
      background: { type: "none" },
      palette: "normal",
      widgets: [
        w("uhr", "clock", 0, 2, 7, 3, { valign: "end" }),
        w("datum", "date", 0, 5, 7, 1, { color: "accent", size: 28 }),
        w("karte", "weather", 8, 1, 4, 6, { entity: firstOf(hass, "weather"), variant: "card" }),
      ],
    }),
  },
  {
    id: "morgen",
    name: "Guten Morgen (KI-Zusammenfassung)",
    build: (hass) => ({
      duration: 45,
      background: { type: "none" },
      palette: "normal",
      show_if: [{ condition: "time", after: "05:00", before: "11:00" }],
      widgets: [
        w("uhr", "clock", 9, 0, 3, 1, { size: "small", align: "end" }),
        w("ueberblick", "summary", 0, 0, 8, 8),
        w("wetter", "weather", 8, 1, 4, 6, { entity: firstOf(hass, "weather"), variant: "card" }),
        w("datum", "date", 8, 7, 4, 1, { align: "end" }),
      ],
    }),
  },
  {
    id: "abend",
    name: "Tagesrückblick am Abend (KI)",
    // Abends zeigt die KI-Zusammenfassung den Rückblick; rechts die Tageswerte (Startwerte: Sensoren mit „heute“ im Namen)
    build: (hass) => ({
      duration: 45,
      background: { type: "none" },
      palette: "normal",
      show_if: [{ condition: "time", after: "17:00", before: "23:00" }],
      widgets: [
        w("rueckblick", "summary", 0, 0, 8, 8, { label: t("Dein Tag") }),
        w("heute", "list", 8, 0, 4, 5, { label: t("Heute"), rows: dailyValues(hass).map((entity) => ({ entity })) }),
        w("wetter", "weather", 8, 5, 4, 3, { entity: firstOf(hass, "weather"), variant: "card" }),
      ],
    }),
  },
  {
    id: "tagesschau100",
    name: "Video-Nachrichten",
    build: () => ({
      duration: 110,
      background: { type: "none" },
      palette: "normal",
      widgets: [w("video", "newsvideo", 0, 0, 12, 8, { label: false, source: defaultVideo() })],
    }),
  },
  {
    id: "news",
    name: "Nachrichten",
    build: () => ({
      duration: 60,
      background: { type: "none" },
      palette: "normal",
      widgets: [
        w("aufmacher", "news", 0, 0, 12, 7, { feeds: defaultFeeds(), interval: 12 }),
        w("laufband", "news", 0, 7, 12, 1, { feeds: defaultFeeds(), variant: "ticker" }),
      ],
    }),
  },
  {
    id: "feiertage",
    name: "Feiertage",
    build: () => ({
      duration: 30,
      background: { type: "none" },
      palette: "normal",
      widgets: [w("feiertage", "holidays", 0, 0, 12, 8)],
    }),
  },
  {
    id: "tagesvorschau",
    name: "Tagesvorschau am Morgen",
    build: (hass) => ({
      distance: "near",
      duration: 30,
      background: { type: "none" },
      palette: "normal",
      show_if: [{ condition: "time", after: "05:00", before: "11:00" }],
      widgets: [
        w("vorschau", "today", 0, 0, 12, 8, { calendars: allOf(hass, "calendar").filter((id) => !WASTE.test(id)).slice(0, 2), weather: firstOf(hass, "weather") }),
      ],
    }),
  },
  {
    id: "energie",
    name: "Energiefluss",
    build: (hass) => ({
      duration: 30,
      background: { type: "none" },
      palette: "normal",
      widgets: [
        w("titel", "text", 0, 0, 6, 1, { text: t("Energie"), style: "label" }),
        w("uhr", "clock", 9, 0, 3, 1, { size: "small", align: "end" }),
        w("fluss", "energyflow", 0, 1, 12, 7, energySources(hass)),
      ],
    }),
  },
  { id: "jahr", name: "Unser Jahr als Bild", build: (hass) => ({ ...plain(30, [w("jahr", "year", 0, 0, 12, 8, defaultOptions("year", hass))]), distance: "near" }) },
  { id: "verbrauch", name: "Verbrauch", build: (hass) => ({ ...plain(30, [w("bilanz", "balance", 0, 0, 12, 8, defaultOptions("balance", hass))]), distance: "near" }) },
  {
    id: "personen",
    name: "Wer ist zuhause?",
    build: (hass) => ({
      duration: 20,
      background: { type: "none" },
      palette: "normal",
      widgets: [
        w("titel", "text", 0, 0, 6, 1, { text: t("Wer ist zuhause?"), style: "label" }),
        w("uhr", "clock", 9, 0, 3, 1, { size: "small", align: "end" }),
        w("personen", "persons", 0, 1, 12, 7, { persons: allOf(hass, "person").map((entity) => ({ entity })) }),
      ],
    }),
  },
  {
    id: "musik",
    name: "Läuft gerade (ganze Seite)",
    // Nur solange einer der Player spielt
    build: (hass) => {
      const players = allOf(hass, "media_player");
      return {
        duration: 30,
        background: { type: "none" },
        palette: "normal",
        show_if: [{ condition: "or", conditions: players.map((entity) => ({ condition: "state", entity, state: "playing" })) }],
        widgets: [w("musik", "media", 0, 0, 12, 8, { entities: players, variant: "full" })],
      };
    },
  },
  {
    id: "mein-zuhause",
    name: "Mein Zuhause (wie eine Smart-Home-App)",
    // Pillen oben, darunter die Lichter und Schalter als Kacheln – am schönsten mit dem Stil „Daheim“
    build: (hass) => {
      const devices = [...allOf(hass, "light"), ...allOf(hass, "lock"), ...allOf(hass, "switch")].slice(0, 12);
      return {
        duration: 30,
        background: { type: "none" },
        palette: "normal",
        widgets: [w("pillen", "pills", 0, 0, 12, 1, {}), w("geraete", "hometiles", 0, 1, 12, 7, { entities: devices, label: t("Geräte"), only_on: true })],
      };
    },
  },
  {
    id: "musik-vollbild",
    name: "Musik im Vollbild (wie beim Liedwechsel)",
    // Unscharfes Cover als Hintergrund, Cover links, Titel rechts – nur solange einer der Player spielt
    build: (hass) => {
      const players = allOf(hass, "media_player");
      return {
        duration: 30,
        background: { type: "music" },
        palette: "normal",
        tickers: "no_home",
        show_if: [{ condition: "or", conditions: players.map((entity) => ({ condition: "state", entity, state: "playing" })) }],
        widgets: [w("musik", "media", 0, 0, 12, 8, { entities: players, variant: "side" })],
      };
    },
  },
  {
    id: "artikel",
    name: "Wikipedia-Artikel des Tages",
    build: () => ({
      duration: 25,
      background: { type: "none" },
      palette: "normal",
      widgets: [w("artikel", "daily", 0, 0, 12, 8)],
    }),
  },
  {
    id: "zitat",
    name: "Zitat",
    build: () => ({
      duration: 20,
      background: { type: "none" },
      palette: "normal",
      widgets: [w("zitat", "daily", 0, 0, 12, 8, { kind: "quote" })],
    }),
  },
  {
    id: "kamera",
    name: "Kamera als Hintergrund",
    build: (hass) => ({
      duration: 30,
      background: { type: "camera", entity: firstOf(hass, "camera"), refresh: 20 },
      palette: "normal",
      widgets: [
        w("uhr", "clock", 0, 4, 6, 2, { valign: "end" }),
        w("datum", "date", 0, 6, 7, 1),
        w("zeile", "infoline", 0, 7, 10, 1, { items: [{ type: "weather", entity: firstOf(hass, "weather") }, { type: "waste" }] }),
      ],
    }),
  },
  {
    id: "info",
    name: "Info mit Kopfzeile",
    build: () => ({
      duration: 20,
      background: { type: "none" },
      palette: "normal",
      widgets: [w("titel", "text", 0, 0, 6, 1, { text: t("Titel"), style: "label" }), w("uhr", "clock", 9, 0, 3, 1, { size: "small", align: "end" })],
    }),
  },
  {
    id: "bento",
    name: "Bento (viele Infos auf einen Blick)",
    build: (hass) => ({ duration: 45, background: { type: "none" }, palette: "normal", widgets: bentoWidgets(hass) }),
  },
];

/**
 * Bento: große Uhr und Wetter (ausführlich), daneben Termine und Raumklima, unten kleine Kacheln (kompakt) – die Stufen
 * ergeben sich aus der Größe. Nur Kacheln mit passenden Entitäten; fehlt eine, rücken die Nachbarn zusammen.
 */
export const bentoWidgets = (hass?: Hass): WidgetConfig[] => {
  const states = Object.values(hass?.states ?? {});
  const sensors = (dc: string) => states.filter((s) => s.entity_id.startsWith("sensor.") && s.attributes.device_class === dc);
  const weather = firstOf(hass, "weather");
  const calendars = allOf(hass, "calendar").filter((id) => !WASTE.test(id));
  const waste = allOf(hass, "calendar").find((id) => WASTE.test(id));
  const price = states.find((s) => s.entity_id.startsWith("sensor.") && String(s.attributes.unit_of_measurement ?? "").endsWith("/kWh") && /tibber/i.test(`${s.entity_id} ${s.attributes.attribution ?? ""}`));
  const solar = sensors("power").filter((s) => /pv|solar|photovolt|erzeug/i.test(`${s.entity_id} ${s.attributes.friendly_name ?? ""}`));
  const rooms = sensors("temperature")
    .filter((s) => !/outdoor|aussen|außen|draussen|draußen|cpu|battery|akku/i.test(`${s.entity_id} ${s.attributes.friendly_name ?? ""}`))
    .slice(0, 4)
    .map((s) => ({ name: String(s.attributes.friendly_name ?? s.entity_id).replace(/\s*(temperatur|temperature)\s*/i, " ").trim() || s.entity_id, temperature: s.entity_id }));
  const persons = allOf(hass, "person");
  const out: WidgetConfig[] = [];
  // links (8 Spalten): oben Uhr (+ Strompreis), darunter Wetter, unten eine Reihe kleiner Kacheln
  const small = [
    solar.length ? w("energie", "power", 0, 0, 0, 2, { production: solar.slice(0, 2).map((s) => ({ entity: s.entity_id })) }) : undefined,
    persons.length ? w("personen", "persons", 0, 0, 0, 2, { persons: persons.slice(0, 3).map((entity) => ({ entity })) }) : undefined,
    waste ? w("muell", "calendar", 0, 0, 0, 2, { entity: waste, waste: true, variant: "line" }) : undefined,
  ].filter((x): x is WidgetConfig => !!x);
  const bottom = small.length ? 2 : 0;
  out.push(w("uhr", "clock", 0, 0, price ? 5 : 8, 2, { valign: "center" }));
  if (price) out.push(w("preis", "price", 5, 0, 3, 2, { entity: price.entity_id }));
  if (weather) out.push(w("wetter", "weather", 0, 2, 8, 6 - bottom, { entity: weather }));
  else out[0].h = 8 - bottom;
  const widths = [[8], [4, 4], [3, 3, 2]][small.length - 1] ?? [];
  let x = 0;
  small.forEach((tile, i) => {
    Object.assign(tile, { x, y: 8 - bottom, w: widths[i] });
    x += widths[i];
  });
  out.push(...small);
  // rechts (4 Spalten): Termine und Raumklima teilen sich die Höhe
  const right = [
    calendars.length ? w("termine", "agenda", 8, 0, 4, 0, { calendars: calendars.slice(0, 2), max: 4 }) : undefined,
    rooms.length ? w("raumklima", "rooms", 8, 0, 4, 0, { rooms, columns: 2 }) : undefined,
  ].filter((x): x is WidgetConfig => !!x);
  if (right.length === 2) {
    Object.assign(right[0], { y: 0, h: 5 });
    Object.assign(right[1], { y: 5, h: 3 });
  } else if (right.length === 1) Object.assign(right[0], { y: 0, h: 8 });
  // ohne rechte Spalte: die linke Hälfte auf die ganze Breite ziehen (halbe Zellen sind erlaubt)
  else for (const tile of out) Object.assign(tile, { x: tile.x * 1.5, w: tile.w * 1.5 });
  out.push(...right);
  return out;
};

const motionSensor = (hass?: Hass): string | undefined =>
  Object.values(hass?.states ?? {}).find((s) => s.entity_id.startsWith("binary_sensor.") && ["motion", "occupancy", "presence"].includes(s.attributes.device_class))?.entity_id;

/** Player, die gerade spielen oder pausieren, zuerst – dann solche mit Titel, dann der Rest. */
const playingFirst = (hass?: Hass): string[] => {
  const rank = (id: string) => {
    const s = hass?.states[id];
    return s?.state === "playing" ? 0 : s?.state === "paused" ? 1 : s?.attributes.media_title ? 2 : 3;
  };
  return allOf(hass, "media_player")
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, 3);
};

export const EVENT_TEMPLATES: { id: string; name: string; build: (hass?: Hass, config?: AmbiframeConfig) => Omit<EventConfig, "id"> }[] = [
  {
    id: "klingel",
    name: "Klingel → Vollbild",
    build: (hass) => ({ name: t("Klingel"), enabled: true, entity: "", to: "on", kind: "alarm", camera: firstOf(hass, "camera"), title: t("Es klingelt"), where: t("Haustür"), max: 120, hold_after: 30 }),
  },
  {
    id: "bewegung",
    name: "Bewegung → Bild-im-Bild",
    build: (hass) => ({ name: t("Bewegung"), enabled: true, entity: "", to: "on", kind: "live", camera: firstOf(hass, "camera"), title: t("Bewegung"), where: "", duration: 30, cooldown: 120 }),
  },
  {
    id: "geraet",
    name: "Gerät fertig → Hinweis",
    build: () => ({ name: t("Gerät fertig"), enabled: true, entity: "", from: "on", to: "off", kind: "info", icon: "washer", title: t("Waschmaschine fertig"), where: "", chip: t("Wäsche fertig") }),
  },
  {
    id: "warnung",
    name: "Warnung → Vollbild",
    build: () => ({ name: t("Warnung"), enabled: true, entity: "", to: "on", kind: "info", icon: "warning", title: t("Warnung"), where: "", text_attribute: "headline", at_night: true, info_layout: "urgent" }),
  },
  {
    id: "seite",
    name: "Bewegung → Seite zeigen",
    build: (hass, config) => ({ name: t("Bewegung → Seite"), enabled: true, entity: motionSensor(hass), to: "on", kind: "page", page: config?.pages[0]?.id, title: "", where: "", duration: 60 }),
  },
  {
    id: "musik",
    name: "Musik → Cover",
    build: (hass) => ({ name: t("Musik"), enabled: true, kind: "media", entities: playingFirst(hass), title: "", where: "" }),
  },
];
