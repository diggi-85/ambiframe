// Design-Tokens: sieben Stile, jeder hell und dunkel, dazu Abend, Nacht, Fotos und gemeinsame Widget-Stile
import { css, unsafeCSS } from "lit";
import { fontStack } from "./fonts";
import { sceneStyles } from "./widgets/scene-styles";
import { coverTokens, hexOf, type Hsl } from "./display/cover";
import { deep, hexRgb, isColored, literals, luminance, recolor, sameLight, toHsl, turn, type Dye } from "./recolor";
import type { CardStyle, ColorSet, MotionConfig, Theme, TransitionConfig } from "./types";

export type Tokens = Record<string, string>;

/** Tuschekreis, mit einem Zug gemalt (Japandi: Fernansicht, Räume, Hinweise) */
export const ENSO = 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 200 200\'%3E%3Cpath d=\'M128 10C82-6 28 18 10 66c-20 54 6 108 56 124 50 17 104-8 122-56 14-38 4-78-24-102-2-2-5 1-3 3 23 25 30 60 17 93-17 44-65 65-109 50C25 163 5 115 22 70 38 28 84 5 127 15c4 1 5-4 1-5z\'/%3E%3Cpath d=\'M134 13c10 3 19 8 27 15l-2 2c-8-6-16-11-26-14z\' opacity=\'.45\'/%3E%3C/svg%3E")';

interface ThemeDef {
  id: Theme;
  name: string;
  hint: string;
  /** Hintergrund-Animation, wenn im Design nichts anderes gewählt ist */
  /** Widgets ohne eigene Fläche automatisch als Kachel zeigen */
  tiles?: boolean;
  /** Uhr und Abfahrten als Fallblatt-Anzeige */
  flap?: boolean;
  /** Nur intern (Jahreszeiten) – nicht in der Auswahl */
  hidden?: boolean;
  /** Ränder der Seite als Faktor (1 = normal): mehr Luft oder mehr Fläche */
  air?: number;
  /** Ganz ohne Bewegung (E-Ink): keine Animationen, Übergänge, Effekte, Farbverläufe */
  still?: boolean;
  /** Schriften und Formen – gelten hell wie dunkel */
  shared: Tokens;
  dark: Tokens;
  light: Tokens;
}

const SERIF = fontStack("fraunces");
const SANS = fontStack("inter");

/** Grundwerte dunkel/hell („Ruhig“); die übrigen Stile überschreiben nur, was sie anders machen. */
const DARK: Tokens = {
  // Leises Leben im Hintergrund: Fensterlicht (lamp), gebrochene Lichtbögen (arc)
  lamp: "rgba(255, 238, 210, 0.075)", "arc-1": "rgba(80, 170, 255, 0.17)", "arc-2": "rgba(190, 150, 255, 0.11)", "arc-3": "rgba(255, 140, 90, 0.14)",
  bg: "#0a0d0b",
  "bg-art": "none",
  ink: "#ede7db",
  "ink-2": "rgba(237, 231, 219, 0.66)",
  "ink-3": "rgba(237, 231, 219, 0.4)",
  line: "rgba(237, 231, 219, 0.1)",
  surface: "rgba(237, 231, 219, 0.045)",
  accent: "#d6a865",
  "accent-soft": "rgba(214, 168, 101, 0.14)",
  cold: "#9dbad6",
  alert: "#ef8b63",
  good: "#9cc5a1",
  panel: "rgba(18, 21, 19, 0.92)",
  chip: "rgba(10, 13, 11, 0.62)",
  shadow: "0 30px 80px rgba(0, 0, 0, 0.55)",
  veil: "rgba(6, 9, 7, 0.52)",
  colon: "inherit",
  "colon-opacity": "0.55",
  mist: "rgba(255, 255, 255, 0.07)",
};

const LIGHT: Tokens = {
  lamp: "rgba(255, 255, 255, 0.62)", "arc-1": "rgba(70, 160, 255, 0.2)", "arc-2": "rgba(255, 255, 255, 0.55)", "arc-3": "rgba(255, 140, 80, 0.18)",
  bg: "#f2ede3",
  "bg-art": "none",
  ink: "#1e1b16",
  "ink-2": "rgba(30, 27, 22, 0.64)",
  "ink-3": "rgba(30, 27, 22, 0.42)",
  line: "rgba(30, 27, 22, 0.11)",
  surface: "rgba(255, 255, 255, 0.55)",
  accent: "#9a7334",
  "accent-soft": "rgba(154, 115, 52, 0.13)",
  cold: "#3d6a8f",
  alert: "#a94b29",
  good: "#4f8a5b",
  panel: "rgba(250, 247, 240, 0.95)",
  chip: "rgba(250, 247, 240, 0.8)",
  shadow: "0 30px 80px rgba(60, 45, 20, 0.16)",
  veil: "rgba(242, 237, 227, 0.55)",
  colon: "inherit",
  "colon-opacity": "0.5",
  mist: "rgba(120, 100, 70, 0.07)",
};

const SHARED: Tokens = {
  display: SERIF,
  sans: SANS,
  "clock-weight": "300",
  "clock-track": "-0.02em",
};

/** Karten ohne Fläche, nur eine feine Linie oben (Editorial, Minimal) */
const RULED: Tokens = {
  card: "transparent",
  "card-tint": "transparent",
  "card-border": "0 solid transparent",
  "card-radius": "0px",
  "card-pad": "26px 0 0",
};

const blobs = (a: string, b: string, c: string) =>
  `radial-gradient(60% 70% at 12% 18%, ${a}, transparent 62%), radial-gradient(55% 65% at 88% 26%, ${b}, transparent 62%), radial-gradient(75% 70% at 58% 100%, ${c}, transparent 64%)`;

/** Schreibmaschinen-/Monitorschrift: auf jedem Gerät vorhanden */
const MONO = 'ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, "Liberation Mono", monospace';

/** Nachtwache: tiefes Rot auf Schwarz – Rot stört die Dunkelanpassung der Augen am wenigsten */
const NIGHTWATCH: Tokens = {
  ...DARK,
  bg: "#000000",
  "bg-art": "none",
  ink: "#8c2616",
  "ink-2": "rgba(140, 38, 22, 0.72)",
  "ink-3": "rgba(140, 38, 22, 0.5)",
  // nur Uhr, Temperatur und Titel heller: von Weitem lesbar, ohne dass das Zimmer heller wird
  lead: "#c23a22",
  line: "rgba(140, 38, 22, 0.2)",
  surface: "rgba(140, 38, 22, 0.05)",
  accent: "#a32d1a",
  "accent-soft": "rgba(163, 45, 26, 0.12)",
  cold: "#6a2d45",
  good: "#8f4a18",
  alert: "#c03a20",
  card: "transparent",
  "card-filter": "none",
  "card-shadow": "none",
  panel: "rgba(10, 2, 1, 0.96)",
  chip: "rgba(0, 0, 0, 0.8)",
  shadow: "none",
  veil: "rgba(0, 0, 0, 0.6)",
  colon: "inherit",
  "colon-opacity": "0.5",
  mist: "rgba(140, 38, 22, 0.05)",
};

/** Buchschrift wie in einem alten Pflanzenbuch, passend zu den Zeichnungen */
const SEASON_FONT: Tokens = { display: fontStack("newsreader"), "num-drop": "0.12em", "clock-weight": "400", "clock-track": "-0.02em" };
/** Eine Jahreszeit oder ein Anlass für „Jahreszeiten“ – nicht einzeln wählbar */
const season = (id: Theme, name: string, dark: Tokens, light: Tokens): ThemeDef => ({
  id,
  name,
  hint: "",
  hidden: true,
  shared: { ...SHARED, ...SEASON_FONT, "label-case": "none", "label-track": "0.02em", "label-weight": "600", "label-color": "var(--af-accent-text)" },
  // Karten der Momente im Ton der Jahreszeit statt neutral schwarz
  dark: { ...DARK, panel: `color-mix(in srgb, ${dark.bg} 97%, transparent)`, ...dark },
  light: { ...LIGHT, ...light },
});
/** Hemma-Stile: Inter, große runde Kacheln, Beschriftung ohne Versalien; Statusfarben wie die Hemma-Grundfarben */
const HEMMA_SHARED: Tokens = {
  ...SHARED,
  display: SANS,
  "clock-weight": "500",
  "clock-track": "-0.03em",
  "card-radius": "24px",
  "card-pad": "22px",
  "label-case": "none",
  "label-track": "0",
  "label-weight": "600",
  "label-color": "var(--af-ink-2)",
};
const HEMMA_STATUS_DARK: Tokens = {
  accent: "#00c3d0",
  "accent-soft": "rgba(0, 195, 208, 0.16)",
  cold: "#3cd3fe",
  good: "#30d158",
  alert: "#ff4245",
};
const HEMMA_STATUS_LIGHT: Tokens = {
  accent: "#00808a",
  "accent-soft": "rgba(0, 128, 138, 0.12)",
  cold: "#0a74b8",
  good: "#1d8a3c",
  alert: "#c9282b",
};
const ink = (rgb: string): Tokens => ({ ink: `rgb(${rgb})`, "ink-2": `rgba(${rgb}, 0.72)`, "ink-3": `rgba(${rgb}, 0.48)`, line: `rgba(${rgb}, 0.12)` });

const SEASONS: ThemeDef[] = [
  season(
    "saison-weihnachten",
    "Weihnachten",
    { bg: "#0f1d17", "bg-art": blobs("rgba(168, 50, 42, 0.32)", "rgba(212, 169, 79, 0.2)", "rgba(40, 110, 70, 0.32)"), ...ink("245, 239, 228"), accent: "#d4a94f", "accent-soft": "rgba(212, 169, 79, 0.15)", alert: "#d0574a" },
    { bg: "#f6f1e7", "bg-art": blobs("rgba(190, 60, 50, 0.16)", "rgba(212, 169, 79, 0.2)", "rgba(60, 120, 80, 0.16)"), ...ink("35, 52, 43"), accent: "#a8322a", "accent-soft": "rgba(168, 50, 42, 0.12)" },
  ),
  season(
    "saison-silvester",
    "Silvester",
    { bg: "#08090f", "bg-art": blobs("rgba(120, 80, 200, 0.26)", "rgba(232, 198, 107, 0.18)", "rgba(40, 80, 180, 0.26)"), ...ink("244, 240, 230"), accent: "#e8c66b", "accent-soft": "rgba(232, 198, 107, 0.15)" },
    { bg: "#f5f0e6", "bg-art": blobs("rgba(168, 129, 47, 0.18)", "rgba(120, 90, 180, 0.12)", "rgba(80, 110, 190, 0.12)"), ...ink("30, 28, 40"), accent: "#a8812f", "accent-soft": "rgba(168, 129, 47, 0.12)" },
  ),
  season(
    "saison-valentin",
    "Valentinstag",
    { bg: "#1f0f16", "bg-art": blobs("rgba(255, 107, 139, 0.3)", "rgba(180, 60, 120, 0.24)", "rgba(255, 160, 140, 0.18)"), ...ink("255, 236, 240"), accent: "#ff6b8b", "accent-soft": "rgba(255, 107, 139, 0.16)" },
    { bg: "#fff1f3", "bg-art": blobs("rgba(255, 150, 170, 0.35)", "rgba(240, 120, 160, 0.22)", "rgba(255, 200, 180, 0.3)"), ...ink("70, 30, 45"), accent: "#d94a6a", "accent-soft": "rgba(217, 74, 106, 0.12)" },
  ),
  season(
    "saison-ostern",
    "Ostern",
    { bg: "#1b1d26", "bg-art": blobs("rgba(201, 182, 255, 0.24)", "rgba(250, 220, 120, 0.18)", "rgba(140, 220, 180, 0.2)"), ...ink("243, 241, 250"), accent: "#c9b6ff", "accent-soft": "rgba(201, 182, 255, 0.15)" },
    { bg: "#f7f5ec", "bg-art": blobs("rgba(250, 225, 120, 0.4)", "rgba(170, 225, 190, 0.38)", "rgba(205, 185, 245, 0.4)"), ...ink("50, 45, 70"), accent: "#8a6fd1", "accent-soft": "rgba(138, 111, 209, 0.12)" },
  ),
  season(
    "saison-halloween",
    "Halloween",
    { bg: "#120d14", "bg-art": blobs("rgba(255, 138, 42, 0.26)", "rgba(110, 50, 140, 0.3)", "rgba(80, 140, 60, 0.14)"), ...ink("243, 231, 214"), accent: "#ff8a2a", "accent-soft": "rgba(255, 138, 42, 0.15)" },
    { bg: "#f6ece0", "bg-art": blobs("rgba(240, 140, 60, 0.26)", "rgba(140, 90, 170, 0.18)", "rgba(200, 160, 90, 0.2)"), ...ink("45, 30, 40"), accent: "#d4641c", "accent-soft": "rgba(212, 100, 28, 0.12)" },
  ),
  season(
    "saison-fruehling",
    "Frühling",
    { bg: "#13181a", "bg-art": blobs("rgba(244, 166, 192, 0.24)", "rgba(140, 200, 130, 0.22)", "rgba(250, 230, 150, 0.14)"), ...ink("240, 244, 236"), accent: "#f4a6c0", "accent-soft": "rgba(244, 166, 192, 0.15)" },
    { bg: "#f4f6ee", "bg-art": blobs("rgba(244, 180, 200, 0.35)", "rgba(160, 210, 150, 0.35)", "rgba(250, 235, 160, 0.3)"), ...ink("38, 50, 36"), accent: "#4f9a5c", "accent-soft": "rgba(79, 154, 92, 0.12)" },
  ),
  season(
    "saison-sommer",
    "Sommer",
    { bg: "#1a1410", "bg-art": blobs("rgba(255, 170, 70, 0.28)", "rgba(255, 220, 110, 0.2)", "rgba(60, 170, 180, 0.2)"), ...ink("252, 242, 226"), accent: "#ffb54d", "accent-soft": "rgba(255, 181, 77, 0.15)" },
    { bg: "#fdf6e8", "bg-art": blobs("rgba(255, 190, 110, 0.38)", "rgba(255, 230, 140, 0.4)", "rgba(110, 200, 210, 0.3)"), ...ink("55, 40, 25"), accent: "#e07a2f", "accent-soft": "rgba(224, 122, 47, 0.12)" },
  ),
  season(
    "saison-herbst",
    "Herbst",
    { bg: "#1a120c", "bg-art": blobs("rgba(200, 90, 40, 0.3)", "rgba(220, 160, 60, 0.2)", "rgba(120, 70, 40, 0.28)"), ...ink("245, 234, 220"), accent: "#e0913a", "accent-soft": "rgba(224, 145, 58, 0.15)" },
    { bg: "#f5ece0", "bg-art": blobs("rgba(210, 120, 60, 0.28)", "rgba(230, 180, 90, 0.3)", "rgba(160, 100, 60, 0.2)"), ...ink("58, 38, 24"), accent: "#b45a24", "accent-soft": "rgba(180, 90, 36, 0.12)" },
  ),
  season(
    "saison-winter",
    "Winter",
    { bg: "#0d131c", "bg-art": blobs("rgba(120, 170, 220, 0.24)", "rgba(200, 220, 240, 0.12)", "rgba(80, 110, 170, 0.24)"), ...ink("236, 242, 248"), accent: "#9cc9f0", "accent-soft": "rgba(156, 201, 240, 0.15)" },
    { bg: "#eef3f7", "bg-art": blobs("rgba(150, 190, 230, 0.35)", "rgba(220, 230, 245, 0.5)", "rgba(130, 160, 210, 0.25)"), ...ink("30, 42, 56"), accent: "#3f7bb3", "accent-soft": "rgba(63, 123, 179, 0.12)" },
  ),
];

/** Ostersonntag (gregorianisch, Algorithmus nach Meeus/Jones/Butcher) */
export const easter = (year: number): Date => {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  return new Date(year, month - 1, ((h + l - 7 * m + 114) % 31) + 1);
};

/** Welcher Stil „Jahreszeiten“ heute ist: Anlässe zuerst, sonst die Jahreszeit (meteorologisch) */
export const seasonTheme = (date: Date): Theme => {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  if ((m === 12 && d === 31) || (m === 1 && d === 1)) return "saison-silvester";
  if (m === 12 && d <= 26) return "saison-weihnachten";
  if (m === 2 && d === 14) return "saison-valentin";
  if (m === 10 && d >= 24) return "saison-halloween";
  const day = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  const sunday = easter(date.getFullYear()).getTime();
  if (day >= sunday - 7 * 864e5 && day <= sunday + 864e5) return "saison-ostern";
  if (m >= 3 && m <= 5) return "saison-fruehling";
  if (m >= 6 && m <= 8) return "saison-sommer";
  if (m >= 9 && m <= 11) return "saison-herbst";
  return "saison-winter";
};

