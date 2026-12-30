// Live-Demo: Ambiframe mit erfundenen Daten im Browser – ohne Home Assistant, ohne Anfragen an fremde Server.
import { load } from "js-yaml";
import example from "../../examples/beispiel.yaml";
import "../src/main";
import { THEMES } from "../src/styles";
import { setLang, t } from "../src/i18n";
import { TRACKS, createMock, demoConfig, demoStates, fakeCameraPlayer, withoutRadar } from "./mock.js";

const en = new URLSearchParams(location.search).get("lang") === "en";
const say = (de, english) => (en ? english : de);
const $ = (id) => document.getElementById(id);

fakeCameraPlayer();
const config = demoConfig(load(example));
config.design = { ...config.design, language: en ? "en" : "de" };
// Regenradar und Karten kämen von fremden Servern – in der Demo weglassen
withoutRadar(config);
// Kurze Runde durch das, was am meisten zeigt
const ROUND = ["foto", "wetter", "tagesvorschau", "zuhause", "daheim", "musik", "energie_bilanz", "waesche", "nachrichten", "wortuhr"];
config.displays[0].playlist = ROUND.map((page) => ({ page }));
for (const p of config.pages) p.duration = 14;
// Antippen öffnet ein kleines Beispiel-Dashboard statt einer Seite, die es hier nicht gibt
config.displays[0].control = { enabled: true, dashboard: `dist/dashboard.html?lang=${en ? "en" : "de"}`, idle: 20 };
// Klingelbild nicht minutenlang stehen lassen
Object.assign(config.events.find((e) => e.id === "klingel"), { max: 20, hold_after: 4 });

let el;
let studio;
const mock = createMock(
  (hass) => {
    if (el) el.hass = hass;
    if (studio) studio.hass = hass;
  },
  { config, states: demoStates(), photos: "dist/photos" },
);

el = document.createElement("af-display");
el.setAttribute("display-id", config.displays[0].id);
// Beim ersten Mal in fester Folge statt gemischt: das einzige farbige Bild (warmes Licht im Treppenhaus) begrüßt, der umgekippte Tisch kommt zuletzt
const WARM_FIRST = [3, 2, 5, 4, 1, 6];
const loadPhotos = el.photos.load;
el.photos.load = async function (...args) {
  const first = !this.items.length;
  await loadPhotos.apply(this, args);
  if (first) this.items.sort((a, b) => WARM_FIRST.indexOf(+a.url?.at(-5)) - WARM_FIRST.indexOf(+b.url?.at(-5)));
};
el.hass = mock.hass;
let current;
await mock.hass.connection.subscribeMessage((m) => (el.config = current = m.config), { type: "ambiframe/config/subscribe" });
$("stage").append(el);
// Im Studio als verbunden melden, damit „Jetzt auf … zeigen“ auch in der Demo geht
const me = { display_id: config.displays[0].id, client_id: "demo", name: "Demo", version: "dev" };
await mock.hass.connection.subscribeMessage((m) => (m.command === "test" ? el.testEvent(m.event) : m.command === "photo" ? el.photoHidden(m.id, m.hidden) : m.command === "show_page" && el.showPage(m.page, m.voice)), { type: "ambiframe/display/connect", ...me });
await mock.hass.callWS({ type: "ambiframe/display/report", ...me, page: config.displays[0].playlist[0].page, hidden: false });

/* ───────── Leiste ───────── */

/** Speichern wie im Studio – die Seite bleibt dabei stehen, damit man Stile auf derselben Seite vergleicht */
const save = async (change) => {
  const page = el.currentPageId;
  const next = structuredClone(current);
  change(next);
  await mock.hass.callWS({ type: "ambiframe/config/save", config: next });
  await el.updateComplete;
  if (page) el.showPage(page);
};

await setLang(config.design.language); // Stilnamen übersetzt
const themes = $("theme");
themes.setAttribute("aria-label", say("Stil", "Style"));
themes.append(...THEMES.filter((x) => x.id !== "ha_theme").map((x) => new Option(t(x.name), x.id, false, x.id === config.design.theme)));
themes.addEventListener("change", () => (stopDay(), clear(), save((c) => (c.design.theme = themes.value))));

const pulse = (id, ms) => {
  mock.set(id, "on");
  setTimeout(() => mock.set(id, "off"), ms);
};
/** Vor jeder Aktion: was über der Seite liegt, schließen – sonst sähe man die Wirkung nicht */
const clear = () => {
  el.parked = [];
  el.closeControl();
  if (el.alarm) el.closeAlarm();
  if (el.pip) el.closePip();
  if (el.notice) el.closeNotice();
  if (el.media) el.music.close();
};

/* ───────── Ein Tag in 30 Sekunden ───────── */

