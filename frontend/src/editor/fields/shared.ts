// Bausteine, die mehrere Feldlisten brauchen: Auswahllisten, Farbe, Laufband, Aktionen beim Antippen
import { SCENES } from "../../scenes";
import { FONTS } from "../../fonts";
import { t } from "../../i18n";
import type { Hass, PlaceholderSource } from "../../types";
import { type Field, formContext } from "../form";

export const COLOR: Field = {
  key: "color",
  label: "Farbe",
  type: "select",
  options: [
    [undefined, "Standard"],
    ["ink", "Hell / Tinte"],
    ["muted", "Gedämpft"],
    ["faint", "Leise"],
    ["accent", "Akzent (Gold)"],
  ],
};

/** Zwischenüberschriften für lange Listen: Überschrift → Schlüssel mit Leerzeichen getrennt (oder ihr Anfang vor dem Punkt) */
export const grouped = (groups: Record<string, string>, fields: Field[]): Field[] =>
  fields.map((f) => {
    const group = Object.keys(groups).find((g) => groups[g].split(" ").some((k) => f.key === k || f.key.startsWith(`${k}.`)));
    return group ? { ...f, group } : f;
  });

export const LABEL: Field = { key: "label", label: "Überschrift", type: "text" };

/** Gezeichnete Szenen einer Kachel (widgets/scenes.ts) */
/** Große Musik-Ansichten (Kachel und Vollbild beim Liedwechsel) */
export const COVER_STYLES: [string, string][] = [
  ["full", "Großes Cover in der Mitte"],
  ["blend", "Cover fließt in den Hintergrund"],
  ["vinyl", "Schallplatte gleitet aus der Hülle"],
  ["stage", "Bühne – das nächste Cover wartet dahinter"],
  ["stage_blend", "Bühne – ohne nächsten Titel fließt das Cover in den Hintergrund"],
];

export const NEXT_TRACK: [string | undefined, string][] = [
  [undefined, "zeigen, wenn bekannt"],
  ["end", "erst in der letzten halben Minute"],
  ["off", "nicht zeigen"],
];

export const NEXT_HELP = "Kommt aus der Warteschlange von Music Assistant – auch wenn du hier den Sonos- oder AirPlay-Player gewählt hast. Bei Radio gibt es keinen.";

export const animate = (on: [undefined, string]): Field => ({
  key: "animate",
  label: "Bewegte Bilder",
  type: "select",
  options: [on, [false, "aus – ruhige Bilder"]],
  help: "Steht still: nachts, auf E-Ink, bei „weniger Bewegung“ und wenn unter Design „Solange eine Seite steht“ aus ist.",
});

export const TONE: Field = {
  key: "color",
  label: "Farbe",
  type: "select",
  options: [
    [undefined, "automatisch"],
    ["accent", "Akzent"],
    ["cold", "Kühl (blau)"],
    ["good", "Gut (grün)"],
    ["alert", "Warnung (rot)"],
    ["ink", "Hell / Tinte"],
    ["muted", "Gedämpft"],
  ],
};

/** Form der Darstellung (widgets/forms.ts) – ohne Angabe die des Stils */
export const formField = (forms: [string, string][], when?: Field["when"]): Field => ({
  key: "form",
  label: "Form",
  type: "select",
  options: [[undefined, "wie der Stil"], ...forms],
  help: "Jeder Stil zeichnet diese Werte auf seine Art. Hier lässt sich eine andere Form wählen; kleine Kacheln bleiben schlicht.",
  when,
});

/** „Darstellung nach Größe“: automatisch nach Kachelgröße oder fest – ausführlich nur, wo die Kachel mehr zeigen kann */
export const densityField = (full: boolean, when?: Field["when"]): Field => ({
  key: "density",
  label: "Darstellung nach Größe",
  type: "select",
  options: [
    [undefined, "automatisch (Standard)"],
    ["compact", "kompakt"],
    ["normal", "normal"],
    ...(full ? ([["full", "ausführlich"]] as [string, string][]) : []),
  ],
  help: "Automatisch: kleine Kacheln zeigen nur das Wesentliche, große mehr.",
  when,
});

export const FRAME: Field = { key: "style", label: "Rahmen", type: "select", options: [[undefined, "Schlicht"], ["card", "Karte"]] };

/** Dashboards aus der Seitenleiste von HA, als [Adresse, Name] */
export const dashboardsOf = (hass?: Hass): [string, string][] =>
  Object.values(hass?.panels ?? {})
    .filter((p) => p.component_name === "lovelace")
    .map((p) => [`/${p.url_path}`, p.title || (p.url_path === "lovelace" ? t("Übersicht") : p.url_path)] as [string, string])
    .sort((a, b) => a[1].localeCompare(b[1]));

