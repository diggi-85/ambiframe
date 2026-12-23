// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import { mixed } from "../src/widgets/news";
import "../src/widgets/registry";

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
});
