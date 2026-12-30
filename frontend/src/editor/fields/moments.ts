// Einstellungen der Momente: je Moment und für alle
import { t } from "../../i18n";
import { MOTIFS } from "../../moment-art";
import { SOUNDS } from "../../sound";
import type { AmbiframeConfig, EventConfig } from "../../types";
import type { Field } from "../form";
import { ACTION_FIELDS, COVER_STYLES, NEXT_HELP, NEXT_TRACK } from "./shared";

/** Wie Momente erscheinen – statt plötzlich weich, von unten oder aus der Mitte */
export const MOMENT_ENTER_OPTIONS: [string | undefined, string][] = [
  ["fade", "sanft einblenden"],
  ["soft", "weich (aus der Unschärfe)"],
  ["rise", "von unten aufsteigen"],
  ["zoom", "aus der Mitte wachsen"],
  ["quick", "flott (kurz und schnell)"],
  ["none", "sofort, ohne Animation"],
];

/** Auftritt eines Hinweises – für einen Moment und für Benachrichtigungen */
export const INFO_LOOK_OPTIONS: [string | undefined, string][] = [
  ["edge", "leise – kleine Karte am Rand"],
  ["stage", "groß mit Zeichnung"],
  ["urgent", "dringend – ganze Fläche in Warnfarbe"],
  ["headline", "Schlagzeile (Titel groß über die ganze Seite)"],
  ["card", "Karte in der Mitte"],
];

/** Für alle Momente (Alle Displays → Bewegung) */
export const DESIGN_MOMENT_FIELDS: Field[] = [
  {
    key: "design.moments.look",
    label: "Auftritt",
    type: "select",
    options: [
      [undefined, "groß mit Zeichnung"],
      ["classic", "klassisch (Karte, Klingel mit Ringen)"],
    ],
    help: "Groß: Die Sache selbst ist gezeichnet und bewegt sich einmal, danach zieht sich der Moment in die kleine Erinnerung zurück. Einzelne Momente können davon abweichen.",
  },
  {
    key: "design.moments.stack",
    label: "Mehrere Hinweise gleichzeitig",
    type: "select",
    options: [
      [undefined, "stapeln – eine Karte, darunter die anderen"],
      [false, "nur den neuesten zeigen"],
    ],
    help: "Kommen etwa Waschmaschine und Paket kurz nacheinander, bleibt eine Karte stehen und listet die übrigen auf, statt sie zu verdrängen.",
  },
  {
    key: "design.moments.done_everywhere",
    label: "„Erledigt“ gilt",
    type: "select",
    options: [
      [undefined, "auf allen Displays"],
      [false, "nur dort, wo man tippt"],
    ],
    help: "Wer eine Meldung in der Küche erledigt, findet sie im Büro nicht noch einmal. Die Klingel verschwindet anderswo erst, wenn jemand geantwortet hat.",
  },
  { key: "design.moments.enter", label: "Momente erscheinen", type: "select", options: [[undefined, "wie der Stil"], ...MOMENT_ENTER_OPTIONS], help: "„Wie der Stil“: jeder Stil auf seine Art – Fallblatt klappt herunter, Röhre glimmt auf, Glas wird scharf, Papier taucht aus der Tinte auf." },
  { key: "design.moments.duration", label: "Erscheinen (s)", type: "number", min: 0.2, max: 8, step: 0.1, placeholder: "wie der Stil", when: (v) => v.design?.moments?.enter !== "none" && v.design?.moments?.enter !== "quick" },
  { key: "design.moments.evening", label: "„Später erinnern“: heute Abend um", type: "text", placeholder: "18:00", help: "Ist es schon später, heißt der Knopf „morgen früh“." },
  { key: "design.moments.morning", label: "… morgen früh um", type: "text", placeholder: "07:00" },
  { key: "design.moments.exit", label: "Ausklingen (s)", type: "number", min: 0.2, max: 8, step: 0.1, placeholder: "0.4", help: "So lange blendet ein Moment beim Schließen aus" },
];

