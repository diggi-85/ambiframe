// Neuer Moment: was der Assistent anbietet, welche Zustände ein Gerät meldet, was noch fehlt – und das Eintragen.
import { t } from "../i18n";
import type { AmbiframeConfig, EventConfig, Hass } from "../types";
import { eventFields, uniqueId } from "./schemas";
import type { Field } from "./form";
import { MOMENT_TEMPLATES, finishedOf, guessTrigger, live, momentFrom, type MomentTemplate } from "./suggest";
import { SOUNDS } from "../sound";
import { entityName } from "./moment-text";

export const momentTemplate = (id: string): MomentTemplate => MOMENT_TEMPLATES.find((m) => m.id === id)!;

export const MOMENT_GROUPS: { label: string; ids: string[] }[] = [
  { label: "An der Tür", ids: ["klingel", "bewegung", "post", "zuhause"] },
  { label: "Im Haushalt", ids: ["waesche", "muell", "strom", "fenster", "heizung", "markise", "rolladen", "garage"] },
  { label: "Für dich", ids: ["musik", "geburtstag", "warnung", "nacht"] },
  { label: "Selbst bestimmen", ids: ["eigen", "seite", "taste"] },
];

/** Nur diese Geräte zur Auswahl – wo jedes andere keinen Sinn ergibt */
export const TRIGGER_DOMAINS: Record<string, string[]> = {
  bewegung: ["binary_sensor"],
  geburtstag: ["calendar"],
  zuhause: ["person", "device_tracker"],
};
/** Hier wählt man mehrere Geräte auf einmal */
export const MANY_DEVICES = new Set(["fenster", "rolladen"]);

/* ───────── Zustände ───────── */

const STATES: Record<string, string[]> = {
  person: ["home", "not_home"],
  device_tracker: ["home", "not_home"],
  cover: ["open", "closed"],
  lock: ["unlocked", "locked"],
  sun: ["below_horizon", "above_horizon"],
  media_player: ["playing", "paused", "off"],
  vacuum: ["cleaning", "docked", "error"],
  alarm_control_panel: ["triggered", "armed_away", "disarmed"],
  timer: ["active", "idle"],
  weather: ["rainy", "pouring", "snowy", "lightning", "fog", "sunny"],
  event: ["*"],
  button: ["*"],
  input_button: ["*"],
  scene: ["*"],
};
const ON_OFF = new Set("binary_sensor input_boolean switch light fan calendar schedule siren automation script remote humidifier update".split(" "));

/** Meldet Zahlen oder Zeiten: ein Moment kommt dann nur bei genau diesem Wert */
export const onlyNumbers = (hass: Hass | undefined, id: string): boolean => {
  const s = hass?.states[id];
  if (/^(number|input_number|counter)\./.test(id)) return true;
  if (!s || !id.startsWith("sensor.")) return false;
  return s.attributes.unit_of_measurement !== undefined || s.attributes.device_class === "timestamp" || (s.state !== "" && Number.isFinite(Number(s.state)));
};

/** Zustände, bei denen sich ein Gerät melden kann; leer = unbekannt, dann tippt man ihn ein */
export const statesOf = (hass: Hass | undefined, id: string): string[] => {
  const domain = id.split(".")[0];
  if (ON_OFF.has(domain)) return ["on", "off"];
  const a = hass?.states[id]?.attributes;
  return STATES[domain] ?? (a?.options as string[] | undefined) ?? (domain === "climate" ? (a?.hvac_modes as string[] | undefined) : undefined) ?? [];
};

/** Auslöser wechseln: der Zustand muss zum neuen Gerät passen, sonst löst der Moment nie aus */
export const withTrigger = (hass: Hass | undefined, ev: EventConfig, entity: string | undefined): EventConfig => {
  const next = { ...ev, entity };
  delete next.event_types;
  delete next.entities;
  if (!entity) return next;
  const states = statesOf(hass, entity);
  const done = finishedOf(states);
  return withState(next, states.includes(ev.to ?? "") ? ev.to! : (done ?? states[0] ?? (ev.kind === "control" ? "*" : "")));
};

export const withState = (ev: EventConfig, to: string): EventConfig => {
  const next = { ...ev, to };
  // Fertig = war vorher an. Damit verschwindet die Erinnerung auch, sobald das Gerät wieder läuft.
  if (to === "off" && ev.kind === "info") next.from = "on";
  else delete next.from;
  return next;
};

/* ───────── Vorschläge ───────── */

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
/** Gibt es dafür schon einen Moment? Mit Bedingung zählt die Bedingung: Regen und Sonnenuntergang lösen mehreres aus */
const served = (hass: Hass | undefined, events: EventConfig[], g: Partial<EventConfig>): boolean => {
  // Gleicher Name zählt auch: die Waschmaschine meldet sich oft als Schalter und als Status-Sensor
  const names = (e: Partial<EventConfig>) => [e.entity, ...(e.entities ?? [])].filter((x): x is string => !!x).map((x) => entityName(hass, x));
  const mine = names(g);
  return events.some((e) => (g.show_if ? same(e.show_if, g.show_if) : !e.show_if?.length && names(e).some((x) => mine.includes(x))));
};
/** Davon braucht man selten einen zweiten */
const ONCE: Record<string, EventConfig["kind"]> = { klingel: "alarm", bewegung: "live", musik: "media" };

