// @vitest-environment happy-dom
// Kamera ohne Bild: ruhiger Platzhalter (kleines Kamera-Zeichen) statt großem Logo – mit Standbild das Standbild
import { describe, expect, it, vi } from "vitest";
import { AfCameraView } from "../src/widgets/media";

const mount = async (poster?: string) => {
  const v = document.createElement("af-camera-view") as AfCameraView;
  v.entity = "camera.tuer"; // kein hass: noch kein Bild
  v.osd = "DEMO · TÜR";
  if (poster !== undefined) v.poster = poster;
  document.body.append(v);
  await v.updateComplete;
  return v.shadowRoot!;
};

describe("Kamera-Platzhalter", () => {
  it("ohne Standbild: dunkle Fläche mit kleinem Kamera-Zeichen, kein Ambiframe-Logo", async () => {
    const root = await mount("");
    expect(root.querySelector(".ph svg.ic")).not.toBeNull();
    expect(root.querySelector("img")).toBeNull();
    const css = AfCameraView.styles.toString();
    expect(css).not.toContain("data:image/svg+xml");
    expect(css).not.toMatch(/\.ph::before/);
  });

  it("mit Standbild: zeigt das Standbild statt des Platzhalters", async () => {
    const root = await mount("/api/image/tuer.jpg");
    expect(root.querySelector("img.poster")?.getAttribute("src")).toBe("/api/image/tuer.jpg");
    expect(root.querySelector(".ph")).toBeNull();
  });
});

describe("Klingel: Video hat Vorrang, bis dahin fortlaufende Standbilder", () => {
  it("holt jede Sekunde ein Bild, hört auf, sobald das Video läuft, und versucht ein hängendes Video neu", async () => {
    if (!customElements.get("ha-camera-stream")) customElements.define("ha-camera-stream", class extends HTMLElement {});
    vi.useFakeTimers();
    let n = 0;
    const callWS = vi.fn(async () => ({ image: `data:image/jpeg;base64,${++n}` }));
    const v = document.createElement("af-camera-view") as AfCameraView;
    v.entity = "camera.tuer";
    v.fallback = "shared";
    v.poster = "";
    v.hass = { states: { "camera.tuer": { entity_id: "camera.tuer", state: "idle", attributes: {} } }, callWS } as unknown as AfCameraView["hass"];
    document.body.append(v);
    await vi.advanceTimersByTimeAsync(2500);
    const poster = () => v.shadowRoot!.querySelector("img.poster")?.getAttribute("src");
    const player = () => v.shadowRoot!.querySelector("ha-camera-stream")!;
    expect(callWS).toHaveBeenCalledWith({ type: "ambiframe/still", entity: "camera.tuer" });
    expect(n).toBe(3);
    expect(poster()).toBe("data:image/jpeg;base64,3");
    const first = player();
    await vi.advanceTimersByTimeAsync(16e3);
    expect(player()).not.toBe(first); // hängt: neuer Versuch, die Standbilder laufen weiter
    const video = document.createElement("video");
    Object.defineProperty(video, "readyState", { value: 4 });
    player().append(video);
    await vi.advanceTimersByTimeAsync(1100);
    expect(v.hasAttribute("streaming")).toBe(true);
    const done = n;
    await vi.advanceTimersByTimeAsync(5000);
    expect(n).toBe(done);
    v.remove();
    await vi.advanceTimersByTimeAsync(3000);
    expect(n).toBe(done);
    vi.useRealTimers();
  });
});
