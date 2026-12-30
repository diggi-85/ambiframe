// Läuft gerade: kompakte Kachel und die großen Cover-Ansichten (Seite, Vollbild beim Liedwechsel, Großansicht)
import { t } from "../i18n";
import { css, html, nothing } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { preload } from "../data";
import { anyIcon, iconSvg } from "../icons";
import { nextIsSure, nextTrack, type NextTrack } from "../next-track";
import { widgetStyles } from "../styles";
import type { HassEntity } from "../types";
import { cssUrl, stateOf } from "../util";
import { AfTickingWidget, define, type BigView } from "./base";
import { musicBars, vinyl } from "./scenes";

/** Große Darstellungen; alles andere ist die kompakte Kachel */
const BIG = ["side", "full", "blend", "vinyl", "stage", "stage_blend"];

/** „Erst kurz vor Schluss“: ab so vielen Sekunden Rest steht der nächste Titel da */
const SOON_S = 30;

/** Abgelaufene Wiedergabezeit eines Players in Sekunden (läuft zwischen den Meldungen von HA selbst weiter) */
const mediaPosition = (s: HassEntity): number | undefined => {
  let pos = Number(s.attributes.media_position);
  if (!Number.isFinite(pos)) return undefined;
  const at = s.attributes.media_position_updated_at as string | undefined;
  if (s.state === "playing" && at) pos += (Date.now() - new Date(at).getTime()) / 1000;
  return pos;
};

