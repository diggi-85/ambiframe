import { tickerLines } from "../src/util";
// @vitest-environment happy-dom
// @vitest-environment-options {"url": "http://localhost:8123/ambiframe"}
// Anzeige im (nachgebildeten) Browser: Laufband, Erinnerungen und Stapel, Mitteilungszentrale, Töne, Mini-Karte,
// Dashboard-Wechsel in der HA-App
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// Node ab Version 25 hat ein eigenes, ohne Datei leeres localStorage, das das der Testumgebung verdeckt
if (typeof globalThis.localStorage === "undefined") {
  const data = new Map<string, string>();
  const storage = {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, String(v)),
    removeItem: (k: string) => void data.delete(k),
    clear: () => data.clear(),
    key: (i: number) => [...data.keys()][i] ?? null,
    get length() {
      return data.size;
    },
  };
  Object.defineProperty(globalThis, "localStorage", { value: storage, configurable: true });
}

const played: string[] = [];
vi.mock("../src/sound", () => ({
  SOUNDS: [],
  playSound: vi.fn(async (sound: string) => {
    played.push(sound);
  }),
  stopSound: vi.fn(),
}));

import { pipCameras } from "../src/display/display";
import { leaveToDashboard } from "../src/display/leave";
import type { AmbiframeConfig, DisplayConfig, EventConfig, Hass, HassEntity, HomeTickerItem } from "../src/types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type El = HTMLElement & Record<string, any>;

const ent = (entity_id: string, state: string, attributes: Record<string, unknown> = {}, secondsAgo = 0): HassEntity => {
  const t = new Date(Date.now() - secondsAgo * 1000).toISOString();
  return { entity_id, state, attributes, last_changed: t, last_updated: t };
};

const hassWith = (...states: HassEntity[]): Hass =>
  ({
    states: Object.fromEntries(states.map((s) => [s.entity_id, s])),
    language: "de",
    connection: { subscribeMessage: async () => () => undefined },
    callWS: async () => [],
    callService: async () => undefined,
  }) as unknown as Hass;

const config = (display: Partial<DisplayConfig> = {}, events: EventConfig[] = []): AmbiframeConfig =>
  ({
    version: 1,
    design: { theme: "ruhig", evening: "off", mode: "dark" },
    photos: { folder: "", bing: false, credit: false },
    pages: [{ id: "start", name: "Start", duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [] }],
    displays: [
      { id: "test", name: "Test", playlist: [{ page: "start" }], night: {}, control: { enabled: true, dashboard: "/lovelace/0", idle: 60 }, events: "all", ...display },
    ],
    events,
  }) as unknown as AmbiframeConfig;

/** Aussehen der Momente wie bis 1.3 */
const classic = (cfg: AmbiframeConfig, moments: object = {}): AmbiframeConfig => {
  (cfg.design as Record<string, unknown>).moments = { look: "classic", ...moments };
  return cfg;
};

const info = (extra: Partial<EventConfig> = {}): EventConfig =>
  ({ id: "fertig", kind: "info", entity: "sensor.geraet", from: "run", to: "finished", title: "Fertig", enabled: true, where: "", ...extra }) as EventConfig;

async function mount(cfg: AmbiframeConfig, hass = hassWith(), stream = false): Promise<El> {
  const el = document.createElement("af-display") as El;
  el.setAttribute("display-id", "test");
  el.streamMode = stream;
  el.config = cfg;
  el.hass = hass;
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}

beforeEach(() => {
  played.length = 0;
  localStorage.clear();
});

afterEach(() => {
  document.body.innerHTML = "";
  vi.useRealTimers();
});

describe("Nachrichten-Laufband", () => {
  it("ist normal an, beim Profil Fernseher aus und im Videostream immer aus", async () => {
    expect((await mount(config())).ctx.ticker).toBe(true);
    expect((await mount(config({ profile: "tv" }))).ctx.ticker).toBe(false);
    expect((await mount(config({ profile: "tv", ticker: true }))).ctx.ticker).toBe(true);
    expect((await mount(config({ ticker: true }), hassWith(), true)).ctx.ticker).toBe(false);
    expect((await mount(config({ ticker: false }))).ctx.ticker).toBe(false);
  });
});

describe("Bilderrahmen: mehrere Fotos nacheinander", () => {
  const run = async (background: Record<string, unknown>, n: number) => {
    const cfg = config({ playlist: [{ page: "fotos" }, { page: "start" }] as never });
    cfg.pages.push({ ...cfg.pages[0], id: "fotos", name: "Fotos", background: { type: "photo", ...background } as never });
    const el = await mount(cfg);
    el.loadPhoto = async () => null;
    const seen: string[] = [];
    el.show = (p: { id: string }) => {
      // wie show(): neue Seite → Zähler neu
      if (p.id !== seen.at(-1)) el.photosLeft = p.id === "fotos" ? ((background.photo_count as number) ?? 1) - 1 : 0;
      seen.push(p.id);
    };
    Object.defineProperty(el, "currentPageId", { get: () => seen.at(-1) });
    el.idx = -1;
    for (let i = 0; i < n; i++) el.next();
    el.remove();
    return seen;
  };
  it("photo_count: erst so viele Fotos, dann die nächste Seite; ohne Angabe eines", async () => {
    expect(await run({ photo_count: 3 }, 5)).toEqual(["fotos", "fotos", "fotos", "start", "fotos"]);
    expect(await run({}, 3)).toEqual(["fotos", "start", "fotos"]);
  });
});

describe("Foto nie wieder zeigen", () => {
  const open = async (photo: object, display: Partial<DisplayConfig> = {}) => {
    const sent: Record<string, unknown>[] = [];
    const hass = hassWith();
    hass.callWS = (async (msg: Record<string, unknown>) => (sent.push(msg), [])) as never;
    const el = await mount(config({ touch: "details", ...display }), hass);
    const page = { ...el.config.pages[0], id: "fotos", background: { type: "photo" } };
    el.layers = [{ key: 99, page, photo, leaving: false, trans: { type: "fade", duration: 0 }, delay: 0 }];
    const shown: string[] = [];
    el.show = async (p: { id: string }) => void shown.push(p.id);
    const item = async () => {
      el.quickMenu.close();
      el.quickMenu.open();
      await el.updateComplete;
      return [...el.renderRoot.querySelectorAll(".qmenu button")].find((b) => b.textContent.includes("nie wieder")) as HTMLElement | undefined;
    };
    return { el, sent, shown, item, hides: () => sent.filter((m) => m.type === "ambiframe/photos/hide") };
  };

  it("ein Foto: ein Tipp, gleich das nächste, und „Rückgängig“ holt es zurück", async () => {
    const { el, shown, item, hides } = await open({ id: "a", url: "/a.jpg", credit: "" });
    (await item())!.click();
    await vi.waitFor(() => expect(el.toast?.undo).toBeTruthy());
    expect(hides()).toEqual([{ type: "ambiframe/photos/hide", photo: "a", on: true }]);
    el.photoHidden("a", true); // kommt von Home Assistant an alle Displays
    expect(shown).toEqual(["fotos"]);
    el.photoHidden("anderes", true); // gerade nicht zu sehen: nichts wechselt
    expect(shown).toEqual(["fotos"]);
    el.toast.undo();
    await vi.waitFor(() => expect(hides()).toHaveLength(2));
    expect(hides()[1]).toMatchObject({ photo: "a", on: false });
  });

  it("mehrere Fotos: erst fragen, welches – auch das zweite eines Hochkant-Paars", async () => {
    const { el, shown, item, hides } = await open({ id: "a", url: "/a.jpg", credit: "", pair: "/b.jpg", pairId: "b" });
    (await item())!.click();
    await el.updateComplete;
    expect(hides()).toEqual([]);
    const picks = [...el.renderRoot.querySelectorAll(".qphotos button")] as HTMLElement[];
    expect(picks).toHaveLength(2);
    picks[1].click();
    expect(hides()).toEqual([{ type: "ambiframe/photos/hide", photo: "b", on: true }]);
    el.photoHidden("b", true);
    expect(shown).toEqual(["fotos"]);
  });

  it("nicht für Gäste und Kinder, nicht bei „Nur ansehen“, abschaltbar", async () => {
    const photo = { id: "a", url: "/a.jpg", credit: "" };
    const { el, item } = await open(photo);
    expect(await item()).toBeTruthy();
    el.guest = true;
    expect(await item()).toBeUndefined();
    el.guest = false;
    el.kids = true;
    expect(await item()).toBeUndefined();
    el.kids = false;
    el.config = { ...el.config, photos: { ...el.config.photos, hide: false } };
    expect(await item()).toBeUndefined();
    expect(await (await open(photo, { touch: "view" })).item()).toBeUndefined();
  });
});

describe("Gestapelte Hinweise", () => {
  const two = [info(), info({ id: "paket", title: "Paket da", icon: "bell" })];
  it("ein neuer Hinweis verdrängt den offenen nicht – eine Karte, „+1“ und die Zeile darunter; danach beide als Erinnerung", async () => {
    vi.useFakeTimers();
    const el = await mount(classic(config({}, two)));
    el.testEvent("fertig");
    el.testEvent("paket");
    await el.updateComplete;
    const box = el.shadowRoot!.querySelector(".notice .box")!;
    expect(box.querySelector("h2")!.textContent).toBe("Paket da");
    expect(box.classList.contains("stacked")).toBe(true);
    expect(box.querySelector(".more")!.textContent).toBe("+1");
    expect([...box.querySelectorAll(".stack li span")].map((x) => x.textContent)).toEqual(["Fertig"]);
    // derselbe Hinweis noch einmal: nicht doppelt
    el.testEvent("paket");
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll(".notice .stack li")).toHaveLength(1);
    vi.advanceTimersByTime(61e3);
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".notice:not(.leaving)")).toBeNull();
    expect(el.chips.map((c: { id: string }) => c.id).sort()).toEqual(["fertig", "paket"]);
    vi.useRealTimers();
  });
  it("abschaltbar: dann zeigt das Display nur den neuesten", async () => {
    const cfg = classic(config({}, two), { stack: false });
    const el = await mount(cfg);
    el.testEvent("fertig");
    el.testEvent("paket");
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".notice .stack")).toBeNull();
    expect(el.shadowRoot!.querySelector(".notice .box.stacked")).toBeNull();
  });
});

describe("Erinnerungen oben rechts", () => {
  it("lassen sich pro Ereignis und pro Display abschalten", async () => {
    const el = await mount(config());
    el.addChip(info({ reminder: "off" }), new Date());
    expect(el.chips).toHaveLength(0);
    el.addChip(info(), new Date());
    expect(el.chips).toHaveLength(1);
    const off = await mount(config({ reminders: false }));
    off.addChip(info(), new Date());
    expect(off.chips).toHaveLength(0);
  });

  it("verschwinden nach der eingestellten Zeit", async () => {
    vi.useFakeTimers();
    const el = await mount(config());
    el.addChip(info({ reminder: 15 }), new Date());
    el.addChip(info({ id: "bleibt" }), new Date());
    vi.advanceTimersByTime(14 * 60e3);
    el.pruneChips();
    expect(el.chips.map((c: { id: string }) => c.id)).toEqual(["fertig", "bleibt"]);
    vi.advanceTimersByTime(2 * 60e3);
    el.pruneChips();
    expect(el.chips.map((c: { id: string }) => c.id)).toEqual(["bleibt"]);
  });

  it("stapeln sich ab der eingestellten Zahl mit Zähler", async () => {
    const el = await mount(config());
    for (const id of ["a", "b"]) el.addChip(info({ id }), new Date());
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".chips.stack")).toBeNull();
    el.addChip(info({ id: "c" }), new Date());
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".chips.stack .count")?.textContent).toBe("3");
    const never = await mount(config({ reminders_stack: 0 }));
    for (const id of ["a", "b", "c", "d"]) never.addChip(info({ id }), new Date());
    await never.updateComplete;
    expect(never.shadowRoot!.querySelector(".chips.stack")).toBeNull();
    expect(never.shadowRoot!.querySelectorAll(".chip")).toHaveLength(4);
  });
});

describe("Mitteilungszentrale", () => {
  it("merkt sich, was erschienen ist – auch über ein Neuladen hinweg", async () => {
    const ev = info();
    const el = await mount(config({}, [ev]));
    el.notices.remember(ev);
    el.notices.remember({ ...ev, id: "klingel", kind: "alarm", title: "Es klingelt" });
    const again = await mount(config({}, [ev]));
    expect(again.notices.load().map((h: { title: string }) => h.title)).toEqual(["Fertig", "Es klingelt"]);
  });

  it("schreibt nichts, wenn sie abgeschaltet ist, und vergisst Altes", async () => {
    const off = await mount(config({ history: false }));
    off.notices.remember(info());
    expect(localStorage.getItem("ambiframe-history-test")).toBeNull();
    localStorage.setItem("ambiframe-history-test", JSON.stringify([{ id: "alt", kind: "info", title: "Alt", at: Date.now() - 30 * 3600e3 }]));
    const el = await mount(config({ history_hours: 24 }));
    expect(el.notices.load()).toHaveLength(0);
  });
});

describe("Mitteilungszentrale aufgeräumt", () => {
  it("fasst Wiederholungen zusammen, Bewegung verdrängt die Klingel nicht, Glocke zählt Neues", async () => {
    localStorage.clear();
    const el = await mount(config({}, []));
    const motion = info({ id: "bewegung", kind: "live", title: "Bewegung" });
    el.notices.remember({ ...motion, kind: "alarm", id: "klingel", title: "Es klingelt" });
    for (let i = 0; i < 5; i++) el.notices.remember(motion);
    expect(el.notices.load().map((h: { title: string; count?: number }) => [h.title, h.count ?? 1])).toEqual([["Es klingelt", 1], ["Bewegung", 5]]);
    el.notices.remember(info({ id: "bewegung2", kind: "live", title: "Bewegung", where: "Garten" }));
    expect(el.notices.load().filter((h: { title: string }) => h.title === "Bewegung")[0].count).toBe(6);
    for (let i = 0; i < 150; i++) el.notices.remember(info({ id: `x${i}`, title: `Meldung ${i}` }));
    expect(el.notices.load().some((h: { id: string }) => h.id === "klingel")).toBe(true);
    el.notices.remember(info({ id: "still", history: false }));
    expect(el.notices.load().some((h: { id: string }) => h.id === "still")).toBe(false);
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".hbadge .num")?.textContent).toBe("99+");
    el.openHistory(true);
    await el.updateComplete;
    expect(el.notices.unread).toBe(0);
    expect(tickerLines(undefined, [{ kind: "history" }], Date.now(), "test")).toHaveLength(5);
  });
});

describe("An der Tür antworten", () => {
  it("zeigt Schnellantworten und eigene Knöpfe, Antippen spielt ab statt zu schließen", async () => {
    const calls: unknown[][] = [];
    const hass = hassWith(ent("select.tuer_antwort", "unknown", { options: ["Komme gleich", "Bitte abstellen"] }));
    (hass as unknown as Record<string, unknown>).callService = vi.fn(async (...a: unknown[]) => void calls.push(a));
    const ev = { id: "klingel", kind: "alarm", title: "Es klingelt", trigger: { entity: "binary_sensor.x", to: "on" }, reply_select: "select.tuer_antwort", answers: [{ action: "perform", perform: "lock.open", entity: "lock.tuer", name: "Tür öffnen" }] } as unknown as EventConfig;
    const el = await mount(config({}, [ev]), hass);
    el.openAlarm(ev);
    await el.updateComplete;
    const btns = [...(el.renderRoot as ShadowRoot).querySelectorAll<HTMLElement>("[data-reply], [data-answer]")];
    expect(btns.map((b) => b.textContent?.trim())).toEqual(["Komme gleich", "Bitte abstellen", "Tür öffnen"]);
    btns[1].click();
    expect(calls).toEqual([]); // im ersten Moment galt der Tipp noch der Seite
    el.changedAt = 0;
    btns[1].click();
    await new Promise((r) => setTimeout(r, 0));
    expect(calls[0]).toEqual(["select", "select_option", { entity_id: "select.tuer_antwort", option: "Bitte abstellen" }]);
    expect(el.alarm).toBeTruthy();
    await el.updateComplete;
    expect((el.renderRoot as ShadowRoot).querySelector(".toast")!.classList.contains("head")).toBe(true); // oben, nicht auf den Antworten
    btns[2].click();
    await new Promise((r) => setTimeout(r, 0));
    expect(calls[1]).toEqual(["lock", "open", { entity_id: "lock.tuer" }]);
  });
});

describe("„Erledigt“ gilt auf allen Displays", () => {
  const sent = (el: El) => {
    const out: string[][] = [];
    el.addEventListener("af-done", (e) => out.push((e as CustomEvent<string[]>).detail));
    return out;
  };
  const tapEl = (el: El, sel: string) => {
    el.changedAt = 0; // im ersten Moment gilt ein Tipp noch der Seite
    el.shadowRoot!.querySelector<HTMLElement>(sel)!.click();
  };

  it("meldet „Erledigt“ samt Stapel und weggetippte Erinnerungen, nicht aber einen Tipp daneben oder abgeschaltet", async () => {
    const paket = info({ id: "paket", title: "Paket" });
    const el = await mount(classic(config({}, [info(), paket])));
    const out = sent(el);
    el.fire(info());
    el.fire(paket);
    await el.updateComplete;
    tapEl(el, ".ov.notice"); // daneben: bleibt als Erinnerung, sonst passiert nichts
    await el.updateComplete;
    expect(out).toEqual([]);
    expect(el.chips).toHaveLength(2);
    tapEl(el, ".chip");
    expect(out).toEqual([["fertig"]]);
    el.fire(info());
    el.fire(paket);
    await el.updateComplete;
    tapEl(el, "[data-done]");
    expect(out.at(-1)!.sort()).toEqual(["fertig", "paket"]);
    const off = await mount(classic(config({}, [info()]), { done_everywhere: false }));
    const none = sent(off);
    off.fire(info());
    await off.updateComplete;
    tapEl(off, "[data-done]");
    expect([off.notice, none]).toEqual([undefined, []]);
  });

  it("räumt anderswo Erledigtes weg: offen, im Stapel, wartend, als Erinnerung – der Rest bleibt", async () => {
    const paket = info({ id: "paket", title: "Paket" });
    const el = await mount(classic(config({}, [info(), paket])));
    el.fire(info());
    el.fire(paket);
    el.doneElsewhere(["fertig"]);
    expect([el.notice.ev.id, el.notice.earlier]).toEqual(["paket", []]);
    el.fire(info());
    el.doneElsewhere(["fertig"]);
    expect(el.notice.ev.id).toBe("paket");
    el.doneElsewhere(["paket"]);
    expect(el.notice).toBeUndefined();
    el.addChip(info(), new Date());
    el.addChip(paket, new Date());
    el.doneElsewhere(["fertig"]);
    expect(el.chips.map((c: { id: string }) => c.id)).toEqual(["paket"]);
    // hinter einer Klingel wartend: kommt nach ihr nicht mehr hervor
    const bell = info({ id: "klingel", kind: "alarm", title: "Es klingelt" });
    el.fire(bell);
    el.fire(info());
    expect(el.parked).toHaveLength(1);
    el.doneElsewhere(["fertig"]);
    expect([el.parked.length, el.alarm.ev.id]).toEqual([0, "klingel"]);
    el.doneElsewhere(["klingel"]);
    expect([el.alarm, el.notice]).toEqual([undefined, undefined]);
  });

  it("die Klingel zu schließen gilt nur hier, eine Antwort überall", async () => {
    const bell = info({ id: "klingel", kind: "alarm", title: "Es klingelt", answers: [{ name: "Öffnen", action: "perform", perform: "lock.open", entity: "lock.tuer" }] } as Partial<EventConfig>);
    const el = await mount(classic(config({}, [bell])), hassWith(ent("lock.tuer", "locked")));
    const out = sent(el);
    el.fire(bell);
    await el.updateComplete;
    tapEl(el, "[data-answer]");
    await vi.waitFor(() => expect(out).toEqual([["klingel"]]));
    await el.updateComplete;
    tapEl(el, ".aclose");
    expect([el.alarm, out.length]).toEqual([undefined, 1]);
    // auch als Erinnerung wegtippen oder alles entfernen lässt die offene Klingel anderswo stehen
    el.addChip(bell, new Date());
    await el.updateComplete;
    tapEl(el, ".chip");
    expect([el.chips.length, out.length]).toEqual([0, 1]);
  });
});