/** Je Moment – leer = wie für alle Momente */
export const EVENT_MOTION_FIELDS: Field[] = [
  { key: "enter", label: "Erscheinen", type: "select", options: [[undefined, "wie alle Momente"], ...MOMENT_ENTER_OPTIONS] },
  { key: "enter_duration", label: "Erscheinen (s)", type: "number", min: 0.2, max: 8, step: 0.1, placeholder: "wie alle Momente", when: (v) => v.enter !== "none" },
  { key: "exit_duration", label: "Ausklingen (s)", type: "number", min: 0.2, max: 8, step: 0.1, placeholder: "wie alle Momente" },
];

export const EVENT_KINDS: { id: EventConfig["kind"]; name: string; short: string; icon: string }[] = [
  { id: "alarm", name: "Vollbild (Klingel, Alarm)", short: "Vollbild", icon: "bell" },
  { id: "live", name: "Bild-im-Bild (Bewegung)", short: "Bild-im-Bild", icon: "cam" },
  { id: "info", name: "Hinweis + Erinnerung (Geräte)", short: "Hinweis", icon: "info" },
  { id: "page", name: "Seite zeigen (z. B. bei Bewegung)", short: "Seite", icon: "page" },
  { id: "media", name: "Musik-Cover (bei Liedwechsel)", short: "Musik-Cover", icon: "music" },
  { id: "effect", name: "Anlass (Konfetti, Feuerwerk, Herzen …)", short: "Anlass", icon: "sparkle" },
  { id: "control", name: "Taste (blättern, anhalten, Seite holen)", short: "Taste", icon: "forward" },
];

/** Für Tasten ohne Bedeutung: Ton, Ruhezeit, „auch nachts“ (eine Taste wirkt immer) */
const NOT_FOR_CONTROL = ["at_night", "sound", "sound_repeat", "sound_interval", "volume", "quiet.after", "quiet.before", "quiet_action"];

/** Musik-Banner (Karte oder Mini-Karte) – nicht das Vollbild */
const banner = (v: Record<string, any>) => v.kind === "media" && v.style !== "fullscreen";

/** Cover füllt beim Liedwechsel den Bildschirm */
const coverFull = (v: Record<string, any>) => v.kind === "media" && (v.style === "fullscreen" || (v.style === "mini" && !!v.mini_full));

const corners: [string | undefined, string][] = [
  [undefined, "unten rechts"],
  ["bottom-left", "unten links"],
  ["top-right", "oben rechts"],
  ["top-left", "oben links"],
];

const titled = (v: Record<string, any>) => ["alarm", "live", "info"].includes(v.kind);

const is = (...kinds: string[]) => (v: Record<string, any>) => kinds.includes(v.kind);

/** Mehrere Displays: wo ein Moment erscheint (auch für Benachrichtigungen) */
export const TARGET_FIELDS: Field[] = [
  {
    key: "target",
    label: "Auf mehreren Displays",
    type: "select",
    options: [
      [undefined, "überall gleichzeitig"],
      ["present", "nur wo gerade jemand ist"],
      ["wave", "nacheinander durchs Haus"],
    ],
    help: "„Nur wo jemand ist“ fragt die Anwesenheit der Displays (Technik → Anwesenheit und Helligkeit). Ist nirgends jemand, erscheint es überall. „Nacheinander“ folgt der Reihenfolge der Displays.",
  },
  { key: "wave_delay", label: "Abstand zwischen den Displays (s)", type: "number", min: 1, max: 30, placeholder: "6", when: (v) => v.target === "wave", help: "Höchstens 55 s insgesamt – danach erscheinen die übrigen gleichzeitig." },
];

export const eventFields = (config: AmbiframeConfig): Field[] =>
  EVENT_FIELDS(config).map((f) => (NOT_FOR_CONTROL.includes(f.key) ? { ...f, when: (v: Record<string, any>) => v.kind !== "control" && (f.when?.(v) ?? true) } : f));