/** Passt zu diesem Zuhause: der Auslöser ist da, meldet etwas und hat noch keinen Moment. Mit dem Gerät, um das es geht (bei mehreren ohne). */
export const suitedMoments = (hass: Hass | undefined, events: EventConfig[], max = 6): { template: MomentTemplate; entity?: string }[] =>
  ["klingel", "bewegung", "waesche", "fenster", "heizung", "warnung", "muell", "post", "markise", "garage", "rolladen", "musik", "geburtstag", "strom"]
    .flatMap((id) => {
      const g = guessTrigger(hass, id, events);
      const entity = g.entity ?? g.entities?.[0];
      if (!entity || !live(hass, entity) || served(hass, events, g) || (id === "bewegung" && !g.camera)) return [];
      if (ONCE[id] && events.some((e) => e.kind === ONCE[id])) return [];
      // „Garagentor“ statt „Sonne“; am Fenster mit Heizung ist das Fenster der Auslöser
      const about = MANY_DEVICES.has(id) || (g.entities?.length ?? 0) > 1 ? undefined : id === "heizung" ? entity : (g.answers?.[0]?.entity ?? entity);
      return [{ template: momentTemplate(id), entity: about }];
    })
    .slice(0, max);

/** Entwurf aus einer Vorlage – mit einem Zustand, den der gefundene Auslöser wirklich meldet */
export const draftMoment = (hass: Hass | undefined, m: MomentTemplate, config: AmbiframeConfig): EventConfig => {
  const ev = momentFrom(hass, m, m.id, config.events);
  if (ev.kind === "page") ev.page = config.pages[0]?.id;
  const states = ev.entity && !m.needs ? statesOf(hass, ev.entity) : [];
  return states.length && !states.includes(ev.to ?? "") ? withTrigger(hass, ev, ev.entity) : ev;
};

/** Andere Geräte gewählt: Auslöser, Bedingung und Knopf ziehen gemeinsam um, der Rest bleibt, wie er ist */
export const withDevices = (hass: Hass | undefined, m: MomentTemplate, ev: EventConfig, devices: string[]): EventConfig => {
  const next = { ...ev };
  for (const k of ["entity", "entities", "show_if", "answers"] as const) delete next[k];
  return { ...next, ...guessTrigger(hass, m.id, [], devices) };
};

/* ───────── Prüfen und eintragen ───────── */

/** Was noch fehlt – dieselben Regeln wie beim Speichern (validation.py), "" = vollständig */
export const missingInMoment = (m: MomentTemplate, ev: EventConfig, hass: Hass | undefined, config: AmbiframeConfig): string => {
  if (ev.kind === "media") return ev.entities?.length ? "" : t("Wähle mindestens einen Player.");
  // Fester Auslöser: alle Geräte abgewählt ist etwas anderes als keine da
  if (!ev.entity) return !m.needs ? t("Wähle das Gerät, das sich melden soll.") : guessTrigger(hass, m.id).entity ? t("Wähle mindestens ein Gerät.") : t(m.why!);
  if (!ev.to) return t("Wähle, wobei es sich melden soll.");
  if (ev.kind === "live" && !ev.camera) return t("Wähle eine Kamera.");
  if (["alarm", "live", "info"].includes(ev.kind) && !ev.title.trim()) return t("Gib dem Moment einen Titel.");
  if ((ev.kind === "page" || ev.action === "page") && !config.pages.some((p) => p.id === ev.page)) return t("Wähle die Seite, die erscheinen soll.");
  return "";
};

/** Felder des Moment-Editors in der gewünschten Reihenfolge; der Ton als Auswahl statt als Textfeld */
export const momentFields = (config: AmbiframeConfig, ev: EventConfig, keys: string[]): Field[] =>
  eventFields(config)
    .filter((f) => keys.includes(f.key) && (!f.when || f.when(ev as unknown as Record<string, any>)))
    .sort((a, b) => keys.indexOf(a.key) - keys.indexOf(b.key))
    .map((f) =>
      f.key === "sound"
        ? { key: "sound", label: "Ton", type: "select", options: [[undefined, t("kein Ton")], ...(config.sounds ?? []).map((s) => [s.id, s.name] as [string, string]), ...SOUNDS] }
        : f,
    );

export interface NewMoment {
  event: EventConfig;
  displays: string[];
}

/** Alles auf einmal eintragen – ein Schritt „Rückgängig“ nimmt es wieder weg. Gibt die ID des neuen Moments zurück. */
export const applyMoment = (c: AmbiframeConfig, n: NewMoment): string => {
  const known = c.events.map((e) => e.id);
  const id = uniqueId(n.event.id, known);
  const name = n.event.name?.trim() || n.event.title;
  c.events.push({ ...structuredClone(n.event), id, name });
  for (const d of c.displays) {
    const on = n.displays.includes(d.id);
    if (d.events === "all") {
      if (!on) d.events = [...known];
    } else if (on) d.events = [...d.events, id];
  }
  return id;
};
