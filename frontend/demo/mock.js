// Simuliertes Home Assistant mit erfundenen Daten: für die Live-Demo (demo/main.js) und als Grundlage der
// Entwicklungsseite (dev/). Diese Datei ist öffentlich: nichts Privates hinein, nichts aus dem Internet laden.

// Auf Englisch mit ?lang=en: Oberfläche, Seitennamen, Termine und Gerätenamen
const QUERY = new URLSearchParams(globalThis.location?.search);
const EN_DEMO = QUERY.get("lang") === "en";
const en = (de, english) => (EN_DEMO ? english : de);

const svg = (text) => `data:image/svg+xml,${encodeURIComponent(text)}`;
/** Gezeichnetes Cover: zwei Farben, ein Kreis */
const cover = (a, b, c) =>
  svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="600" height="600" fill="url(#g)"/><circle cx="390" cy="230" r="130" fill="${c}"/><path d="M0 430 Q150 340 300 430 T600 430 V600 H0Z" fill="${b}" fill-opacity=".75"/></svg>`);
/** Gezeichnetes Kamerabild: Weg, Hecke und jemand mit Paket vor der Tür */
const DOOR = svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9db7c9"/><stop offset="1" stop-color="#e9ddc8"/></linearGradient></defs><rect width="1600" height="900" fill="url(#s)"/><path d="M0 420 Q200 330 420 410 T860 400 T1300 390 T1600 420 V640 H0Z" fill="#5f7f5a"/><path d="M0 560h1600v340H0z" fill="#7d946b"/><path d="M640 560h320l300 340H340z" fill="#cbbfae"/><path d="M0 500h520v110H0zM1080 500h520v110h-520z" fill="#456245"/><g transform="translate(200 201) scale(.75)"><ellipse cx="800" cy="806" rx="150" ry="20" fill="#000" fill-opacity=".22"/><path d="M735 600h55v205h-60zM810 600h55l5 205h-60z" fill="#2d3646"/><path d="M700 350q100-50 200 0l20 270H680z" fill="#c8642f"/><circle cx="800" cy="265" r="62" fill="#e2b48e"/><path d="M733 258q67-105 134 0z" fill="#33404f"/><path d="M710 440h180v130H710z" fill="#b98a55"/><path d="M790 440h20v130h-20z" fill="#e4d2b0"/></g></svg>`);

/** Erfundene Mediathek von Music Assistant; Cover sind gezeichnete Farbflächen */
const LIBRARY = [["Frühstück", "Breakfast", "#f6b73c", "#e4572e"], ["Feierabend", "After work", "#355c7d", "#c06c84"], ["Tanzküche", "Kitchen disco", "#7f00ff", "#e100ff"], ["Jazz am Kamin", "Fireside jazz", "#3e2723", "#d7a86e"], ["Konzentration", "Focus", "#0f766e", "#99f6e4"], ["Sommer", "Summer", "#00b4db", "#ffe259"], ["Stadtradio", "City radio", "#1f2937", "#ef4444"], ["Regentag", "Rainy day", "#485563", "#a1c4fd"], ["Kinderlieder", "Kids’ songs", "#ff9a9e", "#fad0c4"]].map(([de, enName, a, b], i) => ({
  uri: `library://${de === "Stadtradio" ? "radio" : "playlist"}/${i + 1}`,
  media_type: de === "Stadtradio" ? "radio" : "playlist",
  name: en(de, enName),
  image: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><circle cx="${60 + i * 11}" cy="${140 - i * 9}" r="${46 + (i % 3) * 14}" fill="#fff" opacity=".18"/></svg>`)}`,
}));

export const TRACKS = [
  ["Harbour Lights", "Paper Lanterns", "Slow Tides", 303, cover("#274b6d", "#122433", "#f0b35b")],
  ["Morning Field", "Alder & Pine", "Woodland", 214, cover("#8aa15f", "#2f4a34", "#f4e3b2")],
  ["Northern Glow", "Felt Piano", "Winter Rooms", 337, cover("#6b4a8a", "#1e1a3a", "#7fd6c2")],
  ["Radio", "", "", 0, ""],
].map(([media_title, media_artist, media_album_name, media_duration, entity_picture]) => ({
  media_title,
  media_artist,
  media_album_name,
  media_duration,
  media_position: 0,
  media_position_updated_at: new Date().toISOString(),
  entity_picture,
}));

export const iso = (msAgo = 0) => new Date(Date.now() - msAgo).toISOString();

// So antwortet Gemini im Stil „knapp, nur Fakten“
// Was der Verlauf verrät – in echt rechnet das die Integration (insights.py)
const inDays = (d) => new Date(Date.now() + d * 864e5).toISOString();
const INSIGHTS = {
  batteries: () => ({
    "sensor.fernbedienung_batterie": { until: inDays(9) },
    "sensor.flurmelder_batterie": { until: inDays(24) },
    "sensor.keller_fuehler_batterie": { until: inDays(38) },
    "sensor.garten_battery": { until: inDays(160) },
  }),
  unusual: () => {
    const h = new Date().getHours();
    const day = (mid, wave, peak) => Array.from({ length: 24 }, (_, i) => mid + wave * Math.sin(((i - peak + 6) / 24) * 2 * Math.PI));
    const humid = day(61, 2, 6);
    return {
      checked: 34,
      items: [
        { id: "binary_sensor.kueche_fenster", kind: "open", area: en("Küche", "Kitchen"), name: en("Küchenfenster", "Kitchen window"), value: 190, usual: 45, score: 2.6 },
        { id: "sensor.keller_feuchte", kind: "humidity", area: en("Keller", "Basement"), value: 71, usual: 62, unit: "%", score: 1.6,
          band: humid.map((v) => [v - 3, v + 3]), today: Array.from({ length: h + 1 }, (_, i) => [i, humid[i] + (i * 10) / (h + 1)]).concat([[h + 0.5, 71]]) },
        { id: "sensor.trockner_energie", kind: "energy", area: en("Trockner", "Dryer"), value: 3.4, usual: 1.2, unit: "kWh", score: 1.4 },
      ],
    };
  },
  runs: () => ({
    "sensor.waschmaschine_leistung": { runs: 9, minutes: 95, kwh: 1.28, shape: [0.23, 0.19, 0.24, 0.1, 0.12, 0.04, 0.02, 0.02, 0.02, 0.02] },
    "sensor.trockner_leistung": { runs: 7, minutes: 130, kwh: 1.18, shape: [0.08, 0.09, 0.1, 0.11, 0.1, 0.12, 0.11, 0.12, 0.12, 0.05] },
  }),
};

const SUMMARY = () => ({
  headline: "Trocken bis zum Abend, Tonnen raus",
  points: [
    "Bis 17 Uhr sonnig, danach Regen bei 9 °C",
    "Biotonne und Restmüll morgen früh – heute Abend rausstellen",
    "Strom ab 13:00 am günstigsten (28 ct), Waschmaschine dann starten",
    "Auto 72 %, lädt bis 21:15",
    "Velux links im Schlafzimmer offen",
  ],
  period: "morning",
  generated_at: new Date(Date.now() - 42 * 60e3).toISOString(),
  model: "ai_task.google_ai_task",
});
// Verlauf für die Zeitreise: wer wann aus dem Haus ist, wann gelüftet wird, Temperatur über den Tag
const hourOf = (d) => d.getHours() + d.getMinutes() / 60;
const awayAt = (id, d) => (id === "person.anna" ? hourOf(d) >= 8.25 && hourOf(d) < 15.6 : hourOf(d) >= 12 && hourOf(d) < 18.3);
const pastState = (id, s, d) => {
  const h = hourOf(d);
  const seed = [...id].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  const wave = Math.sin(((h - 9) / 24) * 2 * Math.PI) + 0.25 * Math.sin(h * 1.3 + d.getDate());
  if (id.startsWith("person.")) return { s: awayAt(id, d) ? "not_home" : "home" };
  if (id.startsWith("weather.")) return { s: h > 6 && h < 19 ? "partlycloudy" : "clear-night", a: { ...s.attributes, temperature: Math.round((9.5 + 5.5 * wave) * 2) / 2 } };
  if (id.startsWith("climate.")) return { s: s.state, a: { ...s.attributes, current_temperature: Math.round((20.4 + 1.1 * wave) * 10) / 10 } };
  if (/^(light|switch)\./.test(id)) return { s: h >= 17.4 + (seed % 4) * 0.4 && h < 22.6 ? "on" : "off" };
  if (id.startsWith("cover.")) return { s: h >= 7.5 && h < 19 ? "open" : "closed" };
  const n = parseFloat(s?.state);
  if (Number.isFinite(n)) return { s: String(Math.round((n + wave * Math.max(0.8, Math.abs(n) * 0.09)) * 10) / 10) };
  if (Date.now() - d.getTime() < 30 * 60e3) return { s: s?.state ?? "off" };
  const from = 6.5 + (seed % 5) * 0.4 + (seed % 3) * 4.5;
  return { s: h >= from && h < from + 0.5 + (seed % 4) * 0.2 ? "on" : "off" };
};

export const st = (entity_id, state, attributes = {}, msAgo = 3600e3) => ({
  entity_id,
  state: String(state),
  attributes,
  last_changed: iso(msAgo),
  last_updated: iso(msAgo),
});

/** Standardwerte wie im Backend (validation.py) ergänzen. */
export function normalize(c) {
  c.design = { theme: "ruhig", evening: "sun", ...(c.design ?? {}) };
  c.photos = { folder: "media-source://media_source/local/ambiframe", bing: true, credit: true, ...(c.photos ?? {}) };
  for (const p of c.pages ?? []) {
    p.duration ??= 30;
    p.background ??= { type: "none" };
    p.palette ??= "normal";
    p.show_if ??= [];
    for (const w of (p.widgets ??= [])) {
      w.options ??= {};
      w.show_if ??= [];
    }
  }
  for (const e of (c.events ??= [])) {
    e.enabled ??= true;
    e.where ??= "";
    e.title ??= "";
  }
  for (const d of c.displays ?? []) {
    d.night ??= {};
    d.control = { enabled: true, dashboard: "/lovelace/0", idle: 60, ...(d.control ?? {}) };
    d.events ??= "all";
  }
  return c;
}

function forecast(type) {
  const now = new Date();
  if (type === "hourly") {
    const h0 = new Date(now);
    h0.setMinutes(0, 0, 0);
    const temps = [14, 14, 13, 13, 12, 12, 11, 10, 10, 9, 8, 7, 7, 6]; // schließt an die 14° von jetzt an
    const conds = ["sunny", "sunny", "sunny", "partlycloudy", "partlycloudy", "partlycloudy", "cloudy", "rainy", "cloudy", "partlycloudy", "clear-night", "clear-night", "clear-night", "clear-night"];
    return temps.map((t, i) => ({
      datetime: new Date(h0.getTime() + (i + 1) * 36e5).toISOString(),
      temperature: t,
      condition: conds[i],
      precipitation_probability: i >= 6 && i <= 8 ? 50 : 5,
    }));
  }
  const d0 = new Date(now);
  d0.setHours(12, 0, 0, 0);
  const days = [[14, 6, "partlycloudy", 10], [13, 6, "partlycloudy", 10], [12, 7, "rainy", 70], [11, 5, "cloudy", 30], [14, 6, "sunny", 0], [15, 8, "partlycloudy", 10]];
  return days.map(([hi, lo, condition, pp], i) => ({
    datetime: new Date(d0.getTime() + i * 864e5).toISOString(),
    temperature: hi,
    templow: lo,
    condition,
    precipitation_probability: pp,
  }));
}

