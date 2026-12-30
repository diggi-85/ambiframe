// @vitest-environment happy-dom
// Seiteneditor: welche verdeckten Bereiche eine Seite bekommt
import { render } from "lit";
import { expect, it } from "vitest";
import { renderZones, type ZoneEnv } from "../src/display/zones";

const zones = (over: Record<string, unknown> = {}): string[] => {
  const box = document.createElement("div");
  const env = {
    config: { design: { news_band: { enabled: true }, home_ticker: [{ kind: "music" }] } },
    display: { night: { page: "nacht" } },
    page: { id: "a", widgets: [] },
    events: [
      { kind: "media", style: "mini" },
      { kind: "media", style: "mini" },
      { kind: "media", style: "fullscreen" },
      { kind: "live", camera: "camera.a", pip_position: "top-left" },
      { kind: "live", camera: "camera.b", open_full: true },
      { kind: "info" },
    ],
    tickers: { news: true, home: true },
    news: true,
    bannerLook: () => "pos-x",
    ...over,
  } as unknown as ZoneEnv;
  render(renderZones(env), box);
  return [...box.querySelectorAll(".zone")].map((z) => `${z.className.replace(/zone/g, "").trim().split(" ")[0]}${z.querySelectorAll("i").length || ""}`);
};

it("zeigt Laufbänder, Musik, Kamera und Erinnerung – Gleiches nur einmal, Vollbilder nie", () => {
  expect(zones()).toEqual(["dock2", "mmini", "pip", "chip"]);
});
it("lässt weg, was auf dieser Seite nicht erscheint", () => {
  expect(zones({ tickers: { news: false, home: true }, page: { id: "a", widgets: [{ type: "media" }] } })).toEqual(["dock1", "pip", "chip"]);
  expect(zones({ config: { design: { news_band: { enabled: true, mix: true }, home_ticker: [{}] } } })[0]).toBe("dock1");
  expect(zones({ page: { id: "nacht", widgets: [] } })).toEqual([]);
});
