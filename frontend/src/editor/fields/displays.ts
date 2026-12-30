// Einstellungen eines Displays: Bedienung, Töne, Fotos, Videostream, Anwesenheit, Benachrichtigungen, PIN
import { SOUNDS } from "../../sound";
import { hasMotif, PALETTES, THEMES } from "../../styles";
import type { AmbiframeConfig } from "../../types";
import { type Field, formContext } from "../form";
import { CARD_STYLE_OPTIONS } from "./design";
import { INFO_LOOK_OPTIONS, TARGET_FIELDS } from "./moments";
import { AMBIENT_OPTIONS, dashboardEdit, dashboardOptions, FONT_OPTIONS, grouped, MODE_OPTIONS, PLACEHOLDER_OPTIONS, TRANSITION_OPTIONS } from "./shared";

const DISPLAY_GROUPS = {
  Bedienung: "touch touch_idle touch_ground touch_order voice control nav intro travel_hours pause_minutes",
  "Läuft von selbst weiter": "watchdog self_heal",
  Bildschirm: "orientation screen_off oled lite",
  Mitteilungen: "reminders reminders_stack history history_badge history_badge_pos history_hours",
  Lesbarkeit: "text_size far_view kids_text_size contrast",
};

export const displayFields = (config: AmbiframeConfig): Field[] => grouped(DISPLAY_GROUPS, [
  { key: "name", label: "Name", type: "text" },
  {
    key: "theme",
    label: "Stil",
    type: "select",
    options: [[undefined, "wie alle Displays"], ...THEMES.map((t) => [t.id, t.name] as [string, string])],
  },
  { key: "mode", label: "Hell/Dunkel", type: "select", options: [[undefined, "wie alle Displays"], ...MODE_OPTIONS] },
  {
    key: "orientation",
    label: "Ausrichtung",
    type: "select",
    options: [[undefined, "Automatisch (nach Gerät, auch beim Drehen)"], ["landscape", "Immer quer"], ["portrait", "Immer hoch"]],
  },
  { key: "transition.type", label: "Übergang", type: "select", options: [[undefined, "wie alle Displays"], ...TRANSITION_OPTIONS] },
  { key: "transition.duration", label: "Übergang (s)", type: "number", min: 0.2, max: 10, step: 0.1, placeholder: "wie alle Displays" },
  { key: "night.entity", label: "Nacht, wenn an", type: "entity", domains: ["input_boolean", "binary_sensor", "switch", "schedule"] },
  { key: "night.page", label: "Nachtseite", type: "select", options: [[undefined, "eingebaut"], ...config.pages.map((p) => [p.id, p.name] as [string, string])] },
  { key: "night.tone", label: "Nachtfarbe", type: "select", options: [[undefined, "Bernstein"], ["red", "tiefes Rot (wie „Nachtwache“)"]], help: "Farbe gedimmter Seiten in der Nacht. Rot blendet am wenigsten." },
  {
    key: "touch",
    label: "Antippen",
    type: "select",
    // Im Studio stehen dafür vier Karten (panel/touch-editor) – hier nur für die Suche
    options: [
      ["view", "Nur ansehen"],
      [undefined, "Nur eigene Schalter"],
      ["details", "Groß öffnen"],
      ["control", "Bedienen"],
    ],
    help: "Was man an diesem Display darf: nur ansehen, Kacheln groß öffnen oder Licht, Rollläden, Heizung und Szenen bedienen.",
    when: (v) => v.profile !== "tv",
  },
  {
    key: "touch_idle",
    label: "Großansicht schließt nach (s)",
    type: "number",
    min: 10,
    max: 600,
    placeholder: "30",
    help: "Ohne Berührung so lange, bis die Seite wieder erscheint. Leer = 30, bei Nachrichten 90. Läuft ein Video, bleibt es bis zum Ende.",
    when: (v) => /^(details|control)$/.test(v.touch) && v.profile !== "tv",
  },
  {
    key: "touch_ground",
    label: "Hintergrund beim Steuern",
    type: "select",
    options: [
      [undefined, "wie die Seite (Foto oder Fläche)"],
      ["plain", "ruhige Fläche des Stils"],
    ],
    help: "Räume liegen auf dem Foto oder der Fläche der Seite, die gerade läuft. Kamera, Musik und Nacht bekommen immer die ruhige Fläche.",
    when: (v) => v.touch === "control" && v.profile !== "tv",
  },
  {
    key: "touch_order",
    label: "Reihenfolge im Raum",
    type: "select",
    options: [
      [undefined, "immer gleich: Licht, Heizung, Rollläden, Musik …"],
      ["used", "oft Benutztes zuerst"],
    ],
    help: "Dieses Gerät merkt sich, was hier geschaltet wird, und stellt es im Raum nach vorn – auch einzelne Lampen und Szenen. Solange ein Raum offen ist, rückt nichts. Was lange niemand anfasst, wandert von allein zurück.",
    when: (v) => v.touch === "control" && v.profile !== "tv",
  },
  {
    key: "voice.enabled",
    label: "Sprechen",
    type: "boolean",
    help: "Ein Mikrofon am rechten Rand: Frag etwas oder schalte dein Zuhause, mit dem Sprachassistenten von Home Assistant. Nicht für Gäste und Kinder. In der HA-App öffnet sich die Spracheingabe der App. Im Browser und in Fully gibt es das Mikrofon nur über https; sonst tippst du oder diktierst mit der Tastatur des Geräts.",
    when: (v) => v.touch === "control" && v.profile !== "tv",
  },
  {
    key: "voice.pipeline",
    label: "Sprachassistent",
    type: "select",
    options: () => formContext.pipelines,
    help: "Anlegen und ändern kannst du sie in Home Assistant unter Einstellungen → Sprachassistenten.",
    when: (v) => v.touch === "control" && v.profile !== "tv" && !!v.voice?.enabled,
  },
  {
    key: "voice.speak",
    label: "Antwort vorlesen",
    type: "boolean",
    help: "Der Sprachassistent braucht dafür eine Stimme. Stumm und Ruhezeit des Displays gelten auch hier. Die HA-App entscheidet das selbst.",
    when: (v) => v.touch === "control" && v.profile !== "tv" && !!v.voice?.enabled,
  },
  { key: "voice.button", label: "Mikrofon-Knopf zeigen", type: "boolean", default: true, help: "Aus: „Sprechen“ steht nur im Schnellmenü (lange drücken).", when: (v) => v.touch === "control" && v.profile !== "tv" && !!v.voice?.enabled },
  { key: "control.enabled", label: "Dashboard und Schnellmenü", type: "boolean", default: true, help: "Aus: kein Dashboard, kein Schnellmenü und keine Pfeile zum Blättern.", when: (v) => v.touch !== "view" },
  {
    key: "nav",
    label: "Pfeile zum Blättern",
    type: "boolean",
    default: true,
    help: "Dezent unten links und rechts: vorherige und nächste Seite, ohne Ambiframe zu verlassen",
    when: (v) => v.control?.enabled !== false,
  },
  {
    key: "intro",
    label: "Einführung in die Gesten",
    type: "boolean",
    default: true,
    help: "Einmal je Gerät: Wer zum ersten Mal auf eine freie Stelle tippt, sieht kurz, was Tippen, lange Drücken und Wischen bewirken. Später jederzeit wieder: lange drücken → Mehr → Gesten.",
    when: (v) => v.control?.enabled !== false && v.touch !== "view" && v.profile !== "tv",
  },
  {
    key: "control.mode",
    label: "So erscheint das Dashboard",
    type: "select",
    options: [
      [undefined, "Dashboard über Ambiframe (Antippen)"],
      ["screensaver", "Dashboard in Fully, Ambiframe als Bildschirmschoner"],
    ],
    help: "Bildschirmschoner: Fully zeigt das Dashboard, nach der Wartezeit ohne Berührung erscheint Ambiframe. Klingel und Kamera holen Ambiframe sofort nach vorn. Fully wird automatisch umgestellt. Mit Hemma: dort den eigenen Bildschirmschoner ausschalten, sonst laufen zwei.",
    when: (v) => v.touch !== "view" && v.control?.enabled !== false,
  },
  {
    key: "control.dashboard",
    label: "Dashboard",
    type: "select",
    options: (v) => dashboardOptions(v.control?.dashboard),
    help: "Erscheint beim Antippen des Displays.",
    link: (v) => dashboardEdit(v.control?.dashboard),
    when: (v) => v.touch !== "view" && v.control?.enabled !== false,
  },
  {
    key: "control.dashboard",
    label: "Eigene Adresse",
    type: "text",
    placeholder: "/lovelace/kueche",
    help: "Statt der Auswahl oben, z. B. eine bestimmte Ansicht eines Dashboards.",
    when: (v) => v.touch !== "view" && v.control?.enabled !== false,
  },
  {
    key: "control.idle",
    label: "Zurück nach (s)",
    type: "number",
    min: 10,
    help: "Ohne Berührung so lange, bis Ambiframe wieder erscheint",
    when: (v) => v.touch !== "view" && v.control?.enabled !== false,
  },
  {
    key: "travel_hours",
    label: "Zeitreise",
    type: "select",
    options: [
      [undefined, "einen Tag zurück"],
      [48, "zwei Tage zurück"],
      [72, "drei Tage zurück"],
      [0, "aus"],
    ],
    help: "Im Schnellmenü (lange drücken): am Zeitstrahl ziehen, und Uhr und Kacheln laufen zurück – wer war da, was stand offen, wie warm war es? Nicht im Gäste- und Kinder-Modus.",
    when: (v) => v.touch !== "view" && v.profile !== "tv" && v.control?.enabled !== false,
  },
  { key: "pause_minutes", label: "Pause endet nach (min)", type: "number", min: 0, placeholder: "60", help: "Für den Schalter „Pause“ in HA; 0 = nie" },
  {
    key: "watchdog.button",
    label: "Neustart-Taste",
    type: "entity",
    domains: ["button", "input_button"],
    help: "Wird gedrückt, wenn sich das Display nicht mehr meldet – z. B. Fully „Start-URL laden“.",
  },
  {
    key: "watchdog.app",
    label: "iPad über die HA-App neu laden",
    type: "select",
    options: () => {
      const app = config.displays.map((d) => d.watchdog?.app).filter((a): a is string => !!a && !formContext.apps.some(([id]) => id === a));
      return [[undefined, "aus"], ...formContext.apps, ...app.map((a) => [a, a] as [string, string])];
    },
    help: "Für ein iPad im Kiosk-Modus der Home-Assistant-App: Meldet es sich nicht mehr, etwa nach einem Neustart von Home Assistant, bekommt die App den Befehl, neu zu laden. In der App müssen Kiosk-Befehle erlaubt sein (ab Werk an).",
    when: (v) => v.profile !== "tv" && (formContext.apps.length > 0 || !!v.watchdog?.app),
  },
  { key: "watchdog.after", label: "Neustart nach (s)", type: "number", min: 60, placeholder: "120", help: "So lange ohne Lebenszeichen, dann wird das Display neu gestartet.", when: (v) => !!(v.watchdog?.button || v.watchdog?.app) },
  {
    key: "watchdog.notify",
    label: "Melden, wenn offline (Minuten)",
    type: "number",
    min: 0,
    max: 1440,
    placeholder: "aus",
    help: "Benachrichtigung in Home Assistant, wenn sich das Display so lange nicht meldet – verschwindet von selbst, sobald es wieder da ist. Ausgeschalteter Bildschirm zählt nicht.",
  },
  {
    key: "self_heal.enabled",
    label: "Selbstheilung",
    type: "boolean",
    default: true,
    help: "Das Display lädt sich selbst neu, wenn etwas hängt – nur wenn Home Assistant erreichbar ist, höchstens 3-mal in 30 Minuten. Jede Maßnahme steht unter „Zustand“.",
  },
  {
    key: "self_heal.offline",
    label: "Neu laden nach Verbindungsverlust (min)",
    type: "number",
    min: 0,
    max: 1440,
    placeholder: "5",
    help: "0 = nie",
    when: (v) => v.self_heal?.enabled !== false,
  },
  { key: "self_heal.memory", label: "Neu laden, wenn der Speicher fast voll ist", type: "boolean", default: true, when: (v) => v.self_heal?.enabled !== false },
  {
    key: "self_heal.nightly",
    label: "Nächtlicher Neustart um",
    type: "text",
    placeholder: "aus, z. B. 03:30",
    help: "Hält ältere Tablets frisch. Uhrzeit als HH:MM, leer = aus.",
    when: (v) => v.self_heal?.enabled !== false,
  },
  {
    key: "screen_off.away",
    label: "Bildschirm aus, wenn alle weg sind",
    type: "entities",
    domains: ["person"],
    help: "Sind alle gewählten Personen unterwegs, geht der Bildschirm aus (mit Fully) – Klingel, Kameras und Seiten aus Momenten wecken ihn trotzdem, Hinweise nicht. Leer = immer an.",
  },
  {
    key: "oled",
    label: "OLED-Schutz",
    type: "boolean",
    help: "Für OLED-Bildschirme: Die Anzeige wandert alle paar Minuten unmerklich um wenige Pixel, damit nichts einbrennt. Am besten zusammen mit „dunkel“.",
  },
  {
    key: "lite",
    label: "Grafik schonen",
    type: "select",
    options: [[undefined, "automatisch (wenn das Gerät ruckelt)"], [true, "immer"], [false, "nie"]],
    help: "Für schwache Tablets: Der Hintergrund steht still, statt sich langsam zu bewegen, und nichts pulsiert. Automatisch misst das Display ab und zu, wie flüssig das Gerät zeichnet, und schont es nur, wenn das hilft. Wie flüssig es ist, steht im Studio unter „Zustand“. Läuft ein Laufband, hilft zusätzlich „Nacheinander einblenden“ statt „Läuft durch“.",
  },
  { key: "reminders", label: "Erinnerungen oben rechts", type: "boolean", default: true, help: "Z. B. „Wäsche fertig“ nach einem Hinweis" },
  {
    key: "reminders_stack",
    label: "Stapeln ab",
    type: "select",
    options: [
      [undefined, "3 Erinnerungen"],
      [2, "2 Erinnerungen"],
      [4, "4 Erinnerungen"],
      [5, "5 Erinnerungen"],
      [0, "nie stapeln"],
    ],
    when: (v) => v.reminders !== false,
    help: "Wie Mitteilungen bei iOS: ein Stapel mit Zahl, Antippen klappt ihn auf.",
  },
  { key: "history", label: "Mitteilungszentrale", type: "boolean", default: true, help: "Verlauf der Ereignisse – am Display lange drücken, dann „Mehr“ und „Mitteilungen“." },
  { key: "history_badge", label: "Glocke für neue Mitteilungen", type: "boolean", default: true, help: "Mit der Zahl der neuen: bis angesehen oder weggetippt, höchstens sechs Stunden. Nachts verborgen.", when: (v) => v.history !== false },
  {
    key: "history_badge_pos",
    label: "Ecke der Glocke",
    type: "select",
    options: [
      [undefined, "oben links"],
      ["top-right", "oben rechts"],
      ["bottom-left", "unten links"],
      ["bottom-right", "unten rechts"],
    ],
    when: (v) => v.history !== false && v.history_badge !== false,
  },
  {
    key: "history_hours",
    label: "Verlauf reicht zurück",
    type: "select",
    options: [
      [6, "6 Stunden"],
      [12, "12 Stunden"],
      [undefined, "24 Stunden"],
      [48, "2 Tage"],
      [168, "1 Woche"],
    ],
    when: (v) => v.history !== false,
  },
  {
    key: "ticker",
    label: "Nachrichten-Laufband",
    type: "select",
    options: [
      [undefined, "automatisch (am Fernseher nur nacheinander)"],
      [true, "an"],
      [false, "aus"],
    ],
    help: "Am Fernseher ruckelt Durchlaufen. Dort erscheinen Nachrichten nur, wenn sie nacheinander einblenden („Alle Displays → Laufbänder → Ablauf“). Im Videostream (AirPlay, Kamera) ist das Laufband immer aus.",
  },
  {
    key: "text_size",
    label: "Textgröße",
    type: "select",
    options: [
      [undefined, "wie alle Displays"],
      ["normal", "normal"],
      ["large", "groß (+15 %)"],
      ["xlarge", "sehr groß (+30 %)"],
      ["far", "aus der Ferne (+30 %, ohne Kleingedrucktes)"],
    ],
  },
  {
    key: "far_view",
    label: "Große Hauptaussage aus der Ferne",
    type: "select",
    options: [
      [undefined, "an"],
      [false, "aus"],
    ],
    help: "Seiten wie Wetter oder Wäsche zeigen von weitem einen großen Satz, Antippen zeigt die Einzelheiten. Je Seite änderbar.",
  },
  {
    key: "kids_text_size",
    label: "Textgröße im Kinder-Modus",
    type: "select",
    options: [
      [undefined, "wie sonst"],
      ["large", "groß (+15 %)"],
      ["xlarge", "sehr groß (+30 %)"],
      ["far", "aus der Ferne (+30 %, ohne Kleingedrucktes)"],
    ],
  },
  {
    key: "home_ticker",
    label: "Laufband für Zuhause",
    type: "select",
    options: [
      [undefined, "an"],
      [false, "aus"],
    ],
    help: "Die Zeilen legst du unter „Alle Displays → Laufbänder“ fest.",
  },
  {
    key: "contrast",
    label: "Kontrast",
    type: "select",
    options: [
      [undefined, "wie alle Displays"],
      ["normal", "normal"],
      ["high", "hoch"],
    ],
  },
]);

