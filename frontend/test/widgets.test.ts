// @vitest-environment happy-dom
// Neue Widgets: Timer, Pinnwand, Countdown, Abfahrten, Sonne & Mond, Pollen & Luft – Rechenlogik und Anzeige
import { describe, expect, it, vi } from "vitest";
import { CLOCKS, litCells } from "../src/widgets/wordclock";
import "../src/widgets/clocks";
import "../src/widgets/places";
import "../src/widgets/energy";
import "../src/widgets/life";
import "../src/widgets/news";
import "../src/widgets/home";
import "../src/widgets/more";
import "../src/widgets/today";
import { airKindOf, airLevel, countdownProgress, countdownText, moonPhase, readDepartures, sunTimes, targetDate, tileOf, timerLeft } from "../src/widgets/plus";
import { pictogramOf } from "../src/widgets/pictograms";
import type { Hass, HassEntity } from "../src/types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type El = HTMLElement & Record<string, any>;

const ent = (entity_id: string, state: string, attributes: Record<string, unknown> = {}, secondsAgo = 0): HassEntity => {
  const t = new Date(Date.now() - secondsAgo * 1000).toISOString();
  return { entity_id, state, attributes, last_changed: t, last_updated: t } as HassEntity;
};
const hassOf = (list: HassEntity[]): Hass =>
  ({ states: Object.fromEntries(list.map((s) => [s.entity_id, s])), callService: vi.fn(async () => undefined), language: "de", locale: { language: "de" } }) as unknown as Hass;

const mount = async (tag: string, hass: Hass, options: Record<string, unknown> = {}): Promise<El> => {
  const el = document.createElement(tag) as El;
  el.hass = hass;
  el.options = options;
  document.body.append(el);
  await el.updateComplete;
  return el;
};
const text = (el: El) => (el.shadowRoot?.textContent ?? "").replace(/\s+/g, " ").trim();

describe("Sonne & Mond", () => {
  it("rechnet Sonnenauf- und -untergang auf wenige Minuten genau", () => {
    // Berlin, 21. Juni 2026: Aufgang 04:43, Untergang 21:33 (MESZ) = 02:43 / 19:33 UTC
    const s = sunTimes(new Date(2026, 5, 21), 52.52, 13.405)!;
    const utc = (d: Date) => d.getUTCHours() * 60 + d.getUTCMinutes();
    expect(Math.abs(utc(s.rise) - (2 * 60 + 43))).toBeLessThanOrEqual(3);
    expect(Math.abs(utc(s.set) - (19 * 60 + 33))).toBeLessThanOrEqual(3);
  });

  it("kennt Polartag", () => {
    expect(sunTimes(new Date(2026, 5, 21), 78.2, 15.6)).toBeNull();
  });

  it("findet Vollmond und Neumond", () => {
    // Vollmond 26.10.2026 04:12 UTC, Neumond 10.10.2026 15:50 UTC
    const full = moonPhase(new Date(Date.UTC(2026, 9, 26, 4)));
    expect(full.name).toBe("Vollmond");
    expect(full.lit).toBeGreaterThan(0.98);
    const nm = moonPhase(new Date(Date.UTC(2026, 9, 10, 16)));
    expect(nm.name).toBe("Neumond");
    expect(nm.lit).toBeLessThan(0.02);
    const before = moonPhase(new Date(Date.UTC(2026, 9, 22)));
    expect(Math.abs(before.next_full.getTime() - Date.UTC(2026, 9, 26, 4, 12))).toBeLessThan(18 * 3600e3);
  });

  it("liegt für das Radar in der richtigen Kachel", () => {
    const c = tileOf(52.52, 13.405, 7);
    expect(Math.floor(c.x)).toBe(68);
    expect(Math.floor(c.y)).toBe(41);
  });
});

describe("Timer", () => {
  it("rechnet die Restzeit aus finishes_at oder remaining", () => {
    const now = Date.now();
    expect(timerLeft(ent("timer.a", "active", { finishes_at: new Date(now + 90e3).toISOString() }), now)).toBe(90e3);
    expect(timerLeft(ent("timer.a", "paused", { remaining: "0:04:30" }), now)).toBe(270e3);
    expect(timerLeft(ent("timer.a", "idle", { remaining: "0:05:00" }), now)).toBeNull();
  });

  it("zeigt laufende Timer, startet Vorgaben und gibt Klicks nicht weiter", async () => {
    const hass = hassOf([
      ent("timer.kueche", "active", { friendly_name: "Küche", finishes_at: new Date(Date.now() + 125e3).toISOString() }),
      ent("timer.tee", "idle", { friendly_name: "Tee" }),
    ]);
    const el = await mount("af-timer", hass, { presets: "3, 8", target: "timer.tee" });
    expect(text(el)).toContain("Küche");
    expect(text(el)).toMatch(/2:0[45]/);
    expect(text(el)).not.toContain("Tee");
    const outer = vi.fn();
    document.body.addEventListener("click", outer);
    const btn = [...el.shadowRoot!.querySelectorAll(".presets button")].find((b) => b.textContent!.includes("8")) as HTMLButtonElement;
    btn.click();
    expect(hass.callService).toHaveBeenCalledWith("timer", "start", { entity_id: "timer.tee", duration: "00:08:00" });
    expect(outer).not.toHaveBeenCalled();
    el.remove();
  });
});

describe("Pinnwand", () => {
  it("zeigt Nachrichten und blendet alte und leere aus", async () => {
    const hass = hassOf([
      ent("input_text.pinnwand", "Bin um 6 zurück", { friendly_name: "Pinnwand" }, 600),
      ent("input_text.alt", "Alte Notiz", {}, 3 * 3600),
      ent("input_text.leer", ""),
    ]);
    const el = await mount("af-board", hass, { entities: ["input_text.pinnwand", "input_text.alt", "input_text.leer"], expire_hours: 2 });
    expect(text(el)).toContain("Bin um 6 zurück");
    expect(text(el)).not.toContain("Alte Notiz");
    expect(el.shadowRoot!.querySelectorAll(".note").length).toBe(1);
    el.remove();
  });

  it("findet Pinnwand-Texte selbst", async () => {
    const el = await mount("af-board", hassOf([ent("input_text.nachricht_familie", "Hallo")]));
    expect(text(el)).toContain("Hallo");
    el.remove();
  });
});

describe("Countdown", () => {
  it("liest Datum, Datum-Helfer und Kalender", () => {
    const hass = hassOf([
      ent("input_datetime.urlaub", "2026-12-24", { has_date: true, has_time: false, year: 2026, month: 12, day: 24 }),
      ent("calendar.familie", "off", { start_time: "2026-11-02 10:00:00" }),
    ]);
    expect(targetDate(hass, { date: "2026-12-24" })!.getDate()).toBe(24);
    expect(targetDate(hass, { entity: "input_datetime.urlaub" })!.getMonth()).toBe(11);
    expect(targetDate(hass, { entity: "calendar.familie" })!.getDate()).toBe(2);
  });

  it("formuliert verständlich", () => {
    expect(countdownText(0)).toBe("heute");
    expect(countdownText(1)).toBe("morgen");
    expect(countdownText(12)).toBe("noch 12 Tage");
    expect(countdownText(42)).toBe("noch 6 Wochen");
  });

  it("zeigt ein einzelnes Ereignis groß und lässt vergangene weg", async () => {
    const in10 = new Date(Date.now() + 10 * 864e5).toLocaleDateString("sv"); // Datum hier, nicht in UTC
    const el = await mount("af-countdown", hassOf([]), {
      items: [
        { name: "Urlaub", date: in10 },
        { name: "Vorbei", date: "2020-01-01" },
      ],
    });
    expect(el.shadowRoot!.querySelector(".one .n")!.textContent!.trim()).toMatch(/^1[01]$/);
    expect(text(el)).toContain("Urlaub");
    expect(text(el)).not.toContain("Vorbei");
    el.remove();
  });

  it("Balken: mit Start genau, sonst je näher desto voller – nie rückwärts", () => {
    const day = (n: number) => new Date(2026, 5, 1 + n);
    expect(countdownProgress(5, day(10), day(0), day(5).getTime())).toBeCloseTo(0.5);
    expect(countdownProgress(20, day(20), day(5), day(0).getTime())).toBe(0); // beginnt erst noch
    expect(countdownProgress(0, day(0))).toBe(1);
    const p = [400, 365, 100, 30, 7, 1].map((d) => countdownProgress(d, day(d)));
    expect(p[0]).toBe(0);
    expect([...p].sort((a, b) => a - b)).toEqual(p);
    expect(countdownProgress(3, day(3), day(9))).toBeGreaterThan(0.5); // Start nach dem Ziel: wie ohne Start
  });

  it("Piktogramm: gewähltes Icon gewinnt, sonst der Name, unbekannte Icons bleiben sie selbst", () => {
    expect(pictogramOf("mdi:pine-tree")).toBe("tree");
    expect(pictogramOf("mdi:cake-variant", "Urlaub")).toBe("cake");
    expect(pictogramOf(undefined, "Skiurlaub")).toBe("mountain");
    expect(pictogramOf(undefined, "Mia’s birthday")).toBe("cake");
    expect(pictogramOf(undefined, "Irgendwas")).toBe("calendar");
    expect(pictogramOf("mdi:robot-mower", "Urlaub")).toBeUndefined();
  });

  it("nächstes Ereignis zuerst, vergangene danach; Balken und Piktogramme lassen sich abschalten", async () => {
    const at = (n: number) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
    const items = [{ name: "Alt", date: "2020-01-01" }, { name: "Später", date: at(40) }, { name: "Bald", date: at(5) }];
    const el = await mount("af-countdown", hassOf([]), { items, show_past: true });
    const q = (s: string) => [...el.shadowRoot!.querySelectorAll(s)];
    expect(q(".name").map((x) => x.textContent)).toEqual(["Bald", "Alt", "Später"]);
    expect([q(".picto").length, q(".bar").length]).toEqual([3, 3]);
    (el as any).options = { items, pictograms: false, progress: false };
    await (el as any).updateComplete;
    expect([q(".picto").length, q(".bar").length]).toEqual([0, 0]);
    el.remove();
  });
});