const mmss = (secs: number): string => {
  const v = Math.max(0, Math.round(secs));
  const h = Math.floor(v / 3600);
  const m = Math.floor((v % 3600) / 60);
  const sec = String(v % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`;
};

/**
 * Medien. Optionen: entities [media_player], label, show_paused (bool), variant (fehlt = kompakt, side = Cover links,
 * full = Cover in der Mitte, blend = Cover fließt in den Hintergrund, vinyl = Schallplatte, stage = nächstes Cover
 * dahinter, stage_blend = stage, ohne nächstes Cover blend), next (fehlt = nächster Titel, wenn bekannt; end = erst kurz vor Schluss; off), progress (false = ohne
 * Fortschritt). Zeigt den ersten Player, der spielt.
 */
class AfMedia extends AfTickingWidget {
  static styles = [
    widgetStyles,
    css`
      .label {
        margin-bottom: 14px;
      }
      .grow {
        flex: 1;
        min-width: 0;
      }
      .wrap {
        display: flex;
        gap: 22px;
        align-items: center;
      }
      .cover {
        width: 120px;
        height: 120px;
        border-radius: 18px;
        flex: none;
        background: var(--af-surface) center / cover;
        border: 1px solid var(--af-line);
        display: grid;
        place-items: center;
        font-size: 44px;
        color: var(--af-accent-text);
      }
      .title {
        font-size: 30px;
        line-height: 1.15;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        /* Platz für Unterlängen: sonst schneidet overflow das „g“ ab */
        padding-bottom: 0.14em;
        margin-bottom: -0.14em;
      }
      .artist {
        font-size: calc(19px * var(--af-fs, 1));
        color: var(--af-ink-2);
        margin-top: 6px;
      }
      .where {
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 10px;
        display: flex;
        gap: 8px;
        align-items: center;
      }
      .sc-bars {
        color: var(--af-accent);
        flex: none;
      }
      .label .sc-bars {
        font-size: 1.25em;
        margin-right: 0.5em;
        vertical-align: -0.18em;
      }

      /* ── Große Ansichten: alle Maße nach der Kachel, quer nebeneinander, hochkant untereinander ── */
      :host([big]) {
        display: block;
        height: 100%;
        container-type: size;
      }
      .big {
        position: relative;
        height: 100%;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: 5.5cqw;
        padding: 0 2.5cqw;
        --size: min(82cqh, 43cqw);
        /* so weit schauen Schallplatte oder nächstes Cover rechts hervor */
        --peek: 0;
      }
      .art {
        position: relative;
        width: var(--size);
        aspect-ratio: 1;
        flex: none;
        margin-right: calc(var(--size) * var(--peek));
      }
      .pic {
        position: absolute;
        inset: 0;
        border-radius: var(--af-cover-radius, var(--af-card-radius, 26px));
        background: var(--af-surface) center / cover;
        box-shadow: 0 30px 80px rgba(0, 0, 0, 0.42);
        display: grid;
        place-items: center;
        color: var(--af-accent-text);
      }
      .text {
        position: relative;
        flex: 1;
        min-width: 0;
      }
      .big .label {
        margin-bottom: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .big .title {
        font-size: calc(clamp(32px, min(10cqh, 5.4cqw), 92px) * var(--af-fs, 1));
        line-height: 1.08;
        margin-top: 0.28em;
        -webkit-line-clamp: 3;
        text-wrap: balance;
      }
      .big .artist {
        font-size: calc(clamp(20px, min(4.8cqh, 2.8cqw), 42px) * var(--af-fs, 1));
        margin-top: 0.5em;
      }
      .album {
        font-size: calc(clamp(17px, min(3.2cqh, 1.9cqw), 28px) * var(--af-fs, 1));
        color: var(--af-ink-3);
        margin-top: 0.35em;
      }
      .prog {
        margin-top: calc(5cqh * var(--af-dense, 1));
        max-width: 640px;
      }
      .bar {
        height: 4px;
        border-radius: 2px;
        background: var(--af-line);
        overflow: hidden;
      }
      .bar i {
        display: block;
        height: 100%;
        background: var(--af-accent);
        transform-origin: left;
        transition: transform 1s linear;
      }
      .times {
        display: flex;
        justify-content: space-between;
        margin-top: 10px;
        font-size: calc(18px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
      .next {
        display: inline-flex;
        align-items: center;
        gap: 16px;
        max-width: 100%;
        margin-top: calc(4.5cqh * var(--af-dense, 1));
        text-align: left;
      }
      .next i {
        width: 60px;
        height: 60px;
        flex: none;
        border-radius: min(var(--af-cover-radius, var(--af-card-radius, 12px)), 12px);
        background: var(--af-surface) center / cover;
        display: grid;
        place-items: center;
        font-size: 24px;
        color: var(--af-ink-3);
      }
      .next div {
        min-width: 0;
      }
      .next small {
        display: block;
        font-size: calc(16px * var(--af-fs, 1));
        color: var(--af-ink-3);
      }
      .next span {
        display: block;
        font-size: calc(21px * var(--af-fs, 1));
        line-height: 1.3;
        color: var(--af-ink-2);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* Cover in der Mitte, alles zentriert */
      .full {
        --size: min(51cqh, 80cqw);
        flex-direction: column;
        justify-content: center;
        text-align: center;
        gap: 4.5cqh;
      }
      .glow {
        position: absolute;
        inset: 0;
        background: center / cover;
        filter: blur(70px) saturate(1.3);
        opacity: 0.35;
        transform: scale(1.02) translateY(10px);
      }
      .full .text {
        flex: none;
        width: min(100%, 900px);
      }
      .full .title {
        font-size: calc(clamp(30px, min(7.6cqh, 7cqw), 72px) * var(--af-fs, 1));
        margin-top: 0.2em;
        -webkit-line-clamp: 2;
      }
      .full .artist {
        font-size: calc(clamp(20px, min(4cqh, 4cqw), 36px) * var(--af-fs, 1));
        margin-top: 0.3em;
      }
      .full .prog {
        width: min(100%, 560px);
        margin: calc(2.6cqh * var(--af-dense, 1)) auto 0;
      }
      .full .next {
        margin-top: calc(2.4cqh * var(--af-dense, 1));
      }

      /* Cover ohne Kante: läuft nach allen Seiten weich in den Hintergrund aus */
      .blend .art {
        position: absolute;
        inset: 0 0 0 auto;
        width: min(112cqh, 68cqw);
        height: 100%;
        aspect-ratio: auto;
      }
      .blend .pic {
        border-radius: 0;
        box-shadow: none;
        -webkit-mask: radial-gradient(closest-side, #000 50%, rgba(0, 0, 0, 0.5) 76%, transparent);
        mask: radial-gradient(closest-side, #000 50%, rgba(0, 0, 0, 0.5) 76%, transparent);
      }
      .blend .glow {
        opacity: 0.55;
        transform: none;
      }
      .blend .text {
        flex: none;
        width: min(52cqw, 780px);
      }
      .blend .prog {
        max-width: 34cqw;
      }

      /* Schallplatte: gleitet aus der Hülle, das Etikett trägt das Cover */
      .vinyl {
        --size: min(76cqh, 34cqw);
        --peek: 0.48;
      }
      .disc {
        position: absolute;
        inset: 2.5%;
        border-radius: 50%;
        background:
          conic-gradient(from 25deg, transparent 0 8%, rgba(255, 255, 255, 0.13) 13%, transparent 19% 50%, rgba(255, 255, 255, 0.1) 62%, transparent 69%),
          repeating-radial-gradient(circle, #17181b 0 2px, #0f1012 2px 4px);
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
        transform: translateX(8%);
        transition: transform 1.6s var(--af-ease, ease);
      }
      .playing .disc {
        transform: translateX(50%);
      }
      .hub {
        position: absolute;
        inset: 32%;
        border-radius: 50%;
        background: var(--af-accent) center / cover;
        box-shadow: 0 0 0 5px #0f1012;
      }
      .hub::after {
        content: "";
        position: absolute;
        inset: 46%;
        border-radius: 50%;
        background: #0f1012;
      }

      /* Bühne: Das nächste Cover wartet hinter dem laufenden und rückt beim Liedwechsel vor */
      .stage:not(.alone) {
        --size: min(78cqh, 38cqw);
        --peek: 0.32;
      }
      .behind {
        position: absolute;
        inset: 0;
        border-radius: var(--af-cover-radius, var(--af-card-radius, 26px));
        background: var(--af-surface) center / cover;
        transform: translateX(44%) scale(0.76);
        filter: brightness(0.6) saturate(0.85);
      }

      @container (aspect-ratio < 1) {
        .big {
          flex-direction: column;
          justify-content: center;
          align-items: stretch;
          gap: 4.5cqh;
          --size: min(95cqw, 54cqh);
        }
        .art {
          align-self: flex-start;
        }
        .text {
          flex: none;
        }
        .big .title {
          font-size: calc(clamp(32px, min(6.4cqh, 8.4cqw), 92px) * var(--af-fs, 1));
        }
        .big .artist {
          font-size: calc(clamp(20px, min(3.4cqh, 4.6cqw), 42px) * var(--af-fs, 1));
        }
        .album {
          font-size: calc(clamp(17px, min(2.4cqh, 3.2cqw), 28px) * var(--af-fs, 1));
        }
        .big .prog {
          max-width: none;
          margin-top: calc(3cqh * var(--af-dense, 1));
        }
        .next {
          margin-top: calc(3cqh * var(--af-dense, 1));
        }
        .full {
          align-items: center;
          --size: min(84cqw, 52cqh);
        }
        .full .art {
          align-self: center;
        }
        .vinyl {
          --size: min(58cqw, 44cqh);
        }
        .stage:not(.alone) {
          --size: min(66cqw, 46cqh);
        }
        .blend {
          justify-content: flex-end;
          padding-bottom: 3cqh;
        }
        .blend .art {
          inset: 0 0 auto;
          width: 100%;
          height: min(108cqw, 62cqh);
        }
        .blend .text {
          width: 100%;
        }
      }

      /* Kleine Kachel: Titel, Interpret und Balken reichen */
      @container (max-height: 400px) {
        .album,
        .times,
        .full .next {
          display: none;
        }
        .full {
          --size: min(44cqh, 80cqw);
        }
      }

      /* ── Bewegung: nur wo sich Kacheln bewegen dürfen (nicht nachts, auf E-Ink, im Standbild) ── */
      @media (prefers-reduced-motion: no-preference) {
        :host([lively]) .pic {
          animation: cover-in 1.1s var(--af-ease, ease) backwards;
        }
        :host([lively]) .pic.gone {
          animation: cover-out 1.1s var(--af-ease, ease) both;
        }
        :host([lively]) .stage:not(.alone) .pic:not(.gone) {
          animation: step-up 1.3s var(--af-ease, ease) backwards;
        }
        :host([lively]) .stage .pic.gone {
          animation-name: step-off;
        }
        :host([lively]) .behind {
          animation: wait-in 1.2s var(--af-ease, ease) 0.5s backwards;
        }
        :host([lively]) .playing .disc {
          animation: disc-out 1.8s var(--af-ease, ease) 0.5s backwards;
        }
        :host([lively]) .playing .hub {
          animation: turn 16s linear infinite;
        }
        :host([lively]) .auto .text,
        :host([lively]) .next {
          animation: next-in 0.9s var(--af-ease, ease) backwards;
        }
      }
      @keyframes cover-in {
        from {
          opacity: 0;
          transform: scale(0.97);
        }
      }
      @keyframes cover-out {
        to {
          opacity: 0;
        }
      }
      @keyframes step-up {
        from {
          transform: translateX(44%) scale(0.76);
          filter: brightness(0.6) saturate(0.85);
        }
      }
      @keyframes step-off {
        to {
          opacity: 0;
          transform: translateX(-14%) scale(0.94);
        }
      }
      @keyframes wait-in {
        from {
          opacity: 0;
          transform: translateX(20%) scale(0.7);
        }
      }
      @keyframes disc-out {
        from {
          transform: translateX(0);
        }
      }
      @keyframes turn {
        to {
          transform: rotate(360deg);
        }
      }
      @keyframes next-in {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
      }
    `,
  ];

  private secTimer?: number;
  /** Gezeigtes Cover, das davor (blendet aus) und eines, das noch lädt – nie ein leeres Feld beim Liedwechsel */
  private pic?: string;
  private was?: string;
  private loading?: string;
  /** stage_blend: gerade ohne Bühne */
  private flow?: boolean;

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.tickEverySecond(false);
  }

  protected shouldUpdate(): boolean {
    return true;
  }

  /** Der Player, der gerade läuft (oder pausiert ist), bleibt fest – sonst spränge die Ansicht beim Pausieren zum nächsten */
  bigView(): BigView | undefined {
    const ids = (this.options.entities ?? []) as string[];
    const at = (state: string) => ids.find((id) => stateOf(this.hass, id)?.state === state);
    const player = at("playing") ?? at("paused");
    return player ? { items: [{ player, rooms: ids }], index: 0 } : undefined;
  }

  /** Große Ansicht: Fortschritt jede Sekunde weiterzählen, solange etwas spielt */
  private tickEverySecond(on: boolean): void {
    if (on && !this.secTimer) this.secTimer = window.setInterval(() => this.requestUpdate(), 1000);
    if (!on && this.secTimer) {
      clearInterval(this.secTimer);
      this.secTimer = undefined;
    }
  }

  /** Neues Cover erst zeigen, wenn es geladen ist (spätestens nach 4 s) */
  private swapCover(url?: string): void {
    if (url === this.pic) {
      this.loading = undefined;
      return;
    }
    if (url === this.loading && url) return;
    const show = () => {
      this.was = this.pic;
      this.pic = url;
      this.loading = undefined;
    };
    if (!this.pic || !url) return show();
    this.loading = url;
    void Promise.race([preload(url), new Promise((r) => setTimeout(r, 4000))]).then(() => {
      if (this.loading !== url) return;
      show();
      this.requestUpdate();
    });
  }

  private renderNext(next: NextTrack, thumb: boolean) {
    return keyed(
      next.title,
      html`<div class="next">
        ${thumb ? html`<i style=${next.image ? `background-image:${cssUrl(next.image)}` : ""}>${next.image ? nothing : iconSvg("music")}</i>` : nothing}
        <div><small>${t("Als Nächstes")}</small><span>${[next.title, next.artist].filter(Boolean).join(" – ")}</span></div>
      </div>`,
    );
  }

  /** Bühne, solange ein nächstes Cover bekannt ist. Beim Liedwechsel bleibt die Ansicht, bis die Warteschlange geantwortet hat */
  private stageOrFlow(s: HassEntity, next?: NextTrack): string {
    const flow = next?.image ? false : (this.flow ?? true) || this.options.next === "off" || nextIsSure(this.hass, s);
    if (flow !== this.flow) this.was = undefined; // neue Ansicht blendet ganz ein, nicht das Cover von vorhin aus
    this.flow = flow;
    return flow ? "blend" : "stage";
  }

  private renderBig(s: HassEntity, look: string) {
    const o = this.options;
    const a = s.attributes;
    const playing = s.state === "playing";
    this.swapCover(a.entity_picture as string | undefined);
    const dur = Number(a.media_duration);
    const pos = mediaPosition(s);
    const known = dur > 0 && pos != null;
    const share = known ? Math.min(1, Math.max(0, pos / dur)) : 0;
    const found = o.next === "off" ? undefined : nextTrack(this.hass, s, () => this.requestUpdate());
    const variant = look === "stage_blend" ? this.stageOrFlow(s, found) : look;
    const { pic, was } = this;
    const next = o.next === "end" && !(known && dur - pos <= SOON_S) ? undefined : found;
    const behind = variant === "stage" ? next?.image : undefined;
    const where = [a.friendly_name, playing ? "" : t("pausiert")].filter(Boolean).join(" · ");
    const bg = (url?: string) => (url ? `background-image:${cssUrl(url)}` : "");
    return keyed(variant, html`<div class="big ${variant} ${look === variant ? "" : "auto"} ${playing ? "playing" : ""} ${behind ? "" : "alone"}">
      <div class="art">
        ${(variant === "full" || variant === "blend") && pic ? html`<div class="glow" style=${bg(pic)}></div>` : nothing}
        ${behind ? keyed(behind, html`<div class="behind" style=${bg(behind)}></div>`) : nothing}
        ${variant === "vinyl" ? keyed(pic, html`<div class="disc"><div class="hub" style=${bg(pic)}></div></div>`) : nothing}
        ${was && this.lively ? keyed(`${was}|${pic}`, html`<div class="pic gone" style=${bg(was)}></div>`) : nothing}
        ${keyed(pic, html`<div class="pic" style=${bg(pic)}>${pic ? nothing : vinyl(playing)}</div>`)}
      </div>
      <div class="text">
        ${o.label === false ? nothing : html`<div class="label">${musicBars(playing)}${o.label ?? t("Läuft gerade")}${where ? ` · ${where}` : ""}</div>`}
        <div class="title display">${a.media_title ?? a.app_name ?? t("Musik")}</div>
        ${a.media_artist ? html`<div class="artist">${a.media_artist}</div>` : nothing}
        ${a.media_album_name && a.media_album_name !== a.media_title ? html`<div class="album">${a.media_album_name}</div>` : nothing}
        ${known && o.progress !== false
          ? html`<div class="prog">
              <div class="bar"><i style="transform:scaleX(${share})"></i></div>
              <div class="times num tick"><span>${mmss(Math.min(pos, dur))}</span><span>−${mmss(dur - pos)}</span></div>
            </div>`
          : nothing}
        ${next ? this.renderNext(next, !behind) : nothing}
      </div>
    </div>`);
  }

  render() {
    const o = this.options;
    const players = ((o.entities ?? []) as string[]).map((id) => stateOf(this.hass, id)).filter((s): s is HassEntity => !!s);
    const playing = players.find((s) => s.state === "playing") ?? (o.show_paused ? players.find((s) => s.state === "paused") : undefined);
    const big = !!playing && BIG.includes(o.variant);
    this.toggleAttribute("big", big);
    this.tickEverySecond(big && playing.state === "playing");
    if (big) return this.renderBig(playing, o.variant);
    const label = o.label === false ? nothing : html`<div class="label">${o.label ?? t("Läuft gerade")}</div>`;
    if (!playing) return html`${label}<div class="calm">${anyIcon("check")}${o.empty_text ?? t("Gerade läuft nichts")}</div>`;
    const a = playing.attributes;
    const pic = a.entity_picture as string | undefined;
    return html`${label}
      <div class="wrap">
        <div class="cover" style=${pic ? `background-image:${cssUrl(pic)}` : ""}>${pic ? "" : vinyl(playing.state === "playing")}</div>
        <div class="grow">
          <div class="title display">${a.media_title ?? a.app_name ?? t("Musik")}</div>
          ${a.media_artist ? html`<div class="artist">${a.media_artist}</div>` : nothing}
          <div class="where">${musicBars(playing.state === "playing")}${a.friendly_name}${playing.state === "paused" ? ` · ${t("pausiert")}` : ""}${a.source ? ` · ${a.source}` : ""}</div>
        </div>
      </div>`;
  }
}

define("af-media", AfMedia);