/** Display: eigenes Design – leer = wie Design */
export const DISPLAY_DESIGN_FIELDS: Field[] = [
  { key: "design.accent", label: "Akzentfarbe", type: "color", help: "Leer = wie alle Displays" },
  {
    key: "design.ha_theme",
    label: "HA-Theme",
    type: "select",
    options: () => [[undefined, "wie alle Displays"], ...formContext.themes.map((n): [string, string] => [n, n])],
    when: (v) => v.theme === "ha_theme",
    help: "Für den Stil „Wie mein HA-Theme“",
  },

  {
    key: "design.palette",
    label: "Farbpalette",
    type: "select",
    options: [[undefined, "wie alle Displays"], ...Object.entries(PALETTES).map(([id, p]): [string, string] => [id, p.name]), ["tagesverlauf", "Tagesverlauf"], ["eigen", "Eigene Farbe"], ["stil", "Farben des Stils"]],
  },
  { key: "design.tone", label: "Eigene Farbe", type: "color", when: (v) => v.design?.palette === "eigen", help: "Färbt den ganzen Stil; Helligkeit und Kontrast bleiben." },
  { key: "design.motif", label: "Bild im Hintergrund", type: "select", options: [[undefined, "wie alle Displays"], ["dye", "in den gewählten Farben"], ["style", "immer in den Farben des Stils"], ["none", "ohne Bild"]], when: (v) => !v.theme || hasMotif(v.theme) },
  { key: "design.fonts.display", label: "Schrift Uhr & Titel", type: "select", options: [[undefined, "wie alle Displays"], ...FONT_OPTIONS.slice(1)] },
  { key: "design.fonts.text", label: "Schrift Text", type: "select", options: [[undefined, "wie alle Displays"], ...FONT_OPTIONS.slice(1)] },
  { key: "design.type_breathe", label: "Schrift atmet mit dem Tag", type: "select", options: [[undefined, "wie alle Displays"], [true, "an"], [false, "aus"]], help: "Variable Titelschriften werden morgens etwas kräftiger und abends etwas feiner – so langsam, dass man es nicht sieht. Nicht bei E-Ink und „weniger Bewegung“." },
  { key: "design.ambient.type", label: "Hintergrund-Animation", type: "select", options: [[undefined, "wie alle Displays"], ...AMBIENT_OPTIONS] },
  { key: "design.ambient.strength", label: "Stärke", type: "select", options: [[undefined, "wie alle Displays"], [1, "dezent"], [2, "mittel"], [3, "deutlich"]] },
  { key: "design.ambient.speed", label: "Tempo", type: "select", options: [[undefined, "wie alle Displays"], ["slow", "langsam"], ["normal", "normal"]] },
  { key: "design.ambient.color", label: "Farbe der Animation", type: "color", help: "Leer = passend zum Stil (Glitzer: Akzentfarbe)" },
  { key: "design.cover_colors", label: "Farben passend zum Cover", type: "select", options: [[undefined, "wie alle Displays"], [true, "an"], [false, "aus"]] },
  {
    key: "design.evening",
    label: "Abendstimmung",
    type: "select",
    options: [
      [undefined, "wie alle Displays"],
      ["sun", "an: nach Sonnenuntergang wärmere Farben"],
      ["flow", "fließend: Farben werden mit dem Sonnenstand langsam wärmer"],
      ["off", "aus"],
    ],
    help: "„an“ wirkt nur im dunklen Modus, „fließend“ immer.",
  },
  { key: "design.photo_colors", label: "Farben passend zum Foto", type: "select", options: [[undefined, "wie alle Displays"], [true, "an"], [false, "aus"]], help: "Der ganze Stil nimmt die Farben des gezeigten Fotos an und behält sie bis zum nächsten Foto – läuft Musik mit Cover-Farben, gehen die vor." },
  { key: "design.photo_tint", label: "Fotos tönen", type: "select", options: [[undefined, "wie alle Displays"], ["off", "aus – Originalfarben"], ["accent", "leicht in Akzentfarbe"], ["duotone", "zweifarbig (Duoton aus Hintergrund und Akzent)"]], help: "Legt einen Hauch der Farben über die Fotos, damit sie zum Stil passen – „zweifarbig“ macht daraus ein Duoton aus Hintergrund- und Akzentfarbe." },
  { key: "design.data_color.entity", label: "Daten als Farbe", type: "entity", domains: ["sensor", "input_number"], placeholder: "aus", help: "Ein Wert färbt Akzent und Hintergrund leicht ein – so liest man die Lage aus drei Metern. Feld leer = aus, dann gelten die Farben des Stils." },
  { key: "design.data_color.scale", label: "Farbskala", type: "select", options: [[undefined, "grün → rot (z. B. Strompreis)"], ["temperature", "blau → rot (Temperatur)"]], when: (v) => !!v.design?.data_color?.entity },
  { key: "design.data_color.low", label: "Wert für grün/blau", type: "number", step: 0.01, when: (v) => !!v.design?.data_color?.entity },
  { key: "design.data_color.high", label: "Wert für rot", type: "number", step: 0.01, when: (v) => !!v.design?.data_color?.entity },
  {
    key: "design.language",
    label: "Sprache",
    type: "select",
    options: [
      [undefined, "wie alle Displays"],
      ["auto", "automatisch (wie der HA-Benutzer)"],
      ["de", "Deutsch"],
      ["en", "English"],
      ["nl", "Nederlands"],
      ["fr", "Français"],
    ],
  },
  { key: "design.radius", label: "Eckenradius der Karten (px)", type: "number", min: 0, max: 80, placeholder: "wie alle Displays" },
  { key: "design.card_style", label: "Karten", type: "select", options: [[undefined, "wie alle Displays"], ...CARD_STYLE_OPTIONS.slice(1)] },
  { key: "design.glass", label: "Glas", type: "select", options: [[undefined, "wie alle Displays"], ["classic", "klassisch"], ["liquid", "Liquid Glass"]], help: "Wirkt bei Karten aus Milchglas (Stile wie Glas, Daheim, Aurora oder Karten „Glas“): helle Lichtkante, die mit dem Sonnenstand wandert, etwas kräftigere Farben hinter dem Glas. Geräte ohne Unschärfe-Effekt bleiben klassisch." },
  { key: "design.gap", label: "Abstand der Kacheln (px)", type: "number", min: 0, max: 64, placeholder: "wie alle Displays" },
  {
    key: "design.ticker_look",
    label: "Form der Laufbänder",
    type: "select",
    options: [
      [undefined, "wie alle Displays"],
      ["bar", "Leiste über die ganze Breite"],
      ["float", "Schwebend – abgerundet, mit Abstand zum Rand"],
      ["line", "Nur Linie – ohne Fläche, sanfter Verlauf"],
    ],
  },
  {
    key: "design.ticker_size",
    label: "Größe der Laufbänder",
    type: "select",
    options: [[undefined, "wie alle Displays"], ["normal", "Normal"], ["large", "Groß"], ["xlarge", "Sehr groß"]],
  },
  {
    key: "design.css",
    label: "Eigenes CSS (nur dieses Display)",
    type: "textarea",
    placeholder: ":host { --af-accent: #e0a060 }",
    help: "Ergänzt das CSS aus dem Design.",
  },
];

