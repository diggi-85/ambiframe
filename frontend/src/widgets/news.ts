// Nachrichten: großes Bild mit Schlagzeile, Liste oder Laufband – die Feeds holt der Server (ambiframe/news)
import { brandMark } from "../icons";
import { lang, t } from "../i18n";
import { css, html, nothing, type PropertyValues } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { widgetStyles } from "../styles";
import type { Hass } from "../types";
import { ago, cssUrl, editionTime, nextInRound, tickerKey, videoRatio, type TickerDetail, type TickerLine } from "../util";
import { endless, keepSpot, spotOf, type ScreenVideo } from "./youtube";
import { TickerLane, tickerAllowed, tickerLineTpl } from "../ticker-lane";
import { qrSvg } from "../qr";
import { AfWidget, define, type BigView } from "./base";

export interface NewsItem {
  title: string;
  summary: string;
  /** längerer Text aus dem Feed, falls er einen liefert */
  text?: string;
  link: string;
  image: string;
  source: string;
  published: string | null;
  /** Logo der Website (apple-touch-icon oder Favicon) */
  icon?: string;
}

/**
 * Gemischte Auswahl: reihum aus allen Quellen, zuerst was noch nicht lief. shown = gezeigte Meldungen (Titel → Quelle),
 * älteste zuerst – die Quelle, die am längsten nicht dran war, macht den Anfang. Ist alles durch, geht es von vorn los.
 */
export const mixed = (items: NewsItem[], shown: Map<string, string>, max: number): NewsItem[] => {
  const out: NewsItem[] = [];
  const order = [...shown.values()];
  const count = Math.min(max, items.length);
  let left = items.filter((i) => !shown.has(i.title));
  while (out.length < count) {
    if (!left.length) {
      // alles gezeigt: neue Runde, ohne die Meldungen dieses Durchlaufs zu wiederholen
      shown.clear();
      left = items.filter((i) => !out.includes(i));
      if (!left.length) break;
    }
    const next = left.reduce((best, i) => (order.lastIndexOf(i.source) < order.lastIndexOf(best.source) ? i : best));
    left = left.filter((i) => i !== next);
    order.push(next.source);
    out.push(next);
  }
  return out;
};

/**
 * Meldungen ohne die ausgeblendeten Themen (Wörter mit Komma getrennt). Es zählt der Wortanfang: „Promi“ trifft
 * „Prominente“, aber nicht „Kompromiss“; bis drei Buchstaben nur das ganze Wort („EM“ trifft nicht „Empfang“).
 */
export const unmuted = (items: NewsItem[], mute: unknown): NewsItem[] => {
  const words = String(mute ?? "").split(",").map((w) => w.trim()).filter(Boolean);
  if (!words.length) return items;
  const any = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + (w.length > 3 ? "" : "(?![\\p{L}\\p{N}])")).join("|");
  const hit = new RegExp(`(?:^|[^\\p{L}\\p{N}])(?:${any})`, "iu");
  return items.filter((i) => !hit.test(`${i.title} ${i.summary ?? ""}`));
};

/** Was je Quellenliste und Darstellung schon lief – bleibt über Seitenwechsel erhalten, sonst begänne jeder Aufruf mit denselben Meldungen */
const shownNews = new Map<string, Map<string, string>>();

/** Angetippte Zeile einer Liste (data-n) */
const rowOf = (path: EventTarget[]): number | undefined => {
  const n = (path as HTMLElement[]).find((el) => el.dataset?.n !== undefined)?.dataset.n;
  return n === undefined ? undefined : Number(n);
};

/** Logo vor dem Namen der Quelle – lädt es nicht, verschwindet es */
const srcIcon = (i: NewsItem) =>
  i.icon ? html`<img class="src-ico" src=${i.icon} alt="" loading="lazy" @error=${(e: Event) => ((e.target as HTMLElement).hidden = true)} />` : nothing;
const srcIconStyle = css`
  .src-ico {
    height: 1.1em;
    width: 1.1em;
    object-fit: contain;
    border-radius: 0.22em;
    vertical-align: -0.2em;
    margin-right: 0.4em;
    background: #fff;
  }
`;

/** Fertige Quellen – Kennungen wie in news.py (PRESETS); jede RSS-, Atom- oder RDF-Adresse geht ebenso */
export const NEWS_PRESETS: [string, string][] = [
  ["tagesschau", "tagesschau (DE)"],
  ["ntv", "n-tv (DE)"],
  ["spiegel", "SPIEGEL (DE)"],
  ["zdf", "ZDFheute (DE)"],
  ["dlf", "Deutschlandfunk (DE)"],
  ["zeit", "ZEIT ONLINE (DE)"],
  ["faz", "FAZ (DE)"],
  ["sz", "Süddeutsche Zeitung (DE)"],
  ["heise", "heise online (DE)"],
  ["orf", "ORF (AT)"],
  ["srf", "SRF News (CH)"],
  ["bbc", "BBC News (UK)"],
  ["bbc_world", "BBC World (UK)"],
  ["guardian", "The Guardian (UK)"],
  ["sky", "Sky News (UK)"],
  ["npr", "NPR (US)"],
  ["nyt", "New York Times (US)"],
  ["abc_us", "ABC News (US)"],
  ["cbc", "CBC News (CA)"],
  ["abc_au", "ABC News (AU)"],
  ["aljazeera", "Al Jazeera (EN)"],
  ["dw_en", "DW (EN)"],
  ["nos", "NOS (NL)"],
  ["nunl", "NU.nl (NL)"],
  ["vrtnws", "VRT NWS (BE)"],
  ["lemonde", "Le Monde (FR)"],
  ["franceinfo", "franceinfo (FR)"],
  ["rfi", "RFI (FR)"],
  ["lefigaro", "Le Figaro (FR)"],
];

