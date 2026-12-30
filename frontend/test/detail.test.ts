// @vitest-environment happy-dom
// Großansicht: Stufen je Display, Kameras zum Durchwischen, Rückfrage bei Schloss & Co., Schließen von selbst
import { afterEach, describe, expect, it, vi } from "vitest";
import "./focus-shim";
import "../src/display/display";
import "../src/display/page";
import { detailItems, hasDetail, mustConfirm, touchLevel } from "../src/display/detail";
import { loadTiles } from "../src/widgets/registry";
import type { AmbiframeConfig, DisplayConfig, Hass, PageConfig, WidgetConfig } from "../src/types";

await loadTiles(); // Kacheln, die sonst erst mit ihrer Seite kommen

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type El = HTMLElement & Record<string, any>;

const cam = (id: string, options: Record<string, unknown> = {}, extra: Partial<WidgetConfig> = {}): WidgetConfig =>
  ({ id, type: "camera", x: 0, y: 0, w: 6, h: 4, options: { entity: `camera.${id}`, ...options }, ...extra }) as WidgetConfig;
const page = (id: string, widgets: WidgetConfig[], extra: Partial<PageConfig> = {}): PageConfig =>
  ({ id, name: id, duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets, ...extra }) as unknown as PageConfig;

const calls: unknown[][] = [];
const hass = {
  states: Object.fromEntries(
    [["camera.tuer", {}], ["camera.garten", {}], ["camera.baby", {}], ["light.flur", {}], ["lock.haustuer", {}], ["cover.garage", { device_class: "garage" }], ["cover.rollo", { device_class: "shutter" }]].map(([id, attributes]) => [
      id,
      { entity_id: id, state: "off", attributes, last_changed: "", last_updated: "" },
    ]),
  ),
  language: "de",
  connection: { subscribeMessage: async () => () => undefined },
  callWS: async () => [],
  callService: async (...a: unknown[]) => void calls.push(a),
} as unknown as Hass;

const ACTIONS = [{ action: "toggle", entity: "light.flur", name: "Licht" }, { action: "perform", perform: "lock.unlock", entity: "lock.haustuer", name: "Tür" }];

async function mount(display: Partial<DisplayConfig>): Promise<El> {
  const el = document.createElement("af-display") as El;
  el.setAttribute("display-id", "test");
  el.config = {
    version: 1,
    design: { theme: "signature", evening: "off", mode: "dark" },
    photos: { folder: "", bing: false, credit: false },
    pages: [page("start", [cam("tuer", { actions: ACTIONS })]), page("garten", [cam("garten")]), page("privat", [cam("baby")], { private: true }), page("fremd", [cam("fremd")])],
    displays: [{ id: "test", name: "Test", playlist: [{ page: "start" }, { page: "garten" }, { page: "privat" }], night: {}, control: { enabled: true, dashboard: "/", idle: 60 }, events: "all", ...display }],
    events: [],
  } as unknown as AmbiframeConfig;
  el.hass = hass;
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}
const open = async (el: El): Promise<El | null> => {
  el.openDetail(new CustomEvent("af-detail", { detail: { widget: el.config.pages[0].widgets[0] } }));
  await el.updateComplete;
  const d = el.shadowRoot!.querySelector("af-detail") as El | null;
  await d?.updateComplete;
  return d;
};
const names = (d: El | null) => d?.items.map((w: WidgetConfig) => w.id);

afterEach(() => {
  document.body.innerHTML = "";
  calls.length = 0;
  vi.useRealTimers();
});

