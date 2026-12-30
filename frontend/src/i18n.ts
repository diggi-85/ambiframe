// Sprache von Anzeige und Editor: Deutsch (Quelltext), Englisch, Niederländisch oder Französisch. Der deutsche Text ist
// der Schlüssel; fehlt eine Übersetzung, erscheint die englische Fassung, falls geladen, sonst der deutsche Text (Tests
// prüfen, dass alle Texte übersetzt sind). Die Wörterbücher sind eigene Teilpakete: ein Display lädt nur seine Sprache.

export const LANGS = ["de", "en", "nl", "fr"] as const;
export type Lang = (typeof LANGS)[number];

type Dict = Record<string, string>;
const DICTS: Partial<Record<Lang, Dict>> = {};
const LOADERS: Record<Exclude<Lang, "de">, () => Promise<Dict>> = {
  en: () => import("./i18n-en").then((m) => m.EN),
  nl: () => import("./i18n-nl").then((m) => m.NL),
  fr: () => import("./i18n-fr").then((m) => m.FR),
};
const loading: Partial<Record<Lang, Promise<void>>> = {};
const STORE_KEY = "ambiframe.lang";
const LOCALES: Record<Lang, string> = { de: "de-DE", en: "en-GB", nl: "nl-NL", fr: "fr-FR" };

let current: Lang = "de";

export const lang = (): Lang => current;

const isLang = (l: string | undefined): l is Lang => !!l && (LANGS as readonly string[]).includes(l);

/** Einstellung „auto“ (oder leer) folgt der Sprache des HA-Benutzers; unbekannte Sprachen werden Englisch */
export const resolveLang = (setting?: string, hassLanguage?: string): Lang => {
  if (isLang(setting)) return setting;
  const l = (hassLanguage || (typeof navigator !== "undefined" ? navigator.language : "") || "de").toLowerCase().split("-")[0];
  return isLang(l) ? l : "en";
};

/** Wörterbuch laden (einmal); danach zeichnen alle Elemente neu, falls schon etwas auf Deutsch dastand */
export const loadLang = (l: Lang): Promise<void> => {
  if (l === "de" || DICTS[l]) return Promise.resolve();
  return (loading[l] ??= LOADERS[l]().then(
    (d) => {
      DICTS[l] = d;
      if (current === l && typeof document !== "undefined") redrawAll(document);
    },
    () => {
      delete loading[l]; // nächster Versuch beim nächsten setLang
    },
  ));
};

/** Alle Lit-Elemente (auch in Shadow-Roots) neu zeichnen – nur nach einem Sprachwechsel, also selten */
const redrawAll = (root: Document | ShadowRoot): void => {
  for (const el of root.querySelectorAll("*")) {
    (el as Element & { requestUpdate?: () => void }).requestUpdate?.();
    if (el.shadowRoot) redrawAll(el.shadowRoot);
  }
};

/** Sprache beim Start erraten (zuletzt genutzte, sonst Browser), damit das Wörterbuch meist vor dem ersten Zeichnen da ist */
export const preloadLang = (): Promise<void> => {
  let last: string | undefined;
  try {
    last = localStorage.getItem(STORE_KEY) ?? undefined;
  } catch {
    /* kein Speicher – Browser-Sprache genügt */
  }
  current = resolveLang(last);
  return loadLang(current);
};

export const setLang = (l: Lang): Promise<void> => {
  if (l !== current) {
    current = l;
    try {
      localStorage.setItem(STORE_KEY, l);
    } catch {
      /* egal – nur für den nächsten Start */
    }
  }
  return loadLang(l);
};

/** Gebietsschema für Datum, Uhrzeit und Zahlen */
export const locale = (): string => LOCALES[current];

/** Übersetzen; {name} wird durch vars.name ersetzt */
/** Tastenkürzel: auf dem Mac ⌘ und ⇧, sonst „Strg“/„Ctrl“ und „Umschalt“/„Shift“ */
const IS_MAC = typeof navigator !== "undefined" && /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);
const MOD_KEYS: Record<Lang, [string, string]> = { de: ["Strg", "Umschalt"], en: ["Ctrl", "Shift"], nl: ["Ctrl", "Shift"], fr: ["Ctrl", "Maj"] };
export const keys = (s: string, mac = IS_MAC, l: Lang = current): string => {
  if (mac || !/[⌘⇧]/.test(s)) return s;
  const [ctrl, shift] = MOD_KEYS[l];
  return s
    .replace(/⇧⌘(\w)/g, `${ctrl}+${shift}+$1`)
    .replace(/⌘(\w)/g, `${ctrl}+$1`)
    .replace(/⌘/g, ctrl)
    .replace(/⇧/g, shift);
};

/** Auswahltext; Zusammengesetztes wie „Outfit · ohne Serife“ ohne eigenen Eintrag wird Teil für Teil übersetzt */
export const tParts = (de: string): string => {
  const whole = t(de);
  return whole === de ? de.split(" · ").map((part) => t(part)).join(" · ") : whole;
};

export const t = (de: string, vars?: Record<string, string | number>): string => {
  const s = keys(current === "de" ? de : (DICTS[current]?.[de] ?? DICTS.en?.[de] ?? de));
  return vars ? s.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? "")) : s;
};

/**
 * Meldung eines fehlgeschlagenen Aufrufs in der Sprache der Oberfläche – die Texte aus websocket.py stehen in den Wörterbüchern.
 * Reißt mittendrin die Verbindung ab, liefert HA statt eines Fehlers die Zahl 3 oder ein verschachteltes Objekt.
 */
export const errText = (err: unknown): string => {
  const e = err as { message?: string; code?: unknown; error?: { message?: string; code?: unknown } } | undefined;
  if (err === 3 || e?.error?.code === 3) return t("Verbindung zu Home Assistant verloren");
  return t(e?.message ?? e?.error?.message ?? String(e?.code ?? err));
};
