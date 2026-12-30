// Gemeinsame Datenquellen eines Displays: Wettervorhersagen und Fotos
import type { Quiz } from "./display/photo-quiz";
import type { AmbientSettings } from "./display/ambient";
import { isScene } from "./display/photo-scenes";
import { keepLive } from "./live";
import type { Motion } from "./styles";
import type { Hass, PageConfig, Photo, AmbiframeConfig, PlaceholderSource } from "./types";

export type ForecastType = "hourly" | "daily";

export interface Forecast {
  datetime: string;
  condition?: string;
  temperature?: number;
  templow?: number;
  precipitation_probability?: number;
}

/** Eine Abo-Verbindung pro Wetter-Entität und Typ, geteilt von allen Widgets eines Displays. */
export class ForecastStore extends EventTarget {
  private data = new Map<string, Forecast[]>();
  private subs = new Map<string, () => void>();
  private hass?: Hass;

  setHass(hass: Hass | undefined): void {
    this.hass = hass;
  }

  get(entity: string | undefined, type: ForecastType): Forecast[] | undefined {
    if (!entity) return undefined;
    const key = `${entity}|${type}`;
    if (!this.subs.has(key) && this.hass) {
      const stop = keepLive<{ forecast?: Forecast[] }>(
        this.hass,
        (msg) => {
          this.data.set(key, msg.forecast ?? []);
          this.dispatchEvent(new Event("change"));
        },
        { type: "weather/subscribe_forecast", entity_id: entity, forecast_type: type },
      );
      this.subs.set(key, stop);
    }
    return this.data.get(key);
  }

  /** Display ist weg: abbestellen – fragt danach noch eine Kachel, abonniert get() neu */
  dispose(): void {
    for (const stop of this.subs.values()) stop();
    this.subs.clear();
  }
}

interface PhotoItem extends Omit<Photo, "url" | "more" | "pair" | "fit"> {
  url?: string;
  mediaId?: string;
}

/** gleichbleibender Schlüssel: Kennung der Quelle, sonst die Adresse – signierte ändern nur ihre Parameter */
export const photoKey = (i: Pick<PhotoItem, "id" | "mediaId" | "url">): string => i.id ?? i.mediaId ?? (i.url ?? "").split("?")[0];

const shuffle = <T>(list: T[]): T[] => {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
};

const RELOAD_MS = 6 * 3600e3;

/** Gewählte Platzhalter-Quelle; ältere Konfigurationen kennen nur Bing an/aus */
export const placeholderOf = (cfg: Partial<AmbiframeConfig["photos"]>): PlaceholderSource =>
  cfg.placeholder ?? (cfg.bing === false ? "none" : "bing");

/** Fotos aus einer HA-Medienquelle, iCloud- und Google-Alben; ersatzweise Platzhalter-Bilder. */
/** Bilderrahmen „gemischt“: wie viele Fotos als Nächstes (1–4) – nie zweimal hintereinander gleich viele */
export const mixCount = (last?: number, rnd = Math.random()): number => {
  const pool = [1, 2, 3, 4].filter((n) => n !== last);
  return pool[Math.floor(rnd * pool.length)];
};

/** Rahmen „gemischt“: full = randlos (mehrere Fotos ohne Rahmen), mat = Passepartout, sonst eine Rahmenart */
export type PhotoLook = NonNullable<Photo["look"]>;
/** Welcher Rahmen als Nächstes – nie zweimal hintereinander derselbe; bei der Anordnung Passepartout nie randlos */
export const mixFrame = (layout?: string, last?: PhotoLook, rnd = Math.random()): PhotoLook => {
  const pool = (["full", "mat", "black", "wood", "polaroid"] as const).filter((l) => l !== last && !(l === "full" && layout === "mat"));
  return pool[Math.floor(rnd * pool.length)];
};
/** Hintergrund mit der gerade gewürfelten Anordnung und dem Rahmen; ein einzelnes gerahmtes Foto bekommt seinen Platz wie beim Passepartout */
export const dressed = (raw: PageConfig["background"], photo?: Photo | null): PageConfig["background"] => {
  // Ein Rätsel-Foto füllt immer das ganze Display
  if (photo?.quiz) return { ...raw, layout: undefined, frame: undefined };
  const bg = raw.layout === "mix" ? { ...raw, layout: photo?.layout } : raw;
  if (bg.frame !== "mix" || isScene(bg.layout)) return bg;
  const look = photo?.look ?? "mat";
  const many = !!photo?.more?.length;
  return { ...bg, layout: !many && look !== "full" ? "mat" : bg.layout, frame: look === "full" ? undefined : look === "mat" ? (many ? "white" : undefined) : look };
};

