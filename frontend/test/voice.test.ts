// @vitest-environment happy-dom
// Sprechen am Display: wer darf, welcher Weg, Ablauf mit dem Sprachassistenten von HA – und dass das Mikrofon wieder ausgeht
import { afterEach, describe, expect, it, vi } from "vitest";
import "./focus-shim";
import "../src/display/display";
import { appAssist, voiceWay, type AfVoice } from "../src/display/voice";
import type { AmbiframeConfig, DisplayConfig, Hass } from "../src/types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type El = HTMLElement & Record<string, any>;
type Send = (type: string, data?: unknown) => void;

const runs: Record<string, unknown>[] = [];
let emit: Send = () => undefined;
const unsub = vi.fn();
const hassWith = (extra: Record<string, unknown> = {}): Hass =>
  ({
    states: {},
    language: "de",
    connection: {
      subscribeMessage: async (cb: (e: unknown) => void, msg: Record<string, unknown>) => {
        if (msg.type !== "assist_pipeline/run") return () => undefined;
        runs.push(msg);
        emit = (type, data) => cb({ type, data });
        return unsub;
      },
    },
    callWS: async () => [],
    callService: async () => undefined,
    ...extra,
  }) as unknown as Hass;

async function display(d: Partial<DisplayConfig>, hass = hassWith()): Promise<El> {
  const el = document.createElement("af-display") as El;
  el.setAttribute("display-id", "test");
  el.config = {
    version: 1,
    design: { theme: "signature", evening: "off", mode: "dark" },
    photos: { folder: "", bing: false, credit: false },
    pages: [{ id: "start", name: "Start", duration: 30, background: { type: "none" }, palette: "normal", show_if: [], widgets: [] }],
    displays: [{ id: "test", name: "Test", playlist: [{ page: "start" }], night: {}, control: { enabled: true, dashboard: "/", idle: 60 }, events: "all", ...d }],
    events: [],
  } as unknown as AmbiframeConfig;
  el.hass = hass;
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}
const talk = (el: El) => el.shadowRoot!.querySelector<HTMLElement>(".nav.talk");
const ON = { touch: "control", voice: { enabled: true } } as const;

async function view(voice = {}): Promise<El> {
  const el = document.createElement("af-voice") as AfVoice as unknown as El;
  el.hass = hassWith();
  el.voice = voice;
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}
const text = (el: El) => el.shadowRoot!.querySelector(".words")?.textContent?.replace(/\s+/g, " ").trim();
const typed = async (el: El, q: string): Promise<void> => {
  const f = el.shadowRoot!.querySelector("input")!;
  f.value = q;
  f.dispatchEvent(new Event("input"));
  await el.updateComplete;
  el.shadowRoot!.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
  await el.updateComplete;
};

afterEach(() => {
  document.body.innerHTML = "";
  runs.length = 0;
  unsub.mockClear();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("Seiten per Sprache", () => {
  it("sagt Home Assistant vor jeder Frage, welches Display gemeint ist – nur, wenn es eingeschaltet ist", async () => {
    const el = await display(ON);
    const asked: unknown[] = [];
    el.hass = { ...el.hass, callWS: async (msg: unknown) => void asked.push(msg) };
    const ask = async () => {
      asked.length = 0;
      el.openVoice();
      await el.updateComplete;
      const voice = el.shadowRoot!.querySelector("af-voice") as El;
      await voice.updateComplete;
      await typed(voice, "Zeig mir das Wetter");
      return asked.filter((m) => (m as { type: string }).type === "ambiframe/display/listening");
    };
    expect(await ask()).toEqual([]);
    el.endVoice();
    await el.updateComplete;
    el.config = { ...el.config, voice_pages: true };
    expect(await ask()).toEqual([{ type: "ambiframe/display/listening", display_id: "test" }]);
    // die Seite kommt: Das Fenster zum Sprechen macht Platz
    el.showPage("start");
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector("af-voice")).not.toBeNull();
    el.showPage("start", true);
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector("af-voice")).toBeNull();
  });
});

describe("Sprechen: wer darf", () => {
  it("ab Werk aus, nur auf Displays zum Bedienen", async () => {
    expect(talk(await display({ touch: "control" }))).toBeNull();
    expect(talk(await display({ touch: "details", voice: { enabled: true } }))).toBeNull();
    expect(talk(await display(ON))).not.toBeNull();
    expect(talk(await display({ touch: "control", voice: { enabled: true, button: false } }))).toBeNull();
  });
  it("nicht für Gäste und Kinder; ein offenes Gespräch endet", async () => {
    const el = await display(ON);
    talk(el)!.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector("af-voice")).not.toBeNull();
    el.setKids(true);
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector("af-voice")).toBeNull();
    expect(talk(el)).toBeNull();
    el.setKids(false);
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector("af-voice")).toBeNull();
    expect(talk(el)).not.toBeNull();
  });
});