describe("Abfahrten", () => {
  const now = new Date(2026, 9, 22, 12, 0).getTime();

  it("liest Listen verschiedener Integrationen", () => {
    const hafas = ent("sensor.bahnhof", "12:05", {
      connections: [
        { departure: new Date(now + 5 * 60e3).toISOString(), line: "S1", direction: "Flughafen", delay: 2, platform: "3" },
        { departure: new Date(now + 20 * 60e3).toISOString(), line: { name: "RE5" }, destination: "Koblenz" },
      ],
    });
    const d = readDepartures(hafas, undefined, now);
    expect(d.map((x) => x.line)).toEqual(["S1", "RE5"]);
    expect(d[0]).toMatchObject({ destination: "Flughafen", delay: 2, platform: "3" });
    expect(d[1].destination).toBe("Koblenz");

    const minutes = ent("sensor.bus", "4", { next_departures: [{ route: "42", headsign: "Zentrum", minutes: 4 }, { route: "42", headsign: "Zentrum", time: "12:30" }] });
    const m = readDepartures(minutes, undefined, now);
    expect(m[0].time.getTime()).toBe(now + 4 * 60e3);
    expect(m[1].time.getHours()).toBe(12);
    expect(m[1].time.getMinutes()).toBe(30);
  });

  it("sortiert, filtert Linien und berücksichtigt den Fußweg", async () => {
    const soon = (min: number) => new Date(Date.now() + min * 60e3).toISOString();
    const hass = hassOf([
      ent("sensor.halt", "x", {
        departures: [
          { departure: soon(15), line: "42", direction: "Zentrum" },
          { departure: soon(2), line: "42", direction: "Zu knapp" },
          { departure: soon(8), line: "7", direction: "Andere Linie" },
          { departure: soon(9), line: "42", direction: "Bahnhof", delay: 3 },
        ],
      }),
    ]);
    const el = await mount("af-departures", hass, { lines: "42", walk: 5 });
    const rows = [...el.shadowRoot!.querySelectorAll(".row .dest")].map((r) => r.textContent!.trim());
    expect(rows).toEqual(["Bahnhof", "Zentrum"]);
    expect(text(el)).toContain("+3");
    el.remove();
  });
});

describe("Pollen & Luft", () => {
  it("ordnet Werte Stufen zu", () => {
    expect(airLevel("pollen", 0)).toBe(0);
    expect(airLevel("pollen", 1.5)).toBe(2);
    expect(airLevel("pollen", 3)).toBe(3);
    expect(airLevel("pm25", 8)).toBe(0);
    expect(airLevel("aqi", 120)).toBe(2);
    expect(airLevel("aqi", NaN)).toBe(-1);
    expect(airKindOf("sensor.pollenflug_birke")).toBe("pollen");
    expect(airKindOf("sensor.x", ent("sensor.x", "5", { device_class: "pm25" }))).toBe("pm25");
  });

  it("findet Sensoren selbst und zeigt auf Wunsch nur erhöhte Werte", async () => {
    const hass = hassOf([
      ent("sensor.pollenflug_birke", "3", { friendly_name: "Pollenflug Birke" }),
      ent("sensor.pollenflug_graeser", "0", { friendly_name: "Pollenflug Gräser" }),
      ent("sensor.luft_pm25", "12", { device_class: "pm25", friendly_name: "Feinstaub" }),
      ent("sensor.temperatur", "21", { device_class: "temperature" }),
    ]);
    const all = await mount("af-air", hass);
    expect(all.shadowRoot!.querySelectorAll(".row").length).toBe(3);
    expect(text(all)).toContain("Birke");
    expect(text(all)).toContain("hoch");
    all.remove();
    const high = await mount("af-air", hass, { only_elevated: true });
    expect(high.shadowRoot!.querySelectorAll(".row").length).toBe(2);
    expect(text(high)).not.toContain("Gräser");
    high.remove();
  });
});

describe("Sonne & Mond im Display", () => {
  it("zeigt Zeiten und Mondphase", async () => {
    const el = await mount("af-sky", hassOf([ent("zone.home", "0", { latitude: 52.5, longitude: 13.4 })]));
    expect(text(el)).toMatch(/\d{2}:\d{2} – \d{2}:\d{2}/);
    expect(text(el)).toContain("beleuchtet");
    el.remove();
  });
});

describe("Mondbild", () => {
  it("zeigt die beleuchtete Seite richtig herum", async () => {
    const { moonPath } = await import("../src/widgets/plus");
    // zunehmende Sichel: rechte Hälfte, Schattengrenze nach rechts gewölbt
    expect(moonPath(0.125)).toMatch(/^M24 4 A20 20 0 0 1 24 44 A14\.14 20 0 0 0 24 4 Z$/);
    // abnehmender Mond (mehr als halb): linke Hälfte, Grenze nach rechts
    expect(moonPath(0.625)).toMatch(/0 0 0 24 44 A14\.14 20 0 0 0 24 4 Z$/);
    // abnehmende Sichel: linke Hälfte, Grenze nach links
    expect(moonPath(0.875)).toMatch(/0 0 0 24 44 A14\.14 20 0 0 1 24 4 Z$/);
  });
});

describe("Regenradar", () => {
  it("lädt nur sichtbare Kacheln und die Bilder nacheinander", async () => {
    const frames = Array.from({ length: 13 }, (_, i) => ({ time: 1_800_000_000 + i * 600, path: `/v2/radar/f${i}` }));
    const fetchMock = vi.fn(async () => ({ json: async () => ({ host: "https://tiles.example", radar: { past: frames } }) }));
    vi.stubGlobal("fetch", fetchMock);
    vi.useFakeTimers();
    const el = await mount("af-radar", hassOf([ent("zone.home", "0", { latitude: 52.5, longitude: 13.4 })]), { speed: 500 });
    await vi.advanceTimersByTimeAsync(10);
    await el.updateComplete;
    const rainImgs = () => [...el.shadowRoot!.querySelectorAll(".rain img")].map((i) => i.getAttribute("src")!);
    // zuerst nur das neueste Bild
    expect(new Set(rainImgs().map((s) => s.split("/256/")[0])).size).toBe(1);
    expect(rainImgs()[0]).toContain("/f12/");
    await vi.advanceTimersByTimeAsync(30_000);
    await el.updateComplete;
    const paths = new Set(rainImgs().map((s) => s.split("/256/")[0]));
    // höchstens die letzte Stunde (6 Bilder)
    expect(paths.size).toBe(6);
    expect([...paths].some((p) => p.endsWith("/f6"))).toBe(false);
    el.remove();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });
});

describe("Wortuhr", () => {
  const words = (l: "de" | "en" | "nl" | "fr", h: number, m: number) => {
    // Leuchtende Buchstaben zeilenweise zu Wörtern zusammensetzen
    const lit = litCells(l, h, m)!;
    return CLOCKS[l].rows
      .map((row, r) => [...row].map((ch, c) => (lit.has(`${r},${c}`) ? ch : " ")).join(""))
      .join(" ")
      .split(/\s+/)
      .filter(Boolean)
      .join(" ");
  };

  it("findet für jede Uhrzeit in jeder Sprache alle Wörter im Gitter", () => {
    for (const l of ["de", "en", "nl", "fr"] as const) {
      expect(CLOCKS[l].rows.every((r) => [...r].length === 11)).toBe(true);
      for (let h = 0; h < 24; h++) for (let m = 0; m < 60; m += 5) expect(litCells(l, h, m), `${l} ${h}:${m}`).not.toBeNull();
    }
  });

  it("sagt die Uhrzeit richtig", () => {
    expect(words("de", 14, 25)).toBe("ES IST FÜNF VOR HALB DREI");
    expect(words("de", 1, 0)).toBe("ES IST EIN UHR");
    expect(words("de", 9, 45)).toBe("ES IST VIERTEL VOR ZEHN");
    expect(words("de", 22, 10)).toBe("ES IST ZEHN NACH ZEHN");
    expect(words("en", 15, 15)).toBe("IT IS A QUARTER PAST THREE");
    expect(words("en", 10, 0)).toBe("IT IS TEN OCLOCK");
    expect(words("en", 11, 35)).toBe("IT IS TWENTYFIVE TO TWELVE");
    expect(words("nl", 7, 25)).toBe("HET IS VIJF VOOR HALF ACHT");
    expect(words("fr", 13, 30)).toBe("IL EST UNE HEURE ET DEMIE");
    expect(words("fr", 11, 45)).toBe("IL EST MIDI MOINS LE QUART");
    expect(words("fr", 0, 30)).toBe("IL EST MINUIT ET DEMI");
    // Minuten zwischen den Fünfern: gleiche Wörter wie davor
    expect(words("de", 14, 27)).toBe(words("de", 14, 25));
  });

  it("zeigt Minutenpunkte und lässt „ES IST“ auf Wunsch weg", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 9, 23, 14, 27));
    const el = await mount("af-wordclock", hassOf([]), { prefix: false, language: "de" });
    expect(el.shadowRoot!.querySelectorAll(".dot.on").length).toBe(2);
    const on = [...el.shadowRoot!.querySelectorAll("span.on")].map((s) => s.textContent).join("");
    expect(on).toBe("FÜNFVORHALBDREI");
    el.remove();
    vi.useRealTimers();
  });
});