export class PhotoProvider {
  private items: PhotoItem[] = [];
  private index = -1;
  private loading?: Promise<void>;
  private loadedAt = 0;
  /** So lange gilt die geladene Liste */
  private validMs = 0;
  /** in dieser Runde schon gezeigt */
  private seen = new Set<string>();
  /** „nie wieder zeigen“ (gemeinsam für alle Displays, liegt in Home Assistant) */
  private hidden = new Set<string>();

  constructor(
    private readonly getHass: () => Hass | undefined,
    private readonly getConfig: () => AmbiframeConfig["photos"] | undefined,
    /** Aufnahmedaten der Dateien nur lesen lassen, wenn eine Seite sie braucht */
    private readonly wantsInfo: () => boolean = () => false,
  ) {}

  /** forget: Quellen geändert – bei einem Fehler nicht die Fotos der alten weiterzeigen */
  reload(forget = false): void {
    this.loading = undefined;
    if (forget) this.items = [];
  }

  /** Sofort aus der Runde nehmen, ohne das Album neu zu laden; on = false: beim nächsten Foto wieder dabei */
  hide(id: string, on: boolean): void {
    if (!on) {
      this.hidden.delete(id);
      return this.reload();
    }
    this.hidden.add(id);
    const gone = (i: PhotoItem) => photoKey(i) === id;
    this.index -= this.items.slice(0, this.index + 1).filter(gone).length;
    this.items = this.items.filter((i) => !gone(i));
    if (!this.items.length) this.reload(); // war das letzte: dann Platzhalter
  }

