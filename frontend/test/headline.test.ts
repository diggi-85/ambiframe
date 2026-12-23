// @vitest-environment happy-dom
// Schlagzeile: Text und Zeile darunter (auch als Vorlage), Seitenvorlage – und „Schrift atmet mit dem Tag“ als reine Funktion
import { describe, expect, it, vi } from "vitest";
import "../src/widgets/headline";
import { variableWeight, weightShift } from "../src/breathe";
import { fontStack } from "../src/fonts";
import { PAGE_TEMPLATES } from "../src/editor/schemas";
import type { Hass } from "../src/types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type El = HTMLElement & Record<string, any>;

const mount = async (options: Record<string, unknown>, hass?: Hass): Promise<El> => {
  const el = document.createElement("af-headline") as El;
  el.hass = hass ?? ({ states: {}, language: "de" } as unknown as Hass);
  el.options = options;
  document.body.append(el);
  await el.updateComplete;
  return el;
};

describe("Schlagzeile", () => {
  it("zeigt die Aussage groß und die Zeile darunter", async () => {
    const el = await mount({ text: "Biotonne morgen", subtitle: "rausstellen", accent: true });
    const h = el.shadowRoot!.querySelector("h2.hl")!;
    expect(h.textContent).toBe("Biotonne morgen");
    expect(h.classList.contains("display")).toBe(true);
    expect(h.classList.contains("accent")).toBe(true);
    expect(h.getAttribute("lang")).toBeTruthy();
    expect(el.shadowRoot!.querySelector(".sub")!.textContent).toBe("rausstellen");
  });

  it("ohne Zeile darunter keine leere Zeile", async () => {
    const el = await mount({ text: "Hallo" });
    expect(el.shadowRoot!.querySelector(".sub")).toBeNull();
  });

  it("rechnet Vorlagen über ambiframe/template/subscribe", async () => {
    const push: Record<string, (m: unknown) => void> = {};
    const hass = {
      states: {},
      language: "de",
      connection: {
        subscribeMessage: vi.fn(async (cb: (m: unknown) => void, msg: { template: string }) => ((push[msg.template] = cb), () => undefined)),
      },
    } as unknown as Hass;
    const el = await mount({ text: "{{ 'A' }}", subtitle: "{{ 'B' }}" }, hass);
    expect(el.shadowRoot!.querySelector("h2")!.textContent).toBe("…");
    push["{{ 'A' }}"]({ result: "Biotonne morgen" });
    push["{{ 'B' }}"]({ result: "um 7 Uhr" });
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector("h2")!.textContent).toBe("Biotonne morgen");
    expect(el.shadowRoot!.querySelector(".sub")!.textContent).toBe("um 7 Uhr");
  });

  it("Seitenvorlage nutzt nur vorhandene Entitäten", () => {
    const tpl = PAGE_TEMPLATES.find((p) => p.id === "schlagzeile")!;
    const none = tpl.build({ states: {} } as unknown as Hass).widgets[0];
    expect(none.type).toBe("headline");
    expect(String(none.options.text)).not.toContain("calendar.");
    const cal = tpl.build({ states: { "calendar.familie": {} } } as unknown as Hass).widgets[0];
    expect(String(cal.options.text)).toContain("calendar.familie");
  });
});

describe("Schrift atmet mit dem Tag", () => {
  const at = (h: number, m = 0) => new Date(2026, 5, 1, h, m);
  it("morgens kräftiger, abends feiner, dazwischen weich", () => {
    expect(weightShift(at(9))).toBe(40);
    expect(weightShift(at(21))).toBe(-40);
    expect(weightShift(at(15))).toBe(0);
    expect(weightShift(at(9), 20)).toBe(20);
    // in 5 Minuten höchstens eine Gewichtseinheit
    for (let m = 0; m < 24 * 60; m += 5) expect(Math.abs(weightShift(at(0, m + 5)) - weightShift(at(0, m)))).toBeLessThanOrEqual(1);
    // innerhalb des 5-Minuten-Rasters kein Wechsel
    expect(weightShift(at(12, 1))).toBe(weightShift(at(12, 4)));
  });

  it("nur bei Schriften mit wght-Achse", () => {
    expect(variableWeight(fontStack("fraunces"))).toBe(true);
    expect(variableWeight(fontStack("instrument"))).toBe(false);
    expect(variableWeight("system-ui, sans-serif")).toBe(false);
    expect(variableWeight(undefined)).toBe(false);
  });
});
