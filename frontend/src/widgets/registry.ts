// Widget-Katalog: Typ → Element, Name und Standardgröße (wird im Editor wiederverwendet)
// Fest dabei ist, was fast jede Seite braucht; der Rest kommt in Paketen, sobald eine Seite ihn zeigt.
import "./basic";
import "./clocks";
import "./home";
import "./media";
import "./weather";

const PACKS = {
  day: () => import("./tiles-day"),
  energy: () => import("./tiles-energy"),
  family: () => import("./tiles-family"),
  house: () => import("./tiles-house"),
  media: () => import("./tiles-media"),
  places: () => import("./tiles-places"),
  show: () => import("./tiles-show"),
};
type Pack = keyof typeof PACKS;

export interface WidgetType {
  tag: string;
  name: string;
  icon: string;
  size: [number, number];
  /** Kachelpaket, in dem das Element steckt; fehlt es, ist die Kachel fest dabei */
  pack?: Pack;
}

export const WIDGETS: Record<string, WidgetType> = {
  clock: { tag: "af-clock", name: "Uhr", icon: "mdi:clock-outline", size: [6, 2] },
  date: { tag: "af-date", name: "Datum", icon: "mdi:calendar-today", size: [6, 1] },
  dayclock: { tag: "af-dayclock", name: "Tagesuhr (Wochentag und Tageszeit)", icon: "mdi:calendar-clock", size: [12, 8] },
  text: { tag: "af-text", name: "Text & Vorlage", icon: "mdi:format-text", size: [4, 1] },
  headline: { tag: "af-headline", name: "Schlagzeile", icon: "mdi:format-title", size: [12, 5], pack: "media" },
  important: { tag: "af-important", name: "Das Wichtigste", icon: "mdi:star-outline", size: [8, 1], pack: "day" },
  chart: { tag: "af-chart", name: "Verlauf", icon: "mdi:chart-line", size: [6, 3], pack: "show" },
  gauge: { tag: "af-gauge", name: "Anzeige (Ring)", icon: "mdi:gauge", size: [3, 3], pack: "show" },
  image: { tag: "af-image", name: "Bild", icon: "mdi:image-outline", size: [4, 4], pack: "show" },
  weather: { tag: "af-weather", name: "Wetter", icon: "mdi:weather-partly-cloudy", size: [4, 6] },
  value: { tag: "af-value", name: "Wert", icon: "mdi:numeric", size: [3, 2] },
  rooms: { tag: "af-rooms", name: "Räume", icon: "mdi:home-thermometer-outline", size: [8, 6] },
  status: { tag: "af-status", name: "Status", icon: "mdi:list-status", size: [4, 6] },
  calendar: { tag: "af-calendar", name: "Kalender", icon: "mdi:calendar", size: [4, 6] },
  infoline: { tag: "af-infoline", name: "Infozeile", icon: "mdi:dots-horizontal", size: [8, 1] },
  camera: { tag: "af-camera", name: "Kamera", icon: "mdi:cctv", size: [6, 4] },
  price: { tag: "af-price", name: "Strompreis", icon: "mdi:currency-eur", size: [8, 6], pack: "energy" },
  power: { tag: "af-power", name: "Energie jetzt", icon: "mdi:solar-power", size: [6, 4], pack: "energy" },
  energyflow: { tag: "af-energyflow", name: "Energiefluss", icon: "mdi:transmission-tower", size: [8, 6], pack: "energy" },
  car: { tag: "af-car", name: "Auto", icon: "mdi:car-electric", size: [5, 7], pack: "house" },
  persons: { tag: "af-persons", name: "Personen", icon: "mdi:account", size: [5, 4], pack: "house" },
  vacuum: { tag: "af-vacuum", name: "Saugroboter", icon: "mdi:robot-vacuum", size: [6, 4], pack: "house" },
  waste: { tag: "af-waste", name: "Mülltonnen", icon: "mdi:trash-can", size: [5, 5], pack: "house" },
  activity: { tag: "af-activity", name: "Bewegung", icon: "mdi:motion-sensor", size: [7, 1], pack: "house" },
  list: { tag: "af-list", name: "Werte-Liste", icon: "mdi:format-list-bulleted", size: [5, 6], pack: "house" },
  warnings: { tag: "af-warnings", name: "Warnungen", icon: "mdi:alert", size: [6, 3], pack: "house" },
  agenda: { tag: "af-agenda", name: "Termine", icon: "mdi:calendar", size: [6, 6], pack: "house" },
  timetable: { tag: "af-timetable", name: "Stundenplan", icon: "mdi:school-outline", size: [6, 6], pack: "family" },
  meals: { tag: "af-meals", name: "Essensplan", icon: "mdi:silverware-fork-knife", size: [6, 6], pack: "family" },
  chores: { tag: "af-chores", name: "Aufgaben mit Sternen", icon: "mdi:star-check-outline", size: [6, 6], pack: "family" },
  media: { tag: "af-media", name: "Läuft gerade", icon: "mdi:music", size: [6, 3], pack: "media" },
  playlists: { tag: "af-playlists", name: "Playlists", icon: "mdi:playlist-music", size: [12, 4], pack: "media" },
  appliances: { tag: "af-appliances", name: "Geräte", icon: "mdi:washing-machine", size: [6, 4], pack: "house" },
  batteries: { tag: "af-batteries", name: "Akkus", icon: "mdi:battery-heart-variant", size: [6, 7], pack: "house" },
  beststart: { tag: "af-best-start", name: "Beste Startzeit", icon: "mdi:clock-start", size: [6, 4], pack: "energy" },
  unusual: { tag: "af-unusual", name: "Heute ist etwas anders", icon: "mdi:chart-bell-curve", size: [8, 5], pack: "energy" },
  consumers: { tag: "af-consumers", name: "Größte Verbraucher", icon: "mdi:podium", size: [6, 3], pack: "house" },
  covers: { tag: "af-covers", name: "Rollläden", icon: "mdi:window-shutter", size: [5, 7], pack: "house" },
  summary: { tag: "af-summary", name: "KI-Zusammenfassung", icon: "mdi:creation-outline", size: [7, 7], pack: "media" },
  pet: { tag: "af-pet", name: "Haustier", icon: "mdi:cat", size: [12, 8], pack: "energy" },
  balance: { tag: "af-balance", name: "Tagesbilanz", icon: "mdi:chart-box-outline", size: [12, 8], pack: "energy" },
  year: { tag: "af-year", name: "Unser Jahr als Bild", icon: "mdi:chart-timeline-variant-shimmer", size: [12, 8], pack: "energy" },
  qr: { tag: "af-qr", name: "WLAN-QR-Code", icon: "mdi:qrcode", size: [6, 7], pack: "energy" },
  job: { tag: "af-job", name: "Auftrag/Druck", icon: "mdi:printer-3d", size: [4, 6], pack: "energy" },
  news: { tag: "af-news", name: "Nachrichten", icon: "mdi:newspaper-variant-outline", size: [12, 7], pack: "media" },
  newsvideo: { tag: "af-newsvideo", name: "Video-Nachrichten", icon: "mdi:television-play", size: [12, 6], pack: "media" },
  daily: { tag: "af-daily", name: "Tagesinhalt (Wikipedia, Zitat)", icon: "mdi:book-open-page-variant-outline", size: [12, 8], pack: "media" },
  today: { tag: "af-today", name: "Tagesvorschau", icon: "mdi:calendar-today-outline", size: [12, 7], pack: "day" },
  holidays: { tag: "af-holidays", name: "Feiertage & besondere Tage", icon: "mdi:calendar-star", size: [12, 8], pack: "places" },
  timer: { tag: "af-timer", name: "Timer", icon: "mdi:timer-outline", size: [5, 4], pack: "places" },
  board: { tag: "af-board", name: "Pinnwand", icon: "mdi:pin-outline", size: [5, 4], pack: "places" },
  countdown: { tag: "af-countdown", name: "Countdown", icon: "mdi:calendar-clock", size: [4, 4], pack: "places" },
  departures: { tag: "af-departures", name: "Abfahrten", icon: "mdi:train", size: [6, 5], pack: "places" },
  notifications: { tag: "af-notifications", name: "Mitteilungen", icon: "mdi:bell-outline", size: [6, 8], pack: "places" },
  doorlog: { tag: "af-doorlog", name: "Wer war an der Tür?", icon: "mdi:doorbell-video", size: [5, 6], pack: "places" },
  map: { tag: "af-map", name: "Karte (Personen und Fahrzeuge)", icon: "mdi:map-marker-radius", size: [6, 6], pack: "places" },
  todo: { tag: "af-todo", name: "To-do- und Einkaufsliste", icon: "mdi:format-list-checks", size: [4, 6], pack: "places" },
  commute: { tag: "af-commute", name: "Pendelzeit", icon: "mdi:car-clock", size: [5, 3], pack: "places" },
  radar: { tag: "af-radar", name: "Regenradar", icon: "mdi:radar", size: [6, 6], pack: "places" },
  sunlight: { tag: "af-sunlight", name: "Sonne & Tageslicht", icon: "mdi:weather-sunny", size: [12, 8], pack: "places" },
  sky: { tag: "af-sky", name: "Sonne & Mond", icon: "mdi:weather-sunset", size: [8, 2], pack: "places" },
  air: { tag: "af-air", name: "Pollen & Luft", icon: "mdi:flower-pollen", size: [4, 5], pack: "places" },
  analog: { tag: "af-analog", name: "Analoge Uhr", icon: "mdi:clock-time-four-outline", size: [4, 4] },
  wordclock: { tag: "af-wordclock", name: "Wortuhr", icon: "mdi:clock-digital", size: [8, 8], pack: "show" },
  pixel: { tag: "af-pixel", name: "Pixel-Anzeige", icon: "mdi:dots-grid", size: [5, 2], pack: "show" },
  hometiles: { tag: "af-hometiles", name: "Geräte-Kacheln", icon: "mdi:lightbulb-group", size: [6, 3], pack: "places" },
  pills: { tag: "af-pills", name: "Übersicht-Pillen", icon: "mdi:pill", size: [12, 1], pack: "places" },
  card: { tag: "af-card", name: "HA-Karte", icon: "mdi:card-outline", size: [4, 4] },
};

