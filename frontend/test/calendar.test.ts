// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from "vitest";
import { addDays, addEvent, colorOf, daysOf, deletable, eventsOn, firstWeekday, isoDay, legendOf, loadSpan, monthDays, removeEvent, resetEvents, watchEvents, weekBars, weekNumber, weekStart, writable } from "../src/calendar";
import type { CalEvent } from "../src/data";
import "../src/display/calendar-view";
import type { AfCalendarBig } from "../src/display/calendar-view";
import type { Hass } from "../src/types";

const ev = (start: string, end: string, summary = "x", calendar = "calendar.a"): CalEvent => ({ start, end, summary, calendar });
const d = (y: number, m: number, day: number) => new Date(y, m - 1, day);
const iso = (y: number, m: number, day: number, h: number, min = 0) => new Date(y, m - 1, day, h, min).toISOString();

beforeEach(() => resetEvents());

describe("Tage eines Termins", () => {
  it("ganztägig: Der Endtag zählt nicht mehr dazu", () => {
    expect(daysOf(ev("2027-03-10", "2027-03-11")).map(isoDay)).toEqual(["2027-03-10", "2027-03-10"]);
    expect(daysOf(ev("2027-03-10", "2027-03-13")).map(isoDay)).toEqual(["2027-03-10", "2027-03-12"]);
    // manche Kalender liefern Anfang = Ende
    expect(daysOf(ev("2027-03-10", "2027-03-10")).map(isoDay)).toEqual(["2027-03-10", "2027-03-10"]);
  });

  it("mit Uhrzeit: Bis Mitternacht gehört zum Tag davor, länger geht über mehrere Tage", () => {
    expect(daysOf(ev(iso(2027, 3, 10, 20), iso(2027, 3, 11, 0))).map(isoDay)).toEqual(["2027-03-10", "2027-03-10"]);
    expect(daysOf(ev(iso(2027, 3, 10, 20), iso(2027, 3, 11, 1))).map(isoDay)).toEqual(["2027-03-10", "2027-03-11"]);
  });

  it("am Tag stehen Mehrtägige vor Ganztägigen vor Uhrzeiten", () => {
    const list = [ev(iso(2027, 3, 10, 8), iso(2027, 3, 10, 9), "früh"), ev("2027-03-10", "2027-03-11", "ganz"), ev("2027-03-09", "2027-03-12", "Reise"), ev("2027-03-11", "2027-03-12", "morgen")];
    expect(eventsOn(list, d(2027, 3, 10)).map((e) => e.summary)).toEqual(["Reise", "ganz", "früh"]);
  });
});

describe("Raster", () => {
  it("jede Woche hat sieben verschiedene Tage, auch bei der Zeitumstellung", () => {
    for (const [y, m] of [[2027, 3], [2027, 10], [2027, 2], [2026, 12]]) {
      for (const first of [0, 1]) {
        const days = monthDays(d(y, m, 1), first);
        expect(days.length % 7).toBe(0);
        expect(new Set(days.map(isoDay)).size).toBe(days.length);
        expect(days.every((x, i) => x.getHours() === 0 && x.getDay() === (first + i) % 7)).toBe(true);
        expect(days.some((x) => isoDay(x) === isoDay(d(y, m, 1)))).toBe(true);
        expect(days.some((x) => isoDay(x) === isoDay(addDays(d(y, m + 1, 1), -1)))).toBe(true);
      }
    }
    // Februar 2027 beginnt am Montag und hat genau vier Wochen
    expect(monthDays(d(2027, 2, 1), 1)).toHaveLength(28);
  });

  it("Wochenbeginn: Einstellung in HA vor der Sprache", () => {
    expect(firstWeekday({ locale: { first_weekday: "sunday" } } as Hass, "de-DE")).toBe(0);
    expect(firstWeekday({ locale: { first_weekday: "language" } } as Hass, "de-DE")).toBe(1);
    expect(isoDay(weekStart(d(2027, 3, 14), 1))).toBe("2027-03-08");
    expect(isoDay(weekStart(d(2027, 3, 14), 0))).toBe("2027-03-14");
  });

  it("Kalenderwochen nach ISO", () => {
    expect(weekNumber(d(2026, 12, 28))).toBe(53);
    expect(weekNumber(d(2027, 1, 3))).toBe(53);
    expect(weekNumber(d(2027, 1, 4))).toBe(1);
    expect(weekNumber(d(2027, 3, 29))).toBe(13);
  });

  it("Balken überdecken sich nicht und enden am Rand der Woche", () => {
    const list = [ev("2027-03-06", "2027-03-10", "Reise"), ev("2027-03-09", "2027-03-17", "Besuch"), ev(iso(2027, 3, 8, 9), iso(2027, 3, 8, 10), "Arzt"), ev(iso(2027, 3, 12, 9), iso(2027, 3, 12, 10), "Werkstatt"), ev("2027-03-20", "2027-03-21", "später")];
    const bars = weekBars(list, d(2027, 3, 8));
    const by = (s: string) => bars.find((b) => b.e.summary === s)!;
    expect(bars).toHaveLength(4);
    expect(by("Reise")).toMatchObject({ col: 0, span: 2, lane: 0, before: true, after: false });
    expect(by("Besuch")).toMatchObject({ col: 1, span: 6, lane: 1, before: false, after: true });
    expect(by("Arzt")).toMatchObject({ col: 0, span: 1, lane: 1 });
    expect(by("Werkstatt")).toMatchObject({ col: 4, lane: 0 });
    const cells = bars.flatMap((b) => Array.from({ length: b.span }, (_, i) => `${b.lane}/${b.col + i}`));
    expect(new Set(cells).size).toBe(cells.length);
  });
});