/** Sendungen der Video-Kachel: ID wie in news.py (VIDEO_SOURCES), Name (Eigenname, nicht übersetzt), Sprache, Art, passende Schlagzeilen */
export const VIDEO_PRESETS: { id: string; show: string; lang: string; kind?: "live" | "youtube"; feed: string }[] = [
  { id: "tagesschau100", show: "tagesschau in 100 Sekunden", lang: "de", feed: "tagesschau" },
  { id: "tagesschau20", show: "tagesschau 20 Uhr", lang: "de", feed: "tagesschau" },
  { id: "tagesthemen", show: "tagesthemen", lang: "de", feed: "tagesschau" },
  { id: "tagesschau24", show: "tagesschau24", lang: "de", kind: "live", feed: "tagesschau" },
  { id: "heute", show: "ZDF heute 19 Uhr", lang: "de", feed: "zdf" },
  { id: "heutejournal", show: "ZDF heute journal", lang: "de", feed: "zdf" },
  { id: "logo", show: "ZDF logo!", lang: "de", feed: "zdf" },
  { id: "srf", show: "SRF Tagesschau", lang: "de", feed: "srf" },
  { id: "dw", show: "DW News", lang: "en", kind: "live", feed: "dw_en" },
  { id: "france24_en", show: "France 24 English", lang: "en", kind: "live", feed: "guardian" },
  { id: "abc_world", show: "ABC World News Tonight", lang: "en", kind: "youtube", feed: "abc_us" },
  { id: "bbc", show: "BBC News", lang: "en", kind: "youtube", feed: "bbc" },
  { id: "democracynow", show: "Democracy Now!", lang: "en", feed: "npr" },
  { id: "france24", show: "France 24", lang: "fr", kind: "live", feed: "rfi" },
  { id: "franceinfo", show: "franceinfo", lang: "fr", kind: "youtube", feed: "franceinfo" },
  { id: "nos", show: "NOS", lang: "nl", kind: "youtube", feed: "nos" },
  { id: "rtlnieuws", show: "RTL Nieuws", lang: "nl", kind: "youtube", feed: "nunl" },
  { id: "vrtnws", show: "VRT NWS", lang: "nl", kind: "youtube", feed: "vrtnws" },
];
/** Sendung für neue Seiten in der Sprache der Anzeige; undefined = tagesschau in 100 Sekunden */
export const defaultVideo = (): string | undefined => ({ en: "dw", fr: "france24", nl: "nos" })[lang() as string];

/** Quellen, wenn im Widget keine gewählt sind – passend zur Sprache der Anzeige (wie DEFAULT_FEEDS in news.py) */
const DEFAULT_FEEDS: Record<string, string[]> = {
  de: ["tagesschau", "ntv", "spiegel"],
  en: ["bbc", "guardian", "npr"],
  nl: ["nos", "nunl", "vrtnws"],
  fr: ["lemonde", "franceinfo", "rfi"],
};
export const defaultFeeds = (): string[] => DEFAULT_FEEDS[lang()] ?? DEFAULT_FEEDS.en;

const REFRESH_MS = 10 * 60e3;

/** Gleiche Feeds → eine gemeinsame Anfrage für alle Widgets; Ergebnis 10 min merken */
const cache = new Map<string, { at: number; items: NewsItem[]; pending?: Promise<NewsItem[]> }>();
const loadNews = (hass: Hass, feeds: string[], limit = 30): Promise<NewsItem[]> => {
  const key = `${limit}|${feeds.join("|")}`;
  const entry = cache.get(key);
  if (entry?.pending) return entry.pending;
  if (entry && Date.now() - entry.at < REFRESH_MS) return Promise.resolve(entry.items);
  const pending = hass
    .callWS<{ items?: NewsItem[] }>({ type: "ambiframe/news", feeds, limit })
    .then((r) => r.items ?? [])
    .catch(() => entry?.items ?? [])
    .then((items) => {
      // Bei Fehlern in einer Minute erneut versuchen, sonst in zehn
      cache.set(key, { at: items.length ? Date.now() : Date.now() - REFRESH_MS + 60e3, items });
      return items;
    });
  cache.set(key, { at: entry?.at ?? 0, items: entry?.items ?? [], pending });
  return pending;
};

/** Feeds eines Widgets: Text („tagesschau“) oder aus dem Editor-Listenfeld {value: …}; leer = Vorgabe */
const feedsOf = (feeds: unknown, fallback: string[]): string[] => {
  const f = (Array.isArray(feeds) ? feeds : []).map((x: unknown) => (typeof x === "string" ? x : (x as { value?: string })?.value)).filter((x): x is string => !!x);
  return f.length ? f : fallback;
};

const preload = (url: string): Promise<void> =>
  new Promise((resolve) => {
    if (!url) return resolve();
    const img = new Image();
    img.onload = img.onerror = () => resolve();
    img.src = url;
  });

/** Ken-Burns-Variante je Bild, stabil über die Adresse: Schwenk links/rechts, mal hinein-, mal herauszoomen */
export const kenBurnsVars = (url: string): string => {
  let h = 0;
  for (const c of url) h = (h * 31 + c.charCodeAt(0)) | 0;
  const v = Math.abs(h);
  const dir = v % 2 ? 1 : -1;
  const out = (v >> 1) % 3 === 0; // jedes dritte Bild zoomt heraus statt hinein
  const ox = [35, 50, 65][(v >> 3) % 3];
  return `--kb:${dir};--ox:${ox}%;--s0:${out ? 1.16 : 1.04};--s1:${out ? 1.04 : 1.16}`;
};

