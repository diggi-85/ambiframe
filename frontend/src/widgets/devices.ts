// Geräte im Smart Home als lebende Linien-Symbole: bewegen sich nur, solange das Gerät wirklich arbeitet.
// Raster und Strich wie icons.ts; Bewegung über die Klassen in scene-styles.ts (.sc-on …)
import { svg, type SVGTemplateResult } from "lit";
import { unsafeSVG } from "lit/directives/unsafe-svg.js";
import type { HassEntity } from "../types";

const FAN = '<path d="M12 10.500c-1.600-2-1.600-5.500.6-6 2.200-.3 2.600 2.800.8 6M13.300 12.700c2.500-.4 5.500 1.300 4.900 3.500-.7 2.100-3.600 1-5.500-2.200M10.700 12.800c-.9 2.400-3.900 4.200-5.500 2.600-1.400-1.700 1-3.700 4.700-3.800"/><circle cx="12" cy="12" r="1.500"/>';
const DRUM = '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 7h16M7 5h2"/><circle cx="12" cy="14" r="4.700"/>';

/** Zeichnungen; g-Klassen: dv-turn dreht, dv-rise steigt auf, dv-fall fällt, dv-blink blinkt, dv-wave schwappt, dv-swing pendelt, dv-ring läutet */
const ART: Record<string, string> = {
  fan: `<circle cx="12" cy="12" r="9.300"/><g class="dv-turn">${FAN}</g>`,
  heatpump: `<rect x="2.500" y="4" width="19" height="15" rx="2"/><path d="M5.500 19v2M18.500 19v2M17.500 8v7"/><g transform="translate(-2 -.500)"><circle cx="12" cy="12" r="5.300"/><g class="dv-turn"><g transform="translate(5.400 5.400) scale(.55)">${FAN}</g></g></g>`,
  radiator: '<path d="M4 10.500h16M4 18.500h16M6 9v11M10 9v11M14 9v11M18 9v11"/><g class="dv-rise"><path d="M8 6.500q-1.200-1.200 0-2.300t0-2.300"/></g><g class="dv-rise d2"><path d="M12 6.500q-1.200-1.200 0-2.300t0-2.300"/></g><g class="dv-rise d3"><path d="M16 6.500q-1.200-1.200 0-2.300t0-2.300"/></g>',
  flame: '<g class="dv-flame"><path d="M12 2.800c.6 3.600 6 6 6 11.200a6 6 0 0 1-12 0c0-2.600 1.500-4.200 2.600-5.600.3 1.500 1 2.300 1.900 2.700C10.200 8 10.600 5 12 2.800z"/></g><g class="dv-flame d2"><path d="M12 13.500c.3 1.500 2 2 2 3.800a2 2 0 0 1-4 0c0-1.700 1.600-2.200 2-3.800z"/></g>',
  bulb: '<path d="M9.500 17.500h5M10.300 20.500h3.400"/><path class="dv-glow" d="M12 5a5 5 0 0 0-3 9c.6.5 1 1.200 1 2v0h4v0c0-.8.4-1.500 1-2a5 5 0 0 0-3-9z"/><g class="dv-blink dv-rays"><path d="M12 1.500v1.200M4 9.500h1.200M18.800 9.500H20M6 3.800l.9.900M18 3.800l-.9.900"/></g>',
  plug: '<path d="M9 3v5M15 3v5M6.500 8h11v3a5.500 5.500 0 0 1-11 0zM12 16.500V21"/><g class="dv-blink dv-rays"><path d="M12.700 9.200l-1.700 2.300h2l-1.700 2.300"/></g>',
  tv: '<rect class="dv-glow dv-flicker" x="2.500" y="4.500" width="19" height="12.500" rx="1.800"/><path d="M8.500 20.500h7M12 17v3.500"/>',
  speaker: '<path d="M4.500 9.500h3.500l4.500-4v13l-4.500-4H4.500z"/><g class="dv-blink"><path d="M16 9a4.500 4.500 0 0 1 0 6"/></g><g class="dv-blink d2"><path d="M18.500 6.500a8 8 0 0 1 0 11"/></g>',
  coffee: '<path d="M4.500 10h12v6a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4zM16.500 11.500h1.500a2.300 2.300 0 0 1 0 4.700h-1.500"/><g class="dv-rise"><path d="M8.500 7.500q-1.200-1.200 0-2.300t0-2.300"/></g><g class="dv-rise d2"><path d="M12.500 7.500q-1.200-1.200 0-2.300t0-2.300"/></g>',
  dishwasher: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 7h16M7 5h.01M10 5h.01"/><path d="M8.500 18.500h7"/><g class="dv-swing"><path d="M8 11.500h8M12 11.500v2"/></g><g class="dv-fall"><path d="M8.500 13.500v1M12 14.500v1M15.500 13.500v1"/></g>',
  washer: `${DRUM}<g class="dv-turn2"><path d="M8.300 14.600q1.900-1.500 3.700 0t3.700 0"/></g>`,
  dryer: `${DRUM}<g class="dv-turn2"><path d="M12 10.500q2.500 1.700 0 3.500t0 3.500"/></g>`,
  oven: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 7.500h16M7 5.300h.01M10 5.300h.01M17 5.300h.01"/><rect x="7" y="10.500" width="10" height="7" rx="1"/><g class="dv-blink dv-rays"><path d="M9 15.500q.8-1.300 0-2.500M12 15.500q.8-1.300 0-2.500M15 15.500q.8-1.300 0-2.500"/></g>',
  sprinkler: '<path d="M12 21v-8M9 21h6M10 13h4"/><g class="dv-blink dv-rays"><path d="M10 11Q8 6.500 3.500 8.500M14 11q2-4.500 6.500-2.500"/></g><g class="dv-blink d2 dv-rays"><path d="M11 10.500Q10 4 6 3.800M13 10.500q1-6.500 5-6.700"/></g>',
  mower: '<g class="dv-drive"><path d="M3 16v-2.500q0-5 6-5h5.500q5 0 6.500 5V16z"/><path d="M8 8.500q1.500-2.500 4-2.500h1"/><circle cx="7.500" cy="16.500" r="2.500"/><circle cx="17.500" cy="17" r="2"/></g><path d="M2 21l1-1.800 1 1.800M20 21l1-1.800 1 1.800M6 21h12"/>',
  pool: '<path d="M8 14V5.500A2.300 2.300 0 0 1 12.500 5M15 14V5.500A2.300 2.300 0 0 1 19.500 5M8 8.500h7M8 11.500h7"/><g class="dv-wave"><path d="M2 17q2-1.700 4 0t4 0 4 0 4 0 4 0"/></g><g class="dv-wave d2"><path d="M2 20.500q2-1.700 4 0t4 0 4 0 4 0 4 0"/></g>',
  air: '<rect x="6" y="9" width="12" height="12" rx="2"/><path d="M9 13h6M9 16h6"/><g class="dv-rise"><path d="M9 6.500q-1-1 0-2t0-2"/></g><g class="dv-rise d2"><path d="M12 6.500q-1-1 0-2t0-2"/></g><g class="dv-rise d3"><path d="M15 6.500q-1-1 0-2t0-2"/></g>',
  bell: '<g class="dv-ring"><path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.800h-15z"/><path d="M10 20.500a2.100 2.100 0 0 0 4 0"/></g>',
  smoke: '<circle cx="12" cy="13" r="8"/><circle cx="12" cy="13" r="3"/><g class="dv-blink dv-rays"><path d="M4.500 4.500L3 3M12 2.800V1M19.500 4.500L21 3"/></g>',
  leak: '<path d="M4 5h9a4 4 0 0 1 4 4v1.500M4 9h8a1 1 0 0 1 1 1v.5M12 10.500h6"/><g class="dv-fall"><path d="M15 13.500s1.700 1.900 1.700 3a1.700 1.700 0 0 1-3.400 0c0-1.100 1.700-3 1.700-3z"/></g>',
  motion: '<path d="M12 12h.01" stroke-width="2.400"/><g class="dv-blink"><path d="M8.600 8.600a4.800 4.800 0 0 0 0 6.800M15.400 8.600a4.800 4.800 0 0 1 0 6.800"/></g><g class="dv-blink d2"><path d="M5.600 5.600a9 9 0 0 0 0 12.800M18.400 5.600a9 9 0 0 1 0 12.800"/></g>',
  cam: '<path d="M3.500 7.500h3l1.800-2.500h7.400l1.800 2.500h3v12h-17z"/><circle cx="12" cy="13" r="3.600"/><g class="dv-blink"><path d="M18 10h.01" stroke-width="2.600"/></g>',
  tree: '<path d="M12 3l4 5h-2l4 5h-2.500l3.500 5H5l3.500-5H6l4-5H8zM12 18v3"/><g class="dv-blink dv-rays"><path d="M12 8h.01M14 15.500h.01" stroke-width="2.400"/></g><g class="dv-blink d2 dv-rays"><path d="M10.500 12h.01M9 16h.01" stroke-width="2.400"/></g>',
  turbine: '<path d="M12 10l-1 11h2z"/><g class="dv-turn" style="transform-origin:12px 8.500px"><path d="M12 8.500V1.500M12 8.500l6 3.500M12 8.500L6 12"/></g><circle cx="12" cy="8.500" r="1.100"/>',
  charger: '<rect x="4" y="3" width="10" height="18" rx="2"/><path d="M2.500 21h13M14 9h2a2 2 0 0 1 2 2v5a1.700 1.700 0 0 0 3.400 0V9L19 6.500"/><g class="dv-blink dv-rays"><path d="M9.700 7l-2.200 4h3l-2.200 4"/></g>',
  pump: '<circle cx="12" cy="12" r="6.500"/><path d="M1.500 12h4M18.500 12h4"/><g class="dv-turn"><path d="M10 8.500l5 3.500-5 3.500z"/></g>',
};