describe("Hintergrund bleibt beim Seitenwechsel stehen", () => {
  const page = (id: string, extra: object = {}) => ({ id, name: id, duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [], ...extra });
  const setup = async (...pages: object[]) => {
    const cfg = config({ transition: { type: "fade", duration: 0.05 } });
    (cfg as unknown as { pages: object[] }).pages = pages;
    cfg.displays[0].playlist = [{ page: "a" }];
    const el = await mount(cfg);
    await vi.waitFor(() => expect(el.layers).toHaveLength(1));
    return el;
  };
  const bare = (el: El) => el.layers.map((l: { page: { id: string }; bare?: boolean }) => [l.page.id, !!l.bare]);
  const grounds = (el: El) => el.shadowRoot!.querySelectorAll("af-ground");

  it("gleicher Hintergrund: beide Seiten ohne eigene Fläche, dieselbe Ebene darunter", async () => {
    const el = await setup(page("a"), page("b"));
    await el.updateComplete;
    const before = grounds(el)[0];
    expect(before).toBeTruthy();
    el.showPage("b");
    await vi.waitFor(() => expect(el.layers).toHaveLength(2));
    await el.updateComplete;
    expect(bare(el)).toEqual([["a", true], ["b", true]]);
    expect(grounds(el)[0]).toBe(before);
  });

  it("anderer Hintergrund: kommt mit der Seite und bleibt danach stehen", async () => {
    const el = await setup(page("a"), page("b", { palette: "night" }));
    el.showPage("b");
    await vi.waitFor(() => expect(el.layers).toHaveLength(2));
    expect([bare(el), el.ground.palette]).toEqual([[["a", true], ["b", false]], "normal"]);
    await vi.waitFor(() => expect(bare(el)).toEqual([["b", true]]));
    expect(el.ground.palette).toBe("night");
  });

  it("Kamera bringt ihr Bild selbst mit, danach steht der Stil-Hintergrund sofort bereit", async () => {
    const el = await setup(page("a"), page("cam", { background: { type: "camera", url: "x" } }));
    el.showPage("cam");
    await vi.waitFor(() => expect(bare(el)).toEqual([["cam", false]]));
    await el.updateComplete;
    expect(grounds(el)).toHaveLength(0); // unsichtbar liefe seine Bewegung umsonst
    el.showPage("a");
    await vi.waitFor(() => expect(el.layers.at(-1).page.id).toBe("a"));
    expect(el.layers.at(-1).bare).toBe(true);
  });

  it("Studio-Vorschau: Eine Änderung am Hintergrund der Seite ist sofort zu sehen", async () => {
    const el = await setup(page("a"));
    const first = el.layers[0].key;
    el.fixedPage = "a"; // zeigt die Seite neu
    await vi.waitFor(() => expect(el.layers.map((l: { key: number }) => l.key)).not.toContain(first));
    expect(bare(el)).toEqual([["a", true]]);
    const change = async (background: object) => {
      el.config = { ...el.config, pages: [page("a", { background })] };
      await el.updateComplete;
    };
    await change({ type: "none", ambient: "glyphs" });
    expect([el.ground.background.ambient, bare(el)]).toEqual(["glyphs", [["a", true]]]);
    await change({ type: "camera", url: "x" });
    expect(bare(el)).toEqual([["a", false]]); // die Kamera zeichnet die Seite selbst
  });
});

describe("Mitteilungen gemeinsam für alle Displays", () => {
  it("übernimmt die Liste von HA und meldet neue Momente, gelesen und leeren an HA", async () => {
    localStorage.clear();
    const calls: Record<string, unknown>[] = [];
    let push: (m: unknown) => void = () => undefined;
    const hass = hassWith();
    (hass as unknown as Record<string, unknown>).callWS = vi.fn(async (m: Record<string, unknown>) => (calls.push(m), null));
    (hass as unknown as Record<string, unknown>).connection = { subscribeMessage: async (cb: (m: unknown) => void) => ((push = cb), () => undefined) };
    const el = await mount(config({}, []), hass);
    await new Promise((r) => setTimeout(r, 0));
    push({ entries: [{ id: "klingel", kind: "alarm", title: "Es klingelt", at: Date.now() }], seen: 0 });
    await el.updateComplete;
    expect(el.notices.load()).toHaveLength(1);
    expect(el.notices.unread).toBe(1);
    el.notices.remember(info({ id: "waesche", title: "Wäsche" }));
    expect(calls.at(-1)).toMatchObject({ type: "ambiframe/history/add", display_id: "test", entry: { id: "waesche", title: "Wäsche" } });
    expect(el.notices.load()).toHaveLength(1); // erst die Antwort von HA ändert die Liste
    el.openHistory(true);
    expect(calls.at(-1)).toMatchObject({ type: "ambiframe/history/seen" });
  });
});

describe("Töne", () => {
  it("wiederholen sich so oft wie eingestellt", async () => {
    vi.useFakeTimers();
    const el = await mount(config());
    el.ring(info({ sound: "glas", sound_repeat: 3, sound_interval: 2 }));
    vi.advanceTimersByTime(10e3);
    expect(played).toEqual(["glas", "glas", "glas"]);
  });

  it("„bis geschlossen“ hört auf, sobald die Einblendung weg ist", async () => {
    vi.useFakeTimers();
    const el = await mount(config());
    const ev = info({ sound: "gong", sound_repeat: "loop", sound_interval: 1 });
    el.notice = { ev, at: new Date(), secs: 60, seq: 1 };
    el.ring(ev);
    vi.advanceTimersByTime(2500);
    const before = played.length;
    el.notice = undefined;
    vi.advanceTimersByTime(5000);
    expect(before).toBe(3);
    expect(played).toHaveLength(before);
  });

  it("wiederholt ohne Angabe nur den Ton „alarm“ beim Vollbild-Alarm", async () => {
    vi.useFakeTimers();
    const el = await mount(config());
    el.ring(info({ sound: "glas" }));
    vi.advanceTimersByTime(10e3);
    expect(played).toEqual(["glas"]);
  });
});

describe("Mini-Karte „Läuft gerade“", () => {
  const media = (extra: Partial<EventConfig> = {}) =>
    ({ id: "musik", kind: "media", entities: ["media_player.test"], style: "mini", enabled: true, title: "", where: "", ...extra }) as EventConfig;
  const player = (state: string, secondsAgo = 0) => ent("media_player.test", state, { media_title: "Lied", media_artist: "Band" }, secondsAgo);

  it("zeigt Pausiertes nur so lange wie eingestellt", async () => {
    const el = await mount(config({}, [media({ mini_paused: 30 })]), hassWith(player("paused", 20)));
    expect(el.music.nowPlaying()?.s.entity_id).toBe("media_player.test");
    el.hass = hassWith(player("paused", 40));
    expect(el.music.nowPlaying()).toBeUndefined();
  });

  it("blendet je Titel nach der eingestellten Zeit aus", async () => {
    vi.useFakeTimers();
    const el = await mount(config({}, [media({ mini_duration: 10 })]), hassWith(player("playing")));
    expect(el.music.nowPlaying()).toBeDefined();
    vi.advanceTimersByTime(11e3);
    expect(el.music.nowPlaying()).toBeUndefined();
  });

  it("zeigt mit „zusätzlich Vollbild“ beim Liedwechsel kurz das Cover groß, sonst nur die Mini-Ansicht", async () => {
    vi.useFakeTimers();
    const song = (title: string) => ent("media_player.test", "playing", { media_title: title, media_artist: "Band" });
    for (const [extra, want] of [[{ mini_full: true }, "fullscreen"], [{}, undefined]] as const) {
      const el = await mount(config({}, [media(extra)]), hassWith(song("Eins")));
      el.hass = hassWith(song("Zwei"));
      await el.updateComplete;
      await vi.advanceTimersByTimeAsync(2000);
      expect(el.media?.style).toBe(want);
      el.remove();
    }
  });

  it("beachtet Bedingungen", async () => {
    const cond = media({ show_if: [{ condition: "state", entity: "input_boolean.musik", state: "on" }] });
    const el = await mount(config({}, [cond]), hassWith(player("playing"), ent("input_boolean.musik", "off")));
    expect(el.music.nowPlaying()).toBeUndefined();
    el.hass = hassWith(player("playing"), ent("input_boolean.musik", "on"));
    expect(el.music.nowPlaying()).toBeDefined();
  });
});

describe("Dashboard in der HA-App", () => {
  it("wechselt zum Dashboard und kehrt nach der Ruhezeit zurück", () => {
    vi.useFakeTimers();
    history.replaceState(null, "", "/ambiframe-wohnzimmer");
    const seen: string[] = [];
    const onChange = () => seen.push(location.pathname);
    window.addEventListener("location-changed", onChange);
    leaveToDashboard("/lovelace/0", 5);
    expect(location.pathname).toBe("/lovelace/0");
    expect(document.body.textContent).toContain("5 s");
    vi.advanceTimersByTime(3000);
    window.dispatchEvent(new Event("pointerdown")); // Berührung: Zeit beginnt von vorn
    vi.advanceTimersByTime(3000);
    expect(location.pathname).toBe("/lovelace/0");
    vi.advanceTimersByTime(3000);
    expect(location.pathname).toBe("/ambiframe-wohnzimmer");
    expect(seen).toEqual(["/lovelace/0", "/ambiframe-wohnzimmer"]);
    window.removeEventListener("location-changed", onChange);
  });
});

describe("Kamera live", () => {
  const cam = ent("camera.einfahrt", "idle", { access_token: "abc", entity_picture: "/api/camera_proxy/camera.einfahrt?token=abc" });

  it("öffnet keine eigene MJPEG-Verbindung, solange HAs Player lädt", async () => {
    const el = document.createElement("af-camera-view") as El;
    el.hass = hassWith(cam);
    el.entity = "camera.einfahrt";
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector("img[src*='camera_proxy_stream']")).toBeNull();
    // Standbild statt leerer Fläche, bis der Player läuft
    expect(el.shadowRoot!.querySelector("img[src*='camera_proxy/']")).not.toBeNull();
  });

  it("nutzt HAs gemeinsamen Stream, sobald der Player da ist", async () => {
    if (!customElements.get("ha-camera-stream")) customElements.define("ha-camera-stream", class extends HTMLElement {});
    const el = document.createElement("af-camera-view") as El;
    el.hass = hassWith(cam);
    el.entity = "camera.einfahrt";
    document.body.appendChild(el);
    await el.updateComplete;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector("ha-camera-stream")).not.toBeNull();
    expect(el.shadowRoot!.querySelector("img[src*='camera_proxy_stream']")).toBeNull();
  });

  it("läuft das Video auf dem Gerät nicht an: Standbild statt grauer Fläche, Standbilder im Takt, später neuer Versuch", async () => {
    vi.useFakeTimers();
    try {
      if (!customElements.get("ha-camera-stream")) customElements.define("ha-camera-stream", class extends HTMLElement {});
      const el = document.createElement("af-camera-view") as El;
      el.hass = hassWith(cam);
      el.entity = "camera.einfahrt";
      document.body.appendChild(el);
      await el.updateComplete;
      await el.updateComplete;
      const player = el.shadowRoot!.querySelector("ha-camera-stream")!;
      // HAs Player hat ein <video> im eigenen Shadow-DOM, das nie ein Bild bekommt
      player.attachShadow({ mode: "open" }).appendChild(document.createElement("video"));
      vi.advanceTimersByTime(5000);
      expect(player.classList.contains("playing")).toBe(false);
      vi.advanceTimersByTime(12000);
      await el.updateComplete;
      expect(el.shadowRoot!.querySelector("ha-camera-stream")).toBeNull();
      const first = el.shadowRoot!.querySelectorAll("img")[1]?.getAttribute("src");
      expect(first).toContain("/api/camera_proxy/camera.einfahrt?token=abc&t=");
      vi.advanceTimersByTime(3100);
      await el.updateComplete;
      expect(el.shadowRoot!.querySelectorAll("img")[1]?.getAttribute("src")).not.toBe(first);
      vi.advanceTimersByTime(60000);
      await el.updateComplete;
      expect(el.shadowRoot!.querySelector("ha-camera-stream")).not.toBeNull();
      el.remove();
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("Kachel-Stil", () => {
  it("setzt Karte, Radius, Rahmen, Glas, Schatten, Überschrift und Abstand pro Kachel", async () => {
    await import("../src/display/page");
    const el = document.createElement("af-page") as El;
    el.hass = { states: {} } as unknown as Hass;
    el.grid = { w: 1280, h: 800, padX: 56, padY: 48, gap: 16, cols: 12, rows: 8 };
    el.orientation = "landscape";
    el.ctx = { tiles: false, gap: 32, config: { design: {} } };
    el.page = {
      id: "p",
      name: "P",
      duration: 30,
      background: { type: "none" },
      palette: "normal",
      widgets: [
        {
          id: "t",
          type: "text",
          x: 0,
          y: 0,
          w: 4,
          h: 2,
          options: { text: "Hallo" },
          look: { card: true, bg: "#123456", bg_opacity: 50, radius: 6, border: "accent", glass: true, shadow: "soft", label: false },
        },
      ],
    };
    document.body.appendChild(el);
    await el.updateComplete;
    const cell = el.shadowRoot!.querySelector(".cell.boxed") as HTMLElement;
    const style = cell.getAttribute("style")!;
    expect(style).toContain("--af-card:#123456");
    expect(style).toContain("--af-card-alpha:50%");
    expect(style).toContain("--af-card-radius:6px");
    expect(style).toContain("--af-card-border:1.5px solid var(--af-accent)");
    expect(style).toContain("--af-card-filter:blur(22px)");
    expect(style).toContain("--af-card-shadow:0 8px 24px");
    // Abstand 32 statt 16: 8 px nach innen gerückt
    expect(style).toContain("left:64px;top:56px");
    expect(cell.firstElementChild!.hasAttribute("nolabel")).toBe(true);
    el.remove();
  });
});

describe("E-Ink", () => {
  const eink = () => {
    const c = config({ ticker: true });
    c.design = { ...c.design, theme: "eink", ambient: { type: "snow" }, palette: "tagesverlauf" } as AmbiframeConfig["design"];
    return c;
  };

  it("stellt das ganze Display still: keine Animation, kein Laufband, Seitenwechsel ohne Übergang", async () => {
    const el = await mount(eink());
    expect(el.hasAttribute("eink")).toBe(true);
    expect(el.ctx.still).toBe(true);
    expect(el.ctx.ambient.type).toBe("none"); // auch wenn im Design Schnee gewählt ist
    expect(el.ctx.ticker).toBe(false); // auch wenn das Display es eingeschaltet hat
    expect(el.transitionFor(el.config.pages[0]).duration).toBe(0);
  });

  it("zeigt Anlässe als stilles Bild ohne Konfetti und keine Tagesverlauf-Farben", async () => {
    const el = await mount(eink());
    el.openEffect({ id: "fest", kind: "effect", effect: "confetti", title: "Hurra", enabled: true, where: "" } as EventConfig);
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".dm.effect.calm h2")!.textContent).toBe("Hurra");
    expect(el.shadowRoot!.querySelector(".dbits")).toBeNull();
    el.effect = undefined;
    el.openEffect({ id: "fest", kind: "effect", effect: "confetti", title: "", enabled: true, where: "" } as EventConfig);
    expect(el.effect).toBeUndefined(); // ohne Text bliebe nichts zu zeigen
    expect(el.style.getPropertyValue("--af-cover-1")).toBe("");
  });

  it("andere Stile bleiben unverändert in Bewegung", async () => {
    const el = await mount(config());
    expect(el.hasAttribute("eink")).toBe(false);
    expect(el.transitionFor(el.config.pages[0]).duration).toBeGreaterThan(0);
  });
});

describe("Bildschirm aus, wenn alle weg sind", () => {
  const person = (id: string, state: string) => ({ entity_id: id, state, attributes: {}, last_changed: "", last_updated: "" }) as HassEntity;

  it("schaltet über Fully aus, wenn alle weg sind, und wieder an, sobald jemand heimkommt", async () => {
    const fully = { turnScreenOff: vi.fn(), turnScreenOn: vi.fn() };
    (window as unknown as { fully?: unknown }).fully = fully;
    const cfg = config({ screen_off: { away: ["person.a", "person.b"] } });
    const el = await mount(cfg, hassWith(person("person.a", "not_home"), person("person.b", "Arbeit")));
    expect(fully.turnScreenOff).toHaveBeenCalledTimes(1);
    expect(el.hasAttribute("asleep")).toBe(true);
    el.hass = hassWith(person("person.a", "home"), person("person.b", "Arbeit"));
    await el.updateComplete;
    expect(fully.turnScreenOn).toHaveBeenCalledTimes(1);
    expect(el.hasAttribute("asleep")).toBe(false);
    delete (window as unknown as { fully?: unknown }).fully;
  });

  it("ein Hinweis macht den Bildschirm nicht an, solange alle weg sind – die Klingel schon", async () => {
    const fully = { turnScreenOff: vi.fn(), turnScreenOn: vi.fn() };
    (window as unknown as { fully?: unknown }).fully = fully;
    const el = await mount(config({ screen_off: { away: ["person.a"] } }), hassWith(person("person.a", "not_home")));
    el.fire(info());
    await el.updateComplete;
    expect(fully.turnScreenOn).not.toHaveBeenCalled();
    expect(el.notice?.ev.id).toBe("fertig");
    el.fire({ ...info({ id: "klingel" }), kind: "alarm" } as EventConfig);
    await el.updateComplete;
    expect(fully.turnScreenOn).toHaveBeenCalled();
    expect(el.hasAttribute("asleep")).toBe(false);
    delete (window as unknown as { fully?: unknown }).fully;
  });

  it("bleibt an bei unbekanntem Zustand, ohne Auswahl und in der Vorschau", async () => {
    const away = hassWith(person("person.a", "unavailable"));
    expect((await mount(config({ screen_off: { away: ["person.a"] } }), away)).hasAttribute("asleep")).toBe(false);
    expect((await mount(config(), hassWith(person("person.a", "not_home")))).hasAttribute("asleep")).toBe(false);
  });
});

describe("Einblendungen wegwischen", () => {
  const swipe = async (el: El, target: Element, dx: number, dy = 0) => {
    const at = (type: string, x: number, y: number) => target.dispatchEvent(new PointerEvent(type, { clientX: x, clientY: y, bubbles: true, composed: true }));
    at("pointerdown", 200, 200);
    at("pointermove", 200 + dx / 2, 200 + dy / 2);
    at("pointermove", 200 + dx, 200 + dy);
    at("pointerup", 200 + dx, 200 + dy);
    await el.updateComplete;
  };
  const withPip = async () => {
    const ev = { id: "tuer", kind: "live", entity: "binary_sensor.tuer", to: "on", title: "Haustür", camera: "camera.tuer", enabled: true } as EventConfig;
    const el = await mount(config({}, [ev]));
    el.testEvent("tuer");
    await el.updateComplete;
    return el;
  };

  it("schließt das Kamera-Bild, wenn man es weit genug zur Seite wischt", async () => {
    const el = await withPip();
    await swipe(el, el.shadowRoot!.querySelector(".pip")!, 40);
    expect(el.shadowRoot!.querySelector(".pip")).toBeTruthy(); // zu kurz: springt zurück
    await swipe(el, el.shadowRoot!.querySelector(".pip")!, -150);
    expect(el.shadowRoot!.querySelector(".pip:not(.leaving)")).toBeNull();
    // gleitet hinaus statt zu verschwinden
    expect(el.shadowRoot!.querySelector(".pip.leaving")).toBeTruthy();
  });

  it("lässt senkrechtes Wischen in Ruhe", async () => {
    const el = await withPip();
    await swipe(el, el.shadowRoot!.querySelector(".pip")!, 10, 160);
    expect(el.shadowRoot!.querySelector(".pip")).toBeTruthy();
  });
});

describe("Kamera später wieder zeigen", () => {
  it("blendet einen Kamera-Moment auf diesem Gerät für die gewählte Zeit aus – auch ohne Ton", async () => {
    const ev = { id: "tuer", kind: "live", entity: "binary_sensor.tuer", to: "on", title: "Haustür", camera: "camera.tuer", enabled: true, sound: "gong" } as EventConfig;
    const off = ent("binary_sensor.tuer", "off");
    const el = await mount(config({}, [ev]), hassWith(off));
    el.testEvent("tuer");
    await el.updateComplete;
    (el.shadowRoot!.querySelector('[data-snooze="30"]') as HTMLElement).click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".pip:not(.leaving)")).toBeNull();
    played.length = 0;
    // Bewegung kommt wieder: in den nächsten 30 min weder Bild noch Ton
    el.hass = hassWith(ent("binary_sensor.tuer", "on"));
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".pip:not(.leaving)")).toBeNull();
    expect(played).toEqual([]);
  });
});