/** Ziel beim Verlassen: Standard-Dashboard von HA, alle Dashboards – und eine eigene Adresse, falls eingetragen */
export const dashboardOptions = (current?: string, dashboards = formContext.dashboards): [string | undefined, string][] => {
  const list: [string | undefined, string][] = [["/", "Standard-Dashboard von Home Assistant"], ...dashboards];
  if (current && !list.some(([v]) => v === current)) list.push([current, current]);
  return list;
};

/** Dashboard gleich im Bearbeiten-Modus von HA; das Standard-Dashboard leitet HA weiter, dort hilft der Stift oben rechts */
export const dashboardEdit = (path?: string): { href: string; text: string } | undefined =>
  !path || path === "/"
    ? { href: "/", text: "In Home Assistant öffnen – dort der Stift oben rechts" }
    : /^\/(?!\/)/.test(path)
      ? { href: `${path}${path.includes("?") ? "&" : "?"}edit=1`, text: "In Home Assistant bearbeiten" }
      : undefined;

/** Nachrichten-Kachel und Nachrichten-Laufband */
export const MUTE: Field = {
  key: "mute",
  label: "Themen ausblenden",
  type: "text",
  placeholder: "Fußball, Promi",
  help: "Wörter mit Komma trennen. Kommt eins davon in Schlagzeile oder Anriss vor, erscheint die Meldung nicht. Es zählt der Wortanfang: „Fußball“ trifft auch „Fußballspiel“. Bis drei Buchstaben zählt nur das ganze Wort.",
};

export const THUMB: Field = { key: "thumb", label: "Kleines Bild davor", type: "boolean", help: "Das Bild der Meldung, sofern die Quelle eins mitliefert." };

export const AGE: Field = { key: "age", label: "Alter der Meldung", type: "boolean", help: "Dahinter steht zum Beispiel „vor 12 min“." };

/** Laufbänder (Nachrichten-Kachel, Nachrichten-Laufband, Laufband für Zuhause): durchlaufen oder nacheinander einblenden */
export const FLOW: Field = {
  key: "flow",
  label: "Ablauf",
  type: "select",
  options: [[undefined, "Läuft durch"], ["fade", "Nacheinander einblenden"]],
  help: "Nacheinander: Immer nur eine Zeile, sie steht ruhig in der Mitte und blendet dann weich zur nächsten über. So laufen Nachrichten auch am Fernseher.",
};

export const FLOW_SECS: Field = {
  key: "interval",
  label: "Wechsel nach (s)",
  type: "number",
  min: 3,
  max: 120,
  placeholder: "8",
  help: "Passt eine Zeile nicht ganz ins Band, gleitet sie nach einer Lesepause einmal bis zum Ende und bleibt so lange stehen.",
};

export const BIG_VIEW: Field = { key: "big_view", label: "Großansicht beim Antippen", type: "boolean", default: true, help: "Wirkt, wenn das Display es erlaubt (Gerät → Was darf man hier?). Eine eigene Aktion beim Antippen geht vor." };

/** Kacheln, die sich nur beim Bedienen öffnen */
export const CONTROL_VIEW: Field = { ...BIG_VIEW, help: "Wirkt, wenn das Display auf „Bedienen“ steht (Gerät → Was darf man hier?). Eine eigene Aktion beim Antippen geht vor." };

/** Aktion beim Antippen / langen Drücken eines Widgets */
export const ACTION_FIELDS: Field[] = [
  {
    key: "action",
    label: "Aktion",
    type: "select",
    options: [
      [undefined, "keine"],
      ["toggle", "Ein/aus schalten"],
      ["more_info", "Details (HA-Dialog)"],
      ["perform", "Aktion/Skript ausführen"],
      ["page", "Seite zeigen"],
      ["popup", "Pop-up mit HA-Karte"],
      ["pause", "Wiedergabe anhalten/fortsetzen"],
      ["dashboard", "HA-Dashboard öffnen"],
    ],
  },
  { key: "entity", label: "Entität", type: "entity", when: (v) => ["toggle", "more_info"].includes(v.action) },
  {
    key: "perform",
    label: "Aktion (domain.dienst)",
    type: "text",
    placeholder: "script.turn_on",
    suggestions: [
      ["script.turn_on", "Skript starten"],
      ["scene.turn_on", "Szene aktivieren"],
      ["light.toggle", "Licht umschalten"],
      ["light.turn_off", "Licht aus"],
      ["cover.close_cover", "Rollladen schließen / Markise einfahren"],
      ["cover.open_cover", "Rollladen öffnen / Markise ausfahren"],
      ["cover.toggle", "Rollladen/Tor umschalten"],
      ["vacuum.start", "Sauger starten"],
      ["vacuum.return_to_base", "Sauger zur Station"],
      ["media_player.media_play_pause", "Wiedergabe/Pause"],
      ["input_boolean.toggle", "Helfer umschalten"],
    ],
    when: (v) => v.action === "perform",
  },
  { key: "entity", label: "Ziel-Entität", type: "entity", when: (v) => v.action === "perform" },
  { key: "data", label: "Daten (YAML, optional)", type: "yaml", when: (v) => v.action === "perform" },
  { key: "page", label: "Seite", type: "select", options: () => formContext.pages, when: (v) => v.action === "page" },
  { key: "title", label: "Titel", type: "text", when: (v) => v.action === "popup" },
  { key: "card", label: "Karte (YAML)", type: "yaml", help: "z. B. type: entities, entities: [light.kueche]", when: (v) => v.action === "popup" },
  { key: "timeout", label: "Schließt nach (s)", type: "number", min: 5, max: 600, placeholder: "30", when: (v) => v.action === "popup" },
  {
    key: "confirm",
    label: "Vorher nachfragen",
    type: "boolean",
    help: "Für Tor, Türschloss & Co.",
    when: (v) => ["toggle", "perform"].includes(v.action),
  },
];