/** Display: Videostream als Kamera-Entität */
export const DISPLAY_STREAM_FIELDS: Field[] = [
  {
    key: "stream.enabled",
    label: "Videostream",
    type: "boolean",
    help: "Legt die Kamera „Videostream“ an – z. B. für Apple TV (AirPlay), Apple Home oder Fernseher ohne modernen Browser. Braucht das Add-on „Puppet“. Gerechnet wird nur, solange jemand zuschaut.",
  },
  {
    key: "stream.resolution",
    label: "Auflösung",
    type: "select",
    options: [
      [undefined, "4K (3840 × 2160)"],
      ["1080p", "Full HD (1920 × 1080)"],
      ["both", "4K und Full HD (zwei Kameras)"],
    ],
    when: (v) => !!v.stream?.enabled,
  },
  {
    key: "stream.tv",
    label: "Fernseher",
    type: "entity",
    domains: ["media_player"],
    check: "airplay",
    help: "Legt den Schalter „Auf dem Fernseher“ an – schickt das Display als Video an Apple TV (AirPlay), Chromecast oder ein anderes Abspielgerät. Ein Apple TV wird einmal gekoppelt – direkt hier darunter.",
    when: (v) => !!v.stream?.enabled,
  },
  { key: "stream.interval", label: "Neues Bild alle (s)", type: "number", min: 0.2, max: 60, step: 0.1, placeholder: "0.2", help: "0,2 = flüssig; höher entlastet einen langsamen Home-Assistant-Rechner.", when: (v) => !!v.stream?.enabled },
  {
    key: "stream.renderer",
    label: "Puppet-Adresse",
    type: "text",
    placeholder: "automatisch",
    help: "Nur nötig, wenn Puppet nicht gefunden wird, z. B. http://homeassistant.local:10000",
    when: (v) => !!v.stream?.enabled,
  },
];