/**
 * Nachrichten. Optionen: feeds (Liste: tagesschau, ntv, spiegel oder RSS-Adressen), variant (hero | list | ticker),
 * interval (s, Wechsel im Großbild), max (Anzahl), label, speed (Laufband, px/s), qr (Großbild: QR-Code zum Artikel), interleave (Quellen mischen, jeder Durchlauf andere Meldungen),
 * tips/tips_every (Laufband: alle n Minuten ein Tipp zu Ambiframe), mute (Themen ausblenden), thumb/age (Laufband:
 * kleines Bild, „vor 12 min“), weave (gemischtes Band: Zeilen von Zuhause zwischen den Meldungen verteilt).
 */
class AfNews extends AfWidget {
  static properties = { ...AfWidget.properties, items: { state: true }, idx: { state: true }, lead: { attribute: false } };

  /** Laufband: Zeilen, die vor den Meldungen laufen (gemischtes Band: Laufband für Zuhause) */
  lead: TickerLine[] = [];

  static styles = [
    widgetStyles,
    srcIconStyle,
    css`
      :host {
        position: relative;
      }
      /* Großbild: Foto der Meldung, darüber Quelle, Schlagzeile und Anriss – Schrift immer hell */
      .hero {
        position: absolute;
        inset: 0;
        overflow: hidden;
        border-radius: var(--af-card-radius, 28px);
        background: #111;
        --af-ink: #fff;
        --af-ink-2: rgba(255, 255, 255, 0.8);
        --af-ink-3: rgba(255, 255, 255, 0.6);
        color: var(--af-ink);
      }
      /* Gesichter sitzen bei Pressefotos meist im oberen Drittel: Ausschnitt dort statt mittig, sonst halbe Köpfe */
      .img {
        position: absolute;
        inset: 0;
        background: #1a1a1a 50% 22% / cover no-repeat;
        transform-origin: var(--ox, 50%) 25%;
      }
      .img.cur {
        animation: news-in 1.4s var(--af-ease-soft, ease) backwards, drift var(--t, 16s) ease-in-out both;
      }
      @keyframes news-in {
        from {
          opacity: 0;
        }
      }
      /* Ken Burns: je Bild anders (Richtung über --kb), Zoom zum oberen Bildteil hin – der Kopf bleibt im Bild */
      @keyframes drift {
        from {
          transform: scale(var(--s0, 1.04)) translateX(calc(var(--kb, 1) * -1.5%));
        }
        to {
          transform: scale(var(--s1, 1.16)) translateX(calc(var(--kb, 1) * 1.5%));
        }
      }
      .grad {
        position: absolute;
        inset: 0;
        background: linear-gradient(to top, rgba(0, 0, 0, 0.86) 0%, rgba(0, 0, 0, 0.5) 34%, rgba(0, 0, 0, 0) 62%);
      }
      .txt {
        position: absolute;
        left: 44px;
        right: 44px;
        bottom: 40px;
        animation: text-in 1s var(--af-ease, ease) 0.3s backwards;
      }
      @keyframes text-in {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
      }
      .meta {
        font-size: calc(16px * var(--af-fs, 1));
        letter-spacing: var(--af-label-track, 0.12em);
        text-transform: var(--af-label-case, uppercase);
        color: var(--af-ink-3);
        font-weight: 500;
      }
      .meta b {
        color: #fff;
        font-weight: 600;
      }
      .title {
        font-size: 50px;
        line-height: 1.08;
        margin-top: 12px;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
        text-wrap: balance;
      }
      .sum {
        font-size: calc(20px * var(--af-fs, 1));
        line-height: 1.45;
        color: var(--af-ink-2);
        margin-top: 14px;
        max-width: 900px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      /* QR-Code zum Artikel: unten rechts, der Text macht Platz; in schmalen Kacheln oben links */
      .hero.code {
        container-type: size;
        --qr: clamp(112px, 22cqmin, 200px);
      }
      .qr {
        position: absolute;
        right: 44px;
        bottom: 40px;
        width: var(--qr);
        padding: 10px;
        box-sizing: border-box;
        border-radius: 12px;
        background: #fff;
        animation: news-in 1s var(--af-ease, ease) 0.3s backwards;
      }
      .qr svg {
        display: block;
        width: 100%;
      }
      .qr ~ .txt {
        right: calc(44px + var(--qr) + 32px);
      }
      @container (max-width: 640px) {
        .qr {
          right: auto;
          bottom: auto;
          left: 28px;
          top: 28px;
        }
        .qr ~ .txt {
          right: 44px;
        }
      }
      @container (max-width: 640px) and (max-height: 420px) {
        .qr {
          display: none;
        }
      }
      .dots {
        position: absolute;
        right: 44px;
        top: 34px;
        display: flex;
        gap: 6px;
      }
      .dots i {
        width: 6px;
        height: 6px;
        border-radius: 3px;
        background: rgba(255, 255, 255, 0.35);
        transition: width 0.6s var(--af-ease, ease), background 0.6s;
      }
      .dots i.on {
        width: 22px;
        background: #fff;
      }

      /* Liste */
      .rows {
        display: flex;
        flex-direction: column;
        gap: 18px;
        margin-top: 18px;
      }
      .row {
        display: flex;
        gap: 18px;
        align-items: center;
      }
      .thumb {
        width: 132px;
        height: 84px;
        flex: none;
        border-radius: 12px;
        background: var(--af-surface) center / cover no-repeat;
      }
      .rt {
        font-size: calc(20px * var(--af-fs, 1));
        line-height: 1.25;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .rm {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 4px;
      }

      /* Laufband */
      .tick {
        height: 100%;
        display: flex;
        align-items: center;
        overflow: hidden;
        -webkit-mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
        mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
      }
      .track {
        display: flex;
        white-space: nowrap;
        flex: none;
        will-change: transform;
        font-size: calc(21px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .track span {
        padding-right: 22px;
      }
      /* mehr Fläche zum Antippen, ohne dass sich etwas verschiebt */
      .track .story {
        padding-block: 10px;
        cursor: pointer;
      }
      .track b {
        color: var(--af-accent-text);
        font-weight: 500;
        margin-right: 10px;
      }
      .track .sep,
      .track small {
        color: var(--af-ink-3);
      }
      .track small {
        font-size: 0.88em;
        margin-left: 10px;
      }
      /* feste Maße: ein spät geladenes Bild verschiebt nichts */
      .track .pic {
        display: inline-block;
        width: 2.3em;
        height: 1.55em;
        margin-right: 10px;
        vertical-align: -0.46em;
        border-radius: 0.3em;
        background: var(--af-surface) 50% 25% / cover no-repeat;
      }
      /* Zeilen von Zuhause im gemischten Band: kräftiger als die Meldungen */
      .track .home {
        color: var(--af-ink);
        font-weight: 500;
      }
      .track .home .ic {
        color: var(--af-accent);
        margin-right: 8px;
      }
      /* wie im Laufband für Zuhause: Musik-Cover und Logo der Warnquelle */
      .track .home .tk-art,
      .track .home .tk-logo {
        display: inline-block;
        vertical-align: -0.3em;
        height: 1.3em;
        margin-right: 8px;
        border-radius: 0.2em;
      }
      .track .home .tk-art {
        width: 1.3em;
        background: var(--af-surface) center / cover no-repeat;
      }
      .track .home .tk-logo {
        width: auto;
        max-width: 2.6em;
        object-fit: contain;
      }
      /* Tipp zu Ambiframe: davor das Zeichen der Marke */
      .track .brand-mark {
        width: 1.5em;
        height: 1.5em;
        vertical-align: -0.42em;
        margin-right: 8px;
      }
      /* Warnungen (DWD, NINA) im gemischten Band: Warnfarbe, schwere fett */
      .track .home.warn,
      .track .home.bad,
      .track .home.warn .ic,
      .track .home.bad .ic {
        color: var(--af-alert);
      }
      .track .home.bad {
        font-weight: 700;
      }
      .track .home.tap {
        cursor: pointer;
      }
      .track .q {
        display: flex;
        align-items: center;
      }
      /* nacheinander: alte und neue Meldung liegen in derselben Zelle; der Rand hält den Text aus der weichen Kante heraus */
      .track.fade {
        flex: 1;
        min-width: 0;
        display: grid;
        grid-template-columns: 100%;
      }
      .track.fade .q {
        grid-area: 1 / 1;
        justify-self: center;
        padding: 0 5%;
      }
      .track.fade .q > span {
        padding-right: 0;
      }
      .track.fade .sep {
        display: none;
      }
      .calm {
        color: var(--af-ink-3);
        font-size: calc(18px * var(--af-fs, 1));
      }
      @media (prefers-reduced-motion: reduce) {
        .img.cur {
          animation: none;
        }
      }
    `,
  ];