  private async load(): Promise<void> {
    const hass = this.getHass();
    const cfg = this.getConfig();
    if (!hass || !cfg) return;
    this.loadedAt = Date.now();
    // iCloud-Adressen laufen nach etwa 15 Minuten ab – dann alle 5 Minuten neu holen
    this.validMs = cfg.icloud ? 5 * 60e3 : RELOAD_MS;
    let failed = false;
    /** Fotos einer Quelle; leer oder Fehler (HA startet noch, Album nicht erreichbar): andere Quellen reichen, bald neu versuchen */
    const fetch = async (msg: Record<string, unknown>): Promise<Photo[]> => {
      try {
        const list = [...(await hass.callWS<Photo[]>(msg))];
        if (!list.length) this.validMs = Math.min(this.validMs, 5 * 60e3);
        return list;
      } catch {
        failed = true;
        return [];
      }
    };
    // nicht erreichbar oder altes Home Assistant: beim bisherigen Stand bleiben, statt Ausgeblendetes zu zeigen
    const hidden = hass.callWS<string[]>({ type: "ambiframe/photos/hidden" }).then((ids) => void (this.hidden = new Set(ids))).catch(() => undefined);
    let items: PhotoItem[] = [];
    if (cfg.folder) {
      try {
        const res = await hass.callWS<{ children?: { media_content_id: string; media_class: string; title: string }[] }>({
          type: "media_source/browse_media",
          media_content_id: cfg.folder,
        });
        const info = this.wantsInfo()
          ? await hass.callWS<Record<string, Partial<PhotoItem>>>({ type: "ambiframe/photos/folder", folder: cfg.folder }).catch(() => ({}) as Record<string, Partial<PhotoItem>>)
          : {};
        items = (res.children ?? [])
          .filter((c) => c.media_class === "image" || /\.(jpe?g|png|webp|avif)$/i.test(c.title))
          .map((c) => ({ mediaId: c.media_content_id, credit: "", title: c.title }))
          .map(({ title, ...item }) => ({ ...item, ...info[title] }));
      } catch {
        failed = true; // Ordner existiert (noch) nicht – dann Bing
      }
    }
    if (cfg.icloud) items = [...items, ...(await fetch({ type: "ambiframe/photos/icloud", url: cfg.icloud }))];
    if (cfg.google) items = [...items, ...(await fetch({ type: "ambiframe/photos/google", url: cfg.google }))];
    await hidden;
    items = items.filter((i) => !this.hidden.has(photoKey(i)));
    // Platzhalter: als Ersatz, wenn nichts Eigenes da ist – oder untergemischt
    const source = placeholderOf(cfg);
    if (source !== "none" && (!items.length || (cfg.placeholder_mix ?? cfg.bing_mix)))
      items = [...items, ...(await fetch({ type: "ambiframe/photos/placeholder", source })).map((p) => ({ id: p.url, url: p.url, credit: p.credit })).filter((p) => !this.hidden.has(p.id))];
    if (failed) this.validMs = 60e3;
    if (failed && !items.length) return; // lieber die bisherigen Fotos als keine
    // erst die in dieser Runde noch nicht gezeigten – Neuladen (iCloud alle 5 min) beginnt keinen neuen Durchlauf
    const fresh = items.filter((i) => !this.seen.has(photoKey(i)));
    if (!fresh.length) this.seen.clear();
    this.items = fresh.length ? [...shuffle(fresh), ...shuffle(items.filter((i) => this.seen.has(photoKey(i))))] : shuffle(items);
    this.index = -1;
  }

  private async ready(): Promise<void> {
    if (!this.loading || Date.now() - this.loadedAt > this.validMs) this.loading = this.load();
    await this.loading;
  }

  async next(): Promise<Photo | null> {
    await this.ready();
    if (!this.items.length) return null;
    this.index = (this.index + 1) % this.items.length;
    return this.resolve(this.items[this.index]);
  }

  /**
   * collage: zwei bis vier Fotos (n, sonst gewürfelt) – das nächste und was am selben Tag und Ort entstand, aufgefüllt mit den
   * folgenden. row: drei hochkant (auf Hochkant-Displays quer), am liebsten
   * vom selben Tag. Kennt keine Quelle ein Datum (Platzhalter), einfach die nächsten drei. day: für „Eine Geschichte“ – mindestens drei
   * Fotos von einem Tag und Ort, gibt es das nicht, wie collage. null = gerade nichts Passendes.
   */
  async group(kind: "collage" | "row" | "day", portrait: boolean, n = 2 + Math.floor(Math.random() * 3)): Promise<Photo[] | null> {
    await this.ready();
    const queue = [...this.items.slice(this.index + 1), ...this.items.slice(0, this.index + 1)];
    const bucket = (i: PhotoItem) => `${i.taken}|${i.place ?? ""}`;
    let picked: PhotoItem[] = [];
    if (kind === "day") {
      const lead = queue.find((i) => i.taken && queue.filter((x) => bucket(x) === bucket(i)).length > 2);
      if (lead) picked = queue.filter((i) => bucket(i) === bucket(lead)).slice(0, n);
    }
    if (kind !== "row" && !picked.length && queue.length) {
      const [first, ...rest] = queue;
      const mates = first.taken ? rest.filter((i) => bucket(i) === bucket(first)) : [];
      picked = [first, ...mates, ...rest.filter((i) => !mates.includes(i))].slice(0, n);
    } else if (kind === "row") {
      const fits = queue.filter((i) => i.w && i.h && (portrait ? i.w > i.h * 1.1 : i.h > i.w * 1.1));
      const first = fits[0];
      if (fits.length >= 3) picked = [first, ...fits.slice(1).sort((a, b) => Number(bucket(b) === bucket(first)) - Number(bucket(a) === bucket(first)))].slice(0, 3);
    }
    if (!picked.length) {
      if (!queue.some((i) => i.taken)) picked = queue.slice(0, 3);
      else {
        const same = (i: PhotoItem) => queue.filter((x) => x.taken && bucket(x) === bucket(i));
        const first = queue.find((i) => i.taken && same(i).length > 1);
        if (first) picked = same(first).slice(0, 3);
      }
    }
    if (picked.length < 2) return null;
    // Gezeigte ans Ende, damit sie nicht gleich noch einmal einzeln kommen
    this.items = [...queue.filter((i) => !picked.includes(i)), ...picked];
    this.index = -1;
    const photos = (await Promise.all(picked.map((i) => this.resolve(i)))).filter((p): p is Photo => !!p);
    // eines ohne Adresse fällt weg; die Dreierreihe braucht alle drei
    return photos.length === picked.length || (kind !== "row" && photos.length > 1) ? photos : null;
  }

