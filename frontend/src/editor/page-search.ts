import { t } from "../i18n";
import type { PageConfig } from "../types";
import { WIDGETS } from "../widgets/registry";

/** Suchfeld erst, wenn die Liste nicht mehr auf einen Blick passt */
export const SEARCH_FROM = 9;

const BACK: Record<string, () => string> = { photo: () => t("Foto"), camera: () => t("Kamera"), music: () => t("Musik") };

/** Passt die Seite zum Suchtext? Jedes Wort zählt, gesucht wird in Name, Kacheln, Hintergrund und `more` (z. B. Displays) */
export const pageMatches = (query: string, p: PageConfig | undefined, more: string[] = []): boolean => {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const text = [p?.name, ...(p?.widgets ?? []).map((w) => t(WIDGETS[w.type]?.name ?? w.type)), BACK[p?.background?.type ?? ""]?.(), ...more].join(" ").toLowerCase();
  return words.every((w) => text.includes(w));
};