describe("Zwei und drei Kameras", () => {
  const cam = (id: string, title: string) => ({ id, kind: "live", entity: `binary_sensor.${id}`, to: "on", title, camera: `camera.${id}`, enabled: true }) as EventConfig;
  const [a, b, c] = [cam("tuer", "Haustür"), cam("einfahrt", "Einfahrt"), cam("garage", "Garage")];

  it("zwei Kameras im Vollbild: jede Karte trägt ihren Namen, beim Vergrößern bleiben die Kamera-Elemente dieselben", async () => {
    const el = await mount(config());
    el.pip = { ev: { ...a, title: "Haustür" }, also: { ...b, title: "Einfahrt" }, at: new Date(), text: "", full: false, secs: 0, seq: 1 };
    await el.updateComplete;
    const cams = () => [...el.shadowRoot!.querySelectorAll("af-camera-view")];
    const small = cams();
    expect(el.shadowRoot!.querySelectorAll(".cn").length).toBe(0);
    el.pip = { ...el.pip, full: true };
    await el.updateComplete;
    expect([...el.shadowRoot!.querySelectorAll(".cn")].map((n) => n.textContent)).toEqual(["Haustür", "Einfahrt"]);
    expect(small).toHaveLength(2);
    expect(cams().every((c, i) => c === small[i])).toBe(true);
  });
  it("pipCameras: zweite kommt dazu, dieselbe ändert nichts, bei einer dritten macht die älteste Platz", () => {
    expect(pipCameras({ ev: a }, b)).toEqual({ ev: a, also: b });
    expect(pipCameras({ ev: a, also: b }, b)).toEqual({ ev: a, also: b });
    expect(pipCameras({ ev: a, also: b }, c)).toEqual({ ev: b, also: c });
  });

  it("zeigt die beiden neuesten Kameras und blendet beim Ausblenden beide aus", async () => {
    const off = ["tuer", "einfahrt", "garage"].map((id) => ent(`binary_sensor.${id}`, "off"));
    const el = await mount(config({}, [a, b, c]), hassWith(...off));
    for (const id of ["tuer", "einfahrt", "garage"]) {
      el.testEvent(id);
      await el.updateComplete;
    }
    const titles = el.shadowRoot!.querySelector(".pip .r span")!.textContent;
    expect(titles).toBe("Einfahrt · Garage");
    (el.shadowRoot!.querySelector('[data-snooze="30"]') as HTMLElement).click();
    await el.updateComplete;
    // beide ausgeblendet: echte Bewegung an Einfahrt und Garage zeigt in den nächsten 30 min nichts
    el.hass = hassWith(off[0], ent("binary_sensor.einfahrt", "on"), ent("binary_sensor.garage", "on"));
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".pip:not(.leaving)")).toBeNull();
    // Gegenprobe: die nicht ausgeblendete Haustür kommt
    el.hass = hassWith(ent("binary_sensor.tuer", "on"), ent("binary_sensor.einfahrt", "on"), ent("binary_sensor.garage", "on"));
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".pip:not(.leaving) .r span")!.textContent).toBe("Haustür");
  });
});

describe("Kamera später wieder zeigen (Gegenprobe)", () => {
  it("zeigt die Kamera bei Bewegung, wenn sie nicht ausgeblendet ist", async () => {
    const ev = { id: "tuer2", kind: "live", entity: "binary_sensor.tuer2", to: "on", title: "Haustür", camera: "camera.tuer", enabled: true } as EventConfig;
    const el = await mount(config({}, [ev]), hassWith(ent("binary_sensor.tuer2", "off")));
    el.hass = hassWith(ent("binary_sensor.tuer2", "on"));
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".pip")).toBeTruthy();
  });
});

describe("Laufband für Zuhause", () => {
  const withTicker = (items: unknown[], display: Partial<DisplayConfig> = {}) => {
    const c = config(display);
    c.design = { ...c.design, home_ticker: items } as AmbiframeConfig["design"];
    return c;
  };
  const band = (el: El) => el.shadowRoot!.querySelector(".hticker") as HTMLElement | null;
  const fenster = ent("binary_sensor.fenster", "on", { friendly_name: "Fenster Bad" }, 40 * 60);
  const akku = ent("sensor.akku", "8", { friendly_name: "Akku Flur", unit_of_measurement: "%" });

  it("erscheint nur, solange eine Zeile zutrifft – mit „seit …“ bei Zuständen und dem Wert bei Schwellen", async () => {
    const items = [{ entity: "binary_sensor.fenster" }, { entity: "sensor.akku", below: 15 }];
    const el = await mount(withTicker(items), hassWith(fenster, akku));
    expect(band(el)!.textContent).toMatch(/Fenster Bad · (seit|for) 40 min/);
    expect(band(el)!.textContent).toMatch(/Akku Flur 8[,.]0 %/);
    expect(band(el)!.classList.contains("run")).toBe(false); // zwei Zeilen stehen
    const quiet = await mount(withTicker(items), hassWith(ent("binary_sensor.fenster", "off"), ent("sensor.akku", "80")));
    expect(band(quiet)).toBeNull();
  });

  it("wartet mit „erst nach“ und nimmt den eigenen Text", async () => {
    const items = [{ entity: "binary_sensor.fenster", after: 60, text: "Bad lüftet" }];
    expect(band(await mount(withTicker(items), hassWith(fenster)))).toBeNull(); // erst 40 Minuten offen
    const late = await mount(withTicker([{ ...items[0], after: 30 }]), hassWith(fenster));
    expect(band(late)!.textContent).toContain("Bad lüftet");
  });

  it("läuft ab drei Zeilen, steht im Videostream und lässt sich pro Display abschalten", async () => {
    const three = [{ entity: "binary_sensor.fenster" }, { entity: "sensor.akku", below: 15 }, { entity: "sensor.akku", above: 5, text: "Noch eins" }];
    expect(band(await mount(withTicker(three), hassWith(fenster, akku)))!.classList.contains("run")).toBe(true);
    expect(band(await mount(withTicker(three), hassWith(fenster, akku), true))!.classList.contains("run")).toBe(false);
    expect(band(await mount(withTicker(three, { home_ticker: false }), hassWith(fenster, akku)))).toBeNull();
  });
});

describe("Fernansicht", () => {
  beforeEach(() => localStorage.setItem("ambiframe-intro", "1")); // die Einführung in die Gesten ist schon gesehen
  const setup = (more: Record<string, unknown> = {}) => {
    const c = config(more);
    const page = { id: "wx", name: "Wetter", duration: 600, background: { type: "none" }, palette: "normal", show_if: [], widgets: [{ id: "w", type: "weather", x: 0, y: 0, w: 12, h: 8, options: { entity: "weather.home" }, show_if: [] }] };
    c.pages = [page as never];
    c.displays[0].playlist = [{ page: "wx" }];
    c.displays[0].night = {};
    return c;
  };
  const far = async (el: El) => {
    await el.updateComplete;
    const p = el.shadowRoot!.querySelector("af-page:not(.out)") as El;
    await p?.updateComplete;
    return !!p?.shadowRoot!.querySelector("af-far");
  };
  const states = { "weather.home": { entity_id: "weather.home", state: "sunny", attributes: { temperature: 12 }, last_changed: "", last_updated: "" } };
  const start = async (more: Record<string, unknown> = {}) => {
    const el = await mount(setup(more));
    el.hass = { ...el.hass, states: { ...el.hass.states, ...states } };
    await vi.waitFor(async () => expect(el.layers.length).toBeGreaterThan(0));
    return el;
  };
  const tap = (el: El) => el.shadowRoot!.querySelector(".stage")!.dispatchEvent(new MouseEvent("click", { bubbles: true, composed: true }));

  it("erstes Antippen zeigt die Kacheln, erst das zweite öffnet das Dashboard", async () => {
    const el = await start({ control: { enabled: true, dashboard: "/lovelace/0", idle: 60 } });
    expect(await far(el)).toBe(true);
    tap(el);
    expect(await far(el)).toBe(false);
    expect(el.controlOpen).toBe(false);
    tap(el);
    expect(el.controlOpen).toBe(true);
  });

  it("eine Seite mit eigenem Stil behält ihn, egal was am Display eingestellt ist", async () => {
    const el = await start({});
    const c = structuredClone(el.config!);
    c.pages.forEach((p: { theme?: string }) => (p.theme = "liquid"));
    el.config = c;
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 50));
    const page = [...el.shadowRoot!.querySelectorAll("af-page")].at(-1)! as HTMLElement & { ctx: { theme?: string }; wctx: { theme?: string }; updateComplete: Promise<unknown> };
    await page.updateComplete;
    expect(page.ctx.theme).not.toBe("liquid");
    expect(page.wctx.theme).toBe("liquid");
    expect(page.shadowRoot!.querySelector<HTMLElement>(".root")!.getAttribute("style")).toContain("--af-bg: #0c0f2a");
  });
  it("abgeschaltet (far_view: false) bleibt alles wie früher: ein Antippen öffnet das Dashboard", async () => {
    const el = await start({ far_view: false, control: { enabled: true, dashboard: "/lovelace/0", idle: 60 } });
    expect(await far(el)).toBe(false);
    tap(el);
    expect(el.controlOpen).toBe(true);
  });

  it("Wäsche: ein Bullauge je laufendem Gerät, die Leistung steht nie groß", async () => {
    const c = setup();
    const item = (name: string, id: string) => ({ name, running: `binary_sensor.${id}`, power: `sensor.${id}_watt` });
    c.pages[0].widgets = [{ id: "w", type: "appliances", x: 0, y: 0, w: 12, h: 8, options: { items: [item("Waschmaschine", "wm"), { ...item("Trockner", "tr"), progress: "sensor.tr_teil" }, item("Spülmaschine", "sp")] }, show_if: [] }] as never;
    const el = await mount(c);
    const s = (id: string, state: string) => [id, { entity_id: id, state, attributes: {}, last_changed: "", last_updated: "" }];
    el.hass = { ...el.hass, states: { ...el.hass.states, ...Object.fromEntries([s("binary_sensor.wm", "on"), s("sensor.wm_watt", "413"), s("binary_sensor.tr", "on"), s("sensor.tr_teil", "62"), s("binary_sensor.sp", "on")]) } };
    await vi.waitFor(async () => expect(await far(el)).toBe(true));
    const root = ((el.shadowRoot!.querySelector("af-page:not(.out)") as El).shadowRoot!.querySelector("af-far") as El).shadowRoot!;
    const text = (q: string) => [...root.querySelectorAll(q)].map((x) => x.textContent!.trim());
    expect([text("h2"), text(".when"), text(".facts")]).toEqual([["Waschmaschine", "Trockner", "Spülmaschine"], ["wäscht", "trocknet · 62 %", "in Betrieb"], ["413 W"]]);
    // Wasser nur in der Waschmaschine, die Spülmaschine zeigt ihr eigenes Zeichen
    expect([".hole", ".becken", ".glut", ".port > .ic", ".big"].map((q) => root.querySelectorAll(q).length)).toEqual([3, 1, 1, 1, 0]);
  });

  it("Fernseher: nur ansehen, die Fernansicht bleibt", async () => {
    const el = await start({ profile: "tv", control: { enabled: false, dashboard: "/", idle: 60 } });
    tap(el);
    expect(await far(el)).toBe(true);
  });
});

describe("Textgröße „aus der Ferne“", () => {
  it("vergrößert um 30 % und meldet den Widgets, dass Kleingedrucktes entfällt", async () => {
    const el = await mount(config({ text_size: "far" }));
    expect(el.style.getPropertyValue("--af-fs")).toBe("1.3");
    expect(el.style.getPropertyValue("--af-far")).toBe("1");
    expect((await mount(config({ text_size: "xlarge" }))).style.getPropertyValue("--af-far")).toBe("");
  });

  it("schaltet wachsende Balken mit „Zahlen und Balken bewegen: aus“ ab", async () => {
    const c = config();
    c.design = { ...c.design, count_up: false } as AmbiframeConfig["design"];
    const el = await mount(c);
    for (const v of ["--af-bar-anim", "--af-curve-anim", "--af-ring-anim"]) expect(el.style.getPropertyValue(v)).toBe("none");
  });

  it("setzt Federn oder Einblenden nach Wahl, ruhig bleibt beim Standard", async () => {
    const c = config();
    c.design = { ...c.design, chart_motion: "fade" } as AmbiframeConfig["design"];
    expect((await mount(c)).style.getPropertyValue("--af-bar-anim")).toContain("af-fade");
    c.design = { ...c.design, chart_motion: "soft" } as AmbiframeConfig["design"];
    expect((await mount(c)).style.getPropertyValue("--af-bar-anim")).toBe("");
  });
});

describe("Nachrichten-Laufband über allen Seiten", () => {
  const withBand = (display: Partial<DisplayConfig> = {}) => {
    const c = config(display);
    c.design = { ...c.design, news_band: { enabled: true, feeds: [{ value: "tagesschau" }] } } as AmbiframeConfig["design"];
    return c;
  };
  const band = (el: El) => el.shadowRoot!.querySelector("af-news.newsband") as El | null;

  it("liegt als Laufband am unteren Rand – unabhängig von der Seite – und lädt nicht bei jedem Neuzeichnen neu", async () => {
    const el = await mount(withBand());
    expect(band(el)!.options).toMatchObject({ variant: "ticker", feeds: [{ value: "tagesschau" }] });
    const first = band(el)!.options;
    el.requestUpdate();
    await el.updateComplete;
    expect(band(el)!.options).toBe(first);
    expect(band(await mount(config()))).toBeNull(); // nicht eingeschaltet
  });

  it("bleibt aus, wo ein Laufband aus ist: pro Display abgeschaltet, Fernseher, Videostream", async () => {
    expect(band(await mount(withBand({ ticker: false })))).toBeNull();
    expect(band(await mount(withBand({ profile: "tv" })))).toBeNull();
    expect(band(await mount(withBand(), hassWith(), true))).toBeNull();
  });

  it("nacheinander kommen Nachrichten auch am Fernseher – nicht im Videostream, auf E-Ink oder abgeschaltet", async () => {
    const fade = (display: Partial<DisplayConfig> = {}, extra: Record<string, unknown> = {}) => {
      const c = withBand(display);
      c.design = { ...c.design, ...extra, news_band: { ...c.design.news_band, flow: "fade" } } as AmbiframeConfig["design"];
      return c;
    };
    const tv = await mount(fade({ profile: "tv" }));
    expect(band(tv)).not.toBeNull();
    expect(tv.ctx.ticker).toBe(false); // andere Bewegungen am Fernseher bleiben wie bisher
    band(tv)!.items = [{ title: "Eins", source: "A", summary: "", link: "", image: "", published: null }];
    await band(tv)!.updateComplete;
    expect(band(tv)!.shadowRoot!.querySelector(".lane.fade")).not.toBeNull();
    expect(band(await mount(fade({ profile: "tv", ticker: false })))).toBeNull();
    expect(band(await mount(fade(), hassWith(), true))).toBeNull();
    expect(band(await mount(fade({}, { theme: "eink" })))).toBeNull();
  });

  it("nur zu den eingestellten Zeiten – und geht zur vollen Zeit von selbst an und aus", async () => {
    vi.useFakeTimers({ toFake: ["Date", "setInterval", "clearInterval"] });
    const at = (h: number, m: number) => vi.setSystemTime(new Date(2027, 0, 5, h, m));
    const c = withBand();
    c.design.news_band!.times = [{ after: "06:00", before: "09:00" }, { after: "22:00", before: "01:00" }];
    at(8, 59);
    const el = await mount(c);
    expect(band(el)).not.toBeNull();
    at(9, 0);
    vi.advanceTimersByTime(5000);
    await el.updateComplete;
    expect(band(el)).toBeNull();
    at(0, 30); // über Mitternacht
    vi.advanceTimersByTime(5000);
    await el.updateComplete;
    expect(band(el)).not.toBeNull();
    c.design.news_band!.times = [];
    at(12, 0);
    expect(band(await mount(c))).not.toBeNull(); // leer = immer
  });

  it("Größe: Höhe und Schrift wachsen, die Kacheln rücken nur um das Mehr zusammen; normal bleibt alles gleich", async () => {
    const size = async (ticker_size?: string, display: Partial<DisplayConfig> = {}) => {
      const c = withBand(display);
      c.design = { ...c.design, ticker_look: "float", ...(ticker_size ? { ticker_size } : {}) } as AmbiframeConfig["design"];
      const el = await mount(c);
      await el.updateComplete;
      return [el.style.getPropertyValue("--af-dock"), el.style.getPropertyValue("--af-tick"), el.dock.lift];
    };
    expect(await size()).toEqual(["52px", "1", 0]);
    expect(await size("xlarge")).toEqual(["79px", "1.7", 27]);
    expect(await size("xlarge", { design: { ticker_size: "normal" } } as never)).toEqual(["52px", "1", 0]);
    expect(await size(undefined, { design: { ticker_size: "large" } } as never)).toEqual(["65px", "1.35", 13]);
  });
});

