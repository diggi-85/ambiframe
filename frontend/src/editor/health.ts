// Gesundheitscheck für den Editor: Was fehlt, was hängt, was wird nie gezeigt?
// Reine Logik – der Editor zeigt die Liste und springt mit „Zeigen“ an die richtige Stelle.
import { writable } from "../calendar";
import { placeholderOf } from "../data";
import { reloadRhythm, type HealthLog } from "../display/health";
import { t } from "../i18n";
import { roomName } from "../rooms";
import type { AmbiframeConfig, Hass } from "../types";
import { allTiles } from "../util";
import { WIDGETS } from "../widgets/registry";

export type HealthLevel = "error" | "warn" | "info";

export interface HealthGo {
  tab: "seiten" | "wiedergabe" | "ereignisse" | "design";
  pageId?: string;
  widgetId?: string;
  eventId?: string;
  displayId?: string;
  /** „Was darf man hier?“ samt Räumen */
  touch?: boolean;
}

export interface HealthIssue {
  level: HealthLevel;
  text: string;
  go?: HealthGo;
}

export interface DisplayHealth {
  online: boolean;
  last_seen: string | null;
  clients: { name: string; version: string | null; safe?: string | null; health?: { log?: HealthLog[] } | null }[];
}

/** Ergebnis der Fotoprüfung (asynchron im Editor ermittelt) */
export interface PhotoHealth {
  folder: number | null;
  icloud: number | null;
}

/** Domänen, deren IDs in der Konfiguration als Entität gelten (alles andere ist Text, Link, Icon …) */
const DOMAINS = new Set(
  (
    "sensor binary_sensor weather camera calendar light switch media_player person device_tracker input_boolean input_number " +
    "input_select input_text input_datetime input_button cover climate vacuum fan lock button event image todo zone sun " +
    "alarm_control_panel automation script scene select number update ai_task water_heater humidifier siren valve " +
    "lawn_mower text time date schedule counter timer group remote"
  ).split(" "),
);
const ENTITY = /^([a-z_]+)\.[a-z0-9_]+$/;

/** Alle Entitäts-IDs in einem Teil der Konfiguration (Optionen, Bedingungen, Aktionen …) */
const entitiesIn = (value: unknown, out = new Set<string>()): Set<string> => {
  if (typeof value === "string") {
    const m = ENTITY.exec(value);
    if (m && DOMAINS.has(m[1])) out.add(value);
  } else if (Array.isArray(value)) {
    for (const v of value) entitiesIn(v, out);
  } else if (value && typeof value === "object") {
    // Dienste wie light.turn_on sehen aus wie Entitäten
    for (const [k, v] of Object.entries(value)) if (k !== "perform") entitiesIn(v, out);
  }
  return out;
};

const OFFLINE_MINUTES = 15;

