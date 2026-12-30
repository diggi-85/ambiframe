/** Welche Formularfelder zu welchem Teil der Konfiguration gehören – für die Liste der Änderungen */
import type { Field } from "../editor/form";
import {
  colorFields,
  DESIGN_FIELDS,
  DESIGN_MOMENT_FIELDS,
  DISPLAY_DESIGN_FIELDS,
  DISPLAY_OFFLINE_FIELDS,
  DISPLAY_PHOTO_FIELDS,
  DISPLAY_SOUND_FIELDS,
  DISPLAY_STREAM_FIELDS,
  displayFields,
  displayPresenceFields,
  HOME_TICKER_FIELDS,
  LOOK_FIELDS,
  MOTION_FIELDS,
  NEWS_BAND_FIELDS,
  NOTIFY_FIELDS,
  PHOTO_MOTION_FIELDS,
  PIN_FIELDS,
  SHAPE_FIELDS,
  SUMMARY_FIELDS,
  VOICE_PAGES_FIELDS,
} from "../editor/schemas";
import { THEMES } from "../styles";
import type { AmbiframeConfig } from "../types";

const COLORS = [...colorFields("light"), ...colorFields("dark")];
/** Im Studio mit Bildern oder eigenen Listen eingestellt statt in einem Formular */
const THEME: Field = { key: "design.theme", label: "Stil", type: "select", options: THEMES.map((x) => [x.id, x.name] as [string, string]) };
const PRESETS: Field = { key: "design.presets", label: "Eigene Stile", type: "conditions" };
const HOME_LINES: Field = { key: "design.home_ticker", label: "Laufband für Zuhause", type: "conditions" };
const OWN: Field[] = [
  { key: "events", label: "Momente", type: "conditions" },
  { key: "room", label: "Raum", type: "conditions" },
  { key: "profile", label: "Profil", type: "conditions" },
];
const MOVES = ["design.transition", "design.motion", "design.chart_motion", "design.ambient"];
const moves = (f: Field) => MOVES.some((k) => f.key.startsWith(k));

export const GLOBAL_FIELDS: { name: string; step: string; fields: Field[] }[] = [
  { name: "Aussehen", step: "aussehen", fields: [THEME, ...[...LOOK_FIELDS, ...MOTION_FIELDS].filter((f) => !moves(f)), ...SHAPE_FIELDS, ...COLORS, PRESETS] },
  { name: "Bewegung", step: "bewegung", fields: [...[...MOTION_FIELDS, ...LOOK_FIELDS].filter(moves), ...PHOTO_MOTION_FIELDS, ...DESIGN_MOMENT_FIELDS] },
  { name: "Laufbänder", step: "laufband", fields: [HOME_LINES, ...HOME_TICKER_FIELDS, ...NEWS_BAND_FIELDS] },
  { name: "Fotos & KI", step: "technik", fields: [...DESIGN_FIELDS, ...SUMMARY_FIELDS] },
  { name: "Bedienung", step: "steuerung", fields: [...VOICE_PAGES_FIELDS, ...PIN_FIELDS] },
];

export const fieldsOfDisplay = (c: AmbiframeConfig): Field[] => [
  ...displayFields(c),
  ...OWN,
  ...DISPLAY_DESIGN_FIELDS,
  ...displayPresenceFields(c),
  ...DISPLAY_OFFLINE_FIELDS,
  ...DISPLAY_SOUND_FIELDS,
  ...DISPLAY_STREAM_FIELDS,
  ...DISPLAY_PHOTO_FIELDS,
  ...NOTIFY_FIELDS,
  ...MOTION_FIELDS,
  ...PHOTO_MOTION_FIELDS,
  ...DESIGN_MOMENT_FIELDS,
  ...COLORS,
  ...SHAPE_FIELDS,
];
