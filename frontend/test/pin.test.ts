// @vitest-environment happy-dom
// PIN am Display: wovor sie fragt, was sie durchlässt und dass man Kinder- und Gäste-Modus nicht an ihr vorbei verlässt
import { afterEach, describe, expect, it, vi } from "vitest";
import "./focus-shim";
import "../src/display/display";
import type { AmbiframeConfig, Hass, TapAction } from "../src/types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type El = HTMLElement & Record<string, any>;
const calls: unknown[][] = [];
let answers: { ok: boolean; wait: number }[] = [];
const state = (id: string, s: string, attributes = {}) => [id, { entity_id: id, state: s, attributes, last_changed: "", last_updated: "" }];
const hass = {
  states: Object.fromEntries([
    state("lock.tuer", "locked", { friendly_name: "Haustür" }),
    state("cover.garage", "closed", { friendly_name: "Garage", device_class: "garage" }),
    state("light.flur", "off", { friendly_name: "Flurlicht" }),
    state("switch.haube", "off", { friendly_name: "Haube" }),
  ]),
  entities: {},
  language: "de",
  connection: { subscribeMessage: async () => () => undefined },
  callWS: async (msg: { type: string; pin?: string }) => {
    calls.push([msg.type, msg]);
    return msg.type === "ambiframe/pin/check" ? (answers.shift() ?? { ok: msg.pin === "2580", wait: 0 }) : [];
  },
  callService: async (...a: unknown[]) => void calls.push(a),
} as unknown as Hass;

async function mount(pin: AmbiframeConfig["pin"], length = 4): Promise<El> {
  const el = document.createElement("af-display") as El;
  el.config = {
    version: 1,
    pin,
    design: { theme: "signature", evening: "off", mode: "dark" },
    photos: { folder: "", bing: false, credit: false },
    pages: [{ id: "start", name: "start", duration: 30, kids: true, private: false, background: { type: "none" }, palette: "normal", show_if: [], widgets: [{ id: "k", type: "hometiles", x: 0, y: 0, w: 4, h: 4, options: { entities: ["switch.haube"] } }] }],
    displays: [{ id: "test", name: "Test", touch: "control", playlist: [{ page: "start" }], night: {}, control: { enabled: true, dashboard: "/", idle: 60 }, events: "all" }],
    events: [],
  } as unknown as AmbiframeConfig;
  el.hass = hass;
  document.body.appendChild(el);
  await el.updateComplete;
  el.pin.length = length;
  el.changedAt = 0;
  calls.length = 0;
  return el;
}
const settle = async (el: El) => {
  for (let i = 0; i < 4; i++) await new Promise((r) => setTimeout(r));
  await el.updateComplete;
};
const act = (el: El, action: TapAction) => el.shadowRoot!.querySelector(".stage")!.dispatchEvent(new CustomEvent("af-action", { detail: { action } }));
const pad = (el: El) => el.shadowRoot!.querySelector<HTMLElement>(".pinpad:not(.leaving)");
const type = async (el: El, pin: string) => {
  for (const n of pin) {
    [...pad(el)!.querySelectorAll<HTMLElement>(".pad button")].find((b) => b.textContent!.trim() === n)!.click();
    await settle(el);
  }
};
const did = () => calls.map(([a, b]) => (typeof b === "string" ? `${a}.${b}` : a));

afterEach(() => {
  document.body.innerHTML = "";
  calls.length = 0;
  answers = [];
});

