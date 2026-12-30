// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from "vitest";
import { PhotoProvider, dressed, mixCount, mixFrame } from "../src/data";
import { BASE, cellRect } from "../src/display/grid";
import { fillsTop } from "../src/display/page";
import { arrange, frameOf, photoCaption, stripLayout } from "../src/display/photo-layout";
import { setLang } from "../src/i18n";
import type { Photo, WidgetConfig } from "../src/types";

const w = (id: string, type: string, x: number, y: number, ww: number, h: number): WidgetConfig => ({ id, type, x, y, w: ww, h, options: {} });
const frame = [w("wichtig", "important", 0, 3, 8, 1), w("uhr", "clock", 0, 4, 6, 2), w("datum", "date", 0, 6, 7, 1), w("zeile", "infoline", 0, 7, 8, 1)];

describe("Anordnung der Fotos", () => {
  const sets = [[1.5], [0.75], [3], [1.5, 0.75], [1.5, 1.5, 1.5], [0.75, 0.75, 0.75], [1.5, 0.75, 1.5], [0.5, 2, 1], [1.5, 1.5, 1.5, 1.5], [0.75, 1.5, 1.3, 0.7]];
  it.each([[1224, 540], [740, 860]])("bleibt in %i×%i, beschneidet und überlappt nichts", (W, H) => {
    for (const aspects of sets)
      for (const row of [false, true]) {
        const rs = arrange(aspects, W, H, 18, row);
        rs.forEach((r, i) => {
          expect(r.width / r.height).toBeCloseTo(aspects[i], 3);
          expect(Math.min(r.left, r.top)).toBeGreaterThan(-0.01);
          expect(r.left + r.width).toBeLessThan(W + 0.01);
          expect(r.top + r.height).toBeLessThan(H + 0.01);
          for (const o of rs.slice(i + 1))
            expect(r.left + r.width <= o.left - 17.9 || o.left + o.width <= r.left - 17.9 || r.top + r.height <= o.top - 17.9 || o.top + o.height <= r.top - 17.9).toBe(true);
        });
      }
  });
  it("Dreierreihe steht nebeneinander, auf Hochkant-Displays untereinander", () => {
    expect(new Set(arrange([0.75, 0.75, 0.75], 1224, 540, 18, true).map((r) => Math.round(r.top))).size).toBe(1);
    expect(new Set(arrange([1.5, 1.5, 1.5], 740, 860, 18, true).map((r) => Math.round(r.left))).size).toBe(1);
  });
});

describe("Zeile unter den Bildern", () => {
  it.each(["landscape", "portrait"] as const)("%s: Kacheln überlappen nicht und bleiben im Raster", (o) => {
    const g = BASE[o];
    const ps = Object.values(stripLayout(frame, o, g)!);
    expect(ps).toHaveLength(4);
    ps.forEach((a, i) => {
      expect(a.x + a.w <= g.cols && a.y + a.h <= g.rows).toBe(true);
      for (const b of ps.slice(i + 1)) expect(a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h).toBe(false);
    });
  });
  it("zu viele oder zu hohe Kacheln bleiben, wo sie sind", () => {
    expect(stripLayout([...frame, w("x", "text", 8, 0, 4, 1)], "landscape", BASE.landscape)).toBeUndefined();
    expect(stripLayout([w("x", "weather", 0, 0, 4, 4)], "landscape", BASE.landscape)).toBeUndefined();
  });
});

describe("Ort und Datum", () => {
  afterEach(() => setLang("de"));
  const now = new Date(2026, 7, 12);
  const p = (x: Partial<Photo>): Photo => ({ url: "/a", credit: "", ...x });
  it("Ort, Monat und Jahre her", () => {
    setLang("de");
    expect(photoCaption(p({ place: "Norderney", taken: "2023-08-12" }), now)).toEqual({ title: "Norderney", sub: "August 2023 · vor 3 Jahren" });
    // am Tag davor sind es erst zwei Jahre
    expect(photoCaption(p({ taken: "2023-08-13" }), now)).toEqual({ title: "August 2023", sub: "vor 2 Jahren" });
    expect(photoCaption(p({ place: "Juist" }), now)).toEqual({ title: "Juist", sub: "" });
    expect(photoCaption(p({}), now)).toBeUndefined();
  });
  it("mehrere Fotos: nur, was für alle stimmt", () => {
    setLang("de");
    const a = { place: "Juist", taken: "2026-05-09" };
    expect(photoCaption(p({ ...a, more: [p(a)] }), now)).toEqual({ title: "Juist", sub: "9. Mai 2026" });
    expect(photoCaption(p({ ...a, more: [p({ place: "Baltrum", taken: "2020-01-01" })] }), now)).toBeUndefined();
  });
});