export const checkHealth = (
  config: AmbiframeConfig,
  hass: Hass | undefined,
  status: Record<string, DisplayHealth> = {},
  photos?: PhotoHealth,
  version?: string,
): HealthIssue[] => {
  const issues: HealthIssue[] = [];
  const states = hass?.states ?? {};
  const known = Object.keys(states).length > 0;

  // Entitäten: fehlt ganz (umbenannt/gelöscht) oder gerade nicht verfügbar – pro Entität eine Zeile mit allen Fundstellen.
  // Ist ein ganzes Gerät aus, gibt es dafür nur eine Zeile; läuft es, hat ein einzelner Wert oft nur Pause (Restzeit im Stand)
  const found = new Map<string, { level: HealthLevel; device?: string; wheres: string[]; go: HealthGo }>();
  let running: Set<string> | undefined;
  const isRunning = (device: string): boolean => {
    running ??= new Set(Object.values(hass?.entities ?? {}).flatMap((e) => (e.device_id && states[e.entity_id] && states[e.entity_id].state !== "unavailable" ? [e.device_id] : [])));
    return running.has(device);
  };
  // Hängt eine Bedingung an dem Gerät, ist eingeplant, dass es zeitweise aus ist (3D-Drucker)
  const planned = new Set([...entitiesIn([...config.pages.map((p) => p.show_if), ...allTiles(config).map((w) => w.show_if)])].map((id) => hass?.entities?.[id]?.device_id));
  const entityCheck = (value: unknown, where: string, go: HealthGo) => {
    if (!known) return;
    for (const id of entitiesIn(value)) {
      const s = states[id];
      if (s && s.state !== "unavailable") continue;
      const device = (s && hass?.entities?.[id]?.device_id) || undefined;
      const off = device && !isRunning(device);
      // restored: Die Integration liefert diese Entität nicht mehr
      const level: HealthLevel = !s ? "error" : !device ? "warn" : off ? (planned.has(device) ? "info" : "warn") : s.attributes.restored ? "warn" : "info";
      const key = off ? device : id;
      const hit = found.get(key) ?? { level, device: off ? device : undefined, wheres: [], go };
      if (!hit.wheres.includes(where)) hit.wheres.push(where);
      found.set(key, hit);
    }
  };
  for (const page of config.pages) {
    entityCheck([page.show_if, page.background], t("Seite „{name}“", { name: page.name }), { tab: "seiten", pageId: page.id });
    for (const w of page.widgets) {
      entityCheck([w.options, w.show_if, w.tap_action, w.hold_action], t("Seite „{name}“", { name: page.name }), {
        tab: "seiten",
        pageId: page.id,
        widgetId: w.id,
      });
    }
  }
  // „Eintragen“ an, aber kein Kalender der Kachel nimmt etwas an: Der Knopf erschiene nie
  for (const page of known ? config.pages : [])
    for (const w of page.widgets)
      if (w.type === "agenda" && w.options.add && w.options.calendars?.length && !writable(hass, w.options.calendars).length)
        issues.push({ level: "warn", text: t("Seite „{name}“: Keiner der Kalender nimmt Einträge vom Display an", { name: page.name }), go: { tab: "seiten", pageId: page.id, widgetId: w.id } });
  for (const w of config.fixed ?? []) entityCheck([w.options, w.show_if, w.tap_action, w.hold_action], t("Feste Kachel „{name}“", { name: t(WIDGETS[w.type]?.name ?? w.type) }), { tab: "seiten", pageId: config.pages[0]?.id, widgetId: w.id });
  for (const ev of config.events) {
    if (ev.enabled === false) continue;
    entityCheck(ev, t("Ereignis „{name}“", { name: ev.name || ev.title || ev.id }), { tab: "ereignisse", eventId: ev.id });
  }
  for (const d of config.displays) {
    entityCheck([d.night, d.watchdog, d.playlist], t("Display „{name}“", { name: d.name }), { tab: "wiedergabe", displayId: d.id });
    if (d.watchdog?.app && hass?.services?.notify && !hass.services.notify[d.watchdog.app])
      issues.push({ level: "warn", text: t("„{name}“: Die HA-App zum Neuladen gibt es nicht mehr – wähle sie neu aus", { name: d.name }), go: { tab: "wiedergabe", displayId: d.id } });
  }
  // Räume zum Bedienen: nur, was ganz fehlt – Lampen hinter einem Wandschalter sind ständig nicht erreichbar
  const operated = config.displays.filter((d) => d.touch === "control");
  if (operated.length && known) {
    const areas = hass?.areas ?? {};
    for (const r of config.rooms ?? []) {
      const go: HealthGo = { tab: "wiedergabe", displayId: (operated.find((d) => d.room === r.id) ?? operated[0]).id, touch: true };
      const name = roomName(hass, r);
      const gone = r.entities.filter((id) => !states[id]);
      if (gone.length) issues.push({ level: "error", text: t("Raum „{name}“: {list} gibt es nicht (mehr)", { name, list: gone.join(", ") }), go });
      if (Object.keys(areas).length && !areas[r.id]) issues.push({ level: "warn", text: t("Raum „{name}“: Den Bereich gibt es in Home Assistant nicht mehr", { name }), go });
    }
    for (const d of operated)
      if (d.room && !config.rooms?.some((r) => r.id === d.room && r.entities.length))
        issues.push({ level: "warn", text: t("Display „{name}“: Für seinen Raum ist nichts zum Bedienen ausgewählt", { name: d.name }), go: { tab: "wiedergabe", displayId: d.id, touch: true } });
  }
  entityCheck(config.summary, t("KI-Zusammenfassung"), { tab: "design" });
  for (const [id, hit] of found) {
    const where = hit.wheres.length > 2 ? `${hit.wheres.slice(0, 2).join(", ")} …` : hit.wheres.join(", ");
    issues.push({
      level: hit.level,
      text: hit.device
        ? t("„{name}“ ist aus oder nicht erreichbar – {where}", { name: hass?.devices?.[id]?.name_by_user || hass?.devices?.[id]?.name || id, where })
        : hit.level === "error"
          ? t("{id} gibt es nicht (mehr) – {where}", { id, where })
          : t("{id} ist nicht verfügbar – {where}", { id, where }),
      go: hit.go,
    });
  }

  // Displays: lange nicht gemeldet, Notfallmodus, alte Version
  const now = Date.now();
  // leer = noch nicht geladen, dann lieber nichts behaupten
  for (const d of Object.keys(status).length ? config.displays : []) {
    const st = status[d.id];
    const go: HealthGo = { tab: "wiedergabe", displayId: d.id };
    if (!st || (!st.online && !st.last_seen)) {
      // auch nach einem Neustart von HA, bis das Gerät sich wieder meldet
      issues.push({ level: "warn", text: t("Display „{name}“ ist mit keinem Gerät verbunden", { name: d.name }), go });
      continue;
    }
    if (!st.online && st.last_seen && now - new Date(st.last_seen).getTime() > OFFLINE_MINUTES * 60e3) {
      const hours = Math.round((now - new Date(st.last_seen).getTime()) / 3600e3);
      issues.push({
        level: "warn",
        text:
          hours >= 1
            ? t("Display „{name}“ meldet sich seit {n} h nicht", { name: d.name, n: hours })
            : t("Display „{name}“ meldet sich nicht", { name: d.name }),
        go,
      });
    }
    for (const c of st.clients) {
      if (c.safe) issues.push({ level: "warn", text: t("„{name}“ ist im Notfallmodus: {reason}", { name: c.name, reason: t(c.safe) }), go });
      else if (version && c.version && c.version !== version) issues.push({ level: "info", text: t("„{name}“ hat noch eine ältere Version", { name: c.name }), go });
      const every = reloadRhythm(c.health?.log ?? []);
      if (every)
        issues.push({
          level: "warn",
          text: t("„{name}“ wird etwa alle {n} Minuten von außen neu geladen – in Fully „Auto Reload“, in der HA-App oder am Gerät prüfen", { name: c.name, n: every }),
          go,
        });
    }
  }

  // Seiten, die nirgends erscheinen (weder Wiedergabe noch Nacht, Ereignis oder Antippen)
  const used = new Set<string>();
  for (const d of config.displays) {
    for (const p of d.playlist) used.add(p.page);
    if (d.night?.page) used.add(d.night.page);
  }
  for (const ev of config.events) if (ev.page) used.add(ev.page);
  for (const w of allTiles(config)) for (const a of [w.tap_action, w.hold_action]) if (a?.page) used.add(a.page);
  for (const p of config.pages) {
    if (!used.has(p.id)) issues.push({ level: "info", text: t("Seite „{name}“ wird nirgends gezeigt", { name: p.name }), go: { tab: "seiten", pageId: p.id } });
  }

  // Bilderrahmen ohne Fotos
  const photoPage = config.pages.some((p) => p.background.type === "photo" && used.has(p.id));
  if (photoPage && photos) {
    const total = (photos.folder ?? 0) + (photos.icloud ?? 0);
    if (!total && !config.photos.google && placeholderOf(config.photos) === "none") {
      issues.push({ level: "error", text: t("Der Bilderrahmen hat keine Fotos (eigene Quellen leer, keine Platzhalter)"), go: { tab: "design" } });
    } else if (config.photos.folder && photos.folder === 0) {
      issues.push({ level: "warn", text: t("Der Fotoordner ist leer oder fehlt"), go: { tab: "design" } });
    }
    if (config.photos.icloud && photos.icloud === 0) issues.push({ level: "warn", text: t("Das iCloud-Album liefert keine Fotos"), go: { tab: "design" } });
  }

  // KI-Zusammenfassung ohne KI
  if (config.summary?.enabled && known && !config.summary.ai_task && !Object.keys(states).some((id) => id.startsWith("ai_task."))) {
    issues.push({ level: "warn", text: t("KI-Zusammenfassung ist an, aber es gibt keine KI (ai_task) in Home Assistant"), go: { tab: "design" } });
  }

  const order: Record<HealthLevel, number> = { error: 0, warn: 1, info: 2 };
  return issues.sort((a, b) => order[a.level] - order[b.level]);
};
