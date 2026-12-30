// Seitenauswahl am Display: Thema und Piktogramm einer Seite aus ihrem Inhalt, dazu die Seiten, die gerade passen
import { farMain, farOf } from "./statement";
import type { Condition, Hass, PageConfig, WidgetConfig } from "./types";
import { checkConditions } from "./util";

export type TopicId = "home" | "weather" | "energy" | "music" | "cameras" | "news" | "calendar" | "travel" | "photos";

/** Themen in der Reihenfolge der Auswahl: Name (Schlüssel für t()) und Piktogramm */
export const PAGE_TOPICS: Record<TopicId, [name: string, icon: string]> = {
  home: ["Zuhause", "home"],
  weather: ["Wetter", "partly"],
  energy: ["Energie", "solar"],
  music: ["Musik", "music"],
  cameras: ["Kameras", "cam"],
  news: ["Nachrichten", "news"],
  calendar: ["Kalender", "calendar"],
  travel: ["Auto & Wege", "car"],
  photos: ["Fotos & Uhr", "image"],
};

/** Kacheln, die für ein Thema sprechen */
const BY_TYPE: Record<string, [TopicId, string]> = {
  rooms: ["home", "home"], status: ["home", "home"], hometiles: ["home", "bulb"], covers: ["home", "shutter"], vacuum: ["home", "robot"],
  waste: ["home", "bin"], batteries: ["home", "battery"], appliances: ["home", "washer"], activity: ["home", "motion"], pet: ["home", "cat"],
  unusual: ["home", "eye"], job: ["home", "printer"], qr: ["home", "wifi"], notifications: ["home", "bell"],
  weather: ["weather", "partly"], radar: ["weather", "rain"], sky: ["weather", "sun"], sunlight: ["weather", "sun"], air: ["weather", "flower"], warnings: ["weather", "warning"],
  power: ["energy", "solar"], energyflow: ["energy", "pylon"], price: ["energy", "euro"], consumers: ["energy", "plug"], beststart: ["energy", "timer"], balance: ["energy", "gauge"], year: ["energy", "sun"],
  media: ["music", "music"], playlists: ["music", "list"],
  camera: ["cameras", "cam"], doorlog: ["cameras", "door"],
  news: ["news", "news"], newsvideo: ["news", "tv"], daily: ["news", "book"],
  today: ["calendar", "calendar"], agenda: ["calendar", "calendar"], calendar: ["calendar", "calendar"], holidays: ["calendar", "sparkle"],
  countdown: ["calendar", "timer"], timer: ["calendar", "timer"], todo: ["calendar", "check"], board: ["calendar", "pin"], summary: ["calendar", "sparkle"],
  timetable: ["calendar", "backpack"], meals: ["calendar", "food"], chores: ["calendar", "star"],
  car: ["travel", "car"], commute: ["travel", "clock"], map: ["travel", "pin"], persons: ["travel", "person"], departures: ["travel", "train"],
};
/** Kacheln ohne eigenes Thema: erst entscheiden ihre Werte (kWh, °C), sonst steht die Seite unter „Zuhause“ */
const VALUES: Record<string, string> = { value: "gauge", list: "list", chart: "chart", gauge: "gauge", card: "grid", text: "text", headline: "text", important: "sparkle" };
const CLOCKS = ["clock", "analog", "wordclock", "pixel", "dayclock", "date"];

const area = (w: WidgetConfig): number => w.w * w.h;

const byValue = (hass: Hass | undefined, page: PageConfig): [TopicId, string] | undefined => {
  const ids = new Set(JSON.stringify((page.widgets ?? []).filter((w) => w.type in VALUES).map((w) => w.options ?? {})).match(/\bsensor\.[a-z0-9_]+/g) ?? []);
  const n = { energy: 0, thermo: 0 };
  for (const id of ids) {
    const c = hass?.states[id]?.attributes.device_class;
    if (/^(power|energy|monetary|battery)$/.test(c)) n.energy++;
    else if (/^(temperature|humidity)$/.test(c)) n.thermo++;
  }
  if (!n.energy && !n.thermo) return;
  return n.energy > n.thermo ? ["energy", "chart"] : ["home", "thermo"];
};