describe("Großansicht: Regeln", () => {
  it("ohne Angabe bleibt alles beim Alten", () => {
    expect(touchLevel({} as DisplayConfig)).toBe("view");
    expect(touchLevel({ touch: "control" } as DisplayConfig)).toBe("control");
  });
  it("eigene Aktion geht vor, big_view: false schaltet ab, leere Kachel öffnet nichts", () => {
    expect(hasDetail(cam("a"))).toBe(true);
    expect(hasDetail(cam("a", {}, { tap_action: { action: "pause" } }))).toBe(false);
    expect(hasDetail(cam("a", { big_view: false }))).toBe(false);
    expect(hasDetail(cam("a", { entity: undefined }))).toBe(false);
    expect(hasDetail({ ...cam("a"), type: "clock" })).toBe(false);
  });
  it("jede Kamera nur einmal, die angetippte ist immer dabei", () => {
    const tapped = cam("a");
    const items = detailItems(tapped, [page("p", [cam("a", { title: "zweite Kachel" }), cam("b")]), page("q", [cam("b"), cam("c", { big_view: false })])]);
    expect(items.map((w) => w.id)).toEqual(["a", "b"]);
    expect(items[0]).toBe(tapped);
  });
  it("fragt bei Schloss, Alarm und Garage nach, nicht bei Licht und Rollo", () => {
    expect(mustConfirm({ action: "toggle", entity: "lock.haustuer" }, hass)).toBe(true);
    expect(mustConfirm({ action: "perform", perform: "lock.open" }, hass)).toBe(true);
    expect(mustConfirm({ action: "perform", perform: "cover.toggle", data: { entity_id: ["cover.garage"] } }, hass)).toBe(true);
    expect(mustConfirm({ action: "toggle", entity: "cover.rollo" }, hass)).toBe(false);
    expect(mustConfirm({ action: "toggle", entity: "light.flur" }, hass)).toBe(false);
  });
});

describe("Großansicht am Display", () => {
  it("nur mit Stufe, nie am Fernseher; Knöpfe erst beim Bedienen", async () => {
    expect(await open(await mount({}))).toBeNull();
    expect(await open(await mount({ touch: "control", profile: "tv" }))).toBeNull();
    expect((await open(await mount({ touch: "details" })))!.shadowRoot!.querySelectorAll(".acts button").length).toBe(0);
    expect((await open(await mount({ touch: "control" })))!.shadowRoot!.querySelectorAll(".acts button").length).toBe(2);
  });
  it("wischt nur durch Kameras dieses Displays; im Gäste-Modus ohne private Seiten", async () => {
    const el = await mount({ touch: "details" });
    expect(names(await open(el))).toEqual(["tuer", "garten", "baby"]);
    el.setGuest(true);
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector("af-detail:not(.leaving)")).toBeNull();
    el.shadowRoot!.querySelector("af-detail")?.remove();
    expect(names(await open(el))).toEqual(["tuer", "garten"]);
  });
  it("Licht schaltet sofort, das Schloss erst nach „Ja“", async () => {
    const el = await mount({ touch: "control" });
    const [light, lock] = (await open(el))!.shadowRoot!.querySelectorAll<HTMLElement>(".acts button");
    light.click();
    await Promise.resolve();
    expect(calls).toHaveLength(1);
    lock.click();
    await el.updateComplete;
    expect(calls).toHaveLength(1);
    expect(el.shadowRoot!.querySelector(".ask h2")!.textContent).toBe("Tür – wirklich?");
    el.shadowRoot!.querySelector<HTMLElement>(".ask .yes")!.click();
    await new Promise((r) => setTimeout(r));
    expect(calls[1].slice(0, 2)).toEqual(["lock", "unlock"]);
    expect(el.detail).toBeDefined();
  });
  it("schließt sich nach der eingestellten Zeit, eine Berührung verlängert", async () => {
    vi.useFakeTimers();
    const el = await mount({ touch: "details", touch_idle: 20 });
    const d = (await open(el))!;
    vi.advanceTimersByTime(15e3);
    d.dispatchEvent(new Event("pointerdown"));
    vi.advanceTimersByTime(15e3);
    expect(el.detail).toBeDefined();
    vi.advanceTimersByTime(6e3);
    expect(el.detail).toBeUndefined();
  });
  it("langes Drücken öffnet nur das Menü; daneben tippen schließt es, der nächste Tipp öffnet groß", async () => {
    vi.useFakeTimers();
    const el = await mount({ touch: "details" });
    await vi.advanceTimersByTimeAsync(3000);
    const page = el.shadowRoot!.querySelector("af-page") as El;
    await page.updateComplete;
    const cell = page.shadowRoot!.querySelector<HTMLElement>(".cell.opens")!;
    cell.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, composed: true }));
    await vi.advanceTimersByTimeAsync(750);
    cell.click();
    expect([el.menu, el.detail]).toEqual([true, undefined]);
    cell.click();
    expect([el.menu, el.detail]).toEqual([false, undefined]);
    cell.click();
    expect(el.detail).toBeDefined();
  });
  it("beim Schließen verbindet sich die Kamera nicht noch einmal", async () => {
    const el = await mount({ touch: "details" });
    await open(el);
    el.closeDetail();
    await el.updateComplete;
    const gone = el.shadowRoot!.querySelector("af-detail.leaving")!;
    expect(gone.shadowRoot!.querySelector("af-camera-view")).toBeNull();
  });
  it("jede Kamera bekommt ihr eigenes Bild; Seite zeigen und Dashboard schließen die Ansicht", async () => {
    const el = await mount({ touch: "details" });
    const d = (await open(el))!;
    const first = d.shadowRoot!.querySelector("af-camera-view");
    d.shadowRoot!.querySelector<HTMLElement>(".next")!.click();
    await d.updateComplete;
    const second = d.shadowRoot!.querySelector("af-camera-view") as El;
    expect(second).not.toBe(first);
    expect(second.entity).toBe("camera.garten");
    el.showPage("garten");
    expect(el.detail).toBeUndefined();
    await open(el);
    el.openControl();
    expect(el.detail).toBeUndefined();
  });
  it("der Browser darf das Kamerabild nicht wegziehen – sonst bricht das Wischen mit der Maus ab", async () => {
    const d = (await open(await mount({ touch: "details" })))!;
    const drag = new Event("dragstart", { bubbles: true, cancelable: true });
    d.dispatchEvent(drag);
    expect(drag.defaultPrevented).toBe(true);
  });
  it("die Klingel geht vor", async () => {
    const el = await mount({ touch: "details" });
    await open(el);
    el.testEvent({ id: "k", kind: "alarm", title: "Es klingelt", where: "", enabled: true });
    expect(el.detail).toBeUndefined();
  });
});