describe("Sprechen: vorlesen", () => {
  it("ein Tipp ins Sprechen-Fenster zählt auch, wenn dahinter gerade etwas gewechselt hat", async () => {
    const el = await display({ touch: "control", voice: { enabled: true } } as Partial<DisplayConfig>);
    el.openVoice();
    await el.updateComplete;
    el.changedAt = Date.now();
    const voice = el.shadowRoot!.querySelector("af-voice")!;
    const seen = vi.fn();
    voice.addEventListener("click", seen);
    (voice as HTMLElement).click();
    expect(seen).toHaveBeenCalledOnce();
  });

  it("so laut wie die anderen Töne des Displays, nie wenn es stumm ist; Schließen beendet es", async () => {
    const fully = { playSound: vi.fn(), stopSound: vi.fn(), setAudioVolume: vi.fn() };
    vi.stubGlobal("fully", fully);
    const el = await display({ touch: "control", voice: { enabled: true, speak: true }, sound: { volume: 50 } } as Partial<DisplayConfig>);
    const say = async () => {
      el.openVoice();
      await el.updateComplete;
      el.shadowRoot!.querySelector("af-voice")!.dispatchEvent(new CustomEvent("af-voice-speak", { detail: "/api/tts/a.mp3" }));
      await new Promise((r) => setTimeout(r, 0));
    };
    await say();
    expect(fully.setAudioVolume.mock.calls[0][0]).toBe(35);
    expect(fully.playSound.mock.calls[0][0]).toContain("/api/tts/a.mp3");
    el.shadowRoot!.querySelector("af-voice")!.dispatchEvent(new CustomEvent("af-voice-close"));
    await el.updateComplete;
    expect(fully.stopSound).toHaveBeenCalledOnce();
    expect(el.shadowRoot!.querySelector("af-voice")).toBeNull();
    // Geht das Fenster von selbst zu, wird zu Ende gelesen
    await say();
    el.shadowRoot!.querySelector("af-voice")!.dispatchEvent(new CustomEvent("af-voice-close", { detail: "idle" }));
    await el.updateComplete;
    expect(fully.stopSound).toHaveBeenCalledOnce();
    expect(el.shadowRoot!.querySelector("af-voice")).toBeNull();
    el.muteUntil = Date.now() + 1e6;
    await say();
    expect(fully.playSound).toHaveBeenCalledTimes(2);
  });
});

describe("Sprechen: der Weg", () => {
  it("HA-App: deren Spracheingabe, mit dem gewählten Assistenten", async () => {
    const fireMessage = vi.fn();
    const hass = hassWith({ auth: { external: { config: { hasAssist: true }, fireMessage } } });
    expect(voiceWay(hass)).toBe("app");
    const el = await display({ touch: "control", voice: { enabled: true, pipeline: "abc" } }, hass);
    talk(el)!.click();
    await el.updateComplete;
    expect(fireMessage).toHaveBeenCalledWith({ type: "assist/show", payload: { pipeline_id: "abc", start_listening: true } });
    expect(el.shadowRoot!.querySelector("af-voice")).toBeNull();
    appAssist(hass);
    expect(fireMessage).toHaveBeenLastCalledWith({ type: "assist/show", payload: { pipeline_id: "preferred", start_listening: true } });
  });
  it("ohne https kein Mikrofon: tippen", () => {
    vi.stubGlobal("isSecureContext", false);
    expect(voiceWay(hassWith())).toBe("type");
  });
});

describe("Sprechen: der Ablauf", () => {
  it("getippte Frage geht mit dem gewählten Assistenten an HA, die Antwort steht da, das Gespräch geht weiter", async () => {
    const el = await view({ pipeline: "abc" });
    await typed(el, " Wie warm ist es? ");
    expect(runs[0]).toEqual({ type: "assist_pipeline/run", start_stage: "intent", end_stage: "intent", pipeline: "abc", input: { text: "Wie warm ist es?" } });
    emit("intent-end", { intent_output: { conversation_id: "c1", response: { speech: { plain: { speech: "18 Grad." } } } } });
    await el.updateComplete;
    expect(text(el)).toBe("Wie warm ist es? 18 Grad.");
    el.shadowRoot!.querySelector<HTMLElement>(".panel > .chip")!.click();
    await el.updateComplete;
    await typed(el, "Und morgen?");
    expect(runs[1]).toMatchObject({ conversation_id: "c1", input: { text: "Und morgen?" } });
  });
  it("vorlesen nur auf Wunsch; fehlt die Stimme, bleibt die Antwort stehen", async () => {
    const el = await view({ speak: true });
    const speak = vi.fn();
    el.addEventListener("af-voice-speak", (e) => speak((e as CustomEvent).detail));
    await typed(el, "Hallo");
    expect(runs[0].end_stage).toBe("tts");
    emit("intent-end", { intent_output: { response: { speech: { plain: { speech: "Hallo!" } } } } });
    emit("tts-end", { tts_output: { url: "/api/tts/a.mp3" } });
    expect(speak).toHaveBeenCalledWith("/api/tts/a.mp3");
    emit("error", { code: "tts-failed", message: "x" });
    await el.updateComplete;
    expect(text(el)).toBe("Hallo Hallo!");
  });
  it("Fehler stehen da, späte Antworten eines abgebrochenen Laufs nicht", async () => {
    const el = await view();
    await typed(el, "Hallo");
    const late = emit;
    emit("error", { code: "intent-failed", message: "kaputt" });
    await el.updateComplete;
    expect(text(el)).toBe("Hallo Fehlgeschlagen: kaputt");
    late("intent-end", { intent_output: { response: { speech: { plain: { speech: "zu spät" } } } } });
    await el.updateComplete;
    expect(text(el)).not.toContain("zu spät");
  });
  it("Schließen beendet den Lauf; niemand da: schließt nach der Lesezeit von selbst", async () => {
    vi.useFakeTimers();
    const el = await view();
    const close = vi.fn();
    el.addEventListener("af-voice-close", close);
    await typed(el, "Hallo");
    emit("intent-end", { intent_output: { response: {} } });
    await el.updateComplete;
    expect(text(el)).toBe("Hallo Erledigt");
    vi.advanceTimersByTime(14e3);
    expect(close).not.toHaveBeenCalled();
    vi.advanceTimersByTime(2e3);
    expect(close).toHaveBeenCalledOnce();
    expect(close.mock.calls[0][0].detail).toBe("idle");
    el.remove();
    expect(unsub).toHaveBeenCalled();
  });
});