describe("Laufband für Zuhause: Zeilen wählen und mischen", () => {
  const cfg = (items: unknown[], news?: Record<string, unknown>, display: Partial<DisplayConfig> = {}) => {
    const c = config(display);
    c.design = { ...c.design, home_ticker: items, ...(news ? { news_band: news } : {}) } as AmbiframeConfig["design"];
    return c;
  };
  const fenster = ent("binary_sensor.fenster", "on", { friendly_name: "Fenster Bad" }, 300);
  const band = (el: El) => el.shadowRoot!.querySelector(".hticker") as HTMLElement | null;

  it("lässt abgeschaltete Zeilen und Zeilen für andere Displays weg", async () => {
    expect(band(await mount(cfg([{ entity: "binary_sensor.fenster", enabled: false }]), hassWith(fenster)))).toBeNull();
    expect(band(await mount(cfg([{ entity: "binary_sensor.fenster", displays: ["anderes"] }]), hassWith(fenster)))).toBeNull();
    expect(band(await mount(cfg([{ entity: "binary_sensor.fenster", displays: ["test"] }]), hassWith(fenster)))).not.toBeNull();
  });

  it("meldet mit einer Sammelzeile jeden Akku unter der Schwelle – außer den ausgenommenen", async () => {
    const akku = (id: string, level: string, name: string) => ent(id, level, { friendly_name: name, device_class: "battery", unit_of_measurement: "%" });
    const hass = hassWith(akku("sensor.flur_battery", "8", "Flur Battery"), akku("sensor.bad_battery", "60", "Bad Battery"), akku("sensor.auto_battery", "5", "Auto Battery"));
    const el = await mount(cfg([{ kind: "batteries", below: 15, exclude: ["sensor.auto_battery"] }]), hass);
    expect(band(el)!.textContent).toMatch(/Flur 8 %/);
    expect(band(el)!.textContent).not.toMatch(/Bad|Auto/);
  });

  it("mischt auf Wunsch beide Bänder: Zeilen von Zuhause laufen im Nachrichten-Band vorweg", async () => {
    const mixed = await mount(cfg([{ entity: "binary_sensor.fenster" }], { enabled: true, mix: true }), hassWith(fenster));
    expect(band(mixed)).toBeNull(); // kein zweites Band
    const news = mixed.shadowRoot!.querySelector("af-news.newsband") as El;
    expect(news.lead.map((l: { text: string }) => l.text).join()).toContain("Fenster Bad");
    await news.updateComplete;
    await new Promise((r) => requestAnimationFrame(r)); // die Spur füllt sich im nächsten Bild
    expect(news.shadowRoot!.querySelector(".track .home")!.textContent).toContain("Fenster Bad"); // auch bevor Meldungen geladen sind
    // ohne Mischen: zwei Bänder, das für Zuhause eine Zeile höher
    const two = await mount(cfg([{ entity: "binary_sensor.fenster" }], { enabled: true }), hassWith(fenster));
    expect(band(two)!.classList.contains("up")).toBe(true);
    // wo das Nachrichten-Band aus ist (Fernseher), steht das Laufband für Zuhause weiter allein
    const tv = await mount(cfg([{ entity: "binary_sensor.fenster" }], { enabled: true, mix: true }, { profile: "tv" }), hassWith(fenster));
    expect(band(tv)).not.toBeNull();
  });
});

describe("Warnungen im Laufband (DWD, NINA)", () => {
  const nina = ent("binary_sensor.nina_1", "on", { headline: "Gefahrendurchsage: Gasaustritt in Musterstadt", severity: "Severe", sender: "Stadt", expires: new Date(Date.now() + 3 * 3600e3).toISOString() });
  const ninaRuhig = ent("binary_sensor.nina_2", "off", { headline: "Alte Meldung", severity: "Minor", sender: "Stadt" });
  const dwd = ent("sensor.dwd_aktuell", "3", { warning_count: 2, warning_1_headline: "Amtliche WARNUNG vor STARKREGEN", warning_1_level: 2, warning_2_name: "Sturmböen", warning_2_level: 3 });
  const cfg = (items: unknown[]) => {
    const c = config();
    c.design = { ...c.design, home_ticker: items } as AmbiframeConfig["design"];
    return c;
  };
  const text = (el: El) => el.shadowRoot!.querySelector(".hticker")!.textContent!.replace(/\s+/g, " ");

  it("zeigt aktive Warnungen mit ihrem Text – automatisch aus NINA und DWD, ohne ruhige Sensoren", async () => {
    const el = await mount(cfg([{ kind: "warnings" }]), hassWith(nina, ninaRuhig, dwd));
    const t = text(el);
    expect(t).toMatch(/Gasaustritt in Musterstadt/);
    expect(t).toMatch(/STARKREGEN/);
    expect(t).toMatch(/Sturmböen/); // DWD: „name“, wenn es keine „headline“ gibt
    expect(t).not.toMatch(/Alte Meldung/);
    // schwere Warnungen in Warnfarbe (das laufende Band setzt die Liste doppelt – daher verschiedene Texte zählen)
    expect(new Set([...el.shadowRoot!.querySelectorAll(".hticker span.bad")].map((x) => x.textContent)).size).toBe(2);
  });

  it("nimmt nur die gewählten Entitäten und lässt schwere Warnungen vor anderen Zeilen laufen", async () => {
    const fenster = ent("binary_sensor.fenster", "on", { friendly_name: "Fenster Bad" }, 3000);
    const el = await mount(cfg([{ entity: "binary_sensor.fenster" }, { kind: "warnings", warn_entities: ["binary_sensor.nina_1"] }]), hassWith(fenster, nina, dwd));
    expect(text(el)).not.toMatch(/STARKREGEN/);
    expect(text(el).indexOf("Gasaustritt")).toBeLessThan(text(el).indexOf("Fenster Bad"));
  });

  it("zeigt nichts, solange keine Warnung aktiv ist", async () => {
    expect(await mount(cfg([{ kind: "warnings" }]), hassWith(ninaRuhig)).then((e) => e.shadowRoot!.querySelector(".hticker"))).toBeNull();
  });
});

describe("Laufband für Zuhause: stehen lassen, gruppieren, Einzelheiten", () => {
  const cfg = (items: unknown[], extra: Record<string, unknown> = {}, news?: Record<string, unknown>) => {
    const c = config();
    c.design = { ...c.design, home_ticker: items, ...extra, ...(news ? { news_band: news } : {}) } as AmbiframeConfig["design"];
    return c;
  };
  const band = (el: El) => el.shadowRoot!.querySelector(".hticker") as HTMLElement | null;
  const fenster = (id: string, name: string, state = "on", secondsAgo = 1800) => ent(`binary_sensor.${id}`, state, { friendly_name: name }, secondsAgo);

  it("lässt ein Ereignis nach seinem Ende genau `hold` Minuten stehen – danach ist es weg", async () => {
    const { tickerLines } = await import("../src/util");
    const items = [{ entity: "binary_sensor.flur_bewegung", text: "Bewegung Flur", hold: 2 }];
    const memory = new Map();
    const t0 = Date.now();
    // der Sensor hat sich vor einer Stunde zuletzt geändert – gemerkt wird nur, was wir selbst gesehen haben
    const at = (min: number, state: string) => tickerLines(hassWith(ent("binary_sensor.flur_bewegung", state, {}, 3600)), items, t0 + min * 60e3, undefined, memory).map((l) => l.text);
    expect(at(0, "on")).toEqual([expect.stringMatching(/^Bewegung Flur · seit/)]);
    expect(at(1, "off")).toEqual([expect.stringMatching(/^Bewegung Flur · /)]); // vorbei, steht noch
    expect(at(2.5, "off")).toEqual([]); // 2 Minuten nach dem letzten Treffer: weg
    expect(tickerLines(hassWith(ent("binary_sensor.flur_bewegung", "off")), [{ ...items[0], hold: 0 }], 1_000_000, undefined, new Map())).toEqual([]); // ohne hold: nur solange es zutrifft
  });

  it("erkennt nach einem Neuladen ein gerade beendetes Ein/Aus-Ereignis über seine letzte Änderung wieder", async () => {
    const { tickerLines } = await import("../src/util");
    const items = [{ entity: "binary_sensor.klingel", text: "Es hat geklingelt", hold: 2 }];
    expect(tickerLines(hassWith(ent("binary_sensor.klingel", "off", {}, 60)), items, Date.now(), undefined, new Map()).map((l) => l.text)).toEqual([expect.stringMatching(/^Es hat geklingelt/)]);
    expect(tickerLines(hassWith(ent("binary_sensor.klingel", "off", {}, 600)), items, Date.now(), undefined, new Map())).toEqual([]);
  });

  it("hängt bei einer Schwelle keinen Wert an, wenn der eigene Text schon Platzhalter hat", async () => {
    const { tickerLines } = await import("../src/util");
    const hass = hassWith(ent("sensor.pakete", "2", { unit_of_measurement: "parcels", heute: 1 }));
    const line = (text: string) => tickerLines(hass, [{ entity: "sensor.pakete", above: 0, text }], Date.now(), undefined, new Map())[0]?.text;
    expect(line("Pakete: {heute} heute")).toBe("Pakete: 1 heute");
    expect(line("Pakete")).toMatch(/^Pakete 2,0 parcels$/);
  });

  it("fasst eine Gruppe zu einer Zeile zusammen: Platzhalter, Mindestanzahl, Einzelheiten je Entität", async () => {
    const hass = hassWith(fenster("bad", "Bad"), fenster("kueche", "Küche"), fenster("flur", "Flur", "off"));
    const items: HomeTickerItem[] = [{ kind: "group", entities: ["binary_sensor.bad", "binary_sensor.kueche", "binary_sensor.flur"], text: "{n} Fenster offen" }];
    const el = await mount(cfg(items), hass);
    expect(band(el)!.textContent).toContain("2 Fenster offen");
    expect(band(el)!.textContent).not.toMatch(/Bad|Küche/); // statt vieler Zeilen eine
    const { tickerLines } = await import("../src/util");
    const [line] = tickerLines(hass, items);
    expect(line.detail!.rows!.map((r) => r.name)).toEqual(["Bad", "Küche"]);
    expect(tickerLines(hass, [{ ...items[0], min: 3 }])).toEqual([]); // erst ab 3
    expect(tickerLines(hass, [{ ...items[0], text: undefined }])[0].text).toBe("Bad, Küche"); // leer = die Namen
  });

  it("öffnet beim Antippen die Einzelheiten, schließt beim Antippen und lässt das Dashboard in Ruhe", async () => {
    const el = await mount(cfg([{ kind: "group", entities: ["binary_sensor.bad", "binary_sensor.kueche"], text: "{n} Fenster offen" }]), hassWith(fenster("bad", "Bad"), fenster("kueche", "Küche")));
    (band(el)!.querySelector("span.tap") as HTMLElement).click();
    await el.updateComplete;
    const box = el.shadowRoot!.querySelector(".tdetail");
    expect(box!.textContent).toContain("2 Fenster offen");
    expect(box!.textContent).toMatch(/Bad[\s\S]*Küche/);
    expect(el.controlOpen).toBeFalsy(); // der Tipp hat nicht das Dashboard geöffnet
    el.onTap({ composedPath: () => [], stopPropagation: () => undefined } as unknown as Event);
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(":not(.leaving) > .tdetail")).toBeNull();
  });

  it("lässt sich abschalten: global und pro Zeile", async () => {
    const hass = hassWith(fenster("bad", "Bad"));
    const line = { entity: "binary_sensor.bad", text: "Bad offen" };
    expect(band(await mount(cfg([line], { ticker_detail: false }), hass))!.querySelector("span.tap")).toBeNull();
    expect(band(await mount(cfg([{ ...line, detail: false }]), hass))!.querySelector("span.tap")).toBeNull();
    expect(band(await mount(cfg([line]), hass))!.querySelector("span.tap")).not.toBeNull();
  });

  it("öffnet die Einzelheiten auch aus dem gemischten Nachrichten-Band", async () => {
    const el = await mount(cfg([{ entity: "binary_sensor.bad", text: "Bad offen" }], {}, { enabled: true, mix: true }), hassWith(fenster("bad", "Bad")));
    const news = el.shadowRoot!.querySelector("af-news.newsband") as El;
    await news.updateComplete;
    await new Promise((r) => requestAnimationFrame(r)); // die Spur füllt sich im nächsten Bild
    (news.shadowRoot!.querySelector(".track .home.tap") as HTMLElement).click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".tdetail")!.textContent).toContain("Bad offen");
  });

  it("zeigt bei Warnungen den vollen Text, Stufe, Sender und Ablaufzeit", async () => {
    const { warningLines } = await import("../src/util");
    const [w] = warningLines(hassWith(ent("binary_sensor.nina_x", "on", { headline: "Sturm", severity: "Severe", sender: "Leitstelle", description: "Starke Böen.", recommended_actions: "Fenster schließen.", expires: new Date(Date.now() + 3600e3).toISOString() })));
    expect(w.detail!.body).toBe("Starke Böen.\n\nFenster schließen.");
    expect(w.detail!.rows!.map((r) => r.name).length).toBe(3);
  });
});

describe("Laufband für Zuhause: Bereiche und Werte im Text", () => {
  it("nennt in Gruppen auf Wunsch die Bereiche – doppelte nur einmal", async () => {
    const { tickerLines } = await import("../src/util");
    const hass = hassWith(ent("binary_sensor.flur_1", "on", { friendly_name: "Flur Melder Belegung" }), ent("binary_sensor.flur_2", "on", { friendly_name: "Flur Melder 2" }), ent("binary_sensor.keller", "on", { friendly_name: "Keller Melder" }));
    Object.assign(hass, {
      entities: { "binary_sensor.flur_1": { entity_id: "binary_sensor.flur_1", area_id: "flur" }, "binary_sensor.flur_2": { entity_id: "binary_sensor.flur_2", area_id: "flur" }, "binary_sensor.keller": { entity_id: "binary_sensor.keller", device_id: "d1" } },
      devices: { d1: { area_id: "keller" } },
      areas: { flur: { area_id: "flur", name: "Flur" }, keller: { area_id: "keller", name: "Keller" } },
    });
    const [line] = tickerLines(hass, [{ kind: "group", entities: ["binary_sensor.flur_1", "binary_sensor.flur_2", "binary_sensor.keller"], text: "Bewegung: {names}", names: "area" }]);
    expect(line.text).toBe("Bewegung: Flur, Keller");
    expect(line.detail!.rows!.map((r) => r.name)).toEqual(["Flur · Flur Melder Belegung", "Flur · Flur Melder 2", "Keller · Keller Melder"]);
  });

  it("setzt Zustand, Attribute und andere Entitäten in den Text – Zeitpunkte als Uhrzeit, Unbekanntes bleibt stehen", async () => {
    const { tickerLines } = await import("../src/util");
    const end = new Date();
    end.setHours(17, 5, 0, 0);
    const hass = hassWith(
      ent("binary_sensor.auto_laedt", "on", { friendly_name: "Auto lädt", message: "Wallbox" }),
      ent("sensor.akku", "48", { unit_of_measurement: "%" }),
      ent("sensor.fertig", end.toISOString(), { device_class: "timestamp" }),
      ent("sensor.weg", "unavailable"),
    );
    const text = (t: string) => tickerLines(hass, [{ entity: "binary_sensor.auto_laedt", text: t }])[0].text.replace(/ · seit.*$/, "");
    expect(text("Lädt an {message} · {sensor.akku} · fertig {sensor.fertig}")).toBe("Lädt an Wallbox · 48 % · fertig 17:05");
    expect(text("{state} {sensor.weg} {sensor.gibtsnicht} {foo}")).toBe("on – {sensor.gibtsnicht} {foo}");
  });
});

describe("Laufband für Zuhause: Zustände wählen", () => {
  it("versteht mehrere Zustände und „alle außer“ – und zeigt Zustände wie Home Assistant", async () => {
    const { tickerLines } = await import("../src/util");
    const hass = hassWith(ent("sensor.sauger_fehler", "main_brush_jammed"), ent("vacuum.sauger", "returning"));
    Object.assign(hass, { formatEntityState: (s: HassEntity) => (s.state === "main_brush_jammed" ? "Hauptbürste blockiert" : s.state) });
    expect(tickerLines(hass, [{ entity: "sensor.sauger_fehler", state: "!none", text: "Saugroboter: {state}" }])[0].text).toMatch(/^Saugroboter: Hauptbürste blockiert/);
    expect(tickerLines(hass, [{ entity: "vacuum.sauger", state: "cleaning, returning", text: "Sauger unterwegs" }])).toHaveLength(1);
    expect(tickerLines(hassWith(ent("sensor.sauger_fehler", "none")), [{ entity: "sensor.sauger_fehler", state: "!none" }])).toEqual([]);
  });
});

