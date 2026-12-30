// Gezeichnete Szenen: lebende Fassungen der Linien-Symbole (gleiches 24er-Raster, gleiche Strichstärke, Farbe der Umgebung)
// und größere Zeichnungen für Auto, 3D-Drucker, Schallplatte und Saugroboter. Bewegung: scene-styles.ts
import { html, nothing, svg, type SVGTemplateResult, type TemplateResult } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { MDI_MAP, anyIcon, iconSvg } from "../icons";
import type { HassEntity } from "../types";
import { sheetOf } from "./turntable";
import { deviceIcon, deviceOf, hasDevice, isRunning, powerTempo } from "./devices";

type Drawing = SVGTemplateResult | TemplateResult;

const line = (cls: string, inner: unknown): SVGTemplateResult =>
  svg`<svg class="ic sc ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const clamp = (v: number) => Math.max(0, Math.min(1, v));

/**
 * Abreißkalender mit echtem Datum; blättert beim Erscheinen und um Mitternacht um. soon: ein Termin steht an, die Ecke wippt.
 * leaves: so viele Tage blättert er durch (großes Blatt: von heute bis zum Termin)
 */
export const calendarIcon = (date = new Date(), soon = false, leaves = 1): TemplateResult => {
  const before = (n: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() - n).getDate();
  return html`${keyed(
    date.toDateString(),
    line(
      "sc-cal",
      svg`<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>
        <text class="sc-day" x="12" y="18.2">${date.getDate()}</text>
        ${soon ? svg`<path class="sc-fold" d="M20.5 16v2.500a2 2 0 0 1-2 2H16z"/>` : nothing}
        ${Array.from({ length: leaves }, (_, i) => svg`<g class="sc-leaf" style="--leaf:${leaves - 1 - i}"><path d="M3.500 10h17v8.500a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><text x="12" y="18.2">${before(i + 1)}</text></g>`)}`,
    ),
  )}`;
};

/** Mülltonne als Linie, Deckel klappt auf */
const binLine = (): SVGTemplateResult => line("sc-open-lid", svg`<path class="sc-lid" d="M4.500 6.500h15M9.500 6.500V4h5v2.500"/><path d="M6.500 6.500l1 14h9l1-14M10 10.500v6M14 10.500v6"/>`);

/** Haken ohne Kreis für Kästchen. now: gerade abgehakt, zeichnet sich sofort */
export const tickIcon = (now: boolean): SVGTemplateResult => line(`sc-check ${now ? "sc-now" : ""}`, svg`<path d="M5 12.800l4.800 4.700L19 7.500" pathLength="1" stroke-width="3"/>`);

/** Haken im Kreis, der sich zeichnet, sobald die Seite steht */
export const checkIcon = (): SVGTemplateResult =>
  line("sc-check", svg`<circle cx="12" cy="12" r="9" pathLength="1"/><path d="M8 12.300l2.700 2.700L16 9.700" pathLength="1"/>`);

/** Batterie mit schwappendem Füllstand; unter low pulsiert sie */
export const batteryIcon = (level: number, low: boolean): SVGTemplateResult =>
  line(
    `sc-batt ${low ? "sc-low" : ""}`,
    svg`<rect x="7" y="5" width="10" height="16" rx="2"/><path d="M10 5V3h4v2"/>
      <svg x="8.500" y="6.500" width="7" height="13" viewBox="0 0 7 13"><g class="sc-level" style="transform:translateY(${((1 - clamp(level / 100)) * 12).toFixed(1)}px)"><path class="sc-wave" d="M-7 .6q1.750-1.300 3.500 0t3.500 0 3.500 0 3.500 0V14H-7z"/></g></svg>`,
  );

/** Münze, die sich dreht */
export const coinIcon = (): SVGTemplateResult => svg`${iconSvg("euro", "sc sc-coin")}`;

/** Tanzende Balken, solange Musik läuft */
export const musicBars = (playing: boolean): SVGTemplateResult =>
  line(`sc-bars ${playing ? "" : "sc-paused"}`, svg`<rect x="3" y="9" width="3" height="11" rx="1"/><rect x="8" y="4" width="3" height="16" rx="1"/><rect x="13" y="11" width="3" height="9" rx="1"/><rect x="18" y="6" width="3" height="14" rx="1"/>`);

/** Schallplatte – wenn es kein Cover gibt */
export const vinyl = (playing: boolean): SVGTemplateResult => svg`<svg class="sc sc-vinyl ${playing ? "" : "sc-paused"}" viewBox="0 0 100 100" width="78%" height="78%" aria-hidden="true">
  <g class="sc-disc"><circle cx="50" cy="50" r="48" fill="#17181b"/><g fill="none" stroke="#fff" stroke-opacity=".13"><circle cx="50" cy="50" r="42"/><circle cx="50" cy="50" r="36"/><circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="24"/></g>
  <path d="M50 50L20 12A48 48 0 0 1 40 3zM50 50L80 88A48 48 0 0 1 60 97z" fill="#fff" fill-opacity=".12"/>
  <circle cx="50" cy="50" r="17" style="fill:var(--af-accent)"/><path d="M42 44h16" stroke="#fff" stroke-opacity=".7" stroke-width="2"/><circle cx="50" cy="50" r="2.500" fill="#17181b"/></g></svg>`;

const isOpen = (s?: string) => s === "on" || s === "open" || s === "opening";

/**
 * Symbol, das den Zustand seiner Entität zeigt: Thermometer steigt auf den Wert, Tropfen perlt bei hoher Feuchte, Türen und
 * Fenster stehen offen, das Schloss ist zu oder auf, die Batterie gefüllt. Alles andere bleibt das gewohnte Symbol.
 */
export const livingIcon = (name: string | undefined, s?: HassEntity, value: unknown = s?.state, unit: unknown = s?.attributes.unit_of_measurement): Drawing => {
  const key = name ? (MDI_MAP[name] ?? name) : "";
  const n = parseFloat(String(value));
  if (key === "calendar" && !s) return calendarIcon();
  if (key === "bin" && !s) return binLine();
  if (key === "check" && !s) return checkIcon();
  if (key === "thermo" && Number.isFinite(n) && /^°?[CF]?$/.test(String(unit ?? ""))) {
    // −10 bis 40 °C füllen die Säule
    const c = String(unit ?? "").includes("F") ? ((n - 32) * 5) / 9 : n;
    return line("sc-temp", svg`<path d="M10 14.500V5a2 2 0 0 1 4 0v9.500a4 4 0 1 1-4 0z"/><circle class="sc-bulb" cx="12" cy="18" r="2.100"/><rect class="sc-merc" x="11.200" y="5.500" width="1.600" height="12.500" style="--l:${(0.12 + 0.88 * clamp((c + 10) / 50)).toFixed(2)}"/>`);
  }
  if (key === "drop" && n >= 65 && n <= 100 && (unit === "%" || s?.attributes.device_class === "humidity"))
    return line("sc-damp", svg`<path d="M12 3.500s6 6.400 6 10.500a6 6 0 0 1-12 0c0-4.100 6-10.500 6-10.500z"/><circle class="sc-drip" cx="12" cy="21" r="1.300"/>`);
  if (key === "solar" && Number.isFinite(n) && (unit === "W" || unit === "kW")) return solarIcon(unit === "kW" ? n * 1000 : n);
  if (key === "battery" && Number.isFinite(n) && unit === "%") return batteryIcon(n, n < 21);
  if (s && (key === "door" || key === "window") && ["on", "off", "open", "closed", "opening", "closing"].includes(s.state)) {
    const cls = isOpen(s.state) ? "sc-open" : "";
    return key === "door"
      ? line(`sc-door ${cls}`, svg`<path d="M6 21V3.500h12V21M4 21h16"/><g class="sc-wing"><path d="M6 3.500h12V21H6z"/><path d="M14.500 12.500h.01" stroke-width="2.200"/></g>`)
      : line(`sc-window ${cls}`, svg`<rect x="5" y="3" width="14" height="18" rx="1.500"/><path d="M12 3v18M5 12h7"/><g class="sc-wing"><path d="M12 3h5.500a1.500 1.500 0 0 1 1.500 1.500v15a1.500 1.500 0 0 1-1.500 1.500H12zM12 12h7"/></g>`);
  }
  if (s && (key === "lock" || key === "unlock") && ["on", "off", "locked", "unlocked", "locking", "unlocking", "open"].includes(s.state)) {
    const open = isOpen(s.state) || s.state.startsWith("unlock"); // binary_sensor „lock“: on = offen
    return line(`sc-lock ${open ? "sc-open" : ""}`, svg`<rect x="5" y="10.500" width="14" height="10" rx="2"/><path class="sc-bow" d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/>`);
  }
  // Rollladen und Garagentor auf der echten Position
  if (s?.entity_id?.startsWith("cover.") && /shutter|blinds|garage|curtain/.test(name ?? "") && s.attributes.device_class !== "awning") {
    const p = s.attributes.current_position ?? (s.state === "closed" || s.state === "closing" ? 0 : s.state === "open" || s.state === "opening" ? 100 : null);
    if (p != null) return coverIcon(Number(p), s.attributes.device_class === "garage" || /garage/.test(name ?? ""));
  }
  const device = deviceOf(name) ?? (key === "thermo" && s?.attributes.hvac_action === "heating" ? "radiator" : undefined);
  if (s && hasDevice(device)) return deviceIcon(device, isRunning(s, value, unit), unit === "W" || unit === "kW" ? powerTempo(unit === "kW" ? n * 1000 : n) : 1);
  return anyIcon(name);
};

/** Behang auf der echten Position (100 = offen); Garagentor mit Giebel */
export const coverIcon = (position: number, garage = false): SVGTemplateResult => {
  const up = -15 * clamp(position / 100);
  return garage
    ? line("sc-cover", svg`<path d="M3 21V9l9-5.500L21 9v12"/><svg x="6" y="10.500" width="12" height="10.500" viewBox="6 10.500 12 10.500"><g class="sc-slats" style="transform:translateY(${(up * 0.7).toFixed(1)}px)"><path d="M6.700 11v11M17.300 11v11M6 13.500h12M6 16.500h12M6 19.500h12"/></g></svg>`)
    : line("sc-cover", svg`<rect x="4" y="3.500" width="16" height="17" rx="1.500"/><path d="M4 6h16"/><svg x="4.800" y="6" width="14.400" height="13.800" viewBox="4.800 6 14.400 13.800"><g class="sc-slats" style="transform:translateY(${up.toFixed(1)}px)"><path d="M4 9.200h16M4 12.400h16M4 15.600h16M4 18.800h16"/></g></svg>`);
};

/** Solarmodul: Strahlen und Glanz, solange die Sonne liefert */
export const solarIcon = (watts: number): SVGTemplateResult => svg`<svg class="ic sc sc-pv ${watts >= 5 ? "sc-on" : ""}" style="--sc-t:${powerTempo(watts).toFixed(2)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M3.500 18l2-8h13l2 8z"/><path d="M4.600 14h14.800M9.200 10l-.9 8M14.800 10l.9 8"/><path class="sc-gleam" d="M5.700 10.500h2l-2 7h-2z" fill="currentColor" stroke="none"/><path class="sc-rays" d="M12 2.800v2.400M7.400 4.300l1.100 1.600M16.600 4.300l-1.100 1.600"/></svg>`;

/**
 * Haus mit Solardach: Die Sonne steht, wo sie wirklich steht (sun.sun), Licht läuft auf die Module und Strom ins Haus –
 * schneller bei mehr Leistung. Nachts Mond statt Sonne. soc: Füllstand des Hausspeichers.
 */
export const solarHouse = (watts: number, sun?: HassEntity, soc?: number | null): SVGTemplateResult => {
  const on = watts >= 5;
  const el = Number(sun?.attributes.elevation ?? 35);
  const az = Number(sun?.attributes.azimuth ?? 150);
  const day = sun ? el > -2 : true;
  // Osten links, Süden Mitte, Westen rechts; höher = weiter oben
  const x = 22 + 96 * clamp((az - 80) / 200);
  const y = 44 - 28 * clamp(el / 60);
  return svg`<svg class="sc sc-house sc-pv ${on ? "sc-on" : ""}" style="--sc-t:${powerTempo(watts).toFixed(2)};--sc-way:52px" viewBox="0 0 240 120" aria-hidden="true">
    ${day
      ? svg`<circle class="sc-sun" cx=${x.toFixed(1)} cy=${y.toFixed(1)} r="8"/><circle class="sc-corona" cx=${x.toFixed(1)} cy=${y.toFixed(1)} r="13" stroke-dasharray="1 7.170"/>`
      : svg`<path d="M46 14a11 11 0 1 0 11 15 9 9 0 0 1-11-15z"/>`}
    ${on && day ? svg`<path class="sc-beam" d="M${(x + 17).toFixed(1)} ${(y + 5).toFixed(1)}L138 46"/>` : nothing}
    <path d="M4 114h232"/><path d="M116 62v52h88V62M108 66l24-36h56l24 36z"/>
    <path class="sc-panel" d="M126 58l13-20h42l13 20z"/><path d="M132.500 48h55M150 38l-5 20M170 38l5 20" stroke-width="1.200"/>
    <svg x="126" y="38" width="68" height="20" viewBox="126 38 68 20"><path class="sc-gleam" d="M136 38h7l-10 20h-7z"/></svg>
    <rect class=${on ? "sc-lamp" : ""} x="128" y="78" width="18" height="16" rx="1"/><path d="M137 78v16M172 114V82h18v32M186 98h.01"/>
    ${on ? svg`<path class="sc-current" d="M160 60v32"/>` : nothing}
    ${soc == null ? nothing : svg`<rect x="212" y="78" width="18" height="36" rx="3"/><rect class="sc-store" x="215" y=${(111 - 30 * clamp(soc / 100)).toFixed(1)} width="12" height=${(30 * clamp(soc / 100)).toFixed(1)} rx="1.500"/>`}
  </svg>`;
};

export interface CarState {
  pct: number | null;
  plugged: boolean;
  charging: boolean;
  /** fährt gerade: Räder drehen, Fahrbahn läuft */
  driving?: boolean;
  /** Klima läuft im Stand: heizen oder kühlen */
  air?: "heat" | "cool";
  /** Offen: Tür, Kofferraum, Motorhaube */
  open?: { door?: boolean; trunk?: boolean; hood?: boolean };
  /** Lackfarbe, sonst die Akzentfarbe des Stils */
  color?: string;
}

/** Auto von der Seite: der Akku füllt sich in der Karosserie, beim Laden läuft Strom durchs Kabel */
/** Lage der gerechneten Bilder (tools/car) auf der Bühne: x, y, Breite, Höhe */
const CAR = { auto: [7, 142, 953, 393], tuer: [312, 181, 287, 282], haube: [133, 167, 750, 236], heck: [25, 47, 620, 329] } as const;
const carUrl = (name: string) => new URL(`./car/${name}.webp`, import.meta.url).href;

/** Eine Ebene: Lackfarbe in Form der Maske, darüber Licht, Glas und Fugen als halbtransparentes Bild */
const carLayer = (name: keyof typeof CAR, cls = "") => {
  const [x, y, w, h] = CAR[name];
  return svg`<g class=${cls}><mask id="car-${name}" maskUnits="userSpaceOnUse" x=${x} y=${y} width=${w} height=${h}><image href=${carUrl(`${name}-maske`)} x=${x} y=${y} width=${w} height=${h}/></mask>
    <rect class="sc-paint" x=${x} y=${y} width=${w} height=${h} mask="url(#car-${name})"/><image href=${carUrl(name)} x=${x} y=${y} width=${w} height=${h}/></g>`;
};
const carRim = (matrix: string) => svg`<g transform="matrix(${matrix})"><image class="sc-spoke" href=${carUrl("felge")} x="-100" y="-100" width="200" height="200"/></g>`;

/** Klima über dem Dach: drei steigende Wellen, Mitte bei x = 400 */
const carAir = (air: "heat" | "cool") => svg`<g class="sc-air ${air === "cool" ? "sc-cool" : ""}"><path d="M330 124q-14-11 0-24t0-24"/><path d="M400 120q-14-11 0-24t0-24"/><path d="M470 124q-14-11 0-24t0-24"/></g>`;
const carPost = svg`<rect class="sc-post" x="-118" y="214" width="84" height="252" rx="18"/><rect class="sc-screen" x="-103" y="232" width="54" height="86" rx="9"/><rect class="sc-cell" x="-97" y="238" width="42" height="74" rx="5"/><path class="sc-bolt" d="M-72 252l-16 27h11l-5 21 18-28h-11z"/>`;

/** Ladeanschluss auf dem eigenen Bild: „57, 59“ = 57 % von links, 59 % von oben */
export const plugSpot = (v: unknown): [number, number] | undefined => {
  const m = /^\s*(\d+(?:\.\d+)?)\s*%?\s*[,;/ ]\s*(\d+(?:\.\d+)?)\s*%?\s*$/.exec(String(v ?? ""));
  return m && +m[1] <= 100 && +m[2] <= 100 ? [+m[1], +m[2]] : undefined;
};

/** Eigenes Bild des Autos (am schönsten freigestellt): Ladesäule, Strom, Fahrt und Klima drumherum */
export const carPicture = (src: string, { pct, plugged, charging, driving, air }: CarState, spot?: [number, number], frame = 0, lively = false) => {
  // ohne Anschluss-Position verschwindet das Kabel hinter dem Auto
  const [x, y] = spot ?? [12, 60];
  const cable = spot ? `M-7 72C-7 118 ${x - 16} 124 ${x - 5} 106S${x - 7} ${y + 12} ${x} ${y}` : `M-7 72C-7 104 -1 100 1 84S6 ${y} ${x} ${y}`;
  return html`<div class="own sc ${plugged ? "plugged" : ""} ${spot ? "front" : ""} ${driving ? "sc-go" : ""}" style="--l:${clamp((pct ?? 0) / 100).toFixed(2)}">
    ${sheetOf(src) ? html`<af-turntable .scene=${{ src, frame, lively }}></af-turntable>` : html`<img src=${src} alt="" />`}
    ${plugged
      ? html`<svg class="sc sc-auto post" viewBox="-118 214 84 252" aria-hidden="true">${carPost}</svg>
          <svg class="sc sc-auto wire" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="sc-cable" d=${cable} />${charging ? svg`<path class="sc-flow" d=${cable}/>` : nothing}</svg>`
      : nothing}
    ${air ? html`<svg class="sc sc-auto air" viewBox="310 70 180 60" aria-hidden="true">${carAir(air)}</svg>` : nothing}
  </div>`;
};

export const carScene = ({ pct, plugged, charging, driving, air, open, color }: CarState): SVGTemplateResult => {
  const [x, r] = [plugged ? -130 : 0, driving ? 1100 : 965];
  const [y, b] = [open?.trunk ? 40 : air ? 62 : 134, driving ? 600 : 540];
  const cable = "M-34 330C10 330-6 452 36 452S66 287 108 287";
  return svg`<svg class="sc sc-auto ${driving ? "sc-go" : ""}" viewBox="${x} ${y} ${r - x} ${b - y}" preserveAspectRatio="xMinYMid meet" aria-hidden="true"
  style="--l:${clamp((pct ?? 0) / 100).toFixed(2)};${color ? `--sc-paint:${color};` : ""}">
  ${driving ? svg`<defs><linearGradient id="car-beam"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".7"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></linearGradient></defs><path class="sc-speed" d="M0 484L1095 599"/>` : nothing}
  <g class="sc-shell">${carLayer("auto")}</g>
  ${carRim("0.4768 0.0467 0.0045 0.5765 167.8 397.5")}${carRim("0.5293 0.0518 -0.0019 0.6067 635.3 443.3")}
  <g class="sc-shell">${open?.trunk ? carLayer("heck", "sc-flap") : nothing}${open?.door ? carLayer("tuer", "sc-flap") : nothing}${open?.hood ? carLayer("haube", "sc-flap") : nothing}</g>
  ${driving ? svg`<path d="M775 352L1095 330V470L790 374z" fill="url(#car-beam)"/>` : nothing}
  ${plugged
    ? svg`${carPost}
      <path class="sc-cable" d=${cable}/>${charging ? svg`<path class="sc-flow" d=${cable}/>` : nothing}<circle class="sc-plug" cx="108" cy="287" r="9"/>`
    : nothing}
  ${air ? carAir(air) : nothing}
