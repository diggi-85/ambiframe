// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import { mixed, unmuted } from "../src/widgets/news";
import { loadTiles } from "../src/widgets/registry";

await loadTiles(); // Kacheln, die sonst erst mit ihrer Seite kommen

const n = (source: string, i: number) => ({ title: `${source}${i}`, source, summary: "", link: "", image: "", published: null });
const pool = [n("A", 1), n("A", 2), n("A", 3), n("B", 1), n("A", 4), n("C", 1), n("B", 2)];
const titles = (l: { title: string }[]) => l.map((i) => i.title);
const mark = (shown: Map<string, string>, l: { title: string; source: string }[]) => l.forEach((i) => shown.set(i.title, i.source));

describe("Nachrichten: Quellen mischen", () => {
  it("geht reihum durch die Quellen, je Quelle die neueste zuerst", () => {
    expect(titles(mixed(pool, new Map(), 5))).toEqual(["A1", "B1", "C1", "A2", "B2"]);
    expect(mixed([], new Map(), 5)).toEqual([]);
  });

  it("bringt im nächsten Durchlauf andere Meldungen und beginnt nicht wieder mit derselben Quelle", () => {
    const shown = new Map<string, string>();
    const first = mixed(pool, shown, 2);
    mark(shown, first);
    const second = mixed(pool, shown, 2);
    expect(titles(first)).toEqual(["A1", "B1"]);
    expect(titles(second)).toEqual(["C1", "A2"]);
  });

  it("fängt von vorn an, wenn alles lief – ohne Doppelte im selben Durchlauf", () => {
    const shown = new Map<string, string>();
    mark(shown, pool.slice(0, 5));
    const next = titles(mixed(pool, shown, 5));
    expect(next.slice(0, 2).sort()).toEqual(["B2", "C1"]);
    expect(new Set(next).size).toBe(5);
  });
});

describe("Nachrichten: Themen ausblenden", () => {
  const story = (title: string, summary = "") => ({ ...n("A", 1), title, summary });
  const left = (mute: unknown, ...items: ReturnType<typeof story>[]) => titles(unmuted(items, mute));

  it("trifft den Wortanfang in Schlagzeile und Anriss, kurze Wörter nur ganz", () => {
    expect(left("Promi, fußball", story("Kompromiss gefunden"), story("Prominente feiern"), story("Bayern siegt", "Fußballspiel in München"), story("FUSSBALL"), story("„Fußball“ im Test"))).toEqual(["Kompromiss gefunden", "FUSSBALL"]);
    expect(left("EM", story("Die EM beginnt"), story("Empfang im Schloss"), story("EM-Finale"), story("Problem gelöst"))).toEqual(["Empfang im Schloss", "Problem gelöst"]);
    expect(left("Öl", story("Öl wird teurer"), story("Köln feiert"), story("Ölpreis steigt"))).toEqual(["Köln feiert", "Ölpreis steigt"]);
  });

  it("leere Einträge und Sonderzeichen blenden nicht alles aus", () => {
    expect(left(" , ,", story("Eins"))).toEqual(["Eins"]);
    expect(left(undefined, story("Eins"))).toEqual(["Eins"]);
    expect(left("C++, (test", story("Neues zu C++ heute"), story("Eins"))).toEqual(["Eins"]);
  });
});

