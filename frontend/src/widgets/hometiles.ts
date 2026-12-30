// Geräte-Kacheln und Übersicht-Pillen – wie eine Smart-Home-App: eingeschaltete Geräte hell mit farbigem runden Icon,
// ausgeschaltete als Glas; oben Pillen mit Klima, Licht, Sicherheit und Medien. Passt zu jedem Stil, am besten zu „Daheim“.
import { css, html, nothing } from "lit";
import { t } from "../i18n";
import { anyIcon } from "../icons";
import { livingIcon } from "./scenes";
import { widgetStyles } from "../styles";
import type { Hass, HassEntity } from "../types";
import { fmt, nameOf, stateOf } from "../util";
import { AfWidget, define } from "./base";
import { listOf } from "./plus";

const ON = new Set(["on", "open", "opening", "playing", "unlocked", "heat", "cool", "heat_cool", "auto", "cleaning"]);
/** Diese Geräte schaltet ein Antippen um */
const TOGGLE = new Set(["light", "switch", "fan", "input_boolean"]);
const DOMAIN_ICON: Record<string, string> = {
  light: "mdi:lightbulb",
  switch: "mdi:power-plug",
  fan: "mdi:fan",
  lock: "mdi:lock",
  cover: "mdi:window-shutter",
  climate: "mdi:thermostat",
  media_player: "mdi:speaker",
  input_boolean: "mdi:toggle-switch",
  sensor: "mdi:gauge",
};

export const tileOn = (s?: HassEntity): boolean => !!s && ON.has(s.state);

/** Zustand kurz: „80 %“, „Aus“, „21,5 °C“ – sonst wie HA ihn übersetzt */
export const tileState = (hass: Hass | undefined, s?: HassEntity): string => {
  if (!s) return "–";
  const d = s.entity_id.split(".")[0];
  if (d === "light" && s.state === "on" && s.attributes.brightness != null) return `${Math.round((Number(s.attributes.brightness) / 255) * 100)} %`;
  if (d === "sensor") return `${s.state}${s.attributes.unit_of_measurement ? ` ${s.attributes.unit_of_measurement}` : ""}`;
  const format = (hass as { formatEntityState?: (x: HassEntity) => string } | undefined)?.formatEntityState;
  try {
    if (format) return format(s);
  } catch {
    /* ältere HA-Versionen */
  }
  return s.state === "on" ? t("Ein") : s.state === "off" ? t("Aus") : s.state;
};

/** Stand als Balken: Helligkeit einer Lampe, Öffnung eines Rollladens */
const level = (s?: HassEntity) => {
  const v = s?.state === "on" && s.attributes.brightness != null ? Number(s.attributes.brightness) / 2.55 : tileOn(s) ? Number(s?.attributes.current_position ?? NaN) : NaN;
  return Number.isFinite(v) ? html`<i class="lv" style="--v:${Math.round(v)}%"></i>` : nothing;
};