export const FONT_OPTIONS: [string | undefined, string][] = [
  [undefined, "Schrift des Stils"],
  ...FONTS.map((f) => [f.id, `${f.name} · ${f.kind === "serif" ? "Serife" : "ohne Serife"}`] as [string, string]),
];

export const MODE_OPTIONS: [string | undefined, string][] = [
  ["auto", "Automatisch – hell bei Tag, dunkel nach Sonnenuntergang"],
  ["light", "Immer hell"],
  ["dark", "Immer dunkel"],
];

export const AMBIENT_OPTIONS: [string, string][] = [
  ["signature", "Signatur des Stils"],
  ["scene", "Bewegtes Bild, passend zum Stil"],
  ["none", "Aus"],
  ["particles", "Schwebende Partikel"],
  ["glitter", "Glitzer"],
  ["flow", "Fließender Verlauf"],
  ["hue", "Farbwechsel"],
  ["aurora", "Polarlicht"],
  ["bokeh", "Lichtschimmer"],
  ["mist", "Nebel"],
  ["lava", "Lavalampe"],
  ["waves", "Wellen"],
  ["fire", "Kaminfeuer"],
  ...Object.entries(SCENES).map(([id, [name]]): [string, string] => [id, name]),
];

export const MOTION_STYLE_OPTIONS: [string, string][] = [
  ["soft", "Ruhig – wachsen, einzeichnen, hochzählen"],
  ["spring", "Federnd – mit leichtem Nachschwingen"],
  ["fade", "Einblenden – nur sanft erscheinen"],
  ["off", "Aus"],
];

export const MOTION_STRENGTH_OPTIONS: [string, string][] = [
  ["subtle", "dezent – kurzer Weg"],
  ["normal", "normal"],
  ["strong", "kräftig – voller Weg, Karten steigen weiter auf"],
  ["stage", "Bühne – großer Auftritt aus der Tiefe"],
];

export const MOTION_STAGGER_OPTIONS: [string, string][] = [
  ["off", "aus – alle zugleich"],
  ["soft", "sanft"],
  ["strong", "deutlich"],
];

export const MOTION_IDLE_OPTIONS: [string, string][] = [
  ["live", "Lebendig – leise, passend zum Stil"],
  ["breathe", "Atmen – Kacheln leuchten nach 90 Sekunden ganz langsam"],
  ["off", "Stillstehen"],
];

export const isMoving = (v: Record<string, any>) => v.design?.chart_motion !== "off";

export const TRANSITION_OPTIONS: [string, string][] = [
  ["fade", "Überblenden"],
  ["blur", "Weich (Unschärfe)"],
  ["slide", "Schieben"],
  ["zoom", "Zoom"],
  ["cube", "Würfel (3D)"],
  ["flip", "Umdrehen (3D)"],
  ["page", "Blättern"],
  ["curtain", "Vorhang"],
  ["circle", "Kreis aus der Mitte"],
  ["rise", "Aufsteigen (Karten nacheinander)"],
  ["morph", "Verwandeln (gleiche Kacheln gleiten an ihren neuen Platz)"],
  ["depth", "Tiefe (alt tritt zurück, neu kommt nach vorn)"],
  ["light", "Lichtkante (weicher Schein deckt auf)"],
  ["cascade", "Kaskade (Karten kommen einzeln)"],
  ["random", "Zufällig – jedes Mal anders"],
];

/** Platzhalter-Bilder, solange keine eigenen Fotos da sind */
export const PLACEHOLDER_OPTIONS: [PlaceholderSource, string][] = [
  ["samples", "Beispielfotos (ab Werk, auch offline)"],
  ["wikimedia", "Wikimedia – Bild des Tages"],
  ["art", "Kunst – gemeinfreie Gemälde"],
  ["nasa", "Weltall – NASA"],
  ["picsum", "Zufallsfotos – Lorem Picsum"],
  ["bing", "Bing – Bild des Tages"],
  ["none", "keine"],
];
