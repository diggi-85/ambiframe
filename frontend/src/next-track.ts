// Nächster Titel aus der Warteschlange von Music Assistant. Spielt ein anderer Player (Sonos, AirPlay …) dasselbe,
// steht die Warteschlange beim Music-Assistant-Player mit demselben Titel – die eigene von Sonos kennt dann nur „AirPlay“.
import type { Hass, HassEntity } from "./types";

export interface NextTrack {
  title: string;
  artist?: string;
  image?: string;
}

interface QueueItem {
  name?: string;
  media_item?: { name?: string; image?: string | null; artists?: { name: string }[] } | null;
}

/** Nur Buchstaben und Ziffern, ohne Zusätze in Klammern („Titel (Lo-Fi)“ = „Titel“) */
const plain = (title: unknown): string => {
  const s = String(title ?? "").toLowerCase();
  const only = (x: string) => x.replace(/[^\p{L}\p{N}]/gu, "");
  return only(s.replace(/[([].*$/, "")) || only(s);
};

/** Music-Assistant-Player, in dessen Warteschlange der Titel steht */
export const queuePlayer = (hass: Hass | undefined, s: HassEntity): string | undefined => {
  const ma = (id: string) => hass?.entities?.[id]?.platform === "music_assistant";
  if (ma(s.entity_id)) return s.entity_id;
  const title = plain(s.attributes.media_title);
  if (!title) return undefined;
  return Object.keys(hass?.entities ?? {}).find((id) => ma(id) && hass!.states[id]?.state === s.state && plain(hass!.states[id].attributes.media_title) === title);
};

interface Entry {
  at: number;
  busy: boolean;
  tries: number;
  /** Antwort steht fest – auch „es folgt nichts“ */
  sure?: boolean;
  next?: NextTrack;
}
const cache = new Map<string, Entry>();
const keyOf = (hass: Hass, s: HassEntity, player: string): string =>
  [player, plain(s.attributes.media_title), s.attributes.media_artist, hass.states[player]?.attributes.shuffle, hass.states[player]?.attributes.repeat].join("|");

/** Steht fest, ob etwas folgt? Kurz nach dem Liedwechsel hinkt die Warteschlange hinterher */
export const nextIsSure = (hass: Hass | undefined, s: HassEntity): boolean => {
  const player = queuePlayer(hass, s);
  const e = player && cache.get(keyOf(hass!, s, player));
  return !player || !!(e && (e.sure || e.tries > 2));
};

/**
 * Nächster Titel, soweit bekannt – sofort aus dem Zwischenspeicher; geladen wird bei neuem Titel und danach jede Minute
 * (jemand reiht etwas ein). `done` meldet, wenn die Antwort da ist. Passt die Warteschlange nicht zum gezeigten Titel
 * (die Player melden ihn versetzt), wird sie nach 5 s noch zweimal gefragt und solange nichts gezeigt.
 */
export const nextTrack = (hass: Hass | undefined, s: HassEntity, done: () => void): NextTrack | undefined => {
  const title = plain(s.attributes.media_title);
  const player = title ? queuePlayer(hass, s) : undefined;
  if (!hass || !player) return undefined;
  const key = keyOf(hass, s, player);
  let e = cache.get(key);
  if (!e) {
    if (cache.size > 20) cache.clear();
    cache.set(key, (e = { at: 0, busy: false, tries: 0 }));
  }
  const entry = e;
  if (!entry.busy && Date.now() - entry.at > (entry.next || entry.tries > 2 ? 60e3 : 5e3)) {
    entry.busy = true;
    void hass
      .callWS<{ response?: Record<string, { current_item?: QueueItem | null; next_item?: QueueItem | null }> }>({
        type: "call_service",
        domain: "music_assistant",
        service: "get_queue",
        target: { entity_id: player },
        return_response: true,
      })
      .then((res) => {
        const q = res.response?.[player];
        const now = q?.current_item;
        const then = q?.next_item;
        const name = then?.media_item?.name ?? then?.name;
        const fits = [now?.media_item?.name, now?.name].some((x) => plain(x) === title);
        entry.sure = fits;
        // Wiederholung desselben Titels ist kein „Als Nächstes“
        entry.next =
          fits && name && plain(name) !== title
            ? { title: name, artist: then?.media_item?.artists?.map((a) => a.name).join(", ") || undefined, image: then?.media_item?.image || undefined }
            : undefined;
      })
      // Kein Music Assistant, keine Berechtigung, Radio: dann eben ohne
      .catch(() => ((entry.next = undefined), (entry.sure = true)))
      .finally(() => {
        entry.at = Date.now();
        entry.busy = false;
        entry.tries++;
        done();
      });
  }
  return entry.next;
};
