// @vitest-environment happy-dom
// Familienseiten: Stundenplan, Essensplan, Aufgaben mit Sternen
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  bringFor, familyData, followRenames, isDone, lessonsOn, mealIcon, mealIdeas, nextReward, planDay, resetFamily, schoolFree, setMeal, setTick, subjectColors, subjectIcon, taskIcon, tasksOf,
  type FamilyData, type Kid, type Task,
} from "../src/family";
import type { HolidayData } from "../src/holidays";
import { PATHS } from "../src/icons";
import type { AmbiframeConfig, Hass } from "../src/types";
import "../src/widgets/family";

const MON = new Date(2026, 11, 14); // Montag, KW 51
const at = (d: Date, h: number, m = 0) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m);
const plus = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const child = { name: "Mia", mo: "Deutsch, Mathe, Mathe, , Sport", tu: "Kunst/Musik, Mathe", fr: "Deutsch, -, Bio", bring: "Sport: Turnbeutel, Kunst: Malkasten" };
const o = { children: [child], times: "08:00, 08:50, 09:55, 10:45, 11:40" };
const data = (d: Partial<FamilyData> = {}): FamilyData => ({ meals: {}, done: {}, stars: {}, log: [], ...d });
afterEach(() => (resetFamily(), document.body.replaceChildren()));

describe("Stundenplan", () => {
  it("fasst Doppelstunden zusammen und lässt Freistunden frei", () => {
    expect(lessonsOn(child, MON, o).map((l) => [l.subject, l.from, l.to, l.start, l.end])).toEqual([
      ["Deutsch", 0, 0, 480, 525],
      ["Mathe", 1, 2, 530, 640],
      ["Sport", 4, 4, 700, 745],
    ]);
    // dasselbe Fach nach einer Freistunde ist keine Doppelstunde
    expect(lessonsOn({ mo: "Mathe, -, Mathe" }, MON, {}).map((l) => [l.from, l.to, l.start])).toEqual([[0, 0, undefined], [2, 2, undefined]]);
  });

  it("wechselt „Kunst/Musik“ jede Woche, ohne Angabe stehen beide da", () => {
    const first = (day: Date, week_ab?: "even" | "odd") => lessonsOn(child, day, { week_ab })[0].subject;
    const tue = plus(MON, 1);
    expect([first(tue, "odd"), first(plus(tue, 7), "odd"), first(tue, "even"), first(tue)]).toEqual(["Kunst", "Musik", "Musik", "Kunst/Musik"]);
  });

  it("zeigt nach der letzten Stunde den nächsten Schultag, am Freitag also Montag", () => {
    const day = (now: Date, extra = {}) => planDay({ ...o, ...extra }, now).day?.getDate();
    expect(day(at(MON, 12, 24))).toBe(14);
    expect(day(at(MON, 12, 25))).toBe(15);
    expect(day(at(MON, 12, 25), { next_from: "16:00" })).toBe(14);
    expect(day(at(MON, 13), { times: "" })).toBe(14); // ohne Zeiten bis 14 Uhr
    expect(day(at(plus(MON, 4), 18))).toBe(21);
    expect(planDay({ children: [{ name: "Leer" }] }, MON).day).toBeUndefined();
  });

  it("überspringt Feiertage und Ferien und sagt, warum so lange frei ist", () => {
    const h = { days: [{ date: "2026-12-15", name: "Feiertag", public: true }, { date: "2026-12-14", name: "Aktionstag", public: false }], school: [{ name: "Weihnachtsferien", start: "2026-12-19", end: "2027-01-03" }] } as unknown as HolidayData;
    expect(schoolFree(MON, h)).toBeUndefined();
    expect(planDay(o, at(MON, 15), h)).toMatchObject({ day: new Date(2026, 11, 18), free: undefined });
    expect(planDay(o, at(plus(MON, 4), 15), h)).toMatchObject({ day: new Date(2027, 0, 4), free: "Weihnachtsferien" });
    expect(planDay({ ...o, school_free: false }, at(MON, 15), h).day).toEqual(plus(MON, 1));
  });

  it("nennt, was an diesem Tag in die Tasche muss", () => {
    expect(bringFor(child, lessonsOn(child, MON, o))).toEqual(["Turnbeutel"]);
    expect(bringFor(child, lessonsOn(child, plus(MON, 4), o))).toEqual([]);
  });

  it("gibt jedem Fach eine feste Farbe und ein Symbol, das es gibt", () => {
    const colors = subjectColors([child, { mo: "Mathe, Physik" }]);
    expect([...colors.keys()].sort()).toEqual(["Bio", "Deutsch", "Kunst", "Mathe", "Musik", "Physik", "Sport"]);
    for (const s of [...colors.keys(), "Schwimmen", "Erdkunde", "Unbekannt"]) expect(PATHS[subjectIcon(s)], s).toBeTruthy();
  });
});