/** Thema und Piktogramm: eigene Wahl der Seite, sonst Hintergrund, sonst die größte Kachel, die etwas aussagt */
export const topicOf = (hass: Hass | undefined, page: PageConfig): { topic: TopicId; icon: string } => {
  const widgets = [...(page.widgets ?? [])].sort((a, b) => area(b) - area(a));
  const bg = page.background?.type;
  // Eine Kamera spricht nur für die Seite, wenn nichts anderes es tut (Druckauftrag mit Kamerabild)
  const main = widgets.find((w) => w.type in BY_TYPE && w.type !== "camera") ?? widgets.find((w) => w.type === "camera");
  const value = widgets.find((w) => w.type in VALUES && w.type !== "text");
  const auto: [TopicId, string] =
    bg === "camera" ? BY_TYPE.camera
    : bg === "music" ? BY_TYPE.media
    : main ? (main.type === "calendar" && /m(ü|ue)ll|abfall|waste|tonne|garbage|poubelle/i.test(JSON.stringify(main.options ?? {})) ? ["calendar", "bin"] : BY_TYPE[main.type])
    : bg === "photo" || widgets.some((w) => w.type === "image") ? ["photos", "image"]
    : byValue(hass, page) ?? (value ? ["home", VALUES[value.type]] : widgets.some((w) => CLOCKS.includes(w.type)) ? ["photos", "clock"] : ["home", "page"]);
  const topic = page.topic && page.topic in PAGE_TOPICS ? (page.topic as TopicId) : auto[0];
  return { topic, icon: page.icon || (topic === auto[0] ? auto[1] : PAGE_TOPICS[topic][1]) };
};

/** Eine Seite der Wiedergabeliste; when = ihre Bedingungen je Eintrag (Eintrag und Seite zusammen) */
export interface Choice {
  page: PageConfig;
  when: Condition[][];
}

/** Warum eine Seite unter „Jetzt passend“ steht (Schlüssel für t()) oder ihre Aussage in einem Satz */
export interface Fit {
  page: PageConfig;
  why: string;
  text?: string;
}

/** Bis zu vier Seiten, die gerade passen: wichtig, Musik läuft, zuletzt gewählt (höchstens zwei), Bedingung erfüllt */
export const fitting = (hass: Hass | undefined, choices: Choice[], recent: string[], current?: string, where?: { display?: string; orientation?: "landscape" | "portrait" }): Fit[] => {
  const out: Fit[] = [];
  const add = (page: PageConfig, why: string): void => {
    if (out.length >= 4 || page.id === current || out.some((f) => f.page.id === page.id)) return;
    const main = farMain(hass, page, where);
    const says = main?.type === "appliances" ? farOf(hass, main) : undefined;
    out.push({ page, why, text: says && [says.text, says.big].filter(Boolean).join(" · ") });
  };
  const playing = Object.values(hass?.states ?? {}).some((s) => s.entity_id.startsWith("media_player.") && s.state === "playing");
  for (const { page } of choices) if (page.boost_if?.length && checkConditions(hass, page.boost_if, where)) add(page, "gerade wichtig");
  if (playing) {
    const music = choices.find(({ page }) => page.background?.type === "music" || page.widgets?.some((w) => w.type === "media" && area(w) >= 24));
    if (music) add(music.page, "läuft gerade");
  }
  for (const id of recent.filter((r) => r !== current && !out.some((f) => f.page.id === r)).slice(0, 2)) {
    const c = choices.find((x) => x.page.id === id);
    if (c) add(c.page, "zuletzt gewählt");
  }
  for (const { page, when } of choices) if (when.some((c) => c.length && checkConditions(hass, c, where))) add(page, "passt gerade");
  return out;
};
