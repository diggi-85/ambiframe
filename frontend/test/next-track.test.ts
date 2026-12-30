// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../src/widgets/now-playing";
import { nextTrack, queuePlayer } from "../src/next-track";

type El = HTMLElement & { hass: unknown; options: unknown; ctx: unknown; updateComplete: Promise<unknown> };

const player = (id: string, state: string, title: string, more = {}) => ({ entity_id: id, state, attributes: { media_title: title, media_artist: "Trio", media_duration: 200, media_position: 20, friendly_name: "Küche", entity_picture: `/api/${title}.jpg`, ...more } });
/** Sonos-Player auf der Seite, die Warteschlange liegt beim Music-Assistant-Zwilling */
const home = (queue: unknown, title = "Song (Live)", twin = "Song") => {
  const callWS = vi.fn(async () => ({ response: { "media_player.ma": queue } }));
  return {
    callWS,
    entities: { "media_player.sonos": { entity_id: "media_player.sonos", platform: "sonos" }, "media_player.ma": { entity_id: "media_player.ma", platform: "music_assistant" } },
    states: { "media_player.sonos": player("media_player.sonos", "playing", title), "media_player.ma": player("media_player.ma", "playing", twin) },
  } as any;
};
const item = (name: string) => ({ name, media_item: { name, image: `https://bilder.test/${name}.jpg`, artists: [{ name: "Trio" }, { name: "Chor" }] } });
const settle = async () => {
  for (let i = 0; i < 6; i++) await Promise.resolve();
};

describe("Nächster Titel", () => {
  beforeEach(() => void vi.useFakeTimers({ now: new Date("2027-01-10T12:00:00Z") }));
  afterEach(() => vi.useRealTimers());

  it("kommt vom Music-Assistant-Player, der dasselbe spielt, und wird nur je Titel und Minute geholt", async () => {
    const h = home({ current_item: item("Song"), next_item: item("Danach") });
    const s = h.states["media_player.sonos"];
    const done = vi.fn();
    expect([queuePlayer(h, s), nextTrack(h, s, done)]).toEqual(["media_player.ma", undefined]);
    await settle();
    expect(done).toHaveBeenCalledOnce();
    expect(nextTrack(h, s, done)).toEqual({ title: "Danach", artist: "Trio, Chor", image: "https://bilder.test/Danach.jpg" });
    vi.advanceTimersByTime(50e3);
    nextTrack(h, s, done);
    expect(h.callWS).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(11e3);
    nextTrack(h, s, done);
    expect(h.callWS).toHaveBeenCalledTimes(2);
  });

  it("bleibt weg, wenn die Warteschlange woanders steht, nichts folgt oder kein Music Assistant läuft", async () => {
    for (const [i, q] of [{ current_item: item("Anderes"), next_item: item("Falsch") }, { current_item: item("Song"), next_item: null }, { current_item: item("Song"), next_item: item("Song") }, undefined].entries()) {
      const h = home(q);
      const s = { ...h.states["media_player.sonos"], attributes: { ...h.states["media_player.sonos"].attributes, media_artist: `Fall ${i}` } };
      nextTrack(h, s, () => {});
      await settle();
      expect(nextTrack(h, s, () => {})).toBeUndefined();
    }
    const alone = home({}, "Song", "Etwas ganz anderes");
    expect(nextTrack(alone, alone.states["media_player.sonos"], () => {})).toBeUndefined();
    expect(alone.callWS).not.toHaveBeenCalled();
  });
});

describe("Große Musik-Ansicht", () => {
  const show = async (options: Record<string, unknown>, hass: any) => {
    const el = document.createElement("af-media") as El;
    Object.assign(el, { hass, options: { entities: ["media_player.sonos"], ...options }, ctx: {} });
    document.body.append(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 5));
    await el.updateComplete;
    return el.shadowRoot!;
  };
  afterEach(() => document.body.replaceChildren());

  it("zeigt den nächsten Titel, auf der Bühne wartet sein Cover dahinter", async () => {
    const h = () => home({ current_item: item("Song"), next_item: item("Danach") });
    const side = await show({ variant: "side" }, h());
    expect(side.querySelector(".next span")!.textContent).toBe("Danach – Trio, Chor");
    expect(side.querySelector(".behind")).toBeNull();
    const stage = await show({ variant: "stage" }, h());
    expect((stage.querySelector(".behind") as HTMLElement).style.backgroundImage).toContain("Danach.jpg");
    expect(stage.querySelector(".next i")).toBeNull();
    // aus, und „kurz vor Schluss“ bei 180 s Rest
    for (const next of ["off", "end"]) expect((await show({ variant: "stage", next }, h())).querySelector(".next, .behind")).toBeNull();
    // kompakt bleibt, wie es ist
    expect((await show({}, h())).querySelector(".wrap")).not.toBeNull();
  });

  it("stage_blend: Bühne mit nächstem Cover, sonst fließt das Cover – und beim Liedwechsel springt nichts hin und her", async () => {
    const h = (now: string, next: unknown, queue = now) => home({ current_item: item(queue), next_item: next }, now, now);
    const el = document.createElement("af-media") as El;
    const look = () => ["stage", "blend"].filter((c) => el.shadowRoot!.querySelector(".big")!.classList.contains(c)).join();
    const step = async (hass: unknown) => {
      el.hass = hass;
      await el.updateComplete;
      const at = look();
      await new Promise((r) => setTimeout(r, 5));
      await el.updateComplete;
      return [at, look()];
    };
    Object.assign(el, { options: { entities: ["media_player.sonos"], variant: "stage_blend" }, ctx: {} });
    document.body.append(el);
    expect(await step(h("Eins", item("Zwei")))).toEqual(["blend", "stage"]);
    // neues Lied: die Antwort fehlt noch, dann hinkt die Warteschlange hinterher – die Bühne bleibt stehen
    expect(await step(h("Zwei", item("Drei")))).toEqual(["stage", "stage"]);
    expect(await step(h("Drei", item("Drei"), "Zwei"))).toEqual(["stage", "stage"]);
    // letztes Lied: es folgt nichts
    expect(await step(h("Vier", null))).toEqual(["stage", "blend"]);
    // Radio und Player ohne Warteschlange: gleich fließend
    const radio = home({}, "Sendung", "Etwas anderes");
    expect(await step(radio)).toEqual(["blend", "blend"]);
  });
});