/** Papierschnitt: Bögen mit Öffnungen, die den nächsten Bogen zeigen – feste Zeichnung, erzeugt aus wenigen Kurven */
const PAPER_DARK = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1280 800' preserveAspectRatio='xMidYMid slice'%3E%3Cfilter id='s' x='-5%25' y='-5%25' width='110%25' height='110%25'%3E%3CfeDropShadow dx='3' dy='9' stdDeviation='9' flood-color='%23000' flood-opacity='.55'/%3E%3C/filter%3E%3Cpath fill='%23f3a27a' d='M-60-60H1340V860H-60Z'/%3E%3Cpath fill='%2390462d' fill-rule='evenodd' filter='url(%23s)' d='M-60-60H1340V860H-60ZM1340-60V220C1230 300 1150 210 1060 150 980 98 880 110 830 30 816 0 812-30 814-60ZM-60 860V720C40 684 100 720 140 770 180 816 260 806 306 840 316 848 320 854 322 860Z'/%3E%3Cpath fill='%231b4a51' fill-rule='evenodd' filter='url(%23s)' d='M-60-60H1340V860H-60ZM1340-60V330C1210 420 1110 300 1000 240 900 186 780 200 730 100 706 44 716-20 740-60ZM-60 860V640C60 590 140 640 190 706 240 772 350 752 410 806 432 826 440 844 442 860Z'/%3E%3Cpath fill='%23123238' fill-rule='evenodd' filter='url(%23s)' d='M-60-60H1340V860H-60ZM1340-60V430C1180 520 1080 400 960 330 850 266 700 300 640 170 600 82 640-10 690-60ZM-60 860V560C70 500 170 560 230 640 290 720 420 690 500 760 540 796 556 830 560 860Z'/%3E%3C/svg%3E")`;
const PAPER_LIGHT = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1280 800' preserveAspectRatio='xMidYMid slice'%3E%3Cfilter id='s' x='-5%25' y='-5%25' width='110%25' height='110%25'%3E%3CfeDropShadow dx='3' dy='9' stdDeviation='9' flood-color='%23000' flood-opacity='.2'/%3E%3C/filter%3E%3Cpath fill='%23d9633f' d='M-60-60H1340V860H-60Z'/%3E%3Cpath fill='%23efb394' fill-rule='evenodd' filter='url(%23s)' d='M-60-60H1340V860H-60ZM1340-60V220C1230 300 1150 210 1060 150 980 98 880 110 830 30 816 0 812-30 814-60ZM-60 860V720C40 684 100 720 140 770 180 816 260 806 306 840 316 848 320 854 322 860Z'/%3E%3Cpath fill='%23f8e3cf' fill-rule='evenodd' filter='url(%23s)' d='M-60-60H1340V860H-60ZM1340-60V330C1210 420 1110 300 1000 240 900 186 780 200 730 100 706 44 716-20 740-60ZM-60 860V640C60 590 140 640 190 706 240 772 350 752 410 806 432 826 440 844 442 860Z'/%3E%3Cpath fill='%23f3ece0' fill-rule='evenodd' filter='url(%23s)' d='M-60-60H1340V860H-60ZM1340-60V430C1180 520 1080 400 960 330 850 266 700 300 640 170 600 82 640-10 690-60ZM-60 860V560C70 500 170 560 230 640 290 720 420 690 500 760 540 796 556 830 560 860Z'/%3E%3C/svg%3E")`;
/** Sternkarte: Kreise, Teilung und Ekliptik um einen Pol rechts oben, dazu verstreute Sterne */
const CHART_DARK = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1280 800' preserveAspectRatio='xMidYMid slice'%3E%3Cg opacity='.34'%3E%3Cg fill='none' stroke='%23f1ead7' stroke-width='.8'%3E%3Ccircle cx='980' cy='300' r='150' stroke-opacity='0.5'/%3E%3Ccircle cx='980' cy='300' r='290' stroke-opacity='0.5'/%3E%3Ccircle cx='980' cy='300' r='430' stroke-opacity='0.7'/%3E%3Ccircle cx='980' cy='300' r='438' stroke-opacity='0.4'/%3E%3Ccircle cx='980' cy='300' r='620' stroke-opacity='0.4'/%3E%3Ccircle cx='980' cy='300' r='800' stroke-opacity='0.35'/%3E%3Ccircle cx='980' cy='300' r='808' stroke-opacity='0.25'/%3E%3Ccircle cx='980' cy='300' r='1010' stroke-opacity='0.3'/%3E%3Cpath stroke-opacity='.3' d='M1130 300L1990 300'/%3E%3Cpath stroke-opacity='.3' d='M1125 339L1956 561'/%3E%3Cpath stroke-opacity='.3' d='M1110 375L1855 805'/%3E%3Cpath stroke-opacity='.3' d='M1086 406L1694 1014'/%3E%3Cpath stroke-opacity='.3' d='M1055 430L1485 1175'/%3E%3Cpath stroke-opacity='.3' d='M1019 445L1241 1276'/%3E%3Cpath stroke-opacity='.3' d='M980 450L980 1310'/%3E%3Cpath stroke-opacity='.3' d='M941 445L719 1276'/%3E%3Cpath stroke-opacity='.3' d='M905 430L475 1175'/%3E%3Cpath stroke-opacity='.3' d='M874 406L266 1014'/%3E%3Cpath stroke-opacity='.3' d='M850 375L105 805'/%3E%3Cpath stroke-opacity='.3' d='M835 339L4 561'/%3E%3Cpath stroke-opacity='.3' d='M830 300L-30 300'/%3E%3Cpath stroke-opacity='.3' d='M835 261L4 39'/%3E%3Cpath stroke-opacity='.3' d='M850 225L105 -205'/%3E%3Cpath stroke-opacity='.3' d='M874 194L266 -414'/%3E%3Cpath stroke-opacity='.3' d='M905 170L475 -575'/%3E%3Cpath stroke-opacity='.3' d='M941 155L719 -676'/%3E%3Cpath stroke-opacity='.3' d='M980 150L980 -710'/%3E%3Cpath stroke-opacity='.3' d='M1019 155L1241 -676'/%3E%3Cpath stroke-opacity='.3' d='M1055 170L1485 -575'/%3E%3Cpath stroke-opacity='.3' d='M1086 194L1694 -414'/%3E%3Cpath stroke-opacity='.3' d='M1110 225L1855 -205'/%3E%3Cpath stroke-opacity='.3' d='M1125 261L1956 39'/%3E%3Cpath stroke='%23e2b965' stroke-opacity='.8' d='M1410.0 300.0L1392.0 300.0M1409.7 315.0L1399.7 314.7M1409.0 330.0L1399.0 329.3M1407.6 344.9L1397.7 343.9M1405.8 359.8L1395.9 358.5M1403.5 374.7L1385.7 371.5M1400.6 389.4L1390.8 387.3M1397.2 404.0L1387.5 401.6M1393.3 418.5L1383.7 415.8M1389.0 432.9L1379.4 429.8M1384.1 447.1L1367.2 440.9M1378.7 461.1L1369.4 457.3M1372.8 474.9L1363.7 470.8M1366.5 488.5L1357.5 484.1M1359.7 501.9L1350.8 497.2M1352.4 515.0L1336.8 506.0M1344.7 527.9L1336.2 522.6M1336.5 540.5L1328.2 534.9M1327.9 552.7L1319.8 546.9M1318.8 564.7L1311.0 558.6M1309.4 576.4L1295.6 564.8M1299.6 587.7L1292.1 581.0M1289.3 598.7L1282.1 591.8M1278.7 609.3L1271.8 602.1M1267.7 619.6L1261.0 612.1M1256.4 629.4L1244.8 615.6M1244.7 638.8L1238.6 631.0M1232.7 647.9L1226.9 639.8M1220.5 656.5L1214.9 648.2M1207.9 664.7L1202.6 656.2M1195.0 672.4L1186.0 656.8M1181.9 679.7L1177.2 670.8M1168.5 686.5L1164.1 677.5M1154.9 692.8L1150.8 683.7M1141.1 698.7L1137.3 689.4M1127.1 704.1L1120.9 687.2M1112.9 709.0L1109.8 699.4M1098.5 713.3L1095.8 703.7M1084.0 717.2L1081.6 707.5M1069.4 720.6L1067.3 710.8M1054.7 723.5L1051.5 705.7M1039.8 725.8L1038.5 715.9M1024.9 727.6L1023.9 717.7M1010.0 729.0L1009.3 719.0M995.0 729.7L994.7 719.7M980.0 730.0L980.0 712.0M965.0 729.7L965.3 719.7M950.0 729.0L950.7 719.0M935.1 727.6L936.1 717.7M920.2 725.8L921.5 715.9M905.3 723.5L908.5 705.7M890.6 720.6L892.7 710.8M876.0 717.2L878.4 707.5M861.5 713.3L864.2 703.7M847.1 709.0L850.2 699.4M832.9 704.1L839.1 687.2M818.9 698.7L822.7 689.4M805.1 692.8L809.2 683.7M791.5 686.5L795.9 677.5M778.1 679.7L782.8 670.8M765.0 672.4L774.0 656.8M752.1 664.7L757.4 656.2M739.5 656.5L745.1 648.2M727.3 647.9L733.1 639.8M715.3 638.8L721.4 631.0M703.6 629.4L715.2 615.6M692.3 619.6L699.0 612.1M681.3 609.3L688.2 602.1M670.7 598.7L677.9 591.8M660.4 587.7L667.9 581.0M650.6 576.4L664.4 564.8M641.2 564.7L649.0 558.6M632.1 552.7L640.2 546.9M623.5 540.5L631.8 534.9M615.3 527.9L623.8 522.6M607.6 515.0L623.2 506.0M600.3 501.9L609.2 497.2M593.5 488.5L602.5 484.1M587.2 474.9L596.3 470.8M581.3 461.1L590.6 457.3M575.9 447.1L592.8 440.9M571.0 432.9L580.6 429.8M566.7 418.5L576.3 415.8M562.8 404.0L572.5 401.6M559.4 389.4L569.2 387.3M556.5 374.7L574.3 371.5M554.2 359.8L564.1 358.5M552.4 344.9L562.3 343.9M551.0 330.0L561.0 329.3M550.3 315.0L560.3 314.7M550.0 300.0L568.0 300.0M550.3 285.0L560.3 285.3M551.0 270.0L561.0 270.7M552.4 255.1L562.3 256.1M554.2 240.2L564.1 241.5M556.5 225.3L574.3 228.5M559.4 210.6L569.2 212.7M562.8 196.0L572.5 198.4M566.7 181.5L576.3 184.2M571.0 167.1L580.6 170.2M575.9 152.9L592.8 159.1M581.3 138.9L590.6 142.7M587.2 125.1L596.3 129.2M593.5 111.5L602.5 115.9M600.3 98.1L609.2 102.8M607.6 85.0L623.2 94.0M615.3 72.1L623.8 77.4M623.5 59.5L631.8 65.1M632.1 47.3L640.2 53.1M641.2 35.3L649.0 41.4M650.6 23.6L664.4 35.2M660.4 12.3L667.9 19.0M670.7 1.3L677.9 8.2M681.3 -9.3L688.2 -2.1M692.3 -19.6L699.0 -12.1M703.6 -29.4L715.2 -15.6M715.3 -38.8L721.4 -31.0M727.3 -47.9L733.1 -39.8M739.5 -56.5L745.1 -48.2M752.1 -64.7L757.4 -56.2M765.0 -72.4L774.0 -56.8M778.1 -79.7L782.8 -70.8M791.5 -86.5L795.9 -77.5M805.1 -92.8L809.2 -83.7M818.9 -98.7L822.7 -89.4M832.9 -104.1L839.1 -87.2M847.1 -109.0L850.2 -99.4M861.5 -113.3L864.2 -103.7M876.0 -117.2L878.4 -107.5M890.6 -120.6L892.7 -110.8M905.3 -123.5L908.5 -105.7M920.2 -125.8L921.5 -115.9M935.1 -127.6L936.1 -117.7M950.0 -129.0L950.7 -119.0M965.0 -129.7L965.3 -119.7M980.0 -130.0L980.0 -112.0M995.0 -129.7L994.7 -119.7M1010.0 -129.0L1009.3 -119.0M1024.9 -127.6L1023.9 -117.7M1039.8 -125.8L1038.5 -115.9M1054.7 -123.5L1051.5 -105.7M1069.4 -120.6L1067.3 -110.8M1084.0 -117.2L1081.6 -107.5M1098.5 -113.3L1095.8 -103.7M1112.9 -109.0L1109.8 -99.4M1127.1 -104.1L1120.9 -87.2M1141.1 -98.7L1137.3 -89.4M1154.9 -92.8L1150.8 -83.7M1168.5 -86.5L1164.1 -77.5M1181.9 -79.7L1177.2 -70.8M1195.0 -72.4L1186.0 -56.8M1207.9 -64.7L1202.6 -56.2M1220.5 -56.5L1214.9 -48.2M1232.7 -47.9L1226.9 -39.8M1244.7 -38.8L1238.6 -31.0M1256.4 -29.4L1244.8 -15.6M1267.7 -19.6L1261.0 -12.1M1278.7 -9.3L1271.8 -2.1M1289.3 1.3L1282.1 8.2M1299.6 12.3L1292.1 19.0M1309.4 23.6L1295.6 35.2M1318.8 35.3L1311.0 41.4M1327.9 47.3L1319.8 53.1M1336.5 59.5L1328.2 65.1M1344.7 72.1L1336.2 77.4M1352.4 85.0L1336.8 94.0M1359.7 98.1L1350.8 102.8M1366.5 111.5L1357.5 115.9M1372.8 125.1L1363.7 129.2M1378.7 138.9L1369.4 142.7M1384.1 152.9L1367.2 159.1M1389.0 167.1L1379.4 170.2M1393.3 181.5L1383.7 184.2M1397.2 196.0L1387.5 198.4M1400.6 210.6L1390.8 212.7M1403.5 225.3L1385.7 228.5M1405.8 240.2L1395.9 241.5M1407.6 255.1L1397.7 256.1M1409.0 270.0L1399.0 270.7M1409.7 285.0L1399.7 285.3'/%3E%3Cellipse cx='870' cy='360' rx='470' ry='455' stroke='%23e2b965' stroke-opacity='.7' stroke-dasharray='2 6'/%3E%3C/g%3E%3Cg fill='%23f1ead7'%3E%3Ccircle cx='673' cy='164' r='1.6'/%3E%3Ccircle cx='108' cy='84' r='2.2'/%3E%3Ccircle cx='202' cy='384' r='2.2'/%3E%3Ccircle cx='128' cy='529' r='1'/%3E%3Ccircle cx='86' cy='98' r='1.6'/%3E%3Ccircle cx='866' cy='81' r='1'/%3E%3Ccircle cx='195' cy='574' r='1.6'/%3E%3Ccircle cx='131' cy='589' r='0.8'/%3E%3Ccircle cx='467' cy='655' r='2.2'/%3E%3Ccircle cx='136' cy='600' r='2.2'/%3E%3Ccircle cx='822' cy='60' r='1'/%3E%3Ccircle cx='105' cy='580' r='1'/%3E%3Ccircle cx='603' cy='439' r='1'/%3E%3Ccircle cx='1117' cy='130' r='2.2'/%3E%3Ccircle cx='641' cy='583' r='1'/%3E%3Ccircle cx='221' cy='605' r='2.2'/%3E%3Ccircle cx='394' cy='391' r='0.8'/%3E%3Ccircle cx='1131' cy='739' r='0.8'/%3E%3Ccircle cx='1165' cy='71' r='2.2'/%3E%3Ccircle cx='431' cy='518' r='2.2'/%3E%3Ccircle cx='885' cy='331' r='1.6'/%3E%3Ccircle cx='1209' cy='474' r='1.2'/%3E%3Ccircle cx='623' cy='264' r='1'/%3E%3Ccircle cx='509' cy='93' r='2.2'/%3E%3Ccircle cx='624' cy='547' r='1.6'/%3E%3Ccircle cx='713' cy='756' r='1.6'/%3E%3Ccircle cx='599' cy='633' r='0.8'/%3E%3Ccircle cx='251' cy='534' r='1.6'/%3E%3Ccircle cx='347' cy='785' r='1.2'/%3E%3Ccircle cx='321' cy='510' r='1.6'/%3E%3Ccircle cx='90' cy='694' r='0.8'/%3E%3Ccircle cx='1152' cy='596' r='1.2'/%3E%3Ccircle cx='706' cy='721' r='1.2'/%3E%3Ccircle cx='1227' cy='518' r='2.2'/%3E%3Ccircle cx='944' cy='80' r='0.8'/%3E%3Ccircle cx='562' cy='495' r='0.8'/%3E%3Ccircle cx='134' cy='758' r='1.2'/%3E%3Ccircle cx='1193' cy='707' r='1.6'/%3E%3Ccircle cx='592' cy='743' r='1.6'/%3E%3Ccircle cx='720' cy='33' r='1.6'/%3E%3Ccircle cx='737' cy='182' r='2.2'/%3E%3Ccircle cx='249' cy='515' r='0.8'/%3E%3Ccircle cx='456' cy='304' r='1'/%3E%3Ccircle cx='517' cy='417' r='1.6'/%3E%3Ccircle cx='1026' cy='92' r='1'/%3E%3Ccircle cx='929' cy='421' r='2.2'/%3E%3Ccircle cx='579' cy='150' r='1.6'/%3E%3Ccircle cx='1136' cy='295' r='1.6'/%3E%3Ccircle cx='744' cy='709' r='1.6'/%3E%3Ccircle cx='482' cy='164' r='0.8'/%3E%3Ccircle cx='370' cy='164' r='1'/%3E%3Ccircle cx='487' cy='22' r='1.6'/%3E%3Ccircle cx='1216' cy='196' r='1.2'/%3E%3Ccircle cx='587' cy='14' r='1'/%3E%3Ccircle cx='868' cy='557' r='1.2'/%3E%3Ccircle cx='1258' cy='589' r='1.2'/%3E%3Ccircle cx='267' cy='717' r='2.2'/%3E%3Ccircle cx='120' cy='477' r='2.2'/%3E%3Ccircle cx='813' cy='417' r='1.6'/%3E%3Ccircle cx='817' cy='116' r='1.6'/%3E%3Ccircle cx='830' cy='73' r='1'/%3E%3Ccircle cx='147' cy='223' r='1.6'/%3E%3Ccircle cx='342' cy='122' r='1.2'/%3E%3Ccircle cx='1240' cy='63' r='0.8'/%3E%3Ccircle cx='10' cy='590' r='1'/%3E%3Ccircle cx='1108' cy='113' r='1.2'/%3E%3Ccircle cx='1266' cy='36' r='0.8'/%3E%3Ccircle cx='435' cy='638' r='1.6'/%3E%3Ccircle cx='314' cy='659' r='1.2'/%3E%3Ccircle cx='721' cy='626' r='1.2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`;
const CHART_LIGHT = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1280 800' preserveAspectRatio='xMidYMid slice'%3E%3Cg opacity='.34'%3E%3Cg fill='none' stroke='%2312265a' stroke-width='.8'%3E%3Ccircle cx='980' cy='300' r='150' stroke-opacity='0.5'/%3E%3Ccircle cx='980' cy='300' r='290' stroke-opacity='0.5'/%3E%3Ccircle cx='980' cy='300' r='430' stroke-opacity='0.7'/%3E%3Ccircle cx='980' cy='300' r='438' stroke-opacity='0.4'/%3E%3Ccircle cx='980' cy='300' r='620' stroke-opacity='0.4'/%3E%3Ccircle cx='980' cy='300' r='800' stroke-opacity='0.35'/%3E%3Ccircle cx='980' cy='300' r='808' stroke-opacity='0.25'/%3E%3Ccircle cx='980' cy='300' r='1010' stroke-opacity='0.3'/%3E%3Cpath stroke-opacity='.3' d='M1130 300L1990 300'/%3E%3Cpath stroke-opacity='.3' d='M1125 339L1956 561'/%3E%3Cpath stroke-opacity='.3' d='M1110 375L1855 805'/%3E%3Cpath stroke-opacity='.3' d='M1086 406L1694 1014'/%3E%3Cpath stroke-opacity='.3' d='M1055 430L1485 1175'/%3E%3Cpath stroke-opacity='.3' d='M1019 445L1241 1276'/%3E%3Cpath stroke-opacity='.3' d='M980 450L980 1310'/%3E%3Cpath stroke-opacity='.3' d='M941 445L719 1276'/%3E%3Cpath stroke-opacity='.3' d='M905 430L475 1175'/%3E%3Cpath stroke-opacity='.3' d='M874 406L266 1014'/%3E%3Cpath stroke-opacity='.3' d='M850 375L105 805'/%3E%3Cpath stroke-opacity='.3' d='M835 339L4 561'/%3E%3Cpath stroke-opacity='.3' d='M830 300L-30 300'/%3E%3Cpath stroke-opacity='.3' d='M835 261L4 39'/%3E%3Cpath stroke-opacity='.3' d='M850 225L105 -205'/%3E%3Cpath stroke-opacity='.3' d='M874 194L266 -414'/%3E%3Cpath stroke-opacity='.3' d='M905 170L475 -575'/%3E%3Cpath stroke-opacity='.3' d='M941 155L719 -676'/%3E%3Cpath stroke-opacity='.3' d='M980 150L980 -710'/%3E%3Cpath stroke-opacity='.3' d='M1019 155L1241 -676'/%3E%3Cpath stroke-opacity='.3' d='M1055 170L1485 -575'/%3E%3Cpath stroke-opacity='.3' d='M1086 194L1694 -414'/%3E%3Cpath stroke-opacity='.3' d='M1110 225L1855 -205'/%3E%3Cpath stroke-opacity='.3' d='M1125 261L1956 39'/%3E%3Cpath stroke='%23a0531a' stroke-opacity='.8' d='M1410.0 300.0L1392.0 300.0M1409.7 315.0L1399.7 314.7M1409.0 330.0L1399.0 329.3M1407.6 344.9L1397.7 343.9M1405.8 359.8L1395.9 358.5M1403.5 374.7L1385.7 371.5M1400.6 389.4L1390.8 387.3M1397.2 404.0L1387.5 401.6M1393.3 418.5L1383.7 415.8M1389.0 432.9L1379.4 429.8M1384.1 447.1L1367.2 440.9M1378.7 461.1L1369.4 457.3M1372.8 474.9L1363.7 470.8M1366.5 488.5L1357.5 484.1M1359.7 501.9L1350.8 497.2M1352.4 515.0L1336.8 506.0M1344.7 527.9L1336.2 522.6M1336.5 540.5L1328.2 534.9M1327.9 552.7L1319.8 546.9M1318.8 564.7L1311.0 558.6M1309.4 576.4L1295.6 564.8M1299.6 587.7L1292.1 581.0M1289.3 598.7L1282.1 591.8M1278.7 609.3L1271.8 602.1M1267.7 619.6L1261.0 612.1M1256.4 629.4L1244.8 615.6M1244.7 638.8L1238.6 631.0M1232.7 647.9L1226.9 639.8M1220.5 656.5L1214.9 648.2M1207.9 664.7L1202.6 656.2M1195.0 672.4L1186.0 656.8M1181.9 679.7L1177.2 670.8M1168.5 686.5L1164.1 677.5M1154.9 692.8L1150.8 683.7M1141.1 698.7L1137.3 689.4M1127.1 704.1L1120.9 687.2M1112.9 709.0L1109.8 699.4M1098.5 713.3L1095.8 703.7M1084.0 717.2L1081.6 707.5M1069.4 720.6L1067.3 710.8M1054.7 723.5L1051.5 705.7M1039.8 725.8L1038.5 715.9M1024.9 727.6L1023.9 717.7M1010.0 729.0L1009.3 719.0M995.0 729.7L994.7 719.7M980.0 730.0L980.0 712.0M965.0 729.7L965.3 719.7M950.0 729.0L950.7 719.0M935.1 727.6L936.1 717.7M920.2 725.8L921.5 715.9M905.3 723.5L908.5 705.7M890.6 720.6L892.7 710.8M876.0 717.2L878.4 707.5M861.5 713.3L864.2 703.7M847.1 709.0L850.2 699.4M832.9 704.1L839.1 687.2M818.9 698.7L822.7 689.4M805.1 692.8L809.2 683.7M791.5 686.5L795.9 677.5M778.1 679.7L782.8 670.8M765.0 672.4L774.0 656.8M752.1 664.7L757.4 656.2M739.5 656.5L745.1 648.2M727.3 647.9L733.1 639.8M715.3 638.8L721.4 631.0M703.6 629.4L715.2 615.6M692.3 619.6L699.0 612.1M681.3 609.3L688.2 602.1M670.7 598.7L677.9 591.8M660.4 587.7L667.9 581.0M650.6 576.4L664.4 564.8M641.2 564.7L649.0 558.6M632.1 552.7L640.2 546.9M623.5 540.5L631.8 534.9M615.3 527.9L623.8 522.6M607.6 515.0L623.2 506.0M600.3 501.9L609.2 497.2M593.5 488.5L602.5 484.1M587.2 474.9L596.3 470.8M581.3 461.1L590.6 457.3M575.9 447.1L592.8 440.9M571.0 432.9L580.6 429.8M566.7 418.5L576.3 415.8M562.8 404.0L572.5 401.6M559.4 389.4L569.2 387.3M556.5 374.7L574.3 371.5M554.2 359.8L564.1 358.5M552.4 344.9L562.3 343.9M551.0 330.0L561.0 329.3M550.3 315.0L560.3 314.7M550.0 300.0L568.0 300.0M550.3 285.0L560.3 285.3M551.0 270.0L561.0 270.7M552.4 255.1L562.3 256.1M554.2 240.2L564.1 241.5M556.5 225.3L574.3 228.5M559.4 210.6L569.2 212.7M562.8 196.0L572.5 198.4M566.7 181.5L576.3 184.2M571.0 167.1L580.6 170.2M575.9 152.9L592.8 159.1M581.3 138.9L590.6 142.7M587.2 125.1L596.3 129.2M593.5 111.5L602.5 115.9M600.3 98.1L609.2 102.8M607.6 85.0L623.2 94.0M615.3 72.1L623.8 77.4M623.5 59.5L631.8 65.1M632.1 47.3L640.2 53.1M641.2 35.3L649.0 41.4M650.6 23.6L664.4 35.2M660.4 12.3L667.9 19.0M670.7 1.3L677.9 8.2M681.3 -9.3L688.2 -2.1M692.3 -19.6L699.0 -12.1M703.6 -29.4L715.2 -15.6M715.3 -38.8L721.4 -31.0M727.3 -47.9L733.1 -39.8M739.5 -56.5L745.1 -48.2M752.1 -64.7L757.4 -56.2M765.0 -72.4L774.0 -56.8M778.1 -79.7L782.8 -70.8M791.5 -86.5L795.9 -77.5M805.1 -92.8L809.2 -83.7M818.9 -98.7L822.7 -89.4M832.9 -104.1L839.1 -87.2M847.1 -109.0L850.2 -99.4M861.5 -113.3L864.2 -103.7M876.0 -117.2L878.4 -107.5M890.6 -120.6L892.7 -110.8M905.3 -123.5L908.5 -105.7M920.2 -125.8L921.5 -115.9M935.1 -127.6L936.1 -117.7M950.0 -129.0L950.7 -119.0M965.0 -129.7L965.3 -119.7M980.0 -130.0L980.0 -112.0M995.0 -129.7L994.7 -119.7M1010.0 -129.0L1009.3 -119.0M1024.9 -127.6L1023.9 -117.7M1039.8 -125.8L1038.5 -115.9M1054.7 -123.5L1051.5 -105.7M1069.4 -120.6L1067.3 -110.8M1084.0 -117.2L1081.6 -107.5M1098.5 -113.3L1095.8 -103.7M1112.9 -109.0L1109.8 -99.4M1127.1 -104.1L1120.9 -87.2M1141.1 -98.7L1137.3 -89.4M1154.9 -92.8L1150.8 -83.7M1168.5 -86.5L1164.1 -77.5M1181.9 -79.7L1177.2 -70.8M1195.0 -72.4L1186.0 -56.8M1207.9 -64.7L1202.6 -56.2M1220.5 -56.5L1214.9 -48.2M1232.7 -47.9L1226.9 -39.8M1244.7 -38.8L1238.6 -31.0M1256.4 -29.4L1244.8 -15.6M1267.7 -19.6L1261.0 -12.1M1278.7 -9.3L1271.8 -2.1M1289.3 1.3L1282.1 8.2M1299.6 12.3L1292.1 19.0M1309.4 23.6L1295.6 35.2M1318.8 35.3L1311.0 41.4M1327.9 47.3L1319.8 53.1M1336.5 59.5L1328.2 65.1M1344.7 72.1L1336.2 77.4M1352.4 85.0L1336.8 94.0M1359.7 98.1L1350.8 102.8M1366.5 111.5L1357.5 115.9M1372.8 125.1L1363.7 129.2M1378.7 138.9L1369.4 142.7M1384.1 152.9L1367.2 159.1M1389.0 167.1L1379.4 170.2M1393.3 181.5L1383.7 184.2M1397.2 196.0L1387.5 198.4M1400.6 210.6L1390.8 212.7M1403.5 225.3L1385.7 228.5M1405.8 240.2L1395.9 241.5M1407.6 255.1L1397.7 256.1M1409.0 270.0L1399.0 270.7M1409.7 285.0L1399.7 285.3'/%3E%3Cellipse cx='870' cy='360' rx='470' ry='455' stroke='%23a0531a' stroke-opacity='.7' stroke-dasharray='2 6'/%3E%3C/g%3E%3Cg fill='%2312265a'%3E%3Ccircle cx='673' cy='164' r='1.6'/%3E%3Ccircle cx='108' cy='84' r='2.2'/%3E%3Ccircle cx='202' cy='384' r='2.2'/%3E%3Ccircle cx='128' cy='529' r='1'/%3E%3Ccircle cx='86' cy='98' r='1.6'/%3E%3Ccircle cx='866' cy='81' r='1'/%3E%3Ccircle cx='195' cy='574' r='1.6'/%3E%3Ccircle cx='131' cy='589' r='0.8'/%3E%3Ccircle cx='467' cy='655' r='2.2'/%3E%3Ccircle cx='136' cy='600' r='2.2'/%3E%3Ccircle cx='822' cy='60' r='1'/%3E%3Ccircle cx='105' cy='580' r='1'/%3E%3Ccircle cx='603' cy='439' r='1'/%3E%3Ccircle cx='1117' cy='130' r='2.2'/%3E%3Ccircle cx='641' cy='583' r='1'/%3E%3Ccircle cx='221' cy='605' r='2.2'/%3E%3Ccircle cx='394' cy='391' r='0.8'/%3E%3Ccircle cx='1131' cy='739' r='0.8'/%3E%3Ccircle cx='1165' cy='71' r='2.2'/%3E%3Ccircle cx='431' cy='518' r='2.2'/%3E%3Ccircle cx='885' cy='331' r='1.6'/%3E%3Ccircle cx='1209' cy='474' r='1.2'/%3E%3Ccircle cx='623' cy='264' r='1'/%3E%3Ccircle cx='509' cy='93' r='2.2'/%3E%3Ccircle cx='624' cy='547' r='1.6'/%3E%3Ccircle cx='713' cy='756' r='1.6'/%3E%3Ccircle cx='599' cy='633' r='0.8'/%3E%3Ccircle cx='251' cy='534' r='1.6'/%3E%3Ccircle cx='347' cy='785' r='1.2'/%3E%3Ccircle cx='321' cy='510' r='1.6'/%3E%3Ccircle cx='90' cy='694' r='0.8'/%3E%3Ccircle cx='1152' cy='596' r='1.2'/%3E%3Ccircle cx='706' cy='721' r='1.2'/%3E%3Ccircle cx='1227' cy='518' r='2.2'/%3E%3Ccircle cx='944' cy='80' r='0.8'/%3E%3Ccircle cx='562' cy='495' r='0.8'/%3E%3Ccircle cx='134' cy='758' r='1.2'/%3E%3Ccircle cx='1193' cy='707' r='1.6'/%3E%3Ccircle cx='592' cy='743' r='1.6'/%3E%3Ccircle cx='720' cy='33' r='1.6'/%3E%3Ccircle cx='737' cy='182' r='2.2'/%3E%3Ccircle cx='249' cy='515' r='0.8'/%3E%3Ccircle cx='456' cy='304' r='1'/%3E%3Ccircle cx='517' cy='417' r='1.6'/%3E%3Ccircle cx='1026' cy='92' r='1'/%3E%3Ccircle cx='929' cy='421' r='2.2'/%3E%3Ccircle cx='579' cy='150' r='1.6'/%3E%3Ccircle cx='1136' cy='295' r='1.6'/%3E%3Ccircle cx='744' cy='709' r='1.6'/%3E%3Ccircle cx='482' cy='164' r='0.8'/%3E%3Ccircle cx='370' cy='164' r='1'/%3E%3Ccircle cx='487' cy='22' r='1.6'/%3E%3Ccircle cx='1216' cy='196' r='1.2'/%3E%3Ccircle cx='587' cy='14' r='1'/%3E%3Ccircle cx='868' cy='557' r='1.2'/%3E%3Ccircle cx='1258' cy='589' r='1.2'/%3E%3Ccircle cx='267' cy='717' r='2.2'/%3E%3Ccircle cx='120' cy='477' r='2.2'/%3E%3Ccircle cx='813' cy='417' r='1.6'/%3E%3Ccircle cx='817' cy='116' r='1.6'/%3E%3Ccircle cx='830' cy='73' r='1'/%3E%3Ccircle cx='147' cy='223' r='1.6'/%3E%3Ccircle cx='342' cy='122' r='1.2'/%3E%3Ccircle cx='1240' cy='63' r='0.8'/%3E%3Ccircle cx='10' cy='590' r='1'/%3E%3Ccircle cx='1108' cy='113' r='1.2'/%3E%3Ccircle cx='1266' cy='36' r='0.8'/%3E%3Ccircle cx='435' cy='638' r='1.6'/%3E%3Ccircle cx='314' cy='659' r='1.2'/%3E%3Ccircle cx='721' cy='626' r='1.2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`;

/** Bilderbuch: Sterne oder Wolken und die Hügel – Mond und Sonne ziehen davor */
const BOOK_DARK =
  "radial-gradient(circle at 20% 7%, #fff3c4 0 0.35%, transparent 0.5%), radial-gradient(circle at 46% 4%, #fff3c4 0 0.3%, transparent 0.45%), " +
  "radial-gradient(circle at 34% 9%, #fff3c4 0 0.3%, transparent 0.45%), radial-gradient(circle at 7% 3.5%, #fff3c4 0 0.25%, transparent 0.4%), " +
  "radial-gradient(ellipse 62% 15% at 18% 109%, #24603f 0 99%, transparent 100%), radial-gradient(ellipse 60% 38% at 92% 112%, #1d4f34 0 99%, transparent 100%)";
const BOOK_LIGHT =
  "radial-gradient(ellipse 9% 4.5% at 16% 15%, #ffffff 0 99%, transparent 100%), radial-gradient(ellipse 6% 4% at 21% 12%, #ffffff 0 99%, transparent 100%), " +
  "radial-gradient(ellipse 62% 15% at 18% 109%, #9fd38a 0 99%, transparent 100%), radial-gradient(ellipse 60% 38% at 92% 112%, #7cc46e 0 99%, transparent 100%)";