describe("Essensplan", () => {
  it("schlägt vor, was es oft gab, und grenzt beim Tippen ein", () => {
    const meals = { "2026-12-01": "pizza", "2026-12-02": "Suppe", "2026-12-08": "Pizza", "2026-12-09": "Spaghetti" };
    expect(mealIdeas(meals)).toEqual(["Pizza", "Suppe", "Spaghetti"]);
    expect(mealIdeas(meals, "sp")).toEqual(["Spaghetti"]);
    expect(mealIdeas(meals, "Pizza")).toEqual([]);
    for (const s of ["Pizza", "Lachs", "Reis", "Burger", "Pfannkuchen", "Schnitzel", "Salat", "xyz"]) expect(PATHS[mealIcon(s)], s).toBeTruthy();
    expect(mealIcon("Reispfanne")).not.toBe("egg");
  });

  it("zeigt sofort an und nimmt es zurück, wenn der Server ablehnt", async () => {
    resetFamily(data({ meals: { "2026-12-14": "Suppe" } }));
    const callWS = vi.fn().mockRejectedValue(new Error("weg"));
    const p = setMeal({ callWS } as unknown as Hass, MON, "Pizza");
    expect(familyData()!.meals["2026-12-14"]).toBe("Pizza");
    await expect(p).rejects.toThrow("weg");
    expect(familyData()!.meals["2026-12-14"]).toBe("Suppe");
  });
});