describe("Fotos, die zusammengehören", () => {
  it("gemischt: ein bis vier Fotos, nie zweimal hintereinander gleich viele", () => {
    const seen = [0, 0.3, 0.6, 0.99].map((r) => mixCount(undefined, r));
    expect(seen).toEqual([1, 2, 3, 4]);
    for (const last of seen) for (const r of [0, 0.5, 0.99]) expect(mixCount(last, r)).not.toBe(last);
  });
  const provider = (photos: Photo[]) =>
    new PhotoProvider(() => ({ callWS: async () => photos }) as never, () => ({ folder: "", icloud: "x", bing: false, credit: false }) as never);
  const p = (n: number, taken?: string, tall = false): Photo => ({ url: `/${n}`, credit: "", taken, w: tall ? 3 : 4, h: tall ? 4 : 3 });
  it("Collage: zum nächsten Foto die vom selben Tag, aufgefüllt mit den folgenden – danach nicht gleich noch einmal einzeln", async () => {
    const all = [p(1, "2023-02-02"), p(2, "2023-01-01"), p(3, "2023-03-03"), p(4, "2023-02-02"), p(5, "2023-04-04")];
    const src = provider(all);
    const got = (await src.group("collage", false, 3))!.map((x) => x.url);
    expect(got).toHaveLength(3);
    const day = (u: string) => all.find((x) => x.url === u)!.taken;
    // gemischt wird beim Laden: war das erste Foto eines der beiden vom 2.2., ist das andere dabei
    if (day(got[0]) === "2023-02-02") expect(got.slice(0, 2).map(day)).toEqual(["2023-02-02", "2023-02-02"]);
    expect(got).not.toContain((await src.next())!.url);
  });
  it("Collage: zwei bis vier Fotos, auch ohne gemeinsamen Tag oder Datum; ein einzelnes ist keine", async () => {
    const mixed = [p(1, "2023-01-01"), p(2, "2023-02-02"), p(3), p(4), p(5)];
    for (const n of [2, 3, 4]) expect(await provider(mixed).group("collage", false, n)).toHaveLength(n);
    for (let i = 0; i < 20; i++) expect([2, 3, 4]).toContain((await provider(mixed).group("collage", false))!.length);
    expect(await provider([p(1)]).group("collage", false)).toBeNull();
    expect(await provider([]).group("collage", false)).toBeNull();
  });
  it("Dreierreihe: drei Hochkant-Fotos, auf Hochkant-Displays drei quere", async () => {
    const all = [p(1, "2023-01-01", true), p(2, "2023-01-02", true), p(3, "2023-01-03", true), p(4, "2023-01-04"), p(5, "2023-01-05"), p(6, "2023-01-06")];
    expect((await provider(all).group("row", false))!.map((x) => x.url).sort()).toEqual(["/1", "/2", "/3"]);
    expect((await provider(all).group("row", true))!.map((x) => x.url).sort()).toEqual(["/4", "/5", "/6"]);
  });
});

describe("Platz für die Musik", () => {
  const forms = { pille: [330, 96], karte: [472, 144], cover: [336, 408], leiste: [1248, 136], gross: [440, 540] };
  for (const o of ["landscape", "portrait"] as const)
    for (const [name, [bw, bh]] of Object.entries(forms))
      for (const top of [true, false])
        for (const left of [true, false])
          it(`${o} ${name} ${top ? "oben" : "unten"} ${left ? "links" : "rechts"}: überdeckt weder Bilder noch Uhr und Infos`, () => {
            const g = BASE[o];
            const bwo = Math.min(bw, g.w - 32);
            const m = { x: left ? 0 : g.w - bwo, y: top ? 0 : g.h - bh, w: bwo, h: bh };
            for (const as of [[1.5], [0.75], [1.5, 1.5, 0.75]]) {
              const f = frameOf(g, o, { w: bwo, h: bh, top, left, dock: 0 }, as, 28, 18);
              const pics = arrange(as, f.pics.width, f.pics.height, 18).map((r) => ({ ...r, left: r.left + f.pics.left, top: r.top + f.pics.top }));
              const tiles = Object.values(stripLayout([w("c", "clock", 0, 5, 6, 2), w("d", "date", 0, 7, 6, 1), w("i", "important", 0, 4, 6, 1)], f.o, f.g)!)
                .map((p) => cellRect(f.g, p))
                .map((r) => ({ ...r, left: r.left + f.dx, top: r.top + f.dy }));
              for (const r of [...pics, ...tiles]) {
                expect(r.left < m.x + m.w && r.left + r.width > m.x && r.top < m.y + m.h && r.top + r.height > m.y).toBe(false);
                expect(r.left >= 0 && r.top >= 0 && r.left + r.width <= g.w + 0.1 && r.top + r.height <= g.h).toBe(true);
              }
              expect(Math.min(...pics.map((r) => r.height))).toBeGreaterThan(60);
            }
          });
  it("Laufbänder: die Zeile rückt darüber; ohne alles bleibt sie, wo sie war", () => {
    const at = (dock: number) => frameOf(BASE.landscape, "landscape", { w: 0, h: 0, top: false, left: false, dock }, [1.5], 28, 18).dy;
    expect([at(0) || 0, at(38) || 0, at(90)]).toEqual([0, 0, -52]);
  });
});