describe("Großansicht: Nachrichten, tagesschau, Musik", () => {
  const w = (type: string, options: Record<string, unknown> = {}): WidgetConfig => ({ ...cam(type), type, options }) as WidgetConfig;
  const show = async (el: El, widget: WidgetConfig, big: unknown): Promise<El | null> => {
    el.openDetail(new CustomEvent("af-detail", { detail: { widget, el: { bigView: () => big }, path: [] } }));
    await el.updateComplete;
    const d = el.shadowRoot!.querySelector("af-detail:not(.leaving)") as El | null;
    await d?.updateComplete;
    return d;
  };
  const playMock = (play: (this: HTMLVideoElement) => Promise<void> = async () => undefined) => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(function (this: HTMLMediaElement) {
      return play.call(this as HTMLVideoElement);
    });
    return vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => undefined);
  };
  const video = { items: [{ video: { title: "", url: "https://example.org/v.mp4" } }], index: 0 };
  const player = (state: string, group: string[], volume_level: number, supported_features = 1 | 4 | 16 | 32 | 16384 | 524288) => ({ state, attributes: { group_members: group, volume_level, supported_features } });
  const withPlayers = (el: El) =>
    (el.hass = { ...hass, states: { ...hass.states, "media_player.a": player("playing", ["media_player.a", "media_player.b"], 0.1), "media_player.b": player("playing", ["media_player.a", "media_player.b"], 0.3), "media_player.c": player("idle", ["media_player.c"], 0.2) } });
  const music = { items: [{ player: "media_player.a", rooms: ["media_player.a", "media_player.b", "media_player.c"] }], index: 0 };
  const label = (d: El, l: string) => d.shadowRoot!.querySelector<HTMLElement>(`[aria-label="${l}"]`)!;
  const run = () => new Promise((r) => setTimeout(r));

  afterEach(() => vi.restoreAllMocks());

  it("welche Kacheln sich öffnen", () => {
    expect(["news", "newsvideo"].map((x) => hasDetail(w(x)))).toEqual([true, true]);
    expect(hasDetail(w("news", { variant: "ticker" }))).toBe(true);
    expect(hasDetail(w("newsvideo"), true)).toBe(false); // E-Ink
    expect([hasDetail(w("media")), hasDetail(w("media", { entities: ["media_player.a"] }))]).toEqual([false, true]);
    expect(hasDetail(w("news", { big_view: false }))).toBe(false);
  });

  it("Laufband: die angetippte Schlagzeile öffnet sich, daneben nichts; ohne Erlaubnis geht der Tipp weiter", async () => {
    const item = (title: string) => ({ title, summary: "", link: "", image: "", source: "Q", published: null });
    const tap = async (display: Partial<DisplayConfig>, title?: string) => {
      const el = await mount(display);
      const band = document.createElement("af-news") as El;
      Object.assign(band, { options: { variant: "ticker" }, items: [item("A"), item("B")] });
      const target = document.createElement("span");
      if (title) target.dataset.title = title;
      const e = { currentTarget: band, composedPath: () => [target, band], stopPropagation: vi.fn() };
      el.dock.env().openNews(e, band.options);
      return [el.detail?.items[el.detail.index].options.item.title, e.stopPropagation.mock.calls.length];
    };
    expect(await tap({ touch: "details" }, "B")).toEqual(["B", 1]);
    expect(await tap({ touch: "details" })).toEqual([undefined, 0]);
    expect(await tap({}, "B")).toEqual([undefined, 0]);
  });

  it("öffnet die angetippte Schlagzeile, mit QR-Code nur bei Webadressen", async () => {
    const items = ["https://example.org/1", "javascript:alert(1)"].map((link, i) => ({ item: { title: `M${i}`, summary: "kurz", text: i ? undefined : "lang", link, image: "", source: "Q", published: null } }));
    const d = (await show(await mount({ touch: "details" }), w("news"), { items, index: 1 }))!;
    expect(d.shadowRoot!.querySelector("h1")!.textContent).toBe("M1");
    expect(d.shadowRoot!.querySelector(".qr")).toBeNull();
    expect(d.idle).toBe(90);
    d.shadowRoot!.querySelector<HTMLElement>(".next")!.click();
    await d.updateComplete;
    expect(d.shadowRoot!.querySelector(".text")!.textContent).toBe("lang");
    expect(d.shadowRoot!.querySelector(".qr svg")).not.toBeNull();
  });

  it("tagesschau: startet im Antippen mit Ton; langes Drücken nicht", async () => {
    playMock();
    const el = await mount({ touch: "details" });
    const fire = () => el.openDetail(new CustomEvent("af-detail", { detail: { widget: w("newsvideo"), el: { bigView: () => video }, path: [] } }));
    el.swallowTap = true;
    fire();
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    fire();
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
    expect(el.detail.video.muted).toBe(false);
  });

  it("verweigert das Gerät den Ton, läuft es stumm und bietet „Ton an“", async () => {
    playMock(async function () {
      if (!this.muted) throw Object.assign(new Error(), { name: "NotAllowedError" });
    });
    const d = (await show(await mount({ touch: "details" }), w("newsvideo"), video))!;
    await run();
    expect(d.video.muted).toBe(true);
    d.requestUpdate();
    await d.updateComplete;
    const sound = d.shadowRoot!.querySelector<HTMLElement>(".wide")!;
    expect(sound.textContent).toContain("Ton an");
    sound.click();
    expect(d.video.muted).toBe(false);
  });

  it("bleibt offen, solange das Video läuft; jeder Weg hinaus stellt den Ton ab", async () => {
    vi.useFakeTimers();
    const pause = playMock();
    const el = await mount({ touch: "details", touch_idle: 10 });
    const d = (await show(el, w("newsvideo"), video))!;
    Object.defineProperty(d.video, "paused", { value: false, configurable: true });
    vi.advanceTimersByTime(60e3);
    expect(el.detail).toBeDefined();
    Object.defineProperty(d.video, "paused", { value: true, configurable: true });
    vi.advanceTimersByTime(11e3);
    expect(el.detail).toBeUndefined();
    expect(pause).toHaveBeenCalled();
    const ways: (() => void)[] = [() => el.showPage("garten"), () => el.openControl(), () => el.setGuest(true), () => el.restart(), () => el.testEvent({ id: "k", kind: "alarm", title: "Es klingelt", where: "", enabled: true })];
    for (const way of ways) {
      el.alarm = undefined;
      await show(el, w("newsvideo"), video);
      expect(el.detail).toBeDefined();
      pause.mockClear();
      way();
      expect([el.detail, pause.mock.calls.length > 0]).toEqual([undefined, true]);
    }
  });

  it("Musik: Knöpfe erst beim Bedienen; beim Pausieren bleibt der Player", async () => {
    const view = await mount({ touch: "details" });
    withPlayers(view);
    expect((await show(view, w("media"), music))!.shadowRoot!.querySelector(".acts")).toBeNull();
    const el = await mount({ touch: "control" });
    withPlayers(el);
    const d = (await show(el, w("media"), music))!;
    label(d, "Pause").click();
    await run();
    expect(calls).toEqual([["media_player", "media_pause", { entity_id: "media_player.a" }]]);
    const s = el.hass.states;
    el.hass = { ...el.hass, states: { ...s, "media_player.a": { ...s["media_player.a"], state: "paused" } } };
    await el.updateComplete;
    await d.updateComplete;
    expect((d.shadowRoot!.querySelector("af-media") as El).options.entities).toEqual(["media_player.a"]);
    expect(label(d, "Abspielen")).not.toBeNull();
  });

  it("Lautstärke: gleicher Schritt für alle Räume der Gruppe, schnelle Tipper zählen", async () => {
    const el = await mount({ touch: "control" });
    withPlayers(el);
    const d = (await show(el, w("media"), music))!;
    label(d, "Lauter").click();
    label(d, "Lauter").click();
    await run();
    expect(calls.map((c) => (c[2] as { volume_level: number }).volume_level)).toEqual([0.13, 0.33, 0.16, 0.36]);
  });

  it("Räume: dazunehmen und herausnehmen, der gezeigte bleibt", async () => {
    const el = await mount({ touch: "control" });
    withPlayers(el);
    const d = (await show(el, w("media"), music))!;
    d.shadowRoot!.querySelectorAll<HTMLElement>(".rooms button").forEach((b) => b.click());
    await run();
    expect(calls).toEqual([
      ["media_player", "unjoin", { entity_id: "media_player.b" }],
      ["media_player", "join", { group_members: ["media_player.c"], entity_id: "media_player.a" }],
    ]);
  });

  it("die Vorschau im Studio steuert keine echten Lautsprecher", async () => {
    const el = await mount({ touch: "control" });
    withPlayers(el);
    el.preview = true;
    const d = (await show(el, w("media"), music))!;
    label(d, "Nächstes Lied").click();
    await run();
    expect(calls).toEqual([]);
  });

  it("Vorschau im Studio: nur Großansichten sind antippbar; ist es am Display aus, sagt sie es", async () => {
    const tap = async (touch?: DisplayConfig["touch"]) => {
      const el = await mount({ touch });
      el.preview = true;
      el.config = { ...el.config, pages: [page("start", [cam("tuer"), w("hometiles", { entities: ["light.flur"] })])] };
      await el.updateComplete;
      const pages = [...el.shadowRoot!.querySelectorAll("af-page")] as El[];
      const top = pages.at(-1)!;
      await top.updateComplete;
      const cells = [...top.shadowRoot!.querySelectorAll(".cell")];
      el.changedAt = 0; // nicht mehr der erste Moment nach dem Seitenwechsel
      el.shadowRoot!.querySelector<HTMLElement>(".stage")!.click();
      return [cells.map((c) => c.hasAttribute("inert")), !!el.toast, el.controlOpen];
    };
    expect(await tap("details")).toEqual([[false, true], false, false]);
    expect(await tap()).toEqual([[true, true], true, false]);
  });

  it("QR-Code auf dem Großbild: nur auf Wunsch und nur bei Webadressen", async () => {
    const qr = async (options: Record<string, unknown>, link: string) => {
      const el = document.createElement("af-news") as El;
      Object.assign(el, { options, items: [{ title: "A", summary: "", link, image: "", source: "Q", published: null }] });
      document.body.appendChild(el);
      await el.updateComplete;
      return !!el.shadowRoot!.querySelector(".qr svg");
    };
    expect(await qr({}, "https://example.org/a")).toBe(false);
    expect(await qr({ qr: true }, "https://example.org/a")).toBe(true);
    expect(await qr({ qr: true }, "javascript:1")).toBe(false);
  });
});