describe("Farben", () => {
  const people = [{ name: "Mia", words: "Mia, Schwimmen", color: "#123456" }, { name: "Ben", words: "Ben" }];
  it("Wort im Titel vor Kalender, jeder Kalender eine eigene", () => {
    const cals = ["calendar.a", "calendar.b"];
    expect(colorOf(ev("", "", "Zahnarzt mia"), people, cals)).toBe("#123456");
    const rest = [colorOf(ev("", "", "Klavier Ben"), people, cals), colorOf(ev("", "", "Müll"), people, cals), colorOf(ev("", "", "Müll", "calendar.b"), people, cals)];
    expect(new Set([...rest, "#123456"]).size).toBe(4);
  });
  it("die Legende zeigt dieselben Farben wie die Termine", () => {
    const l = legendOf(people, ["calendar.a"], () => "Familie");
    expect(l.map((x) => x.name)).toEqual(["Mia", "Ben", "Familie"]);
    expect(l[1].color).toBe(colorOf(ev("", "", "Klavier Ben"), people, ["calendar.a"]));
    expect(l[2].color).toBe(colorOf(ev("", "", "Müll"), people, ["calendar.a"]));
  });
  it("ein Kalender ohne Personen bleibt in der Akzentfarbe", () => {
    expect(colorOf(ev("", "", "x"), [], ["calendar.a"])).toBe("var(--af-accent)");
    expect(legendOf([], ["calendar.a"], String)).toEqual([]);
  });
});

const hassWith = (events: () => Omit<CalEvent, "calendar">[], features = 3) => {
  const callWS = vi.fn(async (msg: any) => (msg.type === "call_service" ? { response: { "calendar.a": { events: events() } } } : null));
  return { callWS, states: { "calendar.a": { entity_id: "calendar.a", state: "off", attributes: { supported_features: features, friendly_name: "Familie" } } } } as unknown as Hass & { callWS: typeof callWS };
};

describe("Laden, eintragen, löschen", () => {
  const [from, to] = [d(2027, 3, 1), d(2027, 4, 1)];

  it("fragt einmal mit festem Zeitraum und merkt sich die Antwort", async () => {
    const hass = hassWith(() => [{ start: "2027-03-10", end: "2027-03-11", summary: "A" }]);
    const [a, b] = await Promise.all([loadSpan(hass, ["calendar.a"], from, to), loadSpan(hass, ["calendar.a"], from, to)]);
    await loadSpan(hass, ["calendar.a"], from, to);
    expect(a).toEqual(b);
    expect(hass.callWS).toHaveBeenCalledTimes(1);
    expect(hass.callWS.mock.calls[0][0].service_data).toEqual({ start_date_time: from.toISOString(), end_date_time: to.toISOString() });
  });

  it("ein Fehler lässt die letzten Termine stehen", async () => {
    vi.useFakeTimers();
    try {
      let fail = false;
      const hass = hassWith(() => {
        if (fail) throw new Error("weg");
        return [{ start: "2027-03-10", end: "2027-03-11", summary: "A" }];
      });
      await loadSpan(hass, ["calendar.a"], from, to);
      fail = true;
      vi.advanceTimersByTime(11 * 60e3);
      expect((await loadSpan(hass, ["calendar.a"], from, to)).map((e) => e.summary)).toEqual(["A"]);
    } finally {
      vi.useRealTimers();
    }
  });

  it("Eingetragenes steht sofort da und nur einmal, sobald der Kalender es selbst liefert", async () => {
    let server: Omit<CalEvent, "calendar">[] = [];
    const hass = hassWith(() => server);
    const changed = vi.fn();
    const off = watchEvents(changed);
    await addEvent(hass, { calendar: "calendar.a", summary: "Kino", start: new Date(2027, 2, 10, 20), minutes: 90 });
    expect(changed).toHaveBeenCalledTimes(1);
    expect(hass.callWS.mock.calls[0][0]).toEqual({ type: "calendar/event/create", entity_id: "calendar.a", event: { summary: "Kino", dtstart: iso(2027, 3, 10, 20), dtend: iso(2027, 3, 10, 21, 30) } });
    expect((await loadSpan(hass, ["calendar.a"], from, to)).map((e) => e.summary)).toEqual(["Kino"]);
    // HA nennt die Ortszeit mit Versatz, nicht UTC
    server = [{ start: "2027-03-10T20:00:00" + new Date(2027, 2, 10).toString().slice(28, 31) + ":00", end: iso(2027, 3, 10, 21, 30), summary: "Kino" }];
    expect(await loadSpan(hass, ["calendar.a"], from, addDays(to, 1))).toHaveLength(1);
    off();
  });

  it("ganztägig endet am Tag danach, auch über die Zeitumstellung", async () => {
    const hass = hassWith(() => []);
    await addEvent(hass, { calendar: "calendar.a", summary: "Frei", start: d(2027, 3, 28), minutes: 0 });
    expect(hass.callWS.mock.calls[0][0].event).toEqual({ summary: "Frei", dtstart: "2027-03-28", dtend: "2027-03-29" });
  });

  it("löscht genau diesen Termin, bei Serien nur diesen einen", async () => {
    const e = ev(iso(2027, 3, 10, 16), iso(2027, 3, 10, 17), "Schwimmen");
    const hass = hassWith(() => [e]);
    hass.callApi = vi.fn(async () => [{ uid: "1", summary: "Schwimmen", start: { dateTime: iso(2027, 3, 10, 9) } }, { uid: "2", recurrence_id: "20270310T160000", summary: "Schwimmen", start: { dateTime: e.start } }]) as never;
    expect(await removeEvent(hass, e)).toBe(true);
    expect(hass.callWS).toHaveBeenLastCalledWith({ type: "calendar/event/delete", entity_id: "calendar.a", uid: "2", recurrence_id: "20270310T160000" });
    // Der Kalender liefert ihn noch: Er bleibt trotzdem weg
    expect(await loadSpan(hass, ["calendar.a"], from, to)).toEqual([]);
  });

  it("nur wo der Kalender es kann", () => {
    const hass = hassWith(() => [], 1);
    hass.callApi = vi.fn() as never;
    expect(writable(hass, ["calendar.a", "calendar.weg"])).toEqual(["calendar.a"]);
    expect(deletable(hass, "calendar.a")).toBe(false);
    expect(writable(hassWith(() => [], 0), ["calendar.a"])).toEqual([]);
  });
});

