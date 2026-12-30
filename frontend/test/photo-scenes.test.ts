// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PhotoProvider, dressed } from "../src/data";
import { BASE } from "../src/display/grid";
import { MIXABLE, NEEDS, SCENES, details, layoutFor, livePlan, liveState, lookAt, photosFor, pingPong, stepSecs, storyImage, type Scene } from "../src/display/photo-scenes";
import type { Photo } from "../src/types";

const photo = (n: number, x: Partial<Photo> = {}): Photo => ({ url: `/f${n}.jpg`, credit: "", w: 3, h: 2, ...x });
const many = (n: number, x: Partial<Photo> = {}) => Array.from({ length: n }, (_, i) => photo(i, { ...(i % 3 === 2 ? { w: 2, h: 3 } : {}), ...x }));
const rnd = [0, 0.2, 0.4, 0.6, 0.8, 0.999];

describe("Anordnung: zufällig im Wechsel", () => {
  it("fest bleibt fest; „mix“ kennt alle, wiederholt nie und hält sich an die Auswahl", () => {
    expect(layoutFor({ type: "photo", layout: "mat" }, "mat")).toBe("mat");
    expect(layoutFor({ type: "photo" })).toBeUndefined();
    const all = new Set(Array.from({ length: 90 }, (_, i) => layoutFor({ type: "photo", layout: "mix" }, undefined, i / 90)));
    expect([...all].sort()).toEqual([...MIXABLE].sort());
    for (const last of MIXABLE) for (const r of rnd) expect(layoutFor({ type: "photo", layout: "mix" }, last, r)).not.toBe(last);
    for (const r of rnd) expect(["live", "mat"]).toContain(layoutFor({ type: "photo", layout: "mix", mix: ["live", "mat"] }, undefined, r));
    // nur eine gewählt: dann eben die; Unbekanntes aus einer neueren Fassung stört nicht
    expect(layoutFor({ type: "photo", layout: "mix", mix: ["story"] }, "story")).toBe("story");
    expect(layoutFor({ type: "photo", layout: "mix", mix: ["zukunft"] })).toBe("float");
  });
  it("die Seite zeichnet, was gewürfelt wurde – der gemischte Rahmen macht aus einer Inszenierung kein Passepartout", () => {
    const bg = { type: "photo", layout: "mix", frame: "mix" } as const;
    expect(dressed(bg, photo(1, { layout: "journey", scene: "journey" }))).toMatchObject({ layout: "journey", frame: "mix" });
    expect(dressed(bg, photo(1, { layout: "collage", look: "wood", more: [photo(2)] }))).toMatchObject({ layout: "collage", frame: "wood" });
    expect(dressed({ type: "photo", layout: "mix" }, null).layout).toBeUndefined();
  });
});

