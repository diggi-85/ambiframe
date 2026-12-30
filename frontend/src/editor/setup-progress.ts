// Angefangene Einrichtung und „Erste Schritte“: nur in diesem Browser gemerkt, nie in der Konfiguration.

/** first: allererster Start · display: weiteres Display */
export type SetupMode = "first" | "display";

export interface Progress {
  step: string;
  answers: Record<string, unknown>;
}

/** Hochzählen, wenn sich die Antworten des Assistenten nicht mehr mit alten vertragen */
const VERSION = 1;
const keyOf = (mode: SetupMode) => `ambiframe-setup-${mode}`;
const STEPS_KEY = "ambiframe-first-steps";

const read = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const write = (key: string, value: string | null): void => {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    /* privater Modus */
  }
};

export const readProgress = (mode: SetupMode): Progress | undefined => {
  try {
    const p = JSON.parse(read(keyOf(mode)) ?? "null") as (Progress & { v: number }) | null;
    return p?.v === VERSION && p.answers && typeof p.answers === "object" ? p : undefined;
  } catch {
    return undefined;
  }
};
export const writeProgress = (mode: SetupMode, step: string, answers: Record<string, unknown>): void => write(keyOf(mode), JSON.stringify({ v: VERSION, step, answers }));
export const clearProgress = (mode: SetupMode): void => write(keyOf(mode), null);

/** Der erste Start wurde geschlossen: nicht bei jedem Öffnen wieder aufgehen, die Übersicht bietet „Fortsetzen“ an */
const PAUSED_KEY = "ambiframe-setup-paused";
export const setupPaused = (): boolean => read(PAUSED_KEY) === "1";
export const pauseSetup = (on: boolean): void => write(PAUSED_KEY, on ? "1" : null);

/** „Erste Schritte“ in der Übersicht – nur dort, wo gerade eingerichtet wurde */
export const firstSteps = (): boolean => read(STEPS_KEY) === "1";
export const showFirstSteps = (on: boolean): void => write(STEPS_KEY, on ? "1" : null);