describe("Aufgaben und Sterne", () => {
  const kids: Kid[] = [{ name: "Mia" }, { name: "Ben" }];
  const names = (tasks: Task[], kid: Kid, day: Date) => tasksOf(tasks, kids, kid, day).map((x) => x.name);

  it("verteilt nach Kind, Wochentag und im Wechsel", () => {
    const tasks: Task[] = [{ name: "Alle" }, { name: "Nur Mia", kids: " mia " }, { name: "Schule", days: "school" }, { name: "Frei", days: "weekend" }, { name: "Montag", days: "mo" }, { name: " " }];
    expect(names(tasks, kids[0], MON)).toEqual(["Alle", "Nur Mia", "Schule", "Montag"]);
    expect(names(tasks, kids[1], plus(MON, 5))).toEqual(["Alle", "Frei"]);
    const turn: Task[] = [{ name: "Tisch", turn: true }];
    expect([MON, plus(MON, 6), plus(MON, 7)].map((d) => kids.filter((k) => names(turn, k, d).length).map((k) => k.name).join())).toEqual(["Ben", "Ben", "Mia"]);
    for (const n of ["Zähne putzen", "Bett", "Hausaufgaben", "Hund füttern", "xyz"]) expect(PATHS[taskIcon({ name: n })], n).toBeTruthy();
  });

  it("wechselt auch über den Jahreswechsel und die Zeitumstellung jede Woche", () => {
    for (const n of [2, 3]) {
      const team = [{ name: "A" }, { name: "B" }, { name: "C" }].slice(0, n);
      const on = Array.from({ length: 60 }, (_, i) => team.findIndex((k) => tasksOf([{ name: "Tisch", turn: true }], team, k, plus(MON, i * 7)).length));
      expect(on).toEqual(on.map((_, i) => (on[0] + i) % n)); // KW 53 → KW 1 inklusive
    }
  });

  it("erkennt ein umbenanntes Kind und nimmt seine Aufgaben mit – Tauschen, Löschen und Hinzufügen zählt nicht", () => {
    const conf = (names: string[], tasks: Task[] = []) => ({ pages: [{ id: "p", widgets: [{ id: "a", type: "chores", options: { kids: names.map((name) => ({ name })), tasks } }] }] }) as unknown as AmbiframeConfig;
    const now = conf(["Mia Luise", "Ben"], [{ name: "Bett", kids: "mia, Ben" }, { name: "Müll", kids: "Ben" }, { name: "Tisch" }]);
    expect(followRenames(conf(["Mia", "Ben"]), now)).toEqual([["Mia", "Mia Luise"]]);
    expect((now.pages[0].widgets[0].options.tasks as Task[]).map((x) => x.kids)).toEqual(["Mia Luise, Ben", "Ben", undefined]);
    for (const after of [["Ben", "Mia"], ["Ben"], ["Mia", "Ben", "Leo"], ["Ben", "Leo"], ["Mia", ""]]) expect(followRenames(conf(["Mia", "Ben"]), conf(after)), after.join()).toEqual([]);
  });

  it("zählt Sterne beim Abhaken und gibt beim Zurücknehmen so viele zurück, wie es gab", async () => {
    resetFamily(data({ stars: { Mia: 5 } }));
    const callWS = vi.fn().mockResolvedValue(null);
    const hass = { callWS } as unknown as Hass;
    const tick = (on: boolean, stars: number) => setTick(hass, { day: MON, kid: "Mia", task: "Bett", on, stars });
    await tick(true, 2);
    await tick(true, 2); // schon abgehakt: zählt nicht noch einmal
    expect([familyData()!.stars.Mia, isDone(familyData(), MON, kids[0], { name: "Bett" })]).toEqual([7, true]);
    await tick(false, 9);
    expect(familyData()!.stars.Mia).toBe(5);
    expect(callWS).toHaveBeenCalledTimes(2);
  });

  it("nennt die nächste Belohnung, für die es noch nicht reicht", () => {
    const list = [{ name: "Kino", stars: 40 }, { name: "Eis", stars: 15 }, { name: "ohne Preis" }];
    expect([3, 15, 99].map((n) => nextReward(list, n)?.name)).toEqual(["Eis", "Kino", "Kino"]);
    expect(nextReward([], 3)).toBeUndefined();
  });

  it("Kachel: Antippen hakt ab, ohne die Großansicht zu öffnen", async () => {
    resetFamily(data());
    const el = document.createElement("af-chores") as HTMLElement & Record<string, any>;
    el.hass = { states: {}, connection: { subscribeMessage: vi.fn(async () => () => {}) } };
    el.options = { kids, tasks: [{ name: "Bett", stars: 3 }], rewards: [{ name: "Eis", stars: 15 }] };
    const acts: any[] = [];
    const clicks = vi.fn();
    document.body.append(el);
    document.body.addEventListener("af-family", (e) => acts.push((e as CustomEvent).detail));
    document.body.addEventListener("click", clicks);
    await el.updateComplete;
    el.renderRoot.querySelector("button").click();
    expect(clicks).not.toHaveBeenCalled();
    expect(acts).toHaveLength(1);
    expect(acts[0].parent).toBeUndefined(); // Kinder brauchen dafür keine PIN
    const callWS = vi.fn().mockResolvedValue(null);
    await acts[0].run({ callWS });
    expect(callWS).toHaveBeenCalledWith(expect.objectContaining({ type: "ambiframe/family/tick", kid: "Mia", task: "Bett", on: true, stars: 3 }));
    await el.updateComplete;
    expect(el.renderRoot.querySelector("section").className).toContain("cheer");
    expect(el.renderRoot.querySelector(".yay")).toBeTruthy();
  });
});