/** Welches Gerät ein mdi:-Symbol meint. Reihenfolge zählt */
const NAMES: [string, RegExp][] = [
  ["heatpump", /heat-pump|hvac|air-conditioner/],
  ["radiator", /radiator|heating-coil|underfloor/],
  ["flame", /^fire(place)?($|-(?!work|truck|ext|hydrant|alert))|water-boiler|gas-burner|campfire/],
  ["fan", /(^|-)fan($|-)/],
  ["tree", /pine-tree|string-lights/],
  ["bulb", /bulb|^lamp|ceiling-light|floor-lamp|desk-lamp|chandelier|track-light|wall-sconce|outdoor-lamp|led-strip|spotlight/],
  ["charger", /ev-station|ev-plug/],
  ["plug", /power-(plug|socket)/],
  ["dishwasher", /dishwasher/],
  ["washer", /washing-machine/],
  ["dryer", /tumble-dryer/],
  ["oven", /stove|oven|microwave/],
  ["coffee", /coffee/],
  ["mower", /mower/],
  ["sprinkler", /sprinkler|watering-can/],
  ["pool", /(^|-)pool|hot-tub/],
  ["pump", /pump(?!k)/],
  ["air", /air-purifier|air-humidifier/],
  ["turbine", /wind-turbine|wind-power/],
  ["smoke", /smoke-detector/],
  ["leak", /pipe-leak|water-alert/],
  ["tv", /television/],
  ["speaker", /speaker|soundbar/],
  ["cam", /cctv|camera|webcam|doorbell-video/],
  ["bell", /(^|-|door)bell($|-)/],
  ["motion", /motion-sensor|walk$/],
];
/** Eigene Symbolnamen (ohne mdi:), die eine bewegte Fassung haben */
const OWN = new Set(["bulb", "plug", "tv", "speaker", "washer", "dryer", "bell", "cam", "motion", "leak"]);