describe("Nachrichten-Kachel", () => {
  afterEach(() => document.body.replaceChildren());

  const mount = async (options: Record<string, unknown>) => {
    const callWS = vi.fn(async () => ({ items: pool }));
    const el = document.createElement("af-news") as HTMLElement & Record<string, any>;
    Object.assign(el, { hass: { states: {}, callWS }, options, ctx: {} });
    document.body.appendChild(el);
    await new Promise((r) => setTimeout(r));
    await el.updateComplete;
    return { el, callWS, text: () => el.shadowRoot!.textContent! };
  };

  it("zeigt bei jedem Seitenaufruf andere Meldungen – ohne die Option wie bisher die neuesten", async () => {
    const mix = { feeds: ["a", "b"], variant: "list", max: 2, interleave: true };
    const one = await mount(mix);
    expect(one.callWS).toHaveBeenCalledWith(expect.objectContaining({ limit: 100 }));
    expect(one.text()).toContain("A1");
    one.el.remove();
    const two = await mount(mix);
    expect(two.text()).toContain("C1");
    expect(two.text()).not.toContain("A1");
    const plain = await mount({ ...mix, interleave: false });
    expect(plain.text()).toContain("A1");
    expect(plain.text()).toContain("A2");
  });

  it("Großbild: zählt nur wirklich Gezeigtes und beginnt nach dem Durchlauf mit neuen Meldungen", async () => {
    const mix = { feeds: ["x", "y"], max: 2, interleave: true };
    const one = await mount(mix);
    const title = (el: any) => el.shadowRoot.querySelector(".title").textContent;
    expect(title(one.el)).toBe("A1");
    one.el.remove();
    const two = await mount(mix);
    expect(title(two.el)).toBe("B1"); // A1 lief, B1 noch nicht
    await two.el.advance();
    await two.el.updateComplete;
    expect(title(two.el)).toBe("C1");
    await two.el.advance();
    await two.el.updateComplete;
    expect(title(two.el)).toBe("A2");
  });

  it("ausgeblendete Themen fehlen sofort – auch mitten in einer gemischten Runde; sind es alle, steht das da", async () => {
    const mix = { feeds: ["m"], variant: "list", max: 3, interleave: true };
    const { el, callWS, text } = await mount(mix);
    expect(text()).toContain("A1");
    el.options = { ...mix, mute: "A1" };
    await el.updateComplete;
    await new Promise((r) => setTimeout(r));
    await el.updateComplete;
    expect(text()).not.toContain("A1");
    const none = await mount({ feeds: ["x"], variant: "list", mute: "A1, A2, A3, A4, B1, B2, C1" });
    expect(none.callWS).toHaveBeenCalledWith(expect.objectContaining({ limit: 100 })); // mehr holen, damit genug übrig bleibt
    expect(none.text()).toContain("Alle Meldungen ausgeblendet");
    expect(callWS).toHaveBeenCalled();
  });

  it("Laufband: Bild und Alter nur auf Wunsch und nur, wenn die Meldung sie hat; im Wechsel verteilt sich Zuhause", async () => {
    const entries = async (options: Record<string, unknown>, lead: string[] = []) => {
      const { el } = await mount({ feeds: ["t"], variant: "ticker", max: 4, ...options });
      el.items = [{ ...n("A", 1), image: "https://example.org/a'b.jpg", published: new Date(Date.now() - 12 * 60e3).toISOString() }, n("A", 2), n("A", 3), n("A", 4)];
      el.lead = lead.map((text) => ({ text }));
      const box = document.createElement("div");
      const { render } = await import("lit");
      return el.tickerEntries().map((e: { tpl: never }) => (render(e.tpl, box), { text: box.textContent!.replace("•", ""), pic: box.querySelector(".pic")?.getAttribute("style") }));
    };
    const plain = await entries({});
    expect([plain[0].text, plain[0].pic]).toEqual(["AA1", undefined]);
    const rich = await entries({ thumb: true, age: true });
    expect(rich[0].text).toBe("AA1vor 12 min");
    expect(rich[0].pic).toContain("a'b.jpg");
    expect([rich[1].text, rich[1].pic]).toEqual(["AA2", undefined]);
    const order = async (weave: boolean) => (await entries({ weave }, ["H1", "H2"])).map((e: { text: string }) => e.text.slice(-2)).join(" ");
    expect(await order(false)).toBe("H1 H2 A1 A2 A3 A4");
    expect(await order(true)).toBe("H1 A1 A2 H2 A3 A4");
  });
});