class AfHomeTiles extends AfWidget {
  static styles = [
    widgetStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
      }
      .label {
        margin-bottom: 12px;
      }
      /* Kacheln wachsen in freien Platz hinein, statt ein Loch darunter zu lassen */
      .grid {
        flex: 1 1 auto;
        min-height: 0;
        grid-auto-rows: minmax(min-content, 300px);
        align-content: start;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr));
        gap: 12px;
      }
      .tile {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 14px 18px 14px 14px;
        border-radius: min(22px, var(--af-card-radius, 22px));
        /* aus = nur ein Umriss: der Blick geht zu dem, was an ist */
        background: var(--af-tile-off, transparent);
        box-shadow: inset 0 0 0 1.5px var(--af-line);
        color: var(--af-ink);
        cursor: pointer;
        transition:
          background 0.3s ease,
          color 0.3s ease,
          transform 0.15s ease;
        min-width: 0;
      }
      .tile:active {
        transform: scale(0.97);
      }
      .tile.on {
        /* an = im Dunkeln die Schriftfarbe des Stils als Fläche, im Hellen Weiß (styles.ts) */
        background: var(--af-tile-on, rgba(255, 255, 255, 0.94));
        color: var(--af-tile-on-ink, #1c1c1e);
        box-shadow: 0 2px 14px rgba(0, 0, 0, 0.1);
      }
      /* abgeschlossen: gut und sicher, nicht „aus“ */
      .safe .ic {
        background: color-mix(in srgb, var(--af-good) 20%, transparent);
        color: var(--af-good-text);
      }
      .ic {
        width: 52px;
        height: 52px;
        border-radius: 50%;
        flex: none;
        display: grid;
        place-items: center;
        font-size: 28px;
        background: color-mix(in srgb, var(--af-ink) 9%, transparent);
        color: var(--af-ink-2);
      }
      .on .ic {
        background: var(--af-tile-ic, var(--af-accent));
        color: var(--af-tile-ic-ink, #fff);
      }
      .n {
        font-size: calc(19px * var(--af-fs, 1));
        font-weight: 600;
        line-height: 1.2;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        overflow-wrap: anywhere;
      }
      .s {
        font-size: calc(16px * var(--af-fs, 1));
        opacity: 0.75;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .tile > div:last-child {
        min-width: 0;
      }
      .lv {
        display: none;
      }
      /* hohe Kacheln: Zeichen oben, Name unten, bei Lampen und Rollläden dazu der Stand als Balken */
      :host([tall]) .tile {
        flex-direction: column;
        align-items: stretch;
        justify-content: space-between;
        padding: 20px 22px 22px;
      }
      :host([tall]) .ic {
        width: 68px;
        height: 68px;
        font-size: 36px;
      }
      :host([tall]) .n {
        font-size: calc(23px * var(--af-fs, 1));
      }
      :host([tall]) .s {
        margin-top: 3px;
        font-size: calc(19px * var(--af-fs, 1));
      }
      :host([tall]) .lv {
        display: block;
        height: 6px;
        margin-top: 14px;
        border-radius: 3px;
        background: linear-gradient(currentColor, currentColor) 0 / var(--v) 100% no-repeat, color-mix(in srgb, currentColor 18%, transparent);
        opacity: 0.85;
      }
    `,
  ];

  private toggle(id: string): void {
    if (this.ctx?.preview || !TOGGLE.has(id.split(".")[0])) return;
    // über das Display: dort greift die PIN
    this.dispatchEvent(new CustomEvent("af-action", { detail: { action: { action: "toggle", entity: id }, quiet: true }, bubbles: true, composed: true }));
  }

  protected fitToBox(): void {
    this.removeAttribute("tall");
    if ((this.renderRoot.querySelector(".tile")?.clientHeight ?? 0) >= 160) this.setAttribute("tall", "");
    super.fitToBox();
  }

  render() {
    const chosen = listOf(this.options.entities);
    const ids = this.options.only_on ? chosen.filter((id) => tileOn(stateOf(this.hass, id))) : chosen;
    const label = this.options.label ? html`<div class="label">${this.options.label}</div>` : nothing;
    if (!ids.length) return html`${label}<div class="calm">${chosen.length ? t("Alles aus") : t("Geräte wählen")}</div>`;
    return html`${label}
      <div class="grid">
        ${ids.map((id) => {
          const s = stateOf(this.hass, id);
          const on = tileOn(s);
          const icon = (s?.attributes.icon as string | undefined) ?? DOMAIN_ICON[id.split(".")[0]] ?? "mdi:circle-outline";
          return html`<div class="tile ${on ? "on" : ""} ${s?.state === "locked" ? "safe" : ""}" @click=${() => this.toggle(id)}>
            <span class="ic">${livingIcon(icon, s)}</span>
            <div><div class="n">${nameOf(this.hass, id)}</div><div class="s">${tileState(this.hass, s)}</div>${level(s)}</div>
          </div>`;
        })}
      </div>`;
  }
}

/** Übersicht-Pillen: zählen selbst aus HA – Klima (Spanne der Raumtemperaturen), Licht, Sicherheit, Medien */
export const pillsOf = (hass: Hass | undefined): { icon: string; name: string; value: string; color: string }[] => {
  const all = Object.values(hass?.states ?? {});
  const of = (d: string) => all.filter((s) => s.entity_id.startsWith(`${d}.`));
  const temps = [
    ...of("climate").map((s) => Number(s.attributes.current_temperature)),
    ...of("sensor")
      .filter((s) => s.attributes.device_class === "temperature" && !/au(ss|ß)en|outdoor|outside/i.test(String(s.attributes.friendly_name ?? "")))
      .map((s) => Number(s.state)),
  ].filter((n) => Number.isFinite(n) && n > 5 && n < 35);
  // Lichtgruppen (attributes.entity_id) nicht mitzählen – ihre Lampen zählen schon einzeln
  const lights = of("light").filter((s) => s.state === "on" && !Array.isArray(s.attributes.entity_id)).length;
  const unlocked = of("lock").filter((s) => s.state === "unlocked").length;
  const playing = of("media_player").filter((s) => s.state === "playing").length;
  const out: { icon: string; name: string; value: string; color: string }[] = [];
  if (temps.length) {
    const lo = Math.min(...temps);
    const hi = Math.max(...temps);
    out.push({ icon: "mdi:fan", name: t("Klima"), value: Math.round(lo) === Math.round(hi) ? `${fmt(lo, 1)}°` : `${Math.round(lo)}–${Math.round(hi)}°`, color: "#5ac8fa" });
  }
  out.push({ icon: "mdi:lightbulb", name: t("Licht"), value: lights ? t("{n} an", { n: lights }) : t("alle aus"), color: "#ffcc00" });
  if (of("lock").length) out.push({ icon: unlocked ? "mdi:lock-open-variant" : "mdi:lock", name: t("Sicherheit"), value: unlocked ? t("{n} aufgeschlossen", { n: unlocked }) : t("alles zu"), color: "#5ce1c6" });
  if (of("media_player").length) out.push({ icon: "mdi:speaker", name: t("Lautsprecher & TVs"), value: playing ? t("{n} spielt", { n: playing }) : t("nichts läuft"), color: "#b9c4d0" });
  return out;
};

class AfPills extends AfWidget {
  static styles = [
    widgetStyles,
    css`
      .row {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
        align-items: center;
        height: 100%;
      }
      .pill {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 22px 10px 14px;
        border-radius: 999px;
        background: var(--af-chip, rgba(120, 130, 140, 0.45));
        backdrop-filter: blur(20px) saturate(1.4);
        -webkit-backdrop-filter: blur(20px) saturate(1.4);
      }
      .pill .ic {
        font-size: 26px;
        display: grid;
      }
      .pill b {
        display: block;
        font-size: calc(17px * var(--af-fs, 1));
        font-weight: 600;
      }
      .pill span {
        font-size: calc(15px * var(--af-fs, 1));
        color: var(--af-ink-2);
      }
    `,
  ];

  render() {
    return html`<div class="row">
      ${pillsOf(this.hass).map(
        (p) => html`<div class="pill"><span class="ic" style=${this.ctx?.night ? nothing : `color:${p.color}`}>${anyIcon(p.icon)}</span><div><b>${p.name}</b><span>${p.value}</span></div></div>`,
      )}
    </div>`;
  }
}

define("af-hometiles", AfHomeTiles);
define("af-pills", AfPills);
