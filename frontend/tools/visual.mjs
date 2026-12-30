// Bildvergleiche aller Stile: rendert die Demo (demo/shots.html) in Chrome und vergleicht mit Referenzbildern.
//   npm run visual          → vergleichen (Fehler, wenn ein Bild abweicht; Abweichungen daneben in _diff/)
//   npm run visual:update   → Referenzbilder neu schreiben (nur nach bewusster Änderung am Aussehen!)
//   … --part=1/4            → nur jedes vierte Bild; vier Teile gleichzeitig sind viermal so schnell fertig
//   … --out=ORDNER          → Referenzbilder anderswo (GitHub vergleicht so die vorige mit der neuen Fassung)
// Ohne neue Abhängigkeiten: Chrome rechnet den Pixelvergleich selbst (Canvas). Uhrzeit und Zufall sind eingefroren.
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import { tmpdir } from "node:os";

const ROOT = resolve(import.meta.dirname, "../..");
const OUT = resolve(process.argv.find((a) => a.startsWith("--out="))?.slice(6) ?? resolve(import.meta.dirname, "../test/visual"));
const DIFF = join(OUT, "_diff");
const UPDATE = process.argv.includes("--update");
const ONLY = process.argv.find((a) => a.startsWith("--only="))?.slice(7);
const [PART, PARTS] = (process.argv.find((a) => a.startsWith("--part="))?.slice(7) ?? "1/1").split("/").map(Number);
// Anteil abweichender Pixel, ab dem ein Bild als verändert gilt (Kantenglättung schwankt minimal)
const TOLERANCE = 0.002;
const PAGES = ["zuhause", "wetter", "tagesvorschau"];
const CHROME =
  process.env.CHROME ??
  ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"].find((p) => existsSync(p));
if (!CHROME) throw new Error("Chrome nicht gefunden – Pfad per CHROME=… angeben");

// Wählbare Stile aus dem Quelltext (die „saison-…“-Fassungen entstehen anders)
const themes = [...readFileSync(join(ROOT, "frontend/src/styles.ts"), "utf8").matchAll(/^    id: "([a-z_]+)",$/gm)].map((m) => m[1]);
const calendar = (view) => `p.widgets = [{ id: "t", type: "agenda", x: 0, y: 0, w: 12, h: 8, show_if: [], options: { calendars: ["calendar.familie"], view: "${view}" } }];`;
const VOICE = "c.displays = c.displays.map((d) => ({ ...d, voice: { enabled: true } }));";
/** Kachel antippen und die Großansicht abwarten – die Uhr steht, der Schutz direkt nach dem Seitenwechsel liefe sonst nie ab */
const TAP = `el.changedAt = 0; [...el.renderRoot.querySelectorAll("af-page")].pop().shadowRoot.querySelector(".cell[data-widget]").click(); await new Promise((r) => setTimeout(r, 800));`;
const LEAK = `{ id: "leck", kind: "info", title: "Wasser im Keller", where: "Hauswirtschaftsraum", icon: "drop", info_layout: "urgent", duration: 60, answers: [{ action: "perform", perform: "valve.close_valve", entity: "valve.haupthahn", name: "Haupthahn zudrehen" }] }`;
/** Eigene Momente: Das Bild kommt aus der Worterkennung am Titel */
const titled = (id, title) => `{ id: "${id}", kind: "info", title: "${title}", where: "", duration: 60 }`;
const OWN_MOMENTS = { wasser: LEAK, biotonne: titled("bio", "Biotonne rausstellen"), saecke: titled("saecke", "Gelber Sack und Papier"), advent: titled("advent", "2. Advent"), zahnarzt: titled("zahnarzt", "Zahnarzt um 15 Uhr") };
// Dunkel unter dem alten Namen, hell mit „-hell“ – die hellen Fassungen hatten früher keinen Vergleich
// Bewegte Bilder: Die Aufnahmen laufen mit „weniger Bewegung“, dort sind sie ausgeblendet – einblenden und zum festen Zeitpunkt anhalten
const STILL = `await customElements.whenDefined("af-scene"); await new Promise((r) => setTimeout(r, 200));
  const root = el.renderRoot.querySelector("af-ground").renderRoot, scene = root.querySelector("af-scene");
  const show = (to, css) => to.append(Object.assign(document.createElement("style"), { textContent: css }));
  show(root, ".moving { --ground-art: none; }");
  show(scene.renderRoot, ":host { display: block !important; } * { transition: none !important; }");
  for (const a of scene.renderRoot.querySelectorAll("i")) for (const x of a.getAnimations()) x.pause(), (x.currentTime = 0);`;
