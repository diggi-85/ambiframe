/**
 * Sprechen am Display: eine Frage oder ein Befehl an den Sprachassistenten von Home Assistant, die Antwort als Text.
 * Je nach Gerät: die Spracheingabe der HA-App, das eigene Mikrofon (geben Browser nur über https frei) – sonst tippen,
 * oder diktieren über die Tastatur des Geräts. Was der Assistent darf, legt Home Assistant fest.
 */
import { css, html, LitElement, nothing } from "lit";
import { t } from "../i18n";
import { iconSvg } from "../icons";
import type { Hass, VoiceConfig } from "../types";
import { typeInto, type KeyEvent } from "./keys";
import { sheetStyles } from "./sheet-styles";

export const voiceWay = (hass: Hass | undefined): "app" | "mic" | "type" =>
  hass?.auth?.external?.config?.hasAssist
    ? "app"
    : window.isSecureContext && !!hass?.connection.socket && !!navigator.mediaDevices?.getUserMedia && typeof AudioWorkletNode !== "undefined"
      ? "mic"
      : "type";
/** Spracheingabe der HA-App öffnen – sie hört selbst zu und zeigt die Antwort */
export const appAssist = (hass: Hass, pipeline?: string): void =>
  hass.auth!.external!.fireMessage({ type: "assist/show", payload: { pipeline_id: pipeline ?? "preferred", start_listening: true } });

/* ───────── Mikrofon ───────── */

/** Sammelt je 2048 Werte als 16-Bit-Ton, dazu die Lautstärke für die Anzeige */
const WORKLET = `registerProcessor("af-mic", class extends AudioWorkletProcessor {
  constructor() { super(); this.pcm = new Int16Array(2048); this.n = 0; this.sum = 0; }
  process([[ch]]) {
    for (const x of ch ?? []) {
      this.sum += x * x;
      this.pcm[this.n++] = Math.max(-1, Math.min(1, x)) * 32767;
      if (this.n < 2048) continue;
      this.port.postMessage({ pcm: this.pcm, level: Math.sqrt(this.sum / 2048) });
      this.pcm = new Int16Array(2048); this.n = 0; this.sum = 0;
    }
    return true;
  }
});`;
interface Mic {
  rate: number;
  stop(): void;
}
const openMic = async (onData: (pcm: Int16Array<ArrayBuffer>, level: number) => void): Promise<Mic> => {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  const ctx = new AudioContext();
  const stop = (): void => {
    stream.getTracks().forEach((x) => x.stop());
    void ctx.close();
  };
  const url = URL.createObjectURL(new Blob([WORKLET], { type: "text/javascript" }));
  try {
    await ctx.audioWorklet.addModule(url);
    const node = new AudioWorkletNode(ctx, "af-mic");
    node.port.onmessage = (e: MessageEvent<{ pcm: Int16Array<ArrayBuffer>; level: number }>) => onData(e.data.pcm, e.data.level);
    ctx.createMediaStreamSource(stream).connect(node);
    await ctx.resume();
  } catch (err) {
    stop();
    throw err;
  } finally {
    URL.revokeObjectURL(url);
  }
  return { rate: ctx.sampleRate, stop };
};

/* ───────── Ansicht ───────── */

interface RunEvent {
  type: string;
  data?: {
    runner_data?: { stt_binary_handler_id?: number | null };
    stt_output?: { text?: string };
    intent_output?: { conversation_id?: string; continue_conversation?: boolean; response?: { speech?: { plain?: { speech?: string } } } };
    tts_output?: { url?: string };
    code?: string;
    message?: string;
  } | null;
}
type Stage = "listen" | "think" | "answer" | "type";

export class AfVoice extends LitElement {
  static properties = {
    hass: { attribute: false },
    voice: { attribute: false },
    portrait: { type: Boolean, reflect: true },
    stage: { state: true },
    heard: { state: true },
    answer: { state: true },
    note: { state: true },
    text: { state: true },
    native: { state: true },
  };

  hass?: Hass;
  voice: VoiceConfig = {};
  portrait = false;
  private stage: Stage = "type";
  /** Was gesagt oder getippt wurde */
  private heard = "";
  private answer = "";
  /** Hinweis oder Fehler */
  private note = "";
  private text = "";
  private native = false;

  /** Zählt die Durchläufe: Antworten eines abgebrochenen kommen nicht mehr an */
  private turn = 0;
  private unsub?: () => unknown;
  private mic?: Mic;
  /** Hierhin schickt HA den Ton; bis das bekannt ist, wartet er in der Schlange */
  private handler?: number;
  private queue: Int16Array<ArrayBuffer>[] = [];
  private conversation?: string;
  private follow = false;
  private idle?: number;

  connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener("pointerdown", this.touch);
    this.start();
  }
  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener("pointerdown", this.touch);
    this.stop();
  }

  private start = (): void => {
    if (voiceWay(this.hass) === "mic") void this.listen();
    else this.type(window.isSecureContext ? "" : t("Das Mikrofon gibt dieses Gerät nur über https frei. Tippe, oder diktiere mit der Tastatur deines Geräts."));
  };

  /** Alles beenden: Mikrofon aus, laufende Frage abbrechen */
  private stop(): void {
    this.turn++;
    this.micOff();
    void Promise.resolve(this.unsub?.()).catch(() => undefined);
    this.unsub = undefined;
    this.follow = false;
    clearTimeout(this.idle);
  }
  private micOff(): void {
    this.mic?.stop();
    this.mic = undefined;
    this.handler = undefined;
    this.queue = [];
  }
  private close = (): void => void this.dispatchEvent(new CustomEvent("af-voice-close", { bubbles: true, composed: true }));
  /** Von selbst zu: Was noch vorgelesen wird, läuft zu Ende */
  private fade = (): void => void this.dispatchEvent(new CustomEvent("af-voice-close", { detail: "idle", bubbles: true, composed: true }));

  /** Niemand da: Antwort so lange stehen lassen, wie man zum Lesen braucht */
  private touch = (): void => {
    clearTimeout(this.idle);
    if (this.stage === "listen" || this.stage === "think") this.idle = window.setTimeout(() => this.fail({ message: t("Keine Antwort") }), 45e3);
    else this.idle = window.setTimeout(this.fade, this.stage === "answer" ? Math.max(15e3, this.answer.length * 90) : 60e3);
  };
  private to(stage: Stage): void {
    this.stage = stage;
    this.touch();
  }

  private type(note = ""): void {
    this.stop();
    this.note = note;
    this.text = "";
    this.to("type");
  }

  private async listen(): Promise<void> {
    this.stop();
    const turn = this.turn;
    this.note = this.heard = "";
    this.to("listen");
    try {
      const mic = await openMic((pcm, level) => {
        this.renderRoot.querySelector<HTMLElement>(".orb")?.style.setProperty("--v", Math.min(1, level * 7).toFixed(2));
        this.handler === undefined ? this.queue.push(pcm) : this.send(this.handler, pcm);
      });
      if (turn !== this.turn) return mic.stop();
      this.mic = mic;
    } catch {
      if (turn === this.turn) this.type(t("Das Mikrofon ist gesperrt. Erlaube es im Browser, oder tippe deine Frage."));
      return;
    }
    this.run({ start_stage: "stt", input: { sample_rate: this.mic.rate } });
  }

  /** Ton an HA: ein Byte Empfänger, dann die Werte. Leer = fertig gesprochen */
  private send(handler: number, pcm: Int16Array<ArrayBuffer> = new Int16Array()): void {
    const bytes = new Uint8Array(1 + pcm.byteLength);
    bytes[0] = handler;
    bytes.set(new Uint8Array(pcm.buffer), 1);
    this.hass?.connection.socket?.send(bytes);
  }
  /** Selbst fertig, statt auf die Stille zu warten */
  private finish = (): void => {
    if (this.handler === undefined) return this.type();
    const handler = this.handler;
    this.micOff();
    this.send(handler);
    this.to("think");
  };

  private ask(text: string): void {
    this.stop();
    this.heard = text.trim();
    this.note = this.answer = "";
    this.to("think");
    this.run({ start_stage: "intent", input: { text: this.heard } });
  }

  private run(msg: Record<string, unknown>): void {
    const turn = this.turn;
    this.dispatchEvent(new CustomEvent("af-voice-run"));
    this.hass!.connection.subscribeMessage<RunEvent>(
      (e) => void (turn === this.turn && this.on(e)),
      {
        type: "assist_pipeline/run",
        end_stage: this.voice.speak ? "tts" : "intent",
        ...(this.voice.pipeline && { pipeline: this.voice.pipeline }),
        ...(this.conversation && { conversation_id: this.conversation }),
        ...msg,
      },
      { resubscribe: false },
    ).then(
      (unsub) => void (turn === this.turn ? (this.unsub = unsub) : unsub()),
      (err) => void (turn === this.turn && this.fail(err ?? {})),
    );
  }

  private on({ type, data }: RunEvent): void {
    switch (type) {
      case "run-start": {
        const handler = data?.runner_data?.stt_binary_handler_id;
        if (!this.mic || handler == null) return;
        this.handler = handler;
        this.queue.splice(0).forEach((pcm) => this.send(handler, pcm));
        return;
      }
      case "stt-vad-end":
      case "stt-end":
        this.micOff();
        this.heard = data?.stt_output?.text?.trim() ?? "";
        this.answer = "";
        return this.to("think");
      case "intent-end": {
        const out = data?.intent_output;
        this.conversation = out?.conversation_id;
        this.follow = !!out?.continue_conversation;
        this.answer = out?.response?.speech?.plain?.speech?.trim() || t("Erledigt");
        return this.to("answer");
      }
      case "tts-end":
        if (data?.tts_output?.url) this.dispatchEvent(new CustomEvent("af-voice-speak", { detail: data.tts_output.url, bubbles: true, composed: true }));
        return;
      case "error":
        // Steht die Antwort schon da, fehlte nur die Stimme
        return this.stage === "answer" ? undefined : this.fail(data ?? {});
      case "run-end":
        // Rückfrage („In welchem Zimmer?“): gleich weiter zuhören – liest das Display vor, hörte es sich nur selbst
        if (this.follow && !this.voice.speak && voiceWay(this.hass) === "mic") void this.listen();
    }
  }

  private fail({ code, message }: { code?: string; message?: string }): void {
    this.stop();
    this.answer = "";
    this.note =
      code === "stt-no-text-recognized"
        ? t("Das habe ich nicht verstanden.")
        : code === "unknown_command"
          ? t("In Home Assistant ist kein Sprachassistent eingerichtet.")
          : t("Fehlgeschlagen: {error}", { error: message || code || "?" });
    this.to("answer");
  }

  private onKeys = (e: Event): void => {
    const f = this.renderRoot.querySelector("input");
    this.touch();
    if (!f) return;
    if ((e as KeyEvent).detail.native) return void (this.native = true);
    this.text = typeInto(f, (e as KeyEvent).detail);
  };
  protected updated(changed: Map<string, unknown>): void {
    if (changed.has("native") && this.native) this.renderRoot.querySelector("input")?.focus();
  }

  private renderType() {
    return html`${this.note ? html`<p class="hint">${this.note}</p>` : nothing}
      <form
        @submit=${(e: Event) => {
          e.preventDefault();
          if (this.text.trim()) this.ask(this.text);
        }}
      >
        <div class="line">
          <input
            type="text"
            autocomplete="off"
            enterkeyhint="send"
            maxlength="300"
            inputmode=${this.native ? "text" : "none"}
            aria-label=${t("Deine Frage")}
            placeholder=${t("z. B. Mach das Licht im Flur aus")}
            .value=${this.text}
            @input=${(e: Event) => ((this.text = (e.target as HTMLInputElement).value), this.touch())}
          />
          <button type="submit" class="main" ?disabled=${!this.text.trim()}>${t("Fragen")}</button>
        </div>
        ${this.native ? html`<button type="button" class="chip" @click=${() => (this.native = false)}>${t("Tastatur am Display")}</button>` : html`<af-keys .start=${!this.text} @af-key=${this.onKeys}></af-keys>`}
      </form>`;
  }

  render() {
    const s = this.stage;
    const mic = voiceWay(this.hass) === "mic";
    const stay = (e: Event): void => e.stopPropagation();
    return html`<div class="scrim" @click=${(e: Event) => (e.stopPropagation(), this.close())}></div>
      <div class="panel ${s}" role="dialog" aria-label=${t("Sprechen")} @click=${stay}>
        <button class="x" aria-label=${t("Schließen")} @click=${this.close}>${iconSvg("close")}</button>
        ${s === "type"
          ? this.renderType()
          : html`<div class="talk">
              ${s === "answer" && !mic ? nothing : html`<button class="orb" aria-label=${s === "listen" ? t("Fertig") : t("Sprechen")} ?disabled=${s === "think"} @click=${s === "listen" ? this.finish : this.start}><i></i>${iconSvg("mic")}</button>`}
              <div class="words" role="status" aria-live="polite">
                ${this.heard ? html`<p class="heard">${this.heard}</p>` : nothing}
                ${this.answer ? html`<p class="answer">${this.answer}</p>` : this.note ? html`<p class="answer bad">${this.note}</p>` : nothing}
                ${s === "listen" ? html`<p class="${this.answer ? "hint" : "answer"}">${t("Ich höre zu …")}</p>` : s === "think" ? html`<p class="hint">${t("Einen Moment …")}</p>` : nothing}
              </div>
            </div>
            ${s === "think" ? nothing : html`<button class="chip" @click=${() => this.type()}>${iconSvg("keyboard")}${mic ? t("Lieber tippen") : t("Weiter fragen")}</button>`}`}
      </div>`;
  }

  static styles = [
    sheetStyles,
    css`
      :host {
        position: absolute;
        inset: 0;
        z-index: 39; /* Klingel und Alarm (40) bleiben darüber */
      }
      .scrim {
        position: absolute;
        inset: 0;
        background: color-mix(in srgb, var(--af-bg) 62%, transparent);
        animation: in 0.35s var(--af-ease, ease) backwards;
      }
      .panel {
        position: absolute;
        left: 50%;
        bottom: 40px;
        transform: translateX(-50%);
        width: min(900px, calc(100% - 60px));
        box-sizing: border-box;
        padding: 30px 32px;
        display: grid;
        gap: 18px;
        color: var(--af-ink);
        border: 1px solid var(--af-line);
        border-radius: min(var(--af-card-radius, 30px), 30px);
        background: linear-gradient(var(--af-panel), var(--af-panel)), var(--af-panel-base, var(--af-bg));
        box-shadow: var(--af-shadow);
        backdrop-filter: blur(28px) saturate(1.2);
        -webkit-backdrop-filter: blur(28px) saturate(1.2);
        animation: up 0.45s var(--af-ease, ease) backwards;
      }
      button.x {
        position: absolute;
        top: 14px;
        right: 14px;
        z-index: 1;
        min-width: 52px;
        min-height: 52px;
        border-color: transparent;
        background: none;
      }
      .talk {
        display: flex;
        align-items: center;
        gap: 32px;
        min-height: 150px;
        padding-right: 50px;
      }
      /* Mikrofon: der Kreis dahinter wächst mit der Stimme */
      button.orb {
        position: relative;
        flex: none;
        width: 112px;
        height: 112px;
        margin: 14px;
        border-radius: 50%;
        border-color: var(--af-accent);
        background: color-mix(in srgb, var(--af-accent) 20%, var(--af-bg));
      }
      .orb svg {
        position: relative;
        width: 46px;
        height: 46px;
      }
      .orb i {
        position: absolute;
        inset: 0;
        border-radius: 50%;
        background: color-mix(in srgb, var(--af-accent) 30%, transparent);
        opacity: 0;
      }
      .listen .orb i {
        opacity: 1;
        transform: scale(calc(1 + var(--v, 0) * 0.38));
        transition: transform 0.12s linear;
      }
      .orb:disabled {
        opacity: 1;
      }
      .think .orb i {
        animation: breathe 1.6s ease-in-out infinite;
      }
      .words {
        flex: 1;
        min-width: 0;
        max-height: 46vh;
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-width: none;
      }
      p {
        margin: 0;
        overflow-wrap: anywhere;
      }
      .heard {
        margin-bottom: 10px;
        font-size: calc(21px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .answer {
        font-family: var(--af-display, var(--af-sans));
        font-weight: var(--af-display-weight, 400);
        font-size: calc(34px * var(--af-fs, 1));
        line-height: 1.25;
        white-space: pre-line;
      }
      .bad {
        font-size: calc(26px * var(--af-fs, 1));
      }
      .hint {
        font-size: calc(20px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .answer + .hint {
        margin-top: 12px;
      }
      .type .hint {
        padding-right: 50px;
      }
      .panel > .chip {
        justify-self: start;
      }
      form .chip {
        justify-self: start;
      }
      form {
        display: grid;
        gap: 14px;
      }
      .type:not(:has(.hint)) .line {
        padding-right: 60px;
      }
      .line {
        display: flex;
        gap: 10px;
      }
      .line .main {
        flex: none;
        padding: 0 26px;
      }
      input::placeholder {
        color: var(--af-ink-3);
        opacity: 0.7;
      }
      :host([portrait]) .talk {
        flex-direction: column;
        text-align: center;
        padding: 20px 0 0;
      }
      :host([portrait]) .words {
        flex: none;
        width: 100%;
      }
      :host([portrait]) .panel > .chip {
        justify-self: center;
      }
      @keyframes in {
        from {
          opacity: 0;
        }
      }
      @keyframes up {
        from {
          opacity: 0;
          transform: translate(-50%, 24px);
        }
      }
      @keyframes breathe {
        50% {
          opacity: 1;
          transform: scale(1.16);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .panel,
        .scrim,
        .orb i {
          animation: none !important;
        }
      }
      @container style(--af-still: 1) {
        .panel,
        .scrim,
        .orb i {
          animation: none !important;
          transition: none !important;
        }
      }
    `,
  ];
}
customElements.get("af-voice") ?? customElements.define("af-voice", AfVoice);
