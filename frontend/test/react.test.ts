// @vitest-environment happy-dom
// Bewegung: Stimmung „Bühne“, Kachel reagiert auf Geräte
import { html } from "lit";
import { describe, expect, it, vi } from "vitest";
import { motionOf, motionVars } from "../src/styles";
import { AfWidget } from "../src/widgets/base";

class AfReactTest extends AfWidget {
  protected watched() {
    return ["binary_sensor.tuer"];
  }
  render() {
    return html`<span>${this.hass?.states["binary_sensor.tuer"]?.state}</span>`;
  }
}
customElements.define("af-react-test", AfReactTest);

describe("Bühne, Kachel reagiert, Ruhe-Atmen", () => {
  const hass = (state: string) => ({ states: { "binary_sensor.tuer": { entity_id: "binary_sensor.tuer", state, attributes: {}, last_changed: "", last_updated: "" } } }) as never;
  const mount = async (still = false, react: "pulse" | "off" = "pulse") => {
    const cell = document.createElement("div");
    const animate = vi.fn();
    (cell as unknown as { animate: unknown }).animate = animate;
    const w = document.createElement("af-react-test") as AfReactTest;
    w.ctx = { still, motion: motionOf({ motion: { react } }) } as never;
    w.hass = hass("off");
    cell.append(w);
    document.body.append(cell);
    await w.updateComplete;
    return { w, animate, cell };
  };
  it("Tür geht auf: die Kachel pulsiert, geht sie zu: sie hüpft einmal", async () => {
    const { w, animate, cell } = await mount();
    w.hass = hass("on");
    await w.updateComplete;
    expect(animate).toHaveBeenCalledTimes(1);
    expect(JSON.stringify(animate.mock.calls[0][0])).toContain("scale");
    w.hass = hass("off");
    await w.updateComplete;
    expect(JSON.stringify(animate.mock.calls[1][0])).toContain("translateY");
    cell.remove();
  });
  it("still, aus oder unbekannt: keine Reaktion", async () => {
    for (const [still, react] of [[true, "pulse"], [false, "off"]] as const) {
      const { w, animate, cell } = await mount(still, react);
      w.hass = hass("on");
      await w.updateComplete;
      w.hass = hass("unavailable");
      await w.updateComplete;
      expect(animate).not.toHaveBeenCalled();
      cell.remove();
    }
  });
  it("Bühne: Karten steigen von weit unten auf und starten kleiner", () => {
    const v = motionVars(motionOf({ motion: { strength: "stage" } }));
    expect(v["--af-rise"]).toBe("64px");
    expect(v["--af-card-scale"]).toBe("0.84");
    expect(motionOf(undefined)).toMatchObject({ react: "off", idle: "live" });
  });
});

describe("Leises Leben", () => {
  it("Motiv des Stils im Hintergrund – nicht nachts, still, auf Fotos oder ausgeschaltet", async () => {
    await import("../src/display/page");
    const life = async (page: object, ctx: { still?: boolean; chart?: string } = {}, motion?: object) => {
      const p = document.createElement("af-page") as HTMLElement & { ctx: unknown; page: unknown; updateComplete: Promise<unknown> };
      p.ctx = { theme: "japandi", config: { design: { motion, chart_motion: ctx.chart } }, ...ctx };
      p.page = { id: "a", name: "A", widgets: [], ...page };
      document.body.append(p);
      await p.updateComplete;
      const found = p.shadowRoot!.querySelector(".life")?.classList.contains("window") ?? false;
      p.remove();
      return found;
    };
    expect(await life({})).toBe(true);
    expect(await life({ palette: "night" })).toBe(false);
    expect(await life({ background: { type: "photo" } })).toBe(false);
    expect(await life({}, { still: true })).toBe(false);
    expect(await life({}, {}, { idle: "off" })).toBe(false);
    expect(await life({}, { chart: "off" })).toBe(false);
    expect(await life({ motion: { style: "soft" } }, { chart: "off" })).toBe(true);
    expect(await life({ motion: { idle: "off" } })).toBe(false);
  });
});

describe("Ruhe-Atmen", () => {
  it("steht die Seite 90 s, atmen die Kacheln – nicht bei still", async () => {
    await import("../src/display/page");
    vi.useFakeTimers();
    for (const still of [false, true]) {
      const p = document.createElement("af-page") as HTMLElement & { ctx: unknown; page: unknown; updateComplete: Promise<unknown> };
      p.ctx = { still, config: { design: { motion: { idle: "breathe" } } } };
      p.page = { id: "a", name: "A", widgets: [] };
      document.body.append(p);
      await p.updateComplete;
      vi.advanceTimersByTime(89e3);
      expect(p.hasAttribute("breathe")).toBe(false);
      vi.advanceTimersByTime(2e3);
      expect(p.hasAttribute("breathe")).toBe(!still);
      p.remove();
    }
    vi.useRealTimers();
  });
});
