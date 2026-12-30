// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { holidayData, holidayLines, holidayPageIdle, holidaysDue, holidayView, localDay, resetHolidays, type HolidayData } from "../src/holidays";
import type { Hass, PageConfig } from "../src/types";
import { loadTiles, WIDGETS } from "../src/widgets/registry";
import { WIDGET_FIELDS, PAGE_TEMPLATES } from "../src/editor/schemas";
import { AfHolidayPlace } from "../src/editor/holiday-place";
import { pictogramOf } from "../src/widgets/pictograms";
import { readFileSync } from "node:fs";
import { join } from "node:path";

await loadTiles(); // Kacheln, die sonst erst mit ihrer Seite kommen

const day = (date: string, name: string, free = true) => ({ id: name, icon: "star", name, text: `Text ${name}`, date, public: free });
const data = (over: Partial<HolidayData> = {}): HolidayData => ({ day: "2026-12-24", country: "DE", region: "NW", days: [], bridges: [], school: [], today: [], ...over });
const today = [{ icon: "hand", name: "Tag der Linkshänder", text: "" }];
const hassWith = (answer: () => Promise<unknown>) => ({ states: {}, callWS: vi.fn(answer) }) as unknown as Hass & { callWS: ReturnType<typeof vi.fn> };
const page = (options = {}, more: string[] = []): PageConfig =>
  ({ id: "f", name: "F", widgets: [{ id: "h", type: "holidays", x: 0, y: 0, w: 12, h: 8, options }, ...more.map((type) => ({ id: type, type, x: 0, y: 0, w: 1, h: 1 }))] }) as unknown as PageConfig;

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 11, 24, 10, 0));
  resetHolidays();
});
afterEach(() => vi.useRealTimers());

describe("Feiertage: was groß steht", () => {
  it("Feiertag in den Tagen davor, sonst der Aktionstag", () => {
    const far = data({ days: [day("2027-01-06", "Dreikönig")], today });
    expect(holidayView(far).hero).toBe("action");
    expect(holidayView(far, { lead: 14 }).hero).toBe("day");
    expect(holidayView(data({ days: [day("2026-12-25", "Weihnachten")], today })).hero).toBe("day");
    expect(holidayView(data({ days: [day("2027-01-06", "Dreikönig")] })).hero).toBe("day");
    expect(holidayView(far, { action: false }).hero).toBe("day");
  });

  it("gestrige Aktionstage gelten nicht mehr", () => {
    expect(holidayView(data({ day: "2026-12-23", today })).action).toEqual([]);
  });

  it("liest Daten in Ortszeit", () => {
    expect(localDay("2027-01-01").getDate()).toBe(1);
    expect(localDay("2027-01-01").getHours()).toBe(0);
  });
});

describe("Feiertage: wann die Seite kommt", () => {
  it("nur wenn es etwas gibt", () => {
    expect(holidaysDue(data({ days: [day("2027-03-26", "Karfreitag")] }))).toBe(false);
    expect(holidaysDue(data({ today }))).toBe(true);
    expect(holidaysDue(data({ days: [day("2026-12-31", "Silvester", false)] }))).toBe(true);
    expect(holidaysDue(data({ days: [day("2026-12-31", "Silvester", false)] }), { special: false })).toBe(false);
    expect(holidaysDue(data({ school: [{ name: "Ferien", start: "2026-12-20", end: "2027-01-06" }] }))).toBe(true);
    expect(holidaysDue(data({ today }), { show: "near" })).toBe(false);
    expect(holidaysDue(data(), { show: "always" })).toBe(true);
  });

  it("überspringt die Seite an leeren Tagen und zeigt sie am nächsten Tag wieder", async () => {
    let answer = data();
    const hass = hassWith(async () => answer);
    holidayPageIdle(hass, page());
    await vi.advanceTimersByTimeAsync(0);
    expect(holidayPageIdle(hass, page())).toBe(true);
    // eine Seite mit anderen Inhalten bleibt immer
    expect(holidayPageIdle(hass, page({}, ["weather"]))).toBe(false);
    expect(holidayPageIdle(hass, page({}, ["clock"]))).toBe(true);
    vi.setSystemTime(new Date(2026, 11, 25, 0, 6));
    answer = data({ day: "2026-12-25", days: [day("2026-12-25", "Weihnachten")] });
    holidayPageIdle(hass, page());
    await vi.advanceTimersByTimeAsync(0);
    expect(holidayPageIdle(hass, page())).toBe(false);
  });
});