describe("Fotos in Szene: Rechnung", () => {
  it("so viele Fotos, wie in die Zeit passen – nie zu wenige, auf schwachen Geräten höchstens sechs", () => {
    for (const s of SCENES)
      for (const secs of [8, 20, 45, 90, 600]) {
        const n = photosFor(s, secs);
        expect(n).toBeGreaterThanOrEqual(NEEDS[s]);
        expect(n).toBeLessThanOrEqual(10);
        expect(photosFor(s, secs, "lively", true)).toBeLessThanOrEqual(6);
      }
    expect(photosFor("gallery", 45, "lively")).toBeGreaterThan(photosFor("gallery", 45, "calm"));
    expect(stepSecs("gallery", 45, 5)).toBe(9);
    expect(stepSecs("story", 48, 5, undefined, true)).toBe(8);
  });
  it("lebende Collage: jeder Schritt tauscht genau ein Bild, nie steht eines doppelt, nie ist ein Feld leer", () => {
    for (const [w, h] of [[1200, 600], [700, 900]])
      for (const n of [4, 5, 6, 7, 10])
        for (const photos of [many(n), many(n, { w: 2, h: 3 }), many(n, { w: 3, h: 2 })]) {
          const plan = livePlan(photos, w, h);
          expect(plan.tall.length).toBeLessThan(n);
          let before = liveState(photos, plan.tall, 0);
          for (let s = 1; s < 25; s++) {
            const now = liveState(photos, plan.tall, s);
            expect(new Set(now).size).toBe(now.length);
            expect(now.every((x) => x >= 0 && x < n)).toBe(true);
            expect(now.filter((x, i) => x !== before[i])).toHaveLength(1);
            before = now;
          }
          for (const r of plan.at(w, h)) {
            expect(r.width > 60 && r.height > 60 && r.left >= 0 && r.top >= 0).toBe(true);
            expect(r.left + r.width <= w + 0.1 && r.top + r.height <= h + 0.1).toBe(true);
          }
        }
  });
  it("Galerie geht hin und zurück, die Geschichte wechselt beim Aufdecken des Titels kein Bild", () => {
    expect([0, 1, 2, 3, 4, 5, 6].map((s) => pingPong(s, 4))).toEqual([0, 1, 2, 3, 2, 1, 0]);
    expect([0, 1, 2, 3, 4, 5].map((s) => storyImage(s, 3, 1))).toEqual([0, 0, 1, 2, 3, 3]);
    expect([0, 1, 2, 3].map((s) => storyImage(s, 3, 0))).toEqual([0, 1, 2, 3]);
  });
  it("Detailreise: findet das Unruhige und schaut nie über den Bildrand", () => {
    const data = new Float32Array(32 * 32);
    for (let y = 18; y < 29; y++) for (let x = 20; x < 30; x++) data[y * 32 + x] = (x + y) % 2;
    const [a, b] = details({ data, w: 32, h: 32, aspect: 1.5 });
    expect(a).toEqual({ x: 0.76, y: 0.72 });
    expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThan(0.3);
    for (const [bw, bh] of [[1280, 853], [1280, 1920]])
      for (const p of [0, 0.3, 1])
        for (const z of [1.02, 2.1]) {
          const [, x, y] = lookAt(p, p, z, bw, bh, 1280, 800).match(/translate\((-?[\d.]+)px,(-?[\d.]+)px\)/)!.map(Number);
          expect(x <= 0 && y <= 0 && x + bw * z >= 1279.9 && y + bh * z >= 799.9).toBe(true);
        }
  });
  it("Geschichte: Fotos eines Tages; ohne Aufnahmedaten eine einfache Folge", async () => {
    const src = (photos: Photo[]) => new PhotoProvider(() => ({ callWS: async () => photos }) as never, () => ({ folder: "", icloud: "x", bing: false, credit: false }) as never);
    const mixed = [...many(4, { taken: "2024-05-12", place: "Juist" }), ...many(6, { taken: undefined }).map((p) => ({ ...p, url: `/x${p.url}` }))];
    expect((await src(mixed).group("day", false, 7))!.map((p) => p.place)).toEqual(["Juist", "Juist", "Juist", "Juist"]);
    expect(await src(many(6)).group("day", false, 5)).toHaveLength(5);
    expect(await src(many(1)).group("day", false, 5)).toBeNull();
    // ein Foto ohne Adresse (Medienquelle weg) kostet nicht die ganze Szene
    const gone = src(many(5));
    vi.spyOn(gone as any, "resolve").mockImplementation(async (i: any) => (i.url === "/f2.jpg" ? null : i));
    expect(await gone.group("collage", false, 5)).toHaveLength(4);
  });
});