/** Display: Töne und Ruhezeit */
/** Anwesenheit und Helligkeit eines Displays (Technik) */
export const displayPresenceFields = (config: AmbiframeConfig): Field[] => {
  const pages: [string | undefined, string][] = config.pages.map((p) => [p.id, p.name]);
  const sensing = (v: Record<string, any>) => !!v.presence?.entities?.length;
  return [
    {
      key: "presence.entities",
      label: "Jemand ist da, wenn",
      type: "entities",
      domains: ["binary_sensor", "person", "device_tracker", "input_boolean", "sensor"],
      help: "Präsenz- oder Bewegungsmelder im Raum (z. B. mmWave), auch Personen. Einer reicht. Leer = immer wach.",
    },
    { key: "presence.idle_after", label: "Ruhen nach (min) ohne jemanden", type: "number", min: 1, max: 240, placeholder: "10", when: sensing },
    {
      key: "presence.idle",
      label: "Beim Ruhen",
      type: "select",
      options: (v) => [
        // „none“ steht noch in älteren Konfigurationen und heißt dasselbe
        [v.presence?.idle === "none" ? "none" : undefined, "nichts ändern (nur Aufwach-Seite)"],
        ["dim", "abdunkeln"],
        ["off", "Bildschirm aus (Fully)"],
        ["page", "eine ruhige Seite zeigen"],
      ],
      when: sensing,
      help: "Momente wecken das Display immer.",
    },
    { key: "presence.dim", label: "Abdunkeln auf (%)", type: "number", min: 5, max: 90, placeholder: "25", when: (v) => sensing(v) && v.presence?.idle === "dim" },
    { key: "presence.idle_page", label: "Ruhige Seite", type: "select", options: [[undefined, "bitte wählen"], ...pages], when: (v) => sensing(v) && v.presence?.idle === "page", help: "Z. B. nur Fotos oder eine große Uhr." },
    { key: "presence.wake_page", label: "Beim Kommen zeigen", type: "select", options: [[undefined, "nichts Besonderes"], ...pages], when: sensing, help: "Einmal, wenn jemand nach dem Ruhen davorsteht – z. B. Termine und Pendelzeit." },
    { key: "presence.wake_seconds", label: "So lange (s)", type: "number", min: 5, max: 600, placeholder: "30", when: (v) => sensing(v) && !!v.presence?.wake_page },
    { key: "presence.wake_touch", label: "Antippen weckt", type: "boolean", when: sensing, help: "Auch wenn kein Melder jemanden sieht. War der Bildschirm schwarz, weckt der erste Tipp nur und schaltet nichts." },
    {
      key: "brightness.entity",
      label: "Helligkeit nach Raumlicht",
      type: "entity",
      domains: ["sensor"],
      help: "Ein Lichtsensor in Lux (z. B. vom Tablet über Fully). Tagsüber hell, abends sanft – ohne feste Uhrzeiten. Leer = aus.",
    },
    { key: "brightness.min", label: "Dunkelste Stufe (%)", type: "number", min: 1, max: 100, placeholder: "20", when: (v) => !!v.brightness?.entity },
    { key: "brightness.max", label: "Hellste Stufe (%)", type: "number", min: 1, max: 100, placeholder: "100", when: (v) => !!v.brightness?.entity },
    { key: "brightness.dark_lux", label: "Dunkel bis (lx)", type: "number", min: 0, placeholder: "5", when: (v) => !!v.brightness?.entity },
    { key: "brightness.bright_lux", label: "Hell ab (lx)", type: "number", min: 0, placeholder: "300", when: (v) => !!v.brightness?.entity },
    {
      key: "brightness.hardware",
      label: "Fully stellt die Bildschirmhelligkeit",
      type: "boolean",
      when: (v) => !!v.brightness?.entity,
      help: "Spart Strom und wirkt echter als Abdunkeln. Braucht Fully mit JavaScript-Schnittstelle; ausgeschaltet kommt die vorige Helligkeit zurück.",
    },
  ];
};

