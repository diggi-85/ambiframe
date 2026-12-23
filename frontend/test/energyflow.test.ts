// @vitest-environment happy-dom
// Energiefluss: Richtung der Leitungen, Haus aus der Bilanz, kW-Umrechnung, Standbild ohne bewegte Punkte
import { describe, expect, it, vi } from "vitest";
import "../src/widgets/energyflow";
import type { Hass, HassEntity } from "../src/types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type El = HTMLElement & Record<string, any>;

const ent = (entity_id: string, state: string, unit = "W"): HassEntity =>
  ({ entity_id, state, attributes: { unit_of_measurement: unit }, last_changed: "", last_updated: "" }) as HassEntity;
const hassOf = (list: HassEntity[]): Hass =>
  ({ states: Object.fromEntries(list.map((s) => [s.entity_id, s])), callService: vi.fn(), language: "de", locale: { language: "de" } }) as unknown as Hass;

const mount = async (hass: Hass, options: Record<string, unknown>, ctx?: Record<string, unknown>): Promise<El> => {
  const el = document.createElement("af-energyflow") as El;
  el.hass = hass;
  el.options = options;
  if (ctx) el.ctx = ctx;
  document.body.append(el);
  await el.updateComplete;
  return el;
};
const flow = (el: El, node: string) => el.shadowRoot!.querySelector(`.flow.${node}`)!.getAttribute("class")!;
const value = (el: El, node: string) => el.shadowRoot!.querySelector(`.n.${node} .w`)!.textContent!.trim();

describe("Energiefluss", () => {
  it("zeigt Bezug zum Haus hin und Einspeisung vom Haus weg, auch umgedreht", async () => {
    const opts = { solar: "sensor.pv", grid: "sensor.netz" };
    const bezug = await mount(hassOf([ent("sensor.pv", "0"), ent("sensor.netz", "500")]), opts);
    expect(flow(bezug, "grid")).toContain("in");
    expect(flow(bezug, "solar")).toContain("idle");
    const ein = await mount(hassOf([ent("sensor.pv", "2000"), ent("sensor.netz", "-800")]), opts);
    expect(flow(ein, "grid")).toContain("out");
    expect(flow(ein, "solar")).toContain(" in");
    const inv = await mount(hassOf([ent("sensor.netz", "-800")]), { grid: "sensor.netz", grid_invert: true });
    expect(flow(inv, "grid")).toContain(" in");
  });

  it("rechnet das Haus aus Sonne + Netz + Akku, wenn kein Haus-Sensor da ist", async () => {
    const el = await mount(hassOf([ent("sensor.pv", "1200"), ent("sensor.netz", "-300"), ent("sensor.akku", "-400")]), {
      solar: "sensor.pv",
      grid: "sensor.netz",
      battery: "sensor.akku",
    });
    expect(value(el, "home")).toBe("500 W");
    expect(flow(el, "battery")).toContain("out"); // lädt
  });

  it("rechnet kW in W um", async () => {
    const el = await mount(hassOf([ent("sensor.pv", "0.8", "kW"), ent("sensor.akku_soc", "64", "%")]), { solar: "sensor.pv", battery: "sensor.akku", battery_soc: "sensor.akku_soc" });
    expect(value(el, "solar")).toBe("800 W");
    expect(value(el, "home")).toBe("800 W");
    expect(el.shadowRoot!.querySelector(".soc")!.textContent).toContain("64");
  });

  it("zeigt im Standbild Pfeile statt wandernder Punkte", async () => {
    const hass = hassOf([ent("sensor.pv", "1500"), ent("sensor.netz", "200")]);
    const opts = { solar: "sensor.pv", grid: "sensor.netz" };
    const moving = await mount(hass, opts);
    expect(moving.shadowRoot!.querySelectorAll(".dot")).toHaveLength(2);
    const still = await mount(hass, opts, { still: true });
    expect(still.shadowRoot!.querySelectorAll(".dot")).toHaveLength(0);
    expect(still.shadowRoot!.querySelectorAll(".arrow")).toHaveLength(2);
  });
});