describe("Tagesuhr", () => {
  it("nennt die Tageszeit in Worten, auch an den Grenzen", async () => {
    const { dayPart } = await import("../src/widgets/basic");
    expect([4, 5, 9, 10, 11, 12, 13, 14, 17, 18, 21, 22, 0].map(dayPart)).toEqual([
      "Nacht", "Morgen", "Morgen", "Vormittag", "Vormittag", "Mittag", "Mittag", "Nachmittag", "Nachmittag", "Abend", "Abend", "Nacht", "Nacht",
    ]);
  });

  it("zeigt Wochentag, Tageszeit und Datum – auf Wunsch ohne Datum, mit Uhrzeit", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 9, 27, 15, 5)); // Dienstag
    const el = await mount("af-dayclock", hassOf([]));
    const text = () => el.shadowRoot!.textContent!.replace(/\s+/g, " ");
    expect(text()).toContain("Dienstag");
    expect(text()).toContain("Nachmittag");
    expect(text()).toContain("27. Oktober 2026");
    el.remove();
    const plain = await mount("af-dayclock", hassOf([]), { date: false, time: true });
    expect(plain.shadowRoot!.textContent).not.toContain("Oktober");
    expect(plain.shadowRoot!.textContent).toContain("15:05");
    plain.remove();
    // Englisch: eigene Tageszeit-Wörter, nicht „Tomorrow“ (Schlüssel „Morgen“ gehört dem Wetter)
    const { setLang } = await import("../src/i18n");
    await setLang("en");
    vi.setSystemTime(new Date(2026, 9, 27, 7, 0));
    const en = await mount("af-dayclock", hassOf([]));
    expect(en.shadowRoot!.textContent).toContain("Morning");
    expect(en.shadowRoot!.textContent).not.toContain("Tomorrow");
    en.remove();
    await setLang("fr");
    const fr = await mount("af-dayclock", hassOf([]));
    expect(fr.shadowRoot!.textContent).toContain("Mardi"); // groß, obwohl Französisch klein schreibt
    fr.remove();
    setLang("de");
    vi.useRealTimers();
  });
});

describe("Analoge Uhr und Fallblatt", () => {
  it("rechnet die Zeigerstellung", async () => {
    const { handPhases } = await import("../src/widgets/clocks");
    const p = handPhases(new Date(2026, 9, 23, 15, 30, 15));
    expect(p.s).toBe(15);
    expect(p.m).toBe(30 * 60 + 15);
    expect(p.h).toBe(3 * 3600 + 30 * 60 + 15);
  });

  it("blättert über Zwischenzeichen und endet beim Ziel", async () => {
    const { flapPath } = await import("../src/widgets/clocks");
    expect(flapPath("3", "5")).toEqual(["4", "5"]);
    expect(flapPath("5", "5")).toEqual([]);
    expect(flapPath("0", "Z")).toHaveLength(6);
    expect(flapPath("0", "Z").at(-1)).toBe("Z");
    expect(flapPath("€", "A")).toEqual(["A"]);
  });

  it("zeigt am Ende den richtigen Text", async () => {
    vi.useFakeTimers();
    const flap = document.createElement("af-flap") as El;
    flap.text = "14:56";
    document.body.append(flap);
    await flap.updateComplete;
    await vi.advanceTimersByTimeAsync(3000);
    await flap.updateComplete;
    expect(flap.cells.map((c: { cur: string }) => c.cur).join("")).toBe("14:56");
    flap.text = "14:57";
    await flap.updateComplete;
    await vi.advanceTimersByTimeAsync(3000);
    expect(flap.cells.map((c: { cur: string }) => c.cur).join("")).toBe("14:57");
    flap.remove();
    vi.useRealTimers();
  });
});

describe("Namen kürzen", () => {
  it("entfernt den gemeinsamen Ortsnamen", async () => {
    const { stripCommon } = await import("../src/widgets/plus");
    expect(stripCommon(["Musterstadt-Nord, Germany PM2,5", "Musterstadt-Nord, Germany Ozon"])).toEqual(["PM2,5", "Ozon"]);
    expect(stripCommon(["Pollenflug Birke", "Pollenflug Gräser"])).toEqual(["Birke", "Gräser"]);
    expect(stripCommon(["Birke", "Erle"])).toEqual(["Birke", "Erle"]);
    expect(stripCommon(["Feinstaub"])).toEqual(["Feinstaub"]);
  });
});