const caption = (text) => ($("say").textContent = text);
const HINT = say("Ein ruhiges Bild, das nur spricht, wenn etwas ist. Drück auf „Es klingelt“.", "A calm picture that only speaks up when something happens. Press “Doorbell”.");
const DAY = [
  [0, say("Morgens: was heute ansteht, in einem Satz.", "Morning: what today brings, in one sentence."), () => el.showPage("tagesvorschau")],
  [6e3, say("Es klingelt: die Kamera kommt nach vorn.", "The doorbell rings: the camera comes forward."), () => actions.bell()],
  [12.5e3, say("Mittags: die Wäsche ist fertig, ein kurzer Hinweis genügt.", "Midday: the laundry is done, a short note is enough."), () => { clear(); el.showPage("foto"); actions.laundry(); }],
  [18.5e3, say("Abends: Musik läuft, die Farben werden dunkler und wärmer.", "Evening: music plays, colours turn darker and warmer."), () => { clear(); mock.set("sun.sun", "below_horizon"); el.showPage("musik"); }],
  [24.5e3, say("Nachts: nur noch die Uhr, kaum Licht.", "Night: just the clock, hardly any light."), () => { clear(); mock.set("input_boolean.nachtruhe", "on"); }],
];
const DAY_MS = 30e3;
let day = [];
/** keep: Karte stehen lassen – wer beim Zusehen auf sie tippt, will sie bedienen */
const stopDay = (keep = false) => {
  if (!day.length) return;
  day.forEach(clearTimeout);
  day = [];
  document.body.classList.remove("day");
  $("day").setAttribute("aria-pressed", "false");
  if (!keep) {
    clear();
    mock.set("binary_sensor.haustuer_klingel", "off");
  }
  mock.set("sun.sun", "above_horizon");
  mock.set("input_boolean.nachtruhe", "off");
  caption(HINT);
};
const startDay = () => {
  if (document.body.classList.contains("studio")) return;
  stopDay();
  clear();
  // fest auf hell oder dunkel gestellt? Der Tag braucht den Wechsel mit der Sonne
  if (current.design.mode && current.design.mode !== "auto") void save((c) => (c.design.mode = "auto"));
  document.body.classList.add("day");
  $("day").setAttribute("aria-pressed", "true");
  day = DAY.map(([at, text, run]) => setTimeout(() => { caption(text); run(); }, at));
  day.push(setTimeout(() => { stopDay(); el.showPage("foto"); }, DAY_MS));
};

const STUDIO = $("studio-button").innerHTML;
let track = 1; // dieser Titel läuft schon
const actions = {
  day: startDay,
  next: () => el.next(),
  // vom Sichtbaren aus umschalten (von sich aus folgt das Display der Sonne)
  mode: () => save((c) => (c.design.mode = el.mode === "light" ? "dark" : "light")),
  bell: () => pulse("binary_sensor.haustuer_klingel", 10e3),
  motion: () => pulse("binary_sensor.haustuer_bewegung", 5e3),
  laundry: () => {
    mock.set("sensor.waschmaschine_status", "run");
    setTimeout(() => mock.set("sensor.waschmaschine_status", "finished"), 200);
  },
  // kurz Pause, damit der Moment „Musik“ mit dem nächsten Titel kommt
  music: () => {
    mock.set("media_player.wohnzimmer", "paused");
    setTimeout(() => mock.set("media_player.wohnzimmer", "playing", { ...TRACKS[++track % 3], media_position_updated_at: new Date().toISOString() }), 200);
  },
  studio: async () => {
    const open = document.body.classList.toggle("studio");
    $("studio-button").innerHTML = open ? say("Display zeigen", "Show display") : STUDIO;
    if (studio || !open) return;
    await import("../src/panel/studio");
    studio = document.createElement("ambiframe-studio");
    studio.hass = mock.hass;
    $("studio").append(studio);
  },
};
document.addEventListener("click", (e) => {
  const id = e.target.closest?.("[data-do]")?.dataset.do;
  if (!id) return;
  const running = day.length > 0;
  stopDay();
  clear();
  $("more").classList.remove("open");
  $("menu").setAttribute("aria-expanded", "false");
  if (id === "day" && running) return; // zweiter Druck hält an
  void actions[id]();
});
$("menu").addEventListener("click", () => $("menu").setAttribute("aria-expanded", String($("more").classList.toggle("open"))));
document.addEventListener("keydown", (e) => e.key === "Escape" && $("more").classList.contains("open") && $("menu").click());

const labelMode = () => ($("mode").textContent = el.mode === "light" ? say("Dunkel zeigen", "Show dark") : say("Hell zeigen", "Show light"));
new MutationObserver(labelMode).observe(el, { attributes: true, attributeFilter: ["mode"] });
labelMode();
caption(HINT);

// Der Tag beginnt von selbst, solange niemand etwas anfasst – nicht bei „weniger Bewegung“ und nicht mit ?calm
let touched = false;
const touch = (e) => {
  touched = true;
  if (!e.target.closest?.("#day")) stopDay(!!e.target.closest?.("#stage"));
};
for (const type of ["pointerdown", "keydown"]) document.addEventListener(type, touch, { capture: true });
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && !new URLSearchParams(location.search).has("calm")) setTimeout(() => !touched && startDay(), 5e3);
// Für Handtests: window.demo.mock.set("light.flur", "on")
window.demo = { mock, actions };
