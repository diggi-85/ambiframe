/** Reihenfolge für alle Displays: verschoben wird nur die eine Seite, angeglichen wird erst auf Wunsch */
import { describe, expect, it } from "vitest";
import { alignOrder, movePage, otherOrder } from "../src/panel/page-order";
import type { AmbiframeConfig } from "../src/types";

const make = (pages: string, ...lists: string[]): AmbiframeConfig =>
  ({ pages: [...pages].map((id) => ({ id })), displays: lists.map((l, i) => ({ id: `d${i}`, name: `D${i}`, playlist: [...l].map((page, n) => ({ page, duration: n + 1 })) })) }) as unknown as AmbiframeConfig;
const pages = (c: AmbiframeConfig) => c.pages.map((p) => p.id).join("");
const lists = (c: AmbiframeConfig) => c.displays.map((d) => d.playlist.map((e) => e.page).join(""));

describe("Reihenfolge der Seiten auf allen Displays", () => {
  it("verschiebt die Seite überall, auch wo Nachbarn fehlen – und nur sie", () => {
    const c = make("abcde", "abcde", "ace", "bd");
    expect(movePage(c, 4, 1)).toBe(true);
    expect([pages(c), ...lists(c)]).toEqual(["aebcd", "aebcd", "aec", "bd"]);
    expect(c.displays[0].playlist[1]).toEqual({ page: "e", duration: 5 }); // Dauer und Regeln wandern mit
    movePage(c, 0, 4);
    expect([pages(c), ...lists(c)]).toEqual(["ebcda", "ebcda", "eca", "bd"]);
  });

  it("lässt eine eigene Reihenfolge stehen: ganz nach oben und unten heißt es auch dort", () => {
    const c = make("abcd", "dcba");
    movePage(c, 2, 0);
    expect(lists(c)).toEqual(["cdba"]);
    movePage(c, 0, 3);
    expect(lists(c)).toEqual(["dbac"]);
    movePage(c, 0, 1); // a steht nun hinter b
    expect([pages(c), ...lists(c)]).toEqual(["badc", "dbac"]);
  });

  it("eine Seite zwischen den anderen bleibt dazwischen", () => {
    const c = make("abcd", "abacad");
    expect(otherOrder(c)).toEqual([]);
    movePage(c, 3, 1);
    expect([pages(c), ...lists(c)]).toEqual(["adbc", "adbaca"]);
    movePage(c, 1, 0);
    expect([pages(c), ...lists(c)]).toEqual(["dabc", "dabaca"]);
    expect(otherOrder(c)).toEqual([]);
    movePage(c, 1, 3); // die mehrfache selbst: ihr erstes Mal wandert
    expect([pages(c), ...lists(c)]).toEqual(["dbca", "dbacaa"]);
    const l = make("dcba", "abacad");
    alignOrder(l);
    expect(lists(l)).toEqual(["adacab"]);
  });

  it("nimmt Unsinn nicht an", () => {
    const c = make("ab", "ab");
    expect([movePage(c, 0, 5), movePage(c, NaN, 1), movePage(c, -1, 0), movePage(c, 1, 1)]).toEqual([false, false, false, false]);
    expect(c).toEqual(make("ab", "ab"));
  });

  it("gleicht alle an: wie ein Display oder wie die Liste; was dort fehlt, behält seinen Platz", () => {
    const c = make("abcde", "ebac", "abcde", "xba");
    expect(otherOrder(c).map((d) => d.id)).toEqual(["d0", "d2"]);
    alignOrder(c, "d0");
    expect([pages(c), ...lists(c)]).toEqual(["ebadc", "ebac", "ebadc", "xba"]);
    expect(otherOrder(c)).toEqual([]);
    const l = make("abc", "cba", "bca");
    alignOrder(l);
    expect([pages(l), ...lists(l)]).toEqual(["abc", "abc", "abc"]);
  });
});