  /** Foto-Rätsel: ein Foto mit Jahr (oder Ort) und bis zu vier Antworten aus dem eigenen Album; null = zu wenig Auswahl */
  async quiz(kind: "year" | "place" | "mix", secs = 12): Promise<Photo | null> {
    await this.ready();
    const value = (i: PhotoItem, k: Quiz["kind"]) => (k === "year" ? i.taken?.slice(0, 4) : i.place);
    const queue = [...this.items.slice(this.index + 1), ...this.items.slice(0, this.index + 1)];
    for (const k of kind === "mix" ? shuffle<Quiz["kind"]>(["year", "place"]) : [kind]) {
      const all = [...new Set(queue.flatMap((i) => value(i, k) || []))];
      const item = all.length > 2 ? queue.find((i) => value(i, k)) : undefined;
      if (!item) continue;
      const answer = value(item, k)!;
      const options = [answer, ...shuffle(all.filter((x) => x !== answer)).slice(0, 3)];
      this.items = [...queue.filter((i) => i !== item), item];
      this.index = -1;
      const photo = await this.resolve(item);
      return photo && { ...photo, quiz: { kind: k, answer, options: k === "year" ? options.sort() : shuffle(options), secs } };
    }
    return null;
  }

  private async resolve(item: PhotoItem): Promise<Photo | null> {
    this.seen.add(photoKey(item));
    const { mediaId: _id, url, ...info } = item;
    const photo = { ...info, id: photoKey(item), credit: this.getConfig()?.credit ? item.credit : "" };
    if (url) return { ...photo, url };
    const hass = this.getHass();
    if (!hass || !item.mediaId) return null;
    try {
      const res = await hass.callWS<{ url: string }>({ type: "media_source/resolve_media", media_content_id: item.mediaId, expires: 3600 });
      return { ...photo, url: res.url };
    } catch {
      return null;
    }
  }
}

/** Bild vorladen, damit Überblendungen nie ein leeres Feld zeigen. */
export interface CalEvent {
  start: string;
  end: string;
  summary: string;
  location?: string;
  calendar: string;
}

const EVENTS_MS = 10 * 60e3;
/** Termine mehrerer Kalender – gemeinsamer Zwischenspeicher für Tagesvorschau, Infozeile & Co.; nicht erreichbar: letzter Stand, nach einer Minute wieder */
const eventCache = new Map<string, { at: number; events: CalEvent[]; pending?: Promise<CalEvent[]> }>();
export const loadEvents = (hass: Hass, calendars: string[], days = 2): Promise<CalEvent[]> => {
  const key = `${[...calendars].sort().join(",")}|${days}`;
  const hit = eventCache.get(key);
  if (hit?.pending) return hit.pending;
  if (hit && Date.now() - hit.at < EVENTS_MS) return Promise.resolve(hit.events);
  const keep = (at: number, events: CalEvent[]) => (eventCache.set(key, { at, events }), events);
  const pending = hass
    .callWS<{ response: Record<string, { events: Omit<CalEvent, "calendar">[] }> }>({
      type: "call_service",
      domain: "calendar",
      service: "get_events",
      target: { entity_id: calendars },
      service_data: { duration: { days } },
      return_response: true,
    })
    .then((res) =>
      keep(
        Date.now(),
        Object.entries(res.response ?? {})
          .flatMap(([calendar, r]) => r.events.map((e) => ({ ...e, calendar })))
          .sort((x, y) => new Date(x.start).getTime() - new Date(y.start).getTime()),
      ),
    )
    .catch(() => keep(Date.now() - EVENTS_MS + 60e3, hit?.events ?? []));
  eventCache.set(key, { at: hit?.at ?? 0, events: hit?.events ?? [], pending });
  return pending;
};