  /** Tipp auf eine Zeile von Zuhause: das Display zeigt die Einzelheiten (statt das Dashboard zu öffnen) */
  private openDetail(e: Event, detail?: TickerDetail): void {
    if (!detail) return;
    e.stopPropagation(); // sonst erreicht derselbe Tipp die Bühne und schließt die Ansicht gleich wieder
    this.dispatchEvent(new CustomEvent("af-ticker", { detail, bubbles: true, composed: true }));
  }

  bigView(path: EventTarget[]): BigView | undefined {
    const items = this.current;
    if (this.variant === "ticker") {
      // nur auf einer Schlagzeile; sie kann noch durchs Band laufen, wenn die Auswahl schon weiter ist
      const title = (path as HTMLElement[]).find((el) => el.dataset?.title)?.dataset.title;
      const tapped = this.items.find((i) => i.title === title);
      if (!tapped) return undefined;
      const all = items.includes(tapped) ? items : [tapped, ...items];
      return { items: all.map((item) => ({ item })), index: all.indexOf(tapped) };
    }
    return items.length ? { items: items.map((item) => ({ item })), index: rowOf(path) ?? (this.variant === "hero" ? this.idx : 0) } : undefined;
  }

  private items: NewsItem[] = [];
  /** Meldungen sind da, aber alle ausgeblendet (options.mute) */
  private allMuted = false;
  private idx = 0;
  private prevImage = "";
  private prevTransform = "";
  private rotateTimer?: number;
  private refreshTimer?: number;
  private feedsKey = "";

  private get feeds(): string[] {
    return feedsOf(this.options.feeds, defaultFeeds());
  }

  private get variant(): string {
    return this.options.variant ?? "hero";
  }

  /** Quellen mischen: die Meldungen dieses Durchlaufs */
  private batch: NewsItem[] = [];
  private batchKey = "";

  private get shown(): Map<string, string> {
    const key = `${this.variant}|${this.feedsKey}`;
    if (!shownNews.has(key)) shownNews.set(key, new Map());
    return shownNews.get(key)!;
  }