describe("Karte, To-do, Pendelzeit", () => {
  it("wählt den Ausschnitt so, dass alle Punkte hineinpassen – nah, wenn alle beieinander sind", async () => {
    const { fitView } = await import("../src/widgets/places");
    const home = { lat: 51.5, lon: 7.0 };
    const near = fitView([home, { lat: 51.501, lon: 7.001 }], 600, 400);
    const far = fitView([home, { lat: 52.52, lon: 13.4 }], 600, 400);
    expect(near.z).toBe(15); // höchstens Straße
    expect(far.z).toBeLessThan(10);
    // beide Punkte mit Rand im Bild
    for (const p of [home, { lat: 52.52, lon: 13.4 }]) {
      const t = tileOf(p.lat, p.lon, far.z);
      expect(Math.abs((t.x - far.x) * 256)).toBeLessThanOrEqual(300 - 60);
      expect(Math.abs((t.y - far.y) * 256)).toBeLessThanOrEqual(200 - 60);
    }
  });

  it("zeigt Personen und Fahrzeuge mit Ort, Gleiche als Stapel mit einem Schild", async () => {
    const hass = hassOf([
      ent("zone.home", "0", { latitude: 51.5, longitude: 7.0, radius: 30 }),
      ent("person.anna", "home", { latitude: 51.5, longitude: 7.0, friendly_name: "Anna" }),
      ent("person.ben", "home", { latitude: 51.5, longitude: 7.0, friendly_name: "Ben" }),
      ent("device_tracker.auto", "not_home", { latitude: 51.52, longitude: 7.05, friendly_name: "Auto" }),
    ]);
    const el = document.createElement("af-map") as El;
    Object.defineProperty(el, "clientWidth", { value: 600 });
    Object.defineProperty(el, "clientHeight", { value: 400 });
    el.hass = hass;
    el.options = { entities: ["person.anna", "person.ben", "device_tracker.auto"] };
    document.body.append(el);
    await el.updateComplete;
    // Anna und Ben zu Hause: ein Stapel mit gemeinsamem Schild, das Auto für sich
    const pins = [...el.shadowRoot!.querySelectorAll<HTMLElement>(".pin")];
    expect(pins).toHaveLength(2);
    expect(pins[0].querySelectorAll(".avatar")).toHaveLength(2);
    expect(pins[0].textContent).toContain("Anna, Ben");
    expect(text(el)).toContain("Zuhause");
    expect(text(el)).toContain("unterwegs");
    expect(el.shadowRoot!.querySelector(".zone")).toBeTruthy();
    expect(el.shadowRoot!.querySelectorAll(".map img").length).toBeGreaterThan(0);
    el.remove();
  });

  it("blendet Personen aus: ausgeschlossene, auf Wunsch alle zu Hause, und Schilder lassen sich abschalten", async () => {
    const hass = hassOf([
      ent("person.anna", "home", { latitude: 51.5, longitude: 7.0, friendly_name: "Anna" }),
      ent("person.ben", "not_home", { latitude: 51.6, longitude: 7.2, friendly_name: "Ben" }),
      ent("person.tab", "home", { latitude: 51.5, longitude: 7.0, friendly_name: "Tablet" }),
    ]);
    const show = async (options: Record<string, unknown>) => {
      const el = document.createElement("af-map") as El;
      Object.defineProperty(el, "clientWidth", { value: 600 });
      Object.defineProperty(el, "clientHeight", { value: 400 });
      el.hass = hass;
      el.options = options;
      document.body.append(el);
      await el.updateComplete;
      const t = text(el);
      const tags = el.shadowRoot!.querySelectorAll(".tag").length;
      el.remove();
      return { t, tags };
    };
    expect((await show({})).t).toContain("Tablet"); // ohne Auswahl: alle Personen
    expect((await show({ exclude: ["person.tab"] })).t).not.toContain("Tablet");
    const away = await show({ away_only: true });
    expect(away.t).toContain("Ben");
    expect(away.t).not.toContain("Anna");
    expect((await show({ tags: "name" })).t).not.toContain("unterwegs");
    expect((await show({ tags: "none" })).tags).toBe(0);
  });

  it("zeichnet die Strecke eines Reisezeit-Sensors ein und zoomt so weit heraus, dass sie ganz zu sehen ist", async () => {
    const hass = hassOf([
      ent("zone.home", "0", { latitude: 51.5, longitude: 7.0, radius: 30 }),
      ent("person.anna", "home", { latitude: 51.5, longitude: 7.0, friendly_name: "Anna" }),
    ]);
    (hass as unknown as Record<string, unknown>).callWS = vi.fn(async () => ({ path: [[51.5, 7.0], [51.45, 7.1], [51.4, 7.3]] }));
    const el = document.createElement("af-map") as El;
    Object.defineProperty(el, "clientWidth", { value: 600 });
    Object.defineProperty(el, "clientHeight", { value: 400 });
    el.hass = hass;
    el.options = { entities: ["person.anna"], routes: ["sensor.weg"] };
    document.body.append(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(hass.callWS).toHaveBeenCalledWith({ type: "ambiframe/route", entity: "sensor.weg" });
    const line = el.shadowRoot!.querySelector(".route")!;
    const pts = line.getAttribute("points")!.split(" ").map((p) => p.split(",").map(Number));
    expect(pts).toHaveLength(3);
    // Start und Ziel liegen im Bild
    for (const [x, y] of [pts[0], pts[2]]) {
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThanOrEqual(600);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(y).toBeLessThanOrEqual(400);
    }
    expect(el.shadowRoot!.querySelector(".goal")).toBeTruthy();
    el.remove();
  });

  it("To-do: zeigt offene Einträge, hakt nach 4 s ab und lässt sich vorher zurücknehmen", async () => {
    vi.useFakeTimers();
    let push: (m: unknown) => void = () => undefined;
    const hass = hassOf([ent("todo.einkauf", "2", { friendly_name: "Einkauf" })]);
    (hass as unknown as Record<string, unknown>).connection = {
      subscribeMessage: vi.fn(async (cb: (m: unknown) => void) => ((push = cb), () => undefined)),
    };
    const el = await mount("af-todo", hass);
    push({ items: [{ uid: "1", summary: "Milch", status: "needs_action" }, { uid: "2", summary: "Brot", status: "needs_action" }, { uid: "3", summary: "Eier", status: "completed" }] });
    await el.updateComplete;
    expect(text(el)).toContain("Milch");
    expect(text(el)).not.toContain("Eier");
    const rows = el.shadowRoot!.querySelectorAll<HTMLElement>("li");
    rows[0].click(); // Milch abhaken …
    rows[1].click(); // Brot abhaken …
    await el.updateComplete;
    el.shadowRoot!.querySelectorAll<HTMLElement>("li")[1].click(); // … Brot doch nicht
    vi.advanceTimersByTime(4100);
    expect(hass.callService).toHaveBeenCalledTimes(1);
    expect(hass.callService).toHaveBeenCalledWith("todo", "update_item", { entity_id: "todo.einkauf", item: "1", status: "completed" });
    // Seite wechselt vor Ablauf der 4 s: das Häkchen gilt trotzdem
    el.shadowRoot!.querySelectorAll<HTMLElement>("li")[1].click();
    el.remove();
    expect(hass.callService).toHaveBeenLastCalledWith("todo", "update_item", { entity_id: "todo.einkauf", item: "2", status: "completed" });
    vi.advanceTimersByTime(4100);
    expect(hass.callService).toHaveBeenCalledTimes(2);
    vi.useRealTimers();
  });

  it("Pendelzeit: zeigt bei viel Platz den Weg mit Straßen und Abbiegepfeilen", async () => {
    const hass = hassOf([ent("sensor.buero", "31", { distance: 18.4, route: "A40" })]);
    (hass as unknown as Record<string, unknown>).callWS = vi.fn(async () => ({
      path: [[51.5, 7.0], [51.4, 7.3]],
      steps: [{ road: "Ostring", turn: "straight", km: 0.8 }, { road: "A40", turn: "slight left", km: 16 }],
    }));
    const options = { routes: [{ entity: "sensor.buero", name: "Büro" }] };
    const el = await mount("af-commute", hass, { ...options, density: "full" });
    await vi.waitFor(() => expect(el.shadowRoot!.querySelectorAll(".way li")).toHaveLength(2));
    expect(el.shadowRoot!.querySelector(".sign.bab")!.textContent).toBe("A40");
    expect(text(el)).toContain("Ankunft");
    el.options = { ...options, density: "normal" };
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".way")).toBeNull();
    el.remove();
  });

  it("Pendelzeit: „losfahren bis“, Verkehr und fehlender Sensor", async () => {
    const { leaveAt } = await import("../src/widgets/places");
    const now = new Date(2026, 9, 30, 7, 0);
    expect(leaveAt("08:00", 23, now)!.getHours() * 60 + leaveAt("08:00", 23, now)!.getMinutes()).toBe(7 * 60 + 37);
    expect(leaveAt("acht", 23, now)).toBeNull();
    vi.useFakeTimers();
    vi.setSystemTime(now);
    const hass = hassOf([ent("sensor.buero", "31", { distance: 18.4, route: "A40" })]);
    const el = await mount("af-commute", hass, { routes: [{ entity: "sensor.buero", name: "Büro", arrive: "08:00", usual: 22 }, { entity: "sensor.fehlt", name: "Schule" }] });
    expect(text(el)).toContain("losfahren bis 07:29");
    expect(text(el)).toContain("über A40");
    expect(text(el)).toContain("18 km");
    expect(text(el)).toContain("+9 min");
    expect(text(el)).toContain("nicht verfügbar");
    el.remove();
    vi.useRealTimers();
  });
});

describe("Energie jetzt", () => {
  it("zeigt auf Wunsch den Verbrauch zuerst", async () => {
    const hass = hassOf([ent("sensor.pv", "120"), ent("sensor.haus", "285")]);
    const options = { production: [{ entity: "sensor.pv", name: "Balkon" }], consumption: { entity: "sensor.haus", name: "Wohnung" } };
    const first = async (o: Record<string, unknown>) => {
      const el = await mount("af-power", hass, o);
      const k = el.shadowRoot!.querySelector(".k")!.textContent!.trim();
      el.remove();
      return k;
    };
    expect(await first(options)).toContain("Erzeugung");
    expect(await first({ ...options, consumption_first: true })).toContain("Wohnung");
  });
});

describe("Wer war an der Tür?", () => {
  it("zeigt die letzten Einträge mit Bild, Ort und Uhrzeit – und einen Hinweis, solange es keine gibt", async () => {
    const hass = hassOf([]);
    const at = new Date(2026, 10, 13, 7, 15).toISOString();
    (hass as unknown as Record<string, unknown>).callWS = vi.fn(async () => [{ event: "klingel", title: "Es klingelt", where: "Haustür", at, url: "/api/ambiframe/snapshot/1-klingel.jpg?authSig=x" }]);
    const el = await mount("af-doorlog", hass);
    await vi.waitFor(() => expect(el.shadowRoot!.querySelector("img")).toBeTruthy());
    expect(text(el)).toContain("Es klingelt");
    expect(text(el)).toContain("Haustür");
    expect(el.shadowRoot!.querySelector("img")!.getAttribute("src")).toContain("authSig=");
    el.remove();
    (hass as unknown as Record<string, unknown>).callWS = vi.fn(async () => []);
    const empty = await mount("af-doorlog", hass);
    await empty.updateComplete;
    expect(text(empty)).toContain("Noch niemand");
    empty.remove();
  });
});

describe("Mitteilungen (Seite)", () => {
  it("zeigt die Mitteilungen des Displays zusammengefasst, die neueste groß mit dem Kamerabild", async () => {
    const hass = hassOf([]);
    const now = Date.now();
    const store: Record<string, string> = {};
    vi.stubGlobal("localStorage", { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => (store[k] = v), clear: () => undefined });
    localStorage.setItem("ambiframe-history-", JSON.stringify([
      { id: "bew", kind: "live", title: "Bewegung", at: now - 3600e3 },
      { id: "bew", kind: "live", title: "Bewegung", at: now - 1800e3 },
      { id: "klingel", kind: "alarm", title: "Es klingelt", where: "Haustür", at: now - 60e3 },
    ]));
    (hass as unknown as Record<string, unknown>).callWS = vi.fn(async () => [{ event: "klingel", title: "Es klingelt", at: new Date(now - 50e3).toISOString(), url: "/api/ambiframe/snapshot/k.jpg?authSig=x" }]);
    const el = await mount("af-notifications", hass);
    await vi.waitFor(() => expect(el.shadowRoot!.querySelector(".hero img")).toBeTruthy());
    expect(el.shadowRoot!.querySelector(".hero img")!.getAttribute("src")).toContain("k.jpg");
    expect(text(el)).toContain("2×");
    el.remove();
    vi.unstubAllGlobals();
  });
});

