import { describe, expect, it } from "vitest";
import { applianceOf, deviceOf, isRunning, powerTempo } from "../src/widgets/devices";
import { binAct } from "../src/icons";
import type { HassEntity } from "../src/types";

const ent = (entity_id: string, state: string, attributes: Record<string, unknown> = {}) => ({ entity_id, state, attributes }) as unknown as HassEntity;

describe("Geräte-Zeichnungen", () => {
  it("erkennt Geräte am Symbol und verwechselt ähnliche Namen nicht", () => {
    expect(deviceOf("mdi:ceiling-fan")).toBe("fan");
    expect(deviceOf("mdi:heat-pump-outline")).toBe("heatpump");
    expect(deviceOf("mdi:doorbell-video")).toBe("cam");
    expect(deviceOf("mdi:doorbell")).toBe("bell");
    expect(deviceOf("mdi:fire")).toBe("flame");
    for (const [icon, key] of [["dumbbell", "sport"], ["kettle-steam", "kettle"], ["robot-vacuum", "vacuum"], ["router-wireless", "router"], ["printer-3d-nozzle", "printer3d"], ["fridge-outline", "fridge"], ["fishbowl", "aquarium"]]) expect(deviceOf(`mdi:${icon}`)).toBe(key);
    for (const no of ["mdi:firework", "mdi:pumpkin", "mdi:fan-off", "mdi:wifi-off", "mdi:wifi", "mdi:paw", "mdi:bullhorn", "mdi:scooter", "mdi:fish", "mdi:projector-screen", "mdi:mailbox-open-up", "mdi:account", "mdi:spoon-sugar", undefined]) expect(deviceOf(no)).toBeUndefined();
  });
  it("bewegt sich nur, solange das Gerät arbeitet", () => {
    expect(isRunning(ent("fan.a", "on"))).toBe(true);
    expect(isRunning(ent("fan.a", "off"))).toBe(false);
    expect(isRunning(ent("sensor.a", "1450", { unit_of_measurement: "W" }))).toBe(true);
    expect(isRunning(ent("sensor.a", "1.2", { unit_of_measurement: "W" }))).toBe(false);
    expect(isRunning(ent("sensor.a", "21", { unit_of_measurement: "°C" }))).toBe(false);
    expect(isRunning(ent("climate.a", "heat", { hvac_action: "idle" }))).toBe(false);
    expect(isRunning(ent("climate.a", "heat", { hvac_action: "heating" }))).toBe(true);
    expect(isRunning(undefined)).toBe(false);
  });
  it("Haushaltsgeräte: Symbol vor Name, Waschmaschine bleibt ohne beides", () => {
    expect(applianceOf({ name: "Spülmaschine" })).toBe("dishwasher");
    expect(applianceOf({ name: "Küche", icon: "mdi:stove" })).toBe("oven");
    expect(applianceOf({ name: "WaMa" })).toBeUndefined();
  });
  it("mehr Leistung dreht schneller", () => {
    expect(powerTempo(4000)).toBeLessThan(powerTempo(300));
    expect(powerTempo(1e6)).toBeGreaterThan(0.3);
  });
});

describe("Mülltonne", () => {
  it("rollt erst am Abend vorher", () => {
    expect(binAct(1, 9)).not.toBe(binAct(1, 18));
    expect(binAct(5, 18)).toBe(binAct(5, 9));
  });
});
