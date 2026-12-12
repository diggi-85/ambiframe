// Gerätezustand für die Zustand-Seite im Studio: Akku, Speicher, Laufzeit, Kamera-Pannen und ein kleines Protokoll
// (Fehler, Selbstheilung, Notfallmodus, Start), das ein Neuladen übersteht.

export interface HealthLog {
  at: number;
  kind: "error" | "heal" | "safe" | "start";
  text: string;
}

export interface DeviceHealth {
  battery?: { level: number; charging: boolean };
  /** belegter JS-Speicher im Verhältnis zur Grenze (nur Chrome/Android) */
  memory?: number;
  /** Sekunden seit dem Laden der Seite */
  uptime: number;
  screen: string;
  stalls: number;
  online: boolean;
  log: HealthLog[];
}

const KEY = "ambiframe-health-log";
const MAX = 30;
let stalls = 0;

export const countStall = (): void => void stalls++;

export const healthLog = (): HealthLog[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]") as HealthLog[];
  } catch {
    return [];
  }
};

export const logHealth = (kind: HealthLog["kind"], text: string): void => {
  try {
    localStorage.setItem(KEY, JSON.stringify([...healthLog(), { at: Date.now(), kind, text: text.slice(0, 160) }].slice(-MAX)));
  } catch {
    /* privates Fenster */
  }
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
    online: navigator.onLine,
    log: healthLog().slice(-15),
  };
};