describe("Warnungen (NINA alt und neu, DWD)", () => {
  // neue NINA-Integration: Binärsensor nur mit Kennung, Inhalt in eigenen Sensoren desselben Geräts mit derselben Nummer
  const ninaNeu = () => {
    const hass = hassOf([
      ent("binary_sensor.nina_ort_1", "on", { id: "dwd.1", device_class: "safety", friendly_name: "Ort Warnung 1" }),
      ent("sensor.ort_uberschrift_1", "Amtliche WARNUNG vor GLÄTTE"),
      ent("sensor.ort_schweregrad_1", "moderate"),
      ent("sensor.ort_absender_1", "Deutscher Wetterdienst"),
      ent("sensor.ort_uberschrift_2", "unavailable"),
      ent("binary_sensor.nina_ort_2", "off", { device_class: "safety" }),
      ent("sensor.dwd_warnstufe", "2", {
        warning_count: 2,
        warning_1_headline: "Amtliche WARNUNG vor FROST",
        warning_1_level: 1,
        warning_1_description: "Leichter Frost bis -3 °C.",
        warning_1_end: new Date(Date.now() + 5 * 3600e3).toISOString(),
        warning_2_headline: "Amtliche WARNUNG vor GLÄTTE", // dieselbe wie bei NINA
        warning_2_level: 2,
      }),
    ]);
    const reg = (entity_id: string, extra: Record<string, unknown> = {}) => [entity_id, { entity_id, device_id: "ort", platform: "nina", ...extra }];
    hass.entities = Object.fromEntries([
      reg("binary_sensor.nina_ort_1"),
      reg("sensor.ort_uberschrift_1", { translation_key: "headline" }),
      reg("sensor.ort_schweregrad_1", { translation_key: "severity" }),
      reg("sensor.ort_absender_1", { translation_key: "sender" }),
      reg("sensor.ort_uberschrift_2", { translation_key: "headline" }),
      reg("binary_sensor.nina_ort_2"),
    ]);
    return hass;
  };

  it("liest die neue NINA aus den Sensoren der Meldung, den DWD aus seinen Attributen – und doppelte nur einmal", async () => {
    const { warningsOf } = await import("../src/util");
    const list = warningsOf(ninaNeu());
    expect(list.map((w) => w.headline)).toEqual(["Amtliche WARNUNG vor GLÄTTE", "Amtliche WARNUNG vor FROST"]); // schwerere zuerst
    expect(list[0]).toMatchObject({ level: "moderate", sender: "Deutscher Wetterdienst" });
    expect(list[1]).toMatchObject({ level: "minor", description: "Leichter Frost bis -3 °C." });
  });

  it("zeigt im Widget jede offene Warnung mit Überschrift, Stufe, Zeitraum und Beschreibung – auch ohne Auswahl", async () => {
    const el = await mount("af-warnings", ninaNeu(), {});
    const rows = [...el.shadowRoot!.querySelectorAll(".row")].map((r) => r.textContent!.replace(/\s+/g, " "));
    expect(rows).toHaveLength(2);
    expect(rows[0]).toMatch(/GLÄTTE.*(Warnung|Warning).*Deutscher Wetterdienst/);
    expect(rows[1]).toMatch(/FROST.*(bis|until).*Leichter Frost/);
  });

  it("nimmt bei ausdrücklich gewählten Sensoren nur diese – ohne Inhalt wenigstens mit Namen", async () => {
    const { warningsOf } = await import("../src/util");
    const hass = hassOf([ent("binary_sensor.warnung_x", "on", { friendly_name: "Warnung X" }), ent("sensor.dwd", "1", { warning_count: 1, warning_1_headline: "Sturm" })]);
    expect(warningsOf(hass, ["binary_sensor.warnung_x"]).map((w) => w.headline)).toEqual(["Warnung X"]);
  });
});

describe("Warnungen ausführlich", () => {
  it("zeigt je Warnung alles, was die Quelle liefert – Beschreibung, Empfehlung, Messwerte, Region, Warnfarbe", async () => {
    const hass = hassOf([
      ent("sensor.dwd", "1", {
        region_name: "Musterstadt",
        warning_count: 1,
        warning_1_name: "FROST",
        warning_1_headline: "Amtliche WARNUNG vor FROST",
        warning_1_level: 1,
        warning_1_description: "Es tritt leichter Frost auf.",
        warning_1_instruction: "Frostschutz ergreifen.",
        warning_1_parameters: { "minimum temperature": "0 - -3 [°C]" },
        warning_1_color: "#ffeb3b",
        warning_1_start: new Date(Date.now() - 3600e3).toISOString(),
        warning_1_end: new Date(Date.now() + 5 * 3600e3).toISOString(),
      }),
    ]);
    const el = await mount("af-warnings", hass, { variant: "full" });
    const card = el.shadowRoot!.querySelector(".wc") as HTMLElement;
    const text = card.textContent!.replace(/\s+/g, " ");
    for (const part of ["Amtliche WARNUNG vor FROST", "FROST", "Es tritt leichter Frost auf.", "Frostschutz ergreifen.", "minimum temperature: 0 - -3 °C", "Musterstadt", "Deutscher Wetterdienst"]) expect(text).toContain(part);
    expect(card.getAttribute("style")).toContain("#ffeb3b");
  });
});

describe("Video-Nachrichten", () => {
  const video = { title: "tagesschau in 100 Sekunden", url: "https://cdn.example/TV-20261121-0455-5000.webxl.h264.mp4", poster: "https://images.example/p.webp", duration: 101, edition: "2026-11-21T04:55" };
  const hassWith = (v: unknown) => {
    const hass = hassOf([]) as unknown as Record<string, unknown>;
    hass.callWS = vi.fn(async (msg: { type: string }) =>
      msg.type === "ambiframe/news_video" ? { video: v } : { items: [{ title: "Erste Schlagzeile", source: "tagesschau", published: new Date().toISOString() }] },
    );
    return hass as unknown as Hass;
  };
  const ready = async (el: El) => {
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
  };

  it("spielt die neueste Ausgabe stumm in Schleife und zeigt daneben die Schlagzeilen", async () => {
    const el = await mount("af-newsvideo", hassWith(video));
    await ready(el);
    const v = el.shadowRoot!.querySelector("video")!;
    expect(v.getAttribute("src")).toBe(video.url);
    for (const attr of ["muted", "autoplay", "loop", "playsinline"]) expect(v.hasAttribute(attr)).toBe(true);
    expect(text(el)).toMatch(/04:55/);
    expect(text(el)).toContain("Erste Schlagzeile");
  });

  it("zeigt auf E-Ink nur das Vorschaubild, ohne Schlagzeilen auf Wunsch nur das Video, ohne Ausgabe einen Hinweis", async () => {
    const eink = document.createElement("af-newsvideo") as El;
    eink.hass = hassWith(video);
    eink.options = { headlines: false };
    eink.ctx = { still: true };
    document.body.append(eink);
    await eink.updateComplete;
    await ready(eink);
    expect(eink.shadowRoot!.querySelector("video")).toBeNull();
    expect(eink.shadowRoot!.querySelector(".screen img")!.getAttribute("src")).toBe(video.poster);
    expect(eink.shadowRoot!.querySelector(".rows")).toBeNull();
    const none = await mount("af-newsvideo", hassWith(null));
    await ready(none);
    expect(text(none)).toMatch(/keine Ausgabe|No edition/);
  });
});

describe("Video-Nachrichten bildschirmfüllend", () => {
  it("füllt die ganze Anzeige ohne Schlagzeilen und Überschrift", async () => {
    const hass = hassOf([]) as unknown as Record<string, unknown>;
    hass.callWS = vi.fn(async (msg: { type: string }) => (msg.type === "ambiframe/news_video" ? { video: { title: "t", url: "https://cdn.example/a.mp4", edition: "2026-11-21T04:55" } } : { items: [{ title: "Schlagzeile", source: "x" }] }));
    const el = await mount("af-newsvideo", hass as unknown as Hass, { layout: "fullscreen" });
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector(".screen")!.classList.contains("full")).toBe(true);
    expect(el.shadowRoot!.querySelector(".rows")).toBeNull();
    expect(el.shadowRoot!.querySelector(".label")).toBeNull();
  });
});

describe("Video-Nachrichten: weiter erst nach dem Video", () => {
  it("spielt ohne Schleife und meldet das Ende – auch wenn das Video nicht lädt", async () => {
    const hass = hassOf([]) as unknown as Record<string, unknown>;
    hass.callWS = vi.fn(async (msg: { type: string }) => (msg.type === "ambiframe/news_video" ? { video: { title: "t", url: "https://cdn.example/a.mp4" } } : { items: [] }));
    const el = await mount("af-newsvideo", hass as unknown as Hass, { until_end: true, headlines: false });
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    const video = el.shadowRoot!.querySelector("video")!;
    expect(video.hasAttribute("loop")).toBe(false);
    const ends: Event[] = [];
    el.addEventListener("af-video-end", (e) => ends.push(e));
    video.dispatchEvent(new Event("ended"));
    video.dispatchEvent(new Event("error"));
    expect(ends).toHaveLength(2);
  });
});

