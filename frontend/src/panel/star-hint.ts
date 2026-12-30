/**
 * Leise Bitte um einen Stern auf GitHub: eine Zeile unten in der Übersicht des Studios, frühestens nach drei Wochen und
 * an höchstens drei Tagen. Home Assistant merkt es sich je Benutzer – weggeklickt am Rechner gilt auch am Handy.
 */
import type { Hass } from "../types";

export const REPO_URL = "https://github.com/diggi-85/ambiframe";
const KEY = "ambiframe_star";
const WAIT = 21 * 864e5;
const DAYS = 3;

interface Star {
  /** Erster Besuch im Studio */
  since: number;
  /** An so vielen Tagen schon gezeigt */
  days: number;
  last?: string;
}

const save = (hass: Hass, value: Star) => hass.callWS({ type: "frontend/set_user_data", key: KEY, value });

/** Heute zeigen? Lässt sich nichts merken, bleibt die Zeile weg – sonst käme sie jedes Mal wieder */
export const starHint = async (hass: Hass, now = Date.now()): Promise<boolean> => {
  try {
    const { value } = await hass.callWS<{ value?: Star | null }>({ type: "frontend/get_user_data", key: KEY });
    if (!value) {
      await save(hass, { since: now, days: 0 });
      return false;
    }
    if (now - value.since < WAIT) return false;
    const today = new Date(now).toDateString();
    if (value.last === today) return true;
    if (value.days >= DAYS) return false;
    await save(hass, { ...value, days: value.days + 1, last: today });
    return true;
  } catch {
    return false;
  }
};

/** Stern gegeben oder weggeklickt: nie wieder */
export const starDone = (hass: Hass): Promise<unknown> => save(hass, { since: 0, days: DAYS }).catch(() => undefined);
