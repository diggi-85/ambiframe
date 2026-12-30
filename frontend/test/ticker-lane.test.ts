// @vitest-environment happy-dom
// Laufband: beim Anhalten verschwinden die selbst angehängten Zeilen und die Verschiebung
import { html } from "lit";
import { expect, it, vi } from "vitest";
import { TickerLane } from "../src/ticker-lane";

it("räumt die Spur beim Anhalten auf, Lits eigene Zeilen bleiben", async () => {
  const band = document.createElement("div");
  const lane = document.createElement("div");
  band.append(lane);
  document.body.append(band);
  let found = true;
  const tl = new TickerLane({ find: () => (found ? { band, lane } : undefined), next: () => html`<span>Zeile</span>`, speed: () => 45 });
  tl.start();
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  found = false; // Band läuft nicht mehr – Lit rendert die stehenden Zeilen in dieselbe Spur
  const own = document.createElement("span");
  lane.append(Object.assign(document.createElement("div"), { className: "q" }), own);
  lane.style.transform = "translateX(-80px)";
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  expect(lane.querySelectorAll(".q").length).toBe(0);
  expect(lane.style.transform).toBe("");
  expect(own.isConnected).toBe(true);
});

it("baut die Laufband-Zeile für beide Bänder gleich: Cover sicher im CSS, Logo, Antippen nur mit Details", async () => {
  const { render } = await import("lit");
  const { tickerLineTpl } = await import("../src/ticker-lane");
  const box = document.createElement("div");
  render(tickerLineTpl({ text: "Bloom", img: 'a"b.jpg', logo: "logo.png" }, true, () => undefined, "home"), box);
  const span = box.querySelector("span")!;
  expect(span.className).toContain("home");
  expect(span.className).toContain("tap");
  expect(box.querySelector<HTMLElement>(".tk-art")!.getAttribute("style")).toBe('background-image:url("a\\"b.jpg")');
  expect(box.querySelector("img.tk-logo")!.getAttribute("src")).toBe("logo.png");
  render(tickerLineTpl({ text: "x" }, false, () => undefined), box);
  expect(box.querySelector("span")!.className).not.toContain("tap");
});

/** Band mit nacheinander eingeblendeten Zeilen, künstliche Zeit */
const fading = (lines: () => string[], secs = 8) => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "requestAnimationFrame", "cancelAnimationFrame"] });
  const band = document.createElement("div");
  const box = { lane: document.createElement("div"), hidden: false };
  band.append(box.lane);
  document.body.append(band);
  band.checkVisibility = () => !box.hidden;
  Object.defineProperty(band, "clientWidth", { value: 1000 });
  let n = 0;
  const lane = new TickerLane({ find: () => ({ band, lane: box.lane }), next: () => (lines().length ? html`<span>${lines()[n++ % lines().length]}</span>` : undefined), speed: () => 45, hold: () => secs });
  lane.start();
  vi.advanceTimersByTime(50);
  return {
    band,
    box,
    lane,
    // ohne die Zeile, die gerade ausblendet (nicht mehr antippbar)
    text: () => [...box.lane.querySelectorAll<HTMLElement>(".q")].filter((q) => q.style.pointerEvents !== "none").map((q) => q.textContent),
  };
};

it("nacheinander: immer nur eine Zeile, die nächste erst nach der eingestellten Zeit", () => {
  const f = fading(() => ["Eins", "Zwei"]);
  try {
    expect(f.text()).toEqual(["Eins"]);
    f.lane.start(); // jedes Neuzeichnen ruft start – das darf nicht weiterschalten
    vi.advanceTimersByTime(7000);
    expect(f.text()).toEqual(["Eins"]);
    vi.advanceTimersByTime(1100);
    expect(f.text()).toEqual(["Zwei"]);
    f.box.hidden = true; // verborgen: wartet, statt Meldungen ungesehen zu verbrauchen
    vi.advanceTimersByTime(60e3);
    expect(f.text()).toEqual(["Zwei"]);
    f.box.hidden = false;
    vi.advanceTimersByTime(1100);
    expect(f.text()).toEqual(["Eins"]);
    f.lane.stop();
    expect(f.text()).toEqual([]);
    vi.advanceTimersByTime(20e3);
    expect(f.text()).toEqual([]); // nach dem Anhalten läuft keine Uhr weiter
  } finally {
    vi.useRealTimers();
  }
});

it("nacheinander: ein neues Band füllt sich sofort, nicht erst nach dem Rest der alten Wartezeit", () => {
  const f = fading(() => ["Eins", "Zwei"], 60);
  try {
    f.box.lane.remove();
    f.box.lane = document.createElement("div");
    f.band.append(f.box.lane);
    f.lane.start();
    vi.advanceTimersByTime(50);
    expect(f.text()).toEqual(["Zwei"]);
  } finally {
    f.lane.stop();
    vi.useRealTimers();
  }
});

it("nacheinander: lange Zeile gleitet bis zum Ende und bleibt so lange; dann blendet sie, statt zurückzuspringen", () => {
  const moves: { frames: Keyframe[]; duration: number }[] = [];
  const animate = Element.prototype.animate;
  Element.prototype.animate = function (frames: never, o: { duration: number }) {
    moves.push({ frames, duration: o.duration });
    return {} as Animation;
  } as never;
  const width = vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(1450);
  let n = 40;
  const f = fading(() => [`Laden ${n++} %`]);
  try {
    expect(moves.map((m) => m.frames[1])).toEqual([{ opacity: 1 }, { transform: "translateX(-450px)" }]);
    expect(moves[1].duration).toBe(10e3); // 450 px bei 45 px/s
    moves.length = 0;
    const before = f.text();
    vi.advanceTimersByTime(14900); // 10 s gleiten, davor und danach 2,5 s Pause
    expect(f.text()).toEqual(before);
    vi.advanceTimersByTime(200);
    expect(f.text()).not.toEqual(before);
    expect(moves.map((m) => m.frames[1])).toEqual([{ opacity: 0 }, { opacity: 1 }, { transform: "translateX(-450px)" }]);
    // passt sie hinein, wird dieselbe Zeile mit neuer Zahl ohne Blende erneuert
    width.mockReturnValue(400);
    vi.advanceTimersByTime(15100);
    moves.length = 0;
    vi.advanceTimersByTime(8100);
    expect(moves).toEqual([]);
  } finally {
    f.lane.stop();
    width.mockRestore();
    Element.prototype.animate = animate;
    vi.useRealTimers();
  }
});