describe("Fotos in Szene: Bühne", () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
  });
  const page = async (scene: Scene, photos: Photo[], bg = {}, widgets: unknown[] = []) => {
    await import("../src/display/page");
    const el = document.createElement("af-page") as any;
    const [first, ...more] = photos;
    Object.assign(el, {
      grid: BASE.landscape,
      hass: { states: {} },
      photo: { ...first, more, scene, layout: scene, secs: 40 },
      page: { id: "f", name: "", duration: 40, palette: "normal", background: { type: "photo", layout: scene, place_date: true, ...bg }, widgets },
    });
    document.body.append(el);
    await el.updateComplete;
    const stage = el.shadowRoot.querySelector("af-photo-stage") as any;
    await stage.updateComplete;
    return { el, stage, q: (s: string) => [...stage.shadowRoot.querySelectorAll(s)] as HTMLElement[] };
  };
  const trip = { taken: "2024-05-12", place: "Juist" };

  for (const scene of SCENES)
    it(`${scene}: läuft weiter, auch wenn sich ständig Werte im Haus ändern, und zeigt immer ein Bild`, async () => {
      const { el, stage, q } = await page(scene, scene === "journey" ? many(1, trip) : many(5, trip));
      const start = stage.shadowRoot.innerHTML;
      const beat = stage.beat * 1000;
      expect(q(".ph").length).toBeGreaterThan(0);
      for (let s = 0; s < 90; s++) {
        vi.advanceTimersByTime(500);
        el.hass = { states: { "sensor.x": { state: String(s), attributes: {} } } };
        el.busy = { w: 0, h: 0, top: false, left: false, dock: 0 };
        await el.updateComplete;
        await stage.updateComplete;
        // immer liegt ein Bild ohne laufende Einblendung ganz unten – sonst schiene die leere Fläche durch
        if (scene === "float" || scene === "story") expect(q(".shot")[0].className.includes("in") && q(".shot").length < 2).toBe(false);
        expect(q(".ph").length).toBeGreaterThan(0);
      }
      expect(stage.step).toBe(Math.floor(45000 / beat));
      expect(stage.shadowRoot.innerHTML).not.toBe(start);
    });
  it("Standbild nachts, auf E-Ink und in kleinen Vorschauen: kein Takt", async () => {
    const { el, stage } = await page("live", many(8));
    el.page = { ...el.page, palette: "night" };
    await el.updateComplete;
    await stage.updateComplete;
    vi.advanceTimersByTime(60e3);
    expect([stage.step, stage.still]).toEqual([0, true]);
  });
  it("ein einzelnes Foto blendet nicht immer wieder in sich selbst über", async () => {
    const { stage } = await page("float", many(1));
    vi.advanceTimersByTime(60e3);
    expect(stage.step).toBe(0);
  });
  it("Ort und Datum wechseln mit dem Foto; der Titel einer Geschichte sagt es nur einmal", async () => {
    const { el, stage } = await page("float", [photo(1, { place: "Juist", taken: "2024-05-12" }), photo(2, { place: "Bonn", taken: "2023-02-01" })]);
    const cap = () => el.shadowRoot.querySelector(".cap b")?.textContent;
    expect(cap()).toBe("Juist");
    vi.advanceTimersByTime(stage.beat * 1000);
    await stage.updateComplete;
    await el.updateComplete;
    expect(cap()).toBe("Bonn");
    const story = await page("story", many(4, trip));
    await story.el.updateComplete;
    expect(story.q(".title.on span")[0].textContent).toBe("Juist");
    expect(story.el.shadowRoot.querySelector(".cap")).toBeNull();
  });
  it("abends so hell wie am Tag: kein Filter über den Fotos", async () => {
    const { AfPage } = await import("../src/display/page");
    const { AfPhotoStage } = await import("../src/display/photo-stage");
    const css = [AfPage.styles, AfPhotoStage.styles].flat(9).map(String).join();
    expect(css).not.toMatch(/evening|:host\(\[dim\]\)/);
  });
  it("Uhr und Infos stehen in der Zeile darunter; auf vollflächigen Bildern in heller Schrift", async () => {
    const clock = [{ id: "u", type: "clock", x: 0, y: 4, w: 6, h: 2, options: {} }];
    for (const [scene, light] of [["live", 0], ["gallery", 0], ["prints", 0], ["float", 1], ["journey", 1], ["story", 1]] as const) {
      const { el } = await page(scene, many(5), {}, clock);
      expect(el.shadowRoot.querySelectorAll(".root.framed")).toHaveLength(1);
      expect(el.shadowRoot.querySelectorAll(".root.onphoto")).toHaveLength(light);
      el.remove();
    }
  });
});