describe("Laufband für Zuhause: Tempo und Laufen", () => {
  const cfg = (extra: Record<string, unknown>) => {
    const c = config();
    c.design = { ...c.design, home_ticker: [{ entity: "binary_sensor.fenster", text: "Fenster offen" }], ...extra } as AmbiframeConfig["design"];
    return c;
  };
  const sized = (el: El, band: number, track: number) => {
    const b = el.shadowRoot!.querySelector(".hticker") as HTMLElement;
    Object.defineProperty(b, "clientWidth", { configurable: true, get: () => band });
    Object.defineProperty(b.querySelector(".measure")!, "scrollWidth", { configurable: true, get: () => track });
  };

  it("läuft nur, wenn der Text nicht ins Band passt – und dann mit dem eingestellten Tempo", async () => {
    const el = await mount(cfg({ home_ticker_speed: 20 }), hassWith(ent("binary_sensor.fenster", "on")));
    sized(el, 1000, 2400); // passt nicht
    el.requestUpdate();
    await el.updateComplete;
    await el.updateComplete;
    const band = el.shadowRoot!.querySelector(".hticker") as HTMLElement;
    expect(band.classList.contains("run")).toBe(true);
    // die laufende Spur füllt tickerFrame selbst – Lit setzt dort keine Zeilen
    expect(band.querySelector(".lane")!.children.length).toBe(0);
  });

  it("hängt neue Meldungen direkt hinter die laufende an, statt die Runde neu zu mischen", async () => {
    const { nextTickerLine } = await import("../src/util");
    const seen = new Set<string>();
    const a = { text: "Trockner läuft" }, b = { text: "Fenster offen" }, c = { text: "Auto lädt 41 %" };
    expect(nextTickerLine([a, b], seen)).toBe(a);
    const neu = { text: "Haustür offen" };
    expect(nextTickerLine([neu, a, b], seen)).toBe(neu); // neu kommt vor dem Rest der Runde
    expect(nextTickerLine([neu, a, b], seen)).toBe(b);
    expect(nextTickerLine([neu, a, b], seen)).toBe(neu); // Runde vorbei: von vorn
    seen.clear();
    nextTickerLine([c], seen);
    expect(nextTickerLine([{ text: "Auto lädt 42 %" }, b], seen)).toBe(b); // andere Zahl = dieselbe Zeile
    expect(nextTickerLine([{ text: "Fenster 1" }, { text: "Fenster 2" }], new Set(["|Fenster 1"])).text).toBe("Fenster 2");
  });

  it("nacheinander: ab zwei Zeilen immer nur eine, eine einzelne steht einfach da", async () => {
    const two = [{ entity: "binary_sensor.fenster", text: "Fenster offen" }, { entity: "binary_sensor.tuer", text: "Tür offen" }];
    const show = async (home_ticker: unknown[]) => {
      const el = await mount(cfg({ home_ticker, home_ticker_flow: "fade" }), hassWith(ent("binary_sensor.fenster", "on"), ent("binary_sensor.tuer", "on")));
      sized(el, 1000, 300); // passt alles nebeneinander
      el.requestUpdate();
      await el.updateComplete;
      await new Promise((r) => setTimeout(r, 60));
      return el.shadowRoot!.querySelector(".hticker .lane")!;
    };
    const lane = await show(two);
    expect([lane.classList.contains("fade"), lane.querySelectorAll(".q").length]).toEqual([true, 1]);
    const one = await show(two.slice(0, 1));
    expect([one.classList.contains("fade"), one.textContent!.includes("Fenster offen")]).toEqual([false, true]);
  });

  it("steht still, wenn alles hineinpasst – auch bei vielen Zeilen", async () => {
    const el = await mount(cfg({}), hassWith(ent("binary_sensor.fenster", "on")));
    sized(el, 1000, 300);
    el.requestUpdate();
    await el.updateComplete;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".hticker")!.classList.contains("run")).toBe(false);
  });
});

describe("Laufband: Warnungen stehen fest", () => {
  const wasser = ent("binary_sensor.wasser", "on", { friendly_name: "Wasser" });
  const fenster = ent("binary_sensor.fenster", "on", { friendly_name: "Fenster" });
  const cfg = (items: unknown[], news?: Record<string, unknown>, display: Partial<DisplayConfig> = {}) => {
    const c = config(display);
    c.design = { ...c.design, home_ticker: items, ...(news ? { news_band: news } : {}) } as AmbiframeConfig["design"];
    return c;
  };
  const both = [{ entity: "binary_sensor.fenster" }, { entity: "binary_sensor.wasser", pin: true }];
  const q = (el: El, sel: string) => el.shadowRoot!.querySelector(sel) as (El & HTMLElement) | null;
  const text = (el: Element | null) => el?.textContent!.replace(/[\s•]+/g, " ").trim();
  const frame = () => new Promise((r) => setTimeout(r, 60));

  it("steht links in Warnfarbe, der Rest läuft daneben ohne sie; nur auf Wunsch", async () => {
    const el = await mount(cfg(both), hassWith(wasser, fenster));
    await frame();
    expect(text(q(el, ".pin .lane .q"))).toBe("Wasser");
    expect(q(el, ".pin .lane span")!.classList.contains("bad")).toBe(true);
    expect(text(q(el, ".hticker"))).not.toContain("Wasser");
    expect(el.style.getPropertyValue("--af-dock")).toBe("38px"); // weiter ein Band
    const off = await mount(cfg([both[0], { entity: "binary_sensor.wasser" }]), hassWith(wasser, fenster));
    expect([q(off, ".pin"), text(q(off, ".hticker"))!.includes("Wasser")]).toEqual([null, true]);
  });

  it("ist sonst nichts zu zeigen, bleibt sie eine ganz normale Zeile; ebenso, wo nichts wechseln kann", async () => {
    const alone = await mount(cfg(both), hassWith(wasser));
    expect([q(alone, ".pin"), text(q(alone, ".hticker"))!.includes("Wasser")]).toEqual([null, true]);
    const stream = await mount(cfg(both), hassWith(wasser, fenster), true);
    expect([q(stream, ".pin"), text(q(stream, ".hticker"))!.indexOf("Wasser")]).toEqual([null, 0]);
  });

  it("gemischt: steht neben den Nachrichten, die beim Kommen und Gehen nicht neu anfangen", async () => {
    const c = cfg(both, { enabled: true, mix: true });
    const el = await mount(c, hassWith(fenster));
    const news = q(el, ".newsband")!;
    expect(q(el, ".pin")).toBeNull();
    el.hass = hassWith(wasser, fenster);
    await el.updateComplete;
    expect(text(q(el, ".pin .ghost"))).toBe("Wasser");
    expect(q(el, ".newsband")).toBe(news);
    expect(news.lead.map((l: { base: string }) => l.base)).toEqual(["Fenster"]);
  });

  it("mehrere wechseln sich im festen Feld ab, eine neue erscheint sofort", async () => {
    const rauch = ent("binary_sensor.rauch", "on", { friendly_name: "Rauch" });
    const c = cfg([...both, { entity: "binary_sensor.rauch", pin: true }]);
    const el = await mount(c, hassWith(wasser, fenster));
    await frame();
    const lane = q(el, ".pin .lane");
    el.hass = hassWith(rauch, fenster);
    await el.updateComplete;
    await frame();
    expect(q(el, ".pin .lane")).not.toBe(lane);
    expect(text(q(el, ".pin .lane .q"))).toBe("Rauch");
    el.hass = hassWith(wasser, rauch, fenster);
    await el.updateComplete;
    expect(text(q(el, ".pin .ghost"))).toBe("Wasser Rauch");
  });

  it("Nachrichten auf dem Display aus: das Band für Zuhause blendet und läuft trotzdem", async () => {
    const c = cfg([both[0], { entity: "binary_sensor.wasser" }], { enabled: true }, { ticker: false });
    const run = async () => {
      const el = await mount(c, hassWith(wasser, fenster));
      const b = q(el, ".hticker")!;
      Object.defineProperty(b, "clientWidth", { configurable: true, get: () => 100 });
      Object.defineProperty(b.querySelector(".measure")!, "scrollWidth", { configurable: true, get: () => 900 });
      el.requestUpdate();
      await el.updateComplete;
      await el.updateComplete;
      return [q(el, ".newsband"), b.classList.contains("run"), !!b.querySelector(".lane.fade")];
    };
    expect(await run()).toEqual([null, true, false]);
    c.displays[0].profile = "tv"; // am Fernseher statt abgeschnittener Zeilen
    expect(await run()).toEqual([null, true, true]);
    delete c.displays[0].profile;
    (c.design as Record<string, unknown>).home_ticker_flow = "fade";
    expect(await run()).toEqual([null, true, true]);
  });
});

describe("Laufbänder pro Seite ausblenden", () => {
  const cfg = (tickers?: string, mix = false) => {
    const c = config();
    c.pages[0] = { ...c.pages[0], ...(tickers ? { tickers } : {}) } as AmbiframeConfig["pages"][0];
    c.design = { ...c.design, home_ticker: [{ entity: "binary_sensor.fenster", text: "Fenster offen" }], news_band: { enabled: true, mix } } as AmbiframeConfig["design"];
    return c;
  };
  const hass = () => hassWith(ent("binary_sensor.fenster", "on"));
  const bands = async (c: AmbiframeConfig) => {
    const el = await mount(c, hass());
    return { home: !!el.shadowRoot!.querySelector(".hticker"), news: !!el.shadowRoot!.querySelector("af-news.newsband") };
  };

  it("blendet je nach Seite das Nachrichten-Laufband, das für Zuhause oder beide aus", async () => {
    expect(await bands(cfg())).toEqual({ home: true, news: true });
    expect(await bands(cfg("no_news"))).toEqual({ home: true, news: false });
    expect(await bands(cfg("no_home"))).toEqual({ home: false, news: true });
    expect(await bands(cfg("none"))).toEqual({ home: false, news: false });
  });

  it("zeigt gemischt die Zeilen von Zuhause allein, wenn die Seite nur die Nachrichten ausblendet", async () => {
    expect(await bands(cfg("no_news", true))).toEqual({ home: true, news: false });
  });
});

describe("Video-Seite: weiter erst nach dem Video", () => {
  const cfg = (untilEnd: boolean) => {
    const c = config();
    c.pages = [
      { id: "video", name: "Video", duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [{ id: "v", type: "newsvideo", x: 0, y: 0, w: 12, h: 8, options: { until_end: untilEnd } }] },
      { id: "zwei", name: "Zwei", duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [] },
    ] as unknown as AmbiframeConfig["pages"];
    c.displays[0].playlist = [{ page: "video" }, { page: "zwei" }];
    return c;
  };
  const ended = (el: El) => el.shadowRoot!.querySelector("af-page")!.shadowRoot!.querySelector("af-newsvideo")!.dispatchEvent(new CustomEvent("af-video-end", { bubbles: true, composed: true }));

  it("bleibt über die Dauer hinaus auf der Seite und schaltet beim Ende des Videos weiter", async () => {
    vi.useFakeTimers();
    const el = await mount(cfg(true));
    el.showPage("video");
    await el.updateComplete;
    vi.advanceTimersByTime(60e3); // Dauer der Seite: 30 s – sie bleibt trotzdem
    await el.updateComplete;
    expect(el.currentPageId).toBe("video");
    ended(el);
    await el.updateComplete;
    expect(el.currentPageId).toBe("zwei");
  });

  it("eine lange Sendung hält die Seite, solange sie läuft – bleibt sie hängen, geht es nach einer halben Minute weiter", async () => {
    vi.useFakeTimers();
    const el = await mount(cfg(true));
    el.showPage("video");
    await el.updateComplete;
    const alive = () => el.shadowRoot!.querySelector("af-page")!.shadowRoot!.querySelector("af-newsvideo")!.dispatchEvent(new CustomEvent("af-video-alive", { bubbles: true, composed: true }));
    for (let i = 0; i < 60; i++) {
      vi.advanceTimersByTime(10e3);
      alive();
    }
    await el.updateComplete;
    expect(el.currentPageId).toBe("video"); // 10 Minuten
    vi.advanceTimersByTime(31e3);
    await el.updateComplete;
    expect(el.currentPageId).toBe("zwei");
  });

  it("schaltet ohne die Option nach der festen Dauer weiter und ignoriert das Ende des Videos", async () => {
    vi.useFakeTimers();
    const el = await mount(cfg(false));
    el.showPage("video");
    await el.updateComplete;
    ended(el);
    await el.updateComplete;
    expect(el.currentPageId).toBe("video");
    vi.advanceTimersByTime(31e3);
    await el.updateComplete;
    expect(el.currentPageId).toBe("zwei");
  });

  it("wartet höchstens 5 Minuten auf ein Video", async () => {
    vi.useFakeTimers();
    const el = await mount(cfg(true));
    el.showPage("video");
    await el.updateComplete;
    vi.advanceTimersByTime(5 * 60e3 + 1000);
    await el.updateComplete;
    expect(el.currentPageId).toBe("zwei");
  });
});

describe("Fotos tönen", () => {
  it("legt je Option die passende Tönung über das Foto – aus und fehlend = Originalfarben", async () => {
    await import("../src/display/page");
    const el = document.createElement("af-page") as El;
    el.hass = { states: {} } as unknown as Hass;
    el.grid = { w: 1280, h: 800, padX: 56, padY: 48, gap: 16, cols: 12, rows: 8 };
    el.orientation = "landscape";
    el.page = { id: "p", name: "P", duration: 30, background: { type: "photo" }, palette: "normal", widgets: [] };
    el.photo = { url: "a.jpg", credit: "" };
    document.body.appendChild(el);
    for (const [tint, cls] of [[undefined, null], ["off", null], ["accent", "tint accent"], ["duotone", "tint duotone"]] as const) {
      el.ctx = { tiles: false, gap: 16, config: { design: { photo_tint: tint } } };
      await el.updateComplete;
      expect(el.shadowRoot!.querySelector(".tint")?.getAttribute("class") ?? null).toBe(cls);
    }
    // nur über Fotos, nicht über Kamera oder Farbe
    el.page = { ...el.page, background: { type: "color", color: "#123" } };
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".tint")).toBeNull();
    el.remove();
  });

  it("Originalfarben: keine Tönung, Foto ohne Abendfilter; Lebendigkeit nur ohne still", async () => {
    await import("../src/display/page");
    const el = document.createElement("af-page") as El;
    el.hass = { states: {} } as unknown as Hass;
    el.grid = { w: 1280, h: 800, padX: 56, padY: 48, gap: 16, cols: 12, rows: 8 };
    el.orientation = "landscape";
    el.page = { id: "p", name: "P", duration: 30, background: { type: "photo", original: true, fx: "bokeh" }, palette: "normal", widgets: [] };
    el.photo = { url: "a.jpg", credit: "" };
    el.ctx = { tiles: false, gap: 16, config: { design: { photo_tint: "duotone" } } };
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".tint")).toBeNull();
    expect(el.shadowRoot!.querySelectorAll(".pfx.bokeh i").length).toBe(12);
    el.ctx = { ...el.ctx, still: true };
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".pfx")).toBeNull();
    el.remove();
  });
  it("Wetter im Hintergrund: bewegtes Bild vom Wetter der Seite, bei still ruhig, ohne Wetter nichts", async () => {
    await import("../src/display/page");
    const el = document.createElement("af-page") as El;
    el.hass = { states: { "weather.a": { entity_id: "weather.a", state: "rainy", attributes: {} } } } as unknown as Hass;
    el.grid = { w: 1280, h: 800, padX: 56, padY: 48, gap: 16, cols: 12, rows: 8 };
    el.orientation = "landscape";
    el.page = { id: "p", name: "P", duration: 30, background: { type: "none", weather_art: "full" }, palette: "normal", widgets: [] };
    el.ctx = { tiles: false, gap: 16, config: { design: {} } };
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".wbg.full svg.art.rainy")).toBeTruthy();
    el.ctx = { ...el.ctx, still: true };
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".wbg svg.art")).toBeNull();
    expect(el.shadowRoot!.querySelector(".wbg svg")).toBeTruthy();
    el.hass = { states: {} } as unknown as Hass;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".wbg")).toBeNull();
    el.remove();
  });
});

describe("Hochkant-Fotos", () => {
  it("erkennt Hochkant und zeigt Paar bzw. ganzes Foto", async () => {
    const { tallPhoto } = await import("../src/data");
    expect(tallPhoto({ w: 3000, h: 4000 })).toBe(true);
    expect(tallPhoto({ w: 4000, h: 3000 })).toBe(false);
    expect(tallPhoto({ w: 1000, h: 1050 })).toBe(false);
    await import("../src/display/page");
    const el = document.createElement("af-page") as El;
    el.hass = { states: {} } as unknown as Hass;
    el.grid = { w: 1280, h: 800, padX: 56, padY: 48, gap: 16, cols: 12, rows: 8 };
    el.orientation = "landscape";
    el.ctx = { tiles: false, gap: 16, config: { design: {} } };
    el.page = { id: "p", name: "P", duration: 30, background: { type: "photo" }, palette: "normal", widgets: [] };
    el.photo = { url: "a.jpg", credit: "", pair: "b.jpg" };
    document.body.appendChild(el);
    await el.updateComplete;
    const duo = el.shadowRoot!.querySelectorAll(".photo.duo i");
    expect(duo.length).toBe(2);
    expect((duo[1] as HTMLElement).getAttribute("style")).toContain("b.jpg");
    el.photo = { url: "a.jpg", credit: "", fit: true };
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".photo.fit")?.getAttribute("style")).toContain('--img:url("a.jpg")');
    el.remove();
  });
});

describe("Bewegung pro Kachel", () => {
  it("eine Kachel still, eine mit eigener Dauer – der Rest wie die Seite", async () => {
    await import("../src/display/page");
    const el = document.createElement("af-page") as El;
    el.hass = { states: {} } as unknown as Hass;
    el.grid = { w: 1280, h: 800, padX: 56, padY: 48, gap: 16, cols: 12, rows: 8 };
    el.orientation = "landscape";
    el.ctx = { tiles: false, config: { design: {} } };
    const w = (id: string, x: number, look?: object) => ({ id, type: "text", x, y: 0, w: 4, h: 2, options: { text: id }, look });
    el.page = { id: "p", name: "P", duration: 30, background: { type: "none" }, palette: "normal", widgets: [w("still", 0, { motion: "off" }), w("tor", 4, { motion_duration: 2.2 }), w("rest", 8)] };
    document.body.append(el);
    await el.updateComplete;
    const cell = (id: string) => el.shadowRoot!.querySelector(`[data-widget="${id}"]`) as HTMLElement;
    const ctx = (id: string) => (cell(id).firstElementChild as unknown as { ctx: { motion: { style: string; duration: number } } }).ctx;
    expect(cell("still").getAttribute("style")).toContain("--af-card-anim:none");
    expect(ctx("still").motion.style).toBe("off");
    expect(cell("tor").getAttribute("style")).toContain("--af-tempo:2");
    expect(ctx("tor").motion.duration).toBe(2.2);
    expect(cell("rest").getAttribute("style")).not.toContain("--af-tempo");
    expect(ctx("rest").motion.duration).toBe(1.1);
    el.remove();
  });
});