describe("großer Kalender", () => {
  const open = async (props: Partial<AfCalendarBig>, features = 3) => {
    const today = new Date();
    const hass = hassWith(() => [{ start: isoDay(today), end: isoDay(addDays(today, 1)), summary: "Kita zu" }], features);
    hass.callApi = vi.fn() as never;
    const el = Object.assign(document.createElement("af-calendar-big") as AfCalendarBig, { hass, options: { calendars: ["calendar.a"], add: true }, control: true, ...props });
    document.body.append(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r));
    await el.updateComplete;
    return { el, hass, q: (s: string) => el.renderRoot.querySelector<HTMLElement>(s) };
  };

  it("Gäste und Kinder sehen den Kalender, können aber nichts eintragen oder löschen", async () => {
    const { q } = await open({ control: false });
    expect(q("li b")!.textContent).toBe("Kita zu");
    expect(q(".add")).toBeNull();
    expect(q(".del")).toBeNull();
  });

  it("ohne Schalter im Studio oder ohne passenden Kalender gibt es keinen Knopf", async () => {
    expect((await open({ options: { calendars: ["calendar.a"] } })).q(".add")).toBeNull();
    expect((await open({}, 0)).q(".add")).toBeNull();
  });

  it("nimmt nur Eintragen an: kein Löschen-Knopf", async () => {
    const { q } = await open({}, 1);
    expect(q(".add")).not.toBeNull();
    expect(q(".del")).toBeNull();
  });

  it("tippen, eintragen; ein Fehler lässt das Getippte stehen", async () => {
    const { el, hass, q } = await open({});
    q(".add")!.click();
    await el.updateComplete;
    expect(el.busy).toBe(true);
    const keys = q("af-keys")!;
    for (const text of ["K", "i", "x"]) keys.dispatchEvent(new CustomEvent("af-key", { detail: { text } }));
    keys.dispatchEvent(new CustomEvent("af-key", { detail: { back: true } }));
    keys.dispatchEvent(new CustomEvent("af-key", { detail: { text: "no" } }));
    hass.callWS.mockImplementation((async (msg: any) => {
      if (msg.type === "calendar/event/create") throw { message: "geht nicht" };
      return { response: {} };
    }) as never);
    const submit = async () => {
      q("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
      await new Promise((r) => setTimeout(r));
      await el.updateComplete;
    };
    await submit();
    expect(q(".bad")!.textContent).toContain("geht nicht");
    expect((q("input") as HTMLInputElement).value).toBe("Kino");
    hass.callWS.mockImplementation(async () => ({ response: {} }) as never);
    await submit();
    expect(q("form")).toBeNull();
    expect([...el.renderRoot.querySelectorAll("li b")].map((b) => b.textContent)).toContain("Kino");
  });

  it("in der Vorschau des Studios wird nichts eingetragen", async () => {
    const { el, hass, q } = await open({ ctx: { preview: true } as never });
    q(".add")!.click();
    await el.updateComplete;
    q("af-keys")!.dispatchEvent(new CustomEvent("af-key", { detail: { text: "Kino" } }));
    q("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
    await new Promise((r) => setTimeout(r));
    expect(hass.callWS.mock.calls.some(([m]) => m.type === "calendar/event/create")).toBe(false);
  });
});