// Kennung → Stil, dem das Bild gehört
const OWN = [...readFileSync(join(ROOT, "frontend/src/scenes.ts"), "utf8").split("SCENE_OF")[1].split("\n};")[0].matchAll(/"?([\w-]+)"?: "(\w+)"/g)].map((m) => [m[2], m[1]]);
const shots = PAGES.flatMap((page) =>
  themes.flatMap((theme) => [
    { name: `${page}-${theme}`, page, theme, mode: "dark" },
    { name: `${page}-${theme}-hell`, page, theme, mode: "light" },
    // Hochformat (Tablet hochkant, Handy-Breite): einmal je Stil und Seite reicht, dunkel
    { name: `${page}-${theme}-hoch`, page, theme, mode: "dark", tall: true },
  ]),
).concat(
  // Fernansicht je Stil, dazu die Textgröße „aus der Ferne“ und die volle Alltagsseite in beiden Formaten
  themes.map((theme) => ({ name: `fern-${theme}`, page: "wetter", theme, mode: "dark", distance: "" })),
  [...PAGES, "extras"].flatMap((page) => [false, true].map((tall) => ({ name: `gross-${page}${tall ? "-hoch" : ""}`, page, theme: "signature", mode: "light", tall, distance: "&near&far" }))),
  // ohne Zusatzzeile (10:10, kein Termin steht an): hier schrumpften Swiss Grid und Axel unbemerkt
  themes.map((theme) => ({ name: `ruhig-${theme}`, page: "wetter", theme, mode: "dark", distance: "", at: "10:10" })),
  ["muell", "countdown", "feiertage", "pixel", "daheim", "energie_bilanz", "verbrauch", "jahr", "waesche", "uhren", "foto", "werkstatt", "technik", "ueberblick", "akkus", "anders", "startzeit", "sonne", "stundenplan", "essensplan", "aufgaben"].flatMap((page) => [false, true].map((tall) => ({ name: `seite-${page}${tall ? "-hoch" : ""}`, page, theme: "signature", mode: "light", tall }))),
  [false, true].map((tall) => ({ name: `extras-signature${tall ? "-hoch" : ""}`, page: "extras", theme: "signature", mode: "light", tall })),
  // Jahresbild als Ring, dazu einfarbig (E-Ink) und nur mit Wärme und Strom
  [["japandi", "light", { shape: "ring" }], ["eink", "light", {}], ["klartext", "dark", { parts: ["warmth", "power"], facts: "records" }]].flatMap(([theme, mode, options]) => [false, true].map((tall) => ({ name: `jahr-${theme}${tall ? "-hoch" : ""}`, page: "jahr", theme, mode, tall, set: `Object.assign(c.pages.find((p) => p.id === "jahr").widgets[0].options, ${JSON.stringify(options)});` }))),
  // Fotos in Szene: das Standbild jeder Inszenierung (so sehen sie nachts, auf E-Ink und bei „weniger Bewegung“ aus)
  ["live", "gallery", "prints", "float", "journey", "story"].flatMap((layout) => [false, true].map((tall) => ({ name: `szene-${layout}${tall ? "-hoch" : ""}`, page: "foto", theme: "japandi", mode: "light", tall, layout }))),
  // Foto-Rätsel über einem eigenen Foto
  [false, true].flatMap((tall) => ["year", "place"].map((quiz) => ({ name: `raetsel-${quiz}${tall ? "-hoch" : ""}`, page: "foto", theme: "papierschnitt", mode: "light", tall, quiz }))),
  // Zeitreise: gestern Abend auf dem Zeitstrahl
  [["papierschnitt", "light", "daheim"], ["signature", "dark", "ueberblick"], ["artdeco", "dark", "foto"]].flatMap(([theme, mode, page]) => [false, true].map((tall) => ({ name: `zeitreise-${theme}${tall ? "-hoch" : ""}`, page, theme, mode, tall, travel: 0.42 }))),
  // Wäsche von weitem: ein Bullauge je Gerät, der Name in einer Zeile; dieselben Geräte auch als Karten (seite-waesche)
  [["papierschnitt", "light", 1], ["papierschnitt", "dark", 3], ["hemma", "dark", 2], ["farbfeld", "light", 1], ["eink", "light", 2]].flatMap(([theme, mode, wash]) => [false, true].map((tall) => ({ name: `bullauge-${wash}-${theme}${tall ? "-hoch" : ""}`, page: "waesche", theme, mode, tall, distance: "", wash }))),
  // Räume bedienen: auf dem Grund der Seite in gegensätzlichen Stilen, dazu die Übersicht aller Räume
  ["japandi", "liquid", "terminal", "papierschnitt", "nachtwache", "eink"].map((theme) => ({ name: `raum-${theme}`, page: "start", theme, mode: "dark", room: "wohnzimmer" })),
  [false, true].flatMap((tall) => ["wohnzimmer", "kueche", "alle"].map((room) => ({ name: `raum-hell-${room}${tall ? "-hoch" : ""}`, page: "start", theme: "japandi", mode: "light", tall, room }))),
  { name: "raum-offen", page: "start", theme: "papierschnitt", mode: "light", room: "wohnzimmer", unfold: true },
  // Dunstabzug mit eigenen Tasten und Szenen mit langen Namen: Die Tasten lagen hier einmal übereinander und über dem Laufband
  ["papierschnitt", "terminal"].flatMap((theme) => [false, true].map((tall) => ({ name: `haube-${theme}${tall ? "-hoch" : ""}`, page: "start", theme, mode: "light", tall, room: "abzug" }))),
  // Farben: Palette und Cover färben den ganzen Stil samt Hintergrundbild
  ["papierschnitt", "bauhaus", "liquid"].flatMap((theme) => ["ozean", "cover"].map((dye) => ({ name: `farbe-${theme}-${dye}`, page: "wetter", theme, mode: "light", dye }))),
  // „Das Wichtigste“ mit mehreren Zeilen: die farbige Tonne wurde hier einmal so groß wie die Kachel
  ["papierschnitt", "eink"].map((theme) => ({ name: `wichtig-${theme}`, page: "wetter", theme, mode: "light", important: true })),
  // Laufband für Zuhause: Regeln aus der Zeitreise legten hier einmal alle Symbole übereinander mitten in den Text
  ["papierschnitt", "nachtwache"].map((theme) => ({ name: `laufband-${theme}`, page: "start", theme, mode: "light", home: true })),
  // Kalender, große Blätter, feste Kachel, PIN und Sprechen: „set“ ändert die Konfiguration, „then“ öffnet etwas
  [
    { name: "kalender-woche", page: "ueberblick", theme: "papier", mode: "light", set: calendar("week") },
    { name: "kalender-monat", page: "ueberblick", theme: "signature", mode: "light", set: calendar("month") },
    { name: "kalender-gross", page: "ueberblick", theme: "signature", mode: "dark", set: calendar("month"), then: TAP },
    { name: "essensplan-gross", page: "essensplan", theme: "papier", mode: "light", set: "", then: TAP },
    { name: "aufgaben-gross", page: "aufgaben", theme: "signature", mode: "dark", set: "", then: TAP },
    { name: "feste-kachel", page: "ueberblick", theme: "signature", mode: "light", set: `c.fixed = [{ id: "f", type: "clock", x: 9, y: 0, w: 3, h: 1, options: { align: "end" } }];` },
    { name: "pin", page: "wetter", theme: "bauhaus", mode: "light", set: "", then: `el.pin.length = 4; void el.pin.request("Haustür aufschließen");` },
    { name: "sprechen-tippen", page: "wetter", theme: "signature", mode: "dark", set: VOICE, then: "el.openVoice();" },
    { name: "sprechen-antwort", page: "wetter", theme: "papier", mode: "light", set: VOICE, then: `el.openVoice(); await el.updateComplete; el.renderRoot.querySelector("af-voice").ask("Wie wird das Wetter?"); await new Promise((r) => setTimeout(r, 1200));` },
    // Momente: Kamera mit Knöpfen, ruhige Bühne, dringend – je in Stilen, die sich bei Schrift und Aufbau stark unterscheiden
    ...[["klingel", "signature", "dark"], ["klingel", "papier", "light"], ["waesche", "papier", "light"], ["waesche", "artdeco", "dark"], ["waesche", "papierschnitt", "light"], ["wasser", "signature", "light"], ["wasser", "arcade", "dark"], ["wasser", "eink", "light"],
      ["biotonne", "signature", "dark"], ["saecke", "bauhaus", "light"], ["advent", "papierschnitt", "light"], ["zahnarzt", "japandi", "light"]].map(
      ([moment, theme, mode]) => ({ name: `moment-${moment}-${theme}`, page: "wetter", theme, mode, set: "", then: `el.testEvent(${OWN_MOMENTS[moment] ?? `"${moment}"`}); await new Promise((r) => setTimeout(r, 700));` }),
    ),
  ].flatMap((x) => [false, true].map((tall) => ({ ...x, name: `${x.name}${tall ? "-hoch" : ""}`, tall }))),
  // Bewegte Bilder: jedes im eigenen Stil, dazu einige in fremden Stilen und hochkant
  [
    ...OWN.map(([kind, theme], i) => ({ kind, theme, mode: i % 2 ? "light" : "dark", name: `bewegt-${kind}` })),
    ...[["cutout", "swiss"], ["gauge", "boho"], ["enso", "arcade"], ["storybook", "terminal"], ["discs", "japandi"], ["chart", "daheim"]].map(([kind, theme], i) => ({ kind, theme, mode: i % 2 ? "dark" : "light", name: `bewegt-${kind}-in-${theme}` })),
    ...["cutout", "storybook", "chart", "gauge", "fan", "discs"].map((kind) => ({ kind, theme: OWN.find(([k]) => k === kind)[1], mode: "light", tall: true, name: `bewegt-${kind}-hoch` })),
  ].map((x) => ({ page: "wetter", ...x, set: `c.design.ambient = { type: "${x.kind}", strength: 2 };`, then: STILL })),
).filter((s) => !ONLY || s.name.includes(ONLY)).filter((_, i) => i % PARTS === PART - 1);