  private markShown(items: NewsItem[]): void {
    for (const i of items) {
      this.shown.delete(i.title);
      this.shown.set(i.title, i.source);
    }
  }

  private nextBatch(): void {
    this.batch = mixed(this.pool, this.shown, this.max);
    // Das Großbild zählt erst, was wirklich zu sehen war – die Seite wechselt oft vor dem Ende
    if (this.variant !== "hero") this.markShown(this.batch);
  }

  private get max(): number {
    return Number(this.options.max ?? { hero: 8, list: 4 }[this.variant] ?? 12);
  }

  /** Großbild zeigt nur Meldungen mit Bild */
  private get pool(): NewsItem[] {
    const withImage = this.variant === "hero" ? this.items.filter((i) => i.image) : [];
    return withImage.length ? withImage : this.items;
  }

  /** Was gerade gezeigt wird */
  private get current(): NewsItem[] {
    return this.options.interleave ? this.batch : this.pool.slice(0, this.max);
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.refreshTimer = window.setInterval(() => void this.load(true), REFRESH_MS + 5e3);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.refreshTimer);
    clearTimeout(this.rotateTimer);
    // Seite ohne Laufband, bevor der Tipp ganz hereingelaufen ist (200 px Vorlauf + seine Breite): nicht verloren geben
    if (Date.now() - this.tipAt < (this.hold || 900 / Number(this.options.speed ?? 45)) * 1000) this.tips?.missedTip();
    this.lane.stop();
  }

  protected shouldUpdate(changed: PropertyValues): boolean {
    // Neue HA-Zustände betreffen die Nachrichten nicht
    return !(changed.size === 1 && changed.has("hass")) || !this.items.length;
  }

  protected willUpdate(changed: PropertyValues): void {
    if (this.options.tips && !this.tips) void import("../i18n-tips").then((m) => (this.tips = m), () => undefined);
    const key = this.feeds.join("|");
    if (this.hass && (key !== this.feedsKey || changed.has("options"))) {
      this.feedsKey = key;
      void this.load();
    }
  }

  private async load(refresh = false): Promise<void> {
    if (!this.hass) return;
    const mix = !!this.options.interleave;
    const { mute } = this.options;
    const items = await loadNews(this.hass, this.feeds, mix || mute ? 100 : 30);
    if (!items.length && this.items.length) return; // lieber alte Meldungen als gar keine
    this.items = unmuted(items, mute);
    this.allMuted = !!items.length && !this.items.length;
    if (this.allMuted) this.requestUpdate();
    if (mix) {
      // Großbild und Laufband spielen ihren Durchlauf zu Ende, die Liste zeigt beim Auffrischen neue Meldungen
      const key = `${this.variant}|${this.feedsKey}|${this.max}|${mute ?? ""}`;
      if (key !== this.batchKey || !this.batch.length || (this.variant === "list" && refresh)) {
        this.batchKey = key;
        this.idx = 0;
        this.nextBatch();
      }
    }
    if (this.idx >= this.current.length) this.idx = 0;
    if (this.variant === "hero") {
      this.markShown(this.current.slice(this.idx, this.idx + 1));
      this.schedule();
    }
  }

  private schedule(): void {
    clearTimeout(this.rotateTimer);
    const secs = Math.max(5, Number(this.options.interval ?? 14));
    this.rotateTimer = window.setTimeout(() => void this.advance(), secs * 1000);
  }

  /** Nächste Meldung: Bild erst laden, dann weich überblenden */
  private async advance(): Promise<void> {
    let list = this.current;
    if (list.length > 1) {
      const old = list[this.idx]?.image ?? "";
      const next = (this.idx + 1) % list.length;
      if (!next && this.options.interleave) {
        this.nextBatch();
        list = this.batch;
      }
      await preload(list[next].image);
      // Zoom und Schwenk des alten Bilds mitnehmen – sonst springt es beim Wechsel auf Anfang zurück
      const cur = this.renderRoot.querySelector<HTMLElement>(".img.cur");
      this.prevTransform = cur ? getComputedStyle(cur).transform : "";
      this.prevImage = old;
      this.idx = next;
      this.markShown([list[next]]);
    }
    this.schedule();
  }

  /** Laufband: fortlaufende Spur wie das Laufband für Zuhause – neue Schlagzeilen kommen hinter die laufende */
  private seen = new Set<string>();
  private lane = new TickerLane({
    find: () => {
      const band = this.renderRoot.querySelector<HTMLElement>(".tick");
      const lane = band?.querySelector<HTMLElement>(".lane");
      return band && lane ? { band, lane } : undefined;
    },
    next: () => {
      let entries = this.tickerEntries();
      // Durchlauf vorbei: andere Meldungen
      if (this.options.interleave && entries.length && entries.every((e) => this.seen.has(e.key))) {
        this.nextBatch();
        this.seen.clear();
        entries = this.tickerEntries();
      }
      if (!entries.length) return undefined;
      const tip = this.options.tips && this.seen.size ? this.tips?.dueTip(Number(this.options.tips_every) || 5) : undefined;
      if (tip) {
        const text = this.tips!.tipText(tip);
        this.tipAt = Date.now();
        return html`<span class="home tap" @click=${(e: Event) => this.openDetail(e, { title: t("Ambiframe-Tipp"), body: text })}>${brandMark(26)}${t("Ambiframe-Tipp: {text}", { text })}</span><span class="sep">•</span>`;
      }
      return nextInRound(entries, this.seen, (e) => e.key).tpl;
    },
    speed: () => Number(this.options.speed ?? 45),
    hold: () => this.hold,
    reset: () => this.seen.clear(),
  });

  /** Laufband nacheinander einblenden (options.flow): Sekunden je Meldung, 0 = läuft durch */
  private get hold(): number {
    return this.options.flow === "fade" ? Number(this.options.interval) || 8 : 0;
  }

  /** Tipps zu Ambiframe (options.tips) – Teilpaket, erst geladen, wenn sie an sind */
  private tips?: typeof import("../i18n-tips");
  private tipAt = 0;

  private tickerEntries() {
    // Platz in der Runde: gemischt gleichmäßig verteilt (weave) oder erst Zuhause, dann die Meldungen
    const at = <T>(list: T[], shift: number) => list.map((e, n) => ({ ...e, at: this.options.weave ? (n + shift) / list.length : shift }));
    const home = this.lead.map((l) => ({ key: `h|${tickerKey(l)}`, tpl: html`${tickerLineTpl(l, !!l.detail, (e) => this.openDetail(e, l.detail), "home")}<span class="sep">•</span>` }));
    const { thumb, age } = this.options;
    const news = this.current.map((i) => ({ key: `n|${i.title}`, tpl: html`<span class="story" data-title=${i.title}>${thumb && i.image ? html`<i class="pic" style="background-image:url(${JSON.stringify(i.image)})"></i>` : nothing}<b>${srcIcon(i)}${i.source}</b>${i.title}${age && i.published ? html`<small>${ago(i.published)}</small>` : nothing}</span><span class="sep">•</span>` }));
    return [...at(home, 0), ...at(news, 0.5)].sort((a, b) => a.at - b.at);
  }

  protected updated(): void {
    if (this.renderRoot.querySelector(".lane")) this.lane.start();
  }


  render() {
    const variant = this.variant;
    if (!this.items.length && !(variant === "ticker" && this.lead.length)) {
      return html`<div class="calm">${this.options.empty_text ?? (this.allMuted ? t("Alle Meldungen ausgeblendet") : t("Nachrichten werden geladen …"))}</div>`;
    }
    if (variant === "ticker") {
      // Laufband nur, wo es flüssig ist: nicht im Videostream, am Fernseher (ohne eigene Einstellung) nur nacheinander
      if (!tickerAllowed(this.ctx, this.options.flow)) return nothing;
      if (this.hold) return html`<div class="tick"><div class="track lane fade"></div></div>`;
      // bei „weniger Bewegung“ steht die Liste still, sonst füllt TickerLane die Spur
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return html`<div class="tick"><div class="track">${this.tickerEntries().map((e) => e.tpl)}</div></div>`;
      return html`<div class="tick"><div class="track lane"></div></div>`;
    }
    if (variant === "list") {
      const list = this.current;
      return html`${this.options.label === false ? nothing : html`<div class="label">${this.options.label ?? t("Nachrichten")}</div>`}
        <div class="rows">
          ${list.map(
            (i, n) => html`<div class="row" data-n=${n}>
              ${i.image ? html`<div class="thumb" style="background-image:${cssUrl(i.image)}"></div>` : nothing}
              <div>
                <div class="rt">${i.title}</div>
                <div class="rm">${srcIcon(i)}${i.source}${i.published ? ` · ${ago(i.published)}` : ""}</div>
              </div>
            </div>`,
          )}
        </div>`;
    }
    const list = this.current;
    const item = list[this.idx] ?? list[0];
    const secs = Math.max(5, Number(this.options.interval ?? 14));
    const code = !!this.options.qr && /^https?:\/\//.test(item.link);
    return html`<div class="hero ${code ? "code" : ""}">
      ${this.prevImage ? html`<div class="img" style="background-image:${cssUrl(this.prevImage)};${kenBurnsVars(this.prevImage)};transform:${this.prevTransform || "none"}"></div>` : nothing}
      ${item.image ? keyed(item.image, html`<div class="img cur" style="background-image:${cssUrl(item.image)};--t:${secs + 2}s;${kenBurnsVars(item.image)}"></div>`) : nothing}
      <div class="grad"></div>
      ${keyed(
        item.title,
        html`${code ? html`<div class="qr">${qrSvg(item.link)}</div>` : nothing}<div class="txt">
          <div class="meta"><b>${srcIcon(item)}${item.source}</b>${item.published ? ` · ${ago(item.published)}` : ""}</div>
          <div class="title display">${item.title}</div>
          ${item.summary ? html`<div class="sum">${item.summary}</div>` : nothing}
        </div>`,
      )}
      ${list.length > 1 ? html`<div class="dots">${list.map((_, i) => html`<i class=${i === this.idx ? "on" : ""}></i>`)}</div>` : nothing}
    </div>`;
  }
}