/** Ohne Verbindung zu Home Assistant (Technik) */
export const DISPLAY_OFFLINE_FIELDS: Field[] = [
  {
    key: "offline.look",
    label: "Ohne Verbindung zu Home Assistant",
    type: "select",
    options: [
      [undefined, "letzte Werte gedämpft, kleiner Hinweis"],
      ["none", "nichts anzeigen"],
    ],
    help: "Statt leerer Kacheln bleiben die letzten Werte stehen – leicht ausgegraut, unten ein ruhiger Hinweis mit der Uhrzeit.",
  },
  { key: "offline.after", label: "Hinweis nach (s)", type: "number", min: 0, max: 600, placeholder: "15", when: (v) => v.offline?.look !== "none", help: "Kurze Aussetzer bleiben unsichtbar." },
  {
    key: "offline.keep",
    label: "Letzte Werte danach noch (min)",
    type: "number",
    min: 1,
    max: 1440,
    placeholder: "10",
    help: "Startet Home Assistant neu, sind Geräte kurz „nicht verfügbar“ – so lange zeigen die Kacheln den letzten Wert. Momente lösen dabei nicht aus.",
  },
];

/** Benachrichtigungen aus HA (notify.ambiframe_*, ambiframe.notify) – Vorgaben für alle Displays */
export const NOTIFY_FIELDS: Field[] = [
  { key: "notify.duration", label: "Zu sehen (s)", type: "number", min: 5, max: 3600, placeholder: "30" },
  {
    key: "notify.layout",
    label: "Auftritt",
    type: "select",
    options: [[undefined, "wie alle Momente"], ...INFO_LOOK_OPTIONS],
  },
  { key: "notify.icon", label: "Symbol", type: "icon", placeholder: "mdi:message-text-outline" },
  { key: "notify.sound", label: "Ton", type: "text", placeholder: "kein Ton", suggestions: SOUNDS, help: "Mitgelieferter Ton oder ein Link (/local/ton.mp3)." },
  {
    key: "notify.reminder",
    label: "Danach als Erinnerung",
    type: "select",
    options: [
      [undefined, "bis angetippt"],
      [60, "eine Stunde"],
      ["off", "keine"],
    ],
  },
  { key: "notify.later", label: "„Später erinnern“ anbieten", type: "boolean", default: true, help: "Knöpfe an der Nachricht: in 10 Minuten, in einer Stunde, heute Abend." },
  { key: "notify.at_night", label: "Auch nachts groß zeigen", type: "boolean", help: "Sonst nachts nur als Erinnerung oben rechts." },
  ...TARGET_FIELDS.map((f) => ({ ...f, key: `notify.${f.key}`, when: f.when && ((v: Record<string, any>) => f.when!(v.notify ?? {})) })),
];

