// @vitest-environment happy-dom
// Studio: Warnung bei Ungespeichertem, Sicherung des Entwurfs, Liste der Änderungen
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { configChanges, countChanges, paths } from "../src/panel/changes";
import type { AmbiframeConfig } from "../src/types";

// Node ab Version 25 hat ein eigenes, ohne Datei leeres localStorage, das das der Testumgebung verdeckt
const data = new Map<string, string>();
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  value: { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, String(v)), removeItem: (k: string) => void data.delete(k) },
});
(globalThis as Record<string, unknown>).__WB_VERSION__ = "test";
vi.setConfig({ testTimeout: 20_000 });

const config = () =>
  ({
    version: 1,
    design: { theme: "ruhig" },
    photos: { folder: "", placeholder: "samples", credit: true },
    displays: [{ id: "kueche", name: "Küche", playlist: [{ page: "a" }, { page: "b" }], control: { enabled: false, dashboard: "", idle: 60 }, events: "all" }],
    pages: [
      { id: "a", name: "Uhr", duration: 30, background: { type: "none" }, palette: "normal", widgets: [{ id: "u", type: "clock", x: 0, y: 0, w: 4, h: 2, options: {} }] },
      { id: "b", name: "Wetter", duration: 20, background: { type: "none" }, palette: "normal", widgets: [] },
    ],
    events: [{ id: "klingel", kind: "alarm", entity: "binary_sensor.klingel", to: "on", title: "Klingel", enabled: true }],
  }) as unknown as AmbiframeConfig;
const edit = (fn: (c: any) => void) => {
  const c = config();
  fn(c);
  return configChanges(config(), c);
};

describe("Liste der Änderungen", () => {
  it("nennt nichts, wenn nur die Reihenfolge der Schlüssel anders ist", () => {
    const { pages, version, ...rest } = config() as any;
    expect(configChanges(config(), { ...rest, version, pages: pages.map(({ id, ...p }: any) => ({ ...p, id })) })).toEqual([]);
    expect(paths({ a: 1, b: {} }, { b: undefined, a: 1 })).toEqual([]);
  });

  it("nennt Seite, Kachel und Einstellung beim Namen, mit vorher und nachher", () => {
    const [p] = edit((c) => {
      c.pages[0].duration = 45;
      Object.assign(c.pages[0].widgets[0], { w: 6, options: { seconds: true }, look: { size: 120 } });
      c.pages[0].widgets.push({ id: "d", type: "date", x: 0, y: 4, w: 4, h: 1, options: {} });
    });
    expect(p.title).toBe("Seite „Uhr“ geändert");
    expect(p.go).toEqual({ page: "a" });
    expect(p.details).toContainEqual(expect.objectContaining({ from: "30", to: "45" }));
    expect(p.details).toContainEqual({ label: "Uhr: Größe", from: "4 × 2", to: "6 × 2" });
    expect(p.details).toContainEqual({ label: "Uhr: Sekunden", from: "aus", to: "an" });
    expect(p.details).toContainEqual({ label: "Uhr: Größe (%)", from: "100", to: "120" });
    expect(p.details).toContainEqual({ label: "Kachel „Datum“ neu" });
  });

  it("zählt Neues, Gelöschtes und die Reihenfolge im Display", () => {
    const list = edit((c) => {
      c.pages.push({ ...c.pages[1], id: "c", name: "Müll" });
      c.displays[0].playlist = [{ page: "c" }, { page: "b" }, { page: "a", gap: 30 }];
      c.events = [];
    });
    expect(list.map((x) => [x.kind, x.title])).toEqual([
      ["added", "Seite „Müll“ neu"],
      ["changed", "Display „Küche“ geändert"],
      ["removed", "Moment „Klingel“ gelöscht"],
    ]);
    expect(list[1].details.map((d) => d.label)).toEqual(["Seiten dazu: Müll", "Reihenfolge der Seiten", "Wann und wie oft: Uhr"]);
    expect(countChanges(list)).toBe(5);
  });

  it("ordnet Gemeinsames dem Reiter zu und lässt keine Änderung aus", () => {
    const list = edit((c) => {
      c.design.theme = "papier";
      c.design.news_band = { enabled: true };
      c.design.motion = { duration: 2 };
      c.rooms = [{ id: "kueche", entities: [] }];
      c.neu_in_zukunft = 1;
    });
    expect(list.map((x) => x.go?.step)).toEqual(["aussehen", "bewegung", "laufband", "steuerung", undefined]);
    expect(list.at(-1)!.title).toBe("Weitere Einstellungen geändert");
  });

  it("zeigt keine Adressen und Passwörter", () => {
    const text = JSON.stringify(
      edit((c) => {
        c.photos.icloud = "https://www.icloud.com/sharedalbum/#GEHEIM";
        c.pages[0].background = { type: "webcam", url: "https://cam.example.org/GEHEIM" };
        c.pages[1].widgets.push({ id: "q", type: "qr", x: 0, y: 0, w: 2, h: 2, options: { password: "GEHEIM" } });
      }).concat(
        configChanges(
          { ...config(), pages: [{ ...config().pages[1], widgets: [{ id: "q", type: "qr", x: 0, y: 0, w: 2, h: 2, options: { password: "ALT" } }] }] } as any,
          { ...config(), pages: [{ ...config().pages[1], widgets: [{ id: "q", type: "qr", x: 0, y: 0, w: 2, h: 2, options: { password: "GEHEIM" } }] }] } as any,
        ),
      ),
    );
    expect(text).not.toMatch(/GEHEIM|ALT/);
  });
});

