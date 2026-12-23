// Was der Editor pro Widget, Seite, Ereignis und Display anzeigt – plus Vorlagen für neue Elemente
import { t } from "../i18n";
import { FONTS } from "../fonts";
import { PALETTES, THEMES } from "../styles";
import { WEBCAM_PRESETS } from "../widgets/media";
import { NEWS_PRESETS, defaultFeeds } from "../widgets/news";
import { PIXEL_ICONS } from "../widgets/pixel";
import type { EventConfig, Hass, PageConfig, AmbiframeConfig, PlaceholderSource, WidgetConfig } from "../types";
import { SOUNDS } from "../sound";
import { formContext, type Field } from "./form";

const COLOR: Field = {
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
const LABEL: Field = { key: "label", label: "Überschrift", type: "text" };
/** Gezeichnete Szenen einer Kachel (widgets/scenes.ts) */
const animate = (on: [undefined, string]): Field => ({
  key: "animate",
  label: "Bewegte Bilder",
  type: "select",
  options: [on, [false, "aus – ruhige Bilder"]],
  help: "Steht still: nachts, auf E-Ink, bei „weniger Bewegung“ und wenn unter Design „Solange eine Seite steht“ aus ist.",
});
const TONE: Field = {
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
/** „Darstellung nach Größe“: automatisch nach Kachelgröße oder fest – ausführlich nur, wo die Kachel mehr zeigen kann */
const densityField = (full: boolean, when?: Field["when"]): Field => ({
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
const FRAME: Field = { key: "style", label: "Rahmen", type: "select", options: [[undefined, "Schlicht"], ["card", "Karte"]] };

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

export const WIDGET_FIELDS: Record<string, Field[]> = {
  clock: [
    { key: "size", label: "Größe", type: "select", options: [[undefined, "füllt das Feld"], ["small", "klein (Kopfzeile)"]] },
    { key: "font", label: "Schrift", type: "select", options: [[undefined, "Stil-Schrift"], ["sans", "Schlicht"]] },
    { key: "seconds", label: "Sekunden", type: "boolean" },
    { key: "style", label: "Darstellung", type: "select", options: [[undefined, "wie der Stil"], ["flap", "Fallblatt"], ["plain", "Ziffern"]] },
    COLOR,
  ],
  date: [
    { key: "style", label: "Darstellung", type: "select", options: [[undefined, "Zeile"], ["card", "Karte"]] },
    { key: "format", label: "Format", type: "select", options: [[undefined, "Montag, 12. Oktober"], ["short", "Mo., 12. Okt."]] },
    { key: "size", label: "Schriftgröße", type: "number", min: 10, max: 120, placeholder: "26" },
    COLOR,
  ],
  dayclock: [
    { key: "date", label: "Datum", type: "select", options: [[undefined, "mit Datum"], [false, "ohne Datum"]] },
    { key: "time", label: "Uhrzeit klein dazu", type: "boolean" },
    COLOR,
  ],
  text: [
    {
      key: "text",
      label: "Text",
      type: "textarea",
      help: "Darf Vorlagen enthalten, z. B. {{ states('sensor.aussen') }} °C – wird live aktualisiert.",
    },
    { key: "markdown", label: "Formatierung (Markdown)", type: "boolean", help: "# Titel, - Liste, **fett**, *Akzent*, [mdi:icon], --- Linie" },
    { key: "typewriter", label: "Schreibmaschine", type: "boolean", help: "Text erscheint Zeichen für Zeichen, bei jeder Änderung neu", when: (v) => !v.markdown },
    { key: "style", label: "Stil", type: "select", options: [[undefined, "Fließtext"], ["label", "Überschrift klein"], ["title", "Titel"], ["big", "Groß"], ["huge", "Riesig (füllt das Feld)"]] },
    { key: "size", label: "Schriftgröße", type: "number", min: 10, max: 200 },
    { key: "icon", label: "Icon", type: "icon" },
    COLOR,
  ],
  headline: [
    { key: "text", label: "Schlagzeile", type: "textarea", help: "Eine kurze Aussage – darf Vorlagen enthalten, z. B. {{ states('sensor.aussen') }} °C." },
    { key: "subtitle", label: "Zeile darunter", type: "text", help: "Klein unter der Schlagzeile, darf ebenfalls Vorlagen enthalten." },
    { key: "size", label: "Größe", type: "select", options: [[undefined, "groß"], ["huge", "riesig (füllt die Kachel)"]], help: "Höchstens drei Zeilen – die Schrift passt sich der Kachel an." },
    { key: "accent", label: "Schlagzeile in Akzentfarbe", type: "boolean" },
    { key: "icon", label: "Icon", type: "icon" },
  ],
  chart: [
    LABEL,
    {
      key: "entities",
      label: "Entitäten",
      type: "list",
      addLabel: "Entität hinzufügen",
      itemLabel: (it) => it.name || it.entity || "Entität",
      newItem: () => ({}),
      fields: [{ key: "entity", label: "Entität", type: "entity" }, { key: "name", label: "Name", type: "text", placeholder: "automatisch" }, TONE],
    },
    { key: "kind", label: "Darstellung", type: "select", options: [[undefined, "Linie"], ["area", "Fläche"], ["bar", "Balken"]] },
    { key: "hours", label: "Zeitraum (Stunden)", type: "number", min: 1, placeholder: "24", help: "168 = eine Woche, 720 = 30 Tage" },
    { key: "period", label: "Ein Balken je", type: "select", options: [[undefined, "automatisch"], ["hour", "Stunde"], ["day", "Tag"]], when: (v) => v.kind === "bar" },
    { key: "value", label: "Aktuellen Wert zeigen", type: "boolean", default: true, when: (v) => v.kind !== "bar" },
    { key: "min", label: "Achse von", type: "number", placeholder: "automatisch" },
    { key: "max", label: "Achse bis", type: "number", placeholder: "automatisch" },
    { key: "unit", label: "Einheit", type: "text", placeholder: "automatisch" },
    { key: "decimals", label: "Nachkommastellen", type: "number", min: 0, max: 4 },
    FRAME,
  ],
  gauge: [
    { key: "entity", label: "Entität", type: "entity" },
    { key: "attribute", label: "Attribut", type: "text" },
    { key: "name", label: "Name", type: "text", placeholder: "automatisch" },
    { key: "icon", label: "Icon", type: "icon" },
    { key: "kind", label: "Form", type: "select", options: [[undefined, "Ring"], ["half", "Halbkreis"]] },
    { key: "min", label: "Minimum", type: "number", placeholder: "0", advanced: false },
    { key: "max", label: "Maximum", type: "number", placeholder: "100", advanced: false },
    { key: "unit", label: "Einheit", type: "text", placeholder: "automatisch" },
    { key: "decimals", label: "Nachkommastellen", type: "number", min: 0, max: 4 },
    TONE,
    {
      key: "severity",
      label: "Farbe ab Wert",
      type: "list",
      addLabel: "Stufe hinzufügen",
      itemLabel: (it) => t("ab {n}", { n: it.from ?? "?" }),
      newItem: () => ({ from: 0, color: "good" }),
      fields: [{ key: "from", label: "ab Wert", type: "number" }, TONE],
    },
    FRAME,
  ],
  image: [
    {
      key: "url",
      label: "Bild-Link",
      type: "text",
      placeholder: "https://…, /local/bild.jpg oder media-source://…",
      help: "Darf eine Vorlage sein, z. B. /local/{{ states('input_select.motiv') }}.jpg",
    },
    { key: "entity", label: "… oder Bild einer Entität", type: "entity", when: (v) => !v.url, help: "Person, image.*, Kamera, Medienplayer …" },
    { key: "fit", label: "Einpassen", type: "select", options: [[undefined, "Füllen (zuschneiden)"], ["contain", "Ganz zeigen"]] },
    { key: "refresh", label: "Neu laden alle (s)", type: "number", min: 0, placeholder: "nie" },
    { key: "caption", label: "Bildunterschrift", type: "text", help: "Darf eine Vorlage sein." },
    { key: "radius", label: "Eckenradius (px)", type: "number", min: 0, placeholder: "28" },
  ],
  weather: [
    { key: "entity", label: "Wetter", type: "entity", domains: ["weather"] },
    {
      key: "animate",
      label: "Bewegtes Wetter",
      type: "select",
      options: [
        [undefined, "an – Regen fällt, Blitze zucken, Wolken ziehen"],
        [false, "aus – ruhige Symbole"],
      ],
      help: "Die Wettersymbole bewegen sich je nach Wetter (das große Bild auch mit dem Wind). Nie bei still, E-Ink und „weniger Bewegung“.",
    },
    {
      key: "variant",
      label: "Darstellung",
      type: "select",
      options: [
        [undefined, "Jetzt (groß)"],
        ["card", "Karte mit 4 Stunden"],
        ["hourly", "Stunden-Kurve"],
        ["daily", "Nächste Tage"],
        ["rain", "Regen-Vorschau"],
        ["line", "Eine Zeile"],
      ],
    },
    { key: "name", label: "Ortsname", type: "text", when: (v) => v.variant === "card" },
    { key: "hours", label: "Stunden", type: "number", min: 2, max: 48, when: (v) => v.variant === "hourly" || v.variant === "rain" },
    { key: "days", label: "Tage", type: "number", min: 1, max: 7, when: (v) => v.variant === "daily" },
    { key: "rain_sensor", label: "Regensensor", type: "entity", domains: ["binary_sensor"], when: (v) => v.variant === "rain" },
    { key: "threshold", label: "Regen ab %", type: "number", min: 0, max: 100, when: (v) => v.variant === "rain" },
    { ...LABEL, when: (v) => v.variant === "hourly" || v.variant === "daily" },
    densityField(true, (v) => !v.variant),
  ],
  value: [
    { key: "entity", label: "Entität", type: "entity" },
    { key: "attribute", label: "Attribut", type: "text" },
    { key: "name", label: "Name", type: "text" },
    { key: "style", label: "Darstellung", type: "select", options: [[undefined, "Schlicht"], ["card", "Karte"], ["huge", "Riesig (füllt das Feld)"]] },
    densityField(false, (v) => !v.style),
    { ...LABEL, when: (v) => v.style === "card" },
    { key: "icon", label: "Icon", type: "icon" },
    { key: "unit", label: "Einheit", type: "text", placeholder: "automatisch" },
    { key: "decimals", label: "Nachkommastellen", type: "number", min: 0, max: 4 },
    { key: "cold", label: "Kalt unter", type: "number", help: "Wert wird blau, wenn er darunter liegt." },
    {
      key: "sub",
      label: "Unterzeile",
      type: "object",
      when: (v) => v.style === "card",
      fields: [
        { key: "entity", label: "Entität", type: "entity" },
        { key: "suffix", label: "Text danach", type: "text", placeholder: "% Luftfeuchte" },
      ],
    },
    {
      key: "secondary",
      label: "Weitere Werte",
      type: "list",
      when: (v) => v.style === "card",
      addLabel: "Wert",
      itemLabel: (it) => it.name ?? it.entity ?? "Wert",
      fields: [
        { key: "name", label: "Name", type: "text" },
        { key: "entity", label: "Entität", type: "entity" },
        { key: "decimals", label: "Nachkommastellen", type: "number", min: 0, max: 4 },
      ],
    },
    animate([undefined, "an – das Thermometer steigt auf den Wert"]),
  ],
  rooms: [
    densityField(false),
    {
      key: "rooms",
      label: "Räume",
      type: "list",
      addLabel: "Raum",
      itemLabel: (it) => it.name ?? "Raum",
      fields: [
        { key: "name", label: "Name", type: "text" },
        { key: "temperature", label: "Temperatur", type: "entity", domains: ["sensor", "climate"] },
        { key: "humidity", label: "Luftfeuchte", type: "entity", domains: ["sensor"] },
        { key: "climate", label: "Heizung", type: "entity", domains: ["climate"] },
        { key: "windows", label: "Fenster", type: "entities", domains: ["binary_sensor"] },
      ],
    },
    { key: "advice", label: "Luftfeuchte bewerten (lüften, zu trocken)", type: "boolean" },
    { key: "cold", label: "Kalt unter °C", type: "number", placeholder: "16" },
    { key: "warm", label: "Warm über °C", type: "number", placeholder: "26" },
    { key: "columns", label: "Spalten", type: "number", min: 1, max: 6, placeholder: "3" },
    animate([undefined, "an – bei hoher Feuchte perlen Tropfen"]),
  ],
  status: [
    LABEL,
    {
      key: "windows",
      label: "Offene Fenster & Türen",
      type: "autolist",
      autoLabel: "Alle Fenster- und Türsensoren",
      fields: [
        { key: "entity", label: "Sensor", type: "entity", domains: ["binary_sensor"] },
        { key: "name", label: "Name", type: "text" },
        { key: "room", label: "Raum", type: "text" },
      ],
    },
    {
      key: "appliances",
      label: "Laufende Geräte",
      type: "list",
      addLabel: "Gerät",
      itemLabel: (it) => it.name ?? it.entity ?? "Gerät",
      fields: [
        { key: "entity", label: "Läuft-Entität", type: "entity" },
        { key: "name", label: "Name", type: "text" },
        { key: "icon", label: "Icon", type: "icon" },
      ],
    },
    { key: "lights", label: "Lichter an", type: "select", options: [["auto", "zählen"], [undefined, "nicht zeigen"]] },
    { key: "waste", label: "Müllkalender", type: "entity", domains: ["calendar"] },
    { key: "waste_days", label: "Müll zeigen ab Tagen", type: "number", min: 0, max: 7, placeholder: "2" },
    { key: "max", label: "Höchstens Einträge", type: "number", min: 1, max: 10, placeholder: "5" },
    { key: "calm_title", label: "Text wenn alles ruhig", type: "text", placeholder: "Alles ruhig" },
    animate([undefined, "an – Fenster und Türen gehen auf, die Tonne klappert"]),
  ],
  calendar: [
    { key: "entity", label: "Kalender", type: "entity", domains: ["calendar"] },
    { key: "variant", label: "Darstellung", type: "select", options: [[undefined, "Karte"], ["line", "Zeile"]] },
    { key: "waste", label: "Ist Müllkalender", type: "boolean" },
    { key: "days", label: "Nur zeigen bis Tage", type: "number", min: 0 },
    LABEL,
    { key: "icon", label: "Icon", type: "icon" },
    animate([undefined, "an – das Kalenderblatt blättert um, die Tonne rollt an die Straße"]),
  ],
  infoline: [
    {
      key: "items",
      label: "Teile",
      type: "list",
      addLabel: "Teil",
      itemLabel: (it) =>
        it.name ??
        it.text ??
        ({ weather: "Wetter", calendar: "Termin", entity: "Wert", text: "Text", waste: "Mülltonnen", status: "Hinweis", device: "Gerät", media: "Wiedergabe", agenda: "Nächster Termin" } as Record<string, string>)[it.type] ??
        "Teil",
      newItem: () => ({ type: "entity" }),
      fields: [
        {
          key: "type",
          label: "Art",
          type: "select",
          options: [
            ["weather", "Wetter"],
            ["calendar", "Termin"],
            ["waste", "Mülltonnen (im Wechsel)"],
            ["entity", "Wert"],
            ["text", "Text"],
            ["status", "Hinweis – nur wenn zutreffend (z. B. Regen)"],
            ["device", "Gerät läuft – mit Restzeit"],
            ["media", "Wiedergabe (z. B. Apple TV)"],
            ["agenda", "Nächster Termin"],
          ],
        },
        { key: "entity", label: "Entität", type: "entity", when: (v) => !["text", "waste", "media"].includes(v.type) },
        { key: "entities", label: "Player", type: "entities", domains: ["media_player"], when: (v) => v.type === "media" },
        { key: "entities", label: "Kalender", type: "entities", domains: ["calendar"], help: "Leer = die ersten Kalender automatisch", when: (v) => v.type === "agenda" },
        { key: "hours", label: "Termine der nächsten … Stunden", type: "number", min: 1, max: 72, placeholder: "24", when: (v) => v.type === "agenda" },
        { key: "state", label: "Zeigen bei Zustand", type: "text", placeholder: "on", when: (v) => v.type === "status" },
        { key: "state", label: "Läuft bei Zustand", type: "text", placeholder: "on, run, running …", help: "Leer = übliche „läuft“-Zustände", when: (v) => v.type === "device" },
        { key: "text", label: "Text", type: "text", placeholder: "Es regnet", when: (v) => v.type === "status" },
        { key: "remaining", label: "Restzeit oder Endzeit", type: "entity", domains: ["sensor"], when: (v) => v.type === "device" },
        { key: "progress", label: "Fortschritt %", type: "entity", domains: ["sensor"], when: (v) => v.type === "device" },
        { key: "detail", label: "Zusatz", type: "entity", help: "z. B. aktueller Raum des Saugers", when: (v) => v.type === "device" },
        { key: "show_end", label: "Endzeit statt Restzeit", type: "boolean", when: (v) => v.type === "device" },
        {
          key: "list",
          label: "Nur wenn eine davon an ist",
          type: "list",
          addLabel: "Entität",
          help: "z. B. Fenster – die offenen werden genannt",
          itemLabel: (l) => l.name ?? l.entity ?? "Entität",
          newItem: () => ({}),
          fields: [
            { key: "entity", label: "Entität", type: "entity", domains: ["binary_sensor", "input_boolean", "switch"] },
            { key: "name", label: "Name", type: "text" },
          ],
          when: (v) => v.type === "status",
        },
        { key: "show_if", label: "Nur zeigen, wenn", type: "conditions" },
        { key: "days", label: "Nur wenn in Tagen", type: "number", when: (v) => v.type === "calendar" },
        { key: "days", label: "Tonnen der nächsten … Tage", type: "number", min: 0, placeholder: "7", when: (v) => v.type === "waste" },
        {
          key: "bins",
          label: "Tonnen",
          type: "list",
          addLabel: "Tonne",
          help: "Leer = alle Müll-Sensoren (…_tage) automatisch",
          itemLabel: (b) => b.name ?? b.entity ?? "Tonne",
          newItem: () => ({}),
          fields: [
            { key: "name", label: "Name", type: "text" },
            { key: "entity", label: "Tage-Sensor", type: "entity", domains: ["sensor"] },
            { key: "color", label: "Farbe", type: "color" },
          ],
          when: (v) => v.type === "waste",
        },
        { key: "name", label: "Name", type: "text", when: (v) => ["entity", "device", "media"].includes(v.type) },
        { key: "icon", label: "Icon", type: "icon", when: (v) => ["entity", "status", "device", "media", "agenda"].includes(v.type) },
        { key: "text", label: "Text", type: "text", when: (v) => v.type === "text" },
      ],
    },
    animate([undefined, "an – Kalenderblatt, Tonnen und Musik bewegen sich"]),
  ],
  camera: [
    { key: "entity", label: "Kamera", type: "entity", domains: ["camera", "image"], when: (v) => !v.url },
    {
      key: "url",
      label: "… oder Webcam-Link",
      type: "text",
      placeholder: "https://… (Bild, MJPEG, .m3u8 oder YouTube)",
      suggestions: WEBCAM_PRESETS,
      help: "Öffentliche Kamera statt HA-Kamera – Vorschläge per Klick ins Feld",
    },
    { key: "mode", label: "Modus", type: "select", options: [[undefined, "Live"], ["snapshot", "Standbild"]], when: (v) => !v.url },
    { key: "refresh", label: "Standbild neu laden (s)", type: "number", min: 0, when: (v) => !v.url && v.mode === "snapshot" },
    { key: "refresh", label: "Bild neu laden (s)", type: "number", min: 10, placeholder: "60", when: (v) => !!v.url },
    { key: "title", label: "Bildunterschrift", type: "text" },
    { key: "text", label: "Text aus Entität", type: "entity", help: "z. B. KI-Analyse der Kamera" },
    { key: "radius", label: "Eckenradius", type: "number", min: 0, max: 60, placeholder: "28" },
  ],
  pet: [
    { key: "name", label: "Name", type: "text", placeholder: "Polly" },
    { key: "visits", label: "Zähler „heute“", type: "entity", domains: ["sensor", "counter"], help: "z. B. Katzenklo-Besuche, setzt sich täglich zurück" },
    { key: "unit", label: "Bezeichnung", type: "text", placeholder: "Besuche heute" },
    { key: "days", label: "Verlauf (Tage)", type: "number", min: 0, max: 31, placeholder: "7" },
    { key: "icon", label: "Icon", type: "icon" },
    LABEL,
  ],
  balance: [
    { key: "switch_hour", label: "Heute ab (Uhr)", type: "number", min: 0, max: 24, placeholder: "18", help: "Davor zeigt die Bilanz den Vortag" },
    {
      key: "groups",
      label: "Gruppen (YAML)",
      type: "yaml",
      help: "- label: Strom\n  rows:\n    - {name: Wohnung, entity: sensor.…, price: 0.37}\n    - {name: Trockner, entity: sensor.…, cost: sensor.…, hide_zero: true}",
    },
    { key: "period", label: "Zeitraum", type: "select", options: [[undefined, "Tag (gestern, ab „Heute ab“ der laufende)"], ["week", "Woche (Rückblick, sonntags ab „Heute ab“ die laufende)"]] },
    { key: "profile.entity", label: "Stundenverlauf: Verbrauch", type: "entity", domains: ["sensor"], help: "Zähler (kWh) – zeigt, wann wie viel Strom lief" },
    { key: "profile.solar", label: "Stundenverlauf: PV", type: "entity", domains: ["sensor"], help: "Erzeugung (kWh) – wird darübergelegt" },
    { key: "compare", label: "Vergleich mit dem Durchschnitt", type: "boolean", default: true, help: "Tagesbilanz: Ø der 7 Tage davor, Wochenrückblick: Ø der 4 Wochen davor" },
    LABEL,
  ],
  qr: [
    { key: "ssid", label: "Netzname (SSID)", type: "text" },
    { key: "password", label: "Passwort", type: "text" },
    { key: "encryption", label: "Verschlüsselung", type: "select", options: [[undefined, "WPA/WPA2/WPA3"], ["WEP", "WEP"], ["nopass", "Offen"]] },
    { key: "hidden", label: "Verstecktes Netz", type: "boolean" },
    { key: "show_password", label: "Passwort zusätzlich als Text", type: "boolean" },
    { key: "hint", label: "Hinweis", type: "text", placeholder: "Handy-Kamera auf den Code halten" },
    {
      key: "image",
      label: "Eigenes QR-Bild",
      type: "text",
      placeholder: "/local/gaeste-wlan.png",
      help: "Statt Netzname und Passwort ein fertiges QR-Bild, z. B. aus der Fritzbox (Link oder data:image/…)",
      advanced: true,
    },
    LABEL,
  ],
  job: [
    LABEL,
    { key: "title", label: "Name des Auftrags", type: "entity" },
    { key: "progress", label: "Fortschritt (%)", type: "entity", domains: ["sensor"] },
    { key: "picture", label: "Zeichnung", type: "select", options: [[undefined, "automatisch – 3D-Drucker, wenn Schichten gewählt sind"], ["printer", "3D-Drucker"], [false, "keine"]] },
    { key: "remaining", label: "Restzeit", type: "entity", domains: ["sensor"] },
    { key: "end", label: "Endzeit", type: "entity", domains: ["sensor"] },
    { key: "layer", label: "Schicht", type: "entity", domains: ["sensor"] },
    { key: "layers", label: "Schichten gesamt", type: "entity", domains: ["sensor"] },
    { key: "status", label: "Status", type: "entity" },
    {
      key: "temps",
      label: "Temperaturen",
      type: "list",
      addLabel: "Temperatur",
      itemLabel: (it) => it.name ?? "Temperatur",
      newItem: () => ({}),
      fields: [
        { key: "name", label: "Name", type: "text" },
        { key: "entity", label: "Entität", type: "entity", domains: ["sensor"] },
      ],
    },
    animate([undefined, "an – der Druckkopf fährt, das Teil wächst"]),
  ],
  summary: [
    { key: "style", label: "Darstellung", type: "select", options: [[undefined, "Ohne Rahmen"], ["card", "Karte"]] },
    { key: "size", label: "Schriftgröße Punkte (px)", type: "number", min: 14, max: 40, placeholder: "22" },
    LABEL,
  ],
  newsvideo: [
    LABEL,
    {
      key: "source",
      label: "Sendung",
      type: "select",
      options: [[undefined, "tagesschau in 100 Sekunden"]],
      help: "Die neueste Ausgabe, stumm und in Dauerschleife – erscheint mehrmals am Tag neu.",
    },
    {
      key: "layout",
      label: "Anordnung",
      type: "select",
      options: [
        [undefined, "Schlagzeilen neben dem Video"],
        ["below", "Schlagzeilen unter dem Video"],
        ["fullscreen", "Bildschirmfüllend (nur Video, bis an die Ränder)"],
      ],
    },
    { key: "headlines", label: "Schlagzeilen dazu", type: "boolean", default: true, when: (v) => v.layout !== "fullscreen" },
    {
      key: "until_end",
      label: "Weiter erst nach dem Video",
      type: "boolean",
      help: "Die Seite bleibt, bis das Video zu Ende ist – statt nach ihrer festen Dauer (höchstens 5 Minuten). Spielt das Gerät nicht ab, geht es gleich weiter.",
    },
    {
      key: "feeds",
      label: "Quellen der Schlagzeilen",
      type: "list",
      addLabel: "Quelle",
      help: "Leer = tagesschau.",
      itemLabel: (f) => NEWS_PRESETS.find(([id]) => id === f.value)?.[1] ?? f.value ?? "Quelle",
      newItem: () => ({ value: "tagesschau" }),
      fields: [{ key: "value", label: "Quelle", type: "text", check: "feed", suggestions: NEWS_PRESETS, placeholder: "tagesschau … oder https://…" }],
      when: (v) => v.headlines !== false && v.layout !== "fullscreen",
    },
    { key: "max", label: "Schlagzeilen", type: "number", min: 1, max: 12, placeholder: "5", when: (v) => v.headlines !== false && v.layout !== "fullscreen" },
  ],
  news: [
    {
      key: "variant",
      label: "Darstellung",
      type: "select",
      options: [[undefined, "Großbild mit Schlagzeile"], ["list", "Liste mit Vorschaubildern"], ["ticker", "Laufband"]],
    },
    {
      key: "feeds",
      label: "Quellen",
      type: "list",
      addLabel: "Quelle",
      help: "Vorschlag wählen (z. B. bbc, guardian, tagesschau) oder die Adresse eines beliebigen RSS-/Atom-Feeds eintragen. Leer = Quellen in der Sprache der Anzeige.",
      itemLabel: (f) => NEWS_PRESETS.find(([id]) => id === f.value)?.[1] ?? f.value ?? "Quelle",
      newItem: () => ({ value: defaultFeeds()[0] }),
      fields: [{ key: "value", label: "Quelle", type: "text", check: "feed", suggestions: NEWS_PRESETS, placeholder: "bbc, tagesschau … oder https://…" }],
    },
    { key: "interleave", label: "Quellen mischen", type: "boolean", help: "Reihum aus allen Quellen, und jeder Durchlauf bringt andere Schlagzeilen – sonst immer die neuesten zuerst, egal von wem." },
    { key: "interval", label: "Wechsel nach (s)", type: "number", min: 5, placeholder: "14", when: (v) => !v.variant },
    { key: "max", label: "Meldungen", type: "number", min: 1, max: 30, placeholder: "8" },
    { key: "speed", label: "Tempo (px/s)", type: "number", min: 10, max: 200, placeholder: "45", when: (v) => v.variant === "ticker" },
    LABEL,
  ],
  today: [
    { key: "calendars", label: "Kalender", type: "entities", domains: ["calendar"], help: "Leer = die ersten Kalender automatisch" },
    { key: "weather", label: "Wetter", type: "entity", domains: ["weather"] },
    LABEL,
    animate([undefined, "an – Kalenderblatt und Mülltonnen bewegen sich"]),
  ],
  daily: [
    { key: "kind", label: "Inhalt", type: "select", options: [[undefined, "Wikipedia-Artikel des Tages"], ["quote", "Zitat"]] },
    {
      key: "language",
      label: "Wikipedia-Sprache",
      type: "select",
      options: [[undefined, "wie die Anzeige"], ["de", "Deutsch"], ["en", "English"], ["sv", "Svenska"]],
      help: "Einen „Artikel des Tages“ gibt es nur in diesen Sprachen.",
      when: (v) => v.kind !== "quote",
    },
    {
      key: "source",
      label: "Quelle",
      type: "select",
      options: [[undefined, "wie die Anzeige"], ["wikiquote", "Wikiquote · Deutsch, Zitat der Woche"], ["zenquotes", "ZenQuotes · English, quote of the day"]],
      when: (v) => v.kind === "quote",
    },
    { key: "image", label: "Bild", type: "select", options: [[undefined, "Mit Bild"], [false, "Ohne Bild"]], when: (v) => v.kind !== "quote" },
    LABEL,
  ],
  timer: [
    { key: "entities", label: "Timer", type: "entities", domains: ["timer"], help: "Leer = alle Timer aus HA (Helfer → Timer)" },
    { key: "presets", label: "Schnellstart (Minuten)", type: "text", placeholder: "5, 10, 15", help: "Knöpfe zum Starten, durch Komma getrennt – leer lassen für keine" },
    { key: "target", label: "Schnellstart startet", type: "entity", domains: ["timer"], placeholder: "erster Timer" },
    { key: "show_idle", label: "Ruhende Timer zeigen", type: "boolean" },
    LABEL,
  ],
  board: [
    { key: "entities", label: "Nachrichten", type: "entities", domains: ["input_text", "text", "sensor"], help: "Leer = Textspeicher mit „pinnwand“, „nachricht“ oder „notiz“ im Namen" },
    { key: "expire_hours", label: "Ausblenden nach (Stunden)", type: "number", min: 0, placeholder: "nie" },
    { key: "size", label: "Schriftgröße (px)", type: "number", min: 14, max: 120, placeholder: "30" },
    { key: "empty_text", label: "Text ohne Nachricht", type: "text", placeholder: "Keine Nachrichten" },
    LABEL,
  ],
  countdown: [
    {
      key: "items",
      label: "Ereignisse",
      type: "list",
      addLabel: "Ereignis",
      itemLabel: (it) => it.name ?? it.date ?? it.entity ?? "Ereignis",
      fields: [
        { key: "name", label: "Name", type: "text", placeholder: "Urlaub" },
        { key: "date", label: "Datum", type: "text", placeholder: "2026-12-24", help: "Oder unten eine Entität wählen" },
        { key: "entity", label: "Entität", type: "entity", domains: ["input_datetime", "sensor", "calendar"], help: "Datum-Helfer, Zeitstempel oder Kalender (nächster Termin)" },
        { key: "icon", label: "Symbol", type: "icon", help: "Leer = passendes Piktogramm zum Namen (z. B. Geburtstag, Urlaub, Weihnachten)" },
        { key: "start", label: "Balken beginnt am", type: "text", placeholder: "2026-12-01", help: "Leer = der Balken füllt sich, je näher der Tag rückt" },
      ],
    },
    { key: "pictograms", label: "Piktogramme", type: "boolean", default: true },
    { key: "progress", label: "Fortschrittsbalken", type: "boolean", default: true },
    { key: "max", label: "Höchstens", type: "number", min: 1, max: 12, placeholder: "5" },
    { key: "show_past", label: "Vergangene zeigen", type: "boolean" },
    LABEL,
    animate([undefined, "an – Lichter funkeln, Kerzen flackern, Konfetti fällt"]),
  ],
  departures: [
    { key: "entities", label: "Sensoren", type: "entities", domains: ["sensor"], help: "Von einer ÖPNV-Integration (z. B. HAFAS, DB, Wiener Linien) – leer = automatisch" },
    { key: "lines", label: "Nur diese Linien", type: "text", placeholder: "S1, 42" },
    { key: "walk", label: "Fußweg (Minuten)", type: "number", min: 0, max: 60, placeholder: "0", help: "Abfahrten, die nicht mehr erreichbar sind, ausblenden" },
    { key: "max", label: "Höchstens", type: "number", min: 1, max: 15, placeholder: "6" },
    { key: "show_platform", label: "Gleis zeigen", type: "boolean" },
    { key: "flap", label: "Fallblatt-Tafel", type: "select", options: [[undefined, "wie der Stil"], [true, "an"], [false, "aus"]] },
    { key: "attribute", label: "Attribut mit der Liste", type: "text", placeholder: "automatisch" },
    LABEL,
  ],
  notifications: [
    { key: "max", label: "Höchstens", type: "number", min: 1, max: 30, placeholder: "8" },
    { key: "photo", label: "Großes Bild der neuesten", type: "boolean", default: true, help: "Kamerabild (Klingel, Bewegung) oder Bild der Entität, sonst ein Zeichen." },
    LABEL,
  ],
  doorlog: [
    { key: "max", label: "Höchstens", type: "number", min: 1, max: 20, placeholder: "4", help: "HA merkt sich die letzten 20 Klingel- und Kamera-Momente mit Bild." },
    LABEL,
  ],
  map: [
    { key: "entities", label: "Personen und Fahrzeuge", type: "entities", domains: ["person", "device_tracker"], help: "Leer = alle Personen mit Standort. Autos als device_tracker hinzufügen." },
    { key: "exclude", label: "Ausblenden", type: "entities", domains: ["person", "device_tracker"], help: "Erscheinen nie – auch wenn oben niemand gewählt ist (dann alle Personen)" },
    { key: "away_only", label: "Nur wer unterwegs ist", type: "boolean", help: "Wer zu Hause ist, verschwindet von der Karte" },
    { key: "tags", label: "Namensschilder", type: "select", options: [[undefined, "Name, Ort und seit wann"], ["name", "nur Name"], ["none", "keine"]] },
    { key: "routes", label: "Strecken", type: "entities", domains: ["sensor"], help: "Reisezeit-Sensoren (z. B. Waze) – die Strecke wird eingezeichnet. Start- und Zieladresse gehen dafür einmal an OpenStreetMap (Nominatim, OSRM)." },
    { key: "zone", label: "Zuhause einzeichnen", type: "select", options: [[undefined, "ja"], [false, "nein"]] },
    { key: "max_zoom", label: "Höchstens so nah", type: "select", options: [[12, "Stadt"], [14, "Viertel"], [undefined, "Straße"], [17, "Haus"]] },
    { key: "map", label: "Karte", type: "select", options: [[undefined, "wie die Anzeige"], ["light", "Hell"], ["dark", "Dunkel"], ["osm", "Farbig"]] },
    { key: "map_url", label: "Eigene Karte (Adresse)", type: "text", placeholder: "https://…/{z}/{x}/{y}.png", advanced: true },
    LABEL,
  ],
  todo: [
    { key: "entity", label: "Liste", type: "entity", domains: ["todo"], placeholder: "erste Liste" },
    { key: "check", label: "Antippen hakt ab", type: "select", options: [[undefined, "ja (4 s zurücknehmbar)"], [false, "nein, nur anzeigen"]] },
    { key: "max", label: "Höchstens", type: "number", min: 1, max: 30, placeholder: "8" },
    { key: "show_completed", label: "Erledigte zeigen", type: "boolean" },
    { key: "size", label: "Schriftgröße (px)", type: "number", min: 14, max: 80, placeholder: "26" },
    { key: "empty_text", label: "Text ohne Einträge", type: "text", placeholder: "Alles erledigt" },
    LABEL,
    animate([undefined, "an – der Haken zeichnet sich"]),
  ],
  commute: [
    {
      key: "routes",
      label: "Ziele",
      type: "list",
      addLabel: "Ziel",
      itemLabel: (it) => it.name ?? it.entity ?? "Ziel",
      fields: [
        { key: "entity", label: "Reisezeit-Sensor", type: "entity", domains: ["sensor"], help: "Z. B. von Waze Travel Time (Minuten)" },
        { key: "name", label: "Name", type: "text", placeholder: "Büro" },
        { key: "arrive", label: "Ankommen um", type: "text", placeholder: "08:00", help: "Dann steht dort „losfahren bis …“" },
        { key: "usual", label: "Normal (Minuten)", type: "number", min: 1, help: "Ab 5 min mehr wird die Zeit rot" },
      ],
    },
    LABEL,
    animate([undefined, "an – ein Auto fährt die Strecke, bei Stau langsamer"]),
  ],
  radar: [
    { key: "zoom", label: "Zoom", type: "select", options: [[4, "Land"], [5, "Region"], [6, "Umgebung"], [undefined, "Nah"]] },
    {
      key: "map",
      label: "Karte",
      type: "select",
      options: [[undefined, "wie die Anzeige"], ["light", "Hell"], ["dark", "Dunkel"], ["osm", "Farbig"]],
    },
    { key: "map_url", label: "Eigene Karte (Adresse)", type: "text", placeholder: "https://…/{z}/{x}/{y}.png", advanced: true },
    { key: "frames", label: "Zeitraum", type: "select", options: [[1, "Nur aktuell"], [3, "30 Minuten"], [undefined, "1 Stunde"], [13, "2 Stunden"]] },
    { key: "speed", label: "Bildwechsel (ms)", type: "number", min: 150, max: 3000, placeholder: "500" },
    { key: "latitude", label: "Breite", type: "number", step: 0.01, placeholder: "Zuhause" },
    { key: "longitude", label: "Länge", type: "number", step: 0.01, placeholder: "Zuhause" },
    LABEL,
  ],
  sky: [
    { key: "show", label: "Zeigen", type: "select", options: [[undefined, "Sonne und Mond"], ["sun", "Nur Sonne"], ["moon", "Nur Mond"]] },
    { key: "latitude", label: "Breite", type: "number", step: 0.01, placeholder: "Zuhause" },
    { key: "longitude", label: "Länge", type: "number", step: 0.01, placeholder: "Zuhause" },
    LABEL,
  ],
  air: [
    {
      key: "entities",
      label: "Sensoren",
      type: "list",
      addLabel: "Sensor",
      itemLabel: (it) => it.name ?? it.entity ?? "Sensor",
      fields: [
        { key: "entity", label: "Sensor", type: "entity", domains: ["sensor"] },
        { key: "name", label: "Name", type: "text" },
        {
          key: "kind",
          label: "Art",
          type: "select",
          options: [[undefined, "automatisch"], ["pollen", "Pollen"], ["aqi", "Luftqualitätsindex"], ["pm25", "Feinstaub PM2,5"], ["pm10", "Feinstaub PM10"], ["ozone", "Ozon"], ["no2", "Stickstoffdioxid"]],
        },
        { key: "scale", label: "Pollen-Skala", type: "select", options: [[undefined, "0–3 (DWD)"], [5, "0–5"]] },
      ],
    },
    { key: "only_elevated", label: "Nur erhöhte Werte", type: "boolean" },
    { key: "max", label: "Höchstens", type: "number", min: 1, max: 15, placeholder: "8" },
    LABEL,
  ],
  important: [
    { key: "max", label: "Höchstens so viele Zeilen", type: "number", min: 1, max: 5, placeholder: "1", help: "Das Wichtigste steht vorn: Rauch und Wasser, Unwetter, offenes Fenster bei Regen, Müll, Termine, fertige Geräte, Regen." },
    { key: "calm", label: "Wenn nichts ansteht", type: "text", placeholder: "Kachel bleibt leer" },
    { key: "danger", label: "Rauch, Gas, Wasser", type: "boolean", default: true },
    { key: "warning", label: "Unwetter und Warnungen", type: "boolean", default: true },
    { key: "window", label: "Fenster offen, und es regnet", type: "boolean", default: true },
    { key: "lock", label: "Nachts nicht abgeschlossen", type: "boolean", default: true },
    { key: "waste", label: "Mülltonnen", type: "boolean", default: true },
    { key: "event", label: "Nächster Termin", type: "boolean", default: true },
    { key: "done", label: "Gerät ist fertig", type: "boolean", default: true },
    { key: "running", label: "Gerät läuft noch", type: "boolean", default: true },
    { key: "rain", label: "Regen in den nächsten Stunden", type: "boolean", default: true },
    { key: "weather", label: "Wetter", type: "entity", domains: ["weather"], advanced: true, help: "Leer = automatisch" },
    { key: "calendars", label: "Kalender", type: "entities", domains: ["calendar"], advanced: true, help: "Leer = die ersten Kalender automatisch" },
    { key: "exclude", label: "Ausnehmen", type: "entities", advanced: true, help: "Z. B. ein Feuchtesensor in der Pflanze" },
  ],
  analog: [
    {
      key: "timezone",
      label: "Stadt",
      type: "select",
      options: [[undefined, "hier"], ["Europe/London", "London"], ["America/New_York", "New York"], ["America/Los_Angeles", "Los Angeles"], ["America/Sao_Paulo", "Sao Paulo"], ["Asia/Dubai", "Dubai"], ["Asia/Singapore", "Singapore"], ["Asia/Tokyo", "Tokyo"], ["Australia/Sydney", "Sydney"]],
    },
    {
      key: "face",
      label: "Zifferblatt",
      type: "select",
      options: [[undefined, "Schlicht"], ["bahnhof", "Bahnhofsuhr"], ["elegant", "Elegant (römische Ziffern)"], ["punkte", "Punkte (modern)"]],
    },
    { key: "seconds", label: "Sekundenzeiger", type: "boolean", default: true },
    { key: "numbers", label: "Ziffern", type: "select", options: [[undefined, "wie das Zifferblatt"], [true, "an"], [false, "aus"]] },
  ],
  wordclock: [
    {
      key: "face",
      label: "Front",
      type: "select",
      options: [[undefined, "wie die Seite"], ["black", "Schwarz"], ["white", "Weiß"], ["brass", "Messing"], ["copper", "Kupfer"], ["accent", "Akzentfarbe"]],
    },
    { key: "color", label: "Leuchtfarbe", type: "color", help: "Leer = passend zur Front" },
    { key: "font", label: "Schrift", type: "select", options: [[undefined, "Text-Schrift (schlicht)"], ["display", "Uhr-Schrift des Stils"]] },
    { key: "glow", label: "Leuchten", type: "boolean", default: true },
    { key: "dots", label: "Minutenpunkte", type: "boolean", default: true },
    { key: "prefix", label: "„Es ist“ zeigen", type: "boolean", default: true },
    { key: "language", label: "Sprache", type: "select", options: [[undefined, "wie die Anzeige"], ["de", "Deutsch"], ["en", "English"], ["nl", "Nederlands"], ["fr", "Français"]] },
  ],
  pixel: [
    {
      key: "items",
      label: "Infos",
      type: "list",
      addLabel: "Info",
      help: "Leer = Uhrzeit, Wetter und Datum",
      itemLabel: (it) => it.text ?? it.entity ?? it.type ?? "Info",
      fields: [
        { key: "type", label: "Art", type: "select", options: [[undefined, "Wert einer Entität oder Text"], ["time", "Uhrzeit"], ["date", "Datum"]] },
        { key: "entity", label: "Entität", type: "entity", when: (v) => !v.type },
        { key: "attribute", label: "Attribut", type: "text", when: (v) => !v.type },
        { key: "text", label: "Fester Text", type: "text", when: (v) => !v.type },
        { key: "icon", label: "Pixel-Symbol", type: "select", options: [[undefined, "automatisch"], ...Object.keys(PIXEL_ICONS).map((k): [string, string] => [k, k])] },
        { key: "unit", label: "Einheit", type: "text", when: (v) => !v.type },
        { key: "decimals", label: "Nachkommastellen", type: "number", min: 0, max: 3, when: (v) => !v.type },
        { key: "color", label: "Textfarbe", type: "color" },
      ],
    },
    { key: "interval", label: "Wechsel nach (s)", type: "number", min: 2, max: 120, placeholder: "6" },
    { key: "frame", label: "Schwarzes Gehäuse", type: "boolean", default: true },
  ],
  hometiles: [
    { key: "label", label: "Überschrift", type: "text", placeholder: "z. B. Eingang" },
    { key: "entities", label: "Geräte", type: "entities", domains: ["light", "switch", "fan", "lock", "cover", "climate", "media_player", "input_boolean", "sensor"], help: "Eingeschaltete erscheinen hell. Antippen schaltet Licht, Schalter und Ventilatoren um." },
    { key: "only_on", label: "Nur zeigen, was an oder offen ist", type: "boolean" },
    animate([undefined, "an – das Schloss schnappt ein"]),
  ],
  pills: [],
  card: [{ key: "card", label: "Lovelace-Karte (YAML)", type: "yaml", help: "Jede Karte aus dem Dashboard, z. B. type: entities …" }],
  price: [
    LABEL,
    densityField(false),
    { key: "entity", label: "Aktueller Preis", type: "entity", domains: ["sensor"], help: "Optional – sonst aus dem Tibber-Verlauf." },
    { key: "home", label: "Tibber-Zuhause", type: "text", placeholder: "erstes" },
    { key: "window", label: "Günstigstes Fenster (h)", type: "number", min: 1, max: 6, placeholder: "2" },
    { key: "tomorrow", label: "Morgen anzeigen", type: "boolean", default: true },
    { key: "note", label: "Fußnote", type: "text" },
    animate([undefined, "an – eine Münze dreht sich, wenn Strom günstig ist"]),
  ],
  energyflow: [
    LABEL,
    { key: "solar", label: "Sonne (W)", type: "entity", domains: ["sensor"] },
    { key: "grid", label: "Netz (W)", type: "entity", domains: ["sensor"], help: "Positiv = Bezug, negativ = Einspeisung." },
    { key: "grid_invert", label: "Netz umdrehen", type: "boolean", help: "Wenn dein Zähler Einspeisung positiv meldet." },
    { key: "battery", label: "Akku (W)", type: "entity", domains: ["sensor"], help: "Positiv = Entladen, negativ = Laden." },
    { key: "battery_invert", label: "Akku umdrehen", type: "boolean", help: "Wenn dein Speicher Laden positiv meldet." },
    { key: "battery_soc", label: "Akku-Ladestand (%)", type: "entity", domains: ["sensor"] },
    { key: "home", label: "Haus (W)", type: "entity", domains: ["sensor"], help: "Optional – sonst Sonne + Netz + Akku." },
    { key: "car", label: "Auto (W)", type: "entity", domains: ["sensor"], help: "Optional, z. B. Wallbox." },
    animate([undefined, "an – Module glänzen, Punkte laufen auf den Leitungen"]),
  ],
  power: [
    LABEL,
    densityField(false),
    { key: "consumption_first", label: "Verbrauch zuerst", type: "boolean", help: "Verbrauch links, Erzeugung rechts" },
    {
      key: "production",
      label: "Erzeugung (W)",
      type: "list",
      addLabel: "Quelle",
      itemLabel: (it) => it.name ?? it.entity ?? "Quelle",
      fields: [
        { key: "name", label: "Name", type: "text" },
        { key: "entity", label: "Leistung", type: "entity", domains: ["sensor"] },
      ],
    },
    {
      key: "consumption",
      label: "Verbrauch",
      type: "object",
      fields: [
        { key: "name", label: "Name", type: "text", placeholder: "Verbrauch" },
        { key: "entity", label: "Leistung (W)", type: "entity", domains: ["sensor"] },
      ],
    },
    { key: "forecast", label: "Prognose heute (kWh)", type: "entity", domains: ["sensor"] },
    { key: "forecast_remaining", label: "Prognose Rest (kWh)", type: "entity", domains: ["sensor"] },
    { key: "extra", label: "Zusatzwert", type: "entity", domains: ["sensor"] },
    { key: "extra_name", label: "Zusatzwert Name", type: "text" },
    { key: "battery_soc", label: "Hausspeicher %", type: "entity", domains: ["sensor"], help: "Füllt den Speicher neben dem Haus" },
    { key: "picture", label: "Bild", type: "select", options: [[undefined, "Haus mit Solardach, wenn Platz ist"], [false, "Ausblenden"]], help: "Die Sonne steht, wo sie gerade steht" },
    animate([undefined, "an – Licht fällt aufs Dach, Strom fließt ins Haus"]),
  ],
  car: [
    { key: "name", label: "Name", type: "text" },
    { key: "battery", label: "Akku %", type: "entity", domains: ["sensor"] },
    { key: "range", label: "Reichweite", type: "entity", domains: ["sensor"] },
    { key: "location", label: "Standort", type: "entity", domains: ["device_tracker", "person"] },
    { key: "charging", label: "Lädt", type: "entity", domains: ["binary_sensor"] },
    { key: "plugged", label: "Angesteckt", type: "entity", domains: ["binary_sensor"] },
    { key: "driving", label: "Fährt", type: "entity", domains: ["binary_sensor", "sensor"], help: "Auch Gangwahl oder Tempo. Leer = Tempo des Standorts" },
    { key: "climate", label: "Klima", type: "entity", domains: ["climate", "binary_sensor", "switch"], help: "Läuft sie, steigt Wärme oder Kühle vom Dach auf" },
    { key: "door", label: "Tür", type: "entity", domains: ["binary_sensor", "cover"] },
    { key: "trunk", label: "Kofferraum", type: "entity", domains: ["binary_sensor", "cover"] },
    { key: "hood", label: "Motorhaube", type: "entity", domains: ["binary_sensor", "cover"] },
    { key: "charger_power", label: "Ladeleistung", type: "entity", domains: ["sensor"] },
    { key: "time_full", label: "Voll um", type: "entity", domains: ["sensor"] },
    { key: "lock", label: "Schloss", type: "entity", domains: ["lock"] },
    { key: "limit", label: "Ladelimit", type: "entity", domains: ["number", "sensor"] },
    { key: "inside_temp", label: "Innentemperatur", type: "entity", domains: ["sensor"] },
    { key: "outside_temp", label: "Außentemperatur", type: "entity", domains: ["sensor"] },
    { key: "odometer", label: "Kilometerstand", type: "entity", domains: ["sensor"] },
    { key: "tires", label: "Reifendruck", type: "entities", domains: ["sensor"], help: "Vier Sensoren (vorne links, vorne rechts, hinten links, hinten rechts); psi wird in bar umgerechnet" },
    { key: "color", label: "Lackfarbe", type: "color", help: "Leer = Akzentfarbe des Stils" },
    { key: "image", label: "Bild", type: "text", placeholder: "/local/auto.png", help: "Dein eigenes Auto statt der Zeichnung, am schönsten freigestellt (PNG oder WebP mit durchsichtigem Hintergrund), z. B. aus /config/www. Endet der Dateiname auf -360-8x10, ist es ein Bogen aus 8 × 10 Einzelbildern und das Auto dreht sich" },
    { key: "image_charging", label: "Bild beim Laden", type: "text", placeholder: "/local/auto-hinten.png", when: (v) => !!v.image, help: "Z. B. die Seite mit dem Ladeanschluss. Beim Rundum-Bild die Nummer des Einzelbilds. Leer = dasselbe Bild" },
    { key: "plug_at", label: "Ladeanschluss im Bild", type: "text", placeholder: "57, 59", when: (v) => !!v.image_charging, help: "Prozent von links und von oben – dort steckt das Kabel. Leer = Kabel verschwindet hinter dem Auto" },
    animate([undefined, "an – Akku füllt sich, Strom fließt, Räder drehen"]),
  ],
  persons: [
    LABEL,
    densityField(false),
    {
      key: "persons",
      label: "Personen",
      type: "list",
      addLabel: "Person",
      itemLabel: (it) => it.name ?? it.entity ?? "Person",
      fields: [
        { key: "entity", label: "Person", type: "entity", domains: ["person", "device_tracker"] },
        { key: "name", label: "Name", type: "text" },
        { key: "location", label: "Ortsangabe", type: "entity", domains: ["sensor"], help: "z. B. „Geocoded Location“ der Companion-App" },
      ],
    },
  ],
  vacuum: [
    LABEL,
    {
      key: "vacuums",
      label: "Sauger",
      type: "list",
      addLabel: "Sauger",
      itemLabel: (it) => it.name ?? it.entity ?? "Sauger",
      fields: [
        { key: "entity", label: "Sauger oder Mähroboter", type: "entity", domains: ["vacuum", "lawn_mower"] },
        { key: "name", label: "Name", type: "text" },
        { key: "battery", label: "Akku", type: "entity", domains: ["sensor"], help: "Leer = automatisch suchen" },
        { key: "room", label: "Aktueller Raum", type: "entity", domains: ["sensor"] },
        { key: "map", label: "Saugkarte", type: "entity", domains: ["image", "camera"], help: "Leer = Karte des Saugers automatisch" },
      ],
    },
    { key: "maps", label: "Kleine Karten", type: "select", options: [[undefined, "Neben jedem Sauger"], [false, "Ausblenden"]] },
    { key: "map", label: "Große Karte darunter", type: "entity", domains: ["image", "camera"] },
    animate([undefined, "an – der Sauger zieht seine Bahn, in der Station schläft er"]),
  ],
  waste: [
    LABEL,
    {
      key: "bins",
      label: "Tonnen",
      type: "list",
      addLabel: "Tonne",
      itemLabel: (it) => it.name ?? "Tonne",
      fields: [
        { key: "name", label: "Name", type: "text" },
        { key: "entity", label: "Tage bis Abholung", type: "entity", domains: ["sensor"] },
        { key: "color", label: "Farbe", type: "color" },
        { key: "out", label: "Steht draußen", type: "entity", domains: ["input_boolean", "binary_sensor"] },
      ],
    },
    { key: "max", label: "Höchstens", type: "number", min: 1, max: 8, placeholder: "4" },
    { key: "highlight", label: "Hervorheben ab Tagen", type: "number", min: 0, max: 7, placeholder: "1" },
    animate([undefined, "an – am Abend vorher rollt die Tonne an die Straße"]),
  ],
  activity: [
    { key: "variant", label: "Darstellung", type: "select", options: [[undefined, "Eine Zeile (dezent)"], ["list", "Liste"]] },
    { key: "entities", label: "Melder", type: "autolist", autoLabel: "Alle Bewegungs-/Präsenzmelder", domains: ["binary_sensor"], offValue: "auto" },
    { key: "exclude", label: "Ausnehmen", type: "entities", domains: ["binary_sensor"] },
    { key: "max", label: "Höchstens", type: "number", min: 1, max: 8, placeholder: "3" },
    { key: "within", label: "Zeitraum (min)", type: "number", min: 5, placeholder: "120" },
    { ...LABEL, when: (v) => v.variant === "list" },
  ],
  list: [
    LABEL,
    {
      key: "rows",
      label: "Zeilen",
      type: "list",
      addLabel: "Zeile",
      itemLabel: (it) => it.name ?? it.entity ?? "Zeile",
      fields: [
        { key: "name", label: "Name", type: "text" },
        { key: "entity", label: "Entität", type: "entity" },
        { key: "attribute", label: "Attribut", type: "text" },
        { key: "icon", label: "Icon", type: "icon" },
        {
          key: "format",
          label: "Bewertung",
          type: "select",
          options: [
            [undefined, "keine"],
            ["aqi", "Luftqualität (AQI)"],
            ["uv", "UV-Index"],
            ["lux", "Helligkeit (Lux)"],
            ["humidity", "Luftfeuchte (Raum)"],
            ["rain", "Regen an/aus"],
            ["onoff", "An/Aus"],
          ],
        },
        { key: "unit", label: "Einheit", type: "text" },
        { key: "decimals", label: "Nachkommastellen", type: "number", min: 0, max: 4 },
      ],
    },
    animate([undefined, "an – Thermometer steigt, Tropfen perlen, Türen und Fenster gehen auf"]),
  ],
  agenda: [
    LABEL,
    densityField(false),
    { key: "calendars", label: "Kalender", type: "entities", domains: ["calendar"] },
    { key: "days", label: "Tage voraus", type: "number", min: 1, max: 31, placeholder: "7" },
    { key: "max", label: "Höchstens", type: "number", min: 1, max: 12, placeholder: "6" },
    { key: "location", label: "Ort zeigen", type: "boolean", default: true },
    animate([undefined, "an – die Kalenderblätter blättern um"]),
  ],
  media: [
    LABEL,
    { key: "entities", label: "Player", type: "entities", domains: ["media_player"] },
    { key: "variant", label: "Darstellung", type: "select", options: [[undefined, "Kompakt"], ["full", "Ganze Seite mit großem Cover"], ["side", "Wie beim Liedwechsel: Cover links, Text rechts"]] },
    { key: "show_paused", label: "Auch pausiert zeigen", type: "boolean" },
    animate([undefined, "an – Balken tanzen, ohne Cover dreht sich eine Schallplatte"]),
  ],
  appliances: [
    LABEL,
    {
      key: "items",
      label: "Geräte",
      type: "list",
      addLabel: "Gerät",
      itemLabel: (it) => it.name ?? "Gerät",
      fields: [
        { key: "name", label: "Name", type: "text" },
        { key: "running", label: "Läuft-Entität", type: "entity" },
        { key: "icon", label: "Icon", type: "icon" },
        { key: "power", label: "Leistung", type: "entity", domains: ["sensor"] },
        { key: "progress", label: "Fortschritt %", type: "entity", domains: ["sensor"] },
        { key: "end", label: "Endzeit", type: "entity", domains: ["sensor"] },
        { key: "cost", label: "Kosten", type: "entity", domains: ["sensor"] },
        { key: "program", label: "Programm", type: "entity", domains: ["sensor", "select", "input_select", "input_text"] },
      ],
    },
    { key: "variant", label: "Darstellung", type: "select", options: [[undefined, "Liste"], ["cards", "Karten mit Animation – je laufendem Gerät"]] },
    { key: "empty_text", label: "Text wenn nichts läuft", type: "text", placeholder: "Nichts läuft gerade" },
    animate([undefined, "an – Trommel dreht, Wasser schwappt"]),
  ],
  consumers: [
    LABEL,
    { key: "count", label: "Anzahl", type: "number", min: 1, max: 10, placeholder: "3" },
    {
      key: "devices",
      label: "Geräte",
      type: "list",
      addLabel: "Gerät",
      itemLabel: (it) => it.name ?? it.entity ?? "Gerät",
      help: "Leer = die Einzelgeräte aus dem Energie-Dashboard von Home Assistant",
      fields: [
        { key: "entity", label: "Energiezähler (kWh)", type: "entity", domains: ["sensor"] },
        { key: "name", label: "Name", type: "text" },
      ],
      advanced: true,
    },
    { key: "exclude", label: "Ausnehmen", type: "entities", domains: ["sensor"], advanced: true },
  ],
  batteries: [
    LABEL,
    {
      key: "part",
      label: "Zeigen",
      type: "select",
      options: [
        [undefined, "Geräte und schwache Batterien"],
        ["devices", "Nur Geräte"],
        ["low", "Nur schwache Batterien"],
      ],
    },
    {
      key: "devices",
      label: "Geräte (immer zeigen)",
      type: "list",
      addLabel: "Gerät",
      itemLabel: (it) => it.name ?? it.entity ?? "Gerät",
      help: "Leer = automatisch alle Handys, Tablets und Uhren aus der HA-App",
      fields: [
        { key: "entity", label: "Akkustand", type: "entity", domains: ["sensor"] },
        { key: "name", label: "Name", type: "text" },
      ],
    },
    { key: "threshold", label: "Zubehör zeigen unter (%)", type: "number", min: 1, max: 100, placeholder: "21" },
    { key: "max", label: "Höchstens Zeilen Zubehör", type: "number", min: 1, max: 12, placeholder: "5", advanced: true },
    { key: "exclude", label: "Ausnehmen", type: "entities", domains: ["sensor", "binary_sensor"], advanced: true },
    animate([undefined, "an – der Füllstand schwappt, fast leere pulsieren"]),
  ],
  covers: [
    LABEL,
    {
      key: "covers",
      label: "Rollläden",
      type: "list",
      addLabel: "Rollladen",
      itemLabel: (it) => it.name ?? it.entity ?? "Rollladen",
      fields: [
        { key: "entity", label: "Rollladen", type: "entity", domains: ["cover"] },
        { key: "name", label: "Name", type: "text" },
        { key: "invert", label: "Richtung umkehren", type: "boolean", help: "Wenn der Antrieb offen und zu andersherum meldet" },
      ],
    },
    { key: "only_open", label: "Nur offene listen", type: "boolean" },
    animate([undefined, "an – der Behang fährt mit"]),
  ],
  warnings: [
    LABEL,
    {
      key: "variant",
      label: "Darstellung",
      type: "select",
      options: [
        [undefined, "Liste"],
        ["full", "Ausführlich (alles zu jeder Warnung)"],
      ],
      help: "Ausführlich: Beschreibung, Empfehlung, Messwerte, Zeitraum, Absender, betroffene Gebiete – je Warnung eine Karte in ihrer Warnfarbe.",
    },
    { key: "entities", label: "Warn-Sensoren", type: "entities", domains: ["binary_sensor", "sensor"], help: "Leer = alle aktiven Warnungen von NINA und DWD automatisch – mit Überschrift, Zeitraum und Beschreibung." },
    { key: "calm_text", label: "Text ohne Warnung", type: "text", placeholder: "Keine Warnungen" },
  ],
};

/* ───────── Gemeinsame Auswahllisten für Design, Display, Seite ───────── */

const FONT_OPTIONS: [string | undefined, string][] = [
  [undefined, "Schrift des Stils"],
  ...FONTS.map((f) => [f.id, `${f.name} · ${f.kind === "serif" ? "Serife" : "ohne Serife"}`] as [string, string]),
];
const MODE_OPTIONS: [string | undefined, string][] = [
  ["auto", "Automatisch – hell bei Tag, dunkel nach Sonnenuntergang"],
  ["light", "Immer hell"],
  ["dark", "Immer dunkel"],
];
export const AMBIENT_OPTIONS: [string, string][] = [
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
];
const MOTION_STYLE_OPTIONS: [string, string][] = [
  ["soft", "Ruhig – wachsen, einzeichnen, hochzählen"],
  ["spring", "Federnd – mit leichtem Nachschwingen"],
  ["fade", "Einblenden – nur sanft erscheinen"],
  ["off", "Aus"],
];
const MOTION_STRENGTH_OPTIONS: [string, string][] = [
  ["subtle", "dezent – kurzer Weg"],
  ["normal", "normal"],
  ["strong", "kräftig – voller Weg, Karten steigen weiter auf"],
  ["stage", "Bühne – großer Auftritt aus der Tiefe"],
];
const MOTION_STAGGER_OPTIONS: [string, string][] = [
  ["off", "aus – alle zugleich"],
  ["soft", "sanft"],
  ["strong", "deutlich"],
];
const MOTION_IDLE_OPTIONS: [string, string][] = [
  ["live", "Lebendig – leise, passend zum Stil"],
  ["breathe", "Atmen – Kacheln leuchten nach 90 Sekunden ganz langsam"],
  ["off", "Stillstehen"],
];
const isMoving = (v: Record<string, any>) => v.design?.chart_motion !== "off";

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
  ["random", "Zufällig – jedes Mal anders"],
];

/** Aktion beim Antippen / langen Drücken eines Widgets */
const ACTION_FIELDS: Field[] = [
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
      ["cover.toggle", "Rollladen/Tor umschalten"],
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

/** Darstellung eines einzelnen Widgets */
export const WIDGET_LOOK_FIELDS: Field[] = [
  {
    key: "look.card",
    label: "Als Karte",
    type: "select",
    options: [[undefined, "automatisch (wie der Stil)"], [true, "ja"], [false, "nein"]],
    help: "Fläche, Rand und Radius des Stils. Kachel-Stile (Daheim, Wohn-App, Cockpit) zeigen Inhalte automatisch als Karte.",
  },
  { key: "look.bg", label: "Kartenfarbe", type: "color", when: (v) => v.look?.card !== false },
  { key: "look.bg_opacity", label: "Karten-Deckkraft (%)", type: "number", min: 0, max: 100, step: 5, placeholder: "100", when: (v) => v.look?.card !== false },
  { key: "look.radius", label: "Eckenradius (px)", type: "number", min: 0, max: 120, placeholder: "wie der Stil", when: (v) => v.look?.card !== false },
  {
    key: "look.border",
    label: "Rahmen",
    type: "select",
    options: [[undefined, "wie der Stil"], ["none", "keiner"], ["line", "dünne Linie"], ["accent", "in Akzentfarbe"]],
    when: (v) => v.look?.card !== false,
  },
  {
    key: "look.glass",
    label: "Glas",
    type: "select",
    options: [[undefined, "wie der Stil"], [true, "an – Hintergrund verschwimmt"], [false, "aus"]],
    when: (v) => v.look?.card !== false,
  },
  {
    key: "look.shadow",
    label: "Schatten",
    type: "select",
    options: [[undefined, "wie der Stil"], ["none", "keiner"], ["soft", "weich"], ["strong", "kräftig"]],
    when: (v) => v.look?.card !== false,
  },
  { key: "look.label", label: "Überschrift zeigen", type: "boolean", default: true },
  { key: "look.accent", label: "Akzentfarbe", type: "color" },
  { key: "look.ink", label: "Schriftfarbe", type: "color" },
  { key: "look.size", label: "Größe (%)", type: "number", min: 50, max: 200, step: 5, placeholder: "100" },
  { key: "look.opacity", label: "Deckkraft (%)", type: "number", min: 10, max: 100, step: 5, placeholder: "100" },
  { key: "look.padding", label: "Innenabstand (px)", type: "number", min: 0, max: 80, placeholder: "0" },
];

/** Bewegung einer einzelnen Kachel – im Studio unter „Bewegung“ → Seiten */
export const TILE_MOTION_FIELDS: Field[] = [
  {
    key: "look.motion",
    label: "Bewegung",
    type: "select",
    options: [
      [undefined, "wie die Seite"],
      ["soft", "ruhig"],
      ["spring", "federnd"],
      ["fade", "nur einblenden"],
      ["off", "aus – steht still"],
    ],
    help: "Wachsen, Hochzählen, Gleiten und Erscheinen nur dieser Kachel",
  },
  {
    key: "look.motion_duration",
    label: "Dauer (s)",
    type: "number",
    min: 0.2,
    max: 5,
    step: 0.1,
    placeholder: "wie die Seite",
    help: "z. B. 2.5: das Garagentor gleitet gemächlich, der Rest bleibt flott",
    when: (v) => v.look?.motion !== "off",
  },
];

/** Eigene Farben für Hell bzw. Dunkel */
export const colorFields = (mode: "dark" | "light"): Field[] => [
  { key: `design.colors.${mode}.bg`, label: "Hintergrund", type: "color" },
  { key: `design.colors.${mode}.ink`, label: "Schrift", type: "color" },
  { key: `design.colors.${mode}.accent`, label: "Akzent", type: "color" },
  { key: `design.colors.${mode}.card`, label: "Karten", type: "color" },
  { key: `design.colors.${mode}.card_opacity`, label: "Karten-Deckkraft (%)", type: "number", min: 0, max: 100, placeholder: "100" },
  { key: `design.colors.${mode}.good`, label: "Gut (grün)", type: "color" },
  { key: `design.colors.${mode}.alert`, label: "Warnung (rot)", type: "color" },
  { key: `design.colors.${mode}.cold`, label: "Kühl (blau)", type: "color" },
];

/** Karten aller Widgets (design.card_style) */
const CARD_STYLE_OPTIONS: [string | undefined, string][] = [
  [undefined, "wie der Stil"],
  ["solid", "gefüllt"],
  ["glass", "Glas"],
  ["outline", "nur Umriss"],
  ["none", "ohne Fläche"],
];

export const SHAPE_FIELDS: Field[] = [
  { key: "design.radius", label: "Eckenradius der Karten (px)", type: "number", min: 0, max: 80, placeholder: "wie Stil" },
  { key: "design.card_style", label: "Karten", type: "select", options: CARD_STYLE_OPTIONS },
  { key: "design.gap", label: "Abstand der Kacheln (px)", type: "number", min: 0, max: 64, placeholder: "16" },
  {
    key: "design.css",
    label: "Eigenes CSS (alle Displays)",
    type: "textarea",
    placeholder: ":host { --af-accent: #e0a060 }",
    help: "Für Fortgeschrittene: gilt im Display; Farben und Abstände über --af-…-Variablen.",
  },
];

export const ACTION_FORM: Field[] = [
  { key: "tap_action", label: "Beim Antippen", type: "object", fields: ACTION_FIELDS },
  { key: "hold_action", label: "Beim langen Drücken", type: "object", fields: ACTION_FIELDS },
];

export const ALIGN_FIELDS: Field[] = [
  { key: "align", label: "Waagerecht", type: "select", options: [[undefined, "links"], ["center", "mittig"], ["end", "rechts"]] },
  { key: "valign", label: "Senkrecht", type: "select", options: [[undefined, "oben"], ["center", "mittig"], ["end", "unten"]] },
  { key: "typeface", label: "Schrift", type: "select", options: [[undefined, "wie das Display"], ...FONT_OPTIONS.slice(1)] },
];

export const PAGE_FIELDS: Field[] = [
  { key: "name", label: "Name", type: "text" },
  { key: "duration", label: "Dauer (s)", type: "number", min: 3 },
  {
    key: "background.type",
    label: "Hintergrund",
    type: "select",
    options: [["none", "Stil-Farbe"], ["photo", "Foto"], ["camera", "Kamera / Webcam"], ["color", "Eigene Farbe"], ["music", "Musik-Cover (unscharf, wie beim Liedwechsel)"]],
  },
  { key: "background.color", label: "Farbe", type: "color", when: (v) => v.background?.type === "color" },
  { key: "background.entity", label: "Kamera", type: "entity", domains: ["camera"], when: (v) => v.background?.type === "camera" && !v.background?.url },
  {
    key: "background.url",
    label: "… oder Webcam-Link",
    type: "text",
    placeholder: "https://…",
    suggestions: WEBCAM_PRESETS,
    when: (v) => v.background?.type === "camera",
  },
  {
    key: "background.refresh",
    label: "Bild neu laden (s)",
    type: "number",
    min: 0,
    placeholder: "20",
    help: "0 = Livebild",
    when: (v) => v.background?.type === "camera",
  },
  { key: "background.name", label: "Ortsname", type: "text", help: "Klein unten rechts, z. B. „Cuxhaven“", when: (v) => v.background?.type === "camera" && !v.background?.sources?.length },
  {
    key: "background.sources",
    label: "Mehrere Webcams im Wechsel",
    type: "list",
    addLabel: "Webcam hinzufügen",
    help: "Bei jedem Erscheinen der Seite die nächste – ersetzt Kamera und Link oben",
    itemLabel: (it) => it.name || it.url || "Webcam",
    newItem: () => ({}),
    when: (v) => v.background?.type === "camera",
    fields: [
      { key: "url", label: "Webcam-Link", type: "text", placeholder: "https://… (Bild, MJPEG, .m3u8 oder YouTube)", suggestions: WEBCAM_PRESETS },
      { key: "name", label: "Ortsname", type: "text" },
      { key: "refresh", label: "Bild neu laden (s)", type: "number", min: 0, placeholder: "wie oben" },
    ],
  },
  {
    key: "background.shade",
    label: "Abdunkeln",
    type: "select",
    options: [
      [undefined, "normal – Text gut lesbar"],
      ["light", "leicht"],
      ["strong", "kräftig"],
      ["none", "aus – Originalbild"],
    ],
    help: "Dunkler Verlauf unten links, damit Uhr und Text auf hellen Bildern lesbar bleiben.",
    when: (v) => v.background?.type === "photo" || v.background?.type === "camera",
  },
  {
    key: "background.smart_place",
    label: "Infos dort, wo das Foto ruhig ist",
    type: "boolean",
    help: "Uhr, Datum und Co. rücken bei jedem Foto gemeinsam in die ruhigste Ecke (z. B. Himmel statt Gesicht); der dunkle Verlauf geht mit. Nur, wenn die Kacheln höchstens die halbe Fläche belegen.",
    when: (v) => v.background?.type === "photo",
  },
  {
    key: "background.weather_art",
    label: "Wetter im Hintergrund",
    type: "select",
    options: [
      [undefined, "aus"],
      ["large", "groß, rechts"],
      ["full", "über die ganze Seite"],
    ],
    help: "Das bewegte Wetterbild (Regen, Blitz, Schnee, Wind …) riesig und dezent hinter den Kacheln – vom Wetter der Wetter-Kachel dieser Seite. Bei still, E-Ink und „weniger Bewegung“ ruhig.",
    when: (v) => v.background?.type !== "photo" && v.background?.type !== "camera" && v.background?.type !== "music",
  },
  {
    key: "background.fx",
    label: "Lebendigkeit",
    type: "select",
    options: [
      [undefined, "aus"],
      ["light", "wanderndes Licht"],
      ["bokeh", "schwebende Lichter"],
      ["breathe", "sanftes Atmen"],
    ],
    help: "Ganz langsame Bewegung über dem Foto – zusätzlich zum Zoomen und Schwenken. Nie bei still, E-Ink und „weniger Bewegung“.",
    when: (v) => v.background?.type === "photo",
  },
  {
    key: "background.original",
    label: "Originalfarben",
    type: "boolean",
    help: "Das Foto wird nicht eingefärbt: keine Tönung in Stilfarben, kein Abdunkeln und kein warmer Schleier am Abend.",
    when: (v) => v.background?.type === "photo",
  },
  { key: "palette", label: "Helligkeit", type: "select", options: [["normal", "normal"], ["night", "gedimmt (wie nachts)"]] },
  {
    key: "tickers",
    label: "Laufbänder auf dieser Seite",
    type: "select",
    options: [
      [undefined, "wie eingestellt"],
      ["no_news", "ohne Nachrichten-Laufband"],
      ["no_home", "ohne Laufband für Zuhause"],
      ["none", "keine Laufbänder"],
    ],
    help: "Z. B. für Videos oder Fotos, bei denen die Bänder unten stören.",
  },
  {
    key: "distance",
    label: "Aus der Ferne",
    type: "select",
    options: [
      [undefined, "automatisch"],
      ["far", "eine große Hauptaussage, Kacheln erst beim Antippen"],
      ["near", "immer alle Kacheln"],
    ],
    help: "Wetter, Wäsche, Tagesvorschau und Energie-Bilanz sagen von weitem einen großen Satz. Antippen zeigt 45 Sekunden lang alle Kacheln, noch einmal Antippen öffnet das Dashboard. Automatisch: nur, wenn sonst nichts Wichtiges auf der Seite steht.",
  },
  { key: "show_if", label: "Nur anzeigen wenn …", type: "conditions" },
  { key: "boost_if", label: "Öfter zeigen, solange …", type: "conditions", help: "Z. B. Waschmaschine läuft oder jemand ist im Raum: die Seite kommt dann nach jeder anderen wieder." },
  { key: "kids", label: "Für Kinder", type: "boolean", help: "Im Kinder-Modus laufen nur Seiten mit diesem Haken. Den Kinder-Modus schaltest du im Menü des Displays (lange drücken) oder mit dem Schalter „Kinder-Modus“ in HA." },
  { key: "private", label: "Privat", type: "boolean", help: "Im Gäste-Modus nicht zeigen – z. B. Kameras oder wer wo ist. Den Gäste-Modus schaltest du im Menü des Displays (lange drücken) oder mit dem Schalter „Gäste-Modus“ in HA." },
  {
    key: "css",
    label: "Eigenes CSS (nur diese Seite)",
    type: "textarea",
    placeholder: ".cell[data-widget=\"uhr\"] { filter: drop-shadow(0 4px 20px #0008) }",
    help: "Für Fortgeschrittene: gilt innerhalb der Seite; Kacheln sind über .cell[data-widget=\"id\"] erreichbar.",
  },
];

/** Bewegung einer Seite – im Studio unter „Bewegung“ → Seiten (gilt auf allen Displays, die sie zeigen) */
export const PAGE_MOTION_FIELDS: Field[] = [
  { key: "transition.type", label: "Seitenwechsel", type: "select", options: [[undefined, "wie das Display"], ...TRANSITION_OPTIONS] },
  { key: "transition.duration", label: "Dauer des Wechsels (s)", type: "number", min: 0.2, max: 10, step: 0.1, placeholder: "wie das Display" },
  { key: "motion.style", label: "Zahlen und Diagramme", type: "select", options: [[undefined, "wie das Display"], ...MOTION_STYLE_OPTIONS] },
  { key: "motion.idle", label: "Solange die Seite steht", type: "select", options: [[undefined, "wie das Display"], ...MOTION_IDLE_OPTIONS] },
  { key: "motion.duration", label: "Dauer der Bewegung (s)", type: "number", min: 0.2, max: 5, step: 0.1, placeholder: "wie das Display", advanced: true },
  { key: "motion.strength", label: "Deutlichkeit", type: "select", options: [[undefined, "wie das Display"], ...MOTION_STRENGTH_OPTIONS], advanced: true },
  { key: "motion.stagger", label: "Karten nacheinander", type: "select", options: [[undefined, "wie das Display"], ...MOTION_STAGGER_OPTIONS], advanced: true },
  {
    key: "background.ambient",
    label: "Atmosphäre",
    type: "select",
    options: [[undefined, "wie das Display"], ...AMBIENT_OPTIONS],
    when: (v) => v.palette !== "night",
  },
];

/** Wie Momente erscheinen – statt plötzlich weich, von unten oder aus der Mitte */
export const MOMENT_ENTER_OPTIONS: [string | undefined, string][] = [
  ["fade", "sanft einblenden"],
  ["soft", "weich (aus der Unschärfe)"],
  ["rise", "von unten aufsteigen"],
  ["zoom", "aus der Mitte wachsen"],
  ["quick", "flott (kurz und schnell)"],
  ["none", "sofort, ohne Animation"],
];
/** Für alle Momente (Alle Displays → Bewegung) */
export const DESIGN_MOMENT_FIELDS: Field[] = [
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
  { key: "design.moments.enter", label: "Momente erscheinen", type: "select", options: [[undefined, "wie der Stil"], ...MOMENT_ENTER_OPTIONS], help: "„Wie der Stil“: jeder Stil auf seine Art – Fallblatt klappt herunter, Röhre glimmt auf, Glas wird scharf, Papier taucht aus der Tinte auf." },
  { key: "design.moments.duration", label: "Erscheinen (s)", type: "number", min: 0.2, max: 8, step: 0.1, placeholder: "wie der Stil", when: (v) => v.design?.moments?.enter !== "none" && v.design?.moments?.enter !== "quick" },
  { key: "design.moments.evening", label: "„Später erinnern“: heute Abend um", type: "text", placeholder: "18:00", help: "Ist es schon später, heißt der Knopf „morgen früh“." },
  { key: "design.moments.morning", label: "… morgen früh um", type: "text", placeholder: "07:00" },
  { key: "design.moments.exit", label: "Ausklingen (s)", type: "number", min: 0.2, max: 8, step: 0.1, placeholder: "0.4", help: "So lange blendet ein Moment beim Schließen aus" },
];
/** Je Moment – leer = wie für alle Momente */
export const EVENT_MOTION_FIELDS: Field[] = [
  { key: "enter", label: "Erscheinen", type: "select", options: [[undefined, "wie alle Momente"], ...MOMENT_ENTER_OPTIONS] },
  { key: "enter_duration", label: "Erscheinen (s)", type: "number", min: 0.2, max: 8, step: 0.1, placeholder: "wie alle Momente", when: (v) => v.enter !== "none", advanced: true },
  { key: "exit_duration", label: "Ausklingen (s)", type: "number", min: 0.2, max: 8, step: 0.1, placeholder: "wie alle Momente", advanced: true },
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
const corners: [string | undefined, string][] = [
  [undefined, "unten rechts"],
  ["bottom-left", "unten links"],
  ["top-right", "oben rechts"],
  ["top-left", "oben links"],
];
const titled = (v: Record<string, any>) => ["alarm", "live", "info"].includes(v.kind);
const is = (...kinds: string[]) => (v: Record<string, any>) => kinds.includes(v.kind);

/** Mehrere Displays: wo ein Moment erscheint (auch für Benachrichtigungen) */
const TARGET_FIELDS: Field[] = [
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
  { key: "from", label: "Nur wenn es vorher so stand", type: "text", placeholder: "beliebig", advanced: true, when: (v) => v.kind !== "media" },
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
    label: "Form",
    type: "select",
    options: [
      [undefined, "Karte"],
      ["headline", "Schlagzeile (Titel groß über die ganze Seite)"],
    ],
    when: is("info"),
    help: "Schlagzeile: Titel riesig, Zeile darunter klein, die Seite dahinter abgedunkelt und unscharf.",
  },
  { key: "duration", label: "Dauer (s)", type: "number", min: 3, placeholder: "60", when: is("info") },
  { key: "duration", label: "Dauer (s)", type: "number", min: 3, placeholder: "12 / Vollbild 15", when: is("media") },
  { key: "duration", label: "Mindestens (s)", type: "number", min: 3, placeholder: "60", when: is("page"), help: "Ab dem letzten Auslösen; solange ein Melder an ist, bleibt die Seite ohnehin." },
  { key: "max", label: "Höchstens (s)", type: "number", min: 3, when: is("alarm") },
  { key: "max", label: "Höchstens (s)", type: "number", min: 3, placeholder: "600", when: is("page"), help: "Obergrenze, auch wenn ein Melder dauerhaft an bleibt." },
  { key: "hold_after", label: "Nachlauf (s)", type: "number", min: 0, when: is("alarm", "page"), help: "So lange bleibt die Anzeige, nachdem der Auslöser wieder aus ist." },
  { key: "cooldown", label: "Abklingzeit (s)", type: "number", min: 0, when: is("live"), help: "Danach erst wieder zeigen – gegen Dauerfeuer." },
  { key: "cooldown", label: "Abklingzeit (s)", type: "number", min: 0, when: is("page"), help: "Nach dem Ende so lange nicht erneut zeigen." },
  { key: "at_night", label: "Auch nachts", type: "boolean" },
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

export const displayFields = (config: AmbiframeConfig): Field[] => [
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
  { key: "transition.type", label: "Übergang", type: "select", options: [[undefined, "wie alle Displays"], ...TRANSITION_OPTIONS], advanced: true },
  { key: "transition.duration", label: "Übergang (s)", type: "number", min: 0.2, max: 10, step: 0.1, placeholder: "wie alle Displays", advanced: true },
  { key: "night.entity", label: "Nacht, wenn an", type: "entity", domains: ["input_boolean", "binary_sensor", "switch", "schedule"] },
  { key: "night.page", label: "Nachtseite", type: "select", options: [[undefined, "eingebaut"], ...config.pages.map((p) => [p.id, p.name] as [string, string])] },
  { key: "night.tone", label: "Nachtfarbe", type: "select", options: [[undefined, "Bernstein"], ["red", "tiefes Rot (wie „Nachtwache“)"]], help: "Farbe gedimmter Seiten in der Nacht. Rot blendet am wenigsten." },
  { key: "control.enabled", label: "Bedienmodus", type: "boolean", default: true },
  {
    key: "nav",
    label: "Pfeile zum Blättern",
    type: "boolean",
    default: true,
    help: "Dezent unten links und rechts: vorherige und nächste Seite, ohne Ambiframe zu verlassen",
    when: (v) => v.control?.enabled !== false,
  },
  {
    key: "control.mode",
    label: "Bedienung",
    type: "select",
    options: [
      [undefined, "Dashboard über Ambiframe (Antippen)"],
      ["screensaver", "Dashboard in Fully, Ambiframe als Bildschirmschoner"],
    ],
    help: "Bildschirmschoner: Fully zeigt das Dashboard, nach der Wartezeit ohne Berührung erscheint Ambiframe. Klingel und Kamera holen Ambiframe sofort nach vorn. Fully wird automatisch umgestellt. Mit Hemma: dort den eigenen Bildschirmschoner ausschalten, sonst laufen zwei.",
    when: (v) => v.control?.enabled !== false,
  },
  {
    key: "control.dashboard",
    label: "Dashboard",
    type: "select",
    options: (v) => dashboardOptions(v.control?.dashboard),
    help: "Erscheint beim Antippen des Displays.",
    when: (v) => v.control?.enabled !== false,
  },
  {
    key: "control.dashboard",
    label: "Eigene Adresse",
    type: "text",
    placeholder: "/lovelace/kueche",
    help: "Statt der Auswahl oben, z. B. eine bestimmte Ansicht eines Dashboards.",
    advanced: true,
    when: (v) => v.control?.enabled !== false,
  },
  {
    key: "control.idle",
    label: "Zurück nach (s)",
    type: "number",
    min: 10,
    help: "Ohne Berührung so lange, bis Ambiframe wieder erscheint",
    when: (v) => v.control?.enabled !== false,
  },
  { key: "pause_minutes", label: "Pause endet nach (min)", type: "number", min: 0, placeholder: "60", help: "Für den Schalter „Pause“ in HA; 0 = nie" },
  {
    key: "watchdog.button",
    label: "Neustart-Taste",
    type: "entity",
    domains: ["button", "input_button"],
    help: "Wird gedrückt, wenn sich das Display nicht mehr meldet – z. B. Fully „Start-URL laden“.",
  },
  { key: "watchdog.after", label: "Neustart nach (s)", type: "number", min: 60, placeholder: "120", help: "So lange ohne Lebenszeichen, dann wird die Neustart-Taste gedrückt.", when: (v) => !!v.watchdog?.button },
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
    help: "Sind alle gewählten Personen unterwegs, geht der Bildschirm aus (mit Fully) – Klingel und andere Momente wecken ihn trotzdem. Leer = immer an.",
  },
  {
    key: "oled",
    label: "OLED-Schutz",
    type: "boolean",
    help: "Für OLED-Bildschirme: Die Anzeige wandert alle paar Minuten unmerklich um wenige Pixel, damit nichts einbrennt. Am besten zusammen mit „dunkel“.",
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
  { key: "history", label: "Mitteilungszentrale", type: "boolean", default: true, help: "Verlauf der Ereignisse – im Schnellmenü (lange drücken) unter „Mitteilungen“." },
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
      [undefined, "automatisch (aus beim Fernseher)"],
      [true, "an"],
      [false, "aus"],
    ],
    help: "Im Videostream (AirPlay, Kamera) ist das Laufband immer aus – dort würde es stehen bleiben oder ruckeln.",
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
];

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
    options: [[undefined, "wie alle Displays"], ...Object.entries(PALETTES).map(([id, p]): [string, string] => [id, p.name]), ["tagesverlauf", "Tagesverlauf"]],
  },
  { key: "design.fonts.display", label: "Schrift Uhr & Titel", type: "select", options: [[undefined, "wie alle Displays"], ...FONT_OPTIONS.slice(1)] },
  { key: "design.fonts.text", label: "Schrift Text", type: "select", options: [[undefined, "wie alle Displays"], ...FONT_OPTIONS.slice(1)] },
  { key: "design.type_breathe", label: "Schrift atmet mit dem Tag", type: "select", options: [[undefined, "wie alle Displays"], [true, "an"], [false, "aus"]], help: "Variable Titelschriften werden morgens etwas kräftiger und abends etwas feiner – so langsam, dass man es nicht sieht. Nicht bei E-Ink und „weniger Bewegung“." },
  { key: "design.ambient.type", label: "Animation", type: "select", options: [[undefined, "wie alle Displays"], ...AMBIENT_OPTIONS] },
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
  { key: "design.photo_colors", label: "Farben passend zum Foto", type: "select", options: [[undefined, "wie alle Displays"], [true, "an"], [false, "aus"]], help: "Akzent und Karten nehmen die Farben des gezeigten Fotos an – läuft Musik mit Cover-Farben, gehen die vor." },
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
  { key: "design.radius", label: "Eckenradius der Karten (px)", type: "number", min: 0, max: 80, placeholder: "wie alle Displays", advanced: true },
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
    key: "design.css",
    label: "Eigenes CSS (nur dieses Display)",
    type: "textarea",
    placeholder: ":host { --af-accent: #e0a060 }",
    help: "Ergänzt das CSS aus dem Design.",
    advanced: true,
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
  { key: "stream.interval", label: "Neues Bild alle (s)", type: "number", min: 0.2, max: 60, step: 0.1, placeholder: "0.2", help: "0,2 = flüssig; höher entlastet einen langsamen Home-Assistant-Rechner.", when: (v) => !!v.stream?.enabled, advanced: true },
  {
    key: "stream.renderer",
    label: "Puppet-Adresse",
    type: "text",
    placeholder: "automatisch",
    help: "Nur nötig, wenn Puppet nicht gefunden wird, z. B. http://homeassistant.local:10000",
    when: (v) => !!v.stream?.enabled,
    advanced: true,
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
      options: [
        [undefined, "abdunkeln"],
        ["off", "Bildschirm aus (Fully)"],
        ["page", "eine ruhige Seite zeigen"],
        ["none", "nichts ändern (nur Aufwach-Seite)"],
      ],
      when: sensing,
      help: "Momente wecken das Display immer.",
    },
    { key: "presence.dim", label: "Abdunkeln auf (%)", type: "number", min: 5, max: 90, placeholder: "25", when: (v) => sensing(v) && (v.presence?.idle ?? "dim") === "dim" },
    { key: "presence.idle_page", label: "Ruhige Seite", type: "select", options: [[undefined, "bitte wählen"], ...pages], when: (v) => sensing(v) && v.presence?.idle === "page", help: "Z. B. nur Fotos oder eine große Uhr." },
    { key: "presence.wake_page", label: "Beim Kommen zeigen", type: "select", options: [[undefined, "nichts Besonderes"], ...pages], when: sensing, help: "Einmal, wenn jemand nach dem Ruhen davorsteht – z. B. Termine und Pendelzeit." },
    { key: "presence.wake_seconds", label: "So lange (s)", type: "number", min: 5, max: 600, placeholder: "30", when: (v) => sensing(v) && !!v.presence?.wake_page },
    {
      key: "brightness.entity",
      label: "Helligkeit nach Raumlicht",
      type: "entity",
      domains: ["sensor"],
      help: "Ein Lichtsensor in Lux (z. B. vom Tablet über Fully). Tagsüber hell, abends sanft – ohne feste Uhrzeiten. Leer = aus.",
    },
    { key: "brightness.min", label: "Dunkelste Stufe (%)", type: "number", min: 1, max: 100, placeholder: "20", when: (v) => !!v.brightness?.entity },
    { key: "brightness.max", label: "Hellste Stufe (%)", type: "number", min: 1, max: 100, placeholder: "100", when: (v) => !!v.brightness?.entity },
    { key: "brightness.dark_lux", label: "Dunkel bis (lx)", type: "number", min: 0, placeholder: "5", when: (v) => !!v.brightness?.entity, advanced: true },
    { key: "brightness.bright_lux", label: "Hell ab (lx)", type: "number", min: 0, placeholder: "300", when: (v) => !!v.brightness?.entity, advanced: true },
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
    label: "Optik",
    type: "select",
    options: [
      [undefined, "Karte"],
      ["headline", "große Schlagzeile"],
    ],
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

export const DISPLAY_SOUND_FIELDS: Field[] = [
  { key: "sound.mute", label: "Stumm", type: "boolean", help: "Keine Töne auf diesem Display – Einblendungen bleiben" },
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
  { key: "sound.quiet.after", label: "Ruhezeit ab", type: "text", placeholder: "22:00", help: "In dieser Zeit spielt dieses Display keine Töne – Momente erscheinen trotzdem.", when: (v) => !v.sound?.mute },
  { key: "sound.quiet.before", label: "Ruhezeit bis", type: "text", placeholder: "07:00", when: (v) => !v.sound?.mute },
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

/** Design-Reiter, Abschnitt „Hell/Dunkel & Schrift“ */
export const LOOK_FIELDS: Field[] = [
  {
    key: "design.language",
    label: "Sprache",
    type: "select",
    options: [
      [undefined, "automatisch (wie der HA-Benutzer)"],
      ["de", "Deutsch"],
      ["en", "English"],
      ["nl", "Nederlands"],
      ["fr", "Français"],
    ],
    help: "Display, Studio und KI-Zusammenfassung",
  },
  { key: "design.mode", label: "Hell/Dunkel", type: "select", options: MODE_OPTIONS },
  { key: "design.fonts.display", label: "Schrift Uhr & Titel", type: "select", options: FONT_OPTIONS },
  { key: "design.fonts.text", label: "Schrift Text", type: "select", options: FONT_OPTIONS },
  { key: "design.type_breathe", label: "Schrift atmet mit dem Tag", type: "boolean", help: "Variable Titelschriften werden morgens etwas kräftiger und abends etwas feiner – so langsam, dass man es nicht sieht. Nicht bei E-Ink und „weniger Bewegung“." },
  {
    key: "design.palette",
    label: "Farbpalette",
    type: "select",
    options: [[undefined, "Farben des Stils"], ...Object.entries(PALETTES).map(([id, p]): [string, string] => [id, p.name]), ["tagesverlauf", "Tagesverlauf (wandert mit der Uhrzeit)"]],
    help: "Legt sich über den Stil; eigene Farben gehen vor.",
  },
  {
    key: "design.ha_theme",
    label: "HA-Theme",
    type: "select",
    options: () => [[undefined, "das in Home Assistant aktive"], ...formContext.themes.map((n): [string, string] => [n, n])],
    when: (v) => (v.design?.theme ?? v.theme) === "ha_theme",
    help: "Für den Stil „Wie mein HA-Theme“",
  },
  { key: "design.accent", label: "Akzentfarbe", type: "color", help: "Leer = Farbe des Stils" },
  {
    key: "design.text_size",
    label: "Textgröße",
    type: "select",
    options: [
      [undefined, "normal"],
      ["large", "groß (+15 %)"],
      ["xlarge", "sehr groß (+30 %)"],
      ["far", "aus der Ferne (+30 %, ohne Kleingedrucktes)"],
    ],
    help: "Kleinere Texte (Beschriftungen, Listen, Details) – für Lesen aus der Entfernung",
  },
  {
    key: "design.contrast",
    label: "Kontrast",
    type: "select",
    options: [
      [undefined, "normal (ruhig)"],
      ["high", "hoch (gedämpfte Schrift kräftiger)"],
    ],
  },
  {
    key: "design.evening",
    label: "Abendstimmung",
    type: "select",
    options: [["sun", "an: nach Sonnenuntergang wärmere Farben"], ["flow", "fließend: Farben werden mit dem Sonnenstand langsam wärmer"], ["off", "aus"]],
    help: "„An“ wirkt nur im dunklen Modus. „Fließend“ legt mit sinkender Sonne einen warmen Schleier über alles – morgens klar, abends warm, auch im hellen Modus.",
  },
  { key: "design.photo_colors", label: "Farben passend zum Foto", type: "boolean", help: "Akzent und Karten nehmen die Farben des gezeigten Fotos an – läuft Musik mit Cover-Farben, gehen die vor." },
  { key: "design.glass", label: "Glas", type: "select", options: [[undefined, "wie der Stil"], ["classic", "klassisch"], ["liquid", "Liquid Glass"]], help: "Wirkt bei Karten aus Milchglas (Stile wie Glas, Daheim, Aurora oder Karten „Glas“): helle Lichtkante, die mit dem Sonnenstand wandert, etwas kräftigere Farben hinter dem Glas. Geräte ohne Unschärfe-Effekt bleiben klassisch." },
  { key: "design.photo_tint", label: "Fotos tönen", type: "select", options: [[undefined, "aus – Originalfarben"], ["accent", "leicht in Akzentfarbe"], ["duotone", "zweifarbig (Duoton aus Hintergrund und Akzent)"]], help: "Legt einen Hauch der Farben über die Fotos, damit sie zum Stil passen – „zweifarbig“ macht daraus ein Duoton aus Hintergrund- und Akzentfarbe." },
  { key: "design.data_color.entity", label: "Daten als Farbe", type: "entity", domains: ["sensor", "input_number"], placeholder: "aus", help: "Ein Wert färbt Akzent und Hintergrund leicht ein – so liest man die Lage aus drei Metern. Feld leer = aus, dann gelten die Farben des Stils." },
  { key: "design.data_color.scale", label: "Farbskala", type: "select", options: [[undefined, "grün → rot (z. B. Strompreis)"], ["temperature", "blau → rot (Temperatur)"]], when: (v) => !!v.design?.data_color?.entity },
  { key: "design.data_color.low", label: "Wert für grün/blau", type: "number", step: 0.01, when: (v) => !!v.design?.data_color?.entity },
  { key: "design.data_color.high", label: "Wert für rot", type: "number", step: 0.01, when: (v) => !!v.design?.data_color?.entity },
];

/** Design-Reiter, Abschnitt „KI-Zusammenfassung“ */
export const SUMMARY_FIELDS: Field[] = [
  { key: "summary.enabled", label: "Zusammenfassung", type: "boolean", help: "Gemini (ai_task) fasst Wetter, Termine, Müll, Strom, Auto und Haus zusammen." },
  {
    key: "summary.times",
    label: "Erstellen um",
    type: "text",
    placeholder: "05:30, 12:00, 17:30",
    help: "Uhrzeiten mit Komma; jede ist eine Anfrage an die KI.",
    when: (v) => !!v.summary?.enabled,
  },
  { key: "summary.style", label: "Stil", type: "select", options: [[undefined, "Knapp, nur Fakten"], ["friendly", "Freundlich"]], when: (v) => !!v.summary?.enabled },
  {
    key: "summary.review",
    label: "Abendrückblick",
    type: "boolean",
    default: true,
    help: "Die Abend-Übersicht (ab 16 Uhr) beginnt mit dem Tag: wer an der Tür war, welche Geräte fertig wurden.",
    when: (v) => !!v.summary?.enabled,
  },
  {
    key: "summary.review_entities",
    label: "Werte für den Rückblick",
    type: "entities",
    help: "Tageswerte, die der Abendrückblick nennt – etwa Strom heute, Solar heute, Schritte oder Pakete.",
    when: (v) => !!v.summary?.enabled && v.summary?.review !== false,
  },
  {
    key: "summary.ai_task",
    label: "KI",
    type: "entity",
    domains: ["ai_task"],
    placeholder: "automatisch: Gemini",
    when: (v) => !!v.summary?.enabled,
  },
];

/** Design-Reiter, Abschnitt „Bewegung“ */
export const MOTION_FIELDS: Field[] = [
  { key: "design.ambient.type", label: "Animation", type: "select", options: [[undefined, "wie der Stil"], ...AMBIENT_OPTIONS], help: "Sehr ruhig; nachts aus. Pro Seite änderbar." },
  { key: "design.ambient.strength", label: "Stärke", type: "select", options: [[undefined, "dezent"], [2, "mittel"], [3, "deutlich"]], advanced: true },
  { key: "design.ambient.speed", label: "Tempo", type: "select", options: [[undefined, "langsam"], ["normal", "normal"]], advanced: true },
  { key: "design.ambient.color", label: "Farbe der Animation", type: "color", help: "Leer = passend zum Stil (Glitzer: Akzentfarbe)" },
  { key: "design.transition.type", label: "Seitenwechsel", type: "select", options: [[undefined, "wie der Stil"], ...TRANSITION_OPTIONS], help: "„Wie der Stil“: Papier blättert, Glas wird weich, Swiss schiebt, Art déco öffnet wie ein Vorhang – ruhige Stile blenden über." },
  { key: "design.transition.duration", label: "Dauer (s)", type: "number", min: 0.2, max: 10, step: 0.1, placeholder: "wie der Stil", advanced: true },
  {
    key: "design.cover_colors",
    label: "Farben passend zum Cover",
    type: "boolean",
    help: "Läuft Musik, nehmen Hintergrund, Akzent und Karten die Farben des Album-Covers an – danach blendet es weich zurück.",
  },
  { key: "design.cover_players", label: "Nur diese Player", type: "entities", domains: ["media_player"], help: "Leer = alle", when: (v) => !!v.design?.cover_colors },
  {
    key: "design.chart_motion",
    label: "Zahlen, Balken und Diagramme",
    type: "select",
    options: [[undefined, "wie der Stil"], ...MOTION_STYLE_OPTIONS],
    help: "Gilt für alle Balken, Kurven, Ringe und Zahlen. Beginnt erst, wenn der Seitenwechsel die Seite eingeblendet hat. Auf E-Ink und bei „weniger Bewegung“ immer still.",
  },
  { key: "design.motion.duration", label: "Dauer der Bewegung (s)", type: "number", min: 0.2, max: 5, step: 0.1, placeholder: "1.1", help: "z. B. 0.7 flott · 1.8 gemächlich", when: isMoving },
  { key: "design.motion.strength", label: "Deutlichkeit", type: "select", options: [[undefined, "normal"], ...MOTION_STRENGTH_OPTIONS.filter(([k]) => k !== "normal")], when: isMoving },
  { key: "design.motion.stagger", label: "Karten nacheinander", type: "select", options: [[undefined, "sanft"], ...MOTION_STAGGER_OPTIONS.filter(([k]) => k !== "soft")], when: isMoving },
  {
    key: "design.motion.highlight",
    label: "Neue Werte hervorheben",
    type: "select",
    options: [[undefined, "kurz aufleuchten"], ["arrow", "Pfeil ▲▼"], ["both", "aufleuchten und Pfeil"], ["off", "aus"]],
    help: "Wenn sich ein Wert ändert, während die Seite zu sehen ist – z. B. Strompreis oder Temperatur",
    when: isMoving,
  },
  {
    key: "design.motion.change",
    label: "Zahl ändert sich",
    type: "select",
    options: [[undefined, "Ziffern rollen wie bei einem Zählwerk"], ["count", "Zahl zählt hoch oder runter"]],
    help: "Wenn ein neuer Wert kommt, während die Seite zu sehen ist.",
    when: isMoving,
  },
  {
    key: "design.motion.react",
    label: "Kacheln reagieren",
    type: "select",
    options: [[undefined, "nein"], ["pulse", "ja – pulsieren beim Einschalten, hüpfen beim Ausschalten"]],
    help: "z. B. Tür geht auf: die Kachel pulsiert. Wäsche fertig: sie hüpft einmal.",
    when: isMoving,
  },
  {
    key: "design.motion.idle",
    label: "Solange eine Seite steht",
    type: "select",
    options: [[undefined, MOTION_IDLE_OPTIONS[0][1]], ...MOTION_IDLE_OPTIONS.slice(1)],
    help: "Lebendig: Licht wandert über die Wand, Gold schimmert, aktuelle Werte pulsieren – je nach Stil. Nie nachts, auf E-Ink oder bei „weniger Bewegung“.",
    when: isMoving,
  },
  { key: "design.motion.count", label: "Hochzählen", type: "select", options: [[undefined, "alle Zahlen"], ["big", "nur große Zahlen"], ["none", "keine"]], when: isMoving, advanced: true },
  {
    key: "design.motion.when",
    label: "Bewegen bei neuen Werten",
    type: "select",
    options: [[undefined, "ja – Zahlen und Balken gleiten zum neuen Wert"], ["page", "nein – nur beim Erscheinen der Seite"]],
    when: isMoving,
    advanced: true,
  },
];

/** Nachrichten-Laufband über allen Seiten (Alle Displays → Laufbänder) */
export const NEWS_BAND_FIELDS: Field[] = [
  { key: "design.news_band.enabled", label: "Auf allen Seiten zeigen", type: "boolean", help: "Läuft am unteren Rand – unabhängig davon, welche Seite gerade zu sehen ist. Pro Display abschaltbar (Display → Inhalte → Laufband)." },
  {
    key: "design.news_band.feeds",
    label: "Quellen",
    type: "list",
    addLabel: "Quelle",
    help: "Leer = Quellen in der Sprache der Anzeige.",
    itemLabel: (f) => NEWS_PRESETS.find(([id]) => id === f.value)?.[1] ?? f.value ?? "Quelle",
    newItem: () => ({ value: defaultFeeds()[0] }),
    fields: [{ key: "value", label: "Quelle", type: "text", check: "feed", suggestions: NEWS_PRESETS, placeholder: "bbc, tagesschau … oder https://…" }],
    when: (v) => !!v.design?.news_band?.enabled,
  },
  {
    key: "design.news_band.interleave",
    label: "Quellen mischen",
    type: "boolean",
    help: "Reihum aus allen Quellen, und jeder Durchlauf bringt andere Schlagzeilen – sonst immer die neuesten zuerst, egal von wem.",
    when: (v) => !!v.design?.news_band?.enabled,
  },
  {
    key: "design.news_band.mix",
    label: "Mit dem Laufband für Zuhause mischen",
    type: "boolean",
    help: "Ein Band statt zwei: Die Zeilen von Zuhause laufen vor den Meldungen. Wo das Nachrichten-Laufband aus ist (z. B. Fernseher), steht das Laufband für Zuhause weiter allein.",
    when: (v) => !!v.design?.news_band?.enabled,
  },
  { key: "design.news_band.speed", label: "Tempo (px/s)", type: "number", min: 10, max: 200, placeholder: "45", when: (v) => !!v.design?.news_band?.enabled },
];

/** Laufband für Zuhause (Alle Displays → Laufbänder) */
export const HOME_TICKER_FIELDS: Field[] = [
  {
    key: "design.ticker_look",
    label: "Form der Laufbänder",
    type: "select",
    options: [
      [undefined, "Passend zum Stil"],
      ["bar", "Leiste über die ganze Breite"],
      ["float", "Schwebend – abgerundet, mit Abstand zum Rand"],
      ["line", "Nur Linie – ohne Fläche, sanfter Verlauf"],
    ],
    help: "Gilt für beide Bänder. „Passend zum Stil“: schwebend bei Glas, Aurora, Verspielt …, nur Linie bei Editorial, Swiss …, sonst Leiste.",
  },
  {
    key: "design.ticker_detail",
    label: "Antippen zeigt Einzelheiten",
    type: "boolean",
    default: true,
    help: "Ein Tipp auf eine Zeile öffnet eine Ansicht mit allen Einzelheiten: welche Fenster offen sind, seit wann, der volle Text einer Warnung. Pro Zeile abschaltbar.",
  },
  {
    key: "design.home_ticker_speed",
    label: "Tempo (px/s)",
    type: "number",
    min: 10,
    max: 200,
    placeholder: "45",
    help: "Wie beim Nachrichten-Laufband. Das Band läuft nur, wenn die Zeilen nicht hineinpassen – sonst steht es still.",
  },
  {
    key: "design.home_ticker",
    label: "",
    type: "list",
    addLabel: "Zeile",
    itemLabel: (it) =>
      `${it.text || (it.kind === "batteries" ? t("Schwache Akkus") : it.kind === "warnings" ? t("Warnungen") : it.kind === "group" ? t("Gruppe") : it.kind === "music" ? t("Musik") : it.kind === "conflicts" ? t("Passt nicht zusammen") : it.kind === "history" ? t("Letzte Mitteilungen") : it.entity) || t("Zeile")}`,
    newItem: () => ({ entity: "", state: "on" }),
    fields: [
      { key: "enabled", label: "Zeigen", type: "boolean", default: true },
      {
        key: "kind",
        label: "Art",
        type: "select",
        options: [
          [undefined, "Eine Entität"],
          ["group", "Gruppe (z. B. alle offenen Fenster)"],
          ["conflicts", "Passt nicht zusammen (Fenster offen + Heizung, Regen, niemand da)"],
          ["batteries", "Alle schwachen Akkus"],
          ["warnings", "Warnungen (DWD, NINA …)"],
          ["music", "Musik – was gerade läuft"],
          ["history", "Letzte Mitteilungen des Displays"],
        ],
      },
      {
        key: "checks",
        label: "Prüfen",
        type: "multi",
        options: () => [
          ["heating", "Fenster offen, Heizung im selben Bereich läuft"],
          ["rain", "Fenster offen, es regnet"],
          ["away", "Fenster offen, niemand zu Hause"],
        ],
        help: "Nichts gewählt = alle. Fenster und Türen: alle Sensoren mit Geräteklasse Fenster/Tür/Öffnung – Heizung und Fenster brauchen denselben Bereich.",
        when: (v) => v.kind === "conflicts",
      },
      { key: "entities", label: "Nur diese Fenster/Türen", type: "entities", domains: ["binary_sensor"], help: "Leer = alle automatisch", when: (v) => v.kind === "conflicts" },
      { key: "exclude", label: "Nicht melden", type: "entities", domains: ["binary_sensor"], help: "z. B. die Gartentür, die im Sommer offen steht", when: (v) => v.kind === "conflicts" },
      { key: "after", label: "Erst nach (Minuten)", type: "number", min: 0, placeholder: "2", help: "Kurzes Lüften oder Durchgehen ist kein Hinweis wert.", when: (v) => v.kind === "conflicts" },
      { key: "text", label: "Text (Heizung)", type: "text", placeholder: "{area}: Fenster offen, Heizung läuft", help: "{area} = Bereich", when: (v) => v.kind === "conflicts" },
      { key: "entities", label: "Player", type: "entities", domains: ["media_player"], help: "Leer = alle Player. Gruppen zeigen jeden Titel nur einmal.", when: (v) => v.kind === "music" },
      { key: "text", label: "Text", type: "text", placeholder: "{title} – {artist} · {where}", help: "{title}, {artist}, {album}, {where} (Raum)", when: (v) => v.kind === "music" },
      { key: "cover", label: "Cover zeigen", type: "boolean", default: true, when: (v) => v.kind === "music" },
      { key: "entity", label: "Entität", type: "entity", when: (v) => !v.kind },
      { key: "entities", label: "Entitäten der Gruppe", type: "entities", help: "Treffen mehrere zu, steht eine Zeile statt vieler – ein Tipp zeigt die einzelnen.", when: (v) => v.kind === "group" },
      {
        key: "text",
        label: "Text",
        type: "text",
        placeholder: "Name der Entität",
        help: "In Gruppen: {n} = Anzahl, {names} = Namen, z. B. „{n} Fenster offen“. Bei einer Entität: {state}, ein Attribut wie {message} oder eine andere Entität wie {sensor.ladestand}.",
        when: (v) => !v.kind || v.kind === "group",
      },
      {
        key: "names",
        label: "Namen in der Zeile",
        type: "select",
        options: [
          [undefined, "Name der Entität"],
          ["area", "Bereich (Flur, Keller …)"],
        ],
        when: (v) => v.kind === "group",
      },
      { key: "min", label: "Erst ab (Anzahl)", type: "number", min: 1, placeholder: "1", help: "z. B. 2: erst zeigen, wenn mindestens zwei zutreffen", when: (v) => v.kind === "group" },
      {
        key: "state",
        label: "Zeigen bei Zustand",
        type: "text",
        placeholder: "on",
        help: "Mehrere mit Komma (cleaning,returning), ein ! davor heißt „alle außer“ (!none).",
        when: (v) => (!v.kind || v.kind === "group") && v.above == null && v.below == null,
      },
      { key: "below", label: "… oder Wert unter", type: "number", when: (v) => !v.kind || v.kind === "group" },
      { key: "above", label: "… oder Wert über", type: "number", when: (v) => !v.kind || v.kind === "group" },
      { key: "after", label: "Erst nach (Minuten)", type: "number", min: 0, help: "z. B. 20: Fenster erst melden, wenn es 20 Minuten offen steht", when: (v) => !v.kind || v.kind === "group" },
      {
        key: "hold",
        label: "Stehen lassen (Minuten)",
        type: "number",
        min: 0,
        placeholder: "0",
        help: "Die Zeile bleibt so lange stehen, auch wenn der Zustand schon vorbei ist – z. B. 2 bei „Bewegung erkannt“ oder der Klingel.",
        when: (v) => v.kind !== "warnings" && v.kind !== "music",
      },
      { key: "minutes", label: "Wie weit zurück (Minuten)", type: "number", min: 1, placeholder: "60", when: (v) => v.kind === "history" },
      { key: "below", label: "Melden unter (%)", type: "number", min: 1, max: 100, placeholder: "15", when: (v) => v.kind === "batteries" },
      { key: "exclude", label: "Nicht melden", type: "entities", domains: ["sensor", "binary_sensor"], when: (v) => v.kind === "batteries" },
      {
        key: "warn_entities",
        label: "Warn-Entitäten",
        type: "entities",
        domains: ["binary_sensor", "sensor"],
        help: "Leer = alle aktiven Warnungen von NINA und DWD automatisch – mit ihrem Text, rot und vor allen anderen Zeilen.",
        when: (v) => v.kind === "warnings",
      },
      { key: "icon", label: "Icon", type: "icon" },
      { key: "detail", label: "Antippen zeigt Einzelheiten", type: "boolean", default: true },
      { key: "show_if", label: "Nur wenn außerdem …", type: "conditions", help: "Eigene Kombinationen – z. B. Zeile „Fenster offen“ nur, wenn auch die Heizung an ist." },
      { key: "displays", label: "Nur auf diesen Displays", type: "multi", options: () => formContext.displays, help: "Nichts gewählt = auf allen" },
    ],
  },
];

export const DESIGN_FIELDS: Field[] = [
  {
    key: "photos.folder",
    label: "Fotos aus Home Assistant",
    type: "text",
    placeholder: "media-source://media_source/local/ambiframe",
    help: "Ordner oder Album aus HA → Medien – auch Immich, Synology Photos & Co., wenn sie in HA eingebunden sind.",
  },
  {
    key: "photos.icloud",
    label: "iCloud-Album",
    type: "text",
    placeholder: "https://photos.icloud.com/shared/album/…",
    help: "Fotos-App → Album teilen → „Öffentliche Website“ an → Link kopieren. Wird mit dem Ordner gemischt.",
  },
  {
    key: "photos.google",
    label: "Google-Fotos-Album",
    type: "text",
    placeholder: "https://photos.app.goo.gl/…",
    help: "Album → Teilen → Link erstellen. Inoffiziell (Google bietet dafür keine Schnittstelle mehr) und bis etwa 300 Fotos.",
  },
  { key: "photos.placeholder", label: "Platzhalter-Bilder", type: "select", options: PLACEHOLDER_OPTIONS, help: "Solange keine eigenen Fotos da sind." },
  {
    key: "photos.placeholder_mix",
    label: "Platzhalter untermischen",
    type: "boolean",
    help: "Auch zwischen die eigenen Fotos",
    when: (v) => (v.photos?.placeholder ?? "bing") !== "none",
  },
  {
    key: "photos.bing_market",
    label: "Bing-Region",
    type: "select",
    options: [
      [undefined, "wie die Sprache von Home Assistant"],
      ["de-DE", "Deutschland"],
      ["de-AT", "Österreich"],
      ["de-CH", "Schweiz"],
      ["en-US", "USA"],
      ["en-GB", "United Kingdom"],
      ["en-CA", "Canada"],
      ["en-AU", "Australia"],
      ["en-IN", "India"],
      ["fr-FR", "France"],
      ["es-ES", "España"],
      ["it-IT", "Italia"],
      ["nl-NL", "Nederland"],
      ["ja-JP", "日本"],
      ["zh-CN", "中国"],
      ["pt-BR", "Brasil"],
    ],
    help: "Bilder und Bildunterschriften der Bing-Bilder des Tages",
    when: (v) => (v.photos?.placeholder ?? "bing") === "bing",
    advanced: true,
  },
  { key: "photos.credit", label: "Bildunterschrift", type: "boolean", help: "Ort oder Titel und Urheber, soweit die Quelle sie liefert" },
  {
    key: "photos.portrait",
    label: "Hochkant-Fotos",
    type: "select",
    options: [
      [undefined, "zwei nebeneinander"],
      ["fit", "ganz zeigen, unscharf hinterlegt"],
      ["fill", "füllend zuschneiden"],
    ],
    help: "Wie Hochkant-Fotos auf einem Display im Querformat erscheinen",
  },
];

/** Ken-Burns der Fotos – im Studio unter „Bewegung“ */
export const PHOTO_MOTION_FIELDS: Field[] = [
  {
    key: "photos.motion",
    label: "Foto-Bewegung",
    type: "select",
    options: [
      ["off", "aus – Foto steht"],
      ["soft", "sanft"],
      [undefined, "normal"],
      ["strong", "deutlich"],
    ],
    help: "Langsames Zoomen und Schwenken – die Richtung wechselt von Foto zu Foto",
  },
];

/* ───────── Vorlagen und Standardwerte ───────── */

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
    case "agenda":
      return { calendars: allOf(hass, "calendar").slice(0, 1) };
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

export const PAGE_TEMPLATES: { id: string; name: string; build: (hass?: Hass) => Omit<PageConfig, "id" | "name"> }[] = [
  { id: "leer", name: "Leere Seite", build: () => ({ duration: 30, background: { type: "none" }, palette: "normal", widgets: [] }) },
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
    name: "tagesschau in 100 Sekunden",
    build: () => ({
      duration: 110,
      background: { type: "none" },
      palette: "normal",
      widgets: [w("video", "newsvideo", 0, 0, 12, 8, { label: false })],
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
    id: "tagesvorschau",
    name: "Tagesvorschau am Morgen",
    build: (hass) => ({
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
    build: () => ({ name: t("Warnung"), enabled: true, entity: "", to: "on", kind: "info", icon: "warning", title: t("Warnung"), where: "", text_attribute: "headline", at_night: true, duration: 120 }),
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