describe("Feiertage: Daten holen", () => {
  it("fragt nur einmal und behält bei Ausfall den alten Stand", async () => {
    let ok = true;
    const hass = hassWith(async () => {
      if (!ok) throw new Error("offline");
      return data({ today });
    });
    holidayData(hass);
    holidayData(hass);
    await vi.advanceTimersByTimeAsync(0);
    expect(hass.callWS).toHaveBeenCalledTimes(1);
    ok = false;
    vi.setSystemTime(Date.now() + 61 * 60e3);
    holidayData(hass);
    await vi.advanceTimersByTimeAsync(0);
    expect(holidayData(hass)?.today).toHaveLength(1);
    expect(hass.callWS).toHaveBeenCalledTimes(2);
  });

  it("nimmt den Ort aus dem Entwurf mit", () => {
    const hass = hassWith(async () => null);
    holidayData(hass, { country: "FR", region: "C" });
    expect(hass.callWS.mock.calls[0][0]).toMatchObject({ place: { country: "FR", region: "C" } });
  });
});

it("Laufband: heute, morgen und der Aktionstag", () => {
  const lines = holidayLines(data({ days: [day("2026-12-24", "Heiligabend", false), day("2026-12-25", "Weihnachten")], today }));
  expect(lines.map((l) => l.text)).toEqual(["Heute: Heiligabend", "Morgen ist Feiertag: Weihnachten", "Heute ist: Tag der Linkshänder"]);
  expect(holidayLines(data({ today }), { action: false })).toEqual([]);
});

it("Kachel zeigt Feiertag, Ferien und Brückentag", async () => {
  vi.useRealTimers();
  const iso = (n: number) => {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  const el = document.createElement(WIDGETS.holidays.tag) as HTMLElement & { hass: unknown; options: unknown; updateComplete: Promise<unknown> };
  el.options = {};
  el.hass = hassWith(async () => data({ day: iso(0), days: [day(iso(1), "Karfreitag")], today, school: [{ name: "Osterferien", start: iso(-3), end: iso(5) }], bridges: [{ date: iso(4), start: iso(2), end: iso(5), days: 4 }] }));
  document.body.append(el);
  await el.updateComplete;
  await new Promise((r) => setTimeout(r));
  await el.updateComplete;
  const text = el.shadowRoot!.textContent!.replace(/\s+/g, " ");
  expect(el.shadowRoot!.querySelector(".title")!.textContent).toBe("Karfreitag");
  for (const s of ["Morgen", "gesetzlicher Feiertag", "Tag der Linkshänder", "Osterferien", "noch 6 Tage", "4 freie Tage am Stück"]) expect(text).toContain(s);
  el.remove();
});

it("Vorlage und Felder sind da", () => {
  expect(PAGE_TEMPLATES.find((p) => p.id === "feiertage")!.build().widgets[0].type).toBe("holidays");
  expect(WIDGET_FIELDS.holidays[0].type).toBe("place");
});

it("jedes Motiv der Listen ist gezeichnet", () => {
  const read = (f: string) => readFileSync(join(__dirname, "../../custom_components/ambiframe", f), "utf8");
  const icons = new Set([
    ...[...read("holiday_data.py").matchAll(/^ {4}"\w+": \("(\w+)"/gm)].map((m) => m[1]),
    ...[...read("holiday_days.txt").matchAll(/^\d\d-[\d-]+\|(\w+)\|/gm)].map((m) => m[1]),
  ]);
  expect(icons.size).toBeGreaterThan(30);
  // unbekannte Namen fielen auf Kalender oder „undefined“ zurück
  expect([...icons].filter((i) => pictogramOf(i) !== i)).toEqual([]);
});

it("Land und Region: Auswahl und Knopf melden den Ort", async () => {
  vi.useRealTimers();
  const el = new AfHolidayPlace();
  el.hass = { callWS: async (m: { locate?: boolean }) => (m.locate ? { country: "AT", region: "9" } : { home: "DE", school: ["DE", "AT"], countries: { DE: [["NW", "Nordrhein-Westfalen"]], AT: [["9", "Wien"]] } }) } as unknown as Hass;
  const got: unknown[] = [];
  el.addEventListener("holiday-place", (e) => got.push((e as CustomEvent).detail));
  document.body.append(el);
  await new Promise((r) => setTimeout(r));
  await el.updateComplete;
  expect(el.place).toEqual({ country: "DE" });
  const region = el.shadowRoot!.querySelectorAll("select")[1];
  region.value = "NW";
  region.dispatchEvent(new Event("change"));
  await el.updateComplete;
  el.shadowRoot!.querySelector("button")!.click();
  await new Promise((r) => setTimeout(r));
  expect(got).toEqual([{ country: "DE", region: "NW" }, { country: "AT", region: "9" }]);
  el.remove();
});