describe("Akku-Kamera schonen", () => {
  it("alle Displays zeigen das eine Standbild von HA – kein eigener Abruf; Vollbild behält das Kamera-Element", async () => {
    const ev = { id: "tuer", kind: "live", entity: "binary_sensor.tuer", to: "on", title: "Haustür", camera: "camera.tuer", enabled: true } as EventConfig;
    const hass = hassWith(ent("binary_sensor.tuer", "off"), ent("camera.tuer", "idle", { entity_picture: "/api/camera_proxy/camera.tuer?token=x" }));
    const calls: string[] = [];
    (hass as unknown as { callWS: (m: { type: string }) => Promise<unknown> }).callWS = async (m) => {
      calls.push(m.type);
      return m.type === "ambiframe/doorlog" ? [{ event: "tuer", at: new Date().toISOString(), url: "/api/ambiframe/snapshot/1-tuer.jpg?authSig=s" }] : [];
    };
    const el = await mount(config({}, [ev]), hass);
    vi.useFakeTimers();
    el.hass = hassWith(ent("binary_sensor.tuer", "on"), ent("camera.tuer", "idle", { entity_picture: "/api/camera_proxy/camera.tuer?token=x" }));
    (el.hass as unknown as { callWS: unknown }).callWS = (hass as unknown as { callWS: unknown }).callWS;
    await el.updateComplete;
    const cam = () => el.shadowRoot!.querySelector("af-camera-view") as unknown as { poster?: string };
    expect(cam().poster).toBe(""); // noch kein Bild: Platzhalter statt camera_proxy
    await vi.advanceTimersByTimeAsync(1600);
    await el.updateComplete;
    expect(calls).toContain("ambiframe/doorlog");
    expect(cam().poster).toContain("/api/ambiframe/snapshot/");
    const before = cam();
    (el.shadowRoot!.querySelector(".pip") as HTMLElement).dispatchEvent(new PointerEvent("pointerup", { bubbles: true, composed: true }));
    (el as unknown as { fullPip: () => void }).fullPip();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".camfull")).not.toBeNull();
    expect(cam()).toBe(before); // derselbe Stream, nicht neu verbunden
    vi.useRealTimers();
  });
});

describe("Klingelbild", () => {
  it("nimmt erst das frische Bild der Bewegung, dann das eigene – auch wenn es spät kommt; HD nur auf Knopfdruck", async () => {
    const ev = { id: "klingel", kind: "alarm", entity: "binary_sensor.klingel", to: "on", title: "Es klingelt", where: "Tür", camera: "camera.sd", camera_hd: "camera.hd", max: 60, enabled: true } as EventConfig;
    const now = () => new Date().toISOString();
    let list: unknown[] = [];
    const callWS = async (m: { type: string }) => (m.type === "ambiframe/doorlog" ? list : []);
    const withWS = (h: ReturnType<typeof hassWith>) => Object.assign(h, { callWS }) as ReturnType<typeof hassWith>;
    const el = await mount(config({}, [ev]), withWS(hassWith(ent("binary_sensor.klingel", "off"), ent("camera.sd", "idle"), ent("camera.hd", "idle"))));
    vi.useFakeTimers();
    el.hass = withWS(hassWith(ent("binary_sensor.klingel", "on"), ent("camera.sd", "idle"), ent("camera.hd", "idle")));
    await el.updateComplete;
    const cams = () => [...el.shadowRoot!.querySelectorAll(".alarm af-camera-view")] as unknown as { entity: string; poster?: string }[];
    expect(cams().map((c) => c.entity)).toEqual(["camera.sd"]);
    const old = { event: "bewegung", camera: "camera.sd", at: new Date(Date.now() - 60e3).toISOString(), url: "/alt.jpg" };
    list = [{ event: "einfahrt", camera: "camera.andere", at: now(), url: "/andere.jpg" }, old];
    await vi.advanceTimersByTimeAsync(2000);
    await el.updateComplete;
    expect(cams()[0].poster).toBe(""); // fremde Kamera oder altes Bild zählt nicht
    list = [{ event: "bewegung", camera: "camera.sd", at: now(), url: "/bewegung.jpg" }, old];
    await vi.advanceTimersByTimeAsync(1000);
    await el.updateComplete;
    expect(cams()[0].poster).toBe("/bewegung.jpg");
    await vi.advanceTimersByTimeAsync(6000);
    list = [{ event: "klingel", camera: "camera.sd", at: now(), url: "/klingel.jpg" }, ...list];
    await vi.advanceTimersByTimeAsync(1000);
    await el.updateComplete;
    expect(cams()[0].poster).toBe("/klingel.jpg");
    const first = cams()[0];
    (el.shadowRoot!.querySelector("[data-ahd]") as HTMLElement).click();
    await el.updateComplete;
    expect(cams().map((c) => c.entity)).toEqual(["camera.sd", "camera.hd"]);
    expect(cams()[0]).toBe(first); // das schnelle Bild läuft weiter
    vi.useRealTimers();
  });
});

describe("Kamera in groß", () => {
  it("kleines Bild mit „camera“, Vollbild mit „camera_hd“", async () => {
    const ev = { id: "tuer", kind: "live", entity: "binary_sensor.tuer", to: "on", title: "Tür", camera: "camera.tuer_sd", camera_hd: "camera.tuer_hd", enabled: true } as EventConfig;
    const el = await mount(config({}, [ev]));
    el.testEvent("tuer");
    await el.updateComplete;
    expect((el.shadowRoot!.querySelector(".pip af-camera-view") as unknown as { entity: string }).entity).toBe("camera.tuer_sd");
    (el as unknown as { fullPip: () => void }).fullPip();
    await el.updateComplete;
    expect((el.shadowRoot!.querySelector(".camfull af-camera-view") as unknown as { entity: string }).entity).toBe("camera.tuer_hd");
  });
});

describe("Zwei Kameras melden gleichzeitig", () => {
  it("springt nicht hin und her – beide Streams stehen nebeneinander", async () => {
    const cam = (id: string) => ({ id, kind: "live", entity: `binary_sensor.${id}`, to: "on", title: id, camera: `camera.${id}`, enabled: true }) as EventConfig;
    const el = await mount(config({}, [cam("vorne"), cam("hinten")]));
    el.testEvent("vorne");
    el.testEvent("hinten");
    el.testEvent("vorne");
    el.testEvent("hinten");
    await el.updateComplete;
    const views = [...el.shadowRoot!.querySelectorAll(".pip af-camera-view")] as unknown as { entity: string }[];
    expect(views.map((v) => v.entity)).toEqual(["camera.vorne", "camera.hinten"]);
    expect(el.shadowRoot!.querySelector(".pip.two")).toBeTruthy();
  });

  it("öffnet beide bildschirmfüllend, wenn „Zwei Kameras gleichzeitig: Vollbild“ an ist", async () => {
    const cam = (id: string) => ({ id, kind: "live", entity: `binary_sensor.${id}`, to: "on", title: id, camera: `camera.${id}`, both_full: true, enabled: true }) as EventConfig;
    const el = await mount(config({}, [cam("vorne"), cam("hinten")]));
    el.testEvent("vorne");
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".camfull")).toBeNull();
    el.testEvent("hinten");
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll(".camfull.two af-camera-view")).toHaveLength(2);
  });
});

describe("Passt nicht zusammen, Gäste-Modus, Tasten", () => {
  const withAreas = (h: Hass): Hass =>
    Object.assign(h, {
      areas: { buero: { area_id: "buero", name: "Büro" }, bad: { area_id: "bad", name: "Bad" } },
      entities: { "climate.buero": { area_id: "buero" }, "binary_sensor.fenster_buero": { area_id: "buero" }, "binary_sensor.fenster_bad": { area_id: "bad" } },
    }) as Hass;

  it("meldet offene Fenster bei laufender Heizung im selben Bereich, bei Regen und wenn niemand da ist", async () => {
    const { tickerLines } = await import("../src/util");
    const hass = withAreas(
      hassWith(
        ent("climate.buero", "heat", { hvac_action: "heating" }),
        ent("binary_sensor.fenster_buero", "on", { device_class: "window" }, 600),
        ent("binary_sensor.fenster_bad", "on", { device_class: "window" }, 600),
        ent("weather.home", "rainy"),
        ent("person.a", "not_home"),
      ),
    );
    const texts = tickerLines(hass, [{ kind: "conflicts" }]).map((l) => l.text);
    expect(texts).toEqual(["Büro: Fenster offen, Heizung läuft", "Regen – offen: Büro, Bad", "Niemand zu Hause – offen: Büro, Bad"]);
    // nur Heizung prüfen; frisch geöffnete Fenster (unter „erst nach“) zählen nicht
    expect(tickerLines(hass, [{ kind: "conflicts", checks: ["heating"], after: 20 }])).toEqual([]);
    expect(tickerLines(hass, [{ kind: "conflicts", checks: ["heating"], exclude: ["binary_sensor.fenster_buero"] }])).toEqual([]);
  });

  it("zeigt eine Zeile mit show_if nur, wenn die Bedingung auch gilt", async () => {
    const { tickerLines } = await import("../src/util");
    const item = { entity: "binary_sensor.fenster", text: "Fenster offen", show_if: [{ condition: "state", entity: "climate.x", state: "heat" }] } as never;
    expect(tickerLines(hassWith(ent("binary_sensor.fenster", "on"), ent("climate.x", "off")), [item])).toEqual([]);
    expect(tickerLines(hassWith(ent("binary_sensor.fenster", "on"), ent("climate.x", "heat")), [item])[0]?.text).toBe("Fenster offen");
  });

  const pages = (cfg: AmbiframeConfig): AmbiframeConfig => {
    const page = (id: string, extra = {}) => ({ id, name: id, duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [], ...extra });
    cfg.pages = [page("a"), page("kamera", { private: true }), page("c")] as never;
    cfg.displays[0].playlist = [{ page: "a" }, { page: "kamera" }, { page: "c" }];
    return cfg;
  };

  it("überspringt im Gäste-Modus private Seiten und verlässt eine gerade sichtbare", async () => {
    const el = await mount(pages(config()));
    el.showPage("kamera");
    el.setGuest(true);
    expect(el.currentPageId).toBe("c");
    el.next();
    el.next();
    expect(el.currentPageId).toBe("c");
    el.fire({ id: "bewegung", kind: "page", page: "kamera", entity: "binary_sensor.b", to: "on", title: "", enabled: true, where: "" } as EventConfig);
    expect(el.currentPageId).toBe("c");
    el.setGuest(false);
    el.next();
    el.next();
    expect(el.currentPageId).toBe("kamera");
  });

  it("zeigt im Kinder-Modus nur Seiten „Für Kinder“ und keine Kamera-Momente, die Klingel bleibt", async () => {
    const cfg = pages(config());
    (cfg.pages[2] as { kids?: boolean }).kids = true;
    const el = await mount(cfg);
    el.showPage("a");
    el.setKids(true);
    expect(el.currentPageId).toBe("c");
    el.next();
    expect(el.currentPageId).toBe("c");
    el.fire({ id: "cam", kind: "live", camera: "camera.x", entity: "binary_sensor.b", to: "on", title: "Bewegung", enabled: true, where: "" } as EventConfig);
    expect(el.pip).toBeFalsy();
    el.fire({ id: "klingel", kind: "alarm", entity: "binary_sensor.k", to: "on", title: "Es klingelt", enabled: true, where: "" } as EventConfig);
    expect(el.alarm).toBeTruthy();
    el.setKids(false);
    el.next();
    expect(el.currentPageId).toBe("a");
  });

  describe.each(["setGuest", "setKids"])("private Seite nach %s", (mode) => {
    it("öffnet sich weder per Kachel, Taste, HA-Befehl noch beim Aufwachen, nachts oder als Ruheseite", async () => {
      const cfg = pages(config({ presence: { entities: ["binary_sensor.raum"], idle: "page", idle_page: "kamera", wake_page: "kamera" }, night: { page: "kamera" } } as never));
      const el = await mount(cfg, hassWith(ent("binary_sensor.raum", "on")));
      el.showPage("a");
      el[mode](true);
      const refused = async (way: () => unknown) => {
        el.toast = undefined;
        await way();
        expect(el.currentPageId).toBe("a");
      };
      await refused(() => el.onAction(new CustomEvent("af-action", { detail: { action: { action: "page", page: "kamera" } } })));
      expect(el.toast.text).toBe("Diese Seite ist gerade ausgeblendet");
      await refused(() => el.control({ id: "t", kind: "control", action: "page", page: "kamera" }));
      expect(el.toast.text).toBe("Diese Seite ist gerade ausgeblendet");
      await refused(() => el.showPage("kamera"));
      const seen: string[] = [];
      const show = el.show.bind(el);
      el.show = (p: { id: string }, ...rest: unknown[]) => (seen.push(p.id), show(p, ...rest));
      el.resting = true;
      el.next(); // Ruheseite
      el.screen.updatePresence(); // jemand kommt: Aufwach-Seite
      el.night = true;
      el.next(); // Nachtseite
      expect(seen.length).toBeGreaterThan(2);
      expect(seen).not.toContain("kamera");
    });

    it("verschwindet, wenn sie gerade durch einen Moment zu sehen ist, und kommt nach der Pause nicht wieder", async () => {
      const el = await mount(pages(config()));
      const moment = { id: "m", kind: "page", page: "kamera", entity: "binary_sensor.b", to: "on", title: "", enabled: true, where: "" } as EventConfig;
      el.fire(moment);
      expect(el.currentPageId).toBe("kamera");
      el[mode](true);
      expect(el.currentPageId).not.toBe("kamera");
      el[mode](false);
      el.showPage("kamera");
      el.setPaused(true);
      el.fire({ ...moment, id: "m2", page: "a" });
      expect(el.currentPageId).toBe("a");
      el.guest = mode === "setGuest"; // Modus an, während der Moment die angehaltene Seite verdeckt
      el.kids = mode === "setKids";
      el.closeTakeover();
      expect(el.currentPageId).not.toBe("kamera");
    });
  });

  it("im Kinder-Modus lassen sich nur Seiten „Für Kinder“ antippen; Gäste dürfen weiter schalten", async () => {
    const cfg = pages(config());
    const inert = async (el: El) => (await el.updateComplete, el.shadowRoot!.querySelector("af-page:last-of-type")!.hasAttribute("inert"));
    const el = await mount(cfg);
    el.showPage("a");
    expect(await inert(el)).toBe(false);
    el.setGuest(true);
    expect(await inert(el)).toBe(false);
    el.setGuest(false);
    el.setKids(true); // noch keine Seite „Für Kinder“: die Anzeige läuft weiter, geschaltet wird nichts
    expect(await inert(el)).toBe(true);
    el.setKids(false);
    (cfg.pages[2] as { kids?: boolean }).kids = true;
    el.setKids(true);
    expect(el.currentPageId).toBe("c");
    expect(await inert(el)).toBe(false);
  });

  it("nach der Pause gilt die Dauer aus der Wiedergabeliste, nicht die der Seite", async () => {
    const cfg = pages(config());
    cfg.displays[0].playlist[0].duration = 120;
    const el = await mount(cfg);
    el.showPage("a");
    el.setPaused(true);
    el.setPaused(false);
    expect(Math.round((el.nextAt - Date.now()) / 1000)).toBe(120);
  });

  it("Seitenauswahl: wenige Seiten stehen gleich da – im Gäste-Modus ohne private", async () => {
    const el = await mount(pages(config()));
    el.quickMenu.open();
    await el.updateComplete;
    const names = () => [...el.shadowRoot!.querySelectorAll(".qpages button")].map((b) => b.textContent?.trim());
    expect(names()).toEqual(["a", "kamera", "c"]);
    expect(el.shadowRoot!.querySelector(".qtopics")).toBeNull();
    el.setGuest(true);
    await el.updateComplete;
    expect(names()).toEqual(["a", "c"]);
    (el.shadowRoot!.querySelectorAll(".qpages button")[1] as HTMLElement).click();
    await el.updateComplete;
    expect(el.currentPageId).toBe("c");
    expect(el.shadowRoot!.querySelector(".qmenu")).toBeNull();
  });

  it("Seitenauswahl: viele Seiten nach Themen, eine einzelne öffnet sofort, „Mehr“ zeigt die übrigen Befehle", async () => {
    const cfg = pages(config());
    const many = [..."123456789"].map((n) => ({ ...cfg.pages[0], id: `w${n}`, name: `Wetter ${n}`, topic: "weather" }));
    cfg.pages = [...many, { ...cfg.pages[0], id: "lied", name: "Lied", topic: "music" }] as never;
    cfg.displays[0].playlist = cfg.pages.map((p) => ({ page: p.id }));
    const el = await mount(cfg);
    const all = (css: string) => [...el.shadowRoot!.querySelectorAll<HTMLElement>(css)];
    const press = async (css: string, text: string) => {
      all(css).find((b) => b.textContent!.includes(text))!.click();
      await el.updateComplete;
    };
    el.quickMenu.open();
    await el.updateComplete;
    expect(all(".qtopics button").map((b) => b.textContent!.trim())).toEqual(["Wetter", "Musik"]);
    expect(all(".qpages")).toEqual([]);
    await press(".qtopics button", "Wetter");
    expect(all(".qpages button").length).toBe(9);
    await press(".qpages button", "Wetter 4");
    expect([el.currentPageId, el.menu]).toEqual(["w4", false]);
    el.quickMenu.open();
    await el.updateComplete;
    await press(".qtopics button", "Musik");
    expect([el.currentPageId, el.menu]).toEqual(["lied", false]);
    el.quickMenu.open();
    await el.updateComplete;
    // zuletzt gewählt, ohne die gezeigte Seite
    expect(all(".qnow b").map((b) => b.textContent)).toEqual(["Wetter 4"]);
    await press(".qfoot button", "Mehr");
    expect(all(".qgrid button").map((b) => b.textContent!.trim())).toEqual(expect.arrayContaining(["Nächste Seite", "Warum diese Seite?", "Neu laden"]));
    expect(all(".qgrid button").some((b) => b.textContent!.includes("Anhalten"))).toBe(false);
  });

  it("Taste blättert, springt zu einer Seite und wird nicht als Mitteilung gemerkt", async () => {
    const key = (extra: Partial<EventConfig>) => ({ id: "taste", kind: "control", entity: "event.rad", to: "*", title: "", enabled: true, where: "", ...extra }) as EventConfig;
    const el = await mount(pages(config()));
    el.showPage("a");
    el.fire(key({}));
    expect(el.currentPageId).toBe("kamera");
    el.fire(key({ action: "prev" }));
    expect(el.currentPageId).toBe("a");
    el.fire(key({ action: "page", page: "c" }));
    expect(el.currentPageId).toBe("c");
    expect(localStorage.length).toBe(0);
  });
});

