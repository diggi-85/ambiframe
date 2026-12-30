import type { AmbiframeConfig, WidgetConfig } from "../types";
import { ALIGN_FIELDS, WIDGET_FIELDS } from "./schemas";

/** Bewegung steht unter „Bewegung“, nicht unter „Darstellung“ – sie bleibt, wie sie ist */
const MOTION = ["motion", "motion_duration"];

const lookOf = (w: WidgetConfig, motion: boolean) => Object.fromEntries(Object.entries(w.look ?? {}).filter(([k]) => MOTION.includes(k) === motion));

/** Das Feld „Form“, das für diese Kachel gilt – beim Wetter ein anderes je Ansicht */
const formOf = (w: WidgetConfig) => (WIDGET_FIELDS[w.type] ?? []).find((f) => f.key === "form" && (!f.when || f.when(w.options ?? {})));

/** `to` bekommt alles aus „Darstellung“ von `from`, dazu die Form, wenn beide dieselbe Auswahl haben. Inhalt und Größe bleiben. */
const withLook = (from: WidgetConfig, to: WidgetConfig): Pick<WidgetConfig, "look" | "options"> => {
  const options: Record<string, any> = { ...to.options };
  const form = formOf(from);
  for (const k of [...ALIGN_FIELDS.map((f) => f.key), ...(form && form === formOf(to) ? ["form"] : [])]) {
    if (from.options?.[k] === undefined) delete options[k];
    else options[k] = from.options[k];
  }
  return { look: { ...lookOf(from, false), ...lookOf(to, true) }, options };
};

const stable = (v: Record<string, any> = {}) => JSON.stringify(Object.entries(v).sort(([a], [b]) => a.localeCompare(b)));

/** Gleichartige Kacheln, die anders aussehen. Nachtseiten und Tagseiten bleiben unter sich: Farben und Größen passen dort nicht zueinander. */
export const lookTargets = (c: AmbiframeConfig, from: WidgetConfig): WidgetConfig[] => {
  const night = c.pages.some((p) => p.palette === "night" && p.widgets.includes(from));
  const tiles = c.pages.filter((p) => (p.palette === "night") === night).flatMap((p) => p.widgets);
  return [...tiles, ...(night ? [] : (c.fixed ?? []))].filter((w) => {
    if (w === from || w.type !== from.type) return false;
    const next = withLook(from, w);
    return stable(next.look) !== stable(w.look) || stable(next.options) !== stable(w.options);
  });
};

/** Aussehen übertragen; `from` muss aus `c` stammen */
export const spreadLook = (c: AmbiframeConfig, from: WidgetConfig): void => {
  for (const w of lookTargets(c, from)) {
    const { look, options } = withLook(from, w);
    w.options = structuredClone(options);
    if (Object.keys(look ?? {}).length) w.look = structuredClone(look);
    else delete w.look;
  }
};
