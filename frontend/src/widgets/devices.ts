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
  fridge: '<rect x="6" y="2.500" width="12" height="19" rx="2"/><path d="M6 9.500h12M8.500 5v2M8.500 12v3"/><g class="dv-blink dv-rays"><path d="M14 12.500v5M11.800 13.700l4.400 2.600M16.200 13.700l-4.400 2.600"/></g>',
  vacuum: '<g class="dv-drive"><circle cx="12" cy="10.500" r="7.500"/><circle cx="12" cy="8" r="2"/><path d="M6 13.500q6 3.200 12 0"/></g><path d="M4 21h.01M8.500 21.500h.01M15.500 21.500h.01M20 21h.01"/>',
  kettle: '<path d="M7 20.500q-1.500-8 2-11h6q3.500 3 2 11zM9 9.500q3-2.700 6 0M12 6.700v-.7M7 13L3.500 10.500M17 11.500q4-.5 3.500 3.500-.4 2.500-2.800 3"/><g class="dv-rise"><path d="M4 8q-1.200-1.200 0-2.300t0-2.300"/></g>',
  toaster: '<path d="M3.500 12a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7.500h-16zM6 19.500V21M17 19.500V21M19.500 13.500H22"/><g class="dv-blink dv-rays"><path d="M6.500 10V5.500q2-2 4 0V10M12.500 10V5.500q2-2 4 0V10"/></g>',
  iron: '<g class="dv-drive"><path d="M3.500 17q1-6.500 8.500-6.500h5.500L19.500 17zM9 10.500q.5-3.500 4-3.500h2.500q2 0 2.300 3.500"/></g><path d="M2.500 20.500h19"/>',
  shower: '<path d="M5 21.500V6a3 3 0 0 1 3-3h3.500a3 3 0 0 1 3 3v1M9.500 10.500a5 3.500 0 0 1 10 0z"/><g class="dv-fall"><path d="M11 13v1.500M14.500 13v1.500M18 13v1.500"/></g><g class="dv-fall d2"><path d="M12.700 17v1.500M16.300 17v1.500"/></g>',
  bath: '<path d="M2.500 12h19v2a5 5 0 0 1-5 5h-9a5 5 0 0 1-5-5zM6.500 19l-1 2M17.500 19l1 2M19 12V5.500a2 2 0 0 0-4 0"/><g class="dv-rise"><path d="M6 9q-1.200-1.200 0-2.300t0-2.300"/></g><g class="dv-rise d2"><path d="M10 9q-1.200-1.200 0-2.300t0-2.300"/></g>',
  sauna: '<path d="M5 13h14v8H5zM8.500 15.500v3M12 15.500v3M15.500 15.500v3M6.500 13a2 2 0 0 1 3.200-1.600 2.500 2.500 0 0 1 4.600 0A2 2 0 0 1 17.500 13"/><g class="dv-rise"><path d="M8.5 8q-1.200-1.200 0-2.300t0-2.300"/></g><g class="dv-rise d2"><path d="M12 7q-1.200-1.200 0-2.300t0-2.300"/></g><g class="dv-rise d3"><path d="M15.5 8q-1.200-1.200 0-2.300t0-2.300"/></g>',
  grill: '<path d="M4 10.500h16a8 6 0 0 1-16 0zM9 16l-2.500 5.500M15 16l2.500 5.500M7.500 19.500h9"/><g class="dv-rise"><path d="M8 7.5q-1.200-1.200 0-2.300t0-2.300"/></g><g class="dv-rise d2"><path d="M12 7.5q-1.200-1.200 0-2.300t0-2.300"/></g><g class="dv-rise d3"><path d="M16 7.5q-1.200-1.200 0-2.300t0-2.300"/></g>',
  aquarium: '<path d="M3 4.500h18V20H3zM3 8q2.300-1.500 4.500 0t4.500 0 4.500 0T21 8"/><g class="dv-drive"><path d="M7 14.500q4-4 7.500 0-3.500 4-7.500 0zM14.500 14.500l2.500-2v4z"/></g>',
  router: '<rect x="3" y="14" width="18" height="6.500" rx="1.500"/><path d="M6.500 17.200h.01M9.500 17.200h.01M12 14v-3"/><g class="dv-blink"><path d="M9.500 8.500a3.600 3.600 0 0 1 5 0"/></g><g class="dv-blink d2"><path d="M7 5.800a7.200 7.200 0 0 1 10 0"/></g>',
  server: '<rect x="4" y="3.500" width="16" height="7" rx="1.500"/><rect x="4" y="13.500" width="16" height="7" rx="1.500"/><path d="M12 7h4.500M12 17h4.500"/><g class="dv-blink"><path d="M7.500 7h.01" stroke-width="2.600"/></g><g class="dv-blink d2"><path d="M7.500 17h.01" stroke-width="2.600"/></g>',
  computer: '<rect class="dv-glow" x="3" y="4" width="18" height="12" rx="1.500"/><path d="M8.500 20h7M12 16v4"/><g class="dv-blink dv-rays"><path d="M6.500 8h6M6.500 11.500h4"/></g>',
  gaming: '<path d="M8 7.500h8q4 0 5 6.500.7 4.500-2 4.500-2 0-3.500-3.500h-7Q7 18.500 5 18.500q-2.700 0-2-4.500 1-6.500 5-6.500zM8.500 10v3M7 11.500h3"/><g class="dv-blink"><path d="M14.800 12.700h.01M17 10.500h.01" stroke-width="2.400"/></g>',
  projector: '<rect x="2.500" y="8.500" width="14" height="8.500" rx="2"/><circle cx="12" cy="12.700" r="2.300"/><path d="M5.500 17v2M13.500 17v2M5.500 11.500h2"/><g class="dv-blink dv-rays"><path d="M18.800 10.800l2.700-1.500M19 12.800h3M18.800 14.800l2.700 1.500"/></g>',
  printer: '<path d="M7 8V3h10v5M7 17H4.500A1.500 1.500 0 0 1 3 15.500v-6A1.500 1.500 0 0 1 4.500 8h15A1.500 1.500 0 0 1 21 9.500v6a1.500 1.500 0 0 1-1.500 1.500H17M17.500 11h.01M7 14h10v7H7z"/><g class="dv-blink dv-rays"><path d="M9.500 16.500h5M9.500 18.700h3.500"/></g>',
  printer3d: '<path d="M4 3h16v18H4zM4 6h16M4 18h16M9 18v-3.500h6V18"/><g class="dv-drive"><path d="M10 6h4v2.500l-2 2-2-2z"/></g>',
  siren: '<path d="M5 18h14v3H5z"/><path class="dv-glow" d="M7 18v-5a5 5 0 0 1 10 0v5z"/><g class="dv-blink dv-rays"><path d="M12 5V2.500M5.500 8l-2-1.500M18.500 8l2-1.500"/></g>',
  faucet: '<path d="M3 10h9.500a4 4 0 0 1 4 4v1.500h-4V14H3M8 10V6.500M5 6.500h6"/><g class="dv-fall"><path d="M14.500 17.500V20"/></g>',
  sport: '<g class="dv-drive"><path d="M3.500 10v4M6.500 7v10M17.500 7v10M20.500 10v4M6.500 12h11"/></g>',
  bike: '<circle cx="5.500" cy="16" r="4"/><circle cx="18.500" cy="16" r="4"/><path d="M5.500 16L9 9h6l3.500 7M9 9l3 7H5.500M12 16l3-7M7.500 8.700h3M15 9l-.8-2.700h2.800"/><g class="dv-blink dv-rays"><path d="M12.500 1L11 3.300h2L11.500 5.600"/></g>',
  mailbox: '<path d="M3 18v-7a4 4 0 0 1 8 0v7zM7 7h10a4 4 0 0 1 4 4v7H11M12.500 18v3.500"/><g class="dv-blink"><path d="M15 12.500V9.500h3"/></g>',
  solar: '<path d="M6 9.500h13L16.500 18h-13zM12.500 9.500l-2 8.500M4.800 13.700h13M10 18v3.500M7 21.500h6"/><circle cx="18.500" cy="4.600" r="1.300"/><g class="dv-blink dv-rays"><path d="M18.500 1v1.300M14.800 4.600H16M21 4.600h1.300M16 2l.8.800M21 2l-.8.800"/></g>',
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
  ["fridge", /fridge/],
  ["vacuum", /robot-vacuum/],
  ["kettle", /kettle/],
  ["toaster", /toaster/],
  ["iron", /^iron(-outline)?$/],
  ["shower", /shower/],
  ["bath", /bathtub/],
  ["sauna", /sauna/],
  ["grill", /grill/],
  ["aquarium", /^fishbowl/],
  ["router", /^router/],
  ["server", /^(server|nas)($|-)/],
  ["computer", /^(monitor|desktop-(classic|mac|tower-monitor))$/],
  ["gaming", /^(gamepad|controller|google-controller|microsoft-xbox-controller)/],
  ["projector", /^projector(?!-screen)/],
  ["printer3d", /printer-3d/],
  ["printer", /^printer/],
  ["siren", /alarm-light/],
  ["faucet", /faucet/],
  ["sport", /dumbbell/],
  ["bike", /bicycle|^bike($|-fast)/],
  ["mailbox", /^mailbox(-outline)?$/],
  ["solar", /solar-(power|panel)/],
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