describe("Fernseher: keine Knöpfe, die niemand antippen kann", () => {
  const pill = (el: El) => el.shadowRoot!.querySelector(".notice [data-done]");
  it("zeigt „Erledigt“ auf dem Tablet, nicht im Videostream und nicht beim Ort „Fernseher“", async () => {
    for (const [display, stream, shown] of [[{}, false, true], [{}, true, false], [{ profile: "tv" }, false, false]] as const) {
      const el = await mount(config(display as Partial<DisplayConfig>), hassWith(), stream);
      el.notice = { ev: info(), at: new Date(), secs: 60, seq: 1 };
      await el.updateComplete;
      expect(!!pill(el)).toBe(shown);
      el.remove();
    }
  });
});

describe("Antippen von Klingel und Hinweis", () => {
  const tap = (el: El, sel?: string) => {
    const hit = sel ? [el.shadowRoot!.querySelector(sel)!] : [];
    el.onTap({ composedPath: () => hit, stopPropagation: () => undefined } as unknown as Event);
  };
  const bell = { ...info(), id: "klingel", kind: "alarm", title: "Es klingelt" } as EventConfig;

  it("Klingel: ein Tipp im ersten Moment schließt nicht, der Knopf sofort, später auch die Fläche", async () => {
    const el = await mount(config());
    el.testEvent(bell);
    await el.updateComplete;
    tap(el);
    expect(el.alarm).toBeTruthy();
    tap(el, "[data-aclose]");
    expect(el.alarm).toBeUndefined();
    el.testEvent(bell);
    el.alarm.at = new Date(Date.now() - 4000);
    tap(el);
    expect(el.alarm).toBeUndefined();
    el.remove();
  });

  it("Klingel schließt offene Mitteilungen; ein Hinweis wartet, bis sie weg ist", async () => {
    const el = await mount(config());
    el.openHistory(true);
    el.testEvent(info());
    el.testEvent(bell);
    expect(el.notices.open).toBe(false);
    expect(el.notice).toBeUndefined();
    el.closeAlarm();
    expect(el.notice.ev.id).toBe(info().id);
    el.remove();
  });

  it("Hinweis: nur „Erledigt“ erledigt, danebengetippt bleibt die Erinnerung", async () => {
    const el = await mount(config());
    el.testEvent(info());
    await el.updateComplete;
    tap(el, ".notice [data-done]");
    expect([el.notice, el.chips.length]).toEqual([undefined, 0]);
    el.testEvent(info());
    tap(el);
    expect([el.notice, el.chips.length]).toEqual([undefined, 1]);
    el.remove();
  });
});

describe("Hinweis als Schlagzeile", () => {
  it("zeigt den Titel ganzseitig ohne Karte, „Erledigt“ nur auf dem Tablet", async () => {
    for (const [display, shown] of [[{}, true], [{ profile: "tv" }, false]] as const) {
      const el = await mount(config(display as Partial<DisplayConfig>));
      el.notice = { ev: info({ info_layout: "headline", title: "Waschmaschine fertig" }), at: new Date(), secs: 60, seq: 1 };
      await el.updateComplete;
      const ov = el.shadowRoot!.querySelector(".ov.notice.headline")!;
      expect(ov.querySelector(".box")).toBeNull();
      expect(ov.querySelector(".hl h2")!.textContent).toBe("Waschmaschine fertig");
      expect(ov.querySelector(".hl .sub")).not.toBeNull();
      expect(!!ov.querySelector(".pill")).toBe(shown);
      el.remove();
    }
  });

  it("„klassisch“ bleibt es die Karte", async () => {
    const el = await mount(classic(config()));
    el.notice = { ev: info(), at: new Date(), secs: 60, seq: 1 };
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".ov.notice .box")).not.toBeNull();
    expect(el.shadowRoot!.querySelector(".headline")).toBeNull();
    el.remove();
  });
});

describe("Schrift atmet mit dem Tag", () => {
  it("setzt die Verschiebung nur bei variabler Titelschrift und nicht bei E-Ink", async () => {
    const shift = async (design: Record<string, unknown>) => {
      const cfg = config();
      Object.assign(cfg.design, design);
      const el = await mount(cfg);
      const v = el.style.getPropertyValue("--af-clock-weight-shift");
      el.remove();
      return v;
    };
    expect(await shift({})).toBe("");
    expect(await shift({ type_breathe: true, fonts: { display: "fraunces" } })).toMatch(/^-?\d+$/);
    expect(await shift({ type_breathe: true, fonts: { display: "instrument" } })).toBe("");
    expect(await shift({ type_breathe: true, fonts: { display: "fraunces" }, theme: "eink" })).toBe("");
  });
});

describe("Als Karte: Dashboard bearbeiten", () => {
  const labels = (el: El) => [...el.shadowRoot!.querySelectorAll(".qgrid button span")].map((s) => s.textContent);
  it("zeigt den Punkt nur in der Karte und nur Admins", async () => {
    for (const [card, admin, shown] of [[true, true, true], [true, false, false], [false, true, false]] as const) {
      const hass = { ...hassWith(), user: { is_admin: admin, name: "x" } } as Hass;
      const el = await mount(config(), hass);
      el.toggleAttribute("in-card", card);
      el.menu = true;
      await el.updateComplete;
      expect(labels(el).includes("Karte bearbeiten")).toBe(shown);
      el.remove();
    }
  });
});

describe("Momente: sanftes Erscheinen", () => {
  const notice = async (moments?: object, extra: Partial<EventConfig> = {}) => {
    const cfg = config();
    classic(cfg, moments);
    const el = await mount(cfg);
    el.notice = { ev: info(extra), at: new Date(), secs: 60, seq: 1 };
    await el.updateComplete;
    return el.shadowRoot!.querySelector<HTMLElement>(".ov.notice")!;
  };

  it("ohne Einstellung wie der Stil – „flott“ wie früher", async () => {
    const box = await notice();
    // Testkonfiguration mit Stil „Ruhig“: taucht wie aus Tinte auf
    expect([...box.classList]).toEqual(expect.arrayContaining(["m-in", "m-t-ink"]));
    expect(box.hasAttribute("style")).toBe(false);
    const quick = await notice({ enter: "quick" });
    expect(quick.className.trim()).toBe("ov notice");
  });

  it("jeder Stil hat seinen Auftritt", async () => {
    const cfg = config();
    cfg.design.theme = "fallblatt";
    const el = await mount(cfg);
    el.notice = { ev: info(), at: new Date(), secs: 60, seq: 1 };
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".ov.notice")!.classList.contains("m-t-flap")).toBe(true);
  });

  it("design.moments gilt für alle, das Ereignis hat Vorrang", async () => {
    const soft = await notice({ enter: "soft", duration: 1.5, exit: 3 });
    expect(soft.classList.contains("m-in")).toBe(true);
    expect(soft.classList.contains("m-soft")).toBe(true);
    expect(soft.style.getPropertyValue("--m-in")).toBe("1.5s");
    expect(soft.style.getPropertyValue("--m-out")).toBe("3s");
    const rise = await notice({ enter: "soft" }, { enter: "rise", enter_duration: 2 });
    expect([...rise.classList]).toEqual(expect.arrayContaining(["m-in", "m-rise"]));
    expect(rise.classList.contains("m-soft")).toBe(false);
    expect(rise.style.getPropertyValue("--m-in")).toBe("2s");
  });

  it("„none“ erscheint sofort, ohne Erscheinen-Animation", async () => {
    const box = await notice({ enter: "none" });
    expect(box.classList.contains("m-none")).toBe(true);
    expect([...box.classList].some((c) => ["m-fade", "m-soft", "m-rise", "m-zoom"].includes(c))).toBe(false);
  });

  it("wartet beim Ausblenden die eigene Dauer ab", async () => {
    vi.useFakeTimers();
    const ev = { id: "tuer", kind: "live", entity: "binary_sensor.tuer", to: "on", title: "Haustür", camera: "camera.tuer", enabled: true, exit_duration: 3 } as EventConfig;
    const el = await mount(config({}, [ev]));
    el.testEvent("tuer");
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".pip.m-in")).toBeTruthy();
    el.closePip();
    await el.updateComplete;
    vi.advanceTimersByTime(1000);
    expect(el.shadowRoot!.querySelector(".pip.leaving")).toBeTruthy();
    vi.advanceTimersByTime(2500);
    expect(el.shadowRoot!.querySelector(".pip.leaving")).toBeNull();
  });
});

describe("Display denkt mit", () => {
  const page = (id: string, extra = {}) => ({ id, name: id, duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [], ...extra });
  it("zurückgeblättert: die Seite (.layer.back) erbt nichts vom Knopf „Zurück zu Ambiframe“", () => {
    const css = (customElements.get("af-display") as unknown as { styles: { cssText: string }[] }).styles.map((x) => x.cssText).join("\n");
    expect(css).toContain(".control .back {");
    expect(css).not.toMatch(/^\s*\.back\b/m);
  });
  it("schnell weitergeblättert: die alte Seite bleibt liegen, bis der zweite Wechsel fertig ist", async () => {
    vi.useFakeTimers();
    const cfg = config();
    cfg.pages = ["a", "b", "c"].map((id) => page(id, { transition: { type: "curtain", duration: 3 } })) as never;
    cfg.displays[0].playlist = [{ page: "a" }, { page: "b" }, { page: "c" }];
    const el = await mount(cfg);
    const ids = () => (el as unknown as { layers: { page: { id: string } }[] }).layers.map((l) => l.page.id);
    el.showPage("a");
    vi.advanceTimersByTime(4000);
    el.showPage("b");
    vi.advanceTimersByTime(2000);
    el.showPage("c");
    vi.advanceTimersByTime(2000); // Aufräumen von a → b ist vorbei
    expect(ids()).toEqual(["b", "c"]);
    vi.advanceTimersByTime(1200);
    expect(ids()).toEqual(["c"]);
    vi.useRealTimers();
  });
  it("Seite nach Relevanz: läuft die Wäsche, kommt ihre Seite nach jeder anderen wieder", async () => {
    const cfg = config();
    const boost = [{ condition: "state", entity: "sensor.wama", state: "run" }];
    cfg.pages = [page("a"), page("b"), page("c"), page("wama", { boost_if: boost })] as never;
    cfg.displays[0].playlist = [{ page: "a" }, { page: "b" }, { page: "c" }, { page: "wama" }];
    const el = await mount(cfg, hassWith(ent("sensor.wama", "run")));
    el.showPage("a");
    const seen = [el.currentPageId];
    for (let i = 0; i < 5; i++) (el.next(), seen.push(el.currentPageId));
    expect(seen).toEqual(["a", "wama", "b", "wama", "c", "wama"]);
    el.hass = hassWith(ent("sensor.wama", "idle"));
    await el.updateComplete;
    el.showPage("a");
    el.next();
    expect(el.currentPageId).toBe("b");
  });
  it("Nur jede N-te Runde: die Seite kommt beim 1., 4., 7. … Durchlauf, sonst geht es ohne Lücke weiter", async () => {
    const cfg = config();
    cfg.pages = [page("a"), page("news"), page("c")] as never;
    cfg.displays[0].playlist = [{ page: "a" }, { page: "news", every: 3 }, { page: "c" }];
    const el = await mount(cfg);
    el.showPage("a");
    const seen = [el.currentPageId];
    for (let i = 0; i < 8; i++) (el.next(), seen.push(el.currentPageId));
    expect(seen).toEqual(["a", "news", "c", "a", "c", "a", "c", "a", "news"]);
  });
  it("Zu festen Zeiten: zur vollen Stunde schiebt sich die Seite dazwischen, sonst kommt sie nie", async () => {
    const cfg = config();
    cfg.pages = [page("a"), page("b"), page("news")] as never;
    cfg.displays[0].playlist = [{ page: "a" }, { page: "b" }, { page: "news", at: ["*:00", "07:30"] }];
    const el = await mount(cfg);
    el.showPage("a");
    const seen = [el.currentPageId];
    for (let i = 0; i < 3; i++) (el.next(), seen.push(el.currentPageId));
    expect(seen).toEqual(["a", "b", "a", "b"]);
    el.checkSlots(new Date(2026, 11, 19, 14, 59, 50));
    expect(el.currentPageId).toBe("b");
    el.checkSlots(new Date(2026, 11, 19, 15, 0, 5));
    expect(el.currentPageId).toBe("news");
    // danach geht die Liste dort weiter, wo sie war; in derselben Minute kommt die Seite kein zweites Mal
    el.next();
    expect(el.currentPageId).toBe("a");
    el.checkSlots(new Date(2026, 11, 19, 15, 0, 40));
    expect(el.currentPageId).toBe("a");
    el.checkSlots(new Date(2026, 11, 20, 7, 30, 0));
    expect(el.currentPageId).toBe("news");
  });
  it("Zu festen Zeiten: zwei Seiten zur selben Minute kommen nacheinander, dann geht die Liste weiter", async () => {
    const cfg = config();
    cfg.pages = [page("a"), page("news"), page("muell")] as never;
    cfg.displays[0].playlist = [{ page: "a" }, { page: "news", at: ["*:00"] }, { page: "muell", at: ["07:00"] }];
    const el = await mount(cfg);
    el.showPage("a");
    el.checkSlots(new Date(2026, 11, 20, 7, 0, 5));
    const seen = [el.currentPageId];
    el.checkSlots(new Date(2026, 11, 20, 7, 0, 15));
    for (let i = 0; i < 2; i++) (el.next(), seen.push(el.currentPageId));
    expect(seen).toEqual(["news", "muell", "a"]);
  });
  it("Mindestabstand: die Seite kommt frühestens nach so vielen Minuten wieder", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 21, 10, 0));
    const cfg = config();
    cfg.pages = [page("a"), page("news"), page("c")] as never;
    cfg.displays[0].playlist = [{ page: "a" }, { page: "news", gap: 30 }, { page: "c" }];
    const el = await mount(cfg);
    el.showPage("a");
    const seen = [el.currentPageId];
    for (let i = 0; i < 4; i++) (el.next(), seen.push(el.currentPageId));
    expect(seen).toEqual(["a", "news", "c", "a", "c"]);
    vi.setSystemTime(new Date(2026, 11, 21, 10, 31));
    el.next();
    expect(el.currentPageId).toBe("a");
    el.next();
    expect(el.currentPageId).toBe("news");
    vi.useRealTimers();
  });
  it("Höchstens pro Tag und nur an Wochentagen", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 21, 8, 0)); // Montag
    const cfg = config();
    cfg.pages = [page("a"), page("morgen"), page("wochenende")] as never;
    cfg.displays[0].playlist = [{ page: "a" }, { page: "morgen", per_day: 1 }, { page: "wochenende", weekdays: ["sat", "sun"] }];
    const el = await mount(cfg);
    el.showPage("a");
    const seen = [el.currentPageId];
    for (let i = 0; i < 4; i++) (el.next(), seen.push(el.currentPageId));
    expect(seen).toEqual(["a", "morgen", "a", "a", "a"]);
    vi.setSystemTime(new Date(2026, 11, 26, 8, 0)); // Samstag – neuer Tag
    el.next();
    expect(el.currentPageId).toBe("morgen");
    el.next();
    expect(el.currentPageId).toBe("wochenende");
    vi.useRealTimers();
  });
  it("Nur wenn neu: kommt erst wieder, wenn sich die Entität geändert hat", async () => {
    const cfg = config();
    cfg.pages = [page("a"), page("news")] as never;
    cfg.displays[0].playlist = [{ page: "a" }, { page: "news", new_if: "sensor.folge" }];
    const folge = (v: string, ago: number) => hassWith(ent("sensor.folge", v, {}, ago));
    const el = await mount(cfg, folge("19:00", 3600));
    el.showPage("a");
    const seen = [el.currentPageId];
    for (let i = 0; i < 3; i++) (el.next(), seen.push(el.currentPageId));
    expect(seen).toEqual(["a", "news", "a", "a"]);
    el.hass = folge("20:00", 0);
    await el.updateComplete;
    el.next();
    expect(el.currentPageId).toBe("news");
  });
  it("Paare: „direkt nach“ hängt an seiner Seite, auch wenn die woanders in der Liste steht", async () => {
    const cfg = config();
    cfg.pages = [page("a"), page("fluss"), page("energie"), page("c")] as never;
    cfg.displays[0].playlist = [{ page: "a" }, { page: "fluss", follows: "energie" }, { page: "energie" }, { page: "c" }];
    const el = await mount(cfg);
    el.showPage("a");
    const seen = [el.currentPageId];
    for (let i = 0; i < 5; i++) (el.next(), seen.push(el.currentPageId));
    expect(seen).toEqual(["a", "energie", "fluss", "c", "a", "energie"]);
  });
  it("Abend fließend: warmer Schleier nach Sonnenstand – mittags keiner, nach Sonnenuntergang voll", async () => {
    const cfg = config();
    cfg.design.evening = "flow";
    const sun = (elevation: number) => hassWith(ent("sun.sun", elevation > 0 ? "above_horizon" : "below_horizon", { elevation }));
    const el = await mount(cfg, sun(40));
    expect(el.shadowRoot!.querySelector(".dusk")).toBeNull();
    el.hass = sun(1);
    await el.updateComplete;
    const a = Number((el.shadowRoot!.querySelector(".dusk") as HTMLElement).style.opacity);
    el.hass = sun(-10);
    await el.updateComplete;
    const b = Number((el.shadowRoot!.querySelector(".dusk") as HTMLElement).style.opacity);
    expect(a).toBeGreaterThan(0);
    expect(b).toBeGreaterThan(a);
    expect(el.hasAttribute("evening")).toBe(false); // nicht zusätzlich auf einen Schlag
  });
});

