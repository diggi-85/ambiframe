// @vitest-environment happy-dom
// Playlists aus Music Assistant: richtiger Befehl, und nie Musik, wenn sie nicht gewollt ist
import { afterEach, describe, expect, it } from "vitest";
import "../src/display/display";
import "../src/display/page";
import "../src/editor/form";
import { loadLibrary } from "../src/editor/music-library";
import { WIDGET_FIELDS } from "../src/editor/schemas";
import { coverGrid, playAction } from "../src/widgets/playlists";
import type { Hass } from "../src/types";
import { loadTiles } from "../src/widgets/registry";

await loadTiles(); // Kacheln, die sonst erst mit ihrer Seite kommen

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type El = HTMLElement & Record<string, any>;
const calls: unknown[][] = [];
const st = (entity_id: string, state = "idle") => ({ entity_id, state, attributes: { friendly_name: entity_id }, last_changed: "", last_updated: "" });
const hass = {
  states: { "media_player.wohnung": st("media_player.wohnung"), "media_player.bad": st("media_player.bad"), "media_player.weg": st("media_player.weg", "unavailable") },
  language: "de",
  connection: { subscribeMessage: async () => () => undefined },
  callWS: async () => [],
  callService: async (...a: unknown[]) => void calls.push(a),
} as unknown as Hass;
const OPTIONS = {
  entity: "media_player.wohnung",
  items: [
    { uri: "library://playlist/1", media_type: "playlist", name: "Eins" },
    { uri: "library://radio/2", media_type: "radio", name: "Zwei", entity: "media_player.bad" },
    { uri: "library://playlist/3", media_type: "playlist", name: "Drei", entity: "media_player.weg" },
  ],
};

async function mount(display: Record<string, unknown> = {}, options: Record<string, unknown> = {}, before?: (el: El) => void): Promise<{ el: El; tap: (i: number) => Promise<void> }> {
  const el = document.createElement("af-display") as El;
  el.setAttribute("display-id", "test");
  el.config = {
    version: 1,
    design: { theme: "signature", evening: "off", mode: "dark" },
    photos: { folder: "", bing: false, credit: false },
    pages: [{ id: "start", name: "start", duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [{ id: "p", type: "playlists", x: 0, y: 0, w: 12, h: 4, options: { ...OPTIONS, ...options } }] }],
    rooms: [{ id: "bad", name: "Bad", entities: ["media_player.bad"] }],
    displays: [{ id: "test", name: "Test", touch: "control", room: "bad", playlist: [{ page: "start" }], night: {}, control: { enabled: true, dashboard: "/", idle: 60 }, events: "all", ...display }],
    events: [],
  };
  el.hass = hass;
  document.body.appendChild(el);
  before?.(el);
  await el.updateComplete;
  const page = [...el.shadowRoot!.querySelectorAll("af-page")].at(-1) as El;
  await page.updateComplete;
  const tile = page.shadowRoot!.querySelector("af-playlists") as El;
  await tile.updateComplete;
  el.changedAt = 0; // nicht mehr der erste Moment nach dem Seitenwechsel
  return {
    el,
    tap: async (i) => {
      tile.shadowRoot!.querySelectorAll<HTMLElement>("button")[i].click();
      await new Promise((r) => setTimeout(r));
      await tile.updateComplete;
    },
  };
}

afterEach(() => {
  document.body.innerHTML = "";
  calls.length = 0;
});

describe("Playlists: Befehl", () => {
  it("Playlist gemischt, auf Wunsch der Reihe nach; Radio ohne; eigener Player geht vor", () => {
    const [a, b] = OPTIONS.items;
    expect(playAction(OPTIONS, a)).toEqual({ action: "perform", perform: "music_assistant.play_media", entity: "media_player.wohnung", data: { media_id: a.uri, media_type: "playlist", enqueue: "replace", shuffle: true } });
    expect(playAction({ ...OPTIONS, shuffle: false }, a)?.data?.shuffle).toBe(false);
    expect(playAction(OPTIONS, b)).toMatchObject({ entity: "media_player.bad", data: { media_type: "radio" } });
    expect(playAction(OPTIONS, b)?.data).not.toHaveProperty("shuffle");
    expect(playAction({}, a)).toBeUndefined();
  });
  it("Cover so groß wie möglich, nie breiter oder höher als die Fläche", () => {
    expect(coverGrid(7, 1200, 260, 32)).toEqual({ cols: 7, size: 156 });
    const g = coverGrid(7, 600, 900, 32);
    expect(g.cols * g.size + (g.cols - 1) * 18).toBeLessThanOrEqual(600);
    expect(Math.ceil(7 / g.cols) * (g.size + 32) + (Math.ceil(7 / g.cols) - 1) * 18).toBeLessThanOrEqual(900);
    expect(coverGrid(50, 300, 100, 32).size).toBe(64);
    // hochkant fast gleich groß: lieber drei Spalten als rechts ein Drittel leer
    expect(coverGrid(7, 720, 1130, 30)).toEqual({ cols: 3, size: 228 });
  });
});

