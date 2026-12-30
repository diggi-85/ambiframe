// Gerätezustand für die Zustand-Seite im Studio: Akku, Speicher, Laufzeit, Kamera-Pannen und ein kleines Protokoll
// (Fehler, Selbstheilung, Notfallmodus, Start), das ein Neuladen übersteht.

import { t } from "../i18n";

export interface HealthLog {
  at: number;
  kind: "error" | "heal" | "safe" | "start";
  text: string;
  /** Start: von außen neu geladen, Karte neu eingehängt oder abgestürzt (fehlt = von Ambiframe selbst) */
  cause?: "outside" | "mount" | "crash";
}

export interface DeviceHealth {
  battery?: { level: number; charging: boolean };
  /** belegter JS-Speicher im Verhältnis zur Grenze (nur Chrome/Android) */
  memory?: number;
  /** Sekunden seit dem Laden der Seite */
  uptime: number;
  screen: string;
  stalls: number;
  /** gezeichnete Bilder je Sekunde bei stehender Seite (zuletzt gemessen) */
  fps?: number;
  /** Grafik schonen ist an: Hintergrund steht */
  saver?: boolean;
  online: boolean;
  log: HealthLog[];
  /** „Warum diese Seite?“ – Erklärung des Displays beim letzten Herzschlag */
  why?: string[];
}

const KEY = "ambiframe-health-log";
const MAX = 30;
let stalls = 0;

export const countStall = (): void => void stalls++;

let fps: number | undefined;
export const setFps = (v: number): void => void (fps = Math.round(v));

export const healthLog = (): HealthLog[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]") as HealthLog[];
  } catch {
    return [];
  }
};

export const logHealth = (kind: HealthLog["kind"], text: string, cause?: HealthLog["cause"]): void => {
  try {
    localStorage.setItem(KEY, JSON.stringify([...healthLog(), { at: Date.now(), kind, text: text.slice(0, 160), ...(cause ? { cause } : {}) }].slice(-MAX)));
  } catch {
    /* privates Fenster */
  }
};

const HEAL_REASON = "ambiframe-heal-reason";
/** Letztes Lebenszeichen; „closed“ steht dahinter, wenn der Browser die Seite ordentlich verlassen hat */
const ALIVE = "ambiframe-alive";
/** Schon einmal in dieser geladenen Seite gestartet → die Karte wurde nur neu eingehängt */
let started = false;

/** Vor einem eigenen Neuladen merken, warum – der nächste Start schreibt es ins Protokoll */
export const markReload = (reason: string): void => {
  try {
    sessionStorage.setItem(HEAL_REASON, reason);
  } catch {
    /* privates Fenster */
  }
};

export const markAlive = (closed = false): void => {
  try {
    localStorage.setItem(ALIVE, `${Date.now()}${closed ? " closed" : ""}`);
  } catch {
    /* privates Fenster */
  }
};

/** Warum startet die Anzeige gerade? Schreibt genau einen Eintrag ins Protokoll. */
export const logStart = (): void => {
  let own = "";
  let alive = "";
  try {
    own = sessionStorage.getItem(HEAL_REASON) ?? "";
    sessionStorage.removeItem(HEAL_REASON);
    alive = localStorage.getItem(ALIVE) ?? "";
  } catch {
    /* privates Fenster */
  }
  const remount = started;
  started = true;
  markAlive();
  if (own) return logHealth("start", t("Neu gestartet: {reason}", { reason: own }));
  // Wechsel im HA-Dashboard, kein Neuladen – sonst sähe das Protokoll nach lauter Neustarts aus
  if (remount) return logHealth("start", t("Karte neu eingehängt (Seite nicht neu geladen)"), "mount");
  const type = (performance.getEntriesByType?.("navigation")[0] as PerformanceNavigationTiming | undefined)?.type;
  // Ohne ordentliches Verlassen und kurz nach dem letzten Lebenszeichen: Browser abgestürzt oder vom System beendet
  const age = Date.now() - parseInt(alive, 10);
  if (alive && !alive.endsWith("closed") && age < 5 * 60e3) return logHealth("start", t("Browser wurde beendet oder ist abgestürzt"), "crash");
  if (type === "reload") return logHealth("start", t("Von außen neu geladen (Fully, HA-App oder Browser)"), "outside");
  logHealth("start", t("Seite geöffnet"), alive ? "outside" : undefined);
};

/**
 * Lädt etwas von außen das Gerät regelmäßig neu? Ab drei etwa gleichen Abständen (±15 %) der Takt in Minuten –
 * das deutet auf eine Einstellung in Fully oder der HA-App, nicht auf einen Fehler.
 */
export const reloadRhythm = (log: HealthLog[]): number | undefined => {
  const at = log.filter((l) => l.cause === "outside").map((l) => l.at).slice(-4);
  if (at.length < 4) return undefined;
  const gaps = at.slice(1).map((x, i) => x - at[i]);
  const mean = gaps.reduce((a, b) => a + b, 0) / gaps.length;
  return mean >= 5 * 60e3 && gaps.every((g) => Math.abs(g - mean) <= mean * 0.15) ? Math.round(mean / 60e3) : undefined;
};

/** Speicher fast voll? (Chrome kennt performance.memory) */
export const memoryUse = (): number | undefined => {
  const m = (performance as unknown as { memory?: { usedJSHeapSize: number; jsHeapSizeLimit: number } }).memory;
  return m?.jsHeapSizeLimit ? Math.round((m.usedJSHeapSize / m.jsHeapSizeLimit) * 100) / 100 : undefined;
};

export const deviceHealth = async (): Promise<DeviceHealth> => {
  let battery: DeviceHealth["battery"];
  try {
    const b = await (navigator as unknown as { getBattery?: () => Promise<{ level: number; charging: boolean }> }).getBattery?.();
    if (b) battery = { level: Math.round(b.level * 100) / 100, charging: b.charging };
  } catch {
    /* nicht erlaubt */
  }
  return {
    battery,
    memory: memoryUse(),
    uptime: Math.round(performance.now() / 1000),
    screen: `${innerWidth}×${innerHeight}@${Math.round(devicePixelRatio * 100) / 100}`,
    stalls,
    fps,
    online: navigator.onLine,
    log: healthLog().slice(-15),
  };
};