type El = HTMLElement & Record<string, any>;
let server: AmbiframeConfig;
const mount = async (user = "u1") => {
  await import("../src/panel/studio");
  const el = document.createElement("ambiframe-studio") as El;
  el.hass = {
    language: "de",
    states: {},
    user: { id: user, is_admin: true, name: "x" },
    callWS: vi.fn(async (msg: { type: string; config?: AmbiframeConfig }) => {
      if (msg.type === "ambiframe/config") return structuredClone(server);
      // wie der echte Server: ergänzt eine Vorgabe
      if (msg.type === "ambiframe/config/save") return (server = { ...structuredClone(msg.config!), rooms: msg.config!.rooms ?? [] });
      return {};
    }),
    connection: { subscribeMessage: vi.fn(async () => () => undefined) },
    callService: vi.fn(),
  };
  document.body.append(el);
  await vi.waitFor(() => expect(el.draft).toBeTruthy());
  await el.updateComplete;
  return el;
};
const button = (root: ShadowRoot, text: string) => [...root.querySelectorAll("button")].find((b) => b.textContent!.includes(text)) as HTMLButtonElement;
const theme = (el: El, id: string) => el.mutate((c: any) => (c.design.theme = id));

describe("Studio: Ungespeichertes", () => {
  beforeEach(() => {
    data.clear();
    server = config();
  });
  afterEach(() => document.body.replaceChildren());

  it("warnt beim Schließen nur, wenn etwas offen ist", async () => {
    const el = await mount();
    const leave = () => {
      const e = new Event("beforeunload", { cancelable: true });
      window.dispatchEvent(e);
      return e.defaultPrevented;
    };
    expect(leave()).toBe(false);
    theme(el, "papier");
    expect(leave()).toBe(true);
    el.remove();
    expect(leave()).toBe(false);
  });

  it("behält den Entwurf, wenn HA die Ansicht aus der Seite nimmt und wieder einsetzt", async () => {
    const el = await mount();
    theme(el, "papier");
    el.remove();
    document.body.append(el);
    await new Promise((r) => setTimeout(r));
    expect(el.draft.design.theme).toBe("papier");
    expect(el.dirty).toBe(true);
  });

  it("bietet den Entwurf nach dem Neuladen an, übernimmt ihn rückgängig machbar und vergisst ihn nach dem Speichern", async () => {
    const el = await mount();
    theme(el, "papier");
    window.dispatchEvent(new Event("pagehide"));
    document.body.replaceChildren();
    const next = await mount();
    expect(next.draft.design.theme).toBe("ruhig"); // nie still übernommen
    button(next.shadowRoot!, "Weitermachen").click();
    await next.updateComplete;
    expect(next.draft.design.theme).toBe("papier");
    expect(next.external).toBe("");
    next.undo();
    expect(next.draft.design.theme).toBe("ruhig");
    next.redo();
    await next.updateComplete;
    await next.save();
    await next.updateComplete;
    expect(data.has("ambiframe-studio-draft")).toBe(false);
    // Der Server hat „rooms“ ergänzt: Was danach gesichert wird, gilt trotzdem nicht als „anderswo gespeichert“
    theme(next, "galerie");
    next.keep();
    const again = await mount();
    expect(again.offer).toBeTruthy();
    expect(again.shadowRoot!.querySelector(".offer")!.textContent).not.toContain("anderswo");
  });

  it("fragt beim Speichern nach, wenn seitdem anderswo gespeichert wurde", async () => {
    const el = await mount();
    theme(el, "papier");
    el.keep();
    document.body.replaceChildren();
    server.pages[1].name = "Wetter neu";
    const next = await mount();
    expect(next.shadowRoot!.querySelector(".offer")!.textContent).toContain("anderswo");
    next.resume(next.offer);
    expect(await next.save(true)).toContain("anderswo");
    expect(server.design.theme).toBe("ruhig");
  });

  it("vergisst ihn bei „Verwerfen“ und nach vollständigem Rückgängig, zeigt ihn keinem anderen Benutzer", async () => {
    const el = await mount();
    theme(el, "papier");
    await el.updateComplete;
    el.keep();
    el.undo();
    await el.updateComplete;
    expect(data.size).toBe(0);
    el.redo();
    el.keep();
    expect((await mount("u2")).offer).toBeUndefined();
    const same = await mount();
    button(same.shadowRoot!.querySelector(".offer") as unknown as ShadowRoot, "Verwerfen").click();
    await same.updateComplete;
    expect(data.has("ambiframe-studio-draft")).toBe(false);
    expect(same.shadowRoot!.querySelector(".offer")).toBeNull();
  });

  it("zeigt die Änderungen, springt hin und speichert von dort", async () => {
    const el = await mount();
    expect(el.shadowRoot!.querySelector("button.changes")).toBeNull();
    el.mutate((c: any) => (c.pages[1].duration = 60));
    await el.updateComplete;
    const open = el.shadowRoot!.querySelector("button.changes") as HTMLButtonElement;
    expect(open.textContent).toContain("1 Änderung");
    open.click();
    await el.updateComplete;
    const view = el.shadowRoot!.querySelector("af-changes") as El;
    await view.updateComplete;
    expect(view.shadowRoot!.textContent).toContain("Seite „Wetter“ geändert");
    button(view.shadowRoot!, "Zeigen").click();
    expect([el.view, el.editPage, el.changesOpen]).toEqual(["page", "b", false]);
    el.changesOpen = true;
    await el.updateComplete;
    button((el.shadowRoot!.querySelector("af-changes") as El).shadowRoot!, "Speichern").click();
    await vi.waitFor(() => expect(el.dirty).toBe(false));
    expect(server.pages[1].duration).toBe(60);
  });
});
