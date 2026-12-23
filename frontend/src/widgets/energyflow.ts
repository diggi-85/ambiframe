// Energiefluss: Sonne, Netz, Akku und Auto als Stern um das Haus – leuchtende Punkte wandern in Flussrichtung
import { css, html, nothing, svg } from "lit";
import { t } from "../i18n";
import { anyIcon } from "../icons";
import { widgetStyles } from "../styles";
import { fmt, numberOf, stateOf } from "../util";
import { AfWidget, define } from "./base";
import { watt } from "./energy";
import { batteryIcon, solarIcon } from "./scenes";

type Node = "solar" | "grid" | "battery" | "car";
type Key = Node | "home";
/** Lage in Einheiten (Haus in der Mitte); die Fläche wird auf die vorhandenen Knoten zugeschnitten */
const POS: Record<Key, [number, number]> = { home: [150, 100], solar: [150, -42], grid: [-26, 100], battery: [150, 242], car: [326, 100] };
/** Kreisradien in Einheiten */
const RAD: Record<Key, number> = { home: 40, solar: 27, grid: 27, battery: 27, car: 27 };
/** Beschriftung rechts neben dem Kreis (oben/unten liegende Knoten) oder darunter (seitliche Knoten) */
const SIDE: Record<Node, "right" | "below"> = { solar: "right", battery: "right", grid: "below", car: "below" };
/** Darunter gilt eine Leitung als ruhig: blass, ohne Punkte */
const IDLE_W = 10;
/** Abstand der Punkte auf der Leitung (Einheiten) */
const GAP = 17;

const COLORS: Record<Key, string> = {
  solar: "var(--af-sun, #f2b441)",
  grid: "var(--af-cold, #7fb2e5)",
  battery: "var(--af-good, #6fbf73)",
  car: "var(--af-accent)",
  home: "var(--af-ink)",
};
const ICONS: Record<Key, string> = { solar: "solar", grid: "pylon", battery: "battery", car: "car", home: "home" };

type Box = [number, number, number, number];
const union = (a: Box, b: Box): Box => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])];
/** Rahmen eines Knotens samt Beschriftung, in Einheiten */
const extent = (key: Key): Box => {
  const [x, y] = POS[key];
  const r = RAD[key];
  const circle: Box = [x - r, y - r, x + r, y + r];
  if (key === "home") return circle;
  return union(circle, SIDE[key] === "right" ? [x + r, y - 22, x + r + 78, y + 22] : [x - 44, y + r, x + 44, y + r + 40]);
};
/** Ausschnitt (x, y, Breite, Höhe) für die vorhandenen Knoten – so bleibt keine leere Hälfte */
export const frameOf = (nodes: Node[]): Box => {
  const b = nodes.reduce((acc, n) => union(acc, extent(n)), extent("home"));
  const pad = 6;
  return [b[0] - pad, b[1] - pad, b[2] - b[0] + 2 * pad, b[3] - b[1] + 2 * pad];
};

/**
 * Energiefluss. Optionen (alle W, kW wird umgerechnet): solar, grid (+ Bezug / − Einspeisung), grid_invert,
 * battery (+ Entladen / − Laden), battery_invert, battery_soc (%), home (sonst Sonne + Netz + Akku), car, label.
 */