define("af-news", AfNews);

/* ───────────────────────── Video-Nachrichten ───────────────────────── */

export interface NewsVideo {
  /** file = Videodatei (auch ohne Angabe), live = Livestream, youtube = Player mit ids */
  kind?: "file" | "live" | "youtube";
  ids?: string[];
  /** Name der Sendung oder des Kanals */
  name?: string;
  title: string;
  url: string;
  poster?: string;
  duration?: number;
  /** Zeitpunkt der Ausgabe „2026-11-21T04:55“ */
  edition?: string;
}

/**
 * Video-Nachrichten: die neueste Ausgabe einer Sendung, ein Livestream oder YouTube – stumm, in Dauerschleife –, daneben oder
 * darunter die aktuellen Schlagzeilen. Optionen: source (VIDEO_PRESETS, leer = tagesschau100, own = eigene Adresse in address),
 * headlines (false = ohne), layout (side | below), feeds (leer = passend zur Sendung), max, label. Auf E-Ink nur das Vorschaubild.
 */
class AfNewsVideo extends AfWidget {
  static properties = { ...AfWidget.properties, video: { state: true }, items: { state: true } };

  static styles = [
    widgetStyles,
    srcIconStyle,
    css`
      :host {
        container-type: inline-size;
      }
      /* Ältere Browser (Safari) halten „fixed“ in einem Container fest – dann füllte das Video nur die Kachel */
      :host([full]) {
        container-type: normal;
      }
      .wrap {
        display: grid;
        grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
        gap: 28px;
        height: 100%;
        align-items: center;
      }
      .wrap.below,
      .wrap.only {
        grid-template-columns: 1fr;
        align-content: center;
      }
      /* das Video nimmt den Platz, den Überschrift und Schlagzeilen übrig lassen */
      :host([below]) {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .wrap.below {
        flex: 1;
        min-height: 0;
        grid-template-rows: minmax(0, 1fr) auto;
      }
      .wrap.below .screen {
        aspect-ratio: auto;
        height: 100%;
      }
      @container (max-width: 640px) {
        .wrap {
          grid-template-columns: 1fr;
        }
      }
      .screen {
        position: relative;
        aspect-ratio: 16 / 9;
        max-height: 100%;
        border-radius: var(--af-card-radius, 24px);
        display: grid;
        place-content: center;
        container-type: size;
      }
      /* Bild und Ausgabe-Zeit teilen sich eine Zelle: Die Zeit sitzt immer auf dem Bild, auch wenn ringsum Platz bleibt */
      .screen > * {
        grid-area: 1 / 1;
      }
      .wrap.below .screen {
        justify-content: start;
      }
      /* Originalformat der Quelle, nichts abschneiden: so groß wie möglich im Seitenverhältnis des Videos
         (--ar aus den Metadaten, bis dahin 16:9) – die Ecken runden das Bild selbst, keine leere Kastenfläche */
      video,
      .screen img {
        display: block;
        width: min(100cqw, calc(100cqh * var(--ar, 1.7778)));
        height: min(100cqh, calc(100cqw / var(--ar, 1.7778)));
        object-fit: contain;
        border-radius: var(--af-card-radius, 24px);
      }
      /* Livestreams haben kein Vorschaubild: bis sie laufen, eine ruhige Fläche statt einer Lücke */
      video:not([poster]) {
        background: color-mix(in srgb, var(--af-ink) 7%, transparent);
      }
      .screen af-youtube {
        width: min(100cqw, calc(100cqh * 1.7778));
        height: min(100cqh, calc(100cqw / 1.7778));
        border-radius: var(--af-card-radius, 24px);
      }
      /* Bildschirmfüllend: über das Raster hinaus bis an die Ränder der Anzeige. Die Bühne ist transformiert,
         daher bezieht sich „fixed“ auf sie – nicht auf das Browserfenster. */
      .screen.full {
        position: fixed;
        inset: 0;
        aspect-ratio: auto;
        max-height: none;
        border-radius: 0;
        /* freie Ränder zeigen den Hintergrund des Stils statt der Karten dahinter */
        background-color: var(--af-bg);
        background-image: var(--af-bg-art, none);
        background-size: var(--af-bg-size, auto);
      }
      .screen.full video,
      .screen.full af-youtube,
      .screen.full img {
        border-radius: 0;
      }
      .edition {
        position: relative;
        place-self: end start;
        margin: 0 0 12px 14px;
        padding: 5px 12px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.55);
        color: #fff;
        font-size: calc(15px * var(--af-fs, 1));
      }
      .screen.full .edition {
        margin: 0 0 48px 48px;
      }
      .rows {
        display: flex;
        flex-direction: column;
        gap: 16px;
        min-width: 0;
      }
      .rt {
        font-size: calc(20px * var(--af-fs, 1));
        line-height: 1.25;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .rm {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 4px;
      }
      .calm {
        color: var(--af-ink-3);
        font-size: calc(18px * var(--af-fs, 1));
      }
    `,
  ];