describe("Haus: Nachricht, Ruhen, Raumlicht, ohne Verbindung", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("Benachrichtigung erscheint als Hinweis mit Titel und Text", async () => {
    const el = await mount(config());
    el.showMessage({ id: "notify-1", title: "Küche", message: "Essen ist fertig" });
    await el.updateComplete;
    const box = el.shadowRoot!.querySelector(".ov.notice")!;
    expect(box).not.toBeNull();
    expect(box.textContent).toContain("Küche");
    expect(box.textContent).toContain("Essen ist fertig");
  });

  it("ohne jemanden ruht es (abgedunkelt), wer kommt, weckt es", async () => {
    const leer = hassWith(ent("binary_sensor.raum", "off", {}, 3600));
    const el = await mount(config({ presence: { entities: ["binary_sensor.raum"], idle_after: 1, idle: "dim", dim: 30 } }), leer);
    el.screen.lastPresent = Date.now() - 120e3;
    el.requestUpdate();
    await el.updateComplete;
    await el.updateComplete;
    expect(el.resting).toBe(true);
    // eigener Name: hieß sie wie der Verlauf im Klingelbild, lag der über Text und Knöpfen
    expect(el.shadowRoot!.querySelector(".shade")).toBeNull();
    expect(el.shadowRoot!.querySelector<HTMLElement>(".dimmer")!.style.opacity).toBe("0.7");
    el.hass = hassWith(ent("binary_sensor.raum", "on"));
    await el.updateComplete;
    await el.updateComplete;
    expect(el.resting).toBe(false);
    expect(el.shadowRoot!.querySelector<HTMLElement>(".dimmer")!.style.opacity).toBe("0");
  });

  it("Antippen weckt es auch ohne Melder – nur auf Wunsch; war es schwarz, löst der erste Tipp sonst nichts aus", async () => {
    const leer = hassWith(ent("binary_sensor.raum", "off", {}, 3600));
    for (const [idle, wake_touch] of [["dim", true], ["off", true], ["dim", undefined]] as const) {
      const el = await mount(config({ presence: { entities: ["binary_sensor.raum"], idle_after: 1, idle, wake_touch } }), leer);
      el.screen.lastPresent = Date.now() - 120e3;
      el.requestUpdate();
      await el.updateComplete;
      await el.updateComplete;
      expect(el.resting).toBe(true);
      const stage = el.shadowRoot!.querySelector(".stage")!;
      const clicked = vi.fn();
      el.changedAt = 0;
      stage.addEventListener("click", clicked);
      stage.dispatchEvent(new Event("pointerdown", { bubbles: true, composed: true }));
      stage.dispatchEvent(new Event("click", { bubbles: true, composed: true }));
      expect(clicked).toHaveBeenCalledTimes(idle === "off" ? 0 : 1);
      await el.updateComplete;
      await el.updateComplete;
      expect(el.resting).toBe(!wake_touch);
      if (!wake_touch) {
        el.remove();
        continue;
      }
      expect(el.hasAttribute("asleep")).toBe(false);
      expect(el.shadowRoot!.querySelector<HTMLElement>(".dimmer")!.style.opacity).toBe("0");
      el.remove();
    }
  });

  it("ab Werk bleibt es hell, auch wenn niemand da ist", async () => {
    const el = await mount(config({ presence: { entities: ["binary_sensor.raum"], idle_after: 1, dim: 30 } }), hassWith(ent("binary_sensor.raum", "off", {}, 3600)));
    el.screen.lastPresent = Date.now() - 120e3;
    el.requestUpdate();
    await el.updateComplete;
    await el.updateComplete;
    expect(el.resting).toBe(true); // für die Aufwach-Seite
    expect(el.shadowRoot!.querySelector<HTMLElement>(".dimmer")!.style.opacity).toBe("0");
  });

  it("Raumlicht: dunkler Raum → dunkelste Stufe", async () => {
    const el = await mount(config({ brightness: { entity: "sensor.lux", min: 30 } }), hassWith(ent("sensor.lux", "1")));
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector<HTMLElement>(".dimmer")!.style.opacity).toBe("0.7");
  });

  it("ohne Verbindung: letzte Werte bleiben, nach der Wartezeit ein ruhiger Hinweis", async () => {
    vi.useFakeTimers();
    try {
      const listeners: Record<string, (() => void)[]> = { disconnected: [], ready: [] };
      const h = hassWith(ent("sensor.t", "21"));
      (h as unknown as { connection: object }).connection = {
        subscribeMessage: async () => () => undefined,
        addEventListener: (e: string, cb: () => void) => void listeners[e].push(cb),
        removeEventListener: () => undefined,
      };
      const el = await mount(config({ offline: { after: 5 } }), h);
      listeners.disconnected.forEach((cb) => cb());
      el.hass = { ...h, states: { "sensor.t": ent("sensor.t", "unavailable") } } as Hass;
      await el.updateComplete;
      expect(el.link.hass.states["sensor.t"].state).toBe("21");
      expect(el.shadowRoot!.querySelector(".stage.offline")).toBeNull();
      vi.advanceTimersByTime(6000);
      el.link.check();
      await el.updateComplete;
      expect(el.shadowRoot!.querySelector(".stage.offline")).not.toBeNull();
      expect(el.shadowRoot!.querySelector(".offline-note")?.textContent).toContain("Keine Verbindung");
      listeners.ready.forEach((cb) => cb());
      await el.updateComplete;
      expect(el.shadowRoot!.querySelector(".stage.offline")).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("Warum diese Seite?", () => {
  const pg = (id: string, name: string, extra = {}) => ({ id, name, duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [], ...extra });

  it("erklärt die Seite, den nächsten Wechsel und was gerade übersprungen wird – auch im Schnellmenü", async () => {
    const cfg = config();
    const other = (["sun", "mon", "tue", "wed", "thu", "fri", "sat"] as const)[(new Date().getDay() + 1) % 7];
    cfg.pages = [pg("a", "Uhr"), pg("b", "Wochenende"), pg("c", "Garten", { show_if: [{ condition: "state", entity: "switch.garten", state: "on" }] })] as never;
    cfg.displays[0].playlist = [{ page: "a" }, { page: "b", weekdays: [other] }, { page: "c" }];
    const el = await mount(cfg, hassWith(ent("switch.garten", "off", { friendly_name: "Gartenlicht" })));
    el.showPage("a");
    const lines: string[] = el.explain();
    expect(lines[0]).toContain("„Uhr“");
    expect(lines.some((l) => l.startsWith("Nächster Wechsel um"))).toBe(true);
    expect(lines.some((l) => l.startsWith("„Wochenende“ wird übersprungen: nur"))).toBe(true);
    expect(lines).toContain("„Garten“ wird übersprungen: Bedingung nicht erfüllt (Gartenlicht)");
    el.menu = true;
    el.menuWhy = true;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".qwhy")!.textContent).toContain("Gartenlicht");
  });

  it("nennt Regeln mit Zeit: frühestens wieder um, heute schon n×", async () => {
    const cfg = config();
    cfg.pages = [pg("a", "Uhr"), pg("r", "Rückblick")] as never;
    cfg.displays[0].playlist = [{ page: "a" }, { page: "r", gap: 60 }];
    const el = await mount(cfg);
    el.showPage("a");
    el.next();
    expect(el.currentPageId).toBe("r");
    el.next();
    expect(el.explain().find((l: string) => l.startsWith("„Rückblick“"))).toMatch(/frühestens wieder um \d/);
    cfg.displays[0].playlist[1] = { page: "r", per_day: 1 };
    const el2 = await mount(cfg);
    el2.showPage("a");
    el2.next();
    el2.next();
    expect(el2.explain()).toContain("„Rückblick“ wird übersprungen: heute schon 1× gezeigt");
  });

  it("nennt „Jede n-te Runde“, solange die Seite aussetzt", async () => {
    const cfg = config();
    cfg.pages = [pg("a", "Uhr"), pg("s", "Selten")] as never;
    cfg.displays[0].playlist = [{ page: "a" }, { page: "s", every: 3 }];
    const el = await mount(cfg);
    const why = "„Selten“ wird übersprungen: nur jede 3. Runde";
    const seen: string[] = [];
    for (let i = 0; i < 12; i++) {
      const skipped = el.explain().includes(why);
      el.next();
      seen.push(`${el.currentPageId}${skipped ? "-" : "+"}`);
    }
    // vor jedem Erscheinen fehlt der Hinweis, vor jedem Aussetzen steht er da
    expect(seen.filter((x) => x.startsWith("s"))).toEqual(seen.filter((x) => x.startsWith("s")).map(() => "s+"));
    expect(seen).toContain("s+");
    expect(seen).toContain("a-");
  });

  it("nennt den Moment samt Auslöser und warum es abgedunkelt ist", async () => {
    const cfg = config({ presence: { entities: ["binary_sensor.raum"], idle_after: 1, idle: "dim", dim: 40 } }, [
      { id: "tuer", kind: "page", page: "start", entity: "binary_sensor.tuer", to: "on", title: "Tür", enabled: true, where: "" } as EventConfig,
    ]);
    const el = await mount(cfg, hassWith(ent("binary_sensor.raum", "off", {}, 3600), ent("binary_sensor.tuer", "off", { friendly_name: "Haustür" })));
    el.screen.lastPresent = Date.now() - 5 * 60e3;
    el.requestUpdate();
    await el.updateComplete;
    await el.updateComplete;
    expect(el.explain().some((l: string) => l.startsWith("Um 60 % abgedunkelt: Seit 5 min ist niemand da"))).toBe(true);
    el.testEvent("tuer");
    await el.updateComplete;
    expect(el.explain()[0]).toBe("„Start“: Moment „Tür“ – ausgelöst von Haustür");
  });
});

describe("Später erinnern", () => {
  it("Knopf am Hinweis merkt ihn sich im Gerät, zur Zeit kommt er wieder – gelöschte Momente nicht", async () => {
    const el = await mount(config({}, [info()]));
    el.testEvent("fertig");
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".notice [data-later]")).toBeNull(); // erst aufklappen
    el.changedAt = 0;
    el.shadowRoot!.querySelector<HTMLElement>(".notice [data-more]")!.click();
    await el.updateComplete;
    const btn = el.shadowRoot!.querySelector<HTMLElement>('.notice [data-later="10"]')!;
    expect(btn.textContent).toBe("In 10 min");
    el.changedAt = 0;
    btn.click();
    await el.updateComplete;
    expect(el.notice).toBeUndefined();
    expect(JSON.parse(localStorage.getItem("ambiframe-later-test")!)[0].ev).toEqual({ id: "fertig" });
    el.checkLater(Date.now() + 5 * 60e3);
    expect(el.notice).toBeUndefined();
    el.checkLater(Date.now() + 11 * 60e3);
    expect(el.notice?.ev.title).toBe("Fertig");
    expect(localStorage.getItem("ambiframe-later-test")).toBe("[]");
    // Moment inzwischen gelöscht: verfällt still
    el.closeNotice();
    localStorage.setItem("ambiframe-later-test", JSON.stringify([{ due: 0, at: 0, ev: { id: "weg" } }]));
    el.checkLater();
    expect(el.notice).toBeUndefined();
  });

  it("Nachrichten kommen ganz wieder; abends heißt der letzte Knopf „Morgen früh“; abschaltbar", async () => {
    const el = await mount(config());
    el.showMessage({ id: "notify-1", title: "Küche", message: "Müll rausbringen" });
    await el.updateComplete;
    el.changedAt = 0;
    el.shadowRoot!.querySelector<HTMLElement>(".notice [data-more]")!.click();
    await el.updateComplete;
    el.shadowRoot!.querySelector<HTMLElement>('.notice [data-later="60"]')!.click();
    el.checkLater(Date.now() + 61 * 60e3);
    expect(el.notice?.ev.message).toBe("Müll rausbringen");
    expect(el.laterChoices(new Date(2026, 0, 5, 9, 0)).at(-1)[1]).toBe("Heute Abend");
    const late = el.laterChoices(new Date(2026, 0, 5, 21, 0)).at(-1);
    expect(late[1]).toBe("Morgen früh");
    expect(new Date(late[2]).getDate()).toBe(6);
    const off = await mount(config({}, [info({ later: false })]));
    off.testEvent("fertig");
    await off.updateComplete;
    expect(off.shadowRoot!.querySelector(".notice [data-more]")).toBeNull();
  });
});

it("langsames erstes Foto: Seite sofort, Foto blendet nach, der Takt der Liste bleibt", async () => {
  const cfg = config();
  cfg.pages[0].background = { type: "photo" } as never;
  cfg.pages.push({ ...cfg.pages[0], id: "zwei", name: "Zwei" });
  (cfg.displays[0] as { playlist: unknown[] }).playlist = [{ page: "start" }, { page: "zwei" }];
  const el = document.createElement("af-display") as El & Record<string, any>;
  el.setAttribute("display-id", "test");
  let done!: (x: unknown) => void;
  el.loadPhoto = () => new Promise((r) => (done = r));
  el.config = cfg;
  el.hass = hassWith();
  document.body.appendChild(el);
  await new Promise((r) => setTimeout(r, 1000));
  expect(el.layers.at(-1)).toMatchObject({ page: { id: "start" }, photo: null });
  const next = el.nextAt;
  expect(next).toBeGreaterThan(Date.now());
  done({ photo: { url: "/a.jpg", credit: "" }, size: { w: 300, h: 200 } });
  await new Promise((r) => setTimeout(r, 50));
  expect(el.layers.at(-1)?.photo?.url).toBe("/a.jpg");
  expect(el.nextAt).toBe(next);
  el.remove();
});

describe("Momente im neuen Auftritt", () => {
  const shown = (el: El, sel: string) => el.shadowRoot!.querySelector<HTMLElement>(sel);
  const alarm = (extra: Partial<EventConfig> = {}) => info({ id: "sturm", kind: "alarm", title: "Sturmwarnung", ...extra } as Partial<EventConfig>);
  const garage = info({ id: "garage", title: "Die Garage ist noch offen", answers: [{ action: "perform", perform: "cover.close_cover", entity: "cover.tor", name: "Schließen" }] } as Partial<EventConfig>);
  const tor = (state: string) => hassWith(ent("cover.tor", state, { device_class: "garage" }));
  afterEach(() => vi.useRealTimers());

  it("groß mit Zeichnung, nach 12 Sekunden kleine Erinnerung", async () => {
    vi.useFakeTimers();
    const el = await mount(config());
    el.testEvent(info({ title: "Waschmaschine fertig" }));
    await el.updateComplete;
    expect(shown(el, ".dm.notice .mart")!.dataset.m).toBe("washer");
    vi.advanceTimersByTime(11e3);
    expect(el.notice).toBeTruthy();
    vi.advanceTimersByTime(1500);
    expect([el.notice, el.chips.length]).toEqual([undefined, 1]);
  });

  it("eine gespeicherte Dauer gilt weiter", async () => {
    const el = await mount(config());
    el.testEvent(info({ duration: 45 }));
    expect(el.notice.secs).toBe(45);
  });

  it("mehrere stehen darunter, das neueste vorn; danach bleiben beide als Erinnerung", async () => {
    vi.useFakeTimers();
    const el = await mount(config());
    el.testEvent(info());
    el.testEvent(info({ id: "paket", title: "Paket da" }));
    await el.updateComplete;
    expect(shown(el, ".notice h2")!.textContent).toBe("Paket da");
    expect([...el.shadowRoot!.querySelectorAll(".dmore li span")].map((x) => x.textContent)).toEqual(["Fertig"]);
    vi.advanceTimersByTime(13e3);
    expect(el.chips.map((c: { id: string }) => c.id).sort()).toEqual(["fertig", "paket"]);
  });

  it("leise: Karte am Rand, ein Tipp daneben lässt sie stehen", async () => {
    const el = await mount(config());
    el.testEvent(info({ info_layout: "edge" }));
    await el.updateComplete;
    expect(shown(el, ".medge")).not.toBeNull();
    expect(shown(el, ".dm")).toBeNull();
    el.onTap({ composedPath: () => [], stopPropagation: () => undefined } as unknown as Event);
    expect(el.notice).toBeTruthy();
  });

  it("dringend: bleibt 10 Minuten, danach als Erinnerung; „Verstanden“ räumt es weg", async () => {
    vi.useFakeTimers();
    const el = await mount(config());
    el.testEvent(alarm());
    await el.updateComplete;
    expect(shown(el, ".dm.loud [data-aclose]")!.textContent).toBe("Verstanden");
    vi.advanceTimersByTime(595e3);
    expect(el.alarm).toBeTruthy();
    vi.advanceTimersByTime(6e3);
    expect([el.alarm, el.chips.length]).toEqual([undefined, 1]);
  });

  it("nachts leuchtet Dringendes nicht über die ganze Fläche", async () => {
    const el = await mount(config({ night: { entity: "binary_sensor.nacht" } } as Partial<DisplayConfig>), hassWith(ent("binary_sensor.nacht", "on")));
    expect(el.night).toBe(true);
    el.testEvent(alarm({ at_night: true }));
    await el.updateComplete;
    expect(shown(el, ".dm.warned")).not.toBeNull();
    expect(shown(el, ".dm.loud")).toBeNull();
  });

  it("Klingel über einer Warnung: danach steht die Warnung wieder da", async () => {
    const el = await mount(config());
    el.testEvent(alarm());
    el.testEvent(alarm({ id: "klingel", title: "Es klingelt" }));
    expect(el.alarm.ev.id).toBe("klingel");
    expect(el.moments.lookFor(el.alarm.ev)).toBe("stage");
    el.closeAlarm();
    expect(el.alarm.ev.id).toBe("sturm");
  });

  it("dringender Hinweis bleibt vorn, Neues reiht sich ein", async () => {
    const el = await mount(config());
    el.testEvent(info({ info_layout: "urgent" }));
    el.testEvent(info({ id: "paket", title: "Paket da" }));
    expect(el.notice.ev.id).toBe("fertig");
    expect(el.notice.earlier.map((x: { ev: EventConfig }) => x.ev.id)).toEqual(["paket"]);
  });

  it("Garage: nach dem Knopf warten, erst das wirklich geschlossene Tor beendet den Moment", async () => {
    vi.useFakeTimers();
    const el = await mount(config({}, [garage]), tor("open"));
    el.testEvent("garage");
    await el.updateComplete;
    el.changedAt = 0;
    el.onAction = async () => true;
    shown(el, "[data-do]")!.click();
    await vi.advanceTimersByTimeAsync(10);
    await el.updateComplete;
    expect(shown(el, ".notice .dnote")!.textContent).toBe("Einen Moment …");
    el.hass = tor("closing");
    await vi.advanceTimersByTimeAsync(20e3);
    expect(el.notice.failed).toBeFalsy();
    el.hass = tor("closed");
    await el.updateComplete;
    await el.updateComplete;
    expect(shown(el, ".notice h2")!.textContent).toBe("Die Garage ist zu");
    await vi.advanceTimersByTimeAsync(4100);
    expect([el.notice, el.chips.length]).toEqual([undefined, 0]);
  });

  it("Gerät rührt sich nicht: ehrlicher Satz, der Knopf kommt zurück", async () => {
    vi.useFakeTimers();
    const el = await mount(config({}, [garage]), tor("open"));
    el.testEvent("garage");
    await el.updateComplete;
    el.changedAt = 0;
    el.onAction = async () => true;
    shown(el, "[data-do]")!.click();
    await vi.advanceTimersByTimeAsync(12.1e3);
    await el.updateComplete;
    expect(shown(el, ".notice")!.textContent).toContain("Es tut sich nichts");
    expect(shown(el, "[data-do]")).not.toBeNull();
  });
});