describe("Playlists: Antippen", () => {
  it("startet genau einmal und öffnet nicht nebenbei den Raum", async () => {
    const { el, tap } = await mount();
    await tap(0);
    await tap(0);
    expect(calls).toEqual([["music_assistant", "play_media", { media_id: "library://playlist/1", media_type: "playlist", enqueue: "replace", shuffle: true, entity_id: "media_player.wohnung" }]]);
    expect([!!el.detail, el.controlOpen]).toEqual([false, false]);
    await tap(1);
    expect(calls).toHaveLength(2);
  });
  it("Player nicht erreichbar: nichts", async () => {
    const { tap } = await mount();
    await tap(2);
    expect(calls).toEqual([]);
  });
  it("nie bei Kindern, Gästen ohne Erlaubnis, „Nur ansehen“, in der Vorschau, am Fernseher, nach langem Drücken", async () => {
    const none = async (display: Record<string, unknown>, before?: (el: El) => void, after?: (el: El) => void) => {
      const { el, tap } = await mount(display, {}, before);
      after?.(el);
      await tap(0);
      expect(calls).toEqual([]);
      document.body.innerHTML = "";
    };
    await none({ touch: "view" });
    await none({}, (el) => el.setKids(true));
    await none({}, (el) => el.setGuest(true));
    await none({}, (el) => (el.preview = true));
    await none({ profile: "tv" });
    await none({}, undefined, (el) => (el.swallowTap = true));
  });
  it("Gäste mit Erlaubnis dürfen, Kinder auch dann nicht", async () => {
    const guest = await mount({}, { guests: true }, (el) => el.setGuest(true));
    await guest.tap(0);
    expect(calls).toHaveLength(1);
    document.body.innerHTML = "";
    const kids = await mount({}, { guests: true }, (el) => el.setKids(true));
    await kids.tap(0);
    expect(calls).toHaveLength(1);
  });
});

describe("Playlists: Auswahl im Studio", () => {
  const library = (n: number) => Array.from({ length: n }, (_, i) => ({ uri: `library://playlist/${i}`, name: `P${i}`, image: null }));
  const ma = (state = "loaded") =>
    ({
      ...hass,
      callWS: async (m: Record<string, any>) =>
        m.type === "config_entries/get"
          ? [{ entry_id: "x", state }]
          : { response: { items: m.service_data.media_type === "radio" ? [] : library(450).slice(m.service_data.offset, m.service_data.offset + m.service_data.limit) } },
    }) as unknown as Hass;
  it("lädt alle Seiten; nicht eingerichtet = undefined", async () => {
    expect((await loadLibrary(ma()))!.length).toBe(450);
    expect(await loadLibrary(ma("not_loaded"))).toBeUndefined();
  });
  it("Antippen fügt hinzu, noch einmal entfernt", async () => {
    const form = document.createElement("af-form") as El;
    Object.assign(form, { hass: ma(), fields: WIDGET_FIELDS.playlists, value: {} });
    form.addEventListener("value-changed", (e) => (form.value = (e as CustomEvent).detail.value));
    document.body.appendChild(form);
    await form.updateComplete;
    const lib = form.shadowRoot!.querySelector("af-music-library") as El;
    await new Promise((r) => setTimeout(r, 20));
    await lib.updateComplete;
    const hit = () => lib.shadowRoot!.querySelector<HTMLElement>(".hit")!;
    hit().click();
    expect(form.value.items).toEqual([{ uri: "library://playlist/0", media_type: "playlist", name: "P0" }]);
    await form.updateComplete;
    await lib.updateComplete;
    hit().click();
    expect(form.value.items).toEqual([]);
  });
});