  video?: NewsVideo | null;
  items: NewsItem[] = [];
  private timer?: number;
  private again?: number;
  private aliveAt = 0;
  /** Zählt Neustarts nach einem Abriss – neue Zahl = neues <video> */
  private attempt = 0;

  connectedCallback(): void {
    super.connectedCallback();
    // neue Ausgaben erscheinen mehrmals am Tag – alle 10 min nachsehen (der Server merkt sie sich ebenso lange)
    this.timer = window.setInterval(() => void this.refresh(), REFRESH_MS);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.timer);
    clearTimeout(this.again);
  }

  private get preset() {
    return VIDEO_PRESETS.find((p) => p.id === (this.options.source ?? "tagesschau100"));
  }

  /** Überschrift: eigene, sonst der Name der Sendung */
  private get name(): string {
    const p = this.preset;
    return !p ? this.video?.name ?? "" : p.id === "tagesschau100" ? t("tagesschau in 100 Sekunden") : p.show;
  }

  /** Schlagzeile angetippt: lesen – sonst das Video mit Ton */
  bigView(path: EventTarget[]): BigView | undefined {
    const row = rowOf(path);
    if (row !== undefined) return { type: "news", items: this.items.slice(0, Number(this.options.max ?? 5)).map((item) => ({ item })), index: row };
    return this.video?.url || this.video?.ids?.length ? { items: [{ video: this.video, name: this.name }], index: 0 } : undefined;
  }

  protected firstUpdated(): void {
    void this.refresh();
  }

  /** Video zu Ende (oder nicht abspielbar): die Anzeige darf zur nächsten Seite – nur mit „Weiter erst nach dem Video“ */
  private done = (): void => {
    this.dispatchEvent(new CustomEvent("af-video-end", { bubbles: true, composed: true }));
  };

  /** Lange Sendung: dort weiter, wo sie beim letzten Mal aufgehört hat */
  private onMeta = (e: Event): void => {
    videoRatio(e);
    const v = e.target as HTMLVideoElement;
    const at = spotOf(v.src);
    if (at && at < v.duration) v.currentTime = at;
  };

  /** Läuft das Video noch? Dann wartet die Seite weiter auf sein Ende, auch bei einer ganzen Sendung */
  private onTime = (e: Event): void => {
    const v = e.target as ScreenVideo;
    if (v instanceof HTMLVideoElement) keepSpot(v.src, v.currentTime, v.duration);
    if (!this.options.until_end || endless(v.duration) || Date.now() - this.aliveAt < 10e3) return;
    this.aliveAt = Date.now();
    this.dispatchEvent(new CustomEvent("af-video-alive", { bubbles: true, composed: true }));
  };

  /** Livestream abgerissen oder Adresse kurz weg: gleich weiterblättern und in einer halben Minute neu versuchen */
  private onError = (): void => {
    if (this.options.until_end) this.done();
    clearTimeout(this.again);
    this.again = window.setTimeout(() => {
      this.attempt++;
      this.requestUpdate();
    }, 30e3);
  };

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    this.toggleAttribute("below", this.options.layout === "below" && this.options.headlines !== false);
    this.toggleAttribute("full", this.options.layout === "fullscreen");
    if (changed.has("options") && changed.get("options") !== undefined) void this.refresh();
    // Verweigert das Gerät das automatische Abspielen, käme nie ein Ende – dann gleich weiter statt zu warten
    const video = this.renderRoot.querySelector("video");
    if (video && this.options.until_end && video.dataset.tried !== video.src) {
      video.dataset.tried = video.src;
      void video.play?.()?.catch?.(() => this.done());
    }
  }

  private async refresh(): Promise<void> {
    if (!this.hass) return;
    const { source: chosen, address } = this.options;
    const source = chosen === "own" ? String(address ?? "").trim() : String(chosen ?? "tagesschau100");
    const res = source ? await this.hass.callWS<{ video?: NewsVideo | null }>({ type: "ambiframe/news_video", source }).catch(() => undefined) : { video: null };
    if (chosen !== this.options.source || address !== this.options.address) return; // inzwischen umgestellt
    if (res) this.video = res.video ?? null;
    if (this.options.headlines !== false) this.items = await loadNews(this.hass, feedsOf(this.options.feeds, this.preset ? [this.preset.feed] : defaultFeeds()));
  }

  render() {
    const v = this.video;
    const title = this.options.label ?? this.name;
    const label = this.options.label === false || !title ? nothing : html`<div class="label">${title}</div>`;
    if (v === undefined) return html`${label}<div class="calm">${t("Nachrichten werden geladen …")}</div>`;
    const edition = editionTime(v?.edition);
    const still = !!this.ctx?.still;
    const full = this.options.layout === "fullscreen";
    const untilEnd = !!this.options.until_end;
    const poster = v?.poster || (v?.ids?.length ? `https://i.ytimg.com/vi/${v.ids[0]}/hqdefault.jpg` : "");
    // stumm und in Schleife: so spielen iPad, Android und Fully ohne Antippen ab; neue Ausgabe = neue Adresse = neu laden
    const player = (v: NewsVideo) =>
      still
        ? poster
          ? html`<img src=${poster} alt="" />`
          : html`<div class="calm">${v.title || this.name}</div>`
        : v.ids?.length
          ? html`<af-youtube .ids=${v.ids} ?loop=${!untilEnd} @timeupdate=${this.onTime} @ended=${this.done} @error=${untilEnd ? this.done : nothing}></af-youtube>`
          : !v.url
            ? poster
              ? html`<img src=${poster} alt="" />`
              : nothing
            : keyed(
                `${v.url}#${this.attempt}`,
                html`<video src=${v.url} poster=${poster || nothing} muted autoplay ?loop=${!untilEnd} playsinline preload="auto" disablepictureinpicture @loadedmetadata=${this.onMeta} @timeupdate=${this.onTime} @ended=${this.done} @error=${this.onError}></video>`,
              );
    // Über dem Player von YouTube steht nichts – das verlangen dessen Regeln
    const when = !v || v.ids?.length ? "" : v.kind === "live" ? t("Live") : edition && t("Ausgabe {time}", { time: edition });
    const screen = v
      ? html`<div class="screen ${full ? "full" : ""}">${player(v)}${when ? html`<span class="edition">${when}</span>` : nothing}</div>`
      : html`<div class="calm">${this.options.source === "own" && !this.options.address ? t("Trag im Studio eine Video-Adresse ein") : t("Gerade keine Ausgabe abrufbar")}</div>`;
    const showList = this.options.headlines !== false && !full;
    const list = this.items.slice(0, Number(this.options.max ?? 5));
    return html`${full ? nothing : label}<div class="wrap ${showList ? (this.options.layout === "below" ? "below" : "") : "only"}">
      ${screen}
      ${showList
        ? html`<div class="rows">
            ${list.map((i, n) => html`<div data-n=${n}><div class="rt">${i.title}</div><div class="rm">${srcIcon(i)}${i.source}${i.published ? ` · ${ago(i.published)}` : ""}</div></div>`)}
          </div>`
        : nothing}
    </div>`;
  }
}

define("af-newsvideo", AfNewsVideo);