/** Nach einem Fehlschlag frühestens so spät noch einmal versuchen – gezeichnet wird bei jeder Änderung im Haus */
const RETRY_MS = 10e3;
const loaded = new Set<Pack>();
const running = new Map<Pack, Promise<void>>();
const failed = new Map<Pack, number>();

const missing = (types: string[]): Pack[] => [...new Set(types.map((type) => WIDGETS[type]?.pack))].filter((p): p is Pack => !!p && !loaded.has(p));

/** Sind die Elemente dieser Kacheln schon da? */
export const tilesReady = (types: string[]): boolean => !missing(types).length;

/** Kachelpakete holen, ohne Angabe alle. Wirft nie: Bis ein Paket da ist, bleibt seine Kachel leer und füllt sich dann von selbst. */
export const loadTiles = async (types: string[] = Object.keys(WIDGETS)): Promise<void> => {
  const load = (p: Pack): Promise<void> =>
    PACKS[p]()
      .then(
        () => void (loaded.add(p), failed.delete(p)),
        () => void failed.set(p, Date.now()),
      )
      .finally(() => running.delete(p));
  await Promise.all(
    missing(types).map((p) => {
      if (!running.has(p) && Date.now() - (failed.get(p) ?? 0) > RETRY_MS) running.set(p, load(p));
      return running.get(p);
    }),
  );
};

/** Fehlgeschlagene Pakete noch einmal holen; true = es fehlt immer noch etwas. Manche Browser merken sich den Fehlschlag – dann hilft nur neu laden. */
export const tilesFailed = async (): Promise<boolean> => {
  for (const p of failed.keys()) failed.set(p, 0);
  if (failed.size) await loadTiles(Object.keys(WIDGETS).filter((type) => failed.has(WIDGETS[type].pack!)));
  return failed.size > 0;
};