/** Ganztägig, wenn ohne Uhrzeit („2026-10-17“) */
export const isAllDay = (e: CalEvent): boolean => !e.start.includes("T");

/** Hochkant: deutlich höher als breit */
export const tallPhoto = (s: { w: number; h: number }): boolean => s.h > s.w * 1.1;

/** Lädt ein Bild vor; liefert seine Größe oder null, wenn es nicht lädt */
export const preload = (url: string): Promise<{ w: number; h: number } | null> =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve({ w: img.naturalWidth, h: img.naturalHeight });
    img.onerror = () => resolve(null);
    img.src = url;
  });

/** Was jedes Widget über sein Display wissen darf. */
export interface DisplayContext {
  forecasts: ForecastStore;
  config: AmbiframeConfig;
  preview: boolean;
  /** Hintergrund-Animation laut Design/Stil – eine Seite kann sie überschreiben */
  ambient: AmbientSettings;
  /** schwaches Gerät oder Videostream: Hintergrund mit nur einem Licht */
  lite?: boolean;
  /** Grafik schonen: Hintergrund und Pulse stehen still (display.lite oder gemessen, siehe display/smooth.ts) */
  saver?: boolean;
  /** Display, auf dem gerade angezeigt wird (für Bedingungen „nur auf Display“) */
  displayId?: string;
  /** false: kein Nachrichten-Laufband (Videostream, Fernseher oder abgeschaltet) */
  ticker?: boolean;
  /** Nachrichten dürfen wenigstens nacheinander einblenden (auch am Fernseher; nicht im Videostream, auf E-Ink oder abgeschaltet) */
  tickerFade?: boolean;
  /** Stil zeigt Widgets als Kacheln (Kacheln, Tonal, Cockpit) */
  tiles?: boolean;
  /** Stil zeigt Uhr und Abfahrten als Fallblatt */
  flap?: boolean;
  /** Kleine Vorschau: keine Hintergrund-Animationen, auch nicht die einer Seite */
  still?: boolean;
  /** Abstand zwischen den Kacheln in px (Raster: 16) */
  gap?: number;
  /** Stil des Displays (für die passende Bewegung von Zahlen und Balken) */
  theme?: string;
  /** Zeitreise: dieser Augenblick gilt statt jetzt (ms) */
  at?: number;
  /** Bewegung dieser Seite (setzt af-page) – fehlt = aus dem Design */
  motion?: Motion;
  /** performance.now(), ab dem sich Zahlen bewegen dürfen (Seitenwechsel weitgehend eingeblendet) */
  motionAt?: number;
  /** Gäste- oder Kinder-Modus: Kacheln, die selbst wählen, zeigen nichts Privates */
  discreet?: boolean;
  /** Fenster, die eine Räume-Kachel derselben Seite schon nennt */
  told?: string[];
  /** Fernansicht: Kachel zeigt nur ihre Hauptaussage */
  far?: boolean;
  /** Widget bleibt beim Seitenwechsel stehen (auf beiden Seiten gleich): erstes Zeigen ohne Hochzählen */
  calm?: boolean;
  /** Seite in Nachtfarben: keine Flächen und Formen des Stils, nur gedämpfte Schrift */
  night?: boolean;
}