const EVENT_FIELDS = (config: AmbiframeConfig): Field[] => [
  { key: "name", label: "Name", type: "text" },
  { key: "enabled", label: "Aktiv", type: "boolean", default: true },
  { key: "kind", label: "Darstellung", type: "select", options: EVENT_KINDS.map((k) => [k.id, k.name] as [string, string]) },
  { key: "entity", label: "Auslöser", type: "entity", when: (v) => v.kind !== "media" },
  { key: "entities", label: "Weitere Auslöser", type: "entities", when: is("page"), help: "z. B. mehrere Bewegungsmelder – einer genügt" },
  { key: "entities", label: "Player", type: "entities", domains: ["media_player"], when: is("media"), help: "Gruppen zeigen jedes Lied nur einmal" },
  { key: "from", label: "Nur wenn es vorher so stand", type: "text", placeholder: "beliebig", when: (v) => v.kind !== "media" },
  {
    key: "to",
    label: "Meldet sich bei",
    type: "text",
    placeholder: "on",
    suggestions: [
      ["on", "an, offen oder erkannt"],
      ["off", "aus, zu oder vorbei"],
      ["*", "jede Änderung (Klingel, Tasten)"],
    ],
    help: "Leer = wenn es an geht. Ein Stern (*) heißt: bei jeder Änderung.",
    when: (v) => v.kind !== "media",
  },
  {
    key: "event_types",
    label: "Nur diese Ereignistypen",
    type: "multi",
    options: (v, hass) => ((hass?.states[v.entity]?.attributes.event_types as string[] | undefined) ?? []).map((t) => [t, t] as [string, string]),
    help: "Keiner gewählt = alle",
    when: (v) => v.to === "*" && String(v.entity ?? "").startsWith("event."),
  },
  {
    key: "action",
    label: "Aktion",
    type: "select",
    options: [
      [undefined, "nächste Seite"],
      ["prev", "vorherige Seite"],
      ["pause", "anhalten / weiter"],
      ["page", "zu einer Seite springen"],
    ],
    when: is("control"),
    help: "Z. B. ein Drehrad oder Wandtaster (Meldet sich bei: *) – je Aktion ein eigener Moment mit „Nur diese Ereignistypen“.",
  },
  { key: "page", label: "Seite", type: "select", options: [[undefined, "– wählen –"], ...config.pages.map((p) => [p.id, p.name] as [string, string])], when: (v) => v.kind === "page" || (v.kind === "control" && v.action === "page") },
  {
    key: "style",
    label: "Cover",
    type: "select",
    options: [
      [undefined, "Karte unten rechts (kurz beim Liedwechsel)"],
      ["fullscreen", "Vollbild (kurz beim Liedwechsel)"],
      ["mini", "Mini-Karte – bleibt, solange etwas läuft"],
    ],
    when: is("media"),
  },
  {
    key: "mini_duration",
    label: "Ausblenden nach (s)",
    type: "number",
    min: 5,
    placeholder: "dauerhaft",
    when: (v) => v.kind === "media" && v.style === "mini",
    help: "Je Titel: nach so vielen Sekunden ausblenden, beim nächsten Titel wieder zeigen. Leer = solange etwas läuft.",
  },
  {
    key: "mini_paused",
    label: "Nach Pause noch (s)",
    type: "number",
    min: 0,
    placeholder: "120",
    when: (v) => v.kind === "media" && v.style === "mini",
    help: "0 = bei Pause sofort ausblenden",
  },
  {
    key: "mini_position",
    label: "Ecke",
    type: "select",
    options: [
      [undefined, "unten rechts"],
      ["bottom-left", "unten links"],
      ["top-right", "oben rechts"],
      ["top-left", "oben links"],
    ],
    when: banner,
  },
  {
    key: "mini_size",
    label: "Größe",
    type: "select",
    options: [
      ["small", "klein"],
      [undefined, "normal"],
      ["large", "groß"],
    ],
    when: banner,
  },
  { key: "mini_cover", label: "Cover zeigen", type: "boolean", default: true, when: banner },
  { key: "mini_progress", label: "Fortschritt zeigen", type: "boolean", default: true, when: banner },
  {
    key: "mini_background",
    label: "Hintergrund",
    type: "select",
    options: [
      [undefined, "Karte"],
      ["none", "ohne (nur Text und Cover)"],
    ],
    when: banner,
  },
  {
    key: "mini_layout",
    label: "Form",
    type: "select",
    options: [
      [undefined, "Karte – Cover links, Text rechts"],
      ["bar", "Leiste über die ganze Breite"],
      ["cover", "Großes Cover, Text darunter"],
      ["pill", "Mini – eine Zeile mit rundem Cover"],
    ],
    when: banner,
  },
  {
    key: "mini_full",
    label: "Zusätzlich Vollbild beim Liedwechsel",
    type: "boolean",
    when: (v) => v.kind === "media" && v.style === "mini",
    help: "Bei jedem neuen Lied kurz das Cover über den ganzen Bildschirm, danach wieder die gewählte Form",
  },
  { key: "cover_style", label: "Cover im Vollbild", type: "select", options: [[undefined, "Cover links, Text rechts"], ...COVER_STYLES], when: coverFull },
  { key: "cover_next", label: "Nächster Titel", type: "select", options: NEXT_TRACK, when: coverFull, help: NEXT_HELP },
  {
    key: "interval",
    label: "Zwischendurch alle (min)",
    type: "number",
    min: 0,
    when: (v) => v.kind === "media" && (v.style !== "mini" || !!v.mini_full),
    help: "Während der Wiedergabe erneut zeigen; leer oder 0 = nur beim Liedwechsel",
  },
  { key: "camera", label: "Kamera", type: "entity", domains: ["camera"], when: is("alarm", "live") },
  {
    key: "camera_hd",
    label: "Kamera in groß",
    type: "entity",
    domains: ["camera"],
    when: (v) => is("alarm", "live")(v) && !!v.camera,
    help: "Leer = wie oben. Tipp: oben den Stream in Standardauflösung, hier den in Hochauflösung – das Bild startet schneller. Bei der Klingel erscheint dafür ein HD-Knopf.",
  },
  {
    key: "kids",
    label: "Auch im Kinder-Modus",
    type: "select",
    options: [
      [undefined, "Standard (Kamera-Momente nicht)"],
      [true, "ja"],
      [false, "nein"],
    ],
  },
  {
    key: "reply_select",
    label: "Schnellantworten",
    type: "entity",
    domains: "select input_select".split(" "), // als Text: die Übersetzungsprüfung hielte ["a", "b"] für eine Beschriftung
    when: is("alarm"),
    help: "Jede Option wird ein Knopf im Klingel-Bild – z. B. Reolink „Schnellantwort-Nachricht abspielen“ (Nachrichten in der Reolink-App aufnehmen).",
  },
  {
    key: "answers",
    label: "Knöpfe an der Tür",
    type: "list",
    when: is("alarm"),
    addLabel: "Knopf hinzufügen",
    itemLabel: (it) => it.name || it.perform || it.entity || t("Knopf"),
    newItem: () => ({ action: "toggle" }),
    fields: [{ key: "name", label: "Name", type: "text", placeholder: "z. B. Tür öffnen" }, { key: "icon", label: "Symbol", type: "text", placeholder: "mdi:door-open" }, ...ACTION_FIELDS],
    help: "Erscheinen unten im Klingel-Bild. Antippen führt die Aktion aus und hält das Bild offen. Für den Türöffner „Vorher nachfragen“ einschalten.",
  },
  {
    key: "answers",
    label: "Knöpfe am Hinweis",
    type: "list",
    when: is("info"),
    max: 2,
    addLabel: "Knopf hinzufügen",
    itemLabel: (it) => it.name || it.perform || it.entity || t("Knopf"),
    newItem: () => ({ action: "perform" }),
    fields: [{ key: "name", label: "Name", type: "text", placeholder: "z. B. Markise einfahren" }, { key: "icon", label: "Symbol", type: "text", placeholder: "mdi:awning-outline" }, ...ACTION_FIELDS],
    help: "Was man jetzt gleich tun möchte, höchstens zwei. Antippen führt es aus und erledigt den Hinweis. Fehlt bei „Nur ansehen“, im Kinder-Modus und am Fernseher.",
  },
  { key: "guest_answers", label: "Knöpfe auch für Gäste", type: "boolean", when: (v) => v.kind === "info" && !!v.answers?.length, help: "Sonst fehlen sie, solange der Gäste-Modus an ist." },
  { key: "guest_answers", label: "Knöpfe auch für Gäste", type: "boolean", default: true, when: (v) => v.kind === "alarm" && !!(v.answers?.length || v.reply_select), help: "Sonst fehlen sie, solange der Gäste-Modus an ist." },
  {
    key: "effect",
    label: "Animation",
    type: "select",
    options: [
      [undefined, "Konfetti"],
      ["fireworks", "Feuerwerk"],
      ["hearts", "Herzen"],
      ["glitter", "Glitzer"],
    ],
    when: is("effect"),
    help: "Z. B. Auslöser calendar.geburtstage (zu „on“) für Konfetti am Geburtstag",
  },
  { key: "title", label: "Titel", type: "text", when: (v) => titled(v) || v.kind === "effect", placeholder: "z. B. Alles Gute!" },
  { key: "where", label: "Ort / Zusatz", type: "text", when: (v) => titled(v) || v.kind === "effect" },
  { key: "duration", label: "Dauer (s)", type: "number", min: 3, placeholder: "30", when: is("effect") },
  { key: "where", label: "Raum", type: "text", when: is("media"), placeholder: "Name des Players" },
  { key: "icon", label: "Icon", type: "icon", when: titled },
  { key: "text", label: "Text aus Entität", type: "entity", when: titled, help: "z. B. KI-Beschreibung oder Warn-Überschrift" },
  { key: "text_attribute", label: "… aus Attribut", type: "text", when: (v) => titled(v) && !!v.text },
  { key: "cost", label: "Kosten-Sensor", type: "entity", domains: ["sensor"], when: is("info") },
  {
    key: "reminder",
    label: "Erinnerung oben rechts",
    type: "select",
    options: [
      [undefined, "bleibt, bis man sie antippt"],
      ["off", "keine Erinnerung"],
      [15, "15 Minuten"],
      [30, "30 Minuten"],
      [60, "1 Stunde"],
      [120, "2 Stunden"],
      [240, "4 Stunden"],
      [480, "8 Stunden"],
      [1440, "1 Tag"],
    ],
    when: is("info"),
    help: "Nach dem Hinweis bleibt eine kleine Erinnerung oben rechts – dauerhaft, eine Weile oder gar nicht.",
  },
  { key: "chip", label: "Erinnerungstext", type: "text", when: (v) => v.kind === "info" && v.reminder !== "off" },
  { key: "later", label: "„Später erinnern“ anbieten", type: "boolean", default: true, when: is("info"), help: "Knöpfe am Hinweis: in 10 Minuten, in einer Stunde, heute Abend – der Hinweis kommt dann auf diesem Display wieder." },
  {
    key: "reminder_clear",
    label: "Weg, wenn das Gerät wieder startet",
    type: "boolean",
    default: true,
    when: (v) => v.kind === "info" && v.reminder !== "off" && !!v.from,
    help: "Z. B. die Waschmaschine läuft wieder an – dann ist die alte Erinnerung erledigt.",
  },
  { key: "duration", label: "Dauer (s)", type: "number", min: 3, placeholder: "30", when: is("live") },
  { key: "open_full", label: "Gleich im Vollbild", type: "boolean", when: is("live"), help: "Statt klein in der Ecke sofort die ganze Fläche" },
  { key: "both_full", label: "Zwei Kameras gleichzeitig: Vollbild", type: "boolean", when: (v) => v.kind === "live" && !v.open_full, help: "Melden zwei Kameras zugleich Bewegung, beide Streams bildschirmfüllend nebeneinander" },
  {
    key: "pip_tap",
    label: "Antippen",
    type: "select",
    options: [
      [undefined, "Kamera im Vollbild"],
      ["close", "schließen"],
    ],
    when: (v) => v.kind === "live" && !v.open_full,
  },
  {
    key: "full_duration",
    label: "Vollbild endet nach (s)",
    type: "number",
    min: 0,
    placeholder: "erst beim Schließen",
    when: is("live"),
    help: "Leer oder 0 = läuft, bis man sie antippt. Danach zurück zu Ambiframe.",
  },
  { key: "pip_position", label: "Ecke", type: "select", options: corners, when: (v) => v.kind === "live" && !v.open_full },
  { key: "pip_size", label: "Größe", type: "select", options: [["small", "klein"], [undefined, "normal"], ["large", "groß"]], when: (v) => v.kind === "live" && !v.open_full },
  {
    key: "pip_layout",
    label: "Form",
    type: "select",
    options: [
      [undefined, "Bild mit Text darunter"],
      ["video", "nur Bild, Titel darauf"],
    ],
    when: (v) => v.kind === "live" && !v.open_full,
  },
  { key: "pip_snooze", label: "Knöpfe „ausblenden“", type: "boolean", default: true, when: is("live") },
  {
    key: "info_layout",
    label: "Auftritt",
    type: "select",
    options: [[undefined, "wie alle Momente"], ...INFO_LOOK_OPTIONS],
    when: is("info"),
    help: "Leise lässt die Seite sichtbar und bedienbar. Groß zeigt etwa 12 Sekunden lang eine Zeichnung und wird dann zur kleinen Erinnerung. Dringend bleibt, bis jemand reagiert.",
  },
  {
    key: "info_layout",
    label: "Auftritt",
    type: "select",
    options: [
      [undefined, "passend zum Anlass"],
      ["stage", "groß, in den Farben des Stils"],
      ["urgent", "dringend – ganze Fläche in Warnfarbe"],
      ["card", "klassisch (mit Ringen)"],
    ],
    when: is("alarm"),
    help: "Passend zum Anlass: Klingeln kommt ruhig, alles andere in der Warnfarbe. Dringendes bleibt, bis jemand reagiert, höchstens 10 Minuten, danach als Erinnerung.",
  },
  {
    key: "art",
    label: "Zeichnung",
    type: "select",
    pictures: "moment",
    options: [[undefined, "passend zum Titel"], ["icon", "das Symbol, groß im Ring"], ["none", "keine"], ...Object.entries(MOTIFS).map(([id, m]) => [id, m.name] as [string, string])],
    when: (v) => ["info", "alarm", "effect"].includes(v.kind) && v.info_layout !== "card" && !v.image,
    help: "Fenster, Tür, Garage, Licht und Ähnliches zeigen den echten Zustand: Geht es zu, schließt sich auch die Zeichnung.",
  },
  { key: "duration", label: "Dauer (s)", type: "number", min: 3, placeholder: "passend zum Auftritt", when: is("info"), help: "Leer: leise 20, groß 12 (länger bei viel Text), dringend bis zur Reaktion." },
  { key: "duration", label: "Dauer (s)", type: "number", min: 3, placeholder: "12 / Vollbild 15", when: is("media") },
  { key: "duration", label: "Mindestens (s)", type: "number", min: 3, placeholder: "60", when: is("page"), help: "Ab dem letzten Auslösen; solange ein Melder an ist, bleibt die Seite ohnehin." },
  { key: "max", label: "Höchstens (s)", type: "number", min: 3, placeholder: "passend zum Auftritt", when: is("alarm") },
  { key: "max", label: "Höchstens (s)", type: "number", min: 3, placeholder: "600", when: is("page"), help: "Obergrenze, auch wenn ein Melder dauerhaft an bleibt." },
  { key: "hold_after", label: "Nachlauf (s)", type: "number", min: 0, when: is("alarm", "page"), help: "So lange bleibt die Anzeige, nachdem der Auslöser wieder aus ist." },
  { key: "cooldown", label: "Abklingzeit (s)", type: "number", min: 0, when: is("live"), help: "Danach erst wieder zeigen – gegen Dauerfeuer." },
  { key: "cooldown", label: "Abklingzeit (s)", type: "number", min: 0, when: is("page"), help: "Nach dem Ende so lange nicht erneut zeigen." },
  { key: "at_night", label: "Auch nachts", type: "boolean", when: (v) => v.kind !== "alarm" },
  { key: "at_night", label: "Auch nachts", type: "boolean", default: true, when: is("alarm") },
  {
    key: "sound",
    label: "Ton",
    type: "text",
    placeholder: "kein Ton",
    // Eigene Töne aus der Tonbibliothek zuerst, dann die mitgelieferten
    suggestions: [...(config.sounds ?? []).map((s) => [s.id, `${s.name} · ${t("eigener Ton")}`] as [string, string]), ...SOUNDS],
    help: "Klick ins Feld für eigene und mitgelieferte Töne – oder ein Link (/local/ton.mp3, media-source://media_source/local/ton.mp3). Eigene Töne legst du im Studio unter den Momenten bei „Eigene Töne“ an.",
    when: (v) => v.kind !== "media",
  },
  {
    key: "sound_repeat",
    label: "Wiederholen",
    type: "select",
    options: [
      [undefined, "einmal (der Ton „Alarm“ beim Vollbild bis angetippt)"],
      ["once", "einmal"],
      [2, "2 ×"],
      [3, "3 ×"],
      [5, "5 ×"],
      [10, "10 ×"],
      ["loop", "bis angetippt bzw. geschlossen (höchstens 2 min)"],
    ],
    when: (v) => !!v.sound && v.kind !== "media",
  },
  {
    key: "sound_interval",
    label: "Abstand (s)",
    type: "number",
    min: 1,
    max: 60,
    step: 0.5,
    placeholder: "4",
    when: (v) => !!v.sound && v.kind !== "media" && !!v.sound_repeat && v.sound_repeat !== "once",
  },
  { key: "volume", label: "Lautstärke (%)", type: "number", min: 5, max: 100, placeholder: "70", when: (v) => !!v.sound && v.kind !== "media", help: "Nur im Browser – Fully nutzt die Medienlautstärke des Tablets." },
  { key: "quiet.after", label: "Ruhezeit ab", type: "text", placeholder: "22:00", help: "Nur für diesen Moment – zusätzlich zur Ruhezeit des Displays (Technik → Töne)." },
  { key: "quiet.before", label: "Ruhezeit bis", type: "text", placeholder: "07:00" },
  {
    key: "quiet_action",
    label: "In der Ruhezeit",
    type: "select",
    options: [
      [undefined, "ohne Ton zeigen"],
      ["skip", "gar nicht zeigen"],
    ],
    when: (v) => !!(v.quiet?.after || v.quiet?.before),
  },
  { key: "only_home", label: "Nur wenn jemand zu Hause ist", type: "boolean", help: "Mindestens eine Person (person.*) ist „home“." },
  ...TARGET_FIELDS,
  { key: "show_if", label: "Nur wenn außerdem …", type: "conditions" },
  { key: "history", label: "In den Mitteilungen", type: "boolean", default: true, help: "Aus für häufige Meldungen wie Bewegung. Wiederholungen innerhalb von 15 Minuten sind ohnehin eine Zeile." },
];