// Eingefrorene Zeit und Zufall – vor jedem Skript der Seite
const FREEZE = `(() => {
  const T = new Date("2026-10-30T" + (new URLSearchParams(location.search).get("at") ?? "09:30") + ":00").getTime();
  const D = Date;
  class F extends D { constructor(...a) { super(...(a.length ? a : [T])); } static now() { return T; } }
  globalThis.Date = F;
  let s = 42; Math.random = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  try { localStorage.setItem("ambiframe-room-hint", "1"); } catch {}
})();`;

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".yaml": "text/yaml", ".woff2": "font/woff2", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml" };
const server = createServer((req, res) => {
  const path = join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!path.startsWith(ROOT) || !existsSync(path)) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": TYPES[extname(path)] ?? "application/octet-stream" }).end(readFileSync(path));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;

const profile = join(tmpdir(), `ambiframe-visual-${process.pid}`);
const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--hide-scrollbars", "--force-color-profile=srgb", "--font-render-hinting=none", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const wsUrl = await new Promise((resolveUrl, reject) => {
  chrome.stderr.on("data", (d) => {
    const m = /ws:\/\/[^\s]+/.exec(String(d));
    if (m) resolveUrl(m[0]);
  });
  setTimeout(() => reject(new Error("Chrome startet nicht")), 15000);
});
const port = new URL(wsUrl).port;
const target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page");
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let n = 0;
const pending = new Map();
ws.onmessage = (m) => {
  const d = JSON.parse(m.data);
  if (d.id && pending.has(d.id)) (pending.get(d.id)(d), pending.delete(d.id));
};
const send = (method, params = {}) =>
  new Promise((r) => {
    const id = ++n;
    pending.set(id, r);
    ws.send(JSON.stringify({ id, method, params }));
  });
