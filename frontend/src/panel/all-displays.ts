/**
 * „Alle Displays“: was jedes Display für sich hat, hier für alle auf einmal. Dieselben Felder wie beim einzelnen
 * Display – neue Einstellungen erscheinen dadurch von selbst auch hier (test/studio-roundtrip prüft das).
 */
import type { Field } from "../editor/form";
import { DISPLAY_OFFLINE_FIELDS, DISPLAY_SOUND_FIELDS, displayFields, displayPresenceFields } from "../editor/schemas";
import type { AmbiframeConfig } from "../types";

/** Gehört zu genau einem Gerät */
export const ONE_DEVICE = new Set(["name", "control.mode", "watchdog.button", "watchdog.app", "stream.enabled", "stream.resolution", "stream.tv", "stream.interval", "stream.renderer"]);

/** Steht für alle schon an anderer Stelle: als Vorgabe unter „Aussehen“ und „Bewegung“ oder oben unter „Bedienung“ */
const ELSEWHERE = new Set(["theme", "mode", "text_size", "contrast", "transition.type", "transition.duration", "touch", "voice.enabled", "control.dashboard"]);

export const allDisplayFields = (c: AmbiframeConfig): { touch: Field[]; tickers: Field[]; device: [string, Field[]][] } => {
  const own = displayFields(c).filter((f) => !ONE_DEVICE.has(f.key) && !ELSEWHERE.has(f.key));
  const night = own.filter((f) => f.key.startsWith("night."));
  const touch = own.filter((f) => f.group === "Bedienung");
  const tickers = own.filter((f) => f.key === "home_ticker" || f.key === "ticker");
  const rest = own.filter((f) => ![...night, ...touch, ...tickers].includes(f));
  return {
    // unter „Bedienung“ wäre die gleichnamige Zwischenüberschrift doppelt
    touch: touch.map((f) => ({ ...f, group: undefined })),
    // der Hinweis „Die Zeilen legst du unter … fest“ zeigt auf diese Seite selbst
    tickers: tickers.map((f) => (f.key === "home_ticker" ? { ...f, help: undefined } : f)),
    device: [
      ["Display", rest],
      ["Nachts", night],
      ["Anwesenheit und Helligkeit", displayPresenceFields(c)],
      ["Ohne Verbindung", DISPLAY_OFFLINE_FIELDS],
      ["Töne", DISPLAY_SOUND_FIELDS],
    ],
  };
};