describe("Sprechen: Mikrofon", () => {
  const sent: Uint8Array[] = [];
  const stopTrack = vi.fn();
  let port: { onmessage?: (e: unknown) => void } = {};
  const withMic = (allow = true): Hass => {
    sent.length = 0;
    stopTrack.mockClear();
    port = {};
    vi.stubGlobal("isSecureContext", true);
    vi.stubGlobal("AudioWorkletNode", class { port = port; });
    vi.stubGlobal("AudioContext", class {
      sampleRate = 48000;
      audioWorklet = { addModule: async () => undefined };
      createMediaStreamSource = () => ({ connect: () => undefined });
      resume = async () => undefined;
      close = async () => undefined;
    });
    const getUserMedia = allow ? async () => ({ getTracks: () => [{ stop: stopTrack }] }) : async () => Promise.reject(new Error("NotAllowedError"));
    vi.stubGlobal("navigator", Object.assign(Object.create(navigator), { mediaDevices: { getUserMedia } }));
    const hass = hassWith();
    (hass.connection as { socket?: unknown }).socket = { send: (b: Uint8Array) => sent.push(b) };
    return hass;
  };
  const listen = async (allow = true, voice = {}): Promise<El> => {
    const el = document.createElement("af-voice") as unknown as El;
    el.hass = withMic(allow);
    el.voice = voice;
    document.body.appendChild(el);
    await new Promise((r) => setTimeout(r, 5));
    await el.updateComplete;
    return el;
  };
  const say = (...pcm: number[]) => port.onmessage!({ data: { pcm: new Int16Array(pcm), level: 0.1 } });

  it("Ton geht mit der Empfänger-Nummer an HA, auch der Anfang vor deren Bescheid; danach ist das Mikrofon aus", async () => {
    const el = await listen();
    expect(runs[0]).toEqual({ type: "assist_pipeline/run", start_stage: "stt", end_stage: "intent", input: { sample_rate: 48000 } });
    say(1, 2);
    expect(sent).toHaveLength(0);
    emit("run-start", { runner_data: { stt_binary_handler_id: 7 } });
    say(3);
    expect(sent.map((b) => [...b])).toEqual([[7, 1, 0, 2, 0], [7, 3, 0]]);
    el.shadowRoot!.querySelector<HTMLElement>(".orb")!.click();
    expect([...sent.at(-1)!]).toEqual([7]);
    expect(stopTrack).toHaveBeenCalled();
    emit("stt-end", { stt_output: { text: "Licht an" } });
    emit("intent-end", { intent_output: { response: { speech: { plain: { speech: "Erledigt." } } } } });
    await el.updateComplete;
    expect(text(el)).toBe("Licht an Erledigt.");
  });
  it("Schließen beim Zuhören gibt das Mikrofon frei", async () => {
    const el = await listen();
    el.remove();
    expect(stopTrack).toHaveBeenCalled();
  });
  it("Rückfrage: hört gleich weiter zu – außer es liest vor", async () => {
    const ask = { intent_output: { conversation_id: "c", continue_conversation: true, response: { speech: { plain: { speech: "Wo?" } } } } };
    await listen();
    emit("intent-end", ask);
    emit("run-end");
    await new Promise((r) => setTimeout(r, 5));
    expect(runs).toHaveLength(2);
    expect(runs[1].conversation_id).toBe("c");
    document.body.innerHTML = "";
    runs.length = 0;
    await listen(true, { speak: true });
    emit("intent-end", ask);
    emit("run-end");
    await new Promise((r) => setTimeout(r, 5));
    expect(runs).toHaveLength(1);
  });
  it("gesperrt: tippen, mit Hinweis", async () => {
    const el = await listen(false);
    expect(el.shadowRoot!.querySelector("input")).not.toBeNull();
    expect(el.shadowRoot!.querySelector(".hint")!.textContent).toContain("Mikrofon ist gesperrt");
    expect(runs).toHaveLength(0);
  });
});