describe("Video-Nachrichten: andere Quellen", () => {
  const YT = "https://www.youtube-nocookie.com";
  const show = async (video: unknown, options: Record<string, unknown>) => {
    const hass = hassOf([]) as unknown as { callWS: ReturnType<typeof vi.fn> };
    hass.callWS = vi.fn(async (msg: { type: string }) => (msg.type === "ambiframe/news_video" ? { video } : { items: [] }));
    const el = await mount("af-newsvideo", hass as unknown as Hass, options);
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    return { el, asked: () => hass.callWS.mock.calls.map(([m]) => m) };
  };
  /** YouTube-Player im Test: Meldung mit der richtigen Herkunft */
  const say = async (yt: HTMLElement & { updateComplete: Promise<unknown> }, data: unknown, origin = YT) => {
    const source = yt.shadowRoot!.querySelector("iframe")!.contentWindow;
    window.dispatchEvent(new MessageEvent("message", { data: JSON.stringify(data), origin, source }));
    await yt.updateComplete;
  };

  it("fragt eine eigene Adresse ab, nennt den Kanal und holt passende Schlagzeilen", async () => {
    const own = await show({ kind: "live", name: "example.org", title: "", url: "https://example.org/a.m3u8" }, { source: "own", address: " https://example.org/a.m3u8 " });
    expect(own.asked()[0]).toMatchObject({ source: "https://example.org/a.m3u8" });
    expect(text(own.el)).toContain("example.org");
    expect(text(own.el)).toContain("Live");
    const zdf = await show({ kind: "file", name: "ZDF heute", title: "", url: "https://example.org/a.mp4" }, { source: "heute" });
    expect(zdf.asked()[1]).toMatchObject({ type: "ambiframe/news", feeds: ["zdf"] });
    const empty = await show(null, { source: "own" });
    expect(empty.asked().some((m) => m.type === "ambiframe/news_video")).toBe(false);
  });

  it("YouTube: schickt eine Herkunft mit, zeigt den Player erst, wenn er läuft, und meldet das Ende", async () => {
    const { el } = await show({ kind: "youtube", name: "Kanal", title: "x", ids: ["aaaaaaaaaaa", "bbbbbbbbbbb"] }, { source: "nos", until_end: true, headlines: false });
    const yt = el.shadowRoot!.querySelector("af-youtube") as HTMLElement & { updateComplete: Promise<unknown> };
    const frame = () => yt.shadowRoot!.querySelector("iframe")!;
    expect(frame().getAttribute("referrerpolicy")).toBe("strict-origin-when-cross-origin"); // sonst „Fehler 153“ in HA
    expect(frame().className).toBe("");
    expect(yt.shadowRoot!.querySelector("img")).not.toBeNull();
    await say(yt, { event: "onError", info: 150 }, "https://böse.example"); // fremde Herkunft zählt nicht
    expect(frame().src).toContain("aaaaaaaaaaa");
    await say(yt, { event: "onError", info: 150 }); // Einbetten gesperrt → das nächste
    expect(frame().src).toContain("bbbbbbbbbbb");
    await say(yt, { event: "infoDelivery", info: { playerState: 1, duration: 100 } });
    expect(frame().className).toBe("on");
    expect(yt.shadowRoot!.querySelector("img")).toBeNull();
    const ends: Event[] = [];
    el.addEventListener("af-video-end", (e) => ends.push(e));
    await say(yt, { event: "infoDelivery", info: { playerState: 0 } });
    expect(ends).toHaveLength(1);
  });

  it("YouTube: ein neues Video im Kanal unterbricht das laufende nicht, danach kommt das neueste", async () => {
    const { el } = await show({ kind: "youtube", name: "Kanal", title: "x", ids: ["aaaaaaaaaaa"] }, { source: "nos", headlines: false });
    const yt = el.shadowRoot!.querySelector("af-youtube") as HTMLElement & { ids: string[]; updateComplete: Promise<unknown> };
    await say(yt, { event: "infoDelivery", info: { playerState: 1, duration: 900 } });
    const frame = yt.shadowRoot!.querySelector("iframe");
    yt.ids = ["aaaaaaaaaaa"];
    await yt.updateComplete;
    yt.ids = ["bbbbbbbbbbb", "aaaaaaaaaaa"];
    await yt.updateComplete;
    expect(yt.shadowRoot!.querySelector("iframe")).toBe(frame);
    expect(frame!.className).toBe("on");
    await say(yt, { event: "infoDelivery", info: { playerState: 0 } });
    expect(yt.shadowRoot!.querySelector("iframe")!.src).toContain("bbbbbbbbbbb");
  });

  it("YouTube: eine lange Sendung hält die Seite, ein Livestream nicht – auch wenn er erst eine Stunde läuft", async () => {
    for (const [isLive, want] of [[false, 1], [true, 0]] as const) {
      const { el } = await show({ kind: "youtube", name: "Kanal", title: "x", ids: ["aaaaaaaaaaa"] }, { source: "nos", until_end: true, headlines: false });
      const alive: Event[] = [];
      el.addEventListener("af-video-alive", (e) => alive.push(e));
      const yt = el.shadowRoot!.querySelector("af-youtube") as HTMLElement & { updateComplete: Promise<unknown> };
      await say(yt, { event: "infoDelivery", info: { playerState: 1, duration: 3600, videoData: { isLive } } });
      await say(yt, { event: "infoDelivery", info: { currentTime: 3000, duration: 3600 } });
      expect(alive).toHaveLength(want);
    }
  });

  it("YouTube: startet keines der Videos, bleibt das Vorschaubild und die Anzeige blättert weiter", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    try {
      const yt = document.createElement("af-youtube") as HTMLElement & { ids: string[]; updateComplete: Promise<unknown> };
      const errors: Event[] = [];
      yt.addEventListener("error", (e) => errors.push(e));
      yt.ids = ["aaaaaaaaaaa", "bbbbbbbbbbb"];
      document.body.append(yt);
      await yt.updateComplete;
      vi.advanceTimersByTime(15_000);
      await yt.updateComplete;
      expect(yt.shadowRoot!.querySelector("iframe")!.src).toContain("bbbbbbbbbbb");
      expect(errors).toHaveLength(0);
      vi.advanceTimersByTime(15_000);
      await yt.updateComplete;
      expect(yt.shadowRoot!.querySelector("iframe")).toBeNull();
      expect(yt.shadowRoot!.querySelector("img")!.src).toContain("aaaaaaaaaaa");
      expect(errors).toHaveLength(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it("YouTube: ein hängender Livestream bekommt neue Anläufe, erst dann bleibt das Vorschaubild – mit Vermerk im Protokoll", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    localStorage.removeItem("ambiframe-health-log");
    try {
      const yt = document.createElement("af-youtube") as HTMLElement & { ids: string[]; loop: boolean; updateComplete: Promise<unknown> };
      yt.ids = ["ccccccccccc"];
      yt.loop = true;
      document.body.append(yt);
      await yt.updateComplete;
      const sent = vi.spyOn(yt as unknown as { command(func: string): void }, "command");
      const loads = () => sent.mock.calls.filter(([func]) => func === "loadVideoById").length;
      const state = (playerState: number) => say(yt, { event: "infoDelivery", info: { playerState, videoData: { isLive: true } } });
      await state(3);
      vi.advanceTimersByTime(5_000);
      expect(loads()).toBe(1);
      await state(0); // „zu Ende“, bevor es losging → sofort
      expect(loads()).toBe(2);
      await state(1); // dieser Anlauf klappt
      expect(yt.shadowRoot!.querySelector("iframe")!.className).toBe("on");
      vi.advanceTimersByTime(60_000);
      expect(loads()).toBe(2); // läuft: nichts mehr anfassen
      await state(0); // abgerissen → sofort neu laden, nicht zurückspulen
      expect(loads()).toBe(3);
      vi.advanceTimersByTime(5_000 + 5_000 + 10_000);
      expect(loads()).toBe(6);
      expect(yt.shadowRoot!.querySelector("iframe")).not.toBeNull();
      vi.advanceTimersByTime(15_000);
      await yt.updateComplete;
      expect(yt.shadowRoot!.querySelector("iframe")).toBeNull();
      expect(localStorage.getItem("ambiframe-health-log")).toContain("ccccccccccc startet nicht (Code S0)");
      vi.advanceTimersByTime(5_000); // die Seite steht noch → frischer Player
      await yt.updateComplete;
      expect(yt.shadowRoot!.querySelector("iframe")).not.toBeNull();
      await say(yt, { event: "onError", info: 150 }); // Einbetten gesperrt → dabei bleibt es
      vi.advanceTimersByTime(120_000);
      await yt.updateComplete;
      expect(yt.shadowRoot!.querySelector("iframe")).toBeNull();
      yt.remove();
    } finally {
      vi.useRealTimers();
    }
  });

  it("merkt sich die Stelle nur bei langen Sendungen, nicht bei Kurzem und Livestreams", async () => {
    const { keepSpot, spotOf } = await import("../src/widgets/youtube");
    keepSpot("lang", 400, 900);
    keepSpot("kurz", 50, 101);
    keepSpot("live", 400, Infinity);
    keepSpot("offen", 400, NaN);
    expect(["lang", "kurz", "live", "offen"].map(spotOf)).toEqual([400, 0, 0, 0]);
    keepSpot("lang", 895, 900); // zu Ende gesehen
    expect(spotOf("lang")).toBe(0);
  });

  it("Studio: jede Sendung der Liste kennt auch der Server, die eigene Sprache steht oben", async () => {
    const { VIDEO_PRESETS, NEWS_PRESETS } = await import("../src/widgets/news");
    const { readFileSync } = await import("node:fs");
    const py = readFileSync("../custom_components/ambiframe/news.py", "utf8");
    const server = [...py.slice(py.indexOf("VIDEO_SOURCES"), py.indexOf("YOUTUBE_HOSTS")).matchAll(/^ {4}"(\w+)": \(/gm)].map((m) => m[1]);
    expect(VIDEO_PRESETS.map((p) => p.id).sort()).toEqual(server.sort());
    const feeds = NEWS_PRESETS.map(([id]) => id);
    expect(VIDEO_PRESETS.filter((p) => !feeds.includes(p.feed))).toEqual([]);
  });
});

describe("Strompreis", () => {
  it("rechnet am Tag der Zeitumstellung mit allen 25 Stunden", async () => {
    const zone = process.env.TZ;
    process.env.TZ = "Europe/Berlin";
    vi.useFakeTimers({ toFake: ["Date"], now: new Date(2026, 9, 25, 12) });
    const from = new Date(2026, 9, 25).getTime();
    // die letzte Stunde des Tages (23 Uhr) ist die teuerste, die erste von morgen wäre noch teurer
    const prices = Array.from({ length: 26 }, (_, i) => ({ start: new Date(from + i * 3600e3).toISOString(), price: i === 25 ? 0.9 : i === 24 ? 0.6 : 0.3 }));
    const hass = hassOf([]);
    (hass as unknown as Record<string, unknown>).callWS = vi.fn(async () => ({ homes: { a: prices } }));
    const el = await mount("af-price", hass);
    await new Promise((r) => setTimeout(r));
    await el.updateComplete;
    expect(text(el)).toMatch(/30,0 ct – 60,0 ct/);
    el.remove();
    vi.useRealTimers();
    process.env.TZ = zone;
    if (zone === undefined) delete process.env.TZ;
  });
});

describe("Müll-Kalender", () => {
  it("holt die Termine nach, wenn Home Assistant beim ersten Mal noch nicht bereit war", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    const day = (n: number) => new Date(Date.now() + n * 864e5).toLocaleDateString("sv");
    const hass = hassOf([ent("calendar.neustart", "on", { message: "Biotonne", all_day: true, start_time: `${day(0)} 00:00:00` })]);
    const ask = vi.fn(async (): Promise<unknown> => Promise.reject(new Error("startet noch")));
    (hass as unknown as Record<string, unknown>).callWS = ask;
    const el = await mount("af-calendar", hass, { entity: "calendar.neustart", waste: true });
    await new Promise((r) => setTimeout(r));
    ask.mockImplementation(async () => ({ response: { "calendar.neustart": { events: [{ start: day(3), end: day(4), summary: "Papier" }] } } }));
    vi.setSystemTime(Date.now() + 61e3);
    el.requestUpdate();
    await new Promise((r) => setTimeout(r));
    await el.updateComplete;
    expect(text(el)).toContain("Papier");
    // später nicht erreichbar: der letzte Stand bleibt stehen
    ask.mockImplementation(async () => Promise.reject(new Error("weg")));
    vi.setSystemTime(Date.now() + 11 * 60e3);
    el.requestUpdate();
    await new Promise((r) => setTimeout(r));
    await el.updateComplete;
    expect(text(el)).toContain("Papier");
    el.remove();
    vi.useRealTimers();
  });

  it("nennt alle Tonnen am selben Tag, nicht nur den Termin aus dem Kalenderzustand", async () => {
    const d = new Date(Date.now() + 864e5);
    const day = d.toLocaleDateString("sv");
    const next = new Date(d.getTime() + 864e5).toLocaleDateString("sv");
    const hass = hassOf([ent("calendar.abfall", "off", { message: "Biotonne", all_day: true, start_time: `${day} 00:00:00` })]);
    (hass as unknown as Record<string, unknown>).callWS = vi.fn(async () => ({
      response: { "calendar.abfall": { events: [{ start: day, end: next, summary: "Biotonne" }, { start: day, end: next, summary: "Graue Tonne" }, { start: next, end: next, summary: "Papier" }] } },
    }));
    const el = await mount("af-calendar", hass, { entity: "calendar.abfall", variant: "line" });
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(text(el)).toContain("Biotonne und Graue Tonne");
    expect(text(el)).not.toContain("Papier");
  });

  it("zeigt am Abholtag schon die nächste Abholung mit allen Tonnen, ohne „heute Abend“", async () => {
    const today = new Date().toLocaleDateString("sv");
    const d2 = new Date(Date.now() + 3 * 864e5).toLocaleDateString("sv");
    const hass = hassOf([ent("calendar.abfall", "on", { message: "Biotonne", all_day: true, start_time: `${today} 00:00:00` })]);
    (hass as unknown as Record<string, unknown>).callWS = vi.fn(async () => ({
      response: { "calendar.abfall": { events: [{ start: today, end: d2, summary: "Biotonne" }, { start: d2, end: d2, summary: "Graue Tonne" }, { start: d2, end: d2, summary: "Papier" }] } },
    }));
    const el = await mount("af-calendar", hass, { entity: "calendar.abfall" });
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(text(el)).toContain("Graue Tonne und Papier");
    expect(text(el)).not.toContain("Biotonne");
    expect(text(el)).not.toContain("heute Abend");
  });
});

describe("Tagesvorschau als Brief", () => {
  it("hält Uhrzeit und Termin beim Umbruch zusammen, auch bei morgen und in 12-Stunden-Schreibweise", async () => {
    const el = await mount("af-today", hassOf([]), {});
    const box = document.createElement("div");
    const { render } = await import("lit");
    const letter = (tomorrow: string) => {
      render(el.letter({ todays: [{ time: "", title: "Kita geschlossen" }, { time: "18:30", title: "Training am See" }], bins: [], weather: undefined, tomorrow }), box);
      return box.textContent!.replace(/[ \n]+/g, " ");
    };
    expect(letter("08:00 Handwerker Heizung")).toMatch(/Kita geschlossen und 18:30\u00a0Training am See\..*08:00\u00a0Handwerker Heizung/);
    expect(letter("8:00 AM Handwerker")).toContain("8:00 AM\u00a0Handwerker");
    expect(letter("24 Stunden Rennen")).toContain("24 Stunden Rennen"); // ganztags: keine Uhrzeit, nichts zu binden
    el.remove();
  });
});

describe("Wert fehlt: keine einzelne Einheit", () => {
  it("Raum ohne Temperatur zeigt nur „–“, mit Wert die Gradzahl", async () => {
    const el = await mount("af-rooms", hassOf([ent("sensor.bad", "21.5")]), {
      rooms: [
        { name: "Bad", temperature: "sensor.bad" },
        { name: "Büro", temperature: "sensor.fehlt" },
      ],
    });
    const v = [...el.shadowRoot!.querySelectorAll(".v")].map((x) => x.textContent!.trim());
    expect(v).toEqual(["21,5°", "–"]);
    el.remove();
  });
  it("fmtUnit hängt die Einheit nur an echte Zahlen", async () => {
    const { fmtUnit } = await import("../src/util");
    expect(fmtUnit(undefined, 1, "°")).toBe("–");
    expect(fmtUnit("unavailable", 0, " %")).toBe("–");
    expect(fmtUnit(0, 0, "°")).toBe("0°");
  });
});

describe("Bewegtes Wetter", () => {
  it("zeichnet je Zustand das passende Bild, Wind macht es böig, unbekannt bleibt ruhig", async () => {
    const { weatherArt, windKmh } = await import("../src/widgets/weather-art");
    const { render } = await import("lit");
    const draw = (cond: string, wind: number | null = null) => {
      const host = document.createElement("div");
      render(weatherArt(cond, wind), host);
      return host.querySelector("svg")!;
    };
    expect(draw("rainy").querySelectorAll(".p.drop")).toHaveLength(3);
    expect(draw("pouring").querySelectorAll(".p.drop")).toHaveLength(5);
    expect(draw("snowy").querySelectorAll(".p.flake")).toHaveLength(4);
    expect(draw("lightning-rainy").querySelector(".bolt")).not.toBeNull();
    expect(draw("windy").querySelectorAll(".gust")).toHaveLength(3);
    expect(draw("rainy", 40).classList.contains("gusty")).toBe(true);
    expect(draw("rainy", 10).classList.contains("gusty")).toBe(false);
    expect(draw("unbekannt").classList.contains("art")).toBe(false);
    expect(windKmh({ wind_speed: 10, wind_speed_unit: "m/s" })).toBe(36);
    expect(windKmh({})).toBeNull();
  });
});

describe("Platzmangel", () => {
  it("misst noch einmal, sobald die richtige Schrift geladen ist", async () => {
    const { AfWidget } = await import("../src/widgets/base");
    let fits = 0;
    class Probe extends (AfWidget as unknown as { new (): HTMLElement & { updateComplete: Promise<unknown>; fitToBox(): void } }) {
      fitToBox() {
        fits++;
        super.fitToBox();
      }
    }
    customElements.define("x-font", Probe as unknown as CustomElementConstructor);
    const before = Object.getOwnPropertyDescriptor(document, "fonts");
    Object.defineProperty(document, "fonts", { configurable: true, value: Object.assign(new EventTarget(), { status: "loading" }) });
    const el = document.createElement("x-font") as InstanceType<typeof Probe>;
    document.body.appendChild(el);
    await el.updateComplete;
    expect(fits).toBe(1);
    // eine zweite Schrift lädt nach: auch danach stimmt das Maß
    document.fonts.dispatchEvent(new Event("loadingdone"));
    expect(fits).toBe(2);
    document.fonts.dispatchEvent(new Event("loadingdone"));
    expect(fits).toBe(3);
    el.remove();
    if (before) Object.defineProperty(document, "fonts", before);
    else delete (document as { fonts?: unknown }).fonts;
  });

  it("Abfahrten verlieren ganze Zeilen von unten, ein Timer nie", async () => {
    const { AfWidget } = await import("../src/widgets/base");
    const { html } = await import("lit");
    const make = (tag: string, drop: boolean) => {
      class Probe extends (AfWidget as unknown as { new (): HTMLElement & { renderRoot: ShadowRoot; updateComplete: Promise<unknown>; fitToBox(): void } }) {
        dropRows = drop;
        render() {
          return html`<div class="row">a</div><div class="row">b</div><div class="row">c</div>`;
        }
        get clientHeight() {
          return 50;
        }
        get scrollHeight() {
          return [...this.renderRoot.querySelectorAll<HTMLElement>(".row")].filter((r) => r.style.display !== "none").length * 25;
        }
      }
      customElements.define(tag, Probe as unknown as CustomElementConstructor);
      return document.createElement(tag) as InstanceType<typeof Probe>;
    };
    for (const [tag, drop, left] of [["x-drop", true, 2], ["x-keep", false, 3]] as const) {
      const el = make(tag, drop);
      document.body.appendChild(el);
      await el.updateComplete;
      el.fitToBox();
      expect([...el.renderRoot.querySelectorAll<HTMLElement>(".row")].filter((r) => r.style.display !== "none")).toHaveLength(left);
      el.remove();
    }
  });
});

describe("Zierde ist kein Platzmangel", () => {
  it("ragt etwas auf jeder Stufe gleich weit hinaus, bleibt der Text groß; echter Mangel verkleinert ihn weiter", async () => {
    const { AfWidget } = await import("../src/widgets/base");
    type Tile = HTMLElement & { updateComplete: Promise<unknown>; text: number };
    class Probe extends (AfWidget as unknown as { new (): Tile }) {
      text = 0;
      get clientHeight() {
        return 200;
      }
      get scrollHeight() {
        // 40 = Unterlänge einer Riesenzahl, der Rest hängt an der Schrift
        return Math.max(200, this.text * (parseFloat(this.style.getPropertyValue("--af-fs")) || 1)) + 40;
      }
    }
    customElements.define("x-zier", Probe as unknown as CustomElementConstructor);
    const fs = async (text: number) => {
      const el = document.createElement("x-zier") as Tile;
      el.text = text;
      document.body.append(el);
      await el.updateComplete;
      const out = [el.style.getPropertyValue("--af-fs"), el.hasAttribute("tight")];
      el.remove();
      return out;
    };
    expect(await fs(150)).toEqual(["", false]);
    const [size, tight] = await fs(215);
    expect(Number(size)).toBeLessThan(1);
    expect(Number(size)).toBeGreaterThan(0.82);
    expect(tight).toBe(false);
  });
});

describe("Viel Platz", () => {
  it("Karten füllen sich, schreiben aber auf einer Seite gleich groß; ohne Karte und volle Karten bleiben", async () => {
    const { AfWidget } = await import("../src/widgets/base");
    type Tile = HTMLElement & { updateComplete: Promise<unknown>; fitToBox(): void; rows: number };
    class Probe extends (AfWidget as unknown as { new (): Tile }) {
      grows = true;
      rows = 1;
      get clientWidth() {
        return 300;
      }
      get clientHeight() {
        return 400;
      }
      get offsetHeight() {
        const of = (name: string) => parseFloat(this.style.getPropertyValue(name)) || 1;
        return this.rows * (30 * of("--af-fs") + 30 * of("--af-dense"));
      }
      get scrollHeight() {
        return Math.max(400, this.offsetHeight);
      }
    }
    customElements.define("x-grow", Probe as unknown as CustomElementConstructor);
    const page = async (cls: string, ...rows: number[]) => {
      const root = document.createElement("div");
      const tiles = rows.map((n) => {
        const cell = root.appendChild(Object.assign(document.createElement("div"), { className: cls }));
        const el = document.createElement("x-grow") as Tile;
        el.rows = n;
        cell.append(el);
        return el;
      });
      document.body.append(root);
      for (const el of tiles) await el.updateComplete;
      const out = tiles.map((el) => [el.style.getPropertyValue("--af-dense"), el.style.getPropertyValue("--af-fs")]);
      root.remove();
      return out;
    };
    expect(await page("cell boxed", 2)).toEqual([["2.6", "1.3"]]);
    // drei Zeilen haben mehr Luft als vier, die Schrift ist auf beiden Karten dieselbe
    const [three, four] = await page("cell boxed", 3, 4);
    expect(Number(three[0])).toBeGreaterThan(Number(four[0]));
    expect(three[1]).toBe(four[1]);
    // eine volle Karte hält die Schrift aller klein, die leere bekommt trotzdem Luft
    expect(await page("cell boxed", 2, 6)).toEqual([["2.6", ""], ["", ""]]);
    expect(await page("cell", 2)).toEqual([["", ""]]);

    // Mit der Ersatzschrift gemessen: Kommt die richtige mit gleicher Höhe, aber breiter, zählt das neue Maß
    const before = Object.getOwnPropertyDescriptor(document, "fonts");
    Object.defineProperty(document, "fonts", { configurable: true, value: Object.assign(new EventTarget(), { status: "loading" }) });
    const cell = document.body.appendChild(Object.assign(document.createElement("div"), { className: "cell boxed" }));
    const el = document.createElement("x-grow") as Tile;
    el.rows = 2;
    cell.append(el);
    await el.updateComplete;
    expect(el.style.getPropertyValue("--af-fs")).toBe("1.3");
    const name = el.shadowRoot!.appendChild(document.createElement("span"));
    Object.defineProperties(name, { clientWidth: { value: 100 }, scrollWidth: { get: () => 100 * (parseFloat(el.style.getPropertyValue("--af-fs")) || 1) } });
    document.fonts.dispatchEvent(new Event("loadingdone"));
    expect(el.style.getPropertyValue("--af-fs")).toBe("");
    expect(el.style.getPropertyValue("--af-dense")).toBe("2.6");
    cell.remove();
    before ? Object.defineProperty(document, "fonts", before) : delete (document as { fonts?: unknown }).fonts;
  });

  it("Müllkachel behauptet ohne Werte nie, dass nichts abgeholt wird", async () => {
    const text = async (hass: Hass, options: Record<string, unknown>) => {
      const el = document.createElement("af-waste") as El;
      el.hass = hass;
      el.options = options;
      document.body.append(el);
      await el.updateComplete;
      const out = el.shadowRoot!.textContent!.replace(/\s+/g, " ").trim();
      el.remove();
      return out;
    };
    expect(await text(hassOf([]), {})).toBe("Müllabfuhr");
    expect(await text(hassOf([]), { bins: [{ entity: "sensor.bio", name: "Bio" }] })).toBe("Müllabfuhr Kein Termin bekannt");
  });
});

describe("Termine groß", () => {
  const show = async (summaries: string[], w: number, h: number, options: Record<string, unknown> = {}) => {
    const day = (n: number) => {
      const d = new Date();
      return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12).toISOString();
    };
    const events = summaries.map((summary, i) => ({ start: day(i + 1), end: day(i + 1).replace(/T.*/, "T23:00:00Z"), summary }));
    const hass = { ...hassOf([]), callWS: vi.fn(async () => ({ response: { "calendar.x": { events } } })) } as unknown as Hass;
    const el = document.createElement("af-agenda") as El;
    Object.defineProperties(el, { offsetWidth: { value: w }, offsetHeight: { value: h } });
    el.hass = hass;
    el.options = { calendars: ["calendar.x"], ...options };
    document.body.append(el);
    await vi.waitFor(() => expect(el.loadedAt).toBeGreaterThan(0));
    await el.updateComplete;
    const wide = el.renderRoot.querySelector(".wide") as HTMLElement | null;
    const out = { wide: !!wide, g: Number(/--g:([\d.]+)/.exec(wide?.getAttribute("style") ?? "")?.[1]), leaves: el.renderRoot.querySelectorAll(".sheet .sc-leaf").length, two: !!el.renderRoot.querySelector(".two"), rows: el.renderRoot.querySelectorAll(".row").length };
    el.remove();
    return out;
  };
  it("je weniger Termine, desto größer; viele in zwei Spalten", async () => {
    const one = await show(["Kino"], 1134, 546);
    const three = await show(["Kino", "Sport", "Arzt"], 1134, 546);
    const six = await show(["Kino", "Sport", "Arzt", "Post", "Oper", "Markt"], 1134, 546);
    expect(one.g).toBe(2.8);
    expect(three.g).toBeLessThan(one.g);
    expect(three.g).toBeGreaterThan(1);
    expect([one.two, three.two, six.two]).toEqual([false, false, true]);
    expect(six.rows).toBe(6);
  });
  it("lange Wörter bremsen das Wachsen, damit nichts abgeschnitten wird", async () => {
    expect((await show(["Geburtstagsfeier"], 696, 607)).g).toBeLessThan((await show(["Kino"], 696, 607)).g);
  });
  it("blättert von heute bis zum Termin, ohne Termine nur ein Blatt", async () => {
    expect((await show(["Kino"], 1134, 546)).leaves).toBe(1);
    expect(await show([], 1134, 546)).toMatchObject({ wide: true, leaves: 1, rows: 0 });
  });
  it("antwortet der Kalender nicht, steht nicht „Keine Termine“ da", async () => {
    const el = document.createElement("af-agenda") as El;
    el.hass = { ...hassOf([]), callWS: vi.fn(async () => Promise.reject(new Error("noch nicht bereit"))) } as unknown as Hass;
    el.options = { calendars: ["calendar.x"] };
    document.body.append(el);
    await vi.waitFor(() => expect(el.loadedAt).toBeGreaterThan(0));
    await el.updateComplete;
    expect(el.renderRoot.textContent).toContain("Lädt …");
    expect(el.renderRoot.textContent).not.toContain("Keine Termine");
    el.remove();
  });
  it("klein und auf „normal“ bleibt die Liste", async () => {
    expect((await show(["Kino"], 420, 420)).wide).toBe(false);
    expect((await show(["Kino"], 1134, 546, { density: "normal" })).wide).toBe(false);
  });
});