export const deviceOf = (name = ""): string | undefined => (OWN.has(name) ? name : name.startsWith("mdi:") && !name.endsWith("-off") ? NAMES.find(([, re]) => re.test(name.slice(4)))?.[0] : undefined);

const RUNS = new Set(["on", "open", "opening", "playing", "heating", "cooling", "drying", "fan", "cleaning", "mowing", "running", "run", "active", "charging", "recording", "streaming", "detected", "printing"]);

/** Arbeitet das Gerät gerade? Heizung nach hvac_action, Messwerte ab 5 W bzw. über null */
export const isRunning = (s: HassEntity | undefined, value: unknown = s?.state, unit: unknown = s?.attributes.unit_of_measurement): boolean => {
  if (!s) return false;
  const act = s.attributes.hvac_action as string | undefined;
  if (act) return RUNS.has(act) || act === "preheating";
  const n = Number(value);
  if (value !== "" && value != null && Number.isFinite(n)) return unit === "W" ? n >= 5 : unit === "kW" ? n >= 0.005 : ["l/min", "L/min", "m³/h", "L/h", "rpm"].includes(String(unit)) && n > 0;
  return RUNS.has(String(value));
};

/** Je mehr Leistung, desto schneller: 1 = gemächlich, bis 0.35 */
export const powerTempo = (watts: number): number => Math.max(0.35, Math.min(1.3, 1.3 / (1 + Math.max(0, watts) / 1500)));

export const deviceIcon = (key: string, on: boolean, tempo = 1): SVGTemplateResult =>
  svg`<svg class="ic sc sc-dev dv-${key} ${on ? "sc-on" : ""}" style="--sc-t:${tempo.toFixed(2)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${unsafeSVG(ART[key])}</svg>`;
export const hasDevice = (key?: string): key is string => !!key && key in ART;

/** Zeichnung für ein Haushaltsgerät nach Icon, sonst nach Namen (Spülmaschine, Ofen …) */
export const applianceOf = (a: { name?: string; icon?: string }): string | undefined =>
  deviceOf(a.icon) ?? (/spül|dish/i.test(a.name ?? "") ? "dishwasher" : /ofen|oven|backen/i.test(a.name ?? "") ? "oven" : /kaffee|coffee/i.test(a.name ?? "") ? "coffee" : undefined);