describe("PIN", () => {
  const open: TapAction = { action: "perform", perform: "lock.unlock", entity: "lock.tuer" };
  it("Schloss: erst nach der richtigen PIN, eine falsche schaltet nichts", async () => {
    const el = await mount(undefined);
    act(el, open);
    await settle(el);
    expect(pad(el)).toBeTruthy();
    await type(el, "0000");
    expect(did()).toEqual(["ambiframe/pin/check"]);
    expect(pad(el)!.querySelector(".pnote")!.textContent).toContain("nicht richtig");
    await type(el, "2580");
    expect(did().slice(-1)).toEqual(["lock.unlock"]);
    expect(pad(el)).toBeNull();
    // beim nächsten Mal wieder
    act(el, open);
    await settle(el);
    expect(pad(el)).toBeTruthy();
  });
  it("fragt bei Garage, Umschalten und gewählten Geräten, nicht beim Licht und nicht beim Zuschließen", async () => {
    const el = await mount({ entities: ["switch.haube"] });
    const asks = (a: TapAction) => el.pin.guards(a);
    expect(asks({ action: "perform", perform: "cover.open_cover", entity: "cover.garage" })).toBe(true);
    expect(asks({ action: "perform", perform: "cover.open_cover", data: { entity_id: ["light.flur", "cover.garage"] } })).toBe(true);
    expect(asks({ action: "toggle", entity: "lock.tuer" })).toBe(true);
    expect(asks({ action: "more_info", entity: "lock.tuer" })).toBe(true);
    expect(asks({ action: "toggle", entity: "switch.haube" })).toBe(true);
    expect(asks({ action: "perform", perform: "lock.lock", entity: "lock.tuer" })).toBe(false);
    expect(asks({ action: "perform", perform: "cover.close_cover", entity: "cover.garage" })).toBe(false);
    expect(asks({ action: "toggle", entity: "light.flur" })).toBe(false);
    expect(asks({ action: "more_info", entity: "light.flur" })).toBe(false);
    el.kids = true;
    expect(asks({ action: "more_info", entity: "light.flur" })).toBe(true);
    el.pin.length = 0;
    expect(asks({ action: "toggle", entity: "lock.tuer" })).toBe(false);
  });
  it("auch der Schalter in der Geräte-Kachel geht über die PIN", async () => {
    const el = await mount({ entities: ["switch.haube"] });
    const page = el.shadowRoot!.querySelector("af-page")!;
    await (page as El).updateComplete;
    const tiles = page.shadowRoot!.querySelector("af-hometiles") as El;
    await tiles.updateComplete;
    tiles.shadowRoot!.querySelector<HTMLElement>(".tile")!.click();
    await settle(el);
    expect(did()).not.toContain("homeassistant.toggle");
    await type(el, "2580");
    expect(did()).toContain("homeassistant.toggle");
  });
  it("Kinder- und Gäste-Modus: hinaus und zum Dashboard nur mit PIN", async () => {
    for (const mode of ["kids", "guest"]) {
      const el = await mount(undefined);
      el[mode] = true;
      void el.openControl();
      await settle(el);
      expect(pad(el)).toBeTruthy();
      expect(el.controlOpen).toBe(false);
      el.ask.answer(false);
      await settle(el);
      expect(el.controlOpen).toBe(false);
      void el.quickMenu.run(mode);
      await settle(el);
      await type(el, "2580");
      expect(calls.slice(-1)[0]).toEqual([`ambiframe/${mode}`, { type: `ambiframe/${mode}`, on: false, pin: "2580" }]);
      document.body.innerHTML = "";
    }
    const free = await mount({ leave: false });
    free.guest = true;
    void free.openControl();
    await settle(free);
    expect(free.controlOpen).toBe(true);
  });
  it("Gäste-Modus: auch der kleine Musik-Player öffnet die Gerätedetails nur mit PIN", async () => {
    const el = await mount(undefined);
    const opened: string[] = [];
    el.addEventListener("hass-more-info", (e) => opened.push((e as CustomEvent).detail.entityId));
    const mini = document.createElement("div");
    mini.className = "mmini";
    mini.dataset.entity = "light.flur";
    el.shadowRoot!.querySelector(".stage")!.append(mini);
    el.guest = true;
    await settle(el);
    mini.click();
    await settle(el);
    expect(opened).toEqual([]);
    await type(el, "2580");
    expect(opened).toEqual(["light.flur"]);
  });
  it("sperrt nach zu vielen Fehlversuchen sichtbar und fragt innerhalb der eingestellten Minuten nicht noch einmal", async () => {
    const el = await mount({ minutes: 5 });
    answers = [{ ok: false, wait: 30 }];
    act(el, open);
    await settle(el);
    await type(el, "1111");
    expect(pad(el)!.querySelector(".pnote")!.textContent).toMatch(/noch (30|29) s/);
    expect(pad(el)!.querySelectorAll("button:disabled").length).toBe(10);
    vi.spyOn(Date, "now").mockReturnValue(Date.now() + 31e3);
    el.requestUpdate();
    await settle(el);
    await type(el, "2580");
    expect(did()).toContain("lock.unlock");
    expect(el.pin.guards(open)).toBe(false);
    el.setKids(true);
    expect(el.pin.guards(open)).toBe(true);
    vi.restoreAllMocks();
  });
});
