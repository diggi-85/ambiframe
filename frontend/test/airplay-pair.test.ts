// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import "../src/editor/airplay-pair";

describe("Apple TV im Studio koppeln", () => {
  it("führt von „Jetzt koppeln“ über den PIN (auch einen falschen) bis „gekoppelt“", async () => {
    const sent: Record<string, unknown>[] = [];
    const hass = {
      callWS: async (m: Record<string, unknown>) => {
        sent.push(m);
        if (m.type === "ambiframe/airplay/status") return { apple_tv: true, paired: false };
        if (m.entity_id) return { step: "pin", flow_id: "f1", errors: {} };
        if (m.pin === "0000") return { step: "pin", flow_id: "f1", errors: { pin: "wrong_pin" } };
        return { step: "done" };
      },
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const el = document.createElement("af-airplay-pair") as HTMLElement & Record<string, any>;
    el.hass = hass;
    el.entity = "media_player.wohnzimmer";
    document.body.appendChild(el);
    const settle = async () => {
      for (let i = 0; i < 5; i++) await new Promise((r) => setTimeout(r, 0));
      await el.updateComplete;
    };
    await settle();
    const root = el.shadowRoot!;
    (root.querySelector("button") as HTMLButtonElement).click();
    await settle();
    const pin = (v: string) => {
      (root.querySelector("input") as HTMLInputElement).value = v;
      root.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
    };
    pin("0000");
    await settle();
    expect(root.querySelector(".bad")?.textContent).toContain("PIN stimmte nicht");
    pin("1234");
    await settle();
    expect(root.querySelector(".ok")?.textContent).toContain("gekoppelt");
    expect(sent.filter((m) => m.type === "ambiframe/airplay/pair")).toEqual([
      { type: "ambiframe/airplay/pair", entity_id: "media_player.wohnzimmer" },
      { type: "ambiframe/airplay/pair", flow_id: "f1", pin: "0000" },
      { type: "ambiframe/airplay/pair", flow_id: "f1", pin: "1234" },
    ]);
  });

  it("zeigt bei Chromecast & Co. nichts – dort braucht es keine Kopplung", async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const el = document.createElement("af-airplay-pair") as HTMLElement & Record<string, any>;
    el.hass = { callWS: async () => ({ apple_tv: false, paired: false }) };
    el.entity = "media_player.kueche_cast";
    document.body.appendChild(el);
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(el.shadowRoot!.textContent?.trim()).toBe("");
  });
});
