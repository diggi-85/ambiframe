/** Ungespeicherter Entwurf im Browser: Nach Absturz, geschlossenem Tab oder Seitenwechsel bietet das Studio ihn wieder an. */
import type { AmbiframeConfig } from "../types";

const KEY = "ambiframe-studio-draft";

export interface DraftBackup {
  at: number;
  /** HA-Benutzer – am gemeinsamen Gerät bekommt niemand den Entwurf eines anderen angeboten */
  user: string;
  /** Fingerabdruck des gespeicherten Stands, auf dem der Entwurf aufbaut */
  base: string;
  config: AmbiframeConfig;
}

export const fingerprint = (text: string): string => {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
  return `${text.length}-${h.toString(36)}`;
};

export const keepDraft = (b: DraftBackup): void => {
  try {
    localStorage.setItem(KEY, JSON.stringify(b));
  } catch {
    /* privater Modus oder Speicher voll */
  }
};

export const dropDraft = (): void => {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* privater Modus */
  }
};

export const readDraft = (user: string): DraftBackup | undefined => {
  try {
    const b = JSON.parse(localStorage.getItem(KEY) ?? "null") as DraftBackup | null;
    if (b?.user === user && Array.isArray(b.config?.pages) && Array.isArray(b.config.displays) && Array.isArray(b.config.events)) return b;
  } catch {
    /* beschädigt oder gesperrt */
  }
  return undefined;
};