class AfEnergyflow extends AfWidget {
  static styles = [
    widgetStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
      }
      .area {
        flex: 1;
        min-height: 0;
        container-type: size;
        display: flex;
      }
      /* Kasten im Seitenverhältnis des Ausschnitts: SVG und Knoten (in %) liegen deckungsgleich; --u = eine Einheit */
      .box {
        position: relative;
        width: min(100cqw, calc(100cqh * var(--ar)));
        aspect-ratio: var(--ar);
        margin: auto;
        container-type: inline-size;
        --u: calc(100cqw / var(--vw));
      }
      svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        overflow: visible;
      }
      .line {
        fill: none;
        stroke: var(--c);
        stroke-width: 3.5;
        stroke-linecap: round;
        opacity: 0.3;
      }
      .idle .line {
        stroke: var(--af-line);
        opacity: 1;
        stroke-dasharray: 1 7;
      }
      .dot,
      .halo {
        fill: none;
        stroke: var(--c);
        stroke-linecap: round;
        stroke-dasharray: 0 ${GAP};
        animation: af-flow var(--d, 2s) linear infinite;
      }
      .dot {
        stroke-width: 6.5;
      }
      .halo {
        stroke-width: 12;
        opacity: 0.16;
      }
      .arrow {
        fill: none;
        stroke: var(--c);
        stroke-width: 3;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      @keyframes af-flow {
        to {
          stroke-dashoffset: -${GAP};
        }
      }
      /* Knoten: getönte Fläche, Ring, und bei Leistung ein Leuchten, das langsam atmet */
      .n {
        position: absolute;
        transform: translate(-50%, -50%);
        width: calc(var(--u) * var(--r) * 2);
        aspect-ratio: 1;
        border-radius: 50%;
        border: calc(var(--u) * 2.2) solid var(--c);
        box-sizing: border-box;
        color: var(--c);
      }
      .n::before,
      .n::after {
        content: "";
        position: absolute;
        inset: calc(var(--u) * -2.2);
        border-radius: 50%;
        pointer-events: none;
      }
      .n::before {
        background: var(--c);
        opacity: 0.13;
      }
      .n.on::after {
        box-shadow: 0 0 calc(var(--u) * 18) calc(var(--u) * 2) var(--c);
        opacity: calc(0.18 + var(--g, 0) * 0.32);
      }
      .n.idle {
        opacity: 0.55;
      }
      .n > .ic {
        position: absolute;
        inset: 0;
        margin: auto;
        width: 46%;
        height: 46%;
      }
      @media (prefers-reduced-motion: no-preference) {
        .box:not(.still) .n.on::after {
          animation: af-glow 3.6s ease-in-out infinite alternate;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .dot,
        .halo {
          animation: none;
        }
      }
      @keyframes af-glow {
        from {
          transform: scale(0.96);
        }
        to {
          transform: scale(1.08);
        }
      }
      /* Haus: Symbol oben, Verbrauch groß in der Mitte, Ring = Anteil aus eigener Kraft */
      .home {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: var(--af-ink);
      }
      .home > .ic {
        position: static;
        margin: 0;
        width: 30%;
        height: 30%;
        color: var(--af-ink-2);
      }
      .home .w {
        font-size: calc(var(--u) * 15);
        line-height: 1.05;
      }
      .home .share {
        font-size: calc(var(--u) * 7.5);
        color: var(--af-ink-3);
        white-space: nowrap;
      }
      .ring {
        position: absolute;
        inset: calc(var(--u) * -7.5);
        border-radius: 50%;
        background: conic-gradient(var(--af-sun, #f2b441) calc(var(--p) * 1turn), var(--af-line) 0);
        -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - var(--u) * 3), #000 calc(100% - var(--u) * 3 + 0.5px));
        mask: radial-gradient(farthest-side, transparent calc(100% - var(--u) * 3), #000 calc(100% - var(--u) * 3 + 0.5px));
      }
      /* Werte neben dem Kreis */
      .t {
        position: absolute;
        white-space: nowrap;
        color: var(--af-ink);
        line-height: 1.1;
      }
      .t.right {
        left: calc(100% + var(--u) * 7);
        top: 50%;
        transform: translateY(-50%);
      }
      .t.below {
        left: 50%;
        top: calc(100% + var(--u) * 5);
        transform: translateX(-50%);
        text-align: center;
      }
      .name {
        font-size: calc(var(--u) * 8.5);
        color: var(--af-ink-3);
        letter-spacing: 0.02em;
      }
      .t .w {
        font-size: calc(var(--u) * 15);
      }
      .soc {
        font-size: calc(var(--u) * 8.5);
        color: var(--af-ink-2);
      }
    `,
  ];

  protected watched() {
    const o = this.options;
    return [o.solar, o.grid, o.battery, o.battery_soc, o.home, o.car];
  }

  /** Leistung in W (kW umgerechnet), null ohne Sensor oder Zahl */
  private power(id?: string, invert?: boolean): number | null {
    const n = numberOf(this.hass, id);
    if (n == null) return null;
    const kw = stateOf(this.hass, id)?.attributes.unit_of_measurement === "kW";
    return n * (kw ? 1000 : 1) * (invert ? -1 : 1);
  }

  render() {
    const o = this.options;
    const solar = this.power(o.solar);
    const grid = this.power(o.grid, o.grid_invert);
    const battery = this.power(o.battery, o.battery_invert);
    const car = this.power(o.car);
    // ohne Haus-Sensor: Sonne + Netz + Akku, abzüglich des Autos (das bekommt seine eigene Linie)
    const home = o.home ? this.power(o.home) : Math.max(0, (solar ?? 0) + (grid ?? 0) + (battery ?? 0) - Math.max(0, car ?? 0));
    const soc = numberOf(this.hass, o.battery_soc);
    const still = (!!this.ctx && !this.lively) || !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    // Fluss zum Haus: positiv = hinein (Sonne, Bezug, Entladen), negativ = hinaus (Einspeisung, Laden, Auto)
    const flows = (
      [
        ["solar", o.solar ? solar : undefined],
        ["grid", o.grid ? grid : undefined],
        ["battery", o.battery ? battery : undefined],
        ["car", o.car ? (car == null ? null : -car) : undefined],
      ] as [Node, number | null | undefined][]
    ).filter(([, w]) => w !== undefined) as [Node, number | null][];
    const dirOf = (w: number | null) => (w == null || Math.abs(w) < IDLE_W ? "idle" : w > 0 ? "in" : "out");

    const [fx, fy, vw, vh] = frameOf(flows.map(([n]) => n));
    const pct = (key: Key) => `left:${((POS[key][0] - fx) / vw) * 100}%;top:${((POS[key][1] - fy) / vh) * 100}%`;
    const peak = Math.max(1, ...flows.map(([, w]) => Math.abs(w ?? 0)));

    const [hx, hy] = POS.home;
    const lines = flows.map(([node, w]) => {
      const [nx, ny] = POS[node];
      const dir = dirOf(w);
      // Pfad läuft immer in Flussrichtung, von Kreisrand zu Kreisrand (mit etwas Luft)
      const len = Math.hypot(nx - hx, ny - hy);
      const [ex, ey] = [(nx - hx) / len, (ny - hy) / len];
      const [hr, nr] = [RAD.home + 11, RAD[node] + 6];
      const from = [nx - ex * nr, ny - ey * nr];
      const to = [hx + ex * hr, hy + ey * hr];
      const [ax, ay, bx, by] = dir === "out" ? [...to, ...from] : [...from, ...to];
      const d = `M${ax} ${ay}L${bx} ${by}`;
      // schneller bei mehr Leistung, aber ruhig genug fürs Auge
      const dur = Math.max(0.55, 3.2 / (1 + Math.abs(w ?? 0) / 900));
      const angle = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
      const mark =
        dir === "idle"
          ? nothing
          : still
            ? svg`<path class="arrow" d="M-5 -6L4 0L-5 6" transform="translate(${(ax + bx) / 2} ${(ay + by) / 2}) rotate(${angle})"></path>`
            : svg`<path class="halo" d=${d} style="--d:${dur.toFixed(2)}s"></path><path class="dot" d=${d} style="--d:${dur.toFixed(2)}s"></path>`;
      return svg`<g class="flow ${node} ${dir}" style="--c:${COLORS[node]}"><path class="line" d=${d}></path>${mark}</g>`;
    });

    const label = (node: Node, dir: string): string => {
      if (node === "grid") return dir === "in" ? t("Bezug") : dir === "out" ? t("Einspeisung") : t("Netz");
      if (node === "battery") return dir === "in" ? t("Entladen") : dir === "out" ? t("Laden") : t("Akku");
      return node === "solar" ? t("Sonne") : t("Auto");
    };
    const node = ([key, w]: [Node, number | null]) => {
      const dir = dirOf(w);
      const extra = key === "battery" && soc != null ? html`<div class="soc num">${fmt(soc, 0)} %</div>` : nothing;
      return html`<div
        class="n ${key} ${dir === "idle" ? "idle" : "on"}"
        style="${pct(key)};--c:${COLORS[key]};--r:${RAD[key]};--g:${(Math.abs(w ?? 0) / peak).toFixed(2)}"
      >
        ${key === "solar" ? solarIcon(w ?? 0) : key === "battery" && soc != null ? batteryIcon(soc, soc < 11) : anyIcon(ICONS[key])}
        <div class="t ${SIDE[key]}"><div class="name">${label(key, dir)}</div><div class="w num">${watt(w == null ? null : Math.abs(w))}</div>${extra}</div>
      </div>`;
    };

    // Anteil aus eigener Kraft: Sonne und entladender Akku decken das Haus (nur wenn es Sonne oder Akku gibt)
    const own = o.solar || o.battery ? Math.max(0, solar ?? 0) + Math.max(0, battery ?? 0) : null;
    const share = own != null && home != null && home > 0 ? Math.min(1, own / home) : null;

    return html`<div class="label">${o.label ?? t("Energiefluss")}</div>
      <div class="area">
        <div class="box ${still ? "still" : ""}" style="--ar:${(vw / vh).toFixed(4)};--vw:${vw.toFixed(2)}">
          <svg viewBox="${fx} ${fy} ${vw} ${vh}" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>
          ${flows.map(node)}
          <div class="n home ${home != null && home >= IDLE_W ? "on" : "idle"}" style="${pct("home")};--c:var(--af-line);--r:${RAD.home};--g:0.5">
            ${share != null ? html`<div class="ring" style="--p:${share.toFixed(3)}"></div>` : nothing}
            ${anyIcon(ICONS.home)}
            <div class="w num">${watt(home)}</div>
            ${share != null ? html`<div class="share">${fmt(share * 100, 0)} % ${t("selbst")}</div>` : nothing}
          </div>
        </div>
      </div>`;
  }
}

define("af-energyflow", AfEnergyflow);
