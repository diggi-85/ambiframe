import { describe, expect, it } from "vitest";
import { plugSpot } from "../src/widgets/scenes";
import { sheetOf, turnWay } from "../src/widgets/turntable";

describe("Eigenes Auto", () => {
  it("erkennt nur ausdrücklich benannte Rundum-Bilder", () => {
    expect(sheetOf("/local/auto-360-8x10.webp?v=2")).toEqual([8, 10]);
    for (const no of ["/local/auto-16x9.png", "/local/auto.png", "/local/auto-360-0x4.webp", undefined]) expect(sheetOf(no)).toBeUndefined();
  });
  it("dreht den kürzeren Weg", () => {
    expect(turnWay(0, 21, 80)).toBe(21);
    expect(turnWay(21, 0, 80)).toBe(-21);
    expect(turnWay(70, 5, 80)).toBe(15);
  });
  it("Ladeanschluss in Prozent", () => {
    expect(plugSpot("57, 59")).toEqual([57, 59]);
    expect(plugSpot("57.5 % / 59 %")).toEqual([57.5, 59]);
    for (const no of ["", "57", "120, 4", undefined]) expect(plugSpot(no)).toBeUndefined();
  });
});