/** Was die PIN schützt (die PIN selbst setzt panel/pin-editor direkt auf dem Server) */
export const VOICE_PAGES_FIELDS: Field[] = [
  {
    key: "voice_pages",
    label: "Seiten per Sprache öffnen",
    type: "boolean",
    help: "Mit jedem Sprachassistenten in deinem Home Assistant: am Display, in der HA-App oder über einen Lautsprecher. Ohne Angabe ist das Display gemeint, an dem du sprichst, sonst das im selben Raum. Im Gäste- und Kinder-Modus bleiben private Seiten zu.",
  },
];

export const PIN_FIELDS: Field[] = [
  { key: "pin.leave", label: "Kinder- und Gäste-Modus verlassen", type: "boolean", default: true, help: "Auch der Weg zum Dashboard und zu den Geräte-Dialogen von Home Assistant, solange einer der beiden an ist. Einschalten geht immer ohne PIN." },
  { key: "pin.locks", label: "Schloss, Alarmanlage, Garage und Tor", type: "boolean", default: true, help: "Nur beim Öffnen und Unscharfschalten. Zuschließen, Schließen und Scharfschalten gehen ohne PIN." },
  { key: "pin.entities", label: "Weitere Geräte mit PIN", type: "entities", help: "Zum Beispiel eine Steckdose, die Heizung oder ein Skript, das eine Tür öffnet." },
  { key: "pin.minutes", label: "Nach richtiger Eingabe so viele Minuten nicht noch einmal fragen", type: "number", min: 0, max: 60, placeholder: "0 = jedes Mal" },
];

