// Seiteneditor: Platzhalter dort, wo Laufbänder, Musik, Kamera und Erinnerungen die Seite verdecken. Sie tragen die
// echten Klassen der Einblendungen – Ecke, Größe, Form und Hochformat kommen so immer aus denselben Stilen.
import { css, html, nothing, type TemplateResult } from "lit";
import { t } from "../i18n";
import type { AmbiframeConfig, DisplayConfig, EventConfig, PageConfig } from "../types";

export interface ZoneEnv {
  config: AmbiframeConfig;
  display: DisplayConfig;
  page?: PageConfig;
  /** Ereignisse, die dieses Display zeigt */
  events: EventConfig[];
  tickers: { news: boolean; home: boolean };
  /** Läuft auf diesem Gerät überhaupt ein Nachrichten-Laufband? */
  news: boolean;
  bannerLook: (ev: EventConfig) => string;
}

/** Zahl der Laufbänder unten auf dieser Seite */
const bandsOf = ({ config, display, tickers, news }: ZoneEnv): number => {
  const band = config.design.news_band;
  const showsNews = !!band?.enabled && news && tickers.news;
  const showsHome = !!config.design.home_ticker?.length && display.home_ticker !== false && tickers.home;
  // gemischt laufen beide in einem Band
  return Number(showsNews) + Number(showsHome && !(showsNews && band?.mix));
};

export function renderZones(env: ZoneEnv): TemplateResult | typeof nothing {
  const { display, page, events } = env;
  const night = !!page && display.night?.page === page.id;
  const seen = new Set<string>();
  const zone = (look: string, label: string, body: unknown) => {
    if (seen.has(look)) return nothing;
    seen.add(look);
    return html`<div class="zone ${look}"><b>${label}</b>${body}</div>`;
  };
  const bands = night ? 0 : bandsOf(env);
  const active = events.filter((ev) => !night || ev.at_night);
  // Auf einer Seite mit Musik-Kachel erscheint keine Musik-Einblendung
  const music = page?.widgets.some((w) => w.type === "media") ? [] : active.filter((ev) => ev.kind === "media" && ev.style !== "fullscreen");
  return html`<div class="zones" aria-hidden="true">
    ${bands ? zone("dock", t("Laufband"), Array.from({ length: bands }, () => html`<i style="height:calc(38px * var(--af-tick, 1))"></i>`)) : nothing}
    ${music.map((ev) =>
      zone(
        `${ev.style === "mini" ? "mmini" : "mcard"} ${env.bannerLook(ev)}`,
        t("Musik, solange sie läuft"),
        html`${ev.mini_cover === false ? nothing : html`<div class="art"></div>`}
          <div class="mtext"><div class="mlabel">–</div><div class="mtitle display">Lorem ipsum dolor</div><div class="martist">Lorem ipsum</div>${ev.mini_progress === false ? nothing : html`<div class="bar"></div>`}</div>`,
      ),
    )}
    ${active
      .filter((ev) => ev.kind === "live" && ev.camera && !ev.open_full)
      .map((ev) =>
        zone(
          `pip pos-${ev.pip_position ?? "bottom-right"}${ev.pip_size ? ` size-${ev.pip_size}` : ""}${ev.pip_layout === "video" ? " lay-video" : ""}`,
          t("Kamera, nur bei Ereignis"),
          html`<div class="v"></div>${ev.pip_layout === "video" && ev.pip_snooze === false ? nothing : html`<div class="m">${ev.pip_layout === "video" ? nothing : html`<div class="r">–</div>`}${ev.pip_snooze === false ? nothing : html`<div class="snz"><button tabindex="-1">–</button></div>`}</div>`}`,
        ),
      )}
    ${display.reminders !== false && active.some((ev) => ev.kind === "info" && ev.reminder !== "off")
      ? html`<div class="chips"><div class="chip zone"><b>${t("Erinnerung")}</b><span>Lorem ipsum dolor 00:00</span></div></div>`
      : nothing}
  </div>`;
}

export const zoneStyles = css`
  .zones .zone.zone.zone {
    z-index: 28;
    animation: none;
    opacity: 1;
    box-shadow: none;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    border: 2px dashed #ff9d3c;
    background: rgba(255, 157, 60, 0.13);
  }
  /* Das Laufband steht immer da – deutlicher als alles, was kommt und geht */
  .zones .zone.zone.zone.dock {
    background: repeating-linear-gradient(45deg, rgba(255, 157, 60, 0.34) 0 10px, rgba(20, 14, 6, 0.42) 10px 20px);
  }
  .zones .chips {
    z-index: 28;
  }
  /* Inhalt gibt nur das Maß vor */
  .zones .zone > :not(b) {
    visibility: hidden;
  }
  .zones .zone > b {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    padding: 5px 12px;
    border-radius: 8px;
    background: rgba(20, 14, 6, 0.86);
    color: #ffc98f;
    font: 600 18px/1.2 system-ui, sans-serif;
    white-space: nowrap;
    text-shadow: none;
  }
`;