</svg>`;
};

/** 3D-Drucker: das Teil wächst mit dem echten Fortschritt, der Kopf fährt darüber hin und her, solange gedruckt wird */
export const printerScene = (progress: number, running: boolean): SVGTemplateResult => {
  const h = 52 * clamp(progress / 100);
  const vase = "M39 80C32 68 34 60 41 52C46 46 45 38 40 28H60C55 38 54 46 59 52C66 60 68 68 61 80z";
  return svg`<svg class="sc sc-print ${running ? "sc-run" : ""}" viewBox="4 4 92 92" aria-hidden="true">
    <path d="M16 86V8h68v78"/><rect x="8" y="86" width="84" height="8" rx="3"/><path d="M27 81.500h46"/>
    <path class="sc-ghost" d=${vase}/>
    ${h > 0 ? svg`<svg x="28" y=${(80 - h).toFixed(1)} width="44" height=${h.toFixed(1)} viewBox="28 ${(80 - h).toFixed(1)} 44 ${h.toFixed(1)}"><path class="sc-part" d=${vase}/></svg>` : nothing}
    <g class="sc-gantry" style="transform:translateY(${(80 - h).toFixed(1)}px)"><path d="M16-11h68" stroke-width="2"/><g class="sc-head"><path class="sc-headbox" d="M43.500-15h13v8.500L50-1.500l-6.500-5z"/></g></g>
  </svg>`;
};

/** Bahn des Saugroboters: hinter ihm ist es sauber, vor ihm liegt noch Staub. Ohne Fortschritt fährt er hin und her */
export const vacuumLane = (progress: number | null, mower = false): TemplateResult => html`<div class="sc sc-lane ${progress == null ? "sc-free" : ""} ${mower ? "sc-lawn" : ""}" style="--p:${Math.round(100 * clamp((progress ?? 0) / 100))}">
  <div class="sc-clean"></div><div class="sc-dust"></div><div class="sc-bot">${mower ? deviceIcon("mower", true) : iconSvg("robot")}</div>
</div>`;

/** Zzz über der Ladestation */
export const sleeping = (): TemplateResult => html`<span class="sc sc-zz" aria-hidden="true"><i>z</i><i>z</i></span>`;

/** Straße unter einer Strecke. ratio = Fahrzeit jetzt ÷ übliche Fahrzeit; jam: es stockt, mehrere Autos */
export const road = (ratio: number, jam: boolean): TemplateResult => {
  const car = html`<svg viewBox="0 0 32 14"><path fill-rule="evenodd" d="M1 11V7.500Q1 6 2.500 5.700L6 5Q9.500.5 14 .5h3q5 0 8.500 4.700l3.500.8q2 .5 2 2.500V11zM8.500 5H14V2.200Q10.500 2.200 8.500 5zM16 5h6.500Q20 2.200 16 2.200z"></path><circle cx="8" cy="11" r="2.800"></circle><circle cx="24" cy="11" r="2.800"></circle></svg>`;
  return html`<div class="sc sc-road ${jam ? "sc-jam" : ""}" style="--sc-t:${(12 * Math.max(0.8, Math.min(2.5, ratio)) * (jam ? 1.6 : 1)).toFixed(1)}s" aria-hidden="true">${car}${jam ? [car, car] : nothing}</div>`;
};