export const DISPLAY_SOUND_FIELDS: Field[] = [
  { key: "sound.mute", label: "Stumm", type: "boolean", help: "Keine Töne – Einblendungen bleiben" },
  {
    key: "sound.volume",
    label: "Lautstärke (%)",
    type: "number",
    min: 0,
    max: 100,
    placeholder: "100",
    help: "Skaliert die Lautstärke der Ereignisse; in Fully die Medienlautstärke des Tablets",
    when: (v) => !v.sound?.mute,
  },
  { key: "sound.quiet.after", label: "Ruhezeit ab", type: "text", placeholder: "22:00", help: "In dieser Zeit gibt es keine Töne – Momente erscheinen trotzdem.", when: (v) => !v.sound?.mute },
  { key: "sound.quiet.before", label: "Ruhezeit bis", type: "text", placeholder: "07:00", when: (v) => !v.sound?.mute },
];

/** Display: eigene Fotoquelle – leer = wie Design */
export const DISPLAY_PHOTO_FIELDS: Field[] = [
  { key: "photos.folder", label: "Fotos aus Home Assistant", type: "text", placeholder: "wie alle Displays", help: "Z. B. media-source://media_source/local/kueche" },
  { key: "photos.icloud", label: "iCloud-Album", type: "text", placeholder: "wie alle Displays" },
  { key: "photos.google", label: "Google-Fotos-Album", type: "text", placeholder: "wie alle Displays" },
  { key: "photos.placeholder", label: "Platzhalter-Bilder", type: "select", options: [[undefined, "wie alle Displays"], ...PLACEHOLDER_OPTIONS] },
  {
    key: "photos.placeholder_mix",
    label: "Platzhalter untermischen",
    type: "select",
    options: [
      [undefined, "wie alle Displays"],
      [true, "ja"],
      [false, "nein – nur, wenn nichts Eigenes da ist"],
    ],
  },
];