export const THEME_DEFS: ThemeDef[] = [
  {
    // Der Stil der Marke (docs/brand): Tinte und Papier, feine Rahmen mit runden Ecken wie das Zeichen,
    // Bernstein nur als Punkt – auf jeder Karte oben rechts und im Doppelpunkt der Uhr
    id: "signature",
    name: "Ambiframe",
    hint: "Der Stil der Marke: Tinte und Papier, feine runde Rahmen, ein Lichtpunkt in Bernstein – modern und klar",
    tiles: true,
    air: 1.08,
    shared: {
      ...SHARED,
      display: fontStack("outfit"),
      sans: fontStack("geist"),
      "clock-weight": "200",
      "clock-track": "-0.03em",
      "card-radius": "22px",
      "label-weight": "500",
      "label-track": "0.14em",
      "bar-radius": "999px",
      // Balken neutral in der Schriftfarbe – Bernstein bleibt dem Punkt (und der Spitze) vorbehalten
      "bar-fill": "color-mix(in srgb, var(--af-ink) 60%, transparent)",
      "curve-w": "2.5",
    },
    dark: {
      ...DARK,
      bg: "#0f1012",
      ink: "#f4f1ea",
      "ink-2": "rgba(244, 241, 234, 0.68)",
      "ink-3": "rgba(244, 241, 234, 0.46)",
      line: "rgba(244, 241, 234, 0.1)",
      surface: "rgba(244, 241, 234, 0.04)",
      accent: "#f4b14a",
      "accent-soft": "rgba(244, 177, 74, 0.14)",
      card: "rgba(244, 241, 234, 0.025)",
      "card-border": "1.5px solid rgba(244, 241, 234, 0.16)",
      "card-shadow": "none",
      panel: "rgba(22, 23, 26, 0.96)",
      chip: "rgba(15, 16, 18, 0.72)",
      veil: "rgba(15, 16, 18, 0.55)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
    light: {
      ...LIGHT,
      bg: "#f4f1ea",
      ink: "#0f1012",
      "ink-2": "rgba(15, 16, 18, 0.66)",
      "ink-3": "rgba(15, 16, 18, 0.48)",
      line: "rgba(15, 16, 18, 0.1)",
      surface: "rgba(255, 255, 255, 0.5)",
      // Bernstein auf hellem Grund: kräftiger (Marke #EE9A1F), für Schrift und Linien noch etwas dunkler
      accent: "#c97a0a",
      "accent-soft": "rgba(238, 154, 31, 0.14)",
      card: "rgba(255, 255, 255, 0.35)",
      "card-border": "1.5px solid rgba(15, 16, 18, 0.14)",
      "card-shadow": "none",
      panel: "rgba(250, 248, 243, 0.96)",
      chip: "rgba(244, 241, 234, 0.82)",
      shadow: "0 30px 80px rgba(15, 16, 18, 0.12)",
      veil: "rgba(244, 241, 234, 0.55)",
      colon: "#ee9a1f",
      "colon-opacity": "1",
    },
  },
  {
    id: "ruhig",
    name: "Ruhig",
    hint: "Serifen-Uhr, warmes Weiß, Bambus – ein leiser Lichtschein wie von einer Leselampe",
    shared: SHARED,
    dark: { ...DARK, bg: "#0c1714", "bg-art": "radial-gradient(75% 85% at 0% 0%, rgba(214, 168, 101, 0.09), transparent 70%)" },
    light: { ...LIGHT, bg: "#efe5d2", "bg-art": "radial-gradient(75% 85% at 0% 0%, rgba(255, 246, 228, 0.9), transparent 70%)" },
  },
  {
    id: "klar",
    name: "Klar",
    hint: "StandBy-Stil: reines Schwarz, dünne Ziffern, gefüllte Flächen ohne Rahmen, Salbei",
    shared: { ...SHARED, display: SANS, "clock-weight": "200", "clock-track": "-0.05em" },
    dark: {
      ...DARK,
      bg: "#000000",
      ink: "#f4f6f4",
      "ink-2": "rgba(244, 246, 244, 0.68)",
      "ink-3": "rgba(244, 246, 244, 0.44)",
      line: "rgba(244, 246, 244, 0.1)",
      surface: "rgba(244, 246, 244, 0.06)",
      accent: "#a8cab5",
      "accent-soft": "rgba(168, 202, 181, 0.14)",
      good: "#7fd99a",
      card: "#131514",
      "card-border": "0 solid transparent",
      panel: "rgba(19, 21, 20, 0.95)",
      chip: "rgba(0, 0, 0, 0.62)",
    },
    light: {
      ...LIGHT,
      card: "#f1f2ef",
      "card-border": "0 solid transparent",
      bg: "#ffffff",
      ink: "#141714",
      "ink-2": "rgba(20, 23, 20, 0.64)",
      "ink-3": "rgba(20, 23, 20, 0.42)",
      line: "rgba(20, 23, 20, 0.1)",
      surface: "rgba(255, 255, 255, 0.7)",
      accent: "#4f7d63",
      "accent-soft": "rgba(79, 125, 99, 0.13)",
      good: "#1f8f4a",
      panel: "rgba(250, 251, 249, 0.95)",
      chip: "rgba(250, 251, 249, 0.8)",
      shadow: "0 30px 80px rgba(20, 30, 20, 0.14)",
      veil: "rgba(243, 244, 241, 0.55)",
    },
  },
  {
    id: "glass",
    name: "Glas",
    hint: "Glasflächen mit Lichtkante über weichen Farben",
    shared: { ...SHARED, display: SANS, "clock-weight": "300", "clock-track": "-0.04em", "card-radius": "34px" },
    dark: {
      ...DARK,
      bg: "#0b1020",
      "bg-art": blobs("rgba(90, 120, 255, 0.5)", "rgba(255, 120, 175, 0.38)", "rgba(60, 210, 195, 0.36)"),
      "flow-1": "rgba(90, 120, 255, 0.55)",
      "flow-2": "rgba(255, 120, 175, 0.42)",
      "flow-3": "rgba(60, 210, 195, 0.4)",
      ink: "#ffffff",
      "ink-2": "rgba(255, 255, 255, 0.74)",
      "ink-3": "rgba(255, 255, 255, 0.5)",
      line: "rgba(255, 255, 255, 0.16)",
      surface: "rgba(255, 255, 255, 0.08)",
      accent: "#9fd4ff",
      "accent-soft": "rgba(159, 212, 255, 0.16)",
      cold: "#a8c8ff",
      good: "#8fe3b0",
      alert: "#ff9f7a",
      card: "linear-gradient(140deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.05) 55%, rgba(255, 255, 255, 0.1))",
      "card-border": "1px solid rgba(255, 255, 255, 0.15)",
      "card-filter": "blur(26px) saturate(1.25)",
      "card-shadow": "inset 0 1px 0 rgba(255, 255, 255, 0.28), inset 0 -1px 0 rgba(255, 255, 255, 0.05), 0 20px 50px rgba(0, 0, 30, 0.3)",
      panel: "rgba(28, 32, 58, 0.7)",
      chip: "rgba(255, 255, 255, 0.14)",
      veil: "rgba(10, 14, 30, 0.4)",
      shadow: "0 30px 80px rgba(0, 0, 30, 0.5)",
      mist: "rgba(255, 255, 255, 0.09)",
    },
    light: {
      ...LIGHT,
      bg: "#e9edf7",
      "bg-art": blobs("rgba(150, 140, 255, 0.5)", "rgba(255, 175, 150, 0.5)", "rgba(120, 215, 205, 0.45)"),
      "flow-1": "rgba(150, 140, 255, 0.55)",
      "flow-2": "rgba(255, 175, 150, 0.55)",
      "flow-3": "rgba(120, 215, 205, 0.5)",
      ink: "#0f1320",
      "ink-2": "rgba(15, 19, 32, 0.66)",
      "ink-3": "rgba(15, 19, 32, 0.44)",
      line: "rgba(15, 19, 32, 0.09)",
      surface: "rgba(255, 255, 255, 0.5)",
      accent: "#2f6fe0",
      "accent-soft": "rgba(47, 111, 224, 0.12)",
      cold: "#2164da",
      good: "#2f8a5b",
      alert: "#b14828",
      card: "linear-gradient(140deg, rgba(255, 255, 255, 0.62), rgba(255, 255, 255, 0.26) 55%, rgba(255, 255, 255, 0.42))",
      "card-border": "1px solid rgba(255, 255, 255, 0.85)",
      "card-filter": "blur(24px) saturate(1.6)",
      "card-shadow": "inset 0 1px 0 rgba(255, 255, 255, 0.95), 0 18px 44px rgba(40, 50, 100, 0.14)",
      panel: "rgba(255, 255, 255, 0.75)",
      chip: "rgba(255, 255, 255, 0.62)",
      veil: "rgba(233, 237, 247, 0.45)",
      shadow: "0 30px 80px rgba(40, 50, 100, 0.18)",
      mist: "rgba(255, 255, 255, 0.55)",
    },
  },
  {
    id: "daheim",
    name: "Daheim",
    hint: "Wie eine Smart-Home-App: rauchige Glaskacheln über warmem, unscharfem Himmel, große runde Ecken",
    tiles: true,
    shared: {
      ...SHARED,
      // Systemschrift auf Apple-Geräten, sonst die mitgelieferte Inter
      display: `-apple-system, "SF Pro Display", ${SANS}`,
      sans: `-apple-system, "SF Pro Text", ${SANS}`,
      "clock-weight": "600",
      "clock-track": "-0.03em",
      "card-radius": "28px",
    },
    dark: {
      ...DARK,
      bg: "#3a2f45",
      // Abendhimmel: letzte Glut am Horizont
      "bg-art":
        "radial-gradient(80% 46% at 72% 100%, rgba(255, 150, 80, 0.55), transparent 68%), radial-gradient(60% 50% at 12% 92%, rgba(150, 60, 70, 0.55), transparent 70%), linear-gradient(180deg, #131c36 0%, #2c3358 34%, #5b4465 62%, #7a4a4a 84%, #4a2c30 100%)",
      ink: "#ffffff",
      "ink-2": "rgba(255, 255, 255, 0.78)",
      "ink-3": "rgba(255, 255, 255, 0.58)",
      line: "rgba(255, 255, 255, 0.18)",
      surface: "rgba(255, 255, 255, 0.12)",
      accent: "#ffcc00",
      "accent-soft": "rgba(255, 204, 0, 0.2)",
      cold: "#5ac8fa",
      good: "#34c759",
      alert: "#ff9f0a",
      card: "rgba(22, 18, 38, 0.42)",
      "card-border": "1px solid rgba(255, 255, 255, 0.1)",
      "card-filter": "blur(30px) saturate(1.6)",
      "card-shadow": "inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 10px 30px rgba(40, 25, 10, 0.18)",
      panel: "rgba(44, 36, 58, 0.8)",
      chip: "rgba(40, 38, 62, 0.55)",
      veil: "rgba(24, 20, 40, 0.38)",
      shadow: "0 24px 60px rgba(40, 25, 10, 0.35)",
      mist: "rgba(255, 255, 255, 0.1)",
    },
    light: {
      ...LIGHT,
      bg: "#eef1ee",
      // Morgenhimmel: klares Blau, zum Horizont warm
      "bg-art":
        "radial-gradient(75% 50% at 78% 104%, rgba(255, 196, 120, 0.6), transparent 70%), radial-gradient(60% 45% at 14% 100%, rgba(255, 220, 186, 0.7), transparent 72%), linear-gradient(180deg, #bcdcf4 0%, #d9eaf5 42%, #f6eee0 78%, #fbe6cb 100%)",
      ink: "#14202c",
      "ink-2": "rgba(20, 32, 44, 0.74)",
      "ink-3": "rgba(20, 32, 44, 0.56)",
      line: "rgba(20, 32, 44, 0.12)",
      surface: "rgba(255, 255, 255, 0.6)",
      accent: "#d98200",
      "accent-soft": "rgba(255, 170, 30, 0.2)",
      cold: "#0f7fbf",
      good: "#1f8a43",
      alert: "#cf4a12",
      card: "rgba(255, 255, 255, 0.72)",
      "card-border": "1px solid rgba(255, 255, 255, 0.8)",
      "card-filter": "blur(30px) saturate(1.4)",
      "card-shadow": "0 12px 34px rgba(60, 90, 120, 0.12)",
      panel: "rgba(255, 255, 255, 0.92)",
      chip: "rgba(255, 255, 255, 0.72)",
      veil: "rgba(226, 236, 242, 0.5)",
      shadow: "0 24px 60px rgba(60, 90, 120, 0.2)",
      mist: "rgba(255, 255, 255, 0.4)",
    },
  },
  {
    id: "aurora",
    name: "Aurora",
    hint: "Ruhig fließende Farben wie Nordlicht",
    shared: { ...SHARED, display: fontStack("outfit"), "clock-weight": "200", "clock-track": "-0.03em" },
    dark: {
      ...DARK,
      bg: "#060a14",
      "bg-art": blobs("rgba(60, 220, 170, 0.36)", "rgba(130, 90, 255, 0.36)", "rgba(40, 120, 255, 0.3)"),
      "flow-1": "rgba(60, 220, 170, 0.42)",
      "flow-2": "rgba(130, 90, 255, 0.4)",
      "flow-3": "rgba(40, 120, 255, 0.34)",
      ink: "#eef3f7",
      "ink-2": "rgba(238, 243, 247, 0.7)",
      "ink-3": "rgba(238, 243, 247, 0.45)",
      line: "rgba(238, 243, 247, 0.12)",
      surface: "rgba(238, 243, 247, 0.06)",
      accent: "#7fe0c4",
      "accent-soft": "rgba(127, 224, 196, 0.14)",
      good: "#b4ec8a",
      cold: "#8fb8ff",
      card: "rgba(255, 255, 255, 0.06)",
      "card-border": "1px solid rgba(255, 255, 255, 0.1)",
      "card-filter": "blur(18px) saturate(1.4)",
      panel: "rgba(12, 18, 32, 0.85)",
      chip: "rgba(12, 18, 32, 0.6)",
      veil: "rgba(6, 10, 20, 0.5)",
    },
    light: {
      ...LIGHT,
      bg: "#f7f3ef",
      "bg-art": blobs("rgba(255, 175, 125, 0.7)", "rgba(190, 150, 255, 0.66)", "rgba(120, 220, 195, 0.62)"),
      "flow-1": "rgba(255, 175, 125, 0.72)",
      "flow-2": "rgba(190, 150, 255, 0.68)",
      "flow-3": "rgba(120, 220, 195, 0.64)",
      ink: "#1b1820",
      "ink-2": "rgba(27, 24, 32, 0.64)",
      "ink-3": "rgba(27, 24, 32, 0.42)",
      line: "rgba(27, 24, 32, 0.09)",
      surface: "rgba(255, 255, 255, 0.45)",
      accent: "#7457d6",
      "accent-soft": "rgba(116, 87, 214, 0.12)",
      cold: "#2f6bce",
      card: "rgba(255, 255, 255, 0.45)",
      "card-border": "1px solid rgba(255, 255, 255, 0.75)",
      "card-filter": "blur(18px) saturate(1.3)",
      panel: "rgba(255, 252, 249, 0.85)",
      chip: "rgba(255, 252, 249, 0.65)",
      veil: "rgba(247, 243, 239, 0.5)",
      mist: "rgba(255, 255, 255, 0.5)",
    },
  },
  {
    id: "editorial",
    name: "Editorial",
    hint: "Wie ein Magazin: große Serifen, Papier, feine Linien",
    shared: {
      ...SHARED, "text-adjust": "0.58",
      ...RULED,
      display: fontStack("instrument"),
      // kleine Zahlen (Achsen, Stunden) in der Textschrift – Instrument Serif hat nur Mediävalziffern
      "clock-weight": "400",
      "clock-track": "-0.01em",
      "card-rule": "1.5px solid currentColor",
    },
    dark: {
      ...DARK,
      bg: "#25131a",
      ink: "#ece5d8",
      "ink-2": "rgba(236, 229, 216, 0.68)",
      "ink-3": "rgba(236, 229, 216, 0.44)",
      line: "rgba(236, 229, 216, 0.16)",
      surface: "rgba(236, 229, 216, 0.05)",
      accent: "#e08d63",
      "accent-soft": "rgba(224, 141, 99, 0.14)",
      alert: "#f0604f",
      good: "#a6b98a",
      panel: "rgba(44, 24, 32, 0.96)",
      chip: "rgba(37, 19, 26, 0.72)",
      veil: "rgba(20, 9, 13, 0.55)",
    },
    light: {
      ...LIGHT,
      bg: "#f8e7da",
      ink: "#1c1915",
      "ink-2": "rgba(28, 25, 21, 0.7)",
      "ink-3": "rgba(28, 25, 21, 0.48)",
      line: "rgba(28, 25, 21, 0.16)",
      surface: "rgba(28, 25, 21, 0.05)",
      accent: "#a8432a",
      "accent-soft": "rgba(168, 67, 42, 0.1)",
      cold: "#2f5d8a",
      alert: "#b5172f",
      good: "#3f7a4b",
      panel: "rgba(252, 239, 229, 0.97)",
      chip: "rgba(252, 239, 229, 0.85)",
      veil: "rgba(248, 231, 218, 0.6)",
      shadow: "0 30px 80px rgba(40, 30, 20, 0.14)",
    },
  },
  {
    id: "pixel",
    name: "Pixel",
    hint: "LED-Punktmatrix wie eine Pixel-Uhr – kräftige Farben auf Schwarz",
    shared: {
      wide: "0.7",
      hour: "0.89",
      ...SHARED, "time-col": "calc(108px * var(--af-fs, 1))",
      display: fontStack("doto"),
      sans: fontStack("geist"),
      "clock-weight": "800",
      "clock-track": "0.02em",
      "card-radius": "18px",
      "label-weight": "800",
      "label-track": "0.12em", "bar-h": "12px", "bar-radius": "0", "bar-mask": "repeating-linear-gradient(90deg, #000 0 6px, transparent 6px 9px)", "curve-dash": "1 7", "curve-w": "4", "curve-area": "0", },
    dark: {
      ...DARK,
      bg: "#000000",
      // feines LED-Raster hinter allem
      "bg-art": "radial-gradient(rgba(255, 255, 255, 0.055) 1.2px, transparent 1.6px)",
      "bg-size": "9px 9px",
      ink: "#f4f4f4",
      "ink-2": "rgba(244, 244, 244, 0.68)",
      "ink-3": "rgba(244, 244, 244, 0.42)",
      line: "rgba(255, 255, 255, 0.1)",
      surface: "rgba(255, 255, 255, 0.05)",
      accent: "#ffc21a",
      "accent-soft": "rgba(255, 194, 26, 0.16)",
      cold: "#3fb6ff",
      good: "#3ddc84",
      alert: "#ff5146",
      card: "#0b0b0b",
      "card-border": "1px solid #1f1f1f",
      "label-color": "var(--af-accent-text)",
      glow: "0 0 18px rgba(255, 255, 255, 0.22)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
      panel: "rgba(12, 12, 12, 0.96)",
      chip: "rgba(0, 0, 0, 0.75)",
      veil: "rgba(0, 0, 0, 0.55)",
    },
    light: {
      ...LIGHT,
      bg: "#e9e9e6",
      "bg-art": "radial-gradient(rgba(0, 0, 0, 0.06) 1.2px, transparent 1.6px)",
      "bg-size": "9px 9px",
      ink: "#111111",
      "ink-2": "rgba(17, 17, 17, 0.66)",
      "ink-3": "rgba(17, 17, 17, 0.44)",
      line: "rgba(17, 17, 17, 0.1)",
      surface: "rgba(255, 255, 255, 0.6)",
      accent: "#d9480f",
      "accent-soft": "rgba(217, 72, 15, 0.12)",
      cold: "#1971c2",
      good: "#2b8a3e",
      alert: "#e03131",
      card: "#ffffff",
      "card-border": "1px solid rgba(0, 0, 0, 0.08)",
      "label-color": "var(--af-accent-text)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
  },
  {
    id: "arcade",
    name: "Arcade",
    hint: "Neon wie in der Spielhalle: Magenta, Türkis, Leuchtschrift, Raster am Horizont",
    shared: {
      wide: "0.7",
      hour: "0.89",
      ...SHARED, "time-col": "calc(108px * var(--af-fs, 1))",
      display: fontStack("doto"),
      sans: fontStack("space-grotesk"),
      "clock-weight": "900",
      "clock-track": "0.04em",
      "card-radius": "6px",
      "label-weight": "900",
      "label-track": "0.18em", "bar-h": "12px", "bar-radius": "0", "bar-mask": "repeating-linear-gradient(90deg, #000 0 6px, transparent 6px 9px)", "curve-dash": "1 7", "curve-w": "4", "curve-area": "0", },
    dark: {
      ...DARK,
      bg: "#0a0518",
      // Synthwave: Glühen am Horizont und ein Bodenraster
      "bg-art":
        "radial-gradient(80% 45% at 50% 100%, rgba(255, 61, 242, 0.28), transparent 70%), " +
        "repeating-linear-gradient(90deg, rgba(0, 229, 255, 0.07) 0 1px, transparent 1px 64px), " +
        "linear-gradient(180deg, transparent 58%, rgba(255, 61, 242, 0.1))",
      ink: "#f6f0ff",
      "ink-2": "rgba(246, 240, 255, 0.72)",
      "ink-3": "rgba(246, 240, 255, 0.48)",
      line: "rgba(255, 61, 242, 0.25)",
      surface: "rgba(255, 61, 242, 0.06)",
      accent: "#ff3df2",
      "accent-soft": "rgba(255, 61, 242, 0.18)",
      cold: "#00e5ff",
      good: "#39ff88",
      alert: "#ff5c5c",
      card: "rgba(20, 8, 42, 0.72)",
      "card-border": "1px solid rgba(255, 61, 242, 0.5)",
      "card-shadow": "0 0 26px rgba(255, 61, 242, 0.22), inset 0 0 22px rgba(0, 229, 255, 0.07)",
      "label-color": "var(--af-cold)",
      glow: "0 0 6px var(--af-accent), 0 0 24px rgba(255, 61, 242, 0.55)",
      colon: "var(--af-cold)",
      "colon-opacity": "1",
      panel: "rgba(16, 6, 34, 0.94)",
      chip: "rgba(16, 6, 34, 0.72)",
      veil: "rgba(10, 5, 24, 0.55)",
      mist: "rgba(255, 61, 242, 0.08)",
    },
    light: {
      ...LIGHT,
      bg: "#f7f2ff",
      "bg-art":
        "radial-gradient(80% 45% at 50% 100%, rgba(195, 0, 159, 0.14), transparent 70%), " +
        "repeating-linear-gradient(90deg, rgba(0, 136, 168, 0.07) 0 1px, transparent 1px 64px)",
      ink: "#1a0b2e",
      "ink-2": "rgba(26, 11, 46, 0.68)",
      "ink-3": "rgba(26, 11, 46, 0.46)",
      line: "rgba(195, 0, 159, 0.2)",
      surface: "rgba(255, 255, 255, 0.6)",
      accent: "#c3009f",
      "accent-soft": "rgba(195, 0, 159, 0.12)",
      cold: "#007794",
      good: "#1f9d55",
      alert: "#d6336c",
      card: "rgba(255, 255, 255, 0.8)",
      "card-border": "1px solid rgba(195, 0, 159, 0.35)",
      "card-shadow": "0 0 22px rgba(195, 0, 159, 0.12)",
      "label-color": "var(--af-cold)",
      glow: "0 0 14px rgba(195, 0, 159, 0.3)",
      colon: "var(--af-cold)",
      "colon-opacity": "1",
    },
  },
  {
    id: "cockpit",
    name: "Cockpit",
    hint: "Wie ein modernes Auto-Display: tiefes Grau, klare Karten, ein Blau",
    tiles: true,
    shared: {
      ...SHARED,
      "bar-h": "12px",
      "bar-radius": "0",
      "bar-fill": "var(--af-accent)",
      "bar-mask": "repeating-linear-gradient(90deg, #000 0 2px, transparent 2px 5px)",
      display: fontStack("geist"),
      sans: fontStack("geist"),
      "clock-weight": "250",
      "clock-track": "-0.04em",
      "card-radius": "22px",
      "card-pad": "34px",
      "label-case": "none",
      "label-track": "0",
      "label-weight": "500",
    },
    dark: {
      ...DARK,
      bg: "#080b12",
      "bg-art": "linear-gradient(180deg, var(--af-bg) 0 97.6%, transparent 97.6%), repeating-linear-gradient(90deg, color-mix(in srgb, var(--af-ink) 35%, transparent) 0 1px, transparent 1px 2.0833%)",
      ink: "#f2f3f5",
      "ink-2": "rgba(242, 243, 245, 0.62)",
      "ink-3": "rgba(242, 243, 245, 0.4)",
      line: "rgba(242, 243, 245, 0.08)",
      surface: "rgba(242, 243, 245, 0.05)",
      accent: "#4d7cfe",
      "accent-soft": "rgba(77, 124, 254, 0.16)",
      cold: "#4d7cfe",
      good: "#3ecf8e",
      alert: "#e5484d",
      card: "#121722",
      "card-border": "0 solid transparent",
      "card-shadow": "0 1px 0 rgba(255, 255, 255, 0.04) inset",
      panel: "rgba(23, 25, 28, 0.97)",
      chip: "rgba(23, 25, 28, 0.85)",
      veil: "rgba(11, 12, 13, 0.55)",
    },
    light: {
      ...LIGHT,
      bg: "#e3e7ec",
      "bg-art": "linear-gradient(180deg, var(--af-bg) 0 97.6%, transparent 97.6%), repeating-linear-gradient(90deg, color-mix(in srgb, var(--af-ink) 35%, transparent) 0 1px, transparent 1px 2.0833%)",
      ink: "#171a20",
      "ink-2": "rgba(23, 26, 32, 0.62)",
      "ink-3": "rgba(23, 26, 32, 0.42)",
      line: "rgba(23, 26, 32, 0.08)",
      surface: "rgba(23, 26, 32, 0.04)",
      accent: "#3e6ae1",
      "accent-soft": "rgba(62, 106, 225, 0.12)",
      cold: "#3e6ae1",
      good: "#1f9d6b",
      alert: "#d93036",
      card: "#ffffff",
      "card-border": "0 solid transparent",
      "card-shadow": "0 1px 2px rgba(23, 26, 32, 0.06), 0 8px 24px rgba(23, 26, 32, 0.05)",
      panel: "rgba(255, 255, 255, 0.97)",
      chip: "rgba(255, 255, 255, 0.85)",
    },
  },
  {
    id: "axel",
    name: "Axel",
    hint: "Wie ein Sprachassistent mit Bildschirm: kühles Blaugrau mit weichem Verlauf, Milchglas-Kacheln, Cyan als Akzent – dunkel in Nachtblau",
    tiles: true,
    shared: {
      ...SHARED,
      display: SANS,
      "clock-weight": "400",
      "clock-track": "-0.02em",
      "card-radius": "16px",
      "card-pad": "22px",
      "label-case": "none",
      "label-track": "0",
      "label-weight": "600",
      "label-color": "var(--af-ink-2)",
    },
    dark: {
      ...DARK,
      bg: "#0e1922",
      "bg-art": blobs("rgba(40, 110, 140, 0.45)", "rgba(30, 70, 110, 0.4)", "rgba(190, 140, 90, 0.18)"),
      ink: "#f2f7fa",
      "ink-2": "rgba(242, 247, 250, 0.72)",
      "ink-3": "rgba(242, 247, 250, 0.48)",
      line: "rgba(255, 255, 255, 0.1)",
      surface: "rgba(255, 255, 255, 0.08)",
      accent: "#1fc6e8",
      "accent-soft": "rgba(31, 198, 232, 0.16)",
      cold: "#5fb8e6",
      good: "#3bc47a",
      alert: "#ff6a5c",
      card: "rgba(30, 48, 62, 0.62)",
      "card-border": "0 solid transparent",
      "card-filter": "blur(24px) saturate(1.3)",
      "card-shadow": "none",
      panel: "rgba(24, 38, 50, 0.95)",
      chip: "rgba(24, 38, 50, 0.8)",
      veil: "rgba(14, 25, 34, 0.5)",
    },
    light: {
      ...LIGHT,
      bg: "#d6e1e8",
      "bg-art": blobs("rgba(255, 255, 255, 0.7)", "rgba(150, 190, 210, 0.5)", "rgba(235, 215, 190, 0.45)"),
      ink: "#14232e",
      "ink-2": "rgba(20, 35, 46, 0.7)",
      "ink-3": "rgba(20, 35, 46, 0.48)",
      line: "rgba(20, 35, 46, 0.1)",
      surface: "rgba(255, 255, 255, 0.6)",
      accent: "#0a8fb3",
      "accent-soft": "rgba(10, 143, 179, 0.14)",
      cold: "#176795",
      good: "#1f9d55",
      alert: "#ba281d",
      card: "rgba(255, 255, 255, 0.66)",
      "card-border": "0 solid transparent",
      "card-filter": "blur(24px) saturate(1.3)",
      "card-shadow": "0 2px 12px rgba(20, 50, 70, 0.08)",
      panel: "rgba(255, 255, 255, 0.95)",
      chip: "rgba(255, 255, 255, 0.78)",
      veil: "rgba(214, 225, 232, 0.5)",
    },
  },
  {
    id: "wohnapp",
    name: "Wohn-App",
    hint: "Wie eine Smart-Home-App: helles Grau, weiße Kacheln mit runden Ecken, kräftige Statuspunkte – dunkel als Anthrazit",
    tiles: true,
    shared: {
      ...SHARED,
      "bar-h": "10px",
      "bar-radius": "5px",
      "curve-w": "3.5",
      // Kachel in Akzentfarbe: ein ruhiger Verlauf, dunkel genug für weiße Schrift (≥ 4,5:1)
      "tile-hero": "linear-gradient(155deg, color-mix(in srgb, var(--af-accent) 79%, #0a1440), color-mix(in srgb, var(--af-accent) 62%, #0a1440))",
      display: SANS,
      "clock-weight": "700",
      "clock-track": "-0.03em",
      "card-radius": "20px",
      "card-pad": "24px",
      "label-case": "none",
      "label-track": "0",
      "label-weight": "700",
      "label-color": "var(--af-ink)",
    },
    dark: {
      ...DARK,
      bg: "#141518",
      ink: "#f5f6f8",
      "ink-2": "rgba(245, 246, 248, 0.7)",
      "ink-3": "rgba(245, 246, 248, 0.45)",
      line: "rgba(255, 255, 255, 0.08)",
      surface: "#2a2c32",
      accent: "#3d8bff",
      "accent-soft": "rgba(61, 139, 255, 0.16)",
      cold: "#4fb3ff",
      good: "#3ddc6a",
      alert: "#ff5a4f",
      card: "#232529",
      "card-border": "0 solid transparent",
      "card-filter": "none",
      "card-shadow": "none",
      panel: "rgba(35, 37, 41, 0.96)",
      chip: "rgba(35, 37, 41, 0.92)",
      veil: "rgba(20, 21, 24, 0.5)",
    },
    light: {
      ...LIGHT,
      bg: "#f1f2f6",
      ink: "#15171c",
      "ink-2": "rgba(21, 23, 28, 0.66)",
      "ink-3": "rgba(21, 23, 28, 0.44)",
      line: "rgba(21, 23, 28, 0.08)",
      surface: "#ffffff",
      accent: "#2f7cf6",
      "accent-soft": "rgba(47, 124, 246, 0.12)",
      cold: "#147bb3",
      good: "#1fb85a",
      alert: "#e41f11",
      card: "#ffffff",
      "card-border": "0 solid transparent",
      "card-filter": "none",
      "card-shadow": "0 2px 10px rgba(20, 30, 60, 0.07)",
      panel: "rgba(255, 255, 255, 0.97)",
      chip: "rgba(255, 255, 255, 0.94)",
      veil: "rgba(241, 242, 246, 0.5)",
    },
  },
  {
    id: "klartext",
    air: 0.75,
    name: "Klartext",
    hint: "Große, kräftige Schrift mit starkem Kontrast – gut lesbar aus der Ferne",
    shared: {
      ...SHARED,
      "face": "var(--af-ink)",
      "face-shadow": "none",
      "face-ink": "var(--af-bg)",
      "face-pad": "0.06em 0.14em 0.08em",
      "face-size": "160px",
      display: SANS,
      "clock-weight": "650",
      "clock-track": "-0.03em",
      "card-radius": "20px",
      "label-case": "none",
      "label-track": "0",
      "label-weight": "700",
      "label-color": "var(--af-ink-2)",
      // kleinere Texte größer, gedämpfte Schrift kräftiger (wie „Lesbarkeit: groß, hoher Kontrast“)
      fs: "1.2",
      c2: "0.92",
      c3: "0.78", "bar-h": "10px", "curve-w": "4", },
    dark: {
      ...DARK,
      bg: "#000000",
      ink: "#ffffff",
      "ink-2": "rgba(255, 255, 255, 0.9)",
      "ink-3": "rgba(255, 255, 255, 0.74)",
      line: "rgba(255, 255, 255, 0.35)",
      surface: "rgba(255, 255, 255, 0.08)",
      accent: "#ffd60a",
      "accent-soft": "rgba(255, 214, 10, 0.2)",
      cold: "#64d2ff",
      good: "#32d74b",
      alert: "#ff453a",
      card: "#111111",
      "card-border": "2px solid rgba(255, 255, 255, 0.35)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
    light: {
      ...LIGHT,
      bg: "#ffffff",
      ink: "#000000",
      "ink-2": "rgba(0, 0, 0, 0.88)",
      "ink-3": "rgba(0, 0, 0, 0.72)",
      line: "rgba(0, 0, 0, 0.35)",
      surface: "rgba(0, 0, 0, 0.05)",
      accent: "#0040dd",
      "accent-soft": "rgba(0, 64, 221, 0.12)",
      cold: "#0071a4",
      good: "#007d2a",
      alert: "#c1001a",
      card: "#f2f2f2",
      "card-border": "2px solid rgba(0, 0, 0, 0.3)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
  },
  {
    id: "fallblatt",
    name: "Fallblatt",
    hint: "Wie eine alte Bahnhofstafel: Uhr und Abfahrten auf klappernden Blättern",
    tiles: true,
    flap: true,
    shared: {
      ...SHARED,
      // große Zahl auf ihrem Blatt
      "face": "linear-gradient(transparent calc(50% - 1px), rgba(0, 0, 0, 0.75) 0 calc(50% + 2px), transparent 0), var(--af-flap-bg)",
      "face-ink": "var(--af-flap-ink)",
      "face-shadow": "none",
      "face-pad": "0.1em 0.14em",
      "face-radius": "0.08em",
      "face-size": "150px",
      "bar-h": "14px",
      "bar-radius": "2px",
      "bar-fill": "var(--af-accent)",
      "bar-mask": "repeating-linear-gradient(90deg, #000 0 11px, transparent 11px 14px)",
      "curve-w": "3.5",
      "curve-area": "0",
      display: SANS,
      "clock-weight": "700",
      "clock-track": "0",
      "card-radius": "10px",
      "card-pad": "28px",
      "label-weight": "700",
      "label-track": "0.2em",
      "label-color": "var(--af-accent-text)",
      "flap-bg": "linear-gradient(180deg, #2a2b2e 0%, #232427 50%, #1d1e21 50%, #252629 100%)",
      "flap-ink": "#f4f1e8",
    },
    dark: {
      ...DARK,
      bg: "#101112",
      ink: "#f4f1e8",
      "ink-2": "rgba(244, 241, 232, 0.7)",
      "ink-3": "rgba(244, 241, 232, 0.46)",
      line: "rgba(244, 241, 232, 0.1)",
      surface: "rgba(244, 241, 232, 0.05)",
      accent: "#f5c400",
      "accent-soft": "rgba(245, 196, 0, 0.16)",
      cold: "#7fb3e6",
      good: "#7ccf8a",
      alert: "#ff6a4d",
      card: "#18191b",
      "card-border": "1px solid rgba(255, 255, 255, 0.06)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
    light: {
      ...LIGHT,
      bg: "#e8e6e0",
      ink: "#18191b",
      "ink-2": "rgba(24, 25, 27, 0.7)",
      "ink-3": "rgba(24, 25, 27, 0.46)",
      line: "rgba(24, 25, 27, 0.1)",
      surface: "rgba(255, 255, 255, 0.6)",
      accent: "#b88a00",
      "accent-soft": "rgba(184, 138, 0, 0.14)",
      cold: "#2f6fa8",
      good: "#2f8a4b",
      alert: "#c4432b",
      card: "#f7f6f2",
      "card-border": "1px solid rgba(0, 0, 0, 0.08)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
  },
  {
    id: "bauhaus",
    name: "Bauhaus",
    hint: "Grundfarben, klare Formen, feine Linien",
    tiles: true,
    shared: { ...SHARED, "sym-radius": "50%", display: fontStack("outfit"), sans: fontStack("space-grotesk"), "clock-weight": "800", "clock-track": "-0.03em", "card-radius": "0px", "label-weight": "800", "label-track": "0.14em", "bar-h": "6px", "bar-radius": "0", "bar-fill": "var(--af-accent)", "curve-w": "2.5", "curve-area": "0", },
    dark: {
      ...DARK,
      bg: "#17181d",
      "bg-art":
        "radial-gradient(circle at 90% 96%, #c9a227 0 10%, transparent 10.12%), radial-gradient(circle at 57% -2%, #b53a28 0 6%, transparent 6.12%), " +
        "linear-gradient(90deg, transparent 74%, rgba(91, 136, 217, 0.7) 74% 74.25%, transparent 74.25%)",
      "bg-art-1": "#c9a227", "bg-art-2": "#b53a28", "bg-art-3": "rgba(91, 136, 217, 0.7)",
      ink: "#f2ead8",
      "ink-2": "rgba(242, 234, 216, 0.74)",
      "ink-3": "rgba(242, 234, 216, 0.5)",
      line: "rgba(242, 234, 216, 0.2)",
      surface: "rgba(242, 234, 216, 0.06)",
      accent: "#e04a35",
      "accent-soft": "rgba(224, 74, 53, 0.16)",
      cold: "#5b88d9",
      good: "#e9b931",
      card: "#202020",
      "card-border": "1.5px solid rgba(242, 234, 216, 0.7)",
      "card-shadow": "none",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
    light: {
      ...LIGHT,
      bg: "#efe7d6",
      "bg-art":
        "radial-gradient(circle at 90% 96%, #f0b323 0 10%, transparent 10.12%), radial-gradient(circle at 57% -2%, #d33f2b 0 6%, transparent 6.12%), " +
        "linear-gradient(90deg, transparent 74%, #1d4e9e 74% 74.25%, transparent 74.25%)",
      "bg-art-1": "#f0b323", "bg-art-2": "#d33f2b", "bg-art-3": "#1d4e9e",
      ink: "#111111",
      "ink-2": "rgba(17, 17, 17, 0.72)",
      "ink-3": "rgba(17, 17, 17, 0.5)",
      line: "rgba(17, 17, 17, 0.25)",
      surface: "rgba(255, 255, 255, 0.6)",
      accent: "#d33f2b",
      "accent-soft": "rgba(211, 63, 43, 0.12)",
      cold: "#1d4e9e",
      good: "#c48a00",
      card: "#ffffff",
      "card-border": "1.5px solid #111111",
      "card-shadow": "none",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
  },
  {
    id: "softui",
    name: "Soft-UI",
    hint: "Weiche, herausgeprägte Flächen aus einem Guss – ruhig und plastisch",
    tiles: true,
    shared: { ...SHARED,
      "bar-h": "12px",
      "bar-radius": "6px",
      "curve-w": "4", display: fontStack("nunito"), sans: fontStack("nunito"), "clock-weight": "300", "clock-track": "-0.03em", "card-radius": "30px", "label-case": "none", "label-track": "0", "label-weight": "700" },
    dark: {
      ...DARK,
      "well-dark": "#1e2025",
      "well-light": "#383c45",
      bg: "#2b2e35",
      ink: "#e3e6ec",
      "ink-2": "rgba(227, 230, 236, 0.7)",
      "ink-3": "rgba(227, 230, 236, 0.46)",
      line: "rgba(255, 255, 255, 0.07)",
      surface: "rgba(255, 255, 255, 0.04)",
      accent: "#8f9bff",
      "accent-soft": "rgba(143, 155, 255, 0.16)",
      good: "#8fd6b8",
      card: "#2b2e35",
      "card-border": "0 solid transparent",
      "card-shadow": "9px 9px 18px #1e2025, -9px -9px 18px #383c45",
    },
    light: {
      ...LIGHT,
      "well-dark": "#c3c8d1",
      "well-light": "#ffffff",
      bg: "#e6e9ef",
      ink: "#3b4252",
      "ink-2": "rgba(59, 66, 82, 0.72)",
      "ink-3": "rgba(59, 66, 82, 0.48)",
      line: "rgba(59, 66, 82, 0.08)",
      surface: "rgba(255, 255, 255, 0.4)",
      accent: "#5b6cff",
      "accent-soft": "rgba(91, 108, 255, 0.12)",
      good: "#2f9a78",
      card: "#e6e9ef",
      "card-border": "0 solid transparent",
      "card-shadow": "10px 10px 22px #c3c8d1, -10px -10px 22px #ffffff",
    },
  },
  {
    id: "boho",
    name: "Boho",
    hint: "Terrakotta, Sand und Salbei, weiche Bögen und eine elegante Serifenschrift",
    tiles: true,
    // Playfair hat Mediävalziffern – kleine Texte (Uhrzeiten, Datum) behalten die gleich hohen Ziffern der Textschrift
    shared: { ...SHARED, "sym-radius": "27px 27px 8px 8px",
      "bar-h": "12px",
      "bar-radius": "6px",
      "curve-w": "4.5", display: fontStack("playfair"), sans: fontStack("jakarta"), "clock-weight": "500", "clock-track": "-0.01em", "card-radius": "28px", "label-case": "none", "label-track": "0.02em", "label-weight": "600", "label-color": "var(--af-accent-text)" },
    dark: {
      ...DARK,
      bg: "#36201a",
      "bg-art": "radial-gradient(circle at 90% 104%, transparent 0 11%, color-mix(in srgb, var(--af-accent) 80%, transparent) 11.06% 11.24%, transparent 11.3% 13.8%, color-mix(in srgb, var(--af-accent) 60%, transparent) 13.86% 14.04%, transparent 14.1% 16.6%, color-mix(in srgb, var(--af-accent) 42%, transparent) 16.66% 16.84%, transparent 16.9% 19.4%, color-mix(in srgb, var(--af-accent) 26%, transparent) 19.46% 19.64%, transparent 19.7%), " + "radial-gradient(60% 80% at 100% 100%, rgba(224, 154, 116, 0.18) 0 40%, transparent 40.5%), radial-gradient(40% 55% at 100% 100%, rgba(214, 170, 90, 0.16) 0 60%, transparent 60.5%), " +
        "radial-gradient(30% 30% at 6% 10%, rgba(140, 160, 100, 0.14) 0 50%, transparent 51%)",
      ink: "#f3e6d6",
      "ink-2": "rgba(243, 230, 214, 0.72)",
      "ink-3": "rgba(243, 230, 214, 0.48)",
      line: "rgba(243, 230, 214, 0.12)",
      surface: "rgba(243, 230, 214, 0.05)",
      accent: "#e09a74",
      "accent-soft": "rgba(224, 154, 116, 0.16)",
      cold: "#9fbcbc",
      good: "#a9b77a",
      alert: "#e07a5f",
      card: "#452a21",
      "card-border": "0 solid transparent",
      "card-shadow": "0 10px 26px rgba(0, 0, 0, 0.25)",
    },
    light: {
      ...LIGHT,
      bg: "#f4dcc6",
      "bg-art": "radial-gradient(circle at 90% 104%, transparent 0 11%, color-mix(in srgb, var(--af-accent) 80%, transparent) 11.06% 11.24%, transparent 11.3% 13.8%, color-mix(in srgb, var(--af-accent) 60%, transparent) 13.86% 14.04%, transparent 14.1% 16.6%, color-mix(in srgb, var(--af-accent) 42%, transparent) 16.66% 16.84%, transparent 16.9% 19.4%, color-mix(in srgb, var(--af-accent) 26%, transparent) 19.46% 19.64%, transparent 19.7%), " + "radial-gradient(60% 80% at 100% 100%, rgba(192, 108, 70, 0.22) 0 40%, transparent 40.5%), radial-gradient(40% 55% at 100% 100%, rgba(224, 169, 86, 0.25) 0 60%, transparent 60.5%), " +
        "radial-gradient(30% 30% at 6% 10%, rgba(138, 154, 91, 0.2) 0 50%, transparent 51%)",
      ink: "#3d2b22",
      "ink-2": "rgba(61, 43, 34, 0.72)",
      "ink-3": "rgba(61, 43, 34, 0.48)",
      line: "rgba(61, 43, 34, 0.1)",
      surface: "rgba(255, 255, 255, 0.45)",
      accent: "#b8603c",
      "accent-soft": "rgba(184, 96, 60, 0.12)",
      cold: "#537576",
      good: "#6f7f45",
      alert: "#c0392b",
      card: "#fbf4ea",
      "card-border": "0 solid transparent",
      "card-shadow": "0 10px 26px rgba(120, 70, 40, 0.08)",
    },
  },
  {
    id: "landhaus",
    name: "Landhaus",
    hint: "Leinen, Salbeigrün und Creme, klassische Serifen – gemütlich wie ein Bauernhaus",
    tiles: true,
    shared: {
      ...SHARED,
      // Balken und Kurve wie gestickt
      "bar-h": "6px",
      "bar-mask": "repeating-linear-gradient(90deg, #000 0 12px, transparent 12px 17px)",
      "curve-w": "3",
      "curve-dash": "9 6",
      "curve-area": "0",
      // wie ein Emailleschild: Fläche mit doppelter Linie
      "plate": "var(--af-card)",
      "plate-border": "1px solid color-mix(in srgb, var(--af-accent) 55%, transparent)",
      "plate-shadow": "inset 0 0 0 8px var(--af-bg), inset 0 0 0 9px color-mix(in srgb, var(--af-accent) 55%, transparent)",
      "plate-top": "60px",
      "plate-pad": "44px 88px 52px",
      "plate-pad-tall": "44px 32px 52px",
      display: fontStack("newsreader"),
      "num-drop": "0.12em",
      sans: fontStack("manrope"),
      "clock-weight": "400",
      "clock-track": "-0.01em",
      "card-radius": "12px",
      "label-weight": "700",
      "label-track": "0.16em",
      "label-color": "var(--af-accent-text)",
      // feines Leinengewebe
      "bg-size": "56px 56px, 56px 56px, 3px 3px, 3px 3px",
    },
    dark: {
      ...DARK,
      bg: "#1d211b",
      "bg-art": "linear-gradient(90deg, color-mix(in srgb, var(--af-accent) 4%, transparent) 50%, transparent 50%), linear-gradient(color-mix(in srgb, var(--af-accent) 4%, transparent) 50%, transparent 50%), " + "linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px)",
      ink: "#ece6d6",
      "ink-2": "rgba(236, 230, 214, 0.72)",
      "ink-3": "rgba(236, 230, 214, 0.48)",
      line: "rgba(236, 230, 214, 0.12)",
      surface: "rgba(236, 230, 214, 0.05)",
      accent: "#a8bd8c",
      "accent-soft": "rgba(168, 189, 140, 0.16)",
      cold: "#9ab5c4",
      alert: "#d98a6a",
      good: "#7fcf74",
      card: "#262b23",
      "card-border": "1px solid rgba(236, 230, 214, 0.1)",
    },
    light: {
      ...LIGHT,
      bg: "#f4efe4",
      "bg-art": "linear-gradient(90deg, color-mix(in srgb, var(--af-accent) 4%, transparent) 50%, transparent 50%), linear-gradient(color-mix(in srgb, var(--af-accent) 4%, transparent) 50%, transparent 50%), " + "linear-gradient(rgba(120, 100, 70, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(120, 100, 70, 0.045) 1px, transparent 1px)",
      ink: "#3a3426",
      "ink-2": "rgba(58, 52, 38, 0.72)",
      "ink-3": "rgba(58, 52, 38, 0.48)",
      line: "rgba(58, 52, 38, 0.12)",
      surface: "rgba(255, 255, 255, 0.55)",
      accent: "#6f8a5b",
      "accent-soft": "rgba(111, 138, 91, 0.13)",
      cold: "#577489",
      alert: "#b0573a",
      good: "#3d8f38",
      card: "#fbf8f1",
      "card-border": "1px solid #e3d9c4",
    },
  },
  {
    id: "galerie",
    air: 1.35,
    name: "Galerie",
    hint: "Wie ein Ausstellungsraum: Spots von der Decke, Fotos im Passepartout, still und ohne Zoom – kleine Schilder statt Kacheln",
    shared: {
      ...SHARED, "text-adjust": "0.58",
      "bar-h": "3px",
      "bar-radius": "0",
      "bar-fill": "var(--af-ink-2)",
      "curve-w": "1.5",
      "curve-area": "0",
      display: fontStack("instrument"),
      sans: fontStack("geist"),
      "clock-weight": "400",
      "clock-track": "-0.01em",
      "label-track": "0.24em",
      "label-weight": "500",
      ...RULED,
      // Foto mit weißem Passepartout und schmalem Rahmen; ohne langsames Heranzoomen
      "photo-inset": "34px 40px",
      "photo-motion": "none",
    },
    dark: {
      ...DARK,
      bg: "#2a1f2d",
      "bg-art":
        "radial-gradient(26% 62% at 24% -12%, rgba(255, 236, 205, 0.17), transparent 72%), radial-gradient(26% 62% at 76% -12%, rgba(255, 236, 205, 0.17), transparent 72%), " +
        "linear-gradient(180deg, transparent 96%, rgba(0, 0, 0, 0.42) 96%)",
      ink: "#f1eee8",
      "ink-2": "rgba(241, 238, 232, 0.7)",
      "ink-3": "rgba(241, 238, 232, 0.46)",
      line: "rgba(241, 238, 232, 0.14)",
      accent: "#c8b89a",
      "accent-soft": "rgba(200, 184, 154, 0.14)",
      good: "#8cc79a",
      "card-rule": "1px solid rgba(241, 238, 232, 0.22)",
      "photo-frame": "0 0 0 22px #f4f1ea, 0 0 0 23px rgba(0, 0, 0, 0.6), 0 30px 70px rgba(0, 0, 0, 0.55)",
    },
    light: {
      ...LIGHT,
      bg: "#f4f4f3",
      "bg-art":
        "radial-gradient(26% 62% at 24% -12%, rgba(255, 255, 255, 0.95), transparent 72%), radial-gradient(26% 62% at 76% -12%, rgba(255, 255, 255, 0.95), transparent 72%), " +
        "linear-gradient(180deg, transparent 96%, rgba(40, 35, 25, 0.08) 96%)",
      ink: "#1c1c1b",
      "ink-2": "rgba(28, 28, 27, 0.66)",
      "ink-3": "rgba(28, 28, 27, 0.44)",
      line: "rgba(28, 28, 27, 0.12)",
      accent: "#7d6a4f",
      "accent-soft": "rgba(125, 106, 79, 0.12)",
      good: "#56794e",
      "card-rule": "1px solid rgba(28, 28, 27, 0.2)",
      "photo-frame": "0 0 0 22px #ffffff, 0 0 0 23px rgba(40, 35, 25, 0.35), 0 26px 60px rgba(40, 35, 25, 0.22)",
    },
  },
  {
    id: "papier",
    name: "Papier",
    hint: "Schwarz auf Papier: Papierton mit feiner Struktur, schwarze Linien, Serifenschrift – wie gedruckt",
    tiles: true,
    shared: {
      ...SHARED,
      display: fontStack("newsreader"),
      "num-drop": "0.12em",
      sans: fontStack("inter"),
      "clock-weight": "400",
      "clock-track": "-0.02em",
      "card-radius": "0px",
      "label-weight": "700",
      "label-track": "0.14em",
      "photo-motion": "none", "bar-h": "3px", "bar-radius": "0", "bar-fill": "var(--af-ink)", "curve-w": "1.5", "curve-area": "0", },
    dark: {
      ...DARK,
      bg: "#1c1712",
      "bg-art": "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22220%22 height=%22220%22%3E%3Cfilter id=%22p%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix values=%220 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.07 0 0 0 0%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23p)%22/%3E%3C/svg%3E')",
      ink: "#efe8d8",
      "ink-2": "rgba(239, 232, 216, 0.82)",
      "ink-3": "rgba(239, 232, 216, 0.62)",
      line: "rgba(239, 232, 216, 0.4)",
      surface: "transparent",
      accent: "#efe8d8",
      "accent-soft": "rgba(255, 255, 255, 0.12)",
      cold: "#efe8d8",
      alert: "#efe8d8",
      good: "#efe8d8",
      card: "transparent",
      "card-tint": "transparent",
      "card-border": "1.5px solid #efe8d8",
      "card-shadow": "none",
      "card-filter": "none",
      "colon-opacity": "1",
    },
    light: {
      ...LIGHT,
      bg: "#e9e5da",
      "bg-art": "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22220%22 height=%22220%22%3E%3Cfilter id=%22p%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix values=%220 0 0 0 0.35 0 0 0 0 0.29 0 0 0 0 0.2 0.16 0 0 0 0%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23p)%22/%3E%3C/svg%3E')",
      ink: "#231c13",
      "ink-2": "rgba(35, 28, 19, 0.78)",
      "ink-3": "rgba(35, 28, 19, 0.58)",
      line: "rgba(35, 28, 19, 0.36)",
      surface: "transparent",
      accent: "#231c13",
      "accent-soft": "rgba(0, 0, 0, 0.08)",
      cold: "#231c13",
      alert: "#231c13",
      good: "#231c13",
      card: "transparent",
      "card-tint": "transparent",
      "card-border": "1.5px solid #231c13",
      "card-shadow": "none",
      "card-filter": "none",
      "colon-opacity": "1",
    },
  },
  {
    // Gegen den glatten Einheitslook: Papierkorn, Serifen-Ziffern, Zinnober wie Druckfarbe, Linie statt Schatten
    id: "analog",
    name: "Analog",
    hint: "Wie gedruckt: feines Papierkorn, Serifen-Ziffern, Zinnober als Druckfarbe, feine Linien statt Schatten",
    tiles: true,
    shared: {
      ...SHARED,
      display: SERIF,
      "clock-weight": "400",
      "clock-track": "-0.03em",
      "card-radius": "4px",
      "card-pad": "26px",
      "label-weight": "600",
      "label-track": "0.18em",
      "label-color": "var(--af-accent-text)",
      "bar-h": "3px",
      "bar-radius": "0",
      "bar-fill": "var(--af-accent)",
      "curve-w": "1.5",
      "curve-area": "0",
    },
    dark: {
      ...DARK,
      bg: "#16242f",
      // Papierkorn wie bei „Papier“, nur leiser – ein Bild, nicht animiert
      "bg-art": "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22220%22 height=%22220%22%3E%3Cfilter id=%22p%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix values=%220 0 0 0 1 0 0 0 0 0.95 0 0 0 0 0.88 0.045 0 0 0 0%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23p)%22/%3E%3C/svg%3E')",
      ink: "#ece5d8",
      "ink-2": "rgba(236, 229, 216, 0.72)",
      "ink-3": "rgba(236, 229, 216, 0.5)",
      line: "rgba(236, 229, 216, 0.16)",
      surface: "rgba(236, 229, 216, 0.03)",
      accent: "#ec6a4c",
      "accent-soft": "rgba(236, 106, 76, 0.14)",
      cold: "#8fb0c8",
      good: "#9bbf8a",
      alert: "#ec6a4c",
      card: "rgba(236, 229, 216, 0.025)",
      "card-tint": "transparent",
      "card-border": "1px solid rgba(236, 229, 216, 0.2)",
      "card-shadow": "none",
      "card-filter": "none",
      // Fallblatt (Uhr mit style: flap): Graphit-Blätter, eine Spur heller als der Grund
      "flap-bg": "linear-gradient(180deg, #2c2d30 0%, #27282b 50%, #212225 50%, #292a2d 100%)",
      "flap-ink": "#ece5d8",
      panel: "rgba(27, 42, 54, 0.97)",
      chip: "rgba(22, 36, 47, 0.8)",
      veil: "rgba(22, 36, 47, 0.55)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
    light: {
      ...LIGHT,
      bg: "#f3eee3",
      "bg-art": "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22220%22 height=%22220%22%3E%3Cfilter id=%22p%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix values=%220 0 0 0 0.35 0 0 0 0 0.29 0 0 0 0 0.2 0.1 0 0 0 0%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23p)%22/%3E%3C/svg%3E')",
      ink: "#221d17",
      "ink-2": "rgba(34, 29, 23, 0.72)",
      "ink-3": "rgba(34, 29, 23, 0.52)",
      line: "rgba(34, 29, 23, 0.16)",
      surface: "rgba(255, 252, 244, 0.4)",
      accent: "#b8361a",
      "accent-soft": "rgba(184, 54, 26, 0.1)",
      cold: "#35607f",
      good: "#4a7a45",
      alert: "#b8361a",
      card: "rgba(255, 252, 244, 0.35)",
      "card-tint": "transparent",
      "card-border": "1px solid rgba(34, 29, 23, 0.22)",
      "card-shadow": "none",
      "card-filter": "none",
      // Fallblatt: Kartonblätter mit Druckschwarz
      "flap-bg": "linear-gradient(180deg, #fbf8f1 0%, #f4efe4 50%, #ebe5d8 50%, #f2ede2 100%)",
      "flap-ink": "#221d17",
      panel: "rgba(247, 243, 234, 0.97)",
      chip: "rgba(243, 238, 227, 0.85)",
      shadow: "0 20px 50px rgba(60, 45, 20, 0.12)",
      veil: "rgba(243, 238, 227, 0.55)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
  },
  {
    id: "eink",
    name: "E-Ink",
    hint: "Für E-Ink-Displays: ohne Bewegung und Übergänge, kräftige Schrift, Schwarz-Weiß mit wenigen Graustufen, Fotos in Graustufen",
    tiles: true,
    still: true,
    shared: {
      ...SHARED,
      display: fontStack("inter"),
      sans: fontStack("inter"),
      // Dünne Striche verschwimmen auf E-Ink – alles etwas kräftiger
      "clock-weight": "600",
      "clock-track": "-0.03em",
      "card-radius": "6px",
      "label-weight": "700",
      "label-track": "0.12em",
      "photo-motion": "none",
      "photo-filter": "grayscale(1) contrast(1.3)",
      sun: "var(--af-ink)",
      "bin-filter": "grayscale(1)",
      still: "1", "bar-h": "8px", "bar-radius": "0", "bar-fill": "var(--af-ink)", "curve-w": "3.5", "curve-area": "0", },
    light: {
      pendant: "#a8a8a8",
      ...LIGHT,
      bg: "#ffffff",
      "bg-art": "none",
      ink: "#000000",
      "ink-2": "#333333",
      "ink-3": "#666666",
      line: "#999999",
      surface: "#ffffff",
      accent: "#000000",
      "accent-soft": "#e6e6e6",
      cold: "#000000",
      alert: "#000000",
      good: "#000000",
      card: "#ffffff",
      "card-tint": "transparent",
      "card-border": "2px solid #000000",
      "card-shadow": "none",
      "card-filter": "none",
      panel: "#ffffff",
      chip: "#ffffff",
      shadow: "none",
      veil: "rgba(255, 255, 255, 0.85)",
      mist: "transparent",
      "colon-opacity": "1",
    },
    dark: {
      ...DARK,
      bg: "#000000",
      "bg-art": "none",
      ink: "#ffffff",
      "ink-2": "#cccccc",
      "ink-3": "#999999",
      line: "#666666",
      surface: "#000000",
      accent: "#ffffff",
      "accent-soft": "#333333",
      cold: "#ffffff",
      alert: "#ffffff",
      good: "#ffffff",
      card: "#000000",
      "card-tint": "transparent",
      "card-border": "2px solid #ffffff",
      "card-shadow": "none",
      "card-filter": "none",
      panel: "#000000",
      chip: "#000000",
      shadow: "none",
      veil: "rgba(0, 0, 0, 0.85)",
      mist: "transparent",
      "colon-opacity": "1",
    },
  },
  {
    id: "artdeco",
    name: "Art déco",
    hint: "Gold auf Schwarz, Strahlen und doppelte Rahmen – Glanz der Zwanziger",
    tiles: true,
    shared: {
      ...SHARED, "text-adjust": "0.52",
      "bar-h": "10px",
      "bar-radius": "0",
      "bar-fill": "repeating-linear-gradient(90deg, var(--af-accent) 0 2px, transparent 2px 5px)",
      "curve-w": "2",
      // Mittelachse: Raute zwischen zwei Linien
      "axis-rule": "linear-gradient(90deg, var(--af-accent) 0 calc(50% - 22px), transparent 0 calc(50% + 22px), var(--af-accent) 0) 50% 50% / 100% 2px no-repeat",
      "axis-gem": "var(--af-accent)",
      // die Strahlen oben krönen die Zahl – kein Wettersymbol darin
      "axis-pic": "none",
      // Aussage ohne Zahl: das Zeichen steht unter dem Kranz, nicht darin
      "axis-crown": "14cqh",
      "card-clip": "polygon(14px 0, calc(100% - 14px) 0, 100% 14px, 100% calc(100% - 14px), calc(100% - 14px) 100%, 14px 100%, 0 calc(100% - 14px), 0 14px)",
      display: fontStack("cormorant"),
      sans: fontStack("outfit"),
      // Cormorant hat Mediävalziffern – klein kaum lesbar, daher Zahlen in der Textschrift
      "clock-weight": "500",
      "clock-track": "0.03em",
      "card-radius": "0px",
      "label-weight": "500",
      hour: "0.89",
      "label-track": "0.32em",
      "label-color": "var(--af-accent-text)",
    },
    dark: {
      ...DARK,
      bg: "#0a1322",
      "bg-art": "radial-gradient(circle at 50% 0%, transparent 0 9.7%, var(--af-accent) 9.76% 9.86%, transparent 9.92% 10.3%, var(--af-bg) 10.4%), repeating-conic-gradient(from 90deg at 50% 0%, color-mix(in srgb, var(--af-accent) 45%, transparent) 0 0.6deg, transparent 0.6deg 6deg)",
      ink: "#efe6d2",
      "ink-2": "rgba(239, 230, 210, 0.72)",
      "ink-3": "rgba(239, 230, 210, 0.48)",
      line: "rgba(201, 164, 92, 0.22)",
      surface: "rgba(201, 164, 92, 0.04)",
      accent: "#c9a45c",
      "accent-soft": "rgba(201, 164, 92, 0.14)",
      good: "#b8c98f",
      card: "rgba(10, 19, 34, 0.78)",
      "card-border": "1px solid rgba(201, 164, 92, 0.6)",
      "card-shadow": "inset 0 0 0 5px #0a1322, inset 0 0 0 6px rgba(201, 164, 92, 0.35)",
      glow: "0 0 22px rgba(201, 164, 92, 0.25)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
    light: {
      ...LIGHT,
      bg: "#f3e4dc",
      "bg-art": "radial-gradient(circle at 50% 0%, transparent 0 9.7%, var(--af-accent) 9.76% 9.86%, transparent 9.92% 10.3%, var(--af-bg) 10.4%), repeating-conic-gradient(from 90deg at 50% 0%, color-mix(in srgb, var(--af-accent) 45%, transparent) 0 0.6deg, transparent 0.6deg 6deg)",
      ink: "#1a1712",
      "ink-2": "rgba(26, 23, 18, 0.72)",
      "ink-3": "rgba(26, 23, 18, 0.5)",
      line: "rgba(156, 122, 52, 0.3)",
      surface: "rgba(255, 255, 255, 0.4)",
      accent: "#9c7a34",
      "accent-soft": "rgba(156, 122, 52, 0.12)",
      good: "#5f7a3a",
      card: "rgba(252, 243, 238, 0.8)",
      "card-border": "1px solid rgba(156, 122, 52, 0.7)",
      "card-shadow": "inset 0 0 0 5px #f3e4dc, inset 0 0 0 6px rgba(156, 122, 52, 0.4)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
  },
  {
    id: "terminal",
    name: "Terminal",
    hint: "Grüne Monitorschrift mit feinen Zeilen – wie ein Rechner aus den Achtzigern",
    tiles: true,
    shared: {
      ...SHARED,
      display: MONO,
      sans: MONO,
      // Monospace läuft breiter: Spalte für Uhrzeiten („ganztags“) breiter
      "time-col": "calc(108px * var(--af-fs, 1))",
      wide: "0.72",
      hour: "0.89",
      "clock-weight": "500",
      "clock-track": "0",
      "card-radius": "0px",
      "label-weight": "500",
      "label-track": "0.12em", "bar-h": "12px", "bar-radius": "0", "bar-mask": "repeating-linear-gradient(90deg, #000 0 6px, transparent 6px 9px)", "curve-dash": "1 7", "curve-w": "4", "curve-area": "0", },
    dark: {
      ...DARK,
      bg: "#030805",
      "bg-art":
        "repeating-linear-gradient(0deg, rgba(80, 255, 140, 0.035) 0 1px, transparent 1px 3px), radial-gradient(120% 90% at 50% 50%, transparent 58%, rgba(0, 0, 0, 0.65))",
      ink: "#7dff9b",
      "ink-2": "rgba(125, 255, 155, 0.72)",
      "ink-3": "rgba(125, 255, 155, 0.48)",
      line: "rgba(125, 255, 155, 0.2)",
      surface: "rgba(125, 255, 155, 0.04)",
      accent: "#c6ff7d",
      "accent-soft": "rgba(198, 255, 125, 0.12)",
      cold: "#7de0ff",
      alert: "#ffb35c",
      good: "#7dff9b",
      card: "rgba(3, 8, 5, 0.6)",
      "card-border": "1px solid rgba(125, 255, 155, 0.35)",
      "card-shadow": "0 0 24px rgba(125, 255, 155, 0.06)",
      glow: "0 0 10px rgba(125, 255, 155, 0.45)",
      "colon-opacity": "1",
    },
    light: {
      ...LIGHT,
      bg: "#eeeee4",
      "bg-art": "repeating-linear-gradient(0deg, rgba(30, 80, 40, 0.04) 0 1px, transparent 1px 3px)",
      ink: "#173a22",
      "ink-2": "rgba(23, 58, 34, 0.74)",
      "ink-3": "rgba(23, 58, 34, 0.52)",
      line: "rgba(23, 58, 34, 0.22)",
      surface: "rgba(23, 58, 34, 0.04)",
      accent: "#2f7d3c",
      "accent-soft": "rgba(47, 125, 60, 0.12)",
      good: "#14907f",
      card: "rgba(255, 255, 255, 0.45)",
      "card-border": "1px solid rgba(23, 58, 34, 0.35)",
      "card-shadow": "none",
      "colon-opacity": "1",
    },
  },
  {
    id: "verspielt",
    name: "Verspielt",
    hint: "Runde Formen, fröhliche Farben, dicke Schrift – fürs Kinderzimmer und die Familienküche",
    tiles: true,
    shared: {
      ...SHARED,
      display: fontStack("nunito"),
      sans: fontStack("nunito"),
      "clock-weight": "800",
      "clock-track": "-0.02em",
      "card-radius": "34px",
      "label-case": "none",
      "label-track": "0",
      "label-weight": "800",
      "label-color": "var(--af-accent-text)", "bar-h": "8px", "bar-radius": "4px", "curve-w": "3", },
    dark: {
      ...DARK,
      bg: "#1d1a33",
      "bg-art": blobs("rgba(255, 111, 145, 0.32)", "rgba(80, 200, 190, 0.26)", "rgba(255, 179, 71, 0.24)"),
      ink: "#f6f1ff",
      "ink-2": "rgba(246, 241, 255, 0.74)",
      "ink-3": "rgba(246, 241, 255, 0.5)",
      line: "rgba(246, 241, 255, 0.12)",
      surface: "rgba(255, 255, 255, 0.06)",
      accent: "#ffb347",
      "accent-soft": "rgba(255, 179, 71, 0.16)",
      cold: "#6fc8ff",
      good: "#6ee7a8",
      alert: "#ff7a8a",
      card: "rgba(255, 255, 255, 0.08)",
      "card-border": "0 solid transparent",
      "card-shadow": "inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 20px 44px -18px rgba(8, 4, 30, 0.6)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
    light: {
      ...LIGHT,
      "pill-ink": "#ffffff",
      bg: "#fff7ef",
      "bg-art": blobs("rgba(255, 170, 150, 0.45)", "rgba(140, 220, 200, 0.45)", "rgba(190, 170, 255, 0.4)"),
      ink: "#3a2f4a",
      "ink-2": "rgba(58, 47, 74, 0.74)",
      "ink-3": "rgba(58, 47, 74, 0.5)",
      line: "rgba(58, 47, 74, 0.1)",
      surface: "rgba(255, 255, 255, 0.7)",
      accent: "#ff6f61",
      "accent-soft": "rgba(255, 111, 97, 0.14)",
      cold: "#207ab7",
      good: "#3fbf7f",
      alert: "#e1292f",
      card: "#ffffff",
      "card-border": "0 solid transparent",
      "card-shadow": "0 20px 44px -18px rgba(90, 60, 110, 0.26)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
  },
  {
    id: "leitsystem",
    air: 0.75,
    name: "Leitsystem",
    hint: "Wie Wegweiser am Flughafen: Gelb auf Anthrazit, große klare Schrift – auch aus der Ferne lesbar",
    tiles: true,
    shared: {
      ...SHARED, fill: "#ffc400", "fill-ink": "#141414",
      "face": "#ffc400",
      "face-shadow": "none",
      "face-ink": "#141414",
      "face-pad": "0.08em 0.16em",
      "face-size": "160px",
      display: fontStack("inter"),
      sans: fontStack("inter"),
      "clock-weight": "700",
      "clock-track": "-0.02em",
      "card-radius": "6px",
      "label-weight": "800",
      "label-track": "0.08em", "bar-h": "10px", "bar-radius": "0", "bar-fill": "var(--af-accent)", "curve-w": "4", },
    dark: {
      ...DARK,
      bg: "#1b1e21",
      // Gelbes Leitband am oberen Rand
      "bg-art": "linear-gradient(180deg, #ffc400 0 10px, transparent 10px)",
      ink: "#ffffff",
      "ink-2": "rgba(255, 255, 255, 0.8)",
      "ink-3": "rgba(255, 255, 255, 0.56)",
      line: "rgba(255, 255, 255, 0.16)",
      surface: "rgba(255, 255, 255, 0.06)",
      accent: "#ffc400",
      "accent-soft": "rgba(255, 196, 0, 0.16)",
      cold: "#5fb4ff",
      good: "#4cd28a",
      alert: "#ff6b4a",
      card: "#25292d",
      "card-border": "0 solid transparent",
      "card-shadow": "none",
      "label-color": "#ffc400",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
    light: {
      ...LIGHT,
      bg: "#ececea",
      "bg-art": "linear-gradient(180deg, #ffc400 0 10px, transparent 10px)",
      ink: "#141414",
      "ink-2": "rgba(20, 20, 20, 0.76)",
      "ink-3": "rgba(20, 20, 20, 0.54)",
      line: "rgba(20, 20, 20, 0.14)",
      surface: "rgba(255, 255, 255, 0.7)",
      accent: "#b88600",
      "accent-soft": "rgba(255, 196, 0, 0.25)",
      "card-rule": "8px solid #ffc400",
      cold: "#1f6fc4",
      good: "#1f8a4c",
      alert: "#d23f1f",
      card: "#ffffff",
      "card-border": "0 solid transparent",
      "card-shadow": "none",
      "label-color": "#141414",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
  },
  {
    id: "swiss",
    name: "Swiss Grid",
    hint: "Schweizer Typografie: strenges Raster, riesige Zahlen, Schwarz-Weiß mit Signalrot",
    shared: {
      ...SHARED,
      ...RULED,
      display: fontStack("inter"),
      sans: fontStack("inter"),
      "clock-weight": "800",
      "clock-track": "-0.05em",
      "label-case": "none",
      "label-weight": "700",
      "label-track": "0",
      "label-color": "var(--af-accent-text)",
      "card-rule": "4px solid currentColor",
      // 12 Spalten wie das Raster der Seite
      "bg-size": "calc(100% / 12) 100%", "bar-h": "2px", "bar-radius": "0", "bar-fill": "var(--af-ink)", "curve-w": "1.5", "curve-area": "0", },
    dark: {
      ...DARK,
      bg: "#0f0f0f",
      "bg-art": "linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)",
      ink: "#f4f3ef",
      "ink-2": "rgba(244, 243, 239, 0.74)",
      "ink-3": "rgba(244, 243, 239, 0.5)",
      line: "rgba(244, 243, 239, 0.18)",
      surface: "transparent",
      accent: "#ff3321",
      "accent-soft": "rgba(255, 51, 33, 0.16)",
      cold: "#f4f3ef",
      good: "#f4f3ef",
      alert: "#ff3321",
      "colon-opacity": "1",
    },
    light: {
      ...LIGHT,
      bg: "#f4f3ef",
      "bg-art": "linear-gradient(90deg, rgba(0, 0, 0, 0.06) 1px, transparent 1px)",
      ink: "#111111",
      "ink-2": "rgba(17, 17, 17, 0.74)",
      "ink-3": "rgba(17, 17, 17, 0.5)",
      line: "rgba(17, 17, 17, 0.16)",
      surface: "transparent",
      accent: "#e30613",
      "accent-soft": "rgba(227, 6, 19, 0.1)",
      cold: "#111111",
      good: "#111111",
      alert: "#dc0612",
      "colon-opacity": "1",
    },
  },
  {
    id: "rams",
    name: "Rams",
    hint: "Wie Geräte von Dieter Rams: warmes Grau, ein orangener Akzent, Lautsprecher-Raster – ruhig und funktional",
    tiles: true,
    shared: {
      ...SHARED,
      "bar-h": "10px",
      "bar-radius": "5px",
      "bar-fill": "var(--af-ink)", "card-art": "radial-gradient(circle at 13px 13px, color-mix(in srgb, var(--af-ink) 38%, transparent) 0 2.5px, transparent 3.2px), radial-gradient(circle at calc(100% - 13px) 13px, color-mix(in srgb, var(--af-ink) 38%, transparent) 0 2.5px, transparent 3.2px), radial-gradient(circle at 13px calc(100% - 13px), color-mix(in srgb, var(--af-ink) 38%, transparent) 0 2.5px, transparent 3.2px), radial-gradient(circle at calc(100% - 13px) calc(100% - 13px), color-mix(in srgb, var(--af-ink) 38%, transparent) 0 2.5px, transparent 3.2px)",
      display: fontStack("manrope"),
      sans: fontStack("manrope"),
      "clock-weight": "300",
      "clock-track": "-0.03em",
      "card-radius": "16px",
      "label-weight": "600",
      "label-track": "0.12em",
      "bg-size": "14px 14px",
    },
    dark: {
      ...DARK,
      bg: "#1e1e1c",
      "bg-art": "radial-gradient(circle, rgba(255, 255, 255, 0.06) 1.3px, transparent 1.7px)",
      ink: "#eae8e2",
      "ink-2": "rgba(234, 232, 226, 0.7)",
      "ink-3": "rgba(234, 232, 226, 0.46)",
      line: "rgba(234, 232, 226, 0.12)",
      surface: "rgba(234, 232, 226, 0.05)",
      accent: "#ff6a13",
      "accent-soft": "rgba(255, 106, 19, 0.16)",
      cold: "#8fb3c9",
      good: "#9cbf7a",
      alert: "#ff6a13",
      card: "#2a2a27",
      "card-border": "1px solid rgba(234, 232, 226, 0.08)",
      "card-shadow": "0 2px 0 rgba(0, 0, 0, 0.35)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
    light: {
      ...LIGHT,
      bg: "#d9d7d0",
      "bg-art": "radial-gradient(circle, rgba(0, 0, 0, 0.08) 1.3px, transparent 1.7px)",
      ink: "#2b2a27",
      "ink-2": "rgba(43, 42, 39, 0.7)",
      "ink-3": "rgba(43, 42, 39, 0.48)",
      line: "rgba(43, 42, 39, 0.12)",
      surface: "rgba(255, 255, 255, 0.4)",
      accent: "#e85a0c",
      "accent-soft": "rgba(232, 90, 12, 0.13)",
      cold: "#456d84",
      good: "#5c8a3f",
      alert: "#b34509",
      card: "#eceae4",
      "card-border": "1px solid rgba(255, 255, 255, 0.7)",
      "card-shadow": "0 2px 0 rgba(43, 42, 39, 0.12)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
  },
  {
    id: "lobby",
    air: 1.5,
    name: "Lobby",
    hint: "Wie die Rezeption eines guten Hotels: Flaschengrün, doppelter Messingrahmen, viel Luft, feine Serifen – nur das Nötigste",
    shared: {
      ...SHARED, "text-adjust": "0.58",
      "bar-h": "3px",
      "bar-fill": "var(--af-accent)",
      "curve-w": "1.5",
      "axis-rule": "linear-gradient(90deg, transparent, var(--af-accent) 20% 80%, transparent) 50% 0 / 100% 1px no-repeat, linear-gradient(90deg, transparent, var(--af-accent) 20% 80%, transparent) 50% 100% / 70% 1px no-repeat",
      ...RULED,
      // Instrument Serif hat gleich hohe Ziffern (Cormorant setzt Mediävalziffern – unruhig in Tabellen)
      display: fontStack("instrument"),
      sans: fontStack("jakarta"),
      "clock-weight": "400",
      "clock-track": "0",
      "label-weight": "500",
      "label-track": "0.32em",
      "label-color": "var(--af-accent-text)",
    },
    dark: {
      ...DARK,
      bg: "#0d231a",
      "bg-art": "linear-gradient(180deg, transparent 2%, color-mix(in srgb, var(--af-accent) 70%, transparent) 2% 2.2%, transparent 2.2% 2.9%, color-mix(in srgb, var(--af-accent) 40%, transparent) 2.9% 3.05%, transparent 3.05% 96.95%, color-mix(in srgb, var(--af-accent) 40%, transparent) 96.95% 97.1%, transparent 97.1% 97.8%, color-mix(in srgb, var(--af-accent) 70%, transparent) 97.8% 98%, transparent 98%), linear-gradient(90deg, transparent 16px, color-mix(in srgb, var(--af-accent) 70%, transparent) 16px 17px, transparent 17px 23px, color-mix(in srgb, var(--af-accent) 40%, transparent) 23px 24px, transparent 24px calc(100% - 24px), color-mix(in srgb, var(--af-accent) 40%, transparent) calc(100% - 24px) calc(100% - 23px), transparent calc(100% - 23px) calc(100% - 17px), color-mix(in srgb, var(--af-accent) 70%, transparent) calc(100% - 17px) calc(100% - 16px), transparent calc(100% - 16px)), " + "radial-gradient(120% 90% at 50% 0%, rgba(195, 164, 107, 0.1), transparent 70%), linear-gradient(180deg, #112b20, #0b1d15)",
      ink: "#efe6d6",
      "ink-2": "rgba(239, 230, 214, 0.68)",
      "ink-3": "rgba(239, 230, 214, 0.44)",
      line: "rgba(195, 164, 107, 0.22)",
      surface: "transparent",
      accent: "#c3a46b",
      "accent-soft": "rgba(195, 164, 107, 0.12)",
      cold: "#a9bccb",
      good: "#a8bf9a",
      alert: "#d98c6a",
      "card-rule": "1px solid rgba(195, 164, 107, 0.45)",
      colon: "var(--af-accent)",
      "colon-opacity": "0.8",
    },
    light: {
      ...LIGHT,
      bg: "#e5ece4",
      "bg-art": "linear-gradient(180deg, transparent 2%, color-mix(in srgb, var(--af-accent) 70%, transparent) 2% 2.2%, transparent 2.2% 2.9%, color-mix(in srgb, var(--af-accent) 40%, transparent) 2.9% 3.05%, transparent 3.05% 96.95%, color-mix(in srgb, var(--af-accent) 40%, transparent) 96.95% 97.1%, transparent 97.1% 97.8%, color-mix(in srgb, var(--af-accent) 70%, transparent) 97.8% 98%, transparent 98%), linear-gradient(90deg, transparent 16px, color-mix(in srgb, var(--af-accent) 70%, transparent) 16px 17px, transparent 17px 23px, color-mix(in srgb, var(--af-accent) 40%, transparent) 23px 24px, transparent 24px calc(100% - 24px), color-mix(in srgb, var(--af-accent) 40%, transparent) calc(100% - 24px) calc(100% - 23px), transparent calc(100% - 23px) calc(100% - 17px), color-mix(in srgb, var(--af-accent) 70%, transparent) calc(100% - 17px) calc(100% - 16px), transparent calc(100% - 16px)), " + "radial-gradient(120% 90% at 50% 0%, rgba(140, 109, 58, 0.07), transparent 70%)",
      ink: "#1c3326",
      "ink-2": "rgba(28, 51, 38, 0.7)",
      "ink-3": "rgba(28, 51, 38, 0.48)",
      line: "rgba(140, 109, 58, 0.22)",
      surface: "transparent",
      accent: "#8c6d3a",
      "accent-soft": "rgba(140, 109, 58, 0.1)",
      cold: "#4d6a80",
      good: "#5a7a4d",
      alert: "#a8522e",
      "card-rule": "1px solid rgba(140, 109, 58, 0.45)",
      colon: "var(--af-accent)",
      "colon-opacity": "0.8",
    },
  },
  {
    id: "bilderbuch",
    name: "Bilderbuch",
    hint: "Wie ein Kinderbuch: Hügel mit Sonne oder Mond und Sternen, weiche Karten mit feinem Rand",
    tiles: true,
    shared: {
      ...SHARED, "sym-radius": "56% 44% 48% 52% / 50% 56% 44% 50%", "display-axes": '"opsz" 20, "SOFT" 100, "WONK" 0',
      display: fontStack("fraunces"),
      sans: fontStack("nunito"),
      "clock-weight": "800",
      "clock-track": "-0.02em",
      "card-radius": "22px",
      "label-case": "none",
      "label-track": "0",
      "label-weight": "800",
      "label-color": "var(--af-accent-text)", "bar-h": "8px", "bar-radius": "4px", "curve-w": "3", },
    dark: {
      ...DARK,
      bg: "#1c2552",
      // Nacht: Mond, ein paar Sterne, dunkle Hügel
      "bg-art": `radial-gradient(circle at 62% 8%, #fff3c4 0 3.2%, transparent 3.5%), ${BOOK_DARK}`,
      "bg-art-1": "#fff3c4", "bg-art-2": "#24603f", "bg-art-3": "#1d4f34", "bg-art-4": "#fff3c4",
      ink: "#fff6e0",
      "ink-2": "rgba(255, 246, 224, 0.8)",
      "ink-3": "rgba(255, 246, 224, 0.56)",
      line: "rgba(255, 246, 224, 0.16)",
      surface: "rgba(255, 255, 255, 0.08)",
      accent: "#ffc94a",
      "accent-soft": "rgba(255, 201, 74, 0.18)",
      cold: "#8cc8ff",
      good: "#7fdc8f",
      alert: "#ff8a6b",
      card: "#2b3670",
      "card-border": "1.5px solid rgba(255, 246, 224, 0.5)",
      "card-shadow": "0 18px 40px -14px rgba(5, 8, 30, 0.6)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
    light: {
      ...LIGHT,
      bg: "#bfe4f2",
      // Tag: Sonne, Wolke, grüne Hügel
      "bg-art": `radial-gradient(circle at 62% 8%, #ffd24a 0 3.6%, transparent 3.9%), ${BOOK_LIGHT}`,
      "bg-art-1": "#ffd24a", "bg-art-2": "#9fd38a", "bg-art-3": "#7cc46e", "bg-art-4": "#ffffff",
      ink: "#2b2340",
      "ink-2": "rgba(43, 35, 64, 0.76)",
      "ink-3": "rgba(43, 35, 64, 0.54)",
      line: "rgba(43, 35, 64, 0.14)",
      surface: "rgba(255, 255, 255, 0.7)",
      accent: "#e8553a",
      "accent-soft": "rgba(232, 85, 58, 0.14)",
      cold: "#2c74bb",
      good: "#2f9a4e",
      alert: "#d72f2f",
      card: "#fffaf0",
      "card-border": "1.5px solid rgba(43, 35, 64, 0.55)",
      "card-shadow": "0 18px 36px -16px rgba(43, 35, 64, 0.4)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
  },
  {
    id: "saisonal",
    name: "Jahreszeiten",
    hint: "Wechselt von selbst: Frühling, Sommer, Herbst, Winter – und zu Weihnachten, Silvester, Valentinstag, Ostern und Halloween",
    // Die Farben kommen zur Laufzeit aus der passenden Jahreszeit (seasonTheme); diese hier nur als Rückfall
    shared: { ...SHARED, ...SEASON_FONT },
    dark: { ...DARK },
    light: { ...LIGHT },
  },
  // Passend zu Hemma (eigenes Dashboard-Projekt): eigene Umsetzung, nichts aus Hemma übernommen.
  // Farben, Schrift und Ecken kommen zur Laufzeit aus dem installierten Hemma-Theme (haThemeLook).
  {
    id: "hemma",
    name: "Hemma Glas",
    hint: "Passt zu Hemma: rauchige Milchglas-Kacheln über Fotos, Inter, Türkis als Akzent – folgt den Farben deines Hemma-Themes",
    tiles: true,
    shared: { ...HEMMA_SHARED },
    dark: {
      ...DARK,
      bg: "#1b1d20",
      "bg-art": "radial-gradient(70% 80% at 18% 12%, rgba(120, 104, 86, 0.45), transparent 70%), radial-gradient(60% 70% at 92% 90%, rgba(60, 84, 96, 0.5), transparent 70%)",
      ...ink("255, 255, 255"),
      "ink-2": "rgba(255, 255, 255, 0.78)",
      "ink-3": "rgba(255, 255, 255, 0.54)",
      surface: "rgba(255, 255, 255, 0.08)",
      ...HEMMA_STATUS_DARK,
      card: "rgba(0, 0, 0, 0.24)",
      "card-border": "0 solid transparent",
      "card-filter": "blur(22px) saturate(1.4)",
      "card-shadow": "none",
      panel: "rgba(32, 33, 36, 0.9)",
      chip: "rgba(0, 0, 0, 0.34)",
      veil: "rgba(12, 12, 14, 0.36)",
    },
    light: {
      ...LIGHT,
      bg: "#e9e6e1",
      "bg-art": "radial-gradient(70% 80% at 18% 12%, rgba(255, 236, 210, 0.9), transparent 70%), radial-gradient(60% 70% at 92% 90%, rgba(190, 214, 222, 0.8), transparent 70%)",
      ...ink("22, 24, 27"),
      "ink-2": "rgba(22, 24, 27, 0.68)",
      "ink-3": "rgba(22, 24, 27, 0.46)",
      surface: "rgba(255, 255, 255, 0.55)",
      ...HEMMA_STATUS_LIGHT,
      card: "rgba(255, 255, 255, 0.5)",
      "card-border": "0 solid transparent",
      "card-filter": "blur(22px) saturate(1.4)",
      "card-shadow": "0 8px 30px rgba(30, 30, 40, 0.08)",
      panel: "rgba(250, 249, 247, 0.94)",
      chip: "rgba(255, 255, 255, 0.7)",
      veil: "rgba(233, 230, 225, 0.45)",
    },
  },
  {
    id: "hemma_schlicht",
    name: "Hemma Schlicht",
    hint: "Passt zu Hemma: ruhige, flache Farbfläche ohne Glas, nachts dunkler – folgt den Farben deines Hemma-Themes",
    tiles: true,
    shared: { ...HEMMA_SHARED },
    dark: {
      ...DARK,
      bg: "#1e2023",
      ...ink("244, 244, 245"),
      "ink-2": "rgba(244, 244, 245, 0.74)",
      "ink-3": "rgba(244, 244, 245, 0.5)",
      surface: "#2a2d31",
      ...HEMMA_STATUS_DARK,
      card: "#2a2d31",
      "card-border": "0 solid transparent",
      "card-filter": "none",
      "card-shadow": "none",
      panel: "rgba(42, 45, 49, 0.97)",
      chip: "rgba(42, 45, 49, 0.94)",
      veil: "rgba(30, 32, 35, 0.5)",
    },
    light: {
      ...LIGHT,
      bg: "#e6e2dc",
      ...ink("27, 28, 30"),
      "ink-2": "rgba(27, 28, 30, 0.68)",
      "ink-3": "rgba(27, 28, 30, 0.46)",
      surface: "#f2efeb",
      ...HEMMA_STATUS_LIGHT,
      card: "#f2efeb",
      "card-border": "0 solid transparent",
      "card-filter": "none",
      "card-shadow": "none",
      panel: "rgba(242, 239, 235, 0.97)",
      chip: "rgba(242, 239, 235, 0.94)",
      veil: "rgba(230, 226, 220, 0.5)",
    },
  },
  // Nixie-Röhren und Vakuum-Fluoreszenz: Ziffern, die von innen glimmen – dunkel Nixie-Orange, hell HiFi-Türkis
  {
    id: "roehre",
    name: "Röhre",
    hint: "Ziffern, die glimmen wie Nixie-Röhren (dunkel, Orange) oder ein HiFi-Display (hell, Türkis) – hinter Rauchglas mit feinem Gitter",
    tiles: true,
    shared: {
      ...SHARED, "sym-radius": "20px 20px 5px 5px",
      "face": "linear-gradient(100deg, transparent 12%, rgba(255, 255, 255, 0.1) 16% 19%, transparent 25%), radial-gradient(70% 60% at 50% 55%, color-mix(in srgb, var(--af-accent) 20%, transparent), transparent)",
      "face-pad": "0.2em 0.14em 0.1em",
      "face-radius": "0.3em 0.3em 0.06em 0.06em",
      "face-line": "inset 0 0 0 1px color-mix(in srgb, var(--af-accent) 34%, transparent)",
      "face-size": "150px",
      "bar-mask": "repeating-linear-gradient(90deg, #000 0 4px, transparent 4px 7px)",
      display: fontStack("outfit"),
      sans: fontStack("space-grotesk"),
      "clock-weight": "300",
      "clock-track": "0.02em",
      "card-radius": "10px",
      "card-pad": "24px",
      "label-weight": "500",
      "label-track": "0.2em",
      "label-color": "var(--af-accent-text)",
      "bar-h": "8px",
      "bar-radius": "2px",
      "curve-w": "2.5",
      // feines Röhrengitter auf jeder Scheibe
      "card-art": "radial-gradient(circle, color-mix(in srgb, var(--af-accent) 7%, transparent) 0.9px, transparent 1.3px) 0 0 / 7px 7px",
    },
    dark: {
      ...DARK,
      bg: "#060708",
      "bg-art": "radial-gradient(60% 50% at 30% 20%, rgba(255, 120, 30, 0.07), transparent 70%), radial-gradient(50% 45% at 85% 90%, rgba(255, 90, 20, 0.05), transparent 70%)",
      ink: "#ffb168",
      "ink-2": "rgba(255, 177, 104, 0.7)",
      "ink-3": "rgba(255, 177, 104, 0.46)",
      line: "rgba(255, 150, 60, 0.14)",
      surface: "rgba(255, 150, 60, 0.05)",
      accent: "#ff8a2a",
      "accent-soft": "rgba(255, 138, 42, 0.14)",
      cold: "#7fc4d6",
      good: "#c9e070",
      alert: "#ff5a3c",
      card: "linear-gradient(180deg, #121314, #0b0c0d)",
      "card-border": "1px solid rgba(255, 150, 60, 0.12)",
      "card-shadow": "inset 0 1px 0 rgba(255, 255, 255, 0.04), inset 0 0 40px rgba(0, 0, 0, 0.6)",
      glow: "0 0 4px rgba(255, 140, 40, 0.75), 0 0 18px rgba(255, 110, 20, 0.45), 0 0 42px rgba(255, 90, 10, 0.25)",
      colon: "var(--af-accent)",
      "colon-opacity": "0.9",
      panel: "rgba(14, 15, 16, 0.96)",
      chip: "rgba(8, 9, 10, 0.8)",
      veil: "rgba(4, 5, 6, 0.6)",
      mist: "rgba(255, 150, 60, 0.06)",
    },
    light: {
      ...DARK,
      bg: "#0a1013",
      "bg-art": "radial-gradient(60% 50% at 30% 20%, rgba(60, 230, 210, 0.07), transparent 70%), radial-gradient(50% 45% at 85% 90%, rgba(40, 180, 220, 0.05), transparent 70%)",
      ink: "#8ff7e4",
      "ink-2": "rgba(143, 247, 228, 0.7)",
      "ink-3": "rgba(143, 247, 228, 0.46)",
      line: "rgba(90, 240, 215, 0.14)",
      surface: "rgba(90, 240, 215, 0.05)",
      accent: "#4ff0d6",
      "accent-soft": "rgba(79, 240, 214, 0.14)",
      cold: "#6fb8ff",
      good: "#b8f06a",
      alert: "#ff7a6a",
      card: "linear-gradient(180deg, #111a1e, #0b1215)",
      "card-border": "1px solid rgba(90, 240, 215, 0.12)",
      "card-shadow": "inset 0 1px 0 rgba(255, 255, 255, 0.04), inset 0 0 40px rgba(0, 0, 0, 0.55)",
      glow: "0 0 4px rgba(80, 240, 215, 0.7), 0 0 18px rgba(60, 220, 200, 0.4), 0 0 40px rgba(40, 200, 190, 0.22)",
      colon: "var(--af-accent)",
      "colon-opacity": "0.9",
      panel: "rgba(14, 22, 26, 0.96)",
      chip: "rgba(8, 14, 16, 0.8)",
      veil: "rgba(5, 9, 11, 0.6)",
      mist: "rgba(90, 240, 215, 0.06)",
    },
  },
  // Japanisch-skandinavisch: Washi-Papier, Tusche, ein Ensō – sehr viel Luft, kaum Rahmen
  {
    id: "japandi",
    name: "Japandi",
    hint: "Washi-Papier, Tusche und Eiche, ein leiser Ensō-Kreis – sehr viel Luft, dünne Ziffern, fast keine Rahmen",
    air: 1.3,
    shared: {
      ...SHARED,
      // Bedienblatt: Symbole im Ensō statt auf einer Fläche
      "sym-ring": ENSO, "sym-fill": "none", "sym-ink": "var(--af-accent-text)",
      display: fontStack("manrope"),
      sans: fontStack("manrope"),
      "clock-weight": "200",
      "clock-track": "-0.01em",
      "card-radius": "6px",
      "card-pad": "26px",
      "label-case": "none",
      "label-weight": "500",
      "label-track": "0.08em",
      "label-color": "var(--af-ink-3)",
      "bar-h": "4px",
      "bar-radius": "2px",
      "curve-w": "1.5",
      "curve-area": "0",
    },
    dark: {
      ...DARK,
      bg: "#28231d",
      // Ensō: ein offener Tuschekreis, sehr leise, dazu feine Papierfasern
      "bg-art":
        "repeating-linear-gradient(97deg, rgba(255, 255, 255, 0.012) 0 1px, transparent 1px 9px)",
      ink: "#e7e1d5",
      "ink-2": "rgba(231, 225, 213, 0.66)",
      "ink-3": "rgba(231, 225, 213, 0.44)",
      line: "rgba(231, 225, 213, 0.1)",
      surface: "rgba(231, 225, 213, 0.04)",
      accent: "#c98a63",
      "accent-soft": "rgba(201, 138, 99, 0.13)",
      cold: "#9fb2bd",
      good: "#a6b98e",
      alert: "#e0705a",
      card: "rgba(231, 225, 213, 0.035)",
      "card-border": "0 solid transparent",
      "card-shadow": "none",
      panel: "rgba(30, 29, 27, 0.96)",
      chip: "rgba(27, 26, 24, 0.75)",
      veil: "rgba(20, 19, 18, 0.5)",
    },
    light: {
      ...LIGHT,
      bg: "#e3ddd0",
      "bg-art":
        "repeating-linear-gradient(97deg, rgba(120, 100, 70, 0.025) 0 1px, transparent 1px 9px)",
      ink: "#2b2824",
      "ink-2": "rgba(43, 40, 36, 0.66)",
      "ink-3": "rgba(43, 40, 36, 0.46)",
      line: "rgba(43, 40, 36, 0.1)",
      surface: "rgba(255, 255, 255, 0.4)",
      accent: "#9b4a33",
      "accent-soft": "rgba(155, 74, 51, 0.1)",
      cold: "#4f6b7a",
      good: "#5c7a48",
      alert: "#b8322a",
      card: "rgba(255, 253, 248, 0.55)",
      "card-border": "0 solid transparent",
      "card-shadow": "none",
      panel: "rgba(245, 241, 234, 0.96)",
      chip: "rgba(245, 241, 234, 0.8)",
      veil: "rgba(239, 234, 225, 0.5)",
      shadow: "0 30px 80px rgba(60, 50, 30, 0.1)",
    },
  },
  // Liquid Glass: klare Linsen statt Milchglas – Lichtkante nach dem Sonnenstand ist hier immer an (außer „klassisch“)
  {
    id: "liquid",
    name: "Liquid Glass",
    hint: "Klare Glaslinsen über leuchtenden Farben: Lichtkante wandert mit der Sonne, Glanz an den Rändern, große runde Ecken",
    tiles: true,
    shared: {
      ...SHARED,
      "bar-h": "12px",
      "bar-radius": "6px",
      "curve-w": "3.5",
      display: `-apple-system, "SF Pro Display", ${SANS}`,
      sans: `-apple-system, "SF Pro Text", ${SANS}`,
      "clock-weight": "600",
      "clock-track": "-0.045em",
      "card-radius": "30px",
      "card-pad": "24px",
      "label-case": "none",
      "label-track": "0",
      "label-weight": "600",
      "label-color": "var(--af-ink-2)",
      // Glanz: oben links hell, unten rechts ein schwacher Gegenschein
      "card-art": "linear-gradient(155deg, rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0) 32%, rgba(255, 255, 255, 0) 72%, rgba(255, 255, 255, 0.08))",
    },
    dark: {
      ...DARK,
      bg: "#0c0f2a",
      "bg-art": blobs("rgba(255, 120, 90, 0.55)", "rgba(110, 90, 255, 0.55)", "rgba(40, 200, 255, 0.5)"),
      "flow-1": "rgba(255, 120, 90, 0.6)",
      "flow-2": "rgba(110, 90, 255, 0.6)",
      "flow-3": "rgba(40, 200, 255, 0.55)",
      ...ink("255, 255, 255"),
      "ink-2": "rgba(255, 255, 255, 0.78)",
      "ink-3": "rgba(255, 255, 255, 0.56)",
      surface: "rgba(255, 255, 255, 0.08)",
      accent: "#ffffff",
      "accent-soft": "rgba(255, 255, 255, 0.18)",
      cold: "#7cc8ff",
      good: "#6ee7a0",
      alert: "#ff8a6a",
      card: "rgba(255, 255, 255, 0.07)",
      "card-border": "1px solid rgba(255, 255, 255, 0.16)",
      "card-filter": "blur(26px) saturate(1.15)",
      "card-shadow": "inset 0 1px 0 rgba(255, 255, 255, 0.5), inset 0 -1px 0 rgba(255, 255, 255, 0.12), 0 18px 50px rgba(0, 0, 30, 0.3)",
      colon: "inherit",
      "colon-opacity": "0.6",
      panel: "rgba(30, 32, 70, 0.6)",
      chip: "rgba(255, 255, 255, 0.16)",
      veil: "rgba(10, 12, 40, 0.35)",
      mist: "rgba(255, 255, 255, 0.1)",
    },
    light: {
      ...LIGHT,
      bg: "#eef1fb",
      "bg-art": blobs("rgba(255, 170, 130, 0.6)", "rgba(170, 150, 255, 0.55)", "rgba(110, 210, 255, 0.55)"),
      "flow-1": "rgba(255, 170, 130, 0.65)",
      "flow-2": "rgba(170, 150, 255, 0.6)",
      "flow-3": "rgba(110, 210, 255, 0.6)",
      ...ink("16, 20, 40"),
      "ink-2": "rgba(16, 20, 40, 0.66)",
      "ink-3": "rgba(16, 20, 40, 0.46)",
      surface: "rgba(255, 255, 255, 0.4)",
      accent: "#2a5bd7",
      "accent-soft": "rgba(42, 91, 215, 0.12)",
      cold: "#2769ce",
      good: "#1f8a50",
      alert: "#bf4227",
      card: "rgba(255, 255, 255, 0.26)",
      "card-border": "1px solid rgba(255, 255, 255, 0.9)",
      "card-filter": "blur(26px) saturate(1.3)",
      "card-shadow": "inset 0 1px 0 rgba(255, 255, 255, 1), 0 16px 44px rgba(40, 50, 110, 0.16)",
      colon: "inherit",
      "colon-opacity": "0.55",
      panel: "rgba(255, 255, 255, 0.7)",
      chip: "rgba(255, 255, 255, 0.6)",
      veil: "rgba(238, 241, 251, 0.4)",
      mist: "rgba(255, 255, 255, 0.5)",
    },
  },
  // Fürs Schlafzimmer: tiefes Rot auf Schwarz, sehr dunkel – blendet nicht und stört den Schlaf nicht
  {
    id: "nachtwache",
    name: "Nachtwache",
    hint: "Fürs Schlafzimmer: gedämpftes Rot auf reinem Schwarz, keine Flächen, kein Glanz – immer dunkel, auch bei „hell“",
    shared: {
      ...SHARED,
      ...RULED,
      display: SANS,
      "clock-weight": "200",
      "clock-track": "-0.04em",
      "card-rule": "1px solid var(--af-line)",
      "label-weight": "500",
      "label-track": "0.16em",
      "bar-h": "4px",
      "curve-w": "1.5",
      "curve-area": "0",
      // Tonnen haben eigene Farben – nachts zählt nur Rot
      sun: "var(--af-accent)",
      // erst dunkel, dann färben: helle Flächen liefen sonst über und kippten ins Grüne
      "bin-filter": "grayscale(1) brightness(0.5) sepia(1) hue-rotate(-45deg) saturate(5)",
    },
    dark: { ...NIGHTWATCH },
    light: { ...NIGHTWATCH },
  },
  // Farben, Schrift und Ecken zur Laufzeit aus einem HA-Theme (haThemeLook) – das hier ist nur der Rückfall
  {
    id: "farbfeld",
    name: "Farbfeld",
    hint: "Satte Farbflächen von Kante zu Kante, ohne Karten, Linien und Lücken – die Farbe selbst sagt, wie warm es ist",
    tiles: true,
    // Kacheln reichen bis an den Rand und aneinander
    air: 0,
    shared: {
      ...SHARED,
      display: fontStack("jakarta"),
      "clock-weight": "500",
      "clock-track": "-0.05em",
      "loose-pad": "22px 32px 0",
      "loose-bleed": "-22px -32px 0",
      "far-inset": "0 0 var(--af-dock, 0px)",
      "card-pad": "32px",
      "card-radius": "0px",
      "card-border": "0 solid transparent",
      "card-shadow": "none",
      "card-filter": "none",
      "label-case": "none",
      "label-track": "0",
      "label-weight": "600",
      "label-color": "var(--af-ink-2)",
      "bar-h": "14px",
      "bar-radius": "0",
      "bar-fill": "var(--af-accent)",
      "curve-w": "4",
      "sym-radius": "0px",
    },
    dark: {
      ...DARK,
      bg: "#231726",
      ink: "#fff1de",
      "ink-2": "rgba(255, 241, 222, 0.86)",
      "ink-3": "rgba(255, 241, 222, 0.72)",
      line: "rgba(255, 241, 222, 0.2)",
      surface: "rgba(255, 241, 222, 0.08)",
      accent: "#ffc65c",
      "accent-soft": "rgba(255, 198, 92, 0.18)",
      cold: "#a9d8e8",
      good: "#b9dc9a",
      alert: "#ffad93",
      card: "#3d1f3a",
      "field-1": "#3b1c3d", "field-2": "#0f4552", "field-3": "#7a2947", "field-4": "#28336f", "field-5": "#833c19",
      // kalt bis heiß einmal um den Farbkreis, ohne das schlammige Olivgrün zwischen Grün und Gelb
      "heat-0": "#0c5560", "heat-1": "#1a4780", "heat-2": "#46378a", "heat-3": "#7a2c6c", "heat-4": "#902a3b", "heat-5": "#873a12",
      "heat-ink": "#fff1de",
      panel: "rgba(61, 31, 58, 0.98)",
      chip: "rgba(35, 23, 38, 0.8)",
      veil: "rgba(20, 12, 22, 0.55)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
    light: {
      ...LIGHT,
      bg: "#fbefe0",
      ink: "#2b1524",
      "ink-2": "rgba(43, 21, 36, 0.84)",
      "ink-3": "rgba(43, 21, 36, 0.7)",
      line: "rgba(43, 21, 36, 0.16)",
      surface: "rgba(255, 255, 255, 0.35)",
      accent: "#932816",
      "accent-soft": "rgba(156, 42, 23, 0.14)",
      cold: "#1d4f78",
      good: "#2f5d33",
      alert: "#8f1d1d",
      card: "#f6c6ae",
      "field-1": "#f7cfb8", "field-2": "#b3dbd6", "field-3": "#f1bdd2", "field-4": "#bccdf3", "field-5": "#f8d290",
      "heat-0": "#a5dad6", "heat-1": "#abc8f1", "heat-2": "#c8bcf1", "heat-3": "#efb9da", "heat-4": "#f8afa6", "heat-5": "#f9c286",
      "heat-ink": "#2b1524",
      panel: "rgba(252, 234, 220, 0.98)",
      chip: "rgba(251, 239, 224, 0.86)",
      shadow: "0 30px 80px rgba(80, 40, 40, 0.16)",
      veil: "rgba(251, 239, 224, 0.55)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
  },
  {
    id: "papierschnitt",
    name: "Papierschnitt",
    hint: "Bögen aus schwerem Papier, übereinandergelegt und ausgeschnitten – mit echter Tiefe und weichen Schatten",
    tiles: true,
    shared: {
      ...SHARED,
      display: fontStack("fraunces"),
      "clock-weight": "500",
      "clock-track": "-0.01em",
      "card-radius": "30px",
      "card-pad": "30px",
      "card-border": "0 solid transparent",
      "card-filter": "none",
      "label-case": "none",
      "label-track": "0.01em",
      "label-weight": "600",
      "label-color": "var(--af-ink-2)",
      "bar-h": "14px",
      "bar-radius": "99px",
      "curve-w": "4",
      "bg-size": "cover",
    },
    dark: {
      ...DARK,
      bg: "#123238",
      "bg-art": PAPER_DARK,
      ink: "#fdf1e0",
      "ink-2": "rgba(253, 241, 224, 0.82)",
      "ink-3": "rgba(253, 241, 224, 0.66)",
      line: "rgba(253, 241, 224, 0.16)",
      surface: "rgba(253, 241, 224, 0.07)",
      accent: "#f3a27a",
      "accent-soft": "rgba(243, 162, 122, 0.18)",
      cold: "#9fd6dd",
      good: "#b5d69b",
      alert: "#ffa88f",
      card: "#1a444b",
      "card-shadow": "inset 0 1px 0 rgba(255, 255, 255, 0.13), 0 2px 3px rgba(0, 0, 0, 0.35), 0 16px 26px -8px rgba(0, 0, 0, 0.6)",
      "paper-sheet": "#1b4a51", "paper-1": "#1a444b", "paper-2": "#235a60", "paper-3": "#90462d", "paper-hole": "#f3a27a", "paper-depth": "0.42",
      panel: "rgba(26, 68, 75, 0.98)",
      chip: "rgba(18, 50, 56, 0.86)",
      veil: "rgba(6, 22, 26, 0.5)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
    light: {
      ...LIGHT,
      bg: "#f3ece0",
      "bg-art": PAPER_LIGHT,
      ink: "#28303a",
      "ink-2": "rgba(40, 48, 58, 0.78)",
      "ink-3": "rgba(40, 48, 58, 0.62)",
      line: "rgba(40, 48, 58, 0.12)",
      surface: "rgba(255, 255, 255, 0.6)",
      accent: "#b5452a",
      "accent-soft": "rgba(181, 69, 42, 0.12)",
      cold: "#2d6a78",
      good: "#4d7a45",
      alert: "#a92f1d",
      card: "#fdfaf4",
      "card-shadow": "inset 0 1px 0 #ffffff, 0 1px 2px rgba(90, 60, 30, 0.2), 0 16px 26px -10px rgba(90, 60, 30, 0.36)",
      "paper-sheet": "#f8e3cf", "paper-1": "#fdfaf4", "paper-2": "#f8e3cf", "paper-3": "#efb394", "paper-hole": "#d9633f", "paper-depth": "0.2",
      panel: "rgba(253, 250, 244, 0.98)",
      chip: "rgba(253, 250, 244, 0.88)",
      shadow: "0 30px 70px rgba(90, 60, 30, 0.2)",
      veil: "rgba(243, 236, 224, 0.55)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
  },
  {
    id: "sternkarte",
    name: "Sternkarte",
    hint: "Wie ein gestochenes Kartenblatt: haarfeine Kreise und Teilstriche, Werte als Sterne und Bahnen – Kreise statt Kacheln",
    air: 1.15,
    shared: {
      ...SHARED,
      ...RULED,
      display: fontStack("space-grotesk"),
      "clock-weight": "300",
      "clock-track": "-0.04em",
      "card-rule": "0 solid transparent",
      "card-pad": "10px 0 0",
      "label-case": "none",
      "label-track": "0.02em",
      "label-weight": "500",
      "label-color": "var(--af-accent-text)",
      "bar-h": "2px",
      "bar-radius": "0",
      "bar-fill": "var(--af-accent)",
      "curve-w": "1.2",
      "curve-area": "0",
      "bg-size": "cover",
    },
    dark: {
      ...DARK,
      bg: "#0a1438",
      "bg-art": CHART_DARK,
      ink: "#f1ead7",
      "ink-2": "rgba(241, 234, 215, 0.76)",
      "ink-3": "rgba(241, 234, 215, 0.56)",
      line: "rgba(241, 234, 215, 0.18)",
      surface: "rgba(241, 234, 215, 0.05)",
      accent: "#e2b965",
      "accent-soft": "rgba(226, 185, 101, 0.14)",
      cold: "#93bff0",
      good: "#a9d3b0",
      alert: "#ff9a80",
      panel: "rgba(14, 26, 68, 0.97)",
      chip: "rgba(10, 20, 56, 0.8)",
      veil: "rgba(4, 9, 28, 0.55)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
    light: {
      ...LIGHT,
      bg: "#dfe7ea",
      "bg-art": CHART_LIGHT,
      ink: "#12265a",
      "ink-2": "rgba(18, 38, 90, 0.8)",
      "ink-3": "rgba(18, 38, 90, 0.64)",
      line: "rgba(18, 38, 90, 0.2)",
      surface: "rgba(255, 255, 255, 0.4)",
      accent: "#a0531a",
      "accent-soft": "rgba(160, 83, 26, 0.12)",
      cold: "#1f5fae",
      good: "#2f6b4a",
      alert: "#b03020",
      panel: "rgba(236, 242, 244, 0.97)",
      chip: "rgba(223, 231, 234, 0.86)",
      shadow: "0 30px 80px rgba(18, 38, 90, 0.16)",
      veil: "rgba(223, 231, 234, 0.55)",
      colon: "var(--af-accent)",
      "colon-opacity": "1",
    },
  },
  {
    id: "ha_theme",
    name: "Wie mein HA-Theme",
    hint: "Übernimmt Farben, Schrift und Ecken eines installierten Home-Assistant-Themes – live, wenn du das Theme änderst",
    tiles: true,
    shared: { ...SHARED, display: SANS, "clock-weight": "500", "card-radius": "18px", "label-case": "none", "label-track": "0", "label-weight": "600", "label-color": "var(--af-ink-2)" },
    dark: { ...DARK, "card-border": "0 solid transparent", "card-shadow": "none" },
    light: { ...LIGHT, "card-border": "0 solid transparent", "card-shadow": "none" },
  },
  ...SEASONS,
];

/** Was ein HA-Theme für Ambiframe hergibt: Farben, Warnfarbe, Schrift, Eckenradius */
export interface HaThemeLook {
  colors: ColorSet;
  warn?: string;
  font?: string;
  radius?: string;
}

// Nur echte Farbwerte – Verläufe, Bilder oder Zahlen aus einem Theme taugen nicht als Ambiframe-Farbe
const COLOR = /^(#[0-9a-f]{3,8}|(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color-mix|color)\(.*\)|[a-z]+)$/i;

/**
 * Hemma-Stile und „Wie mein HA-Theme“ folgen live einem installierten HA-Theme (hass.themes = die Theme-YAML, wie HA
 * sie geladen hat). Hintergrund, Schrift- und Kartenfarbe nur gemeinsam – sonst stünde helle Schrift auf hellem
 * Grund. Ohne eigenen Hintergrund im Theme bleibt der des Stils; auf hellem Grund werden Leuchtfarben abgedunkelt.
 */
export const haThemeLook = (themes: unknown, name: string | undefined, mode: "light" | "dark"): HaThemeLook => {
  const th = name ? (themes as { themes?: Record<string, Record<string, unknown>> } | undefined)?.themes?.[name] : undefined;
  if (!th) return { colors: {} };
  const all: Record<string, unknown> = { ...th, ...(th.modes as Record<string, object> | undefined)?.[mode] };
  const raw = (key: string, depth = 0): string | undefined => {
    const v = all[key];
    if (typeof v !== "string" || !v.trim()) return undefined;
    const ref = /^var\(--([\w-]+)/.exec(v.trim());
    return ref ? (depth < 5 ? raw(ref[1], depth + 1) : undefined) : v.trim();
  };
  const color = (...keys: string[]) => keys.map((k) => raw(k)).find((v) => v && COLOR.test(v));
  const bg = color("primary-background-color");
  const ink = color("primary-text-color");
  const own = !!(bg && ink);
  const tone = (v?: string) => (v && mode === "light" && !own ? `color-mix(in srgb, ${v} 62%, #000)` : v);
  const colors: ColorSet = {
    ...(own && { bg, ink, card: color("ha-card-background", "card-background-color") }),
    accent: tone(color("accent-color", "primary-color")),
    good: tone(color("hemma-color-green", "success-color")),
    alert: tone(color("hemma-color-red", "error-color")),
    cold: tone(color("hemma-color-ice")),
  };
  return {
    colors: Object.fromEntries(Object.entries(colors).filter(([, v]) => v)) as ColorSet,
    warn: tone(color("hemma-color-orange", "warning-color")),
    font: raw("primary-font-family"),
    radius: /^\d+(\.\d+)?px$/.test(raw("ha-card-border-radius") ?? "") ? raw("ha-card-border-radius") : undefined,
  };
};

/** Welches HA-Theme ein Stil übernimmt: Hemma-Stile immer Hemma, „ha_theme“ das gewählte oder das in HA aktive */
export const haThemeName = (theme: string | undefined, chosen: string | undefined, themes: unknown): string | undefined =>
  theme?.startsWith("hemma") ? "Hemma" : theme === "ha_theme" ? chosen || (themes as { theme?: string } | undefined)?.theme : undefined;

/** Fertige Farbpaletten – färben den ganzen Stil, eigene Farben gehen vor */
export const PALETTES: Record<string, { name: string; dark: ColorSet; light: ColorSet }> = {
  salbei: {
    name: "Salbei (Graugrün, Leinen)",
    dark: { bg: "#1d2620", ink: "#e9ede2", accent: "#a9c49a", card: "#28332b", good: "#9ccf8a", alert: "#e58a78", cold: "#8fbac4" },
    light: { bg: "#eef0e6", ink: "#2b352c", accent: "#5f7d56", card: "#f8f9f2", good: "#4c7f3f", alert: "#b1432f", cold: "#3f7482" },
  },
  leinen: {
    name: "Leinen (Naturweiß, Umbra)",
    dark: { bg: "#25211c", ink: "#f0e8db", accent: "#d3b48c", card: "#312c25", good: "#a9c48c", alert: "#e28e76", cold: "#9bb9c2" },
    light: { bg: "#f3ede2", ink: "#3a3128", accent: "#8f6b43", card: "#fbf7ef", good: "#5f7f45", alert: "#b0472f", cold: "#46707f" },
  },
  nebel: {
    name: "Nebel (Blaugrau)",
    dark: { bg: "#20262c", ink: "#e6ebef", accent: "#a8bccb", card: "#2b323a", good: "#9dc4a5", alert: "#e08f8a", cold: "#8fb7d9" },
    light: { bg: "#e9edf0", ink: "#2a343d", accent: "#54708a", card: "#f6f8fa", good: "#4c7f5e", alert: "#b04848", cold: "#3a6f9c" },
  },
  nordisch: {
    name: "Nordisch (kühl, Fjordblau)",
    dark: { bg: "#2e3440", ink: "#eceff4", accent: "#88c0d0", card: "#3b4252", good: "#a3be8c", alert: "#bf616a", cold: "#81a1c1" },
    light: { bg: "#eceff4", ink: "#2e3440", accent: "#5e81ac", card: "#e5e9f0", good: "#6f8f55", alert: "#bf616a", cold: "#5e81ac" },
  },
  graphit: {
    name: "Graphit (nur Grautöne)",
    dark: { bg: "#1a1b1d", ink: "#f0f1f2", accent: "#d2d5d9", card: "#27292c", good: "#a3c9a8", alert: "#e79a94", cold: "#a6bdd1" },
    light: { bg: "#ececed", ink: "#222326", accent: "#4a4d52", card: "#f8f8f9", good: "#4c7a54", alert: "#a8403a", cold: "#48697f" },
  },
  terrakotta: {
    name: "Terrakotta (Ton, Ocker)",
    dark: { bg: "#2a1a15", ink: "#f7e8dc", accent: "#e58a63", card: "#3a251d", good: "#b5c47c", alert: "#ff8f7d", cold: "#93bcc6" },
    light: { bg: "#f7e9df", ink: "#42241a", accent: "#b4532f", card: "#fdf5ee", good: "#667f33", alert: "#b3261e", cold: "#39717f" },
  },
  honig: {
    name: "Honig (Bernstein, Tabak)",
    dark: { bg: "#221a0e", ink: "#f8ecd2", accent: "#f0b13e", card: "#322715", good: "#b3c763", alert: "#ff8a66", cold: "#8fbfc9" },
    light: { bg: "#fbf0d6", ink: "#3d2d10", accent: "#a06a0c", card: "#fff9ea", good: "#66791f", alert: "#b33a1c", cold: "#2f7080" },
  },
  kakao: {
    name: "Kakao (Espresso, Karamell)",
    dark: { bg: "#1f1512", ink: "#f1e4da", accent: "#cf9a72", card: "#2e211c", good: "#acc08a", alert: "#ec8a78", cold: "#9ab6c4" },
    light: { bg: "#f1e6dd", ink: "#3a251c", accent: "#87532f", card: "#fbf4ee", good: "#637c42", alert: "#a93a2a", cold: "#466e80" },
  },
  pfirsich: {
    name: "Pfirsich (Apricot, Creme)",
    dark: { bg: "#2b1f1c", ink: "#ffeee4", accent: "#ffb694", card: "#3b2c27", good: "#bcd29a", alert: "#ff8c85", cold: "#a4c6d8" },
    light: { bg: "#fff0e6", ink: "#4a2f25", accent: "#bf5a2e", card: "#fffaf6", good: "#647f3e", alert: "#b8332c", cold: "#427390" },
  },
  abendrot: {
    name: "Abendrot (Koralle, Violett)",
    dark: { bg: "#2a1730", ink: "#fbe8ec", accent: "#ff9277", card: "#3a2242", good: "#b8d089", alert: "#ff7d8c", cold: "#a7b4f5" },
    light: { bg: "#fdebe6", ink: "#46203f", accent: "#c24a3e", card: "#fff6f3", good: "#5d7f3a", alert: "#b81f45", cold: "#5a5fb5" },
  },
  retro: {
    name: "Retro (Senf, Rost, Oliv)",
    dark: { bg: "#282828", ink: "#ebdbb2", accent: "#fabd2f", card: "#3c3836", good: "#b8bb26", alert: "#fb4934", cold: "#83a598" },
    light: { bg: "#fbf1c7", ink: "#3c3836", accent: "#b57614", card: "#f2e5bc", good: "#79740e", alert: "#9d0006", cold: "#076678" },
  },
  ozean: {
    name: "Ozean (Petrol, Türkis)",
    dark: { bg: "#07262e", ink: "#e2f4f3", accent: "#4fd0c4", card: "#0e3640", good: "#8bd69a", alert: "#ff8f80", cold: "#7cc4f0" },
    light: { bg: "#e2f2f1", ink: "#0d3640", accent: "#0c7f7f", card: "#f3fbfa", good: "#2f8052", alert: "#b93a32", cold: "#176c9e" },
  },
  minze: {
    name: "Minze (Eisgrün)",
    dark: { bg: "#14282a", ink: "#e6f7f1", accent: "#8be0c3", card: "#1f383a", good: "#9bdc93", alert: "#ff9a8c", cold: "#8fc9ef" },
    light: { bg: "#e3f6ef", ink: "#17403a", accent: "#14806a", card: "#f4fcf9", good: "#33803f", alert: "#bb3d33", cold: "#2470a0" },
  },
  smaragd: {
    name: "Smaragd (Tannengrün, Gold)",
    dark: { bg: "#0b241b", ink: "#eaf3e6", accent: "#d8b65c", card: "#133428", good: "#7fd39b", alert: "#f58f78", cold: "#8cc7cf" },
    light: { bg: "#e7f1e8", ink: "#12352a", accent: "#1f7a57", card: "#f6fbf5", good: "#2e8049", alert: "#b33d2c", cold: "#2f6f80" },
  },
  flieder: {
    name: "Flieder (Lavendel, Pflaume)",
    dark: { bg: "#231e33", ink: "#eee9f8", accent: "#bda7f0", card: "#302945", good: "#a5d6a0", alert: "#f491a0", cold: "#94bdf2" },
    light: { bg: "#f0ebfa", ink: "#3a2f57", accent: "#7554c2", card: "#faf8fe", good: "#4c8048", alert: "#b8304e", cold: "#3f69b8" },
  },
  mocha: {
    name: "Mocha (Pastell)",
    dark: { bg: "#1e1e2e", ink: "#cdd6f4", accent: "#cba6f7", card: "#313244", good: "#a6e3a1", alert: "#f38ba8", cold: "#89b4fa" },
    light: { bg: "#eff1f5", ink: "#4c4f69", accent: "#8839ef", card: "#e6e9ef", good: "#40a02b", alert: "#d20f39", cold: "#1e66f5" },
  },
  kobalt: {
    name: "Kobalt (Ultramarin, Zitrone)",
    dark: { bg: "#0e1a4a", ink: "#eef1ff", accent: "#ffd84d", card: "#172763", good: "#7fe0a0", alert: "#ff8a8a", cold: "#8db4ff" },
    light: { bg: "#e6ebff", ink: "#14205a", accent: "#2b47d6", card: "#f6f8ff", good: "#247a4b", alert: "#c22a3a", cold: "#1f6fc0" },
  },
  kirsche: {
    name: "Kirsche (Weinrot, Rosé)",
    dark: { bg: "#2b0d17", ink: "#fde8ea", accent: "#ff8fa3", card: "#3d1622", good: "#a9cf8e", alert: "#ff7a6b", cold: "#9fbce0" },
    light: { bg: "#fbe8ea", ink: "#4a1524", accent: "#b3244a", card: "#fff5f6", good: "#557d3c", alert: "#b3261e", cold: "#4a6a9a" },
  },
  beere: {
    name: "Beere (Magenta, Nachtblau)",
    dark: { bg: "#1c1438", ink: "#f3e9fb", accent: "#f06fb5", card: "#2a1f4e", good: "#8fdba4", alert: "#ff8585", cold: "#8fb5ff" },
    light: { bg: "#f6e8f3", ink: "#35194a", accent: "#a92a83", card: "#fdf5fb", good: "#3d7d4b", alert: "#bb2338", cold: "#4a58b8" },
  },
  vampir: {
    name: "Vampir (Lila, Pink, Grün)",
    dark: { bg: "#282a36", ink: "#f8f8f2", accent: "#bd93f9", card: "#343746", good: "#50fa7b", alert: "#ff5555", cold: "#8be9fd" },
    light: { bg: "#f8f8f2", ink: "#282a36", accent: "#7c5cc4", card: "#ffffff", good: "#2e9e4f", alert: "#d73a49", cold: "#2a8fb0" },
  },
  nachtstadt: {
    name: "Nachtstadt (Neonblau)",
    dark: { bg: "#1a1b26", ink: "#c0caf5", accent: "#7aa2f7", card: "#24283b", good: "#9ece6a", alert: "#f7768e", cold: "#7dcfff" },
    light: { bg: "#e1e2e7", ink: "#2f54ac", accent: "#2e7de9", card: "#d5d6db", good: "#587539", alert: "#f52a65", cold: "#007197" },
  },
  mitternacht: {
    name: "Mitternacht (Tiefblau, Mondlicht)",
    dark: { bg: "#0a1024", ink: "#e8ecfa", accent: "#b9c6f2", card: "#141c38", good: "#94d3a8", alert: "#f58e98", cold: "#86b4f5" },
    light: { bg: "#e6e9f5", ink: "#161f42", accent: "#3a4c9c", card: "#f5f7fd", good: "#3d7a55", alert: "#b1303f", cold: "#2f66a8" },
  },
};

/** Paletten nach Stimmung – so stehen sie zur Wahl (Studio, Einrichtung) */
export const PALETTE_GROUPS: [string, string[]][] = [
  ["Ruhig", ["salbei", "leinen", "nebel", "nordisch", "graphit"]],
  ["Warm", ["terrakotta", "honig", "kakao", "pfirsich", "abendrot", "retro"]],
  ["Frisch", ["ozean", "minze", "smaragd", "flieder", "mocha"]],
  ["Kräftig", ["kobalt", "kirsche", "beere", "vampir", "nachtstadt", "mitternacht"]],
];
/** Der ganze Stil aus einem einzigen Farbton. Neben warmen Tönen steht Gold statt des Nachbarn Limettengrün */
export const tonesOf = (h: Hsl): Hsl[] =>
  [h.h, h.h < 62 ? Math.min(h.h + 30, 42) : h.h + 30, h.h - 30].map((x) => ({ ...h, h: (x + 360) % 360 }));

/** Farbton über den Tag: Nacht blau, Morgen orange, Mittag Himmelblau, Abend golden, Dämmerung violett */
const DAY_HUES: [number, number][] = [
  [0, 235],
  [5, 255],
  [7, 25],
  [10, 45],
  [13, 195],
  [17, 32],
  [19, 320],
  [21, 255],
  [24, 235],
];
/**
 * Daten als Farbe: Wert zwischen low und high auf einen Farbton – Strompreis/gut-schlecht grün→rot, Temperatur blau→rot.
 * undefined, wenn nicht eingestellt oder kein Zahlenwert da ist.
 */
export const dataHue = (hass: { states: Record<string, { state: string }> } | undefined, dc?: { entity: string; scale?: string; low: number; high: number }): number | undefined => {
  const v = dc?.entity ? Number(hass?.states[dc.entity]?.state) : NaN;
  if (!dc || !Number.isFinite(v) || !Number.isFinite(Number(dc.low)) || !Number.isFinite(Number(dc.high)) || dc.low === dc.high) return undefined;
  const k = Math.max(0, Math.min(1, (v - dc.low) / (dc.high - dc.low)));
  // Temperatur: 215° (blau) → 10° (rot); sonst 135° (grün) → 0° (rot)
  return dc.scale === "temperature" ? Math.round(215 - 205 * k) : Math.round(135 * (1 - k));
};

export const dayHue = (d: Date): number => {
  const h = d.getHours() + d.getMinutes() / 60;
  const i = DAY_HUES.findIndex(([at]) => at > h);
  const [h0, a] = DAY_HUES[i - 1];
  const [h1, b] = DAY_HUES[i];
  // kürzester Weg auf dem Farbkreis
  const diff = ((b - a + 540) % 360) - 180;
  return (a + diff * ((h - h0) / (h1 - h0)) + 360) % 360;
};

/* ───────── Lesbarkeit: Mindestkontraste für jeden Stil, hell und dunkel ───────── */

/** Mindestkontrast gegen den Hintergrund (WCAG): Zweittext wie Fließtext, leiser Text und Akzent für kleine Schrift */
export const MIN_CONTRAST = { "ink-2": 6.5, "ink-3": 4.5, accent: 3.6, "accent-text": 4.5, "good-text": 4.5, cold: 4.5, alert: 4.5 } as const;

type Rgba = [number, number, number, number];
export const parseColor = (c?: string): Rgba | null => {
  if (!c) return null;
  const v = c.trim();
  let m = /^#([0-9a-f]{3,8})$/i.exec(v);
  if (m) {
    let h = m[1];
    if (h.length <= 4) h = [...h].map((x) => x + x).join("");
    const n = (i: number) => parseInt(h.slice(i, i + 2), 16);
    return [n(0), n(2), n(4), h.length === 8 ? n(6) / 255 : 1];
  }
  m = /^rgba?\(([^)]+)\)$/.exec(v);
  if (!m) return null;
  const p = m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat);
  return p.length >= 3 && p.every(Number.isFinite) ? [p[0], p[1], p[2], p[3] ?? 1] : null;
};
const over = (fg: Rgba, bg: Rgba): Rgba => [0, 1, 2].map((i) => fg[i] * fg[3] + bg[i] * (1 - fg[3])).concat(1) as Rgba;
/** Kontrastverhältnis einer (auch halbdurchsichtigen) Farbe auf dem Hintergrund */
export const contrastOn = (fg: string, bg: string): number | null => {
  const f = parseColor(fg);
  const b = parseColor(bg);
  if (!f || !b) return null;
  const [x, y] = [luminance(over(f, b)), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

/** Flächen, auf denen Text steht: der Hintergrund und die (meist durchscheinende) Karte darauf */
const textGrounds = (bg: string, card?: string): string[] => {
  const b = parseColor(bg);
  const c = parseColor(card);
  if (!b || !c || !c[3]) return [bg];
  const [r, g, bl] = over(c, b).map(Math.round);
  return [bg, `rgb(${r}, ${g}, ${bl})`];
};
/** Kleinster Kontrast über alle Flächen, auf denen die Farbe als Schrift steht */
export const worstContrast = (fg: string, bg: string, card?: string): number | null => {
  const all = textGrounds(bg, card).map((g) => contrastOn(fg, g));
  return all.some((x) => x == null) ? null : Math.min(...(all as number[]));
};

/**
 * Hebt eine zu blasse Farbe an, bis sie den Mindestkontrast erreicht: halbdurchsichtige werden deckender,
 * volle Farben werden Richtung Schrift gemischt (auf hellem Grund dunkler, auf dunklem heller). Der Charakter bleibt.
 */
export const legible = (color: string, wanted: number, ink: string, bg: string, card?: string): string => {
  const c = parseColor(color);
  const target = parseColor(ink) ?? [0, 0, 0, 1];
  // nie mehr verlangen, als die Hauptschrift selbst schafft (Handheld: Grün auf Grün)
  const min = Math.min(wanted, (worstContrast(ink, bg, card) ?? 21) * 0.92);
  if (!c || (worstContrast(color, bg, card) ?? 99) >= min) return color;
  let [r, g, b, a] = c;
  for (let i = 0; i < 60 && (worstContrast(`rgba(${r}, ${g}, ${b}, ${a})`, bg, card) ?? 99) < min; i++) {
    if (a < 1) a = Math.min(1, +(a + 0.02).toFixed(2));
    // mit Kommawerten rechnen – gerundet bliebe die Annäherung kurz vor dem Ziel stehen
    else [r, g, b] = [r, g, b].map((v, j) => v + (target[j] - v) * 0.06);
  }
  // aufrunden Richtung Schrift, damit das Runden den Kontrast nicht wieder unter die Grenze drückt
  const toward = (v: number, j: number) => (target[j] > v ? Math.ceil(v) : Math.floor(v));
  [r, g, b] = [r, g, b].map(toward);
  return a < 1 ? `rgba(${r}, ${g}, ${b}, ${a})` : `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
};

/** Akzent und Grün bleiben als Fläche und Zeichen, wie gestaltet – als kleine Schrift gibt es sie kräftiger */
const readable = (t: Tokens): Tokens => {
  const out: Tokens = { ...t, "accent-text": t.accent, "good-text": t.good };
  if (!parseColor(t.bg)) return out; // Hintergrund als Verlauf: nicht messbar, bleibt wie gestaltet
  for (const [key, wanted] of Object.entries(MIN_CONTRAST)) out[key] = legible(out[key], wanted, t.ink, t.bg, t.card);
  return out;
};
/** Weiße Kacheln wie in der Home-App auch im Dunkeln */
const WHITE_TILES = new Set(["daheim", "wohnapp", "glass", "liquid", "hemma", "hemma_schlicht", "ha_theme"]);
// Röhre und Nachtwache sind auch in der hellen Fassung dunkel – dort darf keine weiße Fläche leuchten
const INK_TILES = new Set(["papier", "eink", "swiss", "klartext", "terminal", "pixel", "roehre", "nachtwache"]);
const MONO_TILES = new Set(["papier", "eink", "klartext", "terminal", "roehre", "nachtwache"]);

/** Material der Formen je Stil (widgets/forms.ts, today.ts): was hier fehlt, hat dort einen passenden Grundwert */
const FORM_LOOK: Record<string, Tokens> = {
  // Säulen
  wohnapp: { "col-r": "14px", cell: "color-mix(in srgb, var(--af-ink) 8%, transparent)" },
  boho: { "col-r": "999px 999px 5px 5px", col: "color-mix(in srgb, var(--af-accent) 46%, var(--af-card))", cell: "color-mix(in srgb, var(--af-accent) 16%, transparent)", "on-lead": "#fff6ea", lead: "linear-gradient(165deg, #a5512f, #7c3420)" },
  analog: { "col-r": "0", col: "color-mix(in srgb, var(--af-ink) 74%, transparent)", "col-wet": "color-mix(in srgb, var(--af-ink) 40%, transparent)", leader: "1px solid var(--af-ink-3)" },
  bauhaus: { "col-r": "0", col: "color-mix(in srgb, var(--af-ink) 84%, transparent)", "col-wet": "var(--af-cold)", vb: "26px", vfill: "linear-gradient(#e0a81e, #e0a81e)", lead: "#c23a27", disc: "#1f3f78", "on-lead": "#fbf3e2" },
  arcade: { zoom: "1", "col-r": "0", col: "repeating-linear-gradient(0deg, var(--af-accent) 0 6px, transparent 6px 10px)", "col-wet": "repeating-linear-gradient(0deg, var(--af-cold) 0 6px, transparent 6px 10px)", "col-on": "repeating-linear-gradient(0deg, var(--af-ink) 0 6px, transparent 6px 10px)" },
  terminal: { "col-r": "0", col: "repeating-linear-gradient(0deg, color-mix(in srgb, var(--af-ink) 62%, transparent) 0 11px, transparent 11px 13px)", "col-wet": "repeating-linear-gradient(0deg, color-mix(in srgb, var(--af-cold) 62%, transparent) 0 11px, transparent 11px 13px)", "col-on": "repeating-linear-gradient(0deg, var(--af-accent) 0 11px, transparent 11px 13px)", leader: "2px dotted var(--af-ink-3)", "b-r": "0", "b-bg": "none", "b-line": "1px dashed var(--af-line)", "b-gap": "0", "bw-bg": "none", "bw-ink": "var(--af-accent)" },
  // Stäbe und Regler
  lobby: { "pin-turn": "rotate(45deg) scale(0.8)" },
  softui: { "knob-r": "12px", groove: "color-mix(in srgb, #000 16%, var(--af-bg))", "groove-shadow": "inset 3px 3px 6px var(--af-well-dark), inset -3px -3px 6px var(--af-well-light)", knob: "linear-gradient(145deg, color-mix(in srgb, #fff 34%, var(--af-bg)), color-mix(in srgb, #fff 10%, var(--af-bg)))", "knob-shadow": "3px 5px 10px rgba(0, 0, 0, 0.36), -2px -2px 6px rgba(255, 255, 255, 0.12)" },
  rams: { "knob-r": "4px", vb: "10px", vfill: "var(--af-ink)" },
  // Fahrplan
  swiss: { rule: "0 solid transparent", leader: "2px solid var(--af-line)" },
  editorial: { rule: "1px solid color-mix(in srgb, var(--af-ink) 45%, transparent)" },
  leitsystem: { sign: "#ffc400", rule: "3px solid #ffc400", row: "color-mix(in srgb, var(--af-ink) 9%, transparent)", "plate-lo": "color-mix(in srgb, var(--af-ink) 14%, transparent)", "plate-lo-ink": "var(--af-ink)", "plate-hi": "#ffc400", "plate-hi-ink": "#141414", "bw-on": "var(--af-ink)", "bw-bg": "#ffc400", "bw-ink": "#141414" },
  klartext: { rule: "2px solid var(--af-ink)", "cell-line": "2px solid var(--af-ink)", cell: "none" },
  eink: { "col-r": "0", col: "color-mix(in srgb, var(--af-ink) 56%, var(--af-bg))", "col-on": "var(--af-ink)", "col-wet": "repeating-linear-gradient(135deg, var(--af-ink) 0 2px, transparent 2px 7px)" },
  // Kacheln
  liquid: { cell: "rgba(255, 255, 255, 0.16)", "cell-on": "rgba(255, 255, 255, 0.4)", "cell-shadow": "inset 0 1px 0 rgba(255, 255, 255, 0.4), inset 0 -1px 0 rgba(255, 255, 255, 0.12)", vb: "18px" },
  galerie: { cell: "color-mix(in srgb, #fff 8%, var(--af-bg))", "cell-line": "1px solid var(--af-line)", "cell-shadow": "0 18px 18px -16px rgba(0, 0, 0, 0.55)" },
  verspielt: { "bubble-r": "42%", lead: "linear-gradient(160deg, #b8386a, #6d3a96)" },
  bilderbuch: { "bubble-r": "56% 44% 48% 52% / 50% 56% 44% 50%", vb: "20px" },
  axel: { cell: "color-mix(in srgb, var(--af-accent) 12%, transparent)" },
  artdeco: { "menu-top": "84px", vb: "14px", vfill: "repeating-linear-gradient(var(--af-accent) 0 2px, transparent 2px 5px)" },
  klar: { vb: "3px" },
  japandi: { vb: "3px" },
  // Blätter und Tafeln
  roehre: { flap: "radial-gradient(75% 60% at 50% 55%, color-mix(in srgb, var(--af-accent) 26%, transparent), transparent), linear-gradient(100deg, transparent 12%, rgba(255, 255, 255, 0.1) 17% 21%, transparent 27%), rgba(0, 0, 0, 0.35)", "flap-ink": "var(--af-accent)", "flap-r": "18px 18px 5px 5px", "flap-line": "1px solid color-mix(in srgb, var(--af-accent) 34%, transparent)", "flap-cut": "transparent", "b-bg": "none", "b-gap": "0", "b-r": "0", "b-line": "0 solid transparent", "bw-bg": "none", "bw-ink": "var(--af-accent)" },
  pixel: { "b-bg": "none", "b-gap": "2px", "bw-bg": "none", "bw-ink": "var(--af-accent)" },
  daheim: { lead: "linear-gradient(160deg, #b8541a, #8f3350)" },
  cockpit: { cap: "butt" },
};

for (const t of THEME_DEFS) {
  for (const [k, v] of Object.entries(FORM_LOOK[t.id] ?? {})) t.shared[`f-${k}`] = v;
  // Daheim: Raumfarben vom Abendhimmel – kühl Blau, warm Rostrot (forms.ts, heat)
  if (t.id === "daheim") ["#27498a", "#3a5aa8", "#6553a0", "#97487c", "#b04e2f", "#a83c1c"].forEach((c, k) => (t.shared[`heat-${k}`] = c));
  // Eingeschaltete Kacheln (hometiles): im Dunkeln die Schriftfarbe des Stils als Fläche – im Hellen Weiß, bei Druck- und Zeichenstilen Schwarz
  for (const [x, on] of [[t.dark, !WHITE_TILES.has(t.id)], [t.light, INK_TILES.has(t.id)]] as const) {
    Object.assign(x, on ? { "tile-on": "var(--af-ink)", "tile-on-ink": "var(--af-bg)" } : { "tile-on": "rgba(255, 255, 255, 0.94)", "tile-on-ink": "#1c1c1e" });
    // ein Akzent, der sich von der Fläche kaum abhebt, wäre dort unsichtbar
    const flat = on && MONO_TILES.has(t.id);
    Object.assign(x, { "tile-ic": flat ? "var(--af-bg)" : "var(--af-accent)", "tile-ic-ink": flat ? "var(--af-ink)" : "#fff" });
    // Im Dunkeln keine grellen Platten: an = die Karte des Stils, heller, mit leuchtendem Zeichen
    if (on && !flat && !t.still && x === t.dark)
      Object.assign(x, { "tile-on": "color-mix(in srgb, var(--af-ink) 20%, var(--af-card, var(--af-bg)))", "tile-on-ink": "var(--af-ink)", "tile-ic-ink": "var(--af-bg)" });
  }
  t.dark = readable(t.dark);
  t.light = readable(t.light);
}

/** Bewegung, die zum Stil passt: verspielte federn, ruhige und edle blenden nur ein, alle anderen wachsen ruhig */
const SPRING_THEMES = new Set(["verspielt", "bilderbuch", "arcade"]);
const FADE_THEMES = new Set(["sternkarte", "galerie", "lobby", "papier", "analog", "editorial"]);
export type ChartMotion = "soft" | "spring" | "fade" | "off";

/** Wirksame Bewegung: eigene Wahl, sonst „aus“ für alte Konfigurationen (count_up: false), sonst nach dem Stil */
export const chartMotion = (design?: { chart_motion?: string; count_up?: boolean; theme?: string }, theme?: string): ChartMotion => {
  if (design?.chart_motion) return design.chart_motion as ChartMotion;
  if (design?.count_up === false) return "off";
  const raw = theme ?? design?.theme ?? "";
  const id = MERGED_THEMES[raw] ?? raw; // alter Stilname → Nachfolger
  return SPRING_THEMES.has(id) ? "spring" : FADE_THEMES.has(id) ? "fade" : "soft";
};

/** CSS-Animationen je Bewegung (leer = Standard aus widgetStyles, also „ruhig“); Dauer kommt aus --af-tempo */
/**
 * Seitenwechsel passend zum Stil – gilt nur, solange weder Design, Display noch Seite einen eigenen setzen.
 * Fehlt ein Stil hier, bleibt es beim Überblenden (2,4 s).
 */
const THEME_TRANSITIONS: Record<string, Partial<TransitionConfig>> = {
  signature: { type: "morph", duration: 2 },
  ruhig: { duration: 3 },
  klar: { type: "morph", duration: 1.8 },
  klartext: { duration: 1.2 },
  japandi: { type: "light", duration: 3.2 },
  galerie: { type: "light", duration: 3.2 },
  landhaus: { type: "light", duration: 2.8 },
  boho: { type: "light", duration: 2.8 },
  nachtwache: { duration: 3 },
  sternkarte: { type: "circle", duration: 2.6 },
  farbfeld: { type: "slide", duration: 1.8 },
  papierschnitt: { type: "page", duration: 2 },
  roehre: { duration: 1.6 },
  glass: { type: "blur" },
  aurora: { type: "light", duration: 3 },
  liquid: { type: "blur", duration: 2 },
  daheim: { type: "morph", duration: 2 },
  hemma: { type: "morph", duration: 2 },
  hemma_schlicht: { type: "morph", duration: 2 },
  softui: { type: "blur" },
  papier: { type: "page", duration: 1.8 },
  editorial: { type: "page", duration: 1.8 },
  analog: { type: "page", duration: 1.8 },
  artdeco: { type: "curtain", duration: 2.2 },
  lobby: { type: "curtain", duration: 2.6 },
  terminal: { type: "curtain", duration: 1.2 },
  swiss: { type: "slide", duration: 1.4 },
  bauhaus: { type: "slide", duration: 1.6 },
  rams: { type: "slide", duration: 1.8 },
  leitsystem: { type: "slide", duration: 1.4 },
  cockpit: { type: "depth", duration: 1.8 },
  wohnapp: { type: "cascade", duration: 1.8 },
  axel: { type: "cascade", duration: 2 },
  verspielt: { type: "cascade", duration: 2 },
  bilderbuch: { type: "rise", duration: 2.2 },
  fallblatt: { type: "cascade", duration: 1.6 },
  pixel: { type: "circle", duration: 1.6 },
  arcade: { type: "circle", duration: 1.6 },
  ...Object.fromEntries(SEASONS.map((x) => [x.id, { type: "light", duration: 2.8 }])),
};
export const themeTransition = (theme?: string): Partial<TransitionConfig> => THEME_TRANSITIONS[MERGED_THEMES[theme ?? ""] ?? theme ?? ""] ?? {};

/**
 * Wie Momente erscheinen, wenn nichts eingestellt ist – jeder Stil auf seine Art (Klassen m-…, Keyframes in display.ts).
 * Fehlt ein Stil hier, steigen sie sanft auf.
 */
export type ThemeMoment = "rise" | "fade" | "ink" | "lens" | "flap" | "glow" | "type" | "pixel" | "pop" | "unfold" | "wipe";
const THEME_MOMENTS: Record<string, ThemeMoment> = {
  ruhig: "ink",
  japandi: "ink",
  papier: "ink",
  editorial: "ink",
  analog: "ink",
  galerie: "ink",
  landhaus: "ink",
  boho: "ink",
  klartext: "fade",
  nachtwache: "fade",
  glass: "lens",
  aurora: "lens",
  liquid: "lens",
  daheim: "lens",
  hemma: "lens",
  hemma_schlicht: "lens",
  softui: "lens",
  fallblatt: "flap",
  leitsystem: "flap",
  roehre: "glow",
  terminal: "type",
  pixel: "pixel",
  arcade: "pixel",
  verspielt: "pop",
  bilderbuch: "pop",
  artdeco: "unfold",
  lobby: "unfold",
  swiss: "wipe",
  bauhaus: "wipe",
  rams: "wipe",
  farbfeld: "wipe",
  papierschnitt: "unfold",
  sternkarte: "lens",
};
export const themeMoment = (theme?: string): ThemeMoment => THEME_MOMENTS[MERGED_THEMES[theme ?? ""] ?? theme ?? ""] ?? "rise";

export const CHART_ANIMS: Record<ChartMotion, { bar?: string; curve?: string; ring?: string; dot?: string; card?: string }> = {
  soft: {},
  spring: {
    bar: "af-grow 1.1s cubic-bezier(0.34, 1.56, 0.64, 1) both",
    curve: "af-reveal 1.1s cubic-bezier(0.34, 1.3, 0.64, 1) both",
    ring: "af-sweep 1.1s cubic-bezier(0.34, 1.45, 0.64, 1) both",
    card: "af-card-in 1.1s cubic-bezier(0.34, 1.4, 0.64, 1) both",
  },
  fade: { bar: "af-fade 1.1s ease both", curve: "af-fade 1.1s ease both", ring: "af-fade 1.1s ease both", dot: "af-show 1.1s ease both", card: "af-fade 1.1s ease both" },
  off: { bar: "none", curve: "none", ring: "none", dot: "none", card: "none" },
};

/** Grunddauer einer Bewegung in Sekunden – Balken, Kurven, Ringe und Zahlen kommen gemeinsam an */
export const MOTION_BASE = 1.1;
export type Motion = Required<MotionConfig>;

/** Wirksame Bewegung: Seite > Design > Stil */
export const motionOf = (
  design?: { chart_motion?: string; count_up?: boolean; theme?: string; motion?: MotionConfig },
  page?: { motion?: MotionConfig },
  theme?: string,
): Motion => {
  const m = { ...design?.motion, ...page?.motion };
  const d = Number(m.duration);
  const style = page?.motion?.style ?? chartMotion(design, theme);
  return {
    style,
    duration: Number.isFinite(d) && d > 0 ? Math.max(0.2, Math.min(5, d)) : MOTION_BASE,
    strength: m.strength ?? "normal",
    stagger: m.stagger ?? "soft",
    highlight: m.highlight ?? "glow",
    count: m.count ?? "all",
    when: m.when ?? "always",
    react: m.react ?? "off",
    change: m.change ?? "roll",
    idle: style === "off" ? "off" : (m.idle ?? "live"),
  };
};

/**
 * Signatur des Stils: seine eigene ruhige Bewegung im Hintergrund, gezeichnet in display/life.ts. hint = was man sieht (Studio),
 * vars = Feinheiten des Motivs (Farbe lc, zweite Farbe l2, Raster lp/lz …). E-Ink hat keine.
 */
export type LifeMotif =
  | "glow" | "halo" | "contour" | "window" | "blinds" | "leaves" | "leaves olive" | "prism" | "veil" | "rays" | "dial"
  | "trace" | "candle" | "ember" | "shapes" | "ripple" | "cloud" | "blobs" | "route" | "spot";
export interface Life {
  motif: LifeMotif;
  hint: string;
  vars?: Record<string, string>;
}
const mix = (c: string, p: number) => `color-mix(in srgb, var(--af-${c}) ${p}%, transparent)`;
const grid = (c: string, a = c) => `linear-gradient(90deg, ${c} 1px, transparent 1px), linear-gradient(${a} 1px, transparent 1px)`;
const LIFE: Record<string, Life> = {
  signature: { motif: "halo", hint: "Auf zwei haarfeinen Ringen wandert ein Licht" },
  ruhig: { motif: "glow", hint: "Zwei weiche Lichter kreisen langsam umeinander" },
  klar: { motif: "contour", hint: "Feine Linien ziehen wie Seide vorbei", vars: { l2: "var(--af-accent)" } },
  glass: { motif: "prism", hint: "Lichtbögen, wie sie ein Wasserglas an die Wand wirft" },
  liquid: { motif: "prism", hint: "Lichtbögen, wie sie ein Wasserglas an die Wand wirft" },
  daheim: { motif: "window", hint: "Fensterlicht wandert über die Wand" },
  aurora: { motif: "veil", hint: "Zwei Lichtschleier wehen wie ein Vorhang" },
  editorial: { motif: "blinds", hint: "Licht fällt durch eine Jalousie" },
  pixel: { motif: "trace", hint: "Ein Licht wandert, und nur dort leuchtet das Raster auf", vars: { lp: `radial-gradient(${mix("accent", 62)} 1.3px, transparent 1.7px)`, lz: "var(--af-bg-size, 14px 14px)" } },
  arcade: { motif: "trace", hint: "Ein Licht wandert, und nur dort leuchtet das Raster auf", vars: { lp: grid(mix("cold", 46), mix("accent", 40)), lz: "64px 64px" } },
  cockpit: { motif: "dial", hint: "Licht gleitet über den Schliff eines Zifferblatts" },
  axel: { motif: "contour", hint: "Feine Linien ziehen wie Seide vorbei" },
  wohnapp: { motif: "glow", hint: "Zwei weiche Lichter kreisen langsam umeinander" },
  klartext: { motif: "route", hint: "Auf einer feinen Linie gleitet ab und zu ein Glanz entlang", vars: { b1: "0", lh: "3px", lb: "14%" } },
  fallblatt: { motif: "trace", hint: "Ein Licht wandert, und nur dort leuchtet das Raster auf", vars: { lp: grid(mix("ink", 15)), lz: "36px 54px" } },
  bauhaus: { motif: "shapes", hint: "Kreis und Quadrat drehen sich als feine Linien" },
  softui: { motif: "ripple", hint: "Feine Ringe wachsen wie im Wasser", vars: { lc: "var(--af-ink)", li: "34%", rw: "14px", rb: "9px", rx: "82%", ry: "24%" } },
  boho: { motif: "leaves", hint: "Zweige wiegen sich als Schatten an der Wand", vars: { l2: "var(--af-accent)" } },
  landhaus: { motif: "leaves olive", hint: "Zweige wiegen sich als Schatten an der Wand", vars: { l2: "var(--af-accent)" } },
  galerie: { motif: "spot", hint: "Zwei Bilderleuchten, mal die eine, mal die andere heller" },
  papier: { motif: "window", hint: "Fensterlicht wandert über die Wand" },
  analog: { motif: "dial", hint: "Licht gleitet über den Schliff eines Zifferblatts" },
  artdeco: { motif: "rays", hint: "Ein Schimmer streicht über den goldenen Fächer" },
  terminal: { motif: "ember", hint: "Das Glas glimmt und atmet", vars: { le: "11%" } },
  verspielt: { motif: "blobs", hint: "Große Farbkreise schweben und überlagern sich" },
  leitsystem: { motif: "route", hint: "Auf einer feinen Linie gleitet ab und zu ein Glanz entlang", vars: { t1: "0", lh: "10px", lg: "rgba(255, 255, 255, 0.6)" } },
  swiss: { motif: "trace", hint: "Ein Licht wandert, und nur dort leuchtet das Raster auf", vars: { lp: `linear-gradient(90deg, ${mix("accent", 70)} 1px, transparent 1px)`, lz: "var(--af-bg-size, 80px 100%)" } },
  rams: { motif: "trace", hint: "Ein Licht wandert, und nur dort leuchtet das Raster auf", vars: { lp: `radial-gradient(circle, ${mix("accent", 70)} 1.3px, transparent 1.7px)`, lz: "var(--af-bg-size, 16px 16px)" } },
  lobby: { motif: "route", hint: "Auf einer feinen Linie gleitet ab und zu ein Glanz entlang", vars: { t1: "2%", b2: "2%", lh: "1.05%", two: "block", lg: mix("accent", 90) } },
  bilderbuch: { motif: "cloud", hint: "Wolken aus Papier ziehen vorbei" },
  hemma: { motif: "leaves", hint: "Zweige wiegen sich als Schatten an der Wand", vars: { l2: "var(--af-accent)" } },
  hemma_schlicht: { motif: "glow", hint: "Zwei weiche Lichter kreisen langsam umeinander" },
  roehre: { motif: "ember", hint: "Das Glas glimmt und atmet" },
  japandi: { motif: "ripple", hint: "Feine Ringe wachsen wie im Wasser" },
  nachtwache: { motif: "ember", hint: "Das Glas glimmt und atmet", vars: { le: "7%" } },
  ha_theme: { motif: "glow", hint: "Zwei weiche Lichter kreisen langsam umeinander" },
  farbfeld: { motif: "glow", hint: "Zwei weiche Lichter kreisen langsam umeinander" },
  papierschnitt: { motif: "window", hint: "Fensterlicht wandert über die Wand" },
  sternkarte: { motif: "halo", hint: "Auf zwei haarfeinen Ringen wandert ein Licht" },
  "saison-weihnachten": { motif: "candle", hint: "Kerzenschein vom unteren Rand" },
  "saison-silvester": { motif: "rays", hint: "Ein Schimmer streicht über den goldenen Fächer", vars: { rx: "80%", ry: "104%", ra: "-30deg", rp: `repeating-conic-gradient(${mix("accent", 60)} 0 0.35deg, transparent 0.35deg 4deg)`, r0: "6%" } },
  "saison-valentin": { motif: "halo", hint: "Auf zwei haarfeinen Ringen wandert ein Licht" },
  "saison-ostern": { motif: "blobs", hint: "Große Farbkreise schweben und überlagern sich" },
  "saison-halloween": { motif: "candle", hint: "Kerzenschein vom unteren Rand" },
  "saison-fruehling": { motif: "leaves olive", hint: "Zweige wiegen sich als Schatten an der Wand", vars: { l2: "var(--af-good, var(--af-accent))" } },
  "saison-sommer": { motif: "ripple", hint: "Feine Ringe wachsen wie im Wasser", vars: { rx: "88%", ry: "8%" } },
  "saison-herbst": { motif: "window", hint: "Fensterlicht wandert über die Wand" },
  "saison-winter": { motif: "prism", hint: "Lichtbögen, wie sie ein Wasserglas an die Wand wirft" },
};
/** Signatur eines Stils („Jahreszeiten“ → die gerade gültige); undefined = keine (E-Ink) */
export const lifeOf = (theme?: string): Life | undefined => LIFE[theme === "saisonal" ? seasonTheme(new Date()) : (MERGED_THEMES[theme ?? ""] ?? theme ?? "")];

/** CSS-Variablen der Bewegung (undefined = Standard aus widgetStyles) */
export const motionVars = (m: Motion): Record<string, string | undefined> => {
  const a = CHART_ANIMS[m.style];
  const tempo = m.duration / MOTION_BASE;
  const still = m.style === "off";
  const stagger = still || m.stagger === "off" ? 0 : m.stagger === "strong" ? 140 : 70;
  return {
    "--af-bar-anim": a.bar,
    "--af-curve-anim": a.curve,
    "--af-ring-anim": a.ring,
    "--af-dot-anim": a.dot,
    "--af-card-anim": stagger ? a.card : "none",
    "--af-tempo": tempo === 1 ? undefined : String(tempo),
    "--af-from": m.strength === "subtle" ? "0.65" : undefined,
    "--af-rise": m.strength === "subtle" ? "6px" : m.strength === "strong" ? "28px" : m.strength === "stage" ? "64px" : undefined,
    "--af-card-scale": m.strength === "strong" ? "0.94" : m.strength === "stage" ? "0.84" : undefined,
    "--af-stagger": `${Math.round(stagger * tempo)}ms`,
    "--af-live": !still && m.idle === "live" ? "running" : undefined,
    "--af-glide": !still && m.when === "always" ? `${(0.9 * tempo).toFixed(2)}s` : "0s",
  };
};

/**
 * Liquid Glass: Richtung des Lichts aus dem Sonnenstand (sun.sun). Blick nach Süden gedacht – morgens (Osten) von links,
 * mittags von oben, abends von rechts; je höher die Sonne, desto mehr von oben. Nachts oder ohne Sonne: von oben.
 * angle = CSS-Winkel, in den das Licht fällt (180 = von oben nach unten), in 15°-Schritten, damit die Kante selten und
 * unmerklich wandert; x/y = Richtung als Einheitsvektor für die Schatten-Versätze.
 */
export const sunLight = (azimuth?: unknown, elevation?: unknown): { angle: number; x: number; y: number } => {
  const az = Number(azimuth);
  const el = Number(elevation);
  const lateral = Number.isFinite(az) && Number.isFinite(el) && el > 0 ? -Math.sin((az * Math.PI) / 180) * (1 - 0.6 * Math.min(el, 60) / 60) : 0;
  const angle = (Math.round((180 + lateral * 75) / 15) * 15 + 360) % 360;
  const r = (angle * Math.PI) / 180;
  return { angle, x: +Math.sin(r).toFixed(2) || 0, y: +(-Math.cos(r)).toFixed(2) || 0 };
};

/**
 * Kartenwerte für Liquid Glass – nur bei Milchglas-Karten (Unschärfe im Filter), sonst {}. Lichtkante und feiner Glanz
 * als innere Schatten zur Sonne hin, schwacher Gegenreflex am anderen Rand, etwas mehr Sättigung hinter dem Glas.
 * Die äußeren Schatten des Stils bleiben, seine festen Lichtkanten (inset) weichen der wandernden.
 */
export const liquidCard = (filter: string | undefined, shadow: string | undefined, mode: "light" | "dark", l: { x: number; y: number }): Record<string, string> => {
  if (!filter || !filter.includes("blur")) return {};
  const [edge, sheen, rim] = mode === "light" ? [0.95, 0.5, 0.35] : [0.36, 0.12, 0.08];
  const px = (k: number, v: number) => `${+(k * v).toFixed(2)}px`;
  // Kommas in rgba(…) nicht mittrennen
  const outer = (shadow ?? "").split(/,(?![^(]*\))/).map((s) => s.trim()).filter((s) => s && s !== "none" && !s.startsWith("inset"));
  return {
    "--af-card-filter": `${filter} saturate(1.05)`,
    "--af-card-shadow": [
      `inset ${px(1.5, l.x)} ${px(1.5, l.y)} 0 rgba(255, 255, 255, ${edge})`,
      `inset ${px(12, l.x)} ${px(12, l.y)} 18px -10px rgba(255, 255, 255, ${sheen})`,
      `inset ${px(-1, l.x)} ${px(-1, l.y)} 0 rgba(255, 255, 255, ${rim})`,
      ...outer,
    ].join(", "),
  };
};

/** Für Editor-Auswahl und Vorschauen */
export const THEMES = THEME_DEFS.filter((t) => !t.hidden).map(({ id, name, hint, tiles, flap }) => ({ id, name, hint, tiles, flap }));

/** Alte Stilnamen: „Weißgold“ ist jetzt „Gold“ in hell. */
/** Ränder-Faktor des Stils („Luft“) – „Jahreszeiten“ folgt der Fassung von heute */
/** Form der Laufbänder passend zum Stil: schwebend bei Glas und weichen Stilen, nur Linie bei Editorial & Co., sonst Leiste */
const FLOAT_TICKER = new Set(["signature", "glass", "aurora", "softui", "verspielt", "bilderbuch", "boho", "daheim", "wohnapp", "axel", "hemma", "hemma_schlicht", "ha_theme", "liquid", "papierschnitt"]);
const LINE_TICKER = new Set(["sternkarte", "editorial", "swiss", "rams", "galerie", "papier", "analog", "klartext", "lobby", "japandi", "nachtwache"]);
export type TickerLook = "bar" | "float" | "line";
export const tickerLookOf = (theme: string | undefined, chosen?: string): TickerLook =>
  chosen === "bar" || chosen === "float" || chosen === "line"
    ? chosen
    : // „Jahreszeiten“ kommt zur Laufzeit als saison-… an (Frühling, Weihnachten …): weich und farbig → schwebend
      FLOAT_TICKER.has(theme ?? "") || (theme ?? "").startsWith("saison")
      ? "float"
      : LINE_TICKER.has(theme ?? "")
        ? "line"
        : "bar";

export const airOf = (theme?: string): number => {
  const id = MERGED_THEMES[theme ?? ""] ?? theme;
  return THEME_DEFS.find((t) => t.id === (id === "saisonal" ? seasonTheme(new Date()) : id))?.air ?? 1;
};

/** Raster mit den Rändern des Stils – Display und Seiteneditor rechnen damit gleich; ohne Luft (0) auch ohne Fugen */
export const withAir = <G extends { padX: number; padY: number; gap: number }>(g: G, air: number): G =>
  air === 1 ? g : air === 0 ? { ...g, padX: 0, padY: 0, gap: 0 } : { ...g, padX: Math.round(g.padX * air), padY: Math.round(g.padY * air) };

/** Zusammengelegte Stile (0.12): Gold glich Ruhig, Minimal glich Klar – alte Einstellungen laufen weiter */
export const MERGED_THEMES: Record<string, string> = {
  gold: "ruhig",
  minimal: "klar",
  weissgold: "ruhig",
  // 0.x: ähnliche Stile zusammengelegt – wer sie gewählt hat, bekommt den nächsten Verwandten
  pastell: "wohnapp",
  tonal: "wohnapp",
  kacheln: "daheim",
  zeitung: "editorial",
  weihnachten: "saisonal",
  natur: "landhaus",
  glanz: "glass",
  millennium: "glass",
  handheld: "pixel",
  rgb: "arcade",
};

/** Der Stil der Marke – Standard für neue Einrichtungen und Rückfall für unbekannte Stile (wie DEFAULT_THEME in const.py) */
export const DEFAULT_THEME: Theme = "signature";

export const normalizeTheme = (theme?: string): { theme: Theme; light: boolean } => {
  const id = MERGED_THEMES[theme ?? ""] ?? theme;
  return { theme: (THEME_DEFS.some((t) => t.id === id) ? id : DEFAULT_THEME) as Theme, light: theme === "weissgold" };
};

const decl = (t: Tokens) =>
  Object.entries(t)
    .map(([k, v]) => `--af-${k}: ${v};`)
    .join("\n    ");

/** Eine Schrift pro Stil: Uhr, Titel, Werte und kleine Texte */
const oneFont = (t: Tokens): Tokens => ({ ...t, sans: t.display });

/** Hinweise, Banner und Fenster liegen auf der Karte des Stils – außer er bringt eine eigene Fläche („panel“) mit */
const cardPanel = (t: Tokens): Tokens => {
  if (!t.card || (t.panel !== DARK.panel && t.panel !== LIGHT.panel)) return t;
  const flat = !t["card-border"] || t["card-border"].startsWith("0 ");
  const shadow = t["card-shadow"] && t["card-shadow"] !== "none" ? `${t["card-shadow"]}, ` : "";
  return { ...t, panel: "var(--af-card)", "panel-base": "var(--af-bg)", "panel-shadow": `${shadow}var(--af-shadow)`, ...(!flat && { "panel-border": "var(--af-card-border)" }) };
};
const tokens = (t: Tokens): Tokens => cardPanel(oneFont(t));


const themeCss = THEME_DEFS.map(
  (t) => `
  :host([theme="${t.id}"]) {
    ${decl(tokens({ ...t.shared, ...t.dark }))}
  }
  :host([theme="${t.id}"][mode="light"]) {
    ${decl(tokens({ ...t.shared, ...t.light }))}
  }`,
).join("\n");

/** Woher die Farben eines Displays kommen (display.ts): Palette und eigene Farben, darüber Cover, Foto, Tages- oder Datenfarbe */
export interface ColorSource {
  /** Palette, HA-Theme und eigene Farben zusammengelegt */
  set?: ColorSet;
  /** Töne von Cover, Foto, Uhrzeit oder Messwert – kräftigster zuerst */
  tones?: Hsl[];
  /** Motiv im Hintergrund (design.motif): fehlt = in den gewählten Farben · style = wie der Stil · none = ohne */
  motif?: string;
}

/** Hintergrundbild des Stils und die Farben, aus denen es besteht */
const MOTIF = /^(bg-art|flow-|paper-)/;
/** Werte, deren Farbe etwas bedeutet oder die der Schrift folgen */
const KEEP = /^(good|alert|warn|cold|arc-|pendant|photo-)/;
/** Schrift und Linien: bleiben neutral – außer in Stilen, die ganz aus einer Farbe bestehen (Terminal, Röhre, Nachtwache) */
const TEXT = /^(ink|line$)/;
/** Flächen, die mit dem Hintergrund heller oder dunkler werden */
const GROUND = /^(bg-art|flow-|paper-|panel|chip|veil|mist|surface)/;
const pick = (t: Tokens, on: (k: string) => boolean): Tokens => Object.fromEntries(Object.entries(t).filter(([k]) => on(k)));
const lum = (c?: string) => luminance(parseColor(c) ?? [0, 0, 0]);

/** Ist dieser Stil (in dieser Fassung) hell? Röhre und Nachtwache sind auch in der hellen Fassung dunkel. */
export const shadeOf = (theme: string | undefined, mode: "light" | "dark"): "light" | "dark" =>
  lum(THEME_DEFS.find((x) => x.id === theme)?.[mode].bg) > 0.3 ? "light" : "dark";

/** Malt der Stil sein Hintergrundbild in Farbe? (nur dann gibt es am Motiv etwas zu färben) */
export const hasMotif = (theme: string | undefined): boolean =>
  !!THEME_DEFS.find((x) => x.id === theme && !x.still && (["dark", "light"] as const).some((m) => isColored(x[m]["bg-art"])));

const dyes = new Map<string, Tokens>();
/**
 * Der ganze Stil in anderen Farben – Hintergrundbild, Karten, Bögen, Kacheln, Akzent. Zurück kommen nur die geänderten Werte
 * (ohne --af-). Ohne Farbquelle und bei E-Ink: nichts.
 */
export const tint = (theme: string | undefined, mode: "light" | "dark", src: ColorSource): Tokens => {
  const key = JSON.stringify([theme, mode, src]);
  const known = dyes.get(key);
  if (known) return known;
  const out = dye(theme, mode, src);
  if (dyes.size > 40) dyes.clear();
  dyes.set(key, out);
  return out;
};

/** Farbfeld als bewegtes Bild: dieselben fünf Farben, je nach Stärke alle 30, 10 oder 3 Minuten ein Feld weiter */
export const turnedFields = (theme: string | undefined, mode: "light" | "dark", src: ColorSource, now: number, strength = 1): string => {
  const own = THEME_DEFS.find((x) => x.id === theme)?.[mode];
  if (!own?.["field-1"]) return "";
  const t = { ...own, ...tint(theme, mode, src) };
  const by = Math.floor(now / ([18e5, 6e5, 18e4][strength - 1] ?? 18e5));
  return `${decl({ ...Object.fromEntries([0, 1, 2, 3, 4].map((k) => [`field-${k + 1}`, t[`field-${((k + by) % 5) + 1}`]])), "field-fade": "8s" })};`;
};

const dye = (theme: string | undefined, mode: "light" | "dark", { set, tones, motif }: ColorSource): Tokens => {
  const def = THEME_DEFS.find((x) => x.id === theme);
  if (!def || def.still) return {};
  const style = tokens({ ...SHARED, ...def.shared, ...def[mode] });
  let t = { ...style };
  const mono = !set?.ink && isColored(def.dark.ink, 0.25);
  const run = (d: Dye, on: (k: string) => boolean = () => true) => (t = { ...t, ...recolor(pick(t, (k) => !KEEP.test(k) && (mono || !TEXT.test(k)) && on(k)), d) });
  // Die erste Farbe im Hintergrundbild prägt den Stil: Hat sie einen eigenen Ton (Himmel), folgt auch sie dem Hauptton
  const sky = literals(t["bg-art"] ?? "").map((c) => `#${hexRgb(c)}`).find((c) => isColored(c, 0.08));
  const own = sky && [t.accent, t.bg].every((c) => !isColored(c) || Math.abs(turn(toHsl(c)!.h, toHsl(sky)!.h)) >= 45) ? sky : undefined;
  if (set?.bg) {
    // Palette oder eigener Hintergrund: Abstufungen zum Grund bleiben, auch wenn der neue heller oder dunkler ist
    const k = (lum(set.bg) + 0.05) / (lum(t.bg) + 0.05);
    const d: Dye = {
      map: [[t.accent, toHsl(set.accent ?? t.accent)], [t.bg, toHsl(set.bg)], [own, toHsl(set.bg)]],
      more: [toHsl(set.cold ?? "") ?? []].flat(),
      swap: [[t.bg, set.bg], [t.card, set.card], [t.accent, set.accent]],
    };
    run(d, (n) => !GROUND.test(n));
    run({ ...d, light: (l) => Math.max(0, Math.min(1, (l + 0.05) * k - 0.05)) }, (n) => GROUND.test(n));
  }
  const [art, art2] = [toHsl(set?.art ?? ""), toHsl(set?.art_2 ?? "")];
  if (art || art2) run({ map: isColored(t.bg) ? [[t.bg, art], [t.accent, art2 ?? art]] : [[t.accent, art ?? art2]], more: art2 ? [art2] : [] }, (n) => MOTIF.test(n));
  if (tones?.length) {
    const [first, second = first, c = first] = tones;
    // Gelb taugt nicht als Grund: Hat das Bild einen zweiten Ton, trägt der die Fläche und das Gelb wird zum Akzent
    const yellow = (x: Hsl) => x.h >= 35 && x.h <= 75;
    const [a, b] = yellow(first) && !yellow(second) && Math.abs(turn(first.h, second.h)) > 30 ? [second, first] : [first, second];
    const dark = lum(t.bg) <= 0.3;
    // Hintergrund im prägenden Ton; der Akzent hebt sich ab, wenn er das im Stil auch tut
    const vivid = isColored(t.bg, 0.12);
    const apart = vivid && Math.abs(turn(toHsl(t.bg)!.h, toHsl(t.accent)!.h)) >= 45;
    const lead = apart ? b : a;
    const accent = { ...lead, s: lead.s && Math.max(0.4, Math.min(0.8, lead.s)) };
    const hex = (x: Hsl, s: number, l: number) => {
      const y = deep(x, l, a.h);
      return `#${hexRgb(sameLight(y.h, Math.min(y.s, s), l))}`;
    };
    const bg = vivid ? undefined : hex(a, 0.45, Math.max(0.005, Math.min(0.87, lum(t.bg))));
    run({
      map: [[t.accent, accent], [t.bg, a], [set?.bg ? undefined : own, a]],
      more: [apart ? c : b, c],
      deep: a.h,
      swap: [[t.bg, bg], [t.accent, isColored(t.accent) ? hex(accent, 0.8, lum(t.accent)) : hexOf({ ...accent, l: dark ? 0.7 : 0.38 })]],
    }, (n) => motif !== "style" || !MOTIF.test(n));
    // Schimmer nur, wo der Stil selbst nichts Farbiges malt – sonst lägen sie als Schleier über seinem Bild
    const shine = coverTokens([a, b, c], dark ? "dark" : "light");
    Object.assign(t, motif !== "none" && isColored(t["bg-art"]) ? { "cover-tint": shine["cover-tint"] } : shine);
  }
  if (motif === "none") for (const k of Object.keys(t)) if (k.startsWith("bg-art")) t[k] = "none";
  if (t.accent !== style.accent || t.bg !== style.bg) {
    // Bilder in einfarbigen Stilen (Röhre, Nachtwache) werden per Filter getönt – der dreht mit
    const by = turn(toHsl(style.accent)!.h, toHsl(t.accent)!.h);
    for (const k of "bin-filter night-dim".split(" ")) if (t[k]) t[k] = t[k].replace(/hue-rotate\((-?\d+)deg\)/, (_, d) => `hue-rotate(${Math.round(Number(d) + by)}deg)`);
    // Zweite Fläche auf der farbigen Kachel (Bauhaus): derselbe Ton, dunkler
    if (t["f-disc"]) t["f-disc"] = `#${hexRgb(sameLight(toHsl(t["f-lead"])!.h, 0.6, lum(style["f-disc"]) * 0.7))}`;
    // Weiße Schrift auf Flächen in der Akzentfarbe: bei hellen Tönen dunkel
    if (contrastOn("#ffffff", t.accent)! < 2.6) t["on-accent"] = "#16181c";
    const ink = set?.ink ?? t.ink;
    for (const k of ["accent", "accent-text", "good-text", "cold", "alert"] as const)
      t[k] = legible(k === "accent-text" ? t.accent : k === "good-text" ? (set?.good ?? style.good) : k === "cold" || k === "alert" ? (set?.[k] ?? style[k]) : t[k], MIN_CONTRAST[k], ink, t.bg, t.card);
  }
  return pick(t, (k) => t[k] !== style[k]);
};

/** Kartenstil für alle Widgets (design.card_style) – überschreibt die Kartenwerte des Stils */
export const CARD_TOKENS = ["--af-card-filter", "--af-card-border", "--af-card-rule", "--af-card-shadow", "--af-card-tint", "--af-card-art"] as const;

export const CARD_STYLES: Record<CardStyle, Partial<Record<(typeof CARD_TOKENS)[number] | "--af-card", string>>> = {
  solid: {
    "--af-card": "color-mix(in srgb, var(--af-ink) 7%, var(--af-bg))",
    "--af-card-filter": "none",
    "--af-card-border": "1px solid var(--af-line)",
    "--af-card-rule": "1px solid var(--af-line)",
  },
  glass: {
    "--af-card": "color-mix(in srgb, var(--af-bg) 40%, transparent)",
    "--af-card-filter": "blur(22px) saturate(1.4)",
    "--af-card-border": "1px solid color-mix(in srgb, var(--af-ink) 14%, transparent)",
    "--af-card-rule": "1px solid color-mix(in srgb, var(--af-ink) 22%, transparent)",
    "--af-card-shadow": "0 14px 40px rgba(0, 0, 0, 0.18)",
  },
  outline: {
    "--af-card": "transparent",
    "--af-card-filter": "none",
    "--af-card-border": "1.5px solid color-mix(in srgb, var(--af-ink) 24%, transparent)",
    "--af-card-rule": "1.5px solid color-mix(in srgb, var(--af-ink) 24%, transparent)",
    "--af-card-shadow": "none",
    "--af-card-tint": "transparent",
    "--af-card-art": "none",
  },
  none: {
    "--af-card": "transparent",
    "--af-card-filter": "none",
    "--af-card-border": "none",
    "--af-card-rule": "none",
    "--af-card-shadow": "none",
    "--af-card-tint": "transparent",
    "--af-card-art": "none",
  },
};

/** Alle Werte eines Stils als Inline-CSS – für eine Seite mit eigenem Stil (page.theme) */
export const pageLook = (theme: string, mode: "light" | "dark", src: ColorSource = {}): string => {
  const d = THEME_DEFS.find((x) => x.id === theme);
  if (!d) return "";
  // was nur andere Stile setzen, zurücksetzen – sonst erbt die Seite es vom Stil des Displays
  const none = Object.fromEntries(THEME_DEFS.flatMap((x) => Object.keys({ ...x.shared, ...x.dark, ...x.light })).map((k) => [k, "initial"]));
  return decl({ ...none, ...tokens({ ...SHARED, ...d.shared, ...d[mode] }), ...tint(theme, mode, src) });
};

export const themeTokens = [
  css`
    :host {
      --af-ease: cubic-bezier(0.22, 0.8, 0.24, 1);
      --af-ease-io: cubic-bezier(0.65, 0, 0.35, 1);
      --af-ease-soft: cubic-bezier(0.45, 0, 0.25, 1);
    }
  `,
  unsafeCSS(`:host { ${decl(tokens({ ...SHARED, ...readable(DARK) }))} }`),
  unsafeCSS(themeCss),
  css`
    /* Abendstimmung: dunkle Stile werden nach Sonnenuntergang etwas wärmer */
    :host([evening]:not([mode="light"])) {
      --af-ink: #f2e0c8;
      --af-ink-2: rgba(242, 224, 200, 0.64);
      --af-ink-3: rgba(242, 224, 200, 0.5);
    }
    :host([evening][theme="glass"]:not([mode="light"])) {
      --af-ink: #fbf3e4;
      --af-ink-2: rgba(251, 243, 228, 0.68);
      --af-ink-3: rgba(251, 243, 228, 0.5);
    }
  `,
];

/**
 * Eigene Seitenkomposition je Stil (Fernansicht, Räume, Vorschaubild) – wer fehlt, steht linksbündig wie „Ambiframe“.
 * Feinheiten einer Familie (Zierlinie, Schild) kommen aus den Werten axis-… und plate-… des Stils.
 */
export const COMPOSITION: Record<string, string> = {
  signature: "mark", // feiner runder Rahmen mit Lichtpunkt, wie das Zeichen
  klartext: "band", // Satz auf einem Balken über die ganze Breite
  glass: "pane", // eine Scheibe in der Mitte
  editorial: "print", // Schlagzeile mit Randspalte
  papier: "mast", // Zeitungskopf: Schlagzeile oben, Zahl unter der Linie
  analog: "slab", // Zahl ausgespart in einer Farbfläche über die ganze Höhe
  daheim: "tile", // zwei große Kacheln
  wohnapp: "bento", // große Kachel in Akzentfarbe, darunter der Satz
  hemma: "dock", // eine Karte, das Zeichen im Lichtkegel
  hemma_schlicht: "half", // links eine getönte Fläche, rechts der Satz
  ha_theme: "app", // die Kachel-Karte von Home Assistant, ganz groß
  bauhaus: "block", // Kreis und Farbflächen
  swiss: "poster", // riesige Zahl unten, Satz oben
  klar: "split", // zwei Hälften wie StandBy
  axel: "low", // alles am unteren Rand, Zahl rechts
  liquid: "lens", // Zahl frei, Satz in einer Glaskapsel
  fallblatt: "flap", // jede Ziffer auf einem Blatt
  leitsystem: "sign", // gelbes Schild mit Piktogramm
  roehre: "tube", // jede Ziffer in einer Röhre
  japandi: "enso", // Zahl im Tuschekreis
  boho: "arch", // Zahl im Bogenfenster
  softui: "well", // Zahl in einer eingedrückten Mulde
  bilderbuch: "cut", // ausgeschnittene Form und Sprechblase
  verspielt: "pill", // zwei dicke Pillen
  galerie: "frame", // Bild im Passepartout mit Schildchen
  cockpit: "dial", // Skalenbogen
  rams: "device", // Gerätefront mit Lautsprecher
  terminal: "term", // Fenster mit Eingabezeile
  pixel: "led", // Punktmatrix über die ganze Breite
  arcade: "neon", // Leuchtröhre um den Satz
  artdeco: "axis", // Mittelachse mit Zierlinie
  lobby: "axis",
  farbfeld: "field", // Farbflächen von Kante zu Kante
  papierschnitt: "paper", // Zahl im ausgeschnittenen Rund
  sternkarte: "chart", // Zahl im geteilten Kreis
  landhaus: "axis",
  aurora: "axis",
  saisonal: "season", // Zeichnung der Jahreszeit
  ...Object.fromEntries(SEASONS.map((x) => [x.id, "season"])),
};
/** Räume nebeneinander als Flächen – alle anderen Stile zeigen Zeilen */
export const ROOM_COLUMNS = new Set(["pane", "block", "arch", "cut", "pill", "axis", "enso", "dial", "frame", "slab", "well", "field", "paper", "chart"]);

/**
 * Auf Fotos ist Schrift immer hell: Helle Stile bekommen dort die Flächen ihrer dunklen Fassung, sonst stünde Weiß auf Weiß.
 * Was am Display selbst eingestellt ist (eigene Kartenfarbe, Kartenstil, Liquid Glass), bleibt.
 */
export const onPhotoVars = (theme: string | undefined, own: (name: string) => boolean, src: ColorSource = {}): string => {
  const style = THEME_DEFS.find((t) => t.id === theme);
  if (!style) return "";
  const def = { ...style, dark: { ...style.dark, ...tint(theme, "dark", src) } };
  const dark = ["bg", "accent", "accent-soft", "card", "card-border", "card-shadow", "card-filter", "card-rule", "card-tint", "good-text", "alert"].map((k) => [k, def.dark[k]]);
  // Farbfelder, Temperaturtöne, Papierbögen und Mulden: auch sie dunkel, sonst stünde Weiß auf Pastell
  for (const k of Object.keys(def.dark)) if (/^(field|heat|paper|well)-/.test(k)) dark.push([k, def.dark[k]]);
  // Werte, die auf bg, ink oder card verweisen, müssen hier noch einmal aufgelöst werden
  const forms = Object.keys(def.shared).filter((k) => k.startsWith("f-") && String(def.shared[k]).includes("var("));
  const again = ["face", "face-ink", "plate", "label-color", ...forms].map((k) => [k, def.dark[k] ?? def.shared[k]]);
  return [...dark, ...again, ["pill-ink", def.dark["pill-ink"] ?? "initial"]]
    .filter(([k, v]) => v && !own(`--af-${k}`))
    .map(([k, v]) => `--af-${k}:${v};`)
    .join("");
};

/** Auf Fotos ist Schrift immer hell – unabhängig vom Stil. */
export const photoTokens = css`
  .onphoto {
    --af-ink: #ffffff;
    --af-ink-2: rgba(255, 255, 255, var(--af-c2, 0.78));
    --af-ink-3: rgba(255, 255, 255, var(--af-c3, 0.55));
    --af-line: rgba(255, 255, 255, 0.16);
    --af-surface: rgba(10, 10, 10, 0.28);
    --af-cold: #b8d0e6;
    /* helle Stile haben einen dunklen Akzent – auf dem Foto braucht er Licht */
    --af-accent-text: color-mix(in srgb, var(--af-accent) 60%, #fff);
    /* Schrift auf dem Foto: etwas kräftiger und mit weichem Schatten direkt hinter den Buchstaben */
    --af-photo-weight: 100;
    --af-photo-shadow: 0 0 3px rgba(0, 0, 0, 0.35), 0 2px 24px rgba(0, 0, 0, 0.5);
    --af-photo-filter: drop-shadow(0 0 3px rgba(0, 0, 0, 0.5));
  }
`;

/** Nachtfarben – werden auf Seiten mit palette: night gesetzt. */
export const nightTokens = css`
  .night {
    --af-bg-art: none;
    --af-cover-1: transparent;
    --af-cover-2: transparent;
    --af-cover-3: transparent;
    --af-cover-tint: transparent;
    /* Farbton: Bernstein – oder Rot (--af-night-rgb vom Display, Nachtfarbe „Rot“) */
    --af-card: rgba(var(--af-night-rgb, 106, 82, 52), 0.06);
    --af-card-filter: none;
    --af-card-shadow: none;
    --af-card-border: 1px solid rgba(var(--af-night-rgb, 106, 82, 52), 0.2);
    --af-bg: #000;
    --af-ink: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-ink-2: rgba(var(--af-night-rgb, 106, 82, 52), 0.72);
    --af-ink-3: rgba(var(--af-night-rgb, 106, 82, 52), 0.54);
    --af-accent: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-accent-text: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-good-text: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-night-dim: grayscale(1) sepia(0.7) brightness(0.5);
    --af-sun: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-good: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-lead: rgb(var(--af-night-rgb, 106, 82, 52));
    /* im dunklen Zimmer darf der Doppelpunkt nicht das Hellste sein */
    --af-colon: currentColor;
    --af-colon-opacity: 0.55;
    --af-line: rgba(var(--af-night-rgb, 106, 82, 52), 0.2);
    --af-surface: rgba(var(--af-night-rgb, 106, 82, 52), 0.06);
    /* nichts leuchtet: Schilder, Blätter, Balken und Regenblau in der Nachtfarbe */
    --af-cold: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-bar-fill: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-face: none;
    --af-face-ink: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-face-line: none;
    --af-label-color: rgba(var(--af-night-rgb, 106, 82, 52), 0.72);
    --af-flap-bg: #0b0906;
    --af-flap-ink: rgb(var(--af-night-rgb, 106, 82, 52));
    /* eingeschaltete Kacheln: gedämpfte Fläche statt Weiß */
    --af-tile-on: rgba(var(--af-night-rgb, 106, 82, 52), 0.22);
    --af-tile-on-ink: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-tile-ic: rgba(var(--af-night-rgb, 106, 82, 52), 0.3);
    --af-tile-ic-ink: rgb(var(--af-night-rgb, 106, 82, 52));
    --af-chip: rgba(var(--af-night-rgb, 106, 82, 52), 0.1);
    /* farbige Leiste am Kartenrand (Leitsystem) und Farbfelder gibt es nachts nicht: ohne Wert gilt die Nachtkarte */
    --af-card-rule: initial;
    --af-field-1: initial;
    --af-field-2: initial;
    --af-field-3: initial;
    --af-field-4: initial;
    --af-field-5: initial;
  }
`;

/** E-Ink (--af-still: 1): keine Animationen und Übergänge – in Anzeige, Seite und allen Widgets */
export const stillStyles = css`
/* E-Ink (--af-still: 1): keine Animationen und Übergänge – jedes Zwischenbild zeichnet den Bildschirm neu */
@container style(--af-still: 1) {
  *,
  *::before,
  *::after {
    animation: none !important;
    transition: none !important;
  }
}
`;

export const widgetStyles = [stillStyles, sceneStyles, css`
  /* Bewegte Anzeigen (design.chart_motion / motion): Balken wachsen, Kurven zeichnen sich ein, Ringe laufen auf ihren Wert.
     Die Anzeige setzt --af-*-anim (Art), --af-tempo (Dauer), --af-from (Deutlichkeit) und --af-motion-delay: Die Bewegung
     beginnt erst, wenn der Seitenwechsel die Seite weitgehend eingeblendet hat – plus Versatz je Karte (--af-i) und Balken (--af-j). */
  :host {
    --af-motion-wait: calc(var(--af-motion-delay, 0s) + var(--af-i, 0) * var(--af-stagger, 0ms));
  }
  .bar > i,
  .meter > i,
  .pos > i,
  .grow-y {
    transform-origin: left;
    animation: var(--af-bar-anim, af-grow 1.1s cubic-bezier(0.22, 0.8, 0.24, 1) both);
    animation-duration: calc(1.1s * var(--af-tempo, 1));
    animation-delay: calc(var(--af-motion-wait) + var(--af-j, 0) * 0.6s * var(--af-tempo, 1));
    /* neuer Wert, während die Seite steht: gleiten statt springen */
    transition-property: width, height, left, right, transform;
    transition-duration: var(--af-glide, 0s);
    transition-timing-function: cubic-bezier(0.22, 0.8, 0.24, 1);
  }
  /* Säulen wachsen von unten */
  .grow-y,
  .bar > i.grow-y {
    transform-origin: bottom;
    transform-box: fill-box;
    --af-gx: 1;
    --af-gy: var(--af-from, 0);
  }
  .chart-reveal {
    animation: var(--af-curve-anim, af-reveal 1.1s cubic-bezier(0.22, 0.8, 0.24, 1) both);
    animation-duration: calc(1.1s * var(--af-tempo, 1));
    animation-delay: var(--af-motion-wait);
  }
  .ring-sweep {
    animation: var(--af-ring-anim, af-sweep 1.1s cubic-bezier(0.22, 0.8, 0.24, 1) both);
    animation-duration: calc(1.1s * var(--af-tempo, 1));
    animation-delay: var(--af-motion-wait);
    transition: stroke-dasharray var(--af-glide, 0s) cubic-bezier(0.22, 0.8, 0.24, 1);
  }
  /* Diagramm: erst die Linie, dann füllt sich die Fläche, zuletzt setzt sich ein Punkt auf den aktuellen Wert */
  .chart-reveal .fill {
    animation: af-show calc(0.8s * var(--af-tempo, 1)) ease both;
    animation-delay: calc(var(--af-motion-wait) + 0.5s * var(--af-tempo, 1));
  }
  .chart-dot {
    position: absolute;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--c, var(--af-accent));
    transform: translate(-50%, -50%);
    pointer-events: none;
    animation: var(--af-dot-anim, af-pop 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) both);
    animation-duration: calc(0.9s * var(--af-tempo, 1));
    animation-delay: calc(var(--af-motion-wait) + 1s * var(--af-tempo, 1));
  }
  /* Aktueller Wert: alle paar Sekunden eine leise Welle (motion.idle: live, sonst angehalten und unsichtbar) */
  .chart-dot::before,
  .beat::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: inherit;
    opacity: 0;
    animation: af-beat 5s ease-out calc(3s + var(--af-b, 0) * 0.7s) infinite;
    animation-play-state: var(--af-live, paused);
  }
  @keyframes af-beat {
    0% {
      opacity: 0;
      transform: scale(1);
    }
    6% {
      opacity: 0.55;
    }
    45%,
    100% {
      opacity: 0;
      transform: scale(3.2);
    }
  }
  /* Neuer Wert: Pfeil in Richtung der Änderung, blendet nach ein paar Sekunden aus */
  .num[data-trend]::after {
    content: "▲";
    display: inline-block;
    margin-left: 0.25em;
    font-size: 0.4em;
    vertical-align: 0.9em;
    color: var(--af-accent);
    animation: af-trend 6s ease both;
  }
  .num[data-trend="down"]::after {
    content: "▼";
    color: var(--af-cold, var(--af-accent));
  }
  @keyframes af-grow {
    from {
      transform: scale(var(--af-gx, var(--af-from, 0)), var(--af-gy, 1));
    }
  }
  @keyframes af-fade {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
  }
  @keyframes af-reveal {
    from {
      clip-path: inset(0 calc((1 - var(--af-from, 0)) * 100%) 0 0);
    }
  }
  @keyframes af-sweep {
    from {
      stroke-dasharray: 0 100;
    }
  }
  @keyframes af-pop {
    0% {
      transform: translate(-50%, -50%) scale(0);
      box-shadow: 0 0 0 0 var(--c, var(--af-accent));
    }
    50% {
      transform: translate(-50%, -50%) scale(1);
    }
    100% {
      transform: translate(-50%, -50%) scale(1);
      box-shadow: 0 0 0 14px transparent;
    }
  }
  @keyframes af-show {
    from {
      opacity: 0;
    }
  }
  @keyframes af-trend {
    0%, 70% {
      opacity: 1;
    }
    100% {
      opacity: 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .bar > i,
    .meter > i,
    .pos > i,
    .grow-y,
    .chart-reveal,
    .chart-reveal .fill,
    .chart-dot,
    .chart-dot::before,
    .beat::before,
    .ring-sweep {
      animation: none;
      transition: none;
    }
  }
  /* Textgröße „aus der Ferne“ (--af-far: 1): Zweitzeilen und Details entfallen, der Rest wird groß */
  @container style(--af-far: 1) {
    .b,
    .desc,
    .rm,
    .meta {
      display: none !important;
    }
  }
  /* … ebenso, wenn eine Kachel sonst unter ihre kleinste Schrift schrumpfen müsste (fitToBox) */
  :host([tight]) :is(.b, .desc, .rm, .meta) {
    display: none !important;
  }
  :host {
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    color: var(--af-ink);
    font-family: var(--af-sans);
    font-variant-numeric: lining-nums;
    /* Schriften mit kleinen Kleinbuchstaben wirken im Text winzig: der Stil gibt die Zielhöhe vor */
    font-size-adjust: var(--af-text-adjust, none);
    -webkit-font-smoothing: antialiased;
  }
  /* feste Ziffernbreite nur, wo jede Sekunde etwas zählt: Viele Schriften zeichnen dafür eine andere 1 */
  .tick {
    font-variant-numeric: tabular-nums lining-nums;
  }
  .display {
    font-family: var(--af-display);
    font-size-adjust: none;
    font-variation-settings: var(--af-display-axes, normal);
    font-weight: calc(var(--af-clock-weight) + var(--af-clock-weight-shift, 0) + var(--af-photo-weight, 0));
    letter-spacing: var(--af-clock-track);
    font-optical-sizing: auto;
    color: var(--af-lead, inherit);
    /* auf Fotos Schatten für die Lesbarkeit, sonst Leuchten (Neon, LED) – nur in Stilen, die es setzen */
    text-shadow: var(--af-photo-shadow, var(--af-glow, none));
  }
  /* Überschriften: Form kommt vom Stil (Versalien gesperrt oder z. B. farbig im Satzbau) */
  .label {
    font-size: max(16px, calc(16px * var(--af-fs, 1)));
    letter-spacing: var(--af-label-track, 0.16em);
    text-transform: var(--af-label-case, uppercase);
    color: var(--af-label-color, var(--af-ink-3));
    font-weight: var(--af-label-weight, 500);
  }
  /* Kachel ohne Überschrift (look.label: false) */
  :host([nolabel]) .label {
    display: none !important;
  }
  .muted {
    color: var(--af-ink-2);
  }
  .faint {
    color: var(--af-ink-3);
  }
  .ic {
    width: 1em;
    height: 1em;
    flex: none;
    display: inline-block;
    vertical-align: -0.14em;
  }
  /* Karten-Form kommt vom Stil: Fläche, Glas oder nur eine Linie oben */
  .card {
    box-sizing: border-box;
    height: 100%;
    /* oben eine Tönung in der Cover-Farbe (sonst durchsichtig) – nicht bei Stilen, deren Karten nur eine Linie sind */
    background:
      linear-gradient(var(--af-card-tint, var(--af-cover-tint)), var(--af-card-tint, var(--af-cover-tint))),
      var(--af-card, var(--af-surface));
    border: var(--af-card-border, 1px solid var(--af-line));
    border-top: var(--af-card-rule, var(--af-card-border, 1px solid var(--af-line)));
    border-radius: var(--af-card-radius, 40px);
    box-shadow: var(--af-card-shadow, none);
    backdrop-filter: var(--af-card-filter, none);
    -webkit-backdrop-filter: var(--af-card-filter, none);
    padding: var(--af-card-pad, 40px);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .dot {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: var(--af-ink-3);
    flex: none;
  }
`];

/** Für einfache Widgets: Ausrichtung kommt von der Rasterzelle (align / valign). */
export const alignStyles = css`
  :host {
    display: flex;
    flex-direction: column;
    justify-content: var(--af-valign, flex-start);
    align-items: var(--af-align, flex-start);
    text-align: var(--af-text-align, left);
  }
`;