/** Neutrale Demo-Daten (für Bildschirmfotos im Repository) – passend zu examples/beispiel.yaml */
export function demoStates() {
  const waste = new Date();
  waste.setDate(waste.getDate() + 1);
  waste.setHours(0, 0, 0, 0);
  const pad = (n) => String(n).padStart(2, "0");
  const wasteStr = `${waste.getFullYear()}-${pad(waste.getMonth() + 1)}-${pad(waste.getDate())} 00:00:00`;
  const list = [
    st("person.anna", awayAt("person.anna", new Date()) ? "not_home" : "home", { friendly_name: "Anna" }),
    st("person.paul", awayAt("person.paul", new Date()) ? "not_home" : "home", { friendly_name: "Paul" }),
    st("weather.home", "partlycloudy", { temperature: 14, humidity: 71, wind_speed: 12, wind_speed_unit: "km/h", wind_bearing: "SW", uv_index: 3, friendly_name: en("Zuhause", "Home") }),
    st("sun.sun", "above_horizon", { elevation: 38, azimuth: 150 }),
    st("input_boolean.nachtruhe", "off"),
    st("sensor.aussen", "13.6", { unit_of_measurement: "°C" }),
    st("sensor.wohnzimmer_temperatur", "21.4", { unit_of_measurement: "°C", device_class: "temperature" }),
    st("sensor.wohnzimmer_luftfeuchte", "48", { unit_of_measurement: "%", device_class: "humidity" }),
    st("sensor.aussentemperatur", "11.2", { unit_of_measurement: "°C", device_class: "temperature", state_class: "measurement", friendly_name: en("Außentemperatur", "Outdoor temperature") }),
    st("sensor.kueche_temperatur", "20.6", { unit_of_measurement: "°C", device_class: "temperature" }),
    st("sensor.schlafzimmer_temperatur", "18.2", { unit_of_measurement: "°C", device_class: "temperature" }),
    st("binary_sensor.kueche_fenster", "on", { device_class: "window", friendly_name: en("Küchenfenster", "Kitchen window") }, 25 * 60e3),
    st("binary_sensor.schlafzimmer_fenster", "off", { device_class: "window", friendly_name: en("Schlafzimmerfenster", "Bedroom window") }),
    st("sensor.waschmaschine_status", "run", { friendly_name: en("Waschmaschine", "Washing machine") }, 48 * 60e3),
    st("calendar.muell", "off", { friendly_name: en("Müll", "Waste"), message: en("Biotonne", "Organic waste"), all_day: true, start_time: wasteStr }),
    st("calendar.familie", "off", { friendly_name: en("Familie", "Family"), supported_features: 3 }),
    st("calendar.kinder", "off", { friendly_name: en("Kinder", "Children"), supported_features: 3 }),
    st(en("sensor.waste_collection_schedule_biotonne_tage", "sensor.waste_collection_schedule_organic_waste_days"), "1", { friendly_name: en("Biotonne", "Organic waste") }),
    st(en("sensor.waste_collection_schedule_gelbe_tonne_tage", "sensor.waste_collection_schedule_recycling_days"), "1", { friendly_name: en("Gelbe Tonne", "Recycling") }),
    st(en("sensor.waste_collection_schedule_papiertonne_tage", "sensor.waste_collection_schedule_paper_days"), "4", { friendly_name: en("Papiertonne", "Paper") }),
    st("binary_sensor.haustuer_klingel", "off", { friendly_name: en("Klingel", "Doorbell") }),
    st("select.haustuer_schnellantwort", "", { friendly_name: en("Schnellantwort", "Quick reply"), options: en(["Komme sofort", "Bitte vor die Tür legen"], ["Coming right away", "Please leave it at the door"]) }),
    st("camera.haustuer", "idle", { friendly_name: en("Haustür", "Front door"), entity_picture: DOOR }),
    st("binary_sensor.haustuer_bewegung", "off", { device_class: "motion", friendly_name: en("Haustür Bewegung", "Front door motion") }),
    st("light.wohnzimmer", "on", { friendly_name: en("Wohnzimmer", "Living room"), brightness: 150, supported_color_modes: ["brightness"] }),
    st("light.kueche", "on", { friendly_name: en("Küche", "Kitchen"), brightness: 220, supported_color_modes: ["brightness"] }),
    st("light.flur", "off", { friendly_name: en("Flur", "Hallway") }),
    st("media_player.wohnzimmer", "playing", { friendly_name: en("Wohnzimmer", "Living room"), supported_features: 16437, volume_level: 0.24, ...TRACKS[1], media_position: 81 }),
    // Neue Widgets
    st("zone.home", "1", { latitude: 52.52, longitude: 13.405, friendly_name: "Home" }),
    st("timer.kueche", "active", { friendly_name: en("Nudeln", "Pasta"), duration: "0:10:00", finishes_at: new Date(Date.now() + 7 * 60e3 + 12e3).toISOString() }),
    st("timer.tee", "idle", { friendly_name: en("Tee", "Tea"), duration: "0:04:00" }),
    st("input_text.pinnwand", en("Bin um 18 Uhr zurück – Essen steht im Ofen", "Back at 6 pm – dinner is in the oven"), { friendly_name: en("Pinnwand", "Board") }, 35 * 60e3),
    st("input_datetime.urlaub", "", { friendly_name: en("Urlaub", "Holiday"), has_date: true, has_time: false, ...(() => { const d = new Date(Date.now() + 23 * 864e5); return { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate() }; })() }),
    st("sensor.haltestelle", "3", { friendly_name: en("Haltestelle", "Stop"), departures: [
      { line: "S1", direction: en("Hauptbahnhof", "Main station"), departure: new Date(Date.now() + 4 * 60e3).toISOString(), platform: "2" },
      { line: "42", direction: en("Zentrum", "City centre"), departure: new Date(Date.now() + 9 * 60e3).toISOString(), delay: 2 },
      { line: "S1", direction: en("Flughafen", "Airport"), departure: new Date(Date.now() + 14 * 60e3).toISOString(), platform: "1" },
      { line: "RE5", direction: en("Küste", "Coast"), departure: new Date(Date.now() + 26 * 60e3).toISOString(), platform: "4" },
      { line: "42", direction: en("Zentrum", "City centre"), departure: new Date(Date.now() + 29 * 60e3).toISOString() },
    ] }),
    st("sensor.pollenflug_birke", "2.5", { friendly_name: en("Pollenflug Birke", "Pollen birch") }),
    st("sensor.pollenflug_graeser", "1", { friendly_name: en("Pollenflug Gräser", "Pollen grass") }),
    st("sensor.pollenflug_erle", "0", { friendly_name: en("Pollenflug Erle", "Pollen alder") }),
    st("sensor.luft_pm25", "8", { device_class: "pm25", unit_of_measurement: "µg/m³", friendly_name: en("Feinstaub", "Particulates") }),
    st("sensor.luft_ozon", "72", { device_class: "ozone", unit_of_measurement: "µg/m³", friendly_name: en("Ozon", "Ozone") }),
    // README: Wäsche, Energie und Smart-Home-Kacheln
    st("input_boolean.waschmaschine_running", "on", { friendly_name: en("Waschmaschine", "Washing machine") }, 102 * 60e3),
    st("sensor.waschmaschine_leistung", "1840", { unit_of_measurement: "W" }),
    st("sensor.waschmaschine_fortschritt", "62", { unit_of_measurement: "%" }),
    st("sensor.waschmaschine_ende", new Date(Date.now() + 38 * 60e3).toISOString(), { device_class: "timestamp" }),
    st("sensor.waschmaschine_kosten", "0.63", { unit_of_measurement: "€" }),
    st("sensor.waschmaschine_programm", en("Baumwolle eco", "Cotton eco")),
    st("input_boolean.trockner_running", "on", { friendly_name: en("Trockner", "Dryer") }, 25 * 60e3),
    st("sensor.trockner_leistung", "720", { unit_of_measurement: "W" }),
    st("sensor.trockner_fortschritt", "30", { unit_of_measurement: "%" }),
    st("sensor.trockner_ende", new Date(Date.now() + 70 * 60e3).toISOString(), { device_class: "timestamp" }),
    st("sensor.trockner_kosten", "0.21", { unit_of_measurement: "€" }),
    st("sensor.trockner_programm", en("Schnell / Mix", "Quick / Mix")),
    st("input_boolean.geschirrspueler_running", "on", { friendly_name: en("Waschmaschine Keller", "Basement washer") }, 14 * 60e3),
    st("sensor.geschirrspueler_leistung", "2050", { unit_of_measurement: "W" }),
    st("sensor.geschirrspueler_fortschritt", "18", { unit_of_measurement: "%" }),
    st("sensor.geschirrspueler_ende", new Date(Date.now() + 112 * 60e3).toISOString(), { device_class: "timestamp" }),
    st("sensor.tibber_verbrauch", "9.4", { unit_of_measurement: "kWh", device_class: "energy", friendly_name: en("Wohnung", "Home") }),
    st("sensor.gaszaehler", "3.1", { unit_of_measurement: "m³", device_class: "gas", friendly_name: en("Gaszähler", "Gas meter") }),
    st("sensor.wasseruhr", "0.18", { unit_of_measurement: "m³", device_class: "water", friendly_name: en("Wasseruhr", "Water meter") }),
    st("sensor.pv_switch_0_energy", "1.6", { unit_of_measurement: "kWh", friendly_name: en("Balkonkraftwerk", "Balcony solar") }),
    st("sensor.auto_geladen", "18.2", { unit_of_measurement: "kWh" }),
    st("sensor.trockner_energie", "2.1", { unit_of_measurement: "kWh" }),
    st("sensor.waschmaschine_energie", "1.12", { unit_of_measurement: "kWh" }),
    st("light.esstisch", "on", { friendly_name: en("Esstisch", "Dining table"), brightness: 180, supported_color_modes: ["brightness"] }),
    st("light.sofa", "off", { friendly_name: en("Sofa-Leuchte", "Sofa lamp"), supported_color_modes: ["brightness"] }),
    st("light.terrasse", "off", { friendly_name: en("Terrasse", "Terrace") }),
    st("switch.kaffeemaschine", "on", { friendly_name: en("Kaffeemaschine", "Coffee machine") }),
    st("switch.weihnachtsbaum", "off", { friendly_name: en("Lichterkette", "Fairy lights") }),
    // Seiten „Unterwegs und Werkstatt“ und „Alles im Blick“: gezeichnete Szenen
    st("sensor.e_auto_akku", "64", { unit_of_measurement: "%", device_class: "battery" }),
    st("sensor.e_auto_reichweite", "287", { unit_of_measurement: "km" }),
    st("binary_sensor.e_auto_laedt", "on", {}),
    st("binary_sensor.e_auto_kabel", "on", {}),
    st("sensor.e_auto_ladeleistung", "11", { unit_of_measurement: "kW" }),
    st("device_tracker.e_auto", "home", { latitude: 52.52, longitude: 13.405 }),
    st("lock.e_auto", "locked", {}),
    st("sensor.pv_dach", "4200", { unit_of_measurement: "W", device_class: "power", friendly_name: en("Dach", "Roof") }),
    st("sensor.haus_leistung", "860", { unit_of_measurement: "W", device_class: "power" }),
    st("sensor.speicher_soc", "72", { unit_of_measurement: "%", device_class: "battery" }),
    st("sensor.waermepumpe_leistung", "1450", { unit_of_measurement: "W", device_class: "power" }),
    st("switch.stehlampe", "on", { friendly_name: en("Stehlampe", "Floor lamp") }),
    st("fan.wohnzimmer", "off", { friendly_name: en("Ventilator", "Fan"), supported_features: 49, percentage: 0, percentage_step: 25 }),
    st("binary_sensor.fenster_wohnzimmer", "off", { friendly_name: en("Fenster Wohnzimmer", "Living room window"), device_class: "window" }),
    st("climate.bad", "heat", { friendly_name: en("Bad", "Bathroom"), hvac_modes: ["off", "auto", "heat"], min_temp: 5, max_temp: 28, target_temp_step: 0.5, hvac_action: "heating", current_temperature: 21.5, temperature: 23 }),
    st("fan.schlafzimmer", "on", { percentage: 60 }),
    st("switch.beregnung", "on", {}),
    st("switch.poolpumpe", "on", {}),
    st("media_player.fernseher", "on", {}),
    st("binary_sensor.klingel", "on", {}),
    st("lawn_mower.garten", "mowing", { friendly_name: en("Garten", "Garden") }),
    st("sensor.garten_battery", "58", { unit_of_measurement: "%", device_class: "battery" }),
    st("binary_sensor.spuelmaschine_laeuft", "on", {}),
    st("sensor.spuelmaschine_fortschritt", "35", { unit_of_measurement: "%" }),
    st("cover.garage", "open", { device_class: "garage", current_position: 40, supported_features: 15, friendly_name: en("Garagentor", "Garage door") }),
    st("cover.schlafzimmer", "closed", { device_class: "shutter", current_position: 0, supported_features: 15, friendly_name: en("Schlafzimmer", "Bedroom") }),
    st("cover.kueche", "open", { device_class: "shutter", current_position: 55, supported_features: 15, friendly_name: en("Küche", "Kitchen") }),
    st("sensor.drucker_fortschritt", "58", { unit_of_measurement: "%" }),
    st("sensor.drucker_restzeit", "74", { unit_of_measurement: "min" }),
    st("sensor.drucker_schicht", "139", {}),
    st("sensor.drucker_schichten", "240", {}),
    st("sensor.drucker_auftrag", en("Vase für den Flur", "Vase for the hallway")),
    st("sensor.drucker_duese", "219", { unit_of_measurement: "°C" }),
    st("vacuum.erdgeschoss", "cleaning", { supported_features: 24596, friendly_name: en("Erdgeschoss", "Ground floor") }),
    st("sensor.erdgeschoss_batterie", "71", { unit_of_measurement: "%" }),
    st("sensor.erdgeschoss_raum", en("Küche", "Kitchen")),
    st("sensor.erdgeschoss_fortschritt", "46", { unit_of_measurement: "%" }),
    st("vacuum.obergeschoss", "docked", { supported_features: 8212, friendly_name: en("Obergeschoss", "Upstairs") }),
    st("sensor.obergeschoss_batterie", "100", { unit_of_measurement: "%" }),
    st("sensor.weg_arbeit", "34", { friendly_name: en("Zur Arbeit", "To work"), distance: 21 }),
    st("sensor.weg_schule", "11", { friendly_name: en("Zur Schule", "To school"), distance: 5 }),
    st("sensor.keller_feuchte", "71", { unit_of_measurement: "%", device_class: "humidity" }),
    st("binary_sensor.terrassentuer", "off", { device_class: "door", friendly_name: en("Terrassentür", "Patio door") }),
    st("sensor.fernbedienung_batterie", "8", { unit_of_measurement: "%", device_class: "battery", friendly_name: en("Fernbedienung", "Remote control") }),
    st("sensor.flurmelder_batterie", "24", { unit_of_measurement: "%", device_class: "battery", friendly_name: en("Bewegungsmelder Flur", "Hallway motion sensor") }),
    st("sensor.keller_fuehler_batterie", "31", { unit_of_measurement: "%", device_class: "battery", friendly_name: en("Fühler Keller", "Basement sensor") }),
    st("sensor.tablet_akku", "82", { unit_of_measurement: "%", device_class: "battery", friendly_name: "Tablet" }),
    st("todo.einkauf", "3", { friendly_name: en("Einkauf", "Shopping") }),
    st("lock.haustuer", "locked", { friendly_name: en("Haustür", "Front door") }),
    st("cover.wohnzimmer", "open", { friendly_name: en("Rollladen", "Blinds"), device_class: "shutter", supported_features: 11 }),
    // Räume zum Bedienen
    st("climate.wohnzimmer", "heat", { friendly_name: en("Heizung", "Heating"), hvac_action: "idle", hvac_modes: ["off", "auto", "heat"], current_temperature: 21.2, temperature: 21, min_temp: 5, max_temp: 28, target_temp_step: 0.5 }),
    st("cover.markise", "open", { friendly_name: en("Markise", "Awning"), device_class: "awning", supported_features: 11 }),
    st("scene.gemuetlich", "unknown", { friendly_name: en("Gemütlich", "Cosy") }),
    st("scene.filmabend", "unknown", { friendly_name: en("Filmabend", "Movie night") }),
    st("scene.essen", "unknown", { friendly_name: en("Essen", "Dinner") }),
    st("binary_sensor.wind", "off", { friendly_name: en("Wind", "Wind") }),
  ];
  return Object.fromEntries(list.map((s) => [s.entity_id, s]));
}

