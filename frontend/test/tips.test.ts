// @vitest-environment happy-dom
// Tipps im Nachrichten-Laufband: 200 Stück in vier Sprachen, zehn andere pro Tag, jede genannte Einstellung gibt es wirklich
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { render, type TemplateResult } from "lit";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LANGS, setLang } from "../src/i18n";
import { dueTip, missedTip, TIPS, tipsOfDay, tipText } from "../src/i18n-tips";
import { EN } from "../src/i18n-en";
import { FR } from "../src/i18n-fr";
import { NL } from "../src/i18n-nl";
import { NEWS_BAND_FIELDS } from "../src/editor/schemas";
import "../src/widgets/news";

afterEach(() => setLang("de"));
const names = (s: string) => [...s.matchAll(/\{([^}]+)\}/g)].map((m) => m[1]);

describe("Tipps zu Ambiframe", () => {
  it("sind 200 verschiedene, kurz genug fürs Laufband", async () => {
    expect(TIPS.length).toBe(200);
    for (const l of LANGS) {
      await setLang(l);
      const texts = TIPS.map(tipText);
      expect(new Set(texts).size).toBe(200);
      expect(texts.filter((x) => x.length < 20 || x.length > 150 || /[{}]/.test(x)), l).toEqual([]);
    }
  });

  it("nennen nur Beschriftungen, die es gibt und die übersetzt sind – in allen Sprachen dieselben", () => {
    // im Quelltext, nicht nur im Wörterbuch: dort können Reste stehen
    const dir = join(__dirname, "../src");
    const src = (readdirSync(dir, { recursive: true }) as string[]).filter((f) => f.endsWith(".ts") && !f.startsWith("i18n")).map((f) => readFileSync(join(dir, f), "utf8")).join("\n");
    const all = [...new Set(TIPS.flatMap((x) => names(x.de)))];
    expect(all.filter((k) => !src.includes(JSON.stringify(k)) || !(k in EN) || !(k in FR) || !(k in NL))).toEqual([]);
    for (const x of TIPS) for (const l of LANGS) expect(names(x[l]).sort(), x.de).toEqual(names(x.de).sort());
  });

  it("wechseln täglich: zehn verschiedene am Tag, in 20 Tagen alle", () => {
    const seen = new Set<unknown>();
    for (let d = 0; d < 20; d++) {
      const day = tipsOfDay(new Date(2026, 2, 20 + d, 23)); // über die Zeitumstellung hinweg
      expect(new Set(day).size).toBe(10);
      day.forEach((x) => seen.add(x));
    }
    expect(seen.size).toBe(200);
  });

  it("kommen einmal je Zeitabschnitt, reihum die zehn des Tages", () => {
    const at = (h: number, m: number) => new Date(2026, 5, 1, h, m);
    const first = dueTip(5, at(9, 0));
    expect(first).toBeDefined();
    expect(dueTip(5, at(9, 4))).toBeUndefined();
    // noch nicht zu lesen gewesen (Seite ohne Laufband kam dazwischen): derselbe noch einmal
    missedTip();
    expect(dueTip(5, at(9, 4))).toBe(first);
    const more = Array.from({ length: 9 }, (_, i) => dueTip(5, at(9, 5 * (i + 1))));
    expect(new Set([first, ...more])).toEqual(new Set(tipsOfDay(at(9, 0))));
  });

  it("laufen nur mit der Option mit, zwischen den Meldungen; Antippen zeigt den ganzen Tipp statt der Leseansicht", async () => {
    vi.useFakeTimers({ toFake: ["Date"], now: new Date(2026, 6, 1, 12) });
    try {
      const lines = async (options: Record<string, unknown>) => {
        const el = document.createElement("af-news") as any;
        el.hass = { callWS: async () => ({ items: ["A", "B", "C"].map((title) => ({ title, source: "X", image: "", link: "" })) }) };
        el.options = { variant: "ticker", feeds: [JSON.stringify(options)], ...options };
        document.body.append(el);
        await vi.waitFor(() => expect(el.items.length === 3 && (!options.tips || !!el.tips)).toBe(true));
        el.lane.stop();
        el.seen.clear();
        vi.setSystemTime(Date.now() + 10 * 60e3); // die Spur lief schon kurz und hat den ersten Tipp geholt
        const out = Array.from({ length: 4 }, () => {
          const box = document.createElement("div");
          render(el.lane.opts.next() as TemplateResult, box);
          return box;
        });
        el.append(...out);
        return { el, out };
      };
      const off = await lines({});
      expect(off.out.some((b) => /Tipp/.test(b.textContent!))).toBe(false);
      const { el, out } = await lines({ tips: true });
      expect(out.map((b) => /Ambiframe-Tipp: /.test(b.textContent!))).toEqual([false, true, false, false]);
      expect(out[1].querySelector("[data-title]")).toBeNull();
      expect(out[1].querySelector(".brand-mark")).not.toBeNull();
      const got = vi.fn();
      el.addEventListener("af-ticker", (e: CustomEvent) => got(e.detail));
      (out[1].querySelector("span.tap") as HTMLElement).click();
      expect(got).toHaveBeenCalledWith({ title: "Ambiframe-Tipp", body: expect.stringMatching(/.{20}/) });
    } finally {
      vi.useRealTimers();
    }
  });

  it("sind im Studio einstellbar, der Abstand erst wenn sie an sind", () => {
    const show = (band: object) => NEWS_BAND_FIELDS.filter((f) => !f.when || f.when({ design: { news_band: band } } as never)).map((f) => f.key);
    expect(show({ enabled: true })).toContain("design.news_band.tips");
    expect(show({ enabled: true })).not.toContain("design.news_band.tips_every");
    expect(show({ enabled: true, tips: true })).toContain("design.news_band.tips_every");
    expect(show({})).not.toContain("design.news_band.tips");
    // Ablauf: Tempo nur beim Durchlaufen, Sekunden nur beim Einblenden
    const flow = (band: object) => show(band).filter((k) => /speed|interval/.test(k));
    expect([flow({ enabled: true }), flow({ enabled: true, flow: "fade" })]).toEqual([["design.news_band.speed"], ["design.news_band.interval"]]);
  });
});
