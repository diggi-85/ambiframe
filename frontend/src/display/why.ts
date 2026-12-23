// „Warum zeigt das Display das?“ – ein Display erklärt in ganzen Sätzen, welche Seite warum dran ist, was gerade
// übersprungen wird und warum es abgedunkelt ist. Reine Textbausteine; den Zustand sammelt AfDisplay.explain().
import { t } from "../i18n";
import { fmtTime } from "../util";

export type WhyKind = "start" | "list" | "browse" | "chain" | "boost" | "slot" | "jump" | "moment" | "wake" | "night" | "fixed" | "rest";

export interface Why {
  kind: WhyKind;
  /** list: „3/7“ · chain: Name der Seite davor · slot: Uhrzeit · moment: Titel */
  detail?: string;
  /** moment: Auslöser (Entität) */
  entity?: string;
  page?: string;
  at?: number;
}

export interface WhyState {
  page?: string;
  why: Why;
  /** Läuft gerade eine Moment-Seite? */
  moment?: { title: string; trigger?: string };
  paused: boolean;
  guest: boolean;
  kids: boolean;
  /** Anzeigename der Nacht-Entität, wenn Nachtmodus */
  night?: string;
  /** Wann die Liste von selbst weiterblättert (0 = gar nicht) */
  nextAt: number;
  now: number;
  /** 0 = nicht abgedunkelt, 0.6 = um 60 % dunkler */
  shade: number;
  /** Minuten ohne jemanden davor (nur wenn das Display ruht) */
  restingMin?: number;
  lux?: number;
  offlineSince?: number;
  skipped: { page: string; reason: string }[];
}

const reasonOf = (s: WhyState): string => {
  if (s.moment) return s.moment.trigger ? t("Moment „{title}“ – ausgelöst von {trigger}", { title: s.moment.title, trigger: s.moment.trigger }) : t("Moment „{title}“", { title: s.moment.title });
  const w = s.why;
  switch (w.kind) {
    case "list":
      return t("Ist in der Wiedergabeliste dran ({pos})", { pos: w.detail ?? "" });
    case "browse":
      return t("Von Hand geblättert");
    case "chain":
      return t("Folgt immer direkt auf „{page}“", { page: w.detail ?? "" });
    case "boost":
      return t("Gerade wichtig – die Seite kommt nach jeder anderen wieder");
    case "slot":
      return t("Feste Uhrzeit {time}", { time: w.detail ?? "" });
    case "jump":
      return t("Ausgewählt – im Schnellmenü, im Studio oder aus Home Assistant");
    case "moment":
      return t("Moment „{title}“", { title: w.detail ?? "" });
    case "wake":
      return t("Aufwach-Seite: Jemand ist gerade gekommen");
    case "night":
      return s.night ? t("Nachtmodus – {entity} ist an", { entity: s.night }) : t("Nachtmodus");
    case "fixed":
      return t("Fest eingestellt in Home Assistant (Auswahl „Seite“ des Displays)");
    case "rest":
      return t("Ruhe-Seite: Seit {n} min ist niemand da", { n: s.restingMin ?? 0 });
    default:
      return t("Gerade gestartet");
  }
};

/** Die Erklärung als kurze Zeilen – erste Zeile: welche Seite und warum */
export function explainLines(s: WhyState): string[] {
  const lines = [s.page ? t("„{page}“: {reason}", { page: s.page, reason: reasonOf(s) }) : reasonOf(s)];
  if (s.paused) lines.push(t("Angehalten – blättert nicht von selbst weiter"));
  // Uhrzeit statt Countdown: die Zustand-Seite zeigt den Stand des letzten Herzschlags
  else if (s.nextAt > s.now && !s.moment) lines.push(t("Nächster Wechsel um {time}", { time: fmtTime(new Date(s.nextAt)) }));
  if (s.guest) lines.push(t("Gäste-Modus: private Seiten werden übersprungen"));
  if (s.kids) lines.push(t("Kinder-Modus: nur Seiten „Für Kinder“"));
  if (s.offlineSince) lines.push(t("Keine Verbindung zu Home Assistant seit {time} – zeigt die letzten Werte", { time: fmtTime(new Date(s.offlineSince)) }));
  if (s.shade > 0.01) {
    const pct = Math.round(s.shade * 100);
    if (s.restingMin !== undefined) lines.push(t("Um {pct} % abgedunkelt: Seit {n} min ist niemand da", { pct, n: s.restingMin }));
    else if (s.lux !== undefined) lines.push(t("Um {pct} % abgedunkelt: Raumlicht {lux} lx", { pct, lux: Math.round(s.lux) }));
    else lines.push(t("Um {pct} % abgedunkelt", { pct }));
  }
  for (const k of s.skipped.slice(0, 8)) lines.push(t("„{page}“ wird übersprungen: {reason}", k));
  if (s.skipped.length > 8) lines.push(t("… und {n} weitere übersprungen", { n: s.skipped.length - 8 }));
  return lines;
}