/** Ersatz für HAs Kamera-Player: zeigt das Standbild der Kamera */
export function fakeCameraPlayer() {
  if (customElements.get("ha-camera-stream")) return;
  customElements.define("ha-camera-stream", class extends HTMLElement {
    set stateObj(s) {
      this.innerHTML = `<img src="${s?.attributes?.entity_picture ?? ""}" alt="" style="width:100%;height:100%;object-fit:cover;display:block">`;
    }
  });
}

/** Beispielkonfiguration (examples/beispiel.yaml, schon eingelesen) mit weiteren Seiten; ?theme, ?mode, ?ambient, ?cover */
export function demoConfig(raw) {
  const config = normalize(raw);
  // ?mode=dark|light für die Bildschirmfotos
  const mode = QUERY.get("mode");
  if (mode) config.design.mode = mode;
  config.holidays = { country: "DE", region: "NW" };
  config.voice_pages = true;
  // ?theme=pixel, ?ambient=snow, ?cover – für Bildschirmfotos und zum Ausprobieren
  const q = QUERY;
  if (q.get("theme")) config.design.theme = q.get("theme");
  if (q.get("ambient")) config.design.ambient = { type: q.get("ambient"), strength: Number(q.get("strength") ?? 2), color: q.get("tint") ?? undefined };
  if (q.has("cover")) config.design.cover_colors = true;
  // An der Tür antworten – fürs README-Klingelbild
  const bell = config.events.find((e) => e.id === "klingel");
  if (bell) Object.assign(bell, { reply_select: "select.haustuer_schnellantwort", answers: [{ action: "toggle", entity: "light.flur", name: en("Licht", "Light"), icon: "mdi:lightbulb-outline" }] });
  // Bedienen: Räume im Schnellmenü und ein Hinweis mit passendem Knopf
  config.rooms = [
    { id: "wohnzimmer", name: en("Wohnzimmer", "Living room"), entities: ["light.wohnzimmer", "light.esstisch", "light.sofa", "switch.stehlampe", "cover.wohnzimmer", "climate.wohnzimmer", "fan.wohnzimmer", "media_player.wohnzimmer", "scene.gemuetlich", "scene.filmabend", "scene.essen"] },
    { id: "kueche", name: en("Küche", "Kitchen"), entities: ["light.kueche", "cover.kueche"] },
    { id: "schlafzimmer", name: en("Schlafzimmer", "Bedroom"), entities: ["cover.schlafzimmer"] },
    { id: "terrasse", name: en("Terrasse", "Terrace"), entities: ["light.terrasse", "cover.markise"] },
  ];
  Object.assign(config.displays[0] ?? {}, { touch: "control", room: "wohnzimmer" });
  config.events.push({ id: "wind", name: en("Es wird windig", "Getting windy"), enabled: true, kind: "info", entity: "binary_sensor.wind", to: "on", title: en("Es wird windig", "Getting windy"), where: en("Terrasse", "Terrace"), icon: "wind", duration: 60, answers: [{ action: "perform", perform: "cover.close_cover", entity: "cover.markise", name: en("Markise einfahren", "Retract awning"), icon: "mdi:awning-outline" }] });
  // Demo und README-Bilder mit den Beispielfotos ab Werk statt Bing
  config.photos = { ...config.photos, folder: "", placeholder: "samples" };
  if (EN_DEMO) {
    const names = { Bilderrahmen: "Photo frame", Wetter: "Weather", Zuhause: "Home", "Müll": "Waste", Nacht: "Night", Wohnzimmer: "Living room", "Küche": "Kitchen", Schlafzimmer: "Bedroom" };
    config.displays.forEach((d) => (d.name = names[d.name] ?? d.name));
    const ev = { Klingel: "Doorbell", "Es klingelt": "Someone's at the door", "Haustür": "Front door", "Bewegung Haustür": "Front door motion", "Bewegung an der Haustür": "Motion at the front door", Waschmaschine: "Washing machine", "Waschmaschine fertig": "Washing machine done", "Wäsche fertig": "Laundry done", Musik: "Music" };
    config.events.forEach((e) => ["name", "title", "where", "chip"].forEach((k) => e[k] && (e[k] = ev[e[k]] ?? e[k])));
    config.pages.forEach((p) => {
      p.name = names[p.name] ?? p.name;
      p.widgets.forEach((w) => {
        if (typeof w.options.text === "string") w.options.text = names[w.options.text] ?? w.options.text;
        (w.options.rooms ?? []).forEach((r) => (r.name = names[r.name] ?? r.name));
      });
    });
  }
  config.pages.push(
    { id: "tagesvorschau", name: en("Tagesvorschau", "Day preview"), duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [
      { id: "vorschau", type: "today", x: 0, y: 0, w: 12, h: 8, options: { calendars: ["calendar.familie"], weather: "weather.home" }, show_if: [] },
    ] },
    { id: "musik", name: en("Läuft gerade", "Now playing"), duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [{ id: "musik", type: "media", x: 0, y: 0, w: 12, h: 8, options: { entities: ["media_player.wohnzimmer"], variant: "full" }, show_if: [] }] },
    { id: "playlists", name: "Playlists", duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [{ id: "playlists", type: "playlists", x: 0, y: 0, w: 12, h: 8, options: { label: en("Musik", "Music"), entity: "media_player.wohnzimmer", items: LIBRARY.slice(0, 7) }, show_if: [] }] },
    { id: "wortuhr", name: en("Wortuhr", "Word clock"), duration: 60, background: { type: "none" }, palette: "normal", show_if: [], widgets: [
      { id: "wortuhr", type: "wordclock", x: 2, y: 0, w: 8, h: 8, options: { face: QUERY.get("face") ?? "black" }, show_if: [] },
    ] },
    { id: "uhren", name: en("Uhren", "Clocks"), duration: 60, background: { type: "none" }, palette: "normal", show_if: [], widgets: [
      { id: "a1", type: "analog", x: 0, y: 0.5, w: 4, h: 4, options: { face: "bahnhof" }, show_if: [] },
      { id: "a2", type: "analog", x: 4, y: 0.5, w: 4, h: 4, options: { face: "elegant", timezone: "America/New_York" }, show_if: [] },
      { id: "a3", type: "analog", x: 8, y: 0.5, w: 4, h: 4, options: { face: "punkte", timezone: "Asia/Tokyo" }, show_if: [] },
      { id: "f1", type: "clock", x: 0, y: 5, w: 6, h: 3, options: { style: "flap" }, show_if: [] },
      { id: "f2", type: "departures", x: 6, y: 5, w: 6, h: 3, options: { flap: true, max: 3 }, show_if: [] },
    ] },
    { id: "pixel", name: "Pixel", duration: 60, background: { type: "none" }, palette: "normal", show_if: [], widgets: [
      { id: "uhr", type: "clock", x: 0, y: 0, w: 7, h: 3, options: {}, show_if: [] },
      { id: "datum", type: "date", x: 0, y: 3, w: 7, h: 1, options: {}, show_if: [] },
      { id: "p1", type: "pixel", x: 7.5, y: 0.5, w: 4.5, h: 1.5, options: {}, show_if: [] },
      { id: "p2", type: "pixel", x: 7.5, y: 2.5, w: 4.5, h: 1.5, options: { items: [{ entity: "sensor.aussen", icon: "thermo" }, { entity: "sensor.wohnzimmer_luftfeuchte", icon: "drop" }] }, show_if: [] },
      { id: "p3", type: "pixel", x: 7.5, y: 4.5, w: 4.5, h: 1.5, options: { items: [{ text: en("Bio morgen", "Bins tmrw"), icon: "bin", color: "#3ddc84" }] }, show_if: [] },
      { id: "wetter", type: "weather", x: 0, y: 4.5, w: 7, h: 3.5, options: { entity: "weather.home", variant: "card" }, show_if: [] },
      { id: "p4", type: "pixel", x: 7.5, y: 6.5, w: 4.5, h: 1.5, options: { items: [{ entity: "media_player.wohnzimmer", attribute: "media_artist", icon: "music" }] }, show_if: [] },
    ] },
    { id: "extras", name: en("Alltag", "Everyday"), duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [
      { id: "timer", type: "timer", x: 0, y: 0, w: 4, h: 3, options: { target: "timer.tee", show_idle: true }, portrait: { x: 0, y: 0, w: 8, h: 3 }, show_if: [] },
      { id: "pinnwand", type: "board", x: 4, y: 0, w: 4, h: 3, options: {}, portrait: { x: 0, y: 3, w: 4, h: 2.5 }, show_if: [] },
      { id: "countdown", type: "countdown", x: 8, y: 0, w: 4, h: 3, options: { items: [{ entity: "input_datetime.urlaub", icon: "sun" }] }, portrait: { x: 4, y: 3, w: 4, h: 2.5 }, show_if: [] },
      { id: "abfahrten", type: "departures", x: 0, y: 3, w: 5, h: 3.5, options: { show_platform: true }, portrait: { x: 0, y: 5.5, w: 8, h: 2.5 }, show_if: [] },
      { id: "luft", type: "air", x: 5, y: 3, w: 3, h: 3.5, options: {}, portrait: { x: 0, y: 8, w: 8, h: 2.5 }, show_if: [] },
      { id: "radar", type: "radar", x: 8, y: 3, w: 4, h: 5, options: {}, show_if: [] },
      { id: "himmel", type: "sky", x: 0, y: 6.5, w: 8, h: 1.5, options: {}, portrait: { x: 0, y: 10.5, w: 8, h: 1.5 }, show_if: [] },
    ] },
    { id: "feiertage", name: en("Feiertage", "Holidays"), duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [{ id: "feiertage", type: "holidays", x: 0, y: 0, w: 12, h: 8, options: {}, show_if: [] }] },
    { id: "countdown", name: "Countdown", duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [{ id: "bald", type: "countdown", x: 0, y: 0, w: 12, h: 8, options: { label: en("Bald ist es so weit", "Coming up"), items: [
      [1, en("Konzert", "Concert"), "mdi:guitar-acoustic"], [9, en("Kinoabend", "Movie night"), "mdi:ticket"], [20, en("Strandurlaub", "Beach holiday"), "mdi:beach"], [34, en("Geburtstag Mia", "Mia’s birthday"), "mdi:cake-variant"],
    ].map(([n, name, icon]) => ({ name, icon, date: new Date(Date.now() + n * 864e5).toISOString().slice(0, 10) })) }, show_if: [] }] },
    { id: "waesche", name: en("Wäsche", "Laundry"), duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [{ id: "waesche", type: "appliances", x: 0, y: 0, w: 12, h: 8, options: { label: en("Läuft gerade", "Running now"), variant: "cards", items: [
      { name: en("Waschmaschine", "Washing machine"), running: "input_boolean.waschmaschine_running", icon: "mdi:washing-machine", power: "sensor.waschmaschine_leistung", progress: "sensor.waschmaschine_fortschritt", end: "sensor.waschmaschine_ende", cost: "sensor.waschmaschine_kosten", program: "sensor.waschmaschine_programm" },
      { name: en("Trockner", "Dryer"), running: "input_boolean.trockner_running", icon: "mdi:tumble-dryer", power: "sensor.trockner_leistung", progress: "sensor.trockner_fortschritt", end: "sensor.trockner_ende", cost: "sensor.trockner_kosten", program: "sensor.trockner_programm" },
      { name: en("Waschmaschine Keller", "Basement washer"), running: "input_boolean.geschirrspueler_running", icon: "mdi:washing-machine", power: "sensor.geschirrspueler_leistung", progress: "sensor.geschirrspueler_fortschritt", end: "sensor.geschirrspueler_ende" },
    ] }, show_if: [] }] },
    { id: "energie_bilanz", name: en("Energie", "Energy"), duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [{ id: "bilanz", type: "balance", x: 0, y: 0, w: 12, h: 8, options: { switch_hour: 18, compare: true, profile: { entity: "sensor.tibber_verbrauch", solar: "sensor.pv_switch_0_energy" }, groups: [
      { label: en("Strom", "Power"), rows: [{ name: en("Wohnung", "Home"), entity: "sensor.tibber_verbrauch", icon: "home", price: 0.32 }, { name: en("Balkonkraftwerk", "Balcony solar"), entity: "sensor.pv_switch_0_energy", icon: "solar" }] },
      { label: en("Auto", "Car"), rows: [{ name: en("Geladen", "Charged"), entity: "sensor.auto_geladen", icon: "car", price: 0.3 }] },
      { label: en("Wäsche", "Laundry"), rows: [{ name: en("Waschmaschine", "Washing machine"), entity: "sensor.waschmaschine_energie", icon: "washer", price: 0.32 }, { name: en("Trockner", "Dryer"), entity: "sensor.trockner_energie", icon: "dryer", price: 0.32 }] },
    ] }, show_if: [] }] },
    { id: "verbrauch", name: en("Verbrauch", "Usage"), duration: 30, distance: "near", background: { type: "none" }, palette: "normal", show_if: [], widgets: [{ id: "bilanz", type: "balance", x: 0, y: 0, w: 12, h: 8, options: { energy: ["power", "gas", "water"] }, show_if: [] }] },
    { id: "jahr", name: en("Unser Jahr als Bild", "Our year as a picture"), duration: 30, distance: "near", background: { type: "none" }, palette: "normal", show_if: [], widgets: [{ id: "jahr", type: "year", x: 0, y: 0, w: 12, h: 8, options: { temperature: "sensor.aussentemperatur" }, show_if: [] }] },
    { id: "akkus", name: en("Akkus", "Batteries"), duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [
      { id: "geraete", type: "batteries", x: 0, y: 0, w: 12, h: 8, options: { devices: [{ entity: "sensor.tablet_akku", name: "Tablet" }] }, show_if: [] },
    ] },
    { id: "anders", name: en("Heute ist etwas anders", "Out of the ordinary"), duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [{ id: "anders", type: "unusual", x: 0, y: 0, w: 12, h: 8, options: {}, show_if: [] }] },
    { id: "sonne", name: en("Sonne & Tageslicht", "Sun & daylight"), duration: 30, background: { type: "none" }, palette: "normal", distance: "near", show_if: [], widgets: [{ id: "sonne", type: "sunlight", x: 0, y: 0, w: 12, h: 8, options: {}, show_if: [] }] },
    { id: "startzeit", name: en("Beste Startzeit", "Best time to start"), duration: 30, background: { type: "none" }, palette: "normal", distance: "near", show_if: [], widgets: [{ id: "start", type: "beststart", x: 0, y: 0, w: 12, h: 8, options: { items: [
      { name: en("Waschmaschine", "Washing machine"), icon: "mdi:washing-machine", power: "sensor.waschmaschine_leistung", price: 0.32, sun: true },
      { name: en("Trockner", "Dryer"), icon: "mdi:tumble-dryer", power: "sensor.trockner_leistung", home: "Zuhause" },
    ] }, show_if: [] }] },
    { id: "daheim", name: en("Mein Zuhause", "My home"), duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [
      { id: "pillen", type: "pills", x: 0, y: 0, w: 12, h: 1, options: {}, show_if: [] },
      { id: "geraete", type: "hometiles", x: 0, y: 1.5, w: 12, h: 4, options: { label: en("An und offen", "On and open"), only_on: true, entities: ["light.wohnzimmer", "light.kueche", "light.esstisch", "light.sofa", "light.flur", "light.terrasse", "switch.kaffeemaschine", "switch.weihnachtsbaum", "lock.haustuer", "cover.wohnzimmer"] }, show_if: [] },
      { id: "wetter", type: "weather", x: 0, y: 5.5, w: 12, h: 2.5, options: { entity: "weather.home", variant: "hourly" }, show_if: [] },
    ] },
    { id: "werkstatt", name: en("Unterwegs und Werkstatt", "On the road and workshop"), duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [
      { id: "auto", type: "car", x: 0, y: 0, w: 5, h: 5, options: { name: en("Auto", "Car"), battery: "sensor.e_auto_akku", range: "sensor.e_auto_reichweite", charging: "binary_sensor.e_auto_laedt", plugged: "binary_sensor.e_auto_kabel", charger_power: "sensor.e_auto_ladeleistung", location: "device_tracker.e_auto", lock: "lock.e_auto" }, portrait: { x: 0, y: 0, w: 8, h: 4.5 }, show_if: [] },
      { id: "druck", type: "job", x: 8.5, y: 0, w: 3.5, h: 5, options: { label: en("3D-Druck", "3D print"), title: "sensor.drucker_auftrag", progress: "sensor.drucker_fortschritt", remaining: "sensor.drucker_restzeit", layer: "sensor.drucker_schicht", layers: "sensor.drucker_schichten", temps: [{ name: en("Düse", "Nozzle"), entity: "sensor.drucker_duese" }] }, portrait: { x: 4, y: 4.5, w: 4, h: 4.5 }, show_if: [] },
      { id: "weg", type: "commute", x: 5, y: 0, w: 3.5, h: 3, options: { label: en("Fahrzeit", "Travel time"), routes: [{ entity: "sensor.weg_arbeit", usual: 24 }, { entity: "sensor.weg_schule", usual: 11 }] }, portrait: { x: 0, y: 4.5, w: 4, h: 2.5 }, show_if: [] },
      { id: "leistung", type: "value", x: 5, y: 3, w: 3.5, h: 2, options: { entity: "sensor.waermepumpe_leistung", name: en("Wärmepumpe", "Heat pump"), icon: "mdi:heat-pump", decimals: 0 }, portrait: { x: 0, y: 7, w: 4, h: 2 }, show_if: [] },
      { id: "sauger", type: "vacuum", x: 0, y: 5, w: 12, h: 3, options: { vacuums: [
        { entity: "vacuum.erdgeschoss", battery: "sensor.erdgeschoss_batterie", room: "sensor.erdgeschoss_raum", progress: "sensor.erdgeschoss_fortschritt" },
        { entity: "vacuum.obergeschoss", battery: "sensor.obergeschoss_batterie" },
      ] }, portrait: { x: 0, y: 9, w: 8, h: 3 }, show_if: [] },
    ] },
    { id: "technik", name: en("Technik im Haus", "House at work"), duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [
      { id: "pv", type: "power", x: 0, y: 0, w: 5, h: 5.5, options: { production: [{ entity: "sensor.pv_dach" }], consumption: { entity: "sensor.haus_leistung" }, battery_soc: "sensor.speicher_soc" }, portrait: { x: 0, y: 0, w: 8, h: 4.5 }, show_if: [] },
      { id: "liste", type: "list", x: 5, y: 0, w: 3.5, h: 5.5, options: { label: en("Läuft gerade", "Running now"), rows: [
        { name: en("Wärmepumpe", "Heat pump"), entity: "sensor.waermepumpe_leistung", icon: "mdi:heat-pump", decimals: 0 },
        { name: en("Ventilator", "Fan"), entity: "fan.schlafzimmer", on_text: en("an", "on"), off_text: en("aus", "off"), icon: "mdi:fan" },
        { name: en("Kaffee", "Coffee"), entity: "switch.kaffeemaschine", on_text: en("an", "on"), off_text: en("aus", "off"), icon: "mdi:coffee-maker" },
        { name: en("Beregnung", "Sprinkler"), entity: "switch.beregnung", on_text: en("an", "on"), off_text: en("aus", "off"), icon: "mdi:sprinkler-variant" },
        { name: "Pool", entity: "switch.poolpumpe", on_text: en("an", "on"), off_text: en("aus", "off"), icon: "mdi:pool" },
      ] }, portrait: { x: 0, y: 4.5, w: 4, h: 4.5 }, show_if: [] },
      { id: "rollos", type: "covers", x: 8.5, y: 0, w: 3.5, h: 5.5, options: { covers: [{ entity: "cover.kueche" }, { entity: "cover.schlafzimmer" }, { entity: "cover.garage" }] }, portrait: { x: 4, y: 4.5, w: 4, h: 4.5 }, show_if: [] },
      { id: "maeher", type: "vacuum", x: 0, y: 5.5, w: 7, h: 2.5, options: { vacuums: [{ entity: "lawn_mower.garten" }] }, portrait: { x: 0, y: 9, w: 8, h: 1.5 }, show_if: [] },
      { id: "spuelen", type: "appliances", x: 7, y: 5.5, w: 5, h: 2.5, options: { items: [{ name: en("Spülmaschine", "Dishwasher"), icon: "mdi:dishwasher", running: "binary_sensor.spuelmaschine_laeuft", progress: "sensor.spuelmaschine_fortschritt" }] }, portrait: { x: 0, y: 10.5, w: 8, h: 1.5 }, show_if: [] },
    ] },
    { id: "stundenplan", name: en("Stundenplan", "Timetable"), duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [
      { id: "plan", type: "timetable", x: 0, y: 0, w: 12, h: 8, options: {
        times: "08:00, 08:50, 09:55, 10:45, 11:40, 12:30", school_free: false,
        children: [
          { name: "Mia", ...weekdays(en("Deutsch, Mathe, Mathe, Sport, Musik", "English, Maths, Maths, PE, Music"), en("Mathe, Englisch, Deutsch, Kunst, Kunst", "Maths, French, English, Art, Art"), en("Deutsch, Sachunterricht, Mathe, Englisch", "English, Geography, Maths, French"), en("Schwimmen, Schwimmen, Deutsch, Mathe, Religion", "Swimming, Swimming, English, Maths, Religion"), en("Englisch, Deutsch, Mathe, Musik", "French, English, Maths, Music")), bring: en("Sport: Turnbeutel, Schwimmen: Badesachen, Kunst: Malkasten", "PE: Gym bag, Swimming: Swimwear, Art: Paint box") },
          { name: "Ben", ...weekdays(en("Englisch, Deutsch, Mathe, Mathe, Geschichte, Bio", "French, English, Maths, Maths, History, Biology"), en("Sport, Sport, Deutsch, Englisch, Mathe, Kunst", "PE, PE, English, French, Maths, Art"), en("Mathe, Physik, Physik, Deutsch, Englisch", "Maths, Physics, Physics, English, French"), en("Deutsch, Musik, Mathe, Erdkunde, Englisch", "English, Music, Maths, Geography, French"), en("Bio, Bio, Englisch, Mathe, Deutsch", "Biology, Biology, French, Maths, English")), bring: en("Sport: Turnbeutel, Kunst: Zeichenblock", "PE: Gym bag, Art: Sketch pad") },
        ],
      }, show_if: [] },
    ] },
    { id: "essensplan", name: en("Essensplan", "Meal plan"), duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [
      { id: "essen", type: "meals", x: 0, y: 0, w: 12, h: 8, options: {}, show_if: [] },
    ] },
    { id: "aufgaben", name: en("Aufgaben", "Chores"), duration: 30, kids: true, background: { type: "none" }, palette: "normal", show_if: [], widgets: [
      { id: "aufgaben", type: "chores", x: 0, y: 0, w: 12, h: 8, options: {
        kids: [{ name: "Mia" }, { name: "Ben" }],
        tasks: [{ name: en("Zähne putzen", "Brush teeth") }, { name: en("Bett machen", "Make the bed") }, { name: en("Katze füttern", "Feed the cat"), kids: "Mia" }, { name: en("Müll rausbringen", "Take out the rubbish"), kids: "Ben", stars: 2 }, { name: en("Tisch decken", "Set the table"), turn: true, stars: 2 }],
        rewards: [{ name: en("Eis essen gehen", "Go for ice cream"), stars: 15 }, { name: en("Kinoabend", "Film night"), stars: 40 }],
      }, show_if: [] },
    ] },
    { id: "ueberblick", name: en("Alles im Blick", "At a glance"), duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [
      { id: "termine", type: "agenda", x: 0, y: 0, w: 4.5, h: 5, options: { calendars: ["calendar.familie"] }, portrait: { x: 0, y: 0, w: 4, h: 5 }, show_if: [] },
      { id: "klima", type: "list", x: 4.5, y: 0, w: 4, h: 5, options: { label: en("Raumklima", "Indoor climate"), rows: [
        { name: en("Wohnzimmer", "Living room"), entity: "sensor.wohnzimmer_temperatur", icon: "thermo" },
        { name: en("Keller", "Basement"), entity: "sensor.keller_feuchte", icon: "drop", format: "humidity", decimals: 0 },
        { name: en("Küchenfenster", "Kitchen window"), entity: "binary_sensor.kueche_fenster", icon: "window", on_text: en("offen", "open"), off_text: en("zu", "closed") },
        { name: en("Terrassentür", "Patio door"), entity: "binary_sensor.terrassentuer", icon: "door", on_text: en("offen", "open"), off_text: en("zu", "closed") },
      ] }, portrait: { x: 4, y: 0, w: 4, h: 5 }, show_if: [] },
      { id: "aussen", type: "value", x: 8.5, y: 0, w: 3.5, h: 5, options: { entity: "sensor.wohnzimmer_temperatur", style: "card", name: en("Wohnzimmer", "Living room") }, portrait: { x: 0, y: 5, w: 4, h: 4 }, show_if: [] },
      { id: "akkus", type: "batteries", x: 0, y: 5, w: 4.5, h: 3, options: { devices: [{ entity: "sensor.tablet_akku", name: "Tablet" }] }, portrait: { x: 4, y: 5, w: 4, h: 4 }, show_if: [] },
      { id: "musik", type: "media", x: 4.5, y: 5, w: 4, h: 3, options: { entities: ["media_player.wohnzimmer"] }, portrait: { x: 0, y: 9, w: 4, h: 3 }, show_if: [] },
      { id: "einkauf", type: "todo", x: 8.5, y: 5, w: 3.5, h: 3, options: { entity: "todo.einkauf", max: 4, show_completed: true }, portrait: { x: 4, y: 9, w: 4, h: 3 }, show_if: [] },
    ] },
    { id: "nachrichten", name: en("Nachrichten", "News"), duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [{ id: "aufmacher", type: "news", x: 0, y: 0, w: 12, h: 8, options: { interval: 30 }, show_if: [] }] },
  );
  return config;
}

