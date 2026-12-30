// Momente in Alltagssprache: „Wenn die Klingel auslöst, dann Vollbild“ – für die Liste im Studio und den Assistenten
import { t } from "../i18n";
import type { EventConfig, Hass, PageConfig } from "../types";

/** Häufige Zustände als Satz statt als Rohwert („run“) */
const STATE_SAYS: Record<string, string> = {
  run: "Wenn {name} läuft",
  running: "Wenn {name} läuft",
  playing: "Wenn {name} spielt",
  finished: "Wenn {name} fertig ist",
  complete: "Wenn {name} fertig ist",
  completed: "Wenn {name} fertig ist",
  done: "Wenn {name} fertig ist",
  open: "Wenn {name} aufgeht",
  closed: "Wenn {name} zugeht",
  home: "Wenn {name} nach Hause kommt",
  not_home: "Wenn {name} das Haus verlässt",
  unlocked: "Wenn {name} aufgeschlossen wird",
  locked: "Wenn {name} abgeschlossen wird",
  below_horizon: "Wenn die Sonne untergeht",
  above_horizon: "Wenn die Sonne aufgeht",
  rainy: "Wenn es regnet",
  pouring: "Wenn es stark regnet",
  snowy: "Wenn es schneit",
  lightning: "Wenn es gewittert",
};

export const KIND_TEXT: Record<string, string> = {
  alarm: "Vollbild",
  live: "Bild-im-Bild",
  info: "Hinweis",
  page: "Seite zeigen",
  media: "Musik-Cover",
  effect: "Anlass-Animation",
};
/** Symbol eines Moments ohne eigenes Icon – passend dazu, wie er erscheint */
export const KIND_ICON: Record<string, string> = { alarm: "bell", live: "cam", info: "info", media: "music", page: "page", effect: "sparkle", control: "carousel" };
/** Taste: was sie auf dem Display tut */
const CONTROL_TEXT: Record<string, string> = { next: "nächste Seite", prev: "vorherige Seite", pause: "anhalten oder weiter", page: "zu „{page}“ springen" };

/** Ohne Namen in HA: „binary_sensor.haustuer_klingel“ → „haustuer klingel“ */
export const entityName = (hass: Hass | undefined, id?: string): string =>
  id ? ((hass?.states[id]?.attributes.friendly_name as string | undefined) ?? id.split(".").pop()!.replace(/_/g, " ")) : "…";

/** Zustand in Worten, wie HA ihn zeigt (übersetzt) – sonst der Rohwert */
export const stateText = (hass: Hass | undefined, entity: string | undefined, state: string): string => {
  const obj = entity ? hass?.states[entity] : undefined;
  try {
    return (obj && hass?.formatEntityState?.(obj, state)) || state;
  } catch {
    return state;
  }
};

/** Der erste Halbsatz: „Wenn … aufgeht“ */
export const whenText = (hass: Hass | undefined, ev: Pick<EventConfig, "kind" | "entity" | "entities" | "to">): string => {
  if (ev.kind === "media") return t("Wenn Musik läuft");
  const more = ev.entities?.length ?? 0;
  const name = entityName(hass, ev.entity) + (more && ev.kind !== "page" ? ` ${t("(oder {n} weitere)", { n: more })}` : "");
  const id = ev.entity ?? "";
  const to = ev.to ?? "on";
  const opens = ["door", "window", "garage_door", "opening"].includes(String(hass?.states[id]?.attributes.device_class));
  if (to === "*") return t("Wenn {name} sich meldet", { name });
  if (id.startsWith("calendar.") && to === "on") return t("Wenn in „{name}“ ein Termin beginnt", { name });
  if (to === "on") return t(opens ? "Wenn {name} aufgeht" : /^(binary_sensor|event)\./.test(id) ? "Wenn {name} auslöst" : "Wenn {name} angeht", { name });
  if (to === "off") return t(opens ? "Wenn {name} zugeht" : "Wenn {name} ausgeht", { name });
  return STATE_SAYS[to] ? t(STATE_SAYS[to], { name }) : t("Wenn {name} „{state}“ meldet", { name, state: stateText(hass, ev.entity, to) });
};

/** Ein Moment als Satz: Wenn … dann … */
export const momentSentence = (hass: Hass | undefined, ev: EventConfig, pages: PageConfig[] = [], short = false): string => {
  const when = whenText(hass, ev);
  const what = ev.kind === "control" ? t(CONTROL_TEXT[ev.action ?? "next"], { page: pages.find((p) => p.id === ev.page)?.name ?? "…" }) : t(KIND_TEXT[ev.kind] ?? ev.kind);
  const sound = ev.sound ? t(" mit Ton") : "";
  // kurz: das Abzeichen daneben nennt das „dann …“ schon
  return short && KIND_TEXT[ev.kind] ? `${when}${sound}` : `${when}, ${t("dann {what}", { what })}${sound}`;
};