const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result?.result?.value;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

await send("Page.enable");
await send("Page.addScriptToEvaluateOnNewDocument", { source: FREEZE });
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
await send("Emulation.setTimezoneOverride", { timezoneId: "Europe/Berlin" });
await send("Emulation.setLocaleOverride", { locale: "de-DE" });

mkdirSync(OUT, { recursive: true });
if (PARTS === 1) rmSync(DIFF, { recursive: true, force: true }); // Teile laufen gleichzeitig und teilen sich den Ordner
const failed = [];
const total = shots.length; // ohne die zweiten Aufnahmen, die unten dazukommen
for (const s of shots) {
  await send("Emulation.setDeviceMetricsOverride", { width: s.tall ? 480 : 960, height: s.tall ? 800 : 540, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: `${base}/frontend/demo/shots.html?page=${s.page}&theme=${s.theme}&mode=${s.mode}${s.distance ?? "&near"}${s.at ? `&at=${s.at}` : ""}` });
  // Seite da? Dann noch kurz, bis Wetter, Termine und Fotos geladen sind
  for (let i = 0; i < 100 && !(await evaluate(`!!window.ambiframeDev?.el?.renderRoot?.querySelector("af-page, af-far")`)); i++) await sleep(50);
  await sleep(500);
  if (s.quiz)
    await evaluate(`(() => {
      const el = window.ambiframeDev.el, c = structuredClone(el.config), p = c.pages.find((x) => x.id === "foto");
      c.photos = { ...c.photos, icloud: "demo", placeholder: "none" };
      p.background = { type: "photo", quiz: "${s.quiz}", quiz_every: 1 };
      el.config = c;
      el.showPage("wetter");
      setTimeout(() => el.showPage("foto"), 300);
    })()`);
  if (s.travel)
    await evaluate(`(async () => {
      const { time } = window.ambiframeDev.el;
      time.open();
      await new Promise((r) => setTimeout(r, 300));
      time.go(time.from + (time.to - time.from) * ${s.travel});
    })()`);
  if (s.layout)
    await evaluate(`(async () => {
      const el = window.ambiframeDev.el, c = structuredClone(el.config), p = c.pages.find((x) => x.id === "foto");
      p.background = { type: "photo", layout: "${s.layout}", place_date: true };
      el.config = c;
      await el.updateComplete;
      await el.show(p, {});
    })()`);
  if (s.room)
    await evaluate(`(async () => {
      const el = window.ambiframeDev.el, c = structuredClone(el.config);
      c.displays = c.displays.map((d) => ({ ...d, touch: "control", room: "${s.room}" }));
      if ("${s.room}" === "abzug") {
        const E = (id, state, friendly_name, more) => ({ entity_id: id, state, attributes: { friendly_name, ...more }, last_changed: "", last_updated: "" });
        const all = [
          E("light.v_decke", "on", "Deckenleuchte", { brightness: 200, supported_color_modes: ["brightness"], color_mode: "brightness" }),
          E("cover.v_fenster", "open", "Fenster", { device_class: "shutter", supported_features: 11 }),
          E("fan.v_abzug", "on", "Abzug", { supported_features: 49, percentage: 50, percentage_step: 25 }),
          ...["Licht", "Nachlauf", "Abgleichen"].map((x) => E("script.v_" + x.toLowerCase(), "off", "Abzug " + x)),
          ...["Morgens", "Tageslicht", "Abends", "Abends automatisch (gedimmt)", "Alles aus"].map((x, i) => E("scene.v_" + i, "unknown", i < 4 ? "Kochlicht " + x : x)),
        ];
        c.rooms = [{ id: "abzug", name: "Küche", entities: all.map((x) => x.entity_id) }];
        el.hass = { ...el.hass, states: { ...el.hass.states, ...Object.fromEntries(all.map((x) => [x.entity_id, x])) } };
      }
      el.config = c;
      await el.updateComplete;
      el.openRoom("${s.room}");
      if (${!!s.unfold}) {
        // die Lampen einzeln
        await el.updateComplete;
        const sheet = el.renderRoot.querySelector("af-detail");
        await sheet.updateComplete;
        const c = sheet.shadowRoot.querySelector("af-controls");
        await c.updateComplete;
        c.shadowRoot.querySelector("button.head").click();
      }
    })()`);
  if (s.dye)
    await evaluate(`(async () => {
      const el = window.ambiframeDev.el;
      if ("${s.dye}" === "cover") {
        el.hostLook.watchCover = () => {};
        el.hostLook.coverPal = [{ h: 350, s: 0.7, l: 0.5 }, { h: 20, s: 0.6, l: 0.5 }, { h: 265, s: 0.5, l: 0.5 }];
      } else {
        const c = structuredClone(el.config);
        c.design = { ...c.design, palette: "${s.dye}" };
        el.config = c;
      }
      el.requestUpdate();
      await el.updateComplete;
    })()`);
  if (s.important)
    await evaluate(`(async () => {
      const el = window.ambiframeDev.el, c = structuredClone(el.config), p = c.pages.find((x) => x.id === "wetter");
      p.widgets = [{ id: "i", type: "important", x: 1, y: 1, w: 12, h: 8, options: { max: 3 } }];
      el.config = c;
      await el.updateComplete;
      await el.show(p, {});
    })()`);
  if (s.wash)
    await evaluate(`(async () => {
      const el = window.ambiframeDev.el, c = structuredClone(el.config), p = c.pages.find((x) => x.id === "waesche"), o = p.widgets[0].options;
      const now = new Date().toISOString();
      o.items = o.items.slice(0, ${s.wash});
      // die erste hängt nur an einer Messsteckdose: keine Endzeit, kein Fortschritt
      o.items[0] = { name: "Waschmaschine Obergeschoss", icon: "washer", running: o.items[0].running, power: o.items[0].power, cost: o.items[0].cost };
      el.hass = { ...el.hass, states: { ...el.hass.states, ...Object.fromEntries(o.items.map((x) => [x.running, { entity_id: x.running, state: "on", attributes: {}, last_changed: now, last_updated: now }])) } };
      el.config = c;
      await el.updateComplete;
      await el.show(p, {});
    })()`);
  if (s.home)
    await evaluate(`(async () => {
      const el = window.ambiframeDev.el, c = structuredClone(el.config), now = new Date().toISOString();
      const line = (entity, text, icon) => ({ entity, text, icon });
      c.design.home_ticker = [line("binary_sensor.v_fenster", "Fenster offen", "window"), line("binary_sensor.v_leck", "Wasser im Keller", "drop")];
      const states = Object.fromEntries(c.design.home_ticker.map((x) => [x.entity, { entity_id: x.entity, state: "on", attributes: {}, last_changed: now, last_updated: now }]));
      el.hass = { ...el.hass, states: { ...el.hass.states, ...states } };
      el.config = c;
      await el.updateComplete;
    })()`);
  if (s.set !== undefined)
    await evaluate(`(async () => {
      const el = window.ambiframeDev.el, c = structuredClone(el.config), p = c.pages.find((x) => x.id === "${s.page}");
      c.displays = c.displays.map((d) => ({ ...d, touch: "control" }));
      ${s.set}
      el.config = c;
      await el.updateComplete;
      await el.show(p, {});
      await new Promise((r) => setTimeout(r, 700));
      ${s.then ?? ""}
    })()`);
  await evaluate("document.fonts.ready.then(() => true)");
  await sleep(400);
  // Ausgelasteter Rechner: warten, bis die Seite da ist und alles Endliche (Einblenden, Farbwechsel) fertig ist
  const settled = `(() => {
    const roots = (r) => [r, ...[...r.querySelectorAll("*")].flatMap((e) => (e.shadowRoot ? roots(e.shadowRoot) : []))];
    const all = roots(document);
    return all.some((r) => r.querySelector("af-page, af-far")) && !all.some((r) => r.getAnimations().some((a) => a.playState === "running" && a.effect?.getComputedTiming().endTime < 20000));
  })()`;
  for (let i = 0, ok = 0; i < 60 && ok < 2; i++) {
    ok = (await evaluate(settled)) ? ok + 1 : 0;
    await sleep(100);
  }
  // Fernansicht: ohne Zusatzzeile muss die Zahl in voller Größe passen, mit ihr darf sie nur wenig schrumpfen
  if (s.at || s.distance === "") {
    const k = await evaluate(`(() => {
      const all = (r) => [...r.querySelectorAll("*")].flatMap((e) => [e, ...(e.shadowRoot ? all(e.shadowRoot) : [])]);
      return Number(all(document).filter((e) => e.localName === "af-far").pop()?.style.getPropertyValue("--k"));
    })()`);
    if (!(k > (s.at ? 0.9 : 0.6))) failed.push(`${s.name}: auf ${Math.round(k * 100)} % geschrumpft`);
  }
  // E-Ink: nichts darf sich bewegen – jede Animation oder Überblendung zeichnet den Bildschirm neu
  if (s.theme === "eink") {
    const moving = await evaluate(`(() => {
      const all = (r) => [...r.querySelectorAll("*")].flatMap((e) => [e, ...(e.shadowRoot ? all(e.shadowRoot) : [])]);
      return all(document).filter((e) => { const c = getComputedStyle(e); return c.animationName !== "none" || c.transitionDuration.split(",").some((v) => parseFloat(v) > 0); }).length;
    })()`);
    if (moving) failed.push(`${s.name}: ${moving} Elemente bewegen sich`);
  }
  const png = (await send("Page.captureScreenshot", { format: "png" })).result.data;
  const file = join(OUT, `${s.name}.png`);
  if (UPDATE) {
    writeFileSync(file, Buffer.from(png, "base64"));
    continue;
  }
  if (!existsSync(file)) {
    // Neuer Stil ohne Referenz ist ein Fehler, kein „unverändert“ – ansehen, dann mit --update anlegen
    mkdirSync(DIFF, { recursive: true });
    writeFileSync(join(DIFF, `${s.name}.png`), Buffer.from(png, "base64"));
    failed.push(`${s.name} (keine Referenz)`);
    continue;
  }
  const ref = readFileSync(file).toString("base64");
  // Vergleich im Browser: beide Bilder auf Canvas, Pixel mit deutlicher Abweichung zählen, Abweichungen rot markieren
  const r = await evaluate(`(async () => {
    const load = (b) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = "data:image/png;base64," + b; });
    const [a, b] = await Promise.all([load(${JSON.stringify(png)}), load(${JSON.stringify(ref)})]);
    if (a.width !== b.width || a.height !== b.height) return { ratio: 1, diff: "" };
    const c = new OffscreenCanvas(a.width, a.height), x = c.getContext("2d");
    x.drawImage(a, 0, 0); const A = x.getImageData(0, 0, a.width, a.height);
    x.drawImage(b, 0, 0); const B = x.getImageData(0, 0, a.width, a.height);
    let bad = 0;
    for (let i = 0; i < A.data.length; i += 4) {
      const d = Math.abs(A.data[i] - B.data[i]) + Math.abs(A.data[i + 1] - B.data[i + 1]) + Math.abs(A.data[i + 2] - B.data[i + 2]);
      if (d > 48) { bad++; B.data[i] = 255; B.data[i + 1] = 0; B.data[i + 2] = 0; }
    }
    x.putImageData(B, 0, 0);
    const blob = await c.convertToBlob({ type: "image/png" });
    const bytes = new Uint8Array(await blob.arrayBuffer());
    let bin = ""; for (const v of bytes) bin += String.fromCharCode(v);
    return { ratio: bad / (A.data.length / 4), diff: btoa(bin) };
  })()`);
  // Chrome rundet Text auf halben Pixeln nicht immer gleich (Maße identisch): kleine Abweichungen bis zu zweimal neu aufnehmen
  if (r.ratio > TOLERANCE && r.ratio < 0.01 && (s.tries ?? 0) < 2) {
    shots.push({ ...s, tries: (s.tries ?? 0) + 1 });
    continue;
  }
  if (s.tries && r.ratio <= TOLERANCE) console.log(`  ${s.name} schwankt (${s.tries + 1}. Aufnahme stimmt)`);
  if (r.ratio > TOLERANCE) {
    mkdirSync(DIFF, { recursive: true });
    writeFileSync(join(DIFF, `${s.name}.png`), Buffer.from(png, "base64"));
    if (r.diff) writeFileSync(join(DIFF, `${s.name}.unterschied.png`), Buffer.from(r.diff, "base64"));
    failed.push(`${s.name} (${(r.ratio * 100).toFixed(2)} %)`);
  }
}
ws.close();
// Erst nach dem Beenden aufräumen – Chrome schreibt beim Schließen noch ins Profil
await new Promise((r) => (chrome.once("exit", r), chrome.kill()));
server.close();
rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });

if (UPDATE) {
  console.log(`${total} Referenzbilder geschrieben.`);
  if (failed.length) {
    console.error(`✗ Trotzdem ansehen:\n  ${failed.join("\n  ")}`);
    process.exit(1);
  }
} else if (failed.length) {
  console.error(`✗ ${failed.length} von ${total} Bildern weichen ab (siehe ${DIFF}):\n  ${failed.join("\n  ")}`);
  process.exit(1);
} else console.log(`✓ ${total} Bilder unverändert.`);
// Offene Verbindungen (Browser, Schriften) halten den Prozess sonst am Leben
process.exit(0);
