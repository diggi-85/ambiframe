// @vitest-environment happy-dom
// Foto-Rätsel: Auswahl der Fragen, Platz auf der Seite, Auflösung
import { afterEach, describe, expect, it, vi } from "vitest";
import { PhotoProvider, dressed } from "../src/data";
import { BASE, cellRect } from "../src/display/grid";
import { quizSpot, type AfPhotoQuiz } from "../src/display/photo-quiz";
import { setLang } from "../src/i18n";

setLang("de");
const album = (photos: object[]) => new PhotoProvider(() => ({ callWS: async () => photos }) as never, () => ({ folder: "", icloud: "x", bing: false, credit: false }) as never);
const photo = (n: number, taken?: string, place?: string) => ({ url: `/${n}.jpg`, credit: "", taken, place });
const apart = (a: any, b: any) => a.left + a.width <= b.left || b.left + b.width <= a.left || a.top + a.height <= b.top || b.top + b.height <= a.top;

afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
});

describe("Fragen aus dem Album", () => {
  it("vier verschiedene Jahre, sortiert, das richtige dabei", async () => {
    const p = await album([2018, 2019, 2020, 2021, 2022, 2022].map((y, i) => photo(i, `${y}-05-01`))).quiz("year");
    expect(p!.quiz!.options).toHaveLength(4);
    expect(new Set(p!.quiz!.options).size).toBe(4);
    expect([...p!.quiz!.options].sort()).toEqual(p!.quiz!.options);
    expect(p!.quiz!.options).toContain(p!.taken!.slice(0, 4));
  });

  it("zu wenig Auswahl: kein Rätsel; gemischt weicht auf das aus, was geht", async () => {
    const few = [photo(1, "2020-01-01", "Hafen"), photo(2, "2021-01-01", "Berg"), photo(3, undefined, "Stadt"), photo(4)];
    expect(await album(few).quiz("year")).toBeNull();
    for (let i = 0; i < 6; i++) expect((await album(few).quiz("mix"))!.quiz!.kind).toBe("place");
    expect(await album([]).quiz("mix")).toBeNull();
  });

  it("fragt jedes Foto einmal, bevor eines wiederkommt, und füllt das ganze Display", async () => {
    const a = album([2018, 2019, 2020, 2021].map((y, i) => photo(i, `${y}-05-01`)));
    const seen = [];
    for (let i = 0; i < 4; i++) seen.push((await a.quiz("year"))!);
    expect(new Set(seen.map((p) => p.url)).size).toBe(4);
    expect(dressed({ type: "photo", layout: "gallery", frame: "wood" }, seen[0])).toMatchObject({ layout: undefined, frame: undefined });
  });
});

describe("Platz für die Frage", () => {
  const g = BASE.landscape;
  const cell = (x: number, y: number, w: number, h: number) => cellRect(g, { x, y, w, h });
  it.each([[[]], [[cell(0, 4, 6, 4)]], [[cell(0, 7, 12, 1)]], [[cell(0, 0, 12, 1), cell(0, 6, 4, 2)]]])("liegt nie auf einer Kachel (%#)", (cells: any[]) => {
    const s = quizSpot(g, cells, undefined, "year");
    expect(s.blocked).toBe(false);
    for (const c of cells) expect(apart(s, c)).toBe(true);
    expect(s.left).toBeGreaterThanOrEqual(g.padX);
    expect(s.left + s.width).toBeLessThanOrEqual(g.w - g.padX + 1);
  });
  it("ist alles voll, weichen die Kacheln; die Musik unten verdeckt sie nicht", () => {
    expect(quizSpot(g, [cell(0, 0, 12, 8)], undefined, "year").blocked).toBe(true);
    expect(quizSpot(g, [], { w: g.w - 100, h: 120, top: false, left: true, dock: false } as never, "year").low).toBe(false);
  });
});

describe("Auflösung", () => {
  const mount = async () => {
    const el = document.createElement("af-photo-quiz") as AfPhotoQuiz;
    el.photo = { url: "a", credit: "", taken: "2021-08-02", quiz: { kind: "year", answer: "2021", options: ["2019", "2020", "2021", "2022"], secs: 10 } };
    document.body.append(el);
    await el.updateComplete;
    return el;
  };
  const text = (el: AfPhotoQuiz) => el.renderRoot.textContent!.replace(/\s+/g, " ").trim();

  it("verrät vorher nichts, löst von selbst auf", async () => {
    vi.useFakeTimers();
    const el = await mount();
    expect(text(el)).toContain("Welches Jahr war das?");
    expect(text(el)).not.toContain("August");
    vi.advanceTimersByTime(10_100);
    await el.updateComplete;
    expect(text(el)).toMatch(/Das war 2021.*August 2021/);
  });

  it("richtig, falsch, und nur die erste Antwort zählt", async () => {
    const a = await mount();
    expect([a.solve("2021"), a.solve("2019")]).toEqual([true, false]);
    await a.updateComplete;
    expect(text(a)).toContain("Richtig!");
    const b = await mount();
    b.solve("2019");
    await b.updateComplete;
    expect(text(b)).toContain("Das war 2021");
    expect(b.renderRoot.querySelector("button.wrong")!.textContent).toBe("2019");
    expect(b.renderRoot.querySelector("button.right")!.textContent).toBe("2021");
  });
});