/**
 * Liefert ein hass-Objekt und Funktionen, um Zustände wie in HA zu ändern.
 * config, states: Startwerte · photos: Adresse des Ordners mit den Beispielfotos · answers: eigene Antworten je Befehl (callWS)
 */
/** Fächer Montag bis Freitag */
const weekdays = (...days) => Object.fromEntries(["mo", "tu", "we", "th", "fr"].map((d, i) => [d, days[i]]));

/** Essensplan und Sterne: zwei Wochen zurück für die Vorschläge, ab heute eine Woche geplant bis auf einen Tag */
const familyStart = () => {
  const day = (n) => {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  const dishes = [
    ["Spaghetti Bolognese", "Spaghetti bolognese"], ["Lachs mit Brokkoli", "Salmon with broccoli"], ["Pizza", "Pizza"], ["Kartoffelsuppe", "Potato soup"],
    ["Pfannkuchen", "Pancakes"], ["Hähnchen mit Reis", "Chicken with rice"], ["Gemüselasagne", "Vegetable lasagne"], ["Fischstäbchen mit Spinat", "Fish fingers with spinach"],
  ].map((x) => en(...x));
  const meals = Object.fromEntries(Array.from({ length: 21 }, (_, i) => [day(i - 14), dishes[(i * 3 + 2) % dishes.length]]));
  delete meals[day(5)];
  return {
    meals,
    done: { [day(0)]: { Mia: { [en("Zähne putzen", "Brush teeth")]: 1, [en("Katze füttern", "Feed the cat")]: 1 }, Ben: { [en("Bett machen", "Make the bed")]: 1 } } },
    stars: { Mia: 12, Ben: 23 },
    log: [{ at: new Date(Date.now() - 5 * 864e5).toISOString(), kid: "Ben", stars: -15, text: en("Eis essen gehen", "Go for ice cream") }],
  };
};

export function createMock(onChange, { config, states, photos, answers = {} }) {
  const family = familyStart();
  let pin = "";
  let hiddenPhotos = [];
  const familySubs = new Set();
  const tellFamily = () => {
    familySubs.forEach((cb) => cb(structuredClone(family)));
    return null;
  };
  const diary = [];
  const torn = new Set();
  // Beispielfotos ab Werk (© Chris Gunia, nur für Ambiframe) – wie „ambiframe/photos/placeholder“ mit „samples“
  const SAMPLES = [1, 2, 3, 4, 5, 6].map((n) => ({ url: `${photos}/beispiel-0${n}.jpg`, credit: "" }));
  const configSubs = new Set();
  // Angemeldete Displays (wie hub.py): Abos für Befehle und letzte Meldungen
  const displaySubs = new Map();
  const reports = new Map();
  let hass;

  const make = (states) => ({
    states,
    language: EN_DEMO ? "en" : "de",
    // wie HAs formatEntityState: übersetzte Zustände (sonst stünde „locked“ auf der Kachel)
    formatEntityState: (s) => ({ on: en("Ein", "On"), off: en("Aus", "Off"), locked: en("Verriegelt", "Locked"), unlocked: en("Offen", "Unlocked"), open: en("Offen", "Open"), closed: en("Geschlossen", "Closed"), playing: en("Spielt", "Playing"), paused: en("Pausiert", "Paused") })[s.state] ?? s.state,
    user: { is_admin: true, name: "Entwicklung" },
    entities: Object.fromEntries(
      Object.entries({
        wohnzimmer: ["binary_sensor.fenster_wohnzimmer", "light.wohnzimmer", "light.esstisch", "light.sofa", "switch.stehlampe", "cover.wohnzimmer", "climate.wohnzimmer", "fan.wohnzimmer", "media_player.wohnzimmer", "scene.gemuetlich", "scene.filmabend", "scene.essen"],
        kueche: ["light.kueche", "cover.kueche"],
        schlafzimmer: ["cover.schlafzimmer"],
        flur: ["light.flur"],
        bad: ["climate.bad"],
        terrasse: ["light.terrasse", "cover.markise"],
        garage: ["cover.garage"],
      }).flatMap(([area_id, ids]) => ids.map((entity_id) => [entity_id, { entity_id, area_id, ...(entity_id.startsWith("media_player.") ? { platform: "music_assistant" } : {}) }])),
    ),
    devices: {},
    areas: Object.fromEntries(
      [["wohnzimmer", en("Wohnzimmer", "Living room")], ["kueche", en("Küche", "Kitchen")], ["schlafzimmer", en("Schlafzimmer", "Bedroom")], ["flur", en("Flur", "Hallway")], ["bad", en("Bad", "Bathroom")], ["terrasse", en("Terrasse", "Terrace")], ["garage", "Garage"]].map(([area_id, name]) => [area_id, { area_id, name }]),
    ),
    connection: {
      async subscribeMessage(cb, msg) {
        if (msg.type === "ambiframe/config/subscribe") {
          configSubs.add(cb);
          cb({ config });
          return () => configSubs.delete(cb);
        }
        if (msg.type === "ambiframe/display/connect") {
          displaySubs.set(msg.client_id, { cb, msg });
          reports.set(msg.client_id, { display: msg.display_id, name: msg.name, version: msg.version, page: null, hidden: false, last_seen: iso() });
          setTimeout(() => cb({ command: "hello", version: msg.version, paused: false, pin: pin.length }), 20);
          return () => displaySubs.delete(msg.client_id);
        }
        if (msg.type === "ambiframe/summary/subscribe") {
          setTimeout(() => cb({ summary: SUMMARY() }), 30);
          return () => {};
        }
        if (msg.type === "ambiframe/template/subscribe") {
          // Mini-Jinja für die Entwicklung: states('…'), state_attr('…','…'), | round(n), now().hour
          const render = () =>
            msg.template.replace(/\{\{([^}]*)\}\}/g, (_, expr) => {
              let v;
              const m = expr.match(/states\('([^']+)'\)/);
              const a = expr.match(/state_attr\('([^']+)',\s*'([^']+)'\)/);
              if (a) v = hass.states[a[1]]?.attributes[a[2]];
              else if (m) v = hass.states[m[1]]?.state ?? "unknown";
              else if (/now\(\)\.hour/.test(expr)) v = new Date().getHours();
              else return "?";
              const r = expr.match(/round\((\d+)\)/);
              return r ? (Math.round(parseFloat(v) * 10 ** r[1]) / 10 ** r[1]).toString() : String(v);
            });
          setTimeout(() => cb({ result: render() }), 15);
          const t = setInterval(() => cb({ result: render() }), 3000);
          return () => clearInterval(t);
        }
        if (msg.type === "weather/subscribe_forecast") {
          setTimeout(() => cb({ type: msg.forecast_type, forecast: forecast(msg.forecast_type) }), 30);
          return () => {};
        }
        if (msg.type === "ambiframe/family/subscribe") {
          familySubs.add(cb);
          setTimeout(() => cb(structuredClone(family)), 20);
          return () => familySubs.delete(cb);
        }
        if (msg.type === "todo/item/subscribe") {
          setTimeout(() => cb({ items: [[en("Milch", "Milk"), 0], [en("Brot", "Bread"), 0], [en("Kaffee", "Coffee"), 1]].map(([summary, done], i) => ({ uid: String(i), summary, status: done ? "completed" : "needs_action" })) }), 30);
          return () => {};
        }
        // Sprachassistent: in der Demo nur getippt, mit ein paar festen Antworten
        if (msg.type === "assist_pipeline/run") {
          const q = msg.input.text ?? "";
          // „Zeig mir das Wetter“ (wie voice.py, nur vereinfacht: Der Name der Seite kommt im Satz vor)
          const page = config.voice_pages && /^(zeig|show)/i.test(q) && config.pages.find((p) => q.toLowerCase().includes(p.name.toLowerCase()));
          if (page) setTimeout(() => displaySubs.forEach(({ cb }) => cb({ command: "show_page", page: page.id, voice: true })), 500);
          const speech = page
            ? en(`${page.name} ist da.`, `Here is ${page.name}.`)
            : /licht|light/i.test(q)
              ? en("Erledigt. In der Demo schaltet das nichts.", "Done. In the demo this switches nothing.")
              : /wetter|warm|kalt|weather|cold/i.test(q)
                ? en("Draußen sind es 18 Grad, und es bleibt heute trocken.", "It is 18 degrees outside, and it stays dry today.")
                : en("In der Demo kenne ich nur Fragen zu Licht und Wetter.", "In the demo I only know questions about lights and weather.");
          const at = [[60, { type: "run-start", data: { runner_data: {} } }], [900, { type: "intent-end", data: { intent_output: { conversation_id: "demo", response: { speech: { plain: { speech } } } } } }], [920, { type: "run-end", data: null }]];
          const timers = at.map(([ms, e]) => setTimeout(() => cb(e), ms));
          return () => timers.forEach(clearTimeout);
        }
        throw { code: "unknown_command", message: msg.type };
      },
    },
    async callWS(msg) {
      if (answers[msg.type]) return answers[msg.type](msg);
      switch (msg.type) {
        case "ambiframe/display/listening":
          return null;
        // „Foto nie wieder zeigen“: gilt auf allen Displays der Demo
        case "ambiframe/photos/hidden":
          return hiddenPhotos;
        case "ambiframe/photos/hide":
          hiddenPhotos = hiddenPhotos.filter((id) => id !== msg.photo).concat(msg.on ? msg.photo : []);
          displaySubs.forEach(({ cb }) => cb({ command: "photo", id: msg.photo, hidden: msg.on }));
          return null;
        // Sauger: Zimmer seiner Karte, in Home Assistant den Bereichen zugeordnet
        case "config/entity_registry/get":
          return { options: msg.entity_id === "vacuum.erdgeschoss" ? { vacuum: { area_mapping: { wohnzimmer: ["1"], kueche: ["2"], flur: ["3"], bad: ["4"] } } } : {} };
        case "ambiframe/pin":
          return { length: pin.length };
        case "ambiframe/pin/set":
          pin = msg.pin ?? "";
          displaySubs.forEach(({ cb }) => cb({ command: "pin", length: pin.length }));
          return { length: pin.length };
        case "ambiframe/pin/check":
          return { ok: !pin || msg.pin === pin, wait: 0 };
        case "assist_pipeline/pipeline/list":
          return { pipelines: [{ id: "p1", name: "Home Assistant" }, { id: "p2", name: en("Zuhause mit KI", "Home with AI") }], preferred_pipeline: "p1" };
        case "ambiframe/photos/placeholder":
          return msg.source === "samples" ? (QUERY.get("photo") ? [SAMPLES[Number(QUERY.get("photo")) - 1]] : SAMPLES) : [];
        case "ambiframe/tibber/prices": {
          const d0 = new Date();
          d0.setHours(0, 0, 0, 0);
          const pts = Array.from({ length: 192 }, (_, i) => {
            const h = (i / 4) % 24;
            const base = 0.34 + 0.06 * Math.sin(((h - 6) / 24) * 2 * Math.PI) + (h >= 17 && h <= 20 ? 0.09 : 0) - (h >= 12 && h <= 15 ? 0.03 : 0);
            return { start: new Date(d0.getTime() + i * 15 * 60e3).toISOString(), price: Math.round((base + (i >= 96 ? 0.01 : 0)) * 10000) / 10000 };
          });
          return { homes: { Zuhause: pts } };
        }
        // Was der Verlauf verrät (in echt rechnet die Integration)
        case "ambiframe/insights":
          return INSIGHTS[msg.what]?.(msg) ?? {};
        case "ambiframe/display/report": {
          const r = reports.get(msg.client_id) ?? {};
          reports.set(msg.client_id, { ...r, display: msg.display_id, page: msg.page, hidden: msg.hidden, version: msg.version, last_seen: iso() });
          return { version: msg.version };
        }
        // Standbild der Klingel, bis das Video läuft
        case "ambiframe/still": return { image: states[msg.entity]?.attributes.entity_picture };
        case "ambiframe/display/test":
          displaySubs.forEach(({ cb }) => cb({ command: "test", event: msg.event }));
          return null;
        case "ambiframe/display/pause":
          setTimeout(() => displaySubs.forEach(({ cb }) => cb(msg.paused ? { command: "pause", until: null } : { command: "resume" })), 50);
          return null;
        case "ambiframe/displays/status": {
          const out = {};
          for (const r of reports.values()) {
            const d = (out[r.display] ??= { online: true, last_seen: r.last_seen, page: r.page, paused: false, until: null, clients: [] });
            d.clients.push({ name: r.name, page: r.page, version: r.version, hidden: r.hidden, last_seen: r.last_seen });
          }
          // die übrigen Displays des Beispielhauses hängen an der Wand und laufen
          for (const x of config.displays) {
            const page = x.playlist[0]?.page ?? null;
            out[x.id] ??= { online: true, last_seen: iso(), page, paused: false, until: null, clients: [{ name: "Tablet", page, hidden: false, last_seen: iso() }] };
          }
          return out;
        }
        case "config_entries/get":
          return msg.domain === "music_assistant" ? [{ entry_id: "demo", state: "loaded" }] : [];
        case "call_service": {
          if (msg.service === "get_library") return { response: { items: LIBRARY.filter((x) => x.media_type === msg.service_data.media_type).slice(msg.service_data.offset) } };
          // Warteschlange von Music Assistant: das laufende und das nächste Lied
          if (msg.service === "get_queue") {
            const item = (x) => ({ name: x.media_title, media_item: { name: x.media_title, image: x.entity_picture, artists: [{ name: x.media_artist }] } });
            return { response: Object.fromEntries([].concat(msg.target.entity_id).map((id) => {
              const i = TRACKS.findIndex((x) => x.media_title === hass.states[id]?.attributes.media_title);
              return [id, i < 0 || i > 2 ? {} : { current_item: item(TRACKS[i]), next_item: item(TRACKS[(i + 1) % 3]) }];
            })) };
          }
          // Termine für Agenda, Tagesvorschau und Infozeile (calendar.get_events)
          if (msg.domain !== "calendar" || msg.service !== "get_events") return {};
          const at = (h, m = 0, d = 0) => { const x = new Date(); x.setDate(x.getDate() + d); x.setHours(h, m, 0, 0); return x.toISOString(); };
          const day = (d) => { const x = new Date(); x.setDate(x.getDate() + d); return x.toISOString().slice(0, 10); };
          const ids = [].concat(msg.target?.entity_id ?? []);
          const events = [
            { start: at(9, 30), end: at(10, 15), summary: en("Zahnarzt", "Dentist") },
            { start: at(18, 30), end: at(20), summary: en("Training", "Football practice"), location: en("Sporthalle", "Sports hall") },
            { start: day(0), end: day(1), summary: en("Kita geschlossen", "Nursery closed") },
            { start: at(8, 0, 1), end: at(9, 0, 1), summary: en("Handwerker Heizung", "Heating engineer") },
          ];
          // Woche und Monat fragen nach einem Zeitraum: ein voller Familienkalender rund um heute
          if (msg.service_data?.start_date_time) {
            const [from, to] = [msg.service_data.start_date_time, msg.service_data.end_date_time].map((x) => new Date(x).getTime());
            const all = [
              [
                ...events,
                { start: day(3), end: day(6), summary: en("Oma und Opa zu Besuch", "Grandparents visiting") },
                { start: at(19, 0, 4), end: at(22, 0, 4), summary: en("Kino", "Cinema"), location: en("Lichtspielhaus", "Picture house") },
                { start: at(10, 0, -2), end: at(11, 0, -2), summary: en("Werkstatt", "Garage") },
                { start: day(9), end: day(10), summary: en("Geburtstag Mia", "Mia’s birthday") },
                { start: at(11, 0, 12), end: at(12, 30, 12), summary: en("Steuerberater", "Tax adviser") },
                { start: day(-9), end: day(-5), summary: en("Kurzurlaub", "Short break") },
              ],
              [
                ...[-14, -7, 0, 7, 14].map((d) => ({ start: at(16, 0, d + 1), end: at(17, 30, d + 1), summary: en("Schwimmen Mia", "Swimming Mia"), location: en("Hallenbad", "Indoor pool") })),
                ...[-12, -5, 2, 9].map((d) => ({ start: at(15, 0, d), end: at(16, 0, d), summary: en("Klavier Ben", "Piano Ben") })),
                { start: at(8, 0, 2), end: at(9, 0, 2), summary: en("Elterngespräch", "Parents’ evening") },
                { start: at(14, 0, 5), end: at(18, 0, 5), summary: en("Kindergeburtstag", "Children’s party") },
              ],
            ];
            const list = (id) => [...(/muell/.test(id) ? [] : all[/kinder/.test(id) ? 1 : 0]), ...diary.filter((e) => e.calendar === id)].filter((e) => !torn.has(`${id}|${e.summary}|${e.start}`));
            return { response: Object.fromEntries(ids.map((id) => [id, { events: list(id).filter((e) => new Date(e.end).getTime() > from && new Date(e.start).getTime() < to) }])) };
          }
          return { response: Object.fromEntries(ids.map((id, i) => [id, { events: /muell|abfall|waste/.test(id) ? [{ start: day(1), end: day(2), summary: en("Biotonne", "Organic waste") }] : i ? [] : events }])) };
        }
        // Am Display eingetragen und gelöscht – gilt bis zum Neuladen der Demo
        case "calendar/event/create":
          diary.push({ calendar: msg.entity_id, summary: msg.event.summary, start: msg.event.dtstart, end: msg.event.dtend });
          return null;
        case "calendar/event/delete":
          torn.add(`${msg.entity_id}|${msg.uid}`);
          return null;
        // Echte Daten des Jahreslaufs ab heute; ?aktionstag lässt nahe Feiertage weg, damit der Aktionstag groß steht
        case "ambiframe/holidays": {
          const now = new Date();
          const iso = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
          const day = (n) => iso(new Date(now.getFullYear(), now.getMonth(), now.getDate() + n));
          const from = day(new URLSearchParams(location.search).has("aktionstag") ? 4 : 0);
          const h = (m, d, icon, name, text, free = true) => {
            const date = iso(new Date(now.getFullYear(), m - 1, d));
            return { id: name, icon, name, text, date: date < from ? iso(new Date(now.getFullYear() + 1, m - 1, d)) : date, public: free };
          };
          const friday = 7 + ((5 - now.getDay() + 7) % 7);
          return {
            day: day(0), country: "DE", region: "NW",
            days: [
              h(1, 1, "fireworks", en("Neujahr", "New Year’s Day"), en("Der erste Tag des neuen Jahres.", "The first day of the new year.")),
              h(2, 14, "heart", en("Valentinstag", "Valentine’s Day"), en("Ein Tag für alle, die man gern hat.", "A day for everyone you are fond of."), false),
              h(5, 1, "maypole", en("Tag der Arbeit", "Labour Day"), en("Seit 1890 der Tag der Arbeiterbewegung.", "The day of the labour movement since 1890.")),
              h(6, 21, "music", en("Fest der Musik", "World Music Day"), en("Überall wird draußen gespielt.", "Music is played outdoors everywhere."), false),
              h(10, 3, "berlin", en("Tag der Deutschen Einheit", "German Unity Day"), en("Erinnert an die Wiedervereinigung 1990.", "Marks reunification in 1990.")),
              h(10, 31, "pumpkin", "Halloween", en("Kinder ziehen verkleidet von Haus zu Haus. Der Brauch kommt aus Irland.", "Children go from door to door in costume. The custom comes from Ireland."), false),
              h(11, 1, "candle", en("Allerheiligen", "All Saints’ Day"), en("Viele Familien schmücken die Gräber und zünden Lichter an.", "Many families decorate graves and light candles.")),
              h(11, 11, "lantern", en("Sankt Martin", "Saint Martin’s Day"), en("Kinder ziehen mit Laternen durch die Straßen.", "Children walk the streets with lanterns."), false),
              h(12, 25, "tree", en("Erster Weihnachtstag", "Christmas Day"), en("Das Fest der Geburt Jesu.", "Celebrates the birth of Jesus.")),
              h(12, 26, "gift", en("Zweiter Weihnachtstag", "Second day of Christmas"), ""),
            ].sort((a, b) => a.date.localeCompare(b.date)),
            bridges: [{ date: day(friday), start: day(friday - 1), end: day(friday + 2), days: 4 }],
            school: [{ name: en("Ferien in Nordrhein-Westfalen", "Regional school break"), start: day(-9), end: day(4) }],
            today: [{ icon: "hand", name: en("Tag der Linkshänder", "Left-Handers Day"), text: en("Etwa jeder zehnte Mensch schreibt mit links. Der Tag erinnert daran, wie viele Dinge nur für Rechtshänder gebaut sind.", "About one person in ten writes with the left hand. The day is a reminder of how many things are made for right-handers only.") }],
          };
        }
        case "ambiframe/holiday_regions":
          return msg.locate
            ? { country: "DE", region: "NW" }
            : { home: "DE", school: ["DE", "AT", "CH", "LI", "LU", "BE", "NL", "FR"], countries: { DE: [["BY", "Bayern"], ["HH", "Hamburg"], ["NW", "Nordrhein-Westfalen"]], AT: [["9", "Wien"]], CH: [["ZH", "Zürich"]], LI: [], LU: [], BE: [["NL", "Vlaanderen"]], NL: [["N", "Noord"]], FR: [["C", "Zone C"]], GB: [["ENG", "England"]], IE: [], US: [["CA", "California"]], CA: [["ON", "Ontario"]], AU: [["NSW", "New South Wales"]], NZ: [["AUK", "Auckland"]] } };
        case "ambiframe/daily":
          return msg.kind === "quote"
            ? { text: "Es ist nicht genug, zu wissen, man muss auch anwenden; es ist nicht genug, zu wollen, man muss auch tun.", author: "Johann Wolfgang von Goethe", source: "Wikiquote" }
            : { title: en("Leuchtturm", "Lighthouse"), text: en("Ein Leuchtturm ist ein Turm mit einem weithin sichtbaren Licht. Er hilft Schiffen, nachts ihre Position zu bestimmen und Untiefen zu meiden.", "A lighthouse is a tower with a light that can be seen from far away. It helps ships find their position at night and stay clear of shoals."), image: SAMPLES[1].url, url: "" };
        // Demo: Vorschaubild statt echtem Video – die Testumgebung lädt nichts von Sendern oder YouTube
        case "ambiframe/news_video":
          return { video: { title: "", name: en("Eigene Adresse", "Own address"), url: "", poster: SAMPLES[2].url, duration: 101, edition: new Date(Date.now() - 40 * 60e3).toISOString().slice(0, 16) } };
        case "ambiframe/news_check":
          return msg.video ? { ok: true, kind: "youtube", name: "example", latest: en("Neuestes Video des Kanals", "The channel’s latest video") } : { ok: true, name: msg.feed, count: 20, latest: en("Neuer Radweg am Fluss", "New riverside cycle path") };
        case "ambiframe/news": {
          const t = (min) => new Date(Date.now() - min * 60e3).toISOString();
          // Logo der Quelle: farbiges Quadrat mit Anfangsbuchstabe (statt echter Favicons)
          const ico = (c, l) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="${c}"/><text x="16" y="23" font-family="sans-serif" font-size="20" font-weight="700" fill="#fff" text-anchor="middle">${l}</text></svg>`)}`;
          return {
            // Erfundene Quellen und Meldungen – auch für die README-Bilder
            items: [
              { title: en("Neuer Radweg am Fluss: 12 Kilometer ohne Autoverkehr", "New riverside cycle path: 12 kilometres without car traffic"), summary: en("Ab dem Wochenende ist die Strecke zwischen Altstadt und Hafen durchgehend befahrbar.", "From this weekend the route between the old town and the harbour is open end to end."), link: "https://example.org/1", image: SAMPLES[0].url, source: en("Stadtanzeiger", "City Herald"), icon: ico("#0a3a72", "S"), published: t(12) },
              { title: en("Herbststurm zieht übers Land – Böen bis 90 km/h erwartet", "Autumn storm sweeps across the country – gusts up to 90 km/h expected"), summary: en("Der Wetterdienst rät, lose Gegenstände auf Balkon und Terrasse zu sichern.", "Forecasters advise securing loose items on balconies and patios."), link: "https://example.org/2", image: SAMPLES[3].url, source: en("Wetterblick", "Weather Watch"), icon: ico("#c4001a", "W"), published: t(34) },
              { title: en("Wie Balkonkraftwerke die Stromrechnung senken", "How balcony solar panels cut the power bill"), summary: en("Ein Jahr, zwei Module, ein Ergebnis: Was eine Familie tatsächlich spart.", "One year, two panels, one result: what a family actually saves."), link: "https://example.org/3", image: SAMPLES[1].url, source: en("Morgenpost", "Morning Post"), icon: ico("#e64415", "M"), published: t(58) },
              { title: en("Spitzenspiel endet ohne Sieger", "Top match ends in a draw"), summary: en("Ein intensives Spiel mit vielen Chancen, aber ohne Tore.", "An intense game with plenty of chances but no goals."), link: "https://example.org/4", image: SAMPLES[4].url, source: en("Sportecho", "Sports Echo"), icon: ico("#2b8a3e", "E"), published: t(80) },
            ],
          };
        }
        case "history/history_during_period": {
          // Wer war da, was stand offen, wie warm war es – für die Zeitreise mit Attributen
          if (!msg.no_attributes || msg.entity_ids.some((id) => id.startsWith("person."))) {
            const from = new Date(msg.start_time).getTime();
            return Object.fromEntries(
              msg.entity_ids.map((id) => {
                const s = hass.states[id];
                const rows = [];
                let last;
                for (let t = from; t < Date.now(); t += 5 * 60e3) {
                  const r = pastState(id, s, new Date(t));
                  if (r.s === last && msg.no_attributes) continue;
                  last = r.s;
                  rows.push({ ...r, lu: t / 1000 });
                }
                return [id, rows];
              }),
            );
          }
          // Gleichmäßiger Verlauf um den aktuellen Wert herum (alle 10 min)
          const t0 = new Date(msg.start_time).getTime();
          const out = {};
          for (const id of msg.entity_ids) {
            const cur = hass.states[id]?.state;
            const n = parseFloat(cur);
            const rows = [];
            for (let t = t0, i = 0; t < Date.now(); t += 10 * 60e3, i++) {
              const s = Number.isFinite(n)
                ? (n + Math.sin(i / 14) * Math.max(1, Math.abs(n) * 0.12) + Math.sin(i / 3.3) * 0.3).toFixed(2)
                : id === "input_boolean.nachtruhe"
                  ? new Date(t).getHours() >= 23 || new Date(t).getHours() < 6 ? "on" : "off"
                  : i % 30 < 8 ? "on" : "off";
              rows.push({ s, lu: t / 1000 });
            }
            out[id] = rows;
          }
          return out;
        }
        // Sonniger Tag mit Spitze um 13 Uhr
        case "energy/solar_forecast": {
          const d0 = new Date();
          d0.setHours(0, 0, 0, 0);
          return { dach: { wh_hours: Object.fromEntries(Array.from({ length: 48 }, (_, i) => [new Date(d0.getTime() + i * 3600e3).toISOString(), Math.max(0, Math.round(2600 * Math.exp(-(((i % 24) - 12.5) ** 2) / 9) - 60))])) } };
        }
        case "energy/get_prefs":
          return {
            energy_sources: [
              { type: "grid", stat_energy_from: "sensor.tibber_verbrauch" },
              { type: "solar", stat_energy_from: "sensor.pv_switch_0_energy" },
              { type: "gas", stat_energy_from: "sensor.gaszaehler" },
              { type: "water", stat_energy_from: "sensor.wasseruhr" },
            ],
            device_consumption: [
              { stat_consumption: "sensor.kuehlschrank_energie", name: "Kühlschrank" },
              { stat_consumption: "sensor.drucker_energie", name: "3D-Drucker" },
              { stat_consumption: "sensor.waschmaschine_energie", name: "Waschmaschine" },
              { stat_consumption: "sensor.kaffeemaschine_energie", name: "Kaffeemaschine" },
            ],
          };
        case "energy/info":
          return { cost_sensors: { "sensor.tibber_verbrauch": "sensor.strom_kosten", "sensor.gaszaehler": "sensor.gas_kosten", "sensor.wasseruhr": "sensor.wasser_kosten" } };
        case "recorder/statistic_during_period": {
          const demo = { tibber_verbrauch: 9.4, pv_switch_0_energy: 1.6, auto_geladen: 18.2, trockner_energie: 2.1, co2: 0, kuehlschrank_energie: 0.84, drucker_energie: 1.93, waschmaschine_energie: 1.12, kaffeemaschine_energie: 0.31, gaszaehler: 4.62, wasseruhr: 0.286, strom_kosten: 3.01, gas_kosten: 5.31, wasser_kosten: 1.29 };
          const key = String(msg.statistic_id).split(".")[1];
          const k = msg.calendar?.period === "week" ? 7 : 1;
          return { change: (demo[key] ?? 1.2) * k, mean: key === "co2" ? 312 : 1 };
        }
        case "recorder/statistics_during_period": {
          const len = msg.period === "week" ? 7 * 864e5 : msg.period === "day" ? 864e5 : 3600e3;
          const t0 = new Date(msg.start_time).getTime();
          const out = {};
          for (const id of msg.statistic_ids) {
            const n = parseFloat(hass.states[id]?.state) || 5;
            const shift = [...id].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % 7; // jede Reihe schwankt anders
            const rows = [];
            if (msg.period === "hour") {
              // realistischer Tag: Grundlast nachts, Spitzen morgens/mittags/abends; PV als Glocke um 13 Uhr
              const pv = /pv|solar/.test(id);
              const until = Math.min(Date.now(), msg.end_time ? new Date(msg.end_time).getTime() : Date.now());
              for (let t = t0; t < until; t += len) {
                const h = new Date(t).getHours();
                const change = pv
                  ? Math.max(0, 0.32 * Math.exp(-((h - 13) ** 2) / 8) - 0.01)
                  : 0.16 + (h >= 6 && h <= 8 ? 0.5 : 0) + (h >= 11 && h <= 13 ? 0.45 : 0) + (h >= 17 && h <= 21 ? 0.7 + (h === 19 ? 0.6 : 0) : 0) + 0.05 * Math.sin(h);
                rows.push({ start: t, end: t + len, change: Math.round(change * 100) / 100 });
              }
              out[id] = rows;
              continue;
            }
            // Jahresbild: ein ganzes Jahr mit Jahreszeiten, Regentagen und Heizung im Winter
            if (msg.period === "day" && Date.now() - t0 > 60 * 864e5) {
              const until = Math.min(Date.now(), msg.end_time ? new Date(msg.end_time).getTime() : Date.now());
              for (let t = t0; t < until; t += len) {
                const n = Math.floor((t + 432e5) / 864e5);
                const noise = (k) => Math.abs(Math.sin(n * k) * 43758.5453) % 1;
                const front = Math.sin(n / 3.1) * 0.6 + Math.sin(n / 7.7 + 1) * 0.4; // Wetterlagen dauern ein paar Tage
                const summer = -Math.cos(((new Date(t + 432e5) - new Date(new Date(t + 432e5).getFullYear(), 0, 20)) / 365.25 / 864e5) * 2 * Math.PI); // −1 Mitte Januar, 1 Mitte Juli
                const clear = Math.max(0.08, Math.min(1, 0.55 + front * 0.35 + (noise(12.9) - 0.5) * 0.7));
                const mean = 10.5 + summer * 10 + front * 4 * (summer > 0 ? 1 : -0.4) + (noise(78.2) - 0.5) * 4;
                const row = { start: t, end: t + len };
                out[id] = [...(out[id] ?? []), /temperatur/.test(id) ? { ...row, mean } : { ...row, change: /pv|solar/.test(id) ? (7 + summer * 5) * clear : 7.5 - summer * 2.8 + noise(3.7) * 3.4 + (new Date(t + 432e5).getDay() % 6 ? 0 : 2) }];
              }
              continue;
            }
            for (let t = t0, i = 0; t < Date.now(); t += len, i++) {
              const wave = 0.6 + 0.4 * Math.sin((i + shift) * 1.7) * Math.cos((i + shift) / 3);
              rows.push({ start: t, end: t + len, change: Math.round(Math.abs(n) * wave * (msg.period === "week" ? 21 : msg.period === "day" ? [1.45, 1.8, 1.35, 2.1, 1.6, 1.95, 1.25][shift] : 0.25) * 100) / 100, mean: n + Math.sin(i / 2) });
            }
            out[id] = rows;
          }
          return out;
        }
        case "ambiframe/summary/generate":
          return SUMMARY();
        // Album mit erfundenen Daten – nur, wenn photos.icloud gesetzt ist (Foto-Rätsel)
        case "ambiframe/photos/icloud":
          return SAMPLES.map((p, i) => ({ ...p, w: 1600, h: 1000, taken: `${2019 + (i % 6)}-0${1 + (i % 9)}-14`, place: [en("Nordsee", "North Sea"), en("Alpen", "Alps"), "Lissabon", en("Gardasee", "Lake Garda")][i % 4] }));
        case "media_source/browse_media":
          throw { code: "browse_media_failed", message: "Ordner fehlt" };
        // Seitenstatistik: gleichmäßige Runde, hinten in der Liste etwas seltener, die letzte Seite lief nie
        case "ambiframe/stats": {
          const displays = Object.fromEntries(config.displays.map((d) => [d.id, Object.fromEntries(d.playlist.slice(0, -1).map((e, i) => {
            const n = Math.round((msg.days * 180) / (1 + i * 0.35));
            return [e.page, [n, n * (e.duration ?? 20)]];
          }))]));
          return { since: iso((msg.days - 1) * 864e5).slice(0, 10), displays };
        }
        case "ambiframe/bugreport":
          return {
            version: "1.4.0",
            ha: "2026.12.3",
            text: "Ambiframe 1.4.0, display files demo\nHome Assistant 2026.12.3 (Home Assistant OS), language de\nStyle modern, auto\n12 pages, 3 displays, 9 moments\nTiles: clock 8, weather 5, agenda 4, photo 3, value 3\nEntities without a value: sensor 2\n\nDisplay 1: 5 pages, touch control, connected\n- Fully Kiosk, 1280×800@1, current version, running for 41.5 h, memory 31%\n  - 12-26 18:02 UTC started (outside)\n  - 12-27 07:44 UTC error: Cannot read properties of undefined (reading 'length')\n\nDisplay 2: 6 pages, touch details, connected\n- HA-App · iPad, 1180×820@2, current version, running for 12.0 h",
          };
        case "ambiframe/config/versions": {
          // Verlauf für Studio und README-Bild: ein paar plausible Fassungen
          const ago = (min) => new Date(Date.now() - min * 60e3).toISOString();
          const who = en("Sam", "Sam");
          return [
            { n: 6, at: ago(4), user: who, changes: [["pages", "changed", en("Wetter", "Weather")], ["design", "changed", ""]] },
            { n: 5, at: ago(95), user: who, changes: [["events", "added", en("Post ist da", "Mail has arrived")]] },
            { n: 4, at: ago(60 * 26), user: "Alex", changes: [["displays", "changed", en("Wohnzimmer", "Living room")], ["pages", "added", en("Wäsche", "Laundry")]] },
            { n: 3, at: ago(60 * 74), user: who, changes: [["design", "changed", ""]] },
          ];
        }
        // Familie: Essensplan, Häkchen und Sterne
        case "ambiframe/family/meal":
          if (msg.text) family.meals[msg.day] = msg.text;
          else delete family.meals[msg.day];
          return tellFamily();
        case "ambiframe/family/tick": {
          const mine = ((family.done[msg.day] ??= {})[msg.kid] ??= {});
          if (msg.on === msg.task in mine) return null;
          family.stars[msg.kid] = (family.stars[msg.kid] ?? 0) + (msg.on ? msg.stars : -mine[msg.task]);
          if (msg.on) mine[msg.task] = msg.stars;
          else delete mine[msg.task];
          return tellFamily();
        }
        case "ambiframe/family/stars":
          family.stars[msg.kid] = (family.stars[msg.kid] ?? 0) + msg.stars;
          family.log.unshift({ at: iso(), kid: msg.kid, stars: msg.stars, text: msg.text ?? "" });
          return tellFamily();
        case "ambiframe/config/version":
          return config;
        case "ambiframe/config/default":
          return config;
        case "ambiframe/config/save":
          config = normalize(structuredClone(msg.config));
          configSubs.forEach((cb) => cb({ config }));
          return config;
        default:
          throw { code: "unknown_command", message: msg.type };
      }
    },
    async callApi(_method, path) {
      const url = new URL(path, "http://example.org/");
      const id = url.pathname.split("/").pop();
      const res = await this.callWS({ type: "call_service", domain: "calendar", service: "get_events", target: { entity_id: id }, service_data: { start_date_time: url.searchParams.get("start"), end_date_time: url.searchParams.get("end") } });
      return res.response[id].events.map((e) => ({ uid: `${e.summary}|${e.start}`, summary: e.summary, start: e.start.includes("T") ? { dateTime: e.start } : { date: e.start } }));
    },
    async callService(domain, service, data) {
      console.info("callService", domain, service, data);
      if (domain === "homeassistant" && service === "toggle") {
        const id = data.entity_id;
        set(id, hass.states[id]?.state === "on" ? "off" : "on");
      }
      // Räume bedienen: Licht, Rollläden, Heizung, Sauger und Szenen wirken auch in der Demo
      const targets = [data?.entity_id ?? []].flat();
      const travel = { open_cover: ["opening", "open", 100], close_cover: ["closing", "closed", 0] }[service];
      for (const id of targets) {
        const now = hass.states[id];
        if (domain === "light") set(id, service === "turn_on" ? "on" : "off", data.brightness_pct ? { brightness: Math.round(data.brightness_pct * 2.55) } : data.brightness ? { brightness: data.brightness } : service === "turn_on" && !now.attributes.brightness ? { brightness: 200 } : {});
        if (domain === "switch" || domain === "fan") set(id, service === "turn_off" ? "off" : "on", domain === "fan" ? { percentage: data.percentage ?? (service === "turn_off" ? 0 : 50) } : {});
        if (domain === "climate") service === "set_temperature" ? set(id, now.state, { temperature: data.temperature }) : set(id, data.hvac_mode, { hvac_action: data.hvac_mode === "off" ? "off" : "idle" });
        if (domain === "vacuum") set(id, { start: "cleaning", clean_area: "cleaning", pause: "paused", return_to_base: "returning" }[service] ?? now.state);
        if (domain === "cover" && service === "stop_cover" && /ing$/.test(now.state)) set(id, "open", "current_position" in now.attributes ? { current_position: 50 } : {});
        if (domain === "cover" && travel) {
          set(id, travel[0]);
          setTimeout(() => hass.states[id].state === travel[0] && set(id, travel[1], "current_position" in now.attributes ? { current_position: travel[2] } : {}), 4000);
        }
      }
      if (domain === "scene") for (const [id, v] of [["light.wohnzimmer", 60], ["light.esstisch", 30], ["light.sofa", 90]]) set(id, "on", { brightness: v });
      if (domain === "music_assistant") {
        const next = TRACKS[(TRACKS.findIndex((x) => x.media_title === hass.states[data.entity_id].attributes.media_title) + 1) % 3];
        setTimeout(() => set(data.entity_id, "playing", { ...next, media_content_id: `${data.media_id}#${Date.now()}`, media_position: 0, media_position_updated_at: iso() }), 1500);
      }
      // Musik in der Großansicht: Pause, Lied, Lautstärke und Räume wirken auch in der Demo
      if (domain === "media_player") {
        const id = data.entity_id;
        const { media_title, group_members = [id] } = hass.states[id].attributes;
        const all = (ids, state, attrs) => ids.forEach((p) => set(p, state ?? hass.states[p].state, attrs));
        const track = { media_title, ...TRACKS[(TRACKS.findIndex((x) => x.media_title === media_title) + 1) % 3], media_position_updated_at: iso() };
        if (service === "media_pause") all(group_members, "paused");
        if (service === "media_play") all(group_members, "playing");
        if (/_track$/.test(service)) all(group_members, "playing", track);
        if (service === "volume_set") all([id], undefined, { volume_level: data.volume_level });
        if (service === "join") {
          const { friendly_name: _n, volume_level: _v, ...song } = hass.states[id].attributes;
          all([...group_members, ...data.group_members], hass.states[id].state, { ...song, group_members: [...group_members, ...data.group_members] });
        }
        if (service === "unjoin") {
          all(group_members, undefined, { group_members: group_members.filter((p) => p !== id) });
          all([id], "idle", { group_members: [id] });
        }
      }
    },
  });

  hass = make(states);

  const set = (id, state, attributes) => {
    const old = hass.states[id];
    const changed = !old || old.state !== String(state);
    const next = {
      ...(old ?? { entity_id: id, attributes: {} }),
      state: String(state),
      attributes: { ...(old?.attributes ?? {}), ...(attributes ?? {}) },
      last_changed: changed ? iso() : old.last_changed,
      last_updated: iso(),
    };
    hass = make({ ...hass.states, [id]: next });
    onChange(hass);
  };

  /** Befehl an alle angemeldeten Displays schicken – wie die Entitäten in HA */
  const command = (data) => displaySubs.forEach(({ cb }) => cb(data));
  const lastReport = () => [...reports.values()].at(-1);

  return { get hass() { return hass; }, set, command, lastReport };
}

/** Ohne Regenradar (Karten von fremden Servern): seinen Platz auf der Alltagsseite nutzen die anderen Kacheln */
export const withoutRadar = (config) => {
  for (const p of config.pages) p.widgets = p.widgets.filter((w) => w.type !== "radar");
  const on = (id) => config.pages.find((p) => p.id === "extras")?.widgets.find((w) => w.id === id) ?? {};
  Object.assign(on("abfahrten"), { w: 7, h: 3.25 });
  Object.assign(on("luft"), { x: 7, w: 5, h: 3.25 });
  Object.assign(on("himmel"), { y: 6.25, w: 12, h: 1.75 });
  return config;
};