describe("Seite im Bilderrahmen", () => {
  it("Passepartout: ein Bild, Ort daneben, Kacheln in der Zeile, Schrift in Stilfarben; ohne Anordnung wie bisher", async () => {
    await import("../src/display/page");
    const el = document.createElement("af-page") as any;
    const photo = p2({ place: "Juist", taken: "2024-05-09", w: 3, h: 2 });
    Object.assign(el, { grid: BASE.landscape, photo, page: { id: "f", name: "", duration: 30, palette: "normal", background: { type: "photo", layout: "mat", place_date: true }, widgets: [w("t", "text", 0, 4, 6, 2)] } });
    document.body.append(el);
    await el.updateComplete;
    const q = (s: string) => el.shadowRoot.querySelectorAll(s);
    expect(q(".pic.mat")).toHaveLength(1);
    expect(q(".cap b")[0].textContent).toBe("Juist");
    expect(q(".root.onphoto")).toHaveLength(0);
    el.photo = { ...photo, more: [p2({ w: 3, h: 2 })] };
    el.page = { ...el.page, background: { type: "photo", layout: "collage" } };
    await el.updateComplete;
    expect(q(".pic")).toHaveLength(2);
    el.page = { ...el.page, background: { type: "photo", layout: "collage", frame: "wood", photo_motion: "off" } };
    await el.updateComplete;
    expect(q(".pic.fr-wood.thin")).toHaveLength(2);
    expect(q(".pic.mat, .pic.lift")).toHaveLength(0);
    el.photo = photo;
    el.page = { ...el.page, background: { type: "photo" } };
    await el.updateComplete;
    expect([q(".pic").length, q(".cap").length, q(".photo").length, q(".root.onphoto").length]).toEqual([0, 0, 1, 1]);
    el.remove();
  });
});
const p2 = (x: Partial<Photo>): Photo => ({ url: "/a", credit: "", ...x });

describe("Rahmen gemischt", () => {
  const rnd = [0, 0.2, 0.4, 0.6, 0.8, 0.99];
  it("nie zweimal derselbe, beim Passepartout nie randlos", () => {
    expect(new Set(rnd.map((r) => mixFrame("collage", undefined, r))).size).toBe(5);
    for (const last of ["full", "mat", "wood"] as const) for (const r of rnd) expect(mixFrame("collage", last, r)).not.toBe(last);
    for (const r of rnd) expect(mixFrame("mat", undefined, r)).not.toBe("full");
  });
  it("einzelnes Foto: randlos oder mit Platz für den Rahmen; mehrere behalten ihre Anordnung", () => {
    const bg = { type: "photo", layout: "collage", frame: "mix" } as const;
    const one = { url: "a", credit: "" };
    expect(dressed(bg, { ...one, look: "full" })).toMatchObject({ layout: "collage", frame: undefined });
    expect(dressed(bg, { ...one, look: "mat" })).toMatchObject({ layout: "mat", frame: undefined });
    expect(dressed(bg, { ...one, look: "wood" })).toMatchObject({ layout: "mat", frame: "wood" });
    expect(dressed(bg, { ...one, more: [one], look: "mat" })).toMatchObject({ layout: "collage", frame: "white" });
    expect(dressed({ ...bg, frame: "black" }, one).frame).toBe("black");
  });
});

describe("Abdunkeln auf Fotos", () => {
  it("ganze Seiten bekommen den Schleier, der Bilderrahmen mit Uhr nicht", () => {
    expect(fillsTop([{ x: 0, y: 1, w: 4, h: 7 }, { x: 4, y: 1, w: 8, h: 3 }], 12, 8)).toBe(true);
    expect(fillsTop([{ x: 0, y: 3, w: 6, h: 3 }], 12, 8)).toBe(false);
    expect(fillsTop([{ x: 9, y: 0, w: 3, h: 2 }], 12, 8)).toBe(false);
  });
});
