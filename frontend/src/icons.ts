// Linien-Icons im Ambiframe-Stil (24er Raster, 1,5 px Strich) und Wetter-Zuordnung
import { t } from "./i18n";
import { html, nothing, svg, type SVGTemplateResult, type TemplateResult } from "lit";
import { unsafeSVG } from "lit/directives/unsafe-svg.js";
import { WORDS } from "./moment-words";

export const CLOUD = "M7.2 18.5h9.6a3.9 3.9 0 0 0 .5-7.77 5.3 5.3 0 0 0-10.2 1.37A3.2 3.2 0 0 0 7.2 18.5z";
export const CLOUD_HI = "M7.2 14.8h9.6a3.9 3.9 0 0 0 .5-7.77 5.3 5.3 0 0 0-10.2 1.37A3.2 3.2 0 0 0 7.2 14.8z";
const WASHER = '<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M4 7.5h16M7 5.3h.01M9.5 5.3h.01"/><circle cx="12" cy="14" r="4.2"/>';

export const PATHS: Record<string, string> = {
  news: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M7 9h5v4H7zM15 9h2.5M15 12h2.5M7 16h10.5"/>',
  book: '<path d="M12 6.5C10 5 7 4.5 3.5 4.800v13.400c3.5-.3 6.5.2 8.5 1.700 2-1.5 5-2 8.5-1.700V4.800C17 4.5 14 5 12 6.5zM12 6.5v13.400"/>',
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.1M12 19.3v2.1M2.6 12h2.1M19.3 12h2.1M5.4 5.4l1.5 1.5M17.1 17.1l1.5 1.5M5.4 18.6l1.5-1.5M17.1 6.9l1.5-1.5"/>',
  moon: '<path d="M19.5 14.6A7.8 7.8 0 0 1 9.4 4.5a7.8 7.8 0 1 0 10.1 10.1z"/>',
  cloud: `<path d="${CLOUD}"/>`,
  partly: '<path d="M8 3.2v1.3M3.2 8h1.3M4.6 4.6l.9.9M11.4 4.6l-.9.9M5.4 10.6A3 3 0 1 1 10.9 6.9"/><path d="M9.2 19.5h8.3a3.4 3.4 0 0 0 .4-6.78 4.6 4.6 0 0 0-8.9 1.2 2.8 2.8 0 0 0 .2 5.58z"/>',
  rain: `<path d="${CLOUD_HI}"/><path d="M8.6 17.6l-1 2.4M12.6 17.6l-1 2.4M16.6 17.6l-1 2.4"/>`,
  pour: `<path d="${CLOUD_HI}"/><path d="M8.2 17.4l-1.4 3.4M11.4 17.4l-1.4 3.4M14.6 17.4l-1.4 3.4M17.8 17.4l-1.4 3.4"/>`,
  snow: `<path d="${CLOUD_HI}"/><path d="M8.5 18.2h.01M12 19.8h.01M15.5 18.2h.01M10.2 21.4h.01M13.8 21.4h.01" stroke-width="2.2"/>`,
  fog: '<path d="M4 8.5h16M6.5 12.5h11M4 16.5h16"/>',
  bolt: `<path d="${CLOUD_HI}"/><path d="M12.8 15.6l-2.2 3.3h3l-2.2 3.3"/>`,
  wind: '<path d="M3 8.5h10.5A2.5 2.5 0 1 0 11 6M3 12.5h15a2.5 2.5 0 1 1-2.5 2.5M3 16.5h7"/>',
  washer: WASHER,
  dryer: WASHER + '<path d="M9.6 14.4c.8-.9 1.6-.9 2.4 0s1.6.9 2.4 0"/>',
  bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.8h-15z"/><path d="M10 20.5a2.1 2.1 0 0 0 4 0"/>',
  window: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M12 3v18M5 12h14"/>',
  door: '<path d="M6 21V3.5h12V21M4 21h16"/><path d="M14.5 12.5h.01" stroke-width="2.2"/>',
  bulb: '<path d="M9.5 17.5h5M10.3 20.5h3.4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.1v.1h5v-.1c0-.8.4-1.6 1.1-2.1A6 6 0 0 0 12 3z"/>',
  bug: '<rect x="8" y="8.5" width="8" height="11" rx="4"/><path d="M9.5 8.5V8a2.5 2.5 0 0 1 5 0v.5M8 12H4.5M8 15.5l-3 2M16 12h3.5M16 15.5l3 2M12 12v7.5"/>',
  copy: '<rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2"/><path d="M15.5 8.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h2.5"/>',
  bin: '<path d="M4.5 6.5h15M9.5 6.5V4h5v2.5M6.5 6.5l1 14h9l1-14M10 10.5v6M14 10.5v6"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.7 2.7L16 9.7"/>',
  cam: '<path d="M3.5 7.5h3l1.8-2.5h7.4l1.8 2.5h3v12h-17z"/><circle cx="12" cy="13" r="3.6"/>',
  thermo: '<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z"/>',
  flame: '<path d="M12 3c.6 3.2 5.5 5.6 5.5 11a5.500 5.500 0 0 1-11 0c0-2.200 1-3.800 2.200-5 .2 1.500.9 2.300 1.700 2.600C10 8.800 10.400 5.300 12 3z"/><path d="M12 19.500a2.400 2.400 0 0 1-2.400-2.500c0-1.500 1.300-2.200 2.400-3.700 1.100 1.500 2.400 2.200 2.400 3.700a2.400 2.400 0 0 1-2.400 2.500z"/>',
  drop: '<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  pylon: '<path d="M7.5 21.5L11 3h2l3.5 18.5M3.5 7h17M5.5 11h13M4.2 7v1.8M19.8 7v1.8M6.2 11v1.8M17.8 11v1.8M10.2 7l5 7.5M13.8 7l-5 7.5M8.8 14.5h6.4"/>',
  power: '<path d="M12 3.8v7.4M7.2 6.6a7.6 7.6 0 1 0 9.6 0"/>',
  plug: '<path d="M9 3v5M15 3v5M6.5 8h11v3a5.5 5.5 0 0 1-11 0zM12 16.5V21"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8h.01"/>',
  rewind: '<path d="M4.2 13.5a8 8 0 1 0 1.9-7"/><path d="M5.6 2.8v4h4"/><path d="M12 8v4.4l3 1.8"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  text: '<path d="M5 6h14M12 6v12M9 18h6"/>',
  chart: '<path d="M4 19h16"/><path d="M5 15l4.5-5 4 3L20 6"/>',
  image: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4.5 4 3.5 3-2.5 4.5 3.5"/>',
  list: '<path d="M9 7h11M9 12h11M9 17h11"/><path d="M4.5 7h.01M4.5 12h.01M4.5 17h.01"/>',
  grip: '<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" stroke-width="2.4"/>',
  dots: '<circle cx="6" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18" cy="12" r="1"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  back: '<path d="M15 6l-6 6 6 6"/>',
  fan: '<circle cx="12" cy="12" r="1.8"/><path d="M12 10.2C9.4 8.6 9.3 3.5 12.6 3.5c3 0 3 3.700.9 6.900M13.6 12.900c2.700-1.400 7.100 1.100 5.500 3.900-1.500 2.600-4.700.8-6.400-2.600M10.400 12.900c-.1 3-4.500 5.600-6.100 2.800-1.500-2.600 1.700-4.400 5.500-4.200"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  redo: '<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',
  forward: '<path d="M9 6l6 6-6 6"/>',
  shutter: '<rect x="4" y="3.5" width="16" height="17" rx="1.5"/><path d="M4 7.5h16M4 11h16M4 14.5h16M4 18h16"/>',
  shutter_open: '<rect x="4" y="3.5" width="16" height="17" rx="1.5"/><path d="M4 7h16"/>',
  awning: '<path d="M3 8h18"/><path d="M4.5 8v2.5h15V8"/>',
  awning_out: '<path d="M3 7.5h18l-2.5 8h-13z"/><path d="M5.5 15.5q1.6 2 3.25 0q1.6 2 3.25 0q1.6 2 3.25 0q1.6 2 3.25 0"/>',
  stop: '<rect x="6.5" y="6.5" width="11" height="11" rx="1.5"/>',
  pause: '<path d="M9 5.5v13M15 5.5v13"/>',
  prev_track: '<path d="M18 6v12l-9-6zM6 6v12"/>',
  next_track: '<path d="M6 6v12l9-6zM18 6v12"/>',
  minus: '<path d="M5.5 12h13"/>',
  plus: '<path d="M12 5.5v13M5.5 12h13"/>',
  play: '<path d="M8 5.5l11 6.5-11 6.5z"/>',
  mute: '<path d="M4.5 9.5h3.5l4.5-4v13l-4.5-4H4.5z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
  speaker: '<path d="M4.5 9.5h3.5l4.5-4v13l-4.5-4H4.5z"/><path d="M16 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
  reload: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v4h-4"/>',
  expand: '<path d="M14 5h5v5M10 19H5v-5M19 5l-6 6M5 19l6-6"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M11 18.5h2"/>',
  tablet: '<rect x="4.5" y="3" width="15" height="18" rx="2"/><path d="M11 18h2"/>',
  reply: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
  share: '<circle cx="17.5" cy="5.5" r="2.5"/><circle cx="6.5" cy="12" r="2.5"/><circle cx="17.5" cy="18.5" r="2.5"/><path d="m8.7 10.7 6.6-3.9M8.7 13.3l6.6 3.9"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  eye_off: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/><path d="m4 4 16 16"/>',
  palette: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.8 1.8-1.7 0-1.3-1.1-1.6-1.1-2.7 0-.9.7-1.6 1.6-1.6h2.2a4 4 0 0 0 4-4C20.5 6.6 16.7 3.5 12 3.5z"/><circle cx="7.5" cy="11.5" r="1"/><circle cx="9.5" cy="7.5" r="1"/><circle cx="14.5" cy="7.5" r="1"/>',
  carousel: '<rect x="6.5" y="5" width="11" height="14" rx="2"/><path d="M3 7v10M21 7v10"/>',
  pulse: '<path d="M3 12h4l2-4 3 8 2-4h7"/>',
  check_on: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/>',
  check_off: '<rect x="4" y="4" width="16" height="16" rx="3"/>',
  watch: '<rect x="7" y="6.5" width="10" height="11" rx="2.6"/><path d="M9 6.5l.6-3.5h4.8l.6 3.5M9 17.5l.6 3.5h4.8l.6-3.5"/>',
  battery: '<rect x="3" y="7.5" width="16" height="9" rx="2"/><path d="M21 10.5v3"/><path d="M6 10.5v3" stroke-width="2.2"/>',
  // Elektro-Limousine im Profil (Fließheck, flache Haube) – schlichter als die Frontansicht
  car: '<path d="M3.7 16.5H2.7a.7.7 0 0 1-.7-.7v-2c0-.7.4-1.2 1-1.4l2.6-.8C7.4 9.6 9.4 8.2 12 8.2h1.6c1.4 0 2.6.6 3.5 1.6l1.6 1.9 2.2.5c.9.2 1.5.9 1.5 1.8v1.8a.7.7 0 0 1-.7.7h-1.6"/><path d="M7.5 16.5h8"/><circle cx="5.6" cy="16.5" r="1.9"/><circle cx="17.4" cy="16.5" r="1.9"/><path d="M6.2 11.5h12.3"/>',
  robot: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6.6 8.6a6.8 6.8 0 0 1 10.8 0"/>',
  person: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.6 3.6-5.6 7-5.6s6.2 2 7 5.6"/>',
  home: '<path d="M4 11l8-6.5 8 6.5M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
  solar: '<path d="M3.5 18l2-8h13l2 8z"/><path d="M4.6 14h14.8M9.2 10l-.9 8M14.8 10l.9 8"/><path d="M12 2.8v2.4M7.4 4.3l1.1 1.6M16.6 4.3l-1.1 1.6"/>',
  charge: '<path d="M13 3L6 13.5h5L10 21l7-10.5h-5z"/>',
  leaf: '<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z"/><path d="M5 19c3-4 6-6.5 9-8"/>',
  warning: '<path d="M12 4l9 16H3z"/><path d="M12 10v4.5M12 17.3h.01"/>',
  pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  euro: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.6a4 4 0 1 0 0 6.8M7.5 11h6M7.5 13.2h6"/>',
  motion: '<path d="M12 12h.01" stroke-width="2.4"/><path d="M8.6 8.6a4.8 4.8 0 0 0 0 6.8M15.4 8.6a4.8 4.8 0 0 1 0 6.8M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  unlock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 7.7-1.5"/>',
  gauge: '<path d="M4.5 17a8 8 0 1 1 15 0"/><path d="M12 13l3.5-4"/>',
  leak: '<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z"/><path d="M9 14.5a3 3 0 0 0 3 3"/>',
  music: '<path d="M9 17.5V5.5l10-2v12"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/><path d="M9 9.5l10-2"/>',
  page: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9h17M9 9v10.5"/>',
  tv: '<rect x="2.5" y="4.5" width="19" height="12.5" rx="1.8"/><path d="M8.5 20.5h7M12 17v3.5"/>',
  sparkle: '<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9-1.9 5.1-1.9-5.1-5.1-1.9 5.1-1.9z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
  cat: '<path d="M5 9.5V4l4 3h6l4-3v5.5c0 5-3.1 9.5-7 9.5s-7-4.5-7-9.5z"/><path d="M9.5 12h.01M14.5 12h.01" stroke-width="2.2"/><path d="M10.8 15c.7.5 1.7.5 2.4 0"/>',
  printer: '<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M4 8h16M8 13.5h8M10 16.5h4M12 8v3.5"/>',
  wifi: '<path d="M3 9.5a13 13 0 0 1 18 0M6 13a8.5 8.5 0 0 1 12 0M9 16.5a4 4 0 0 1 6 0"/><path d="M12 19.5h.01" stroke-width="2.4"/>',
  garage: '<path d="M3 20.5V9.5L12 4l9 5.5v11"/><path d="M6.5 20.5v-9h11v9M6.5 14.5h11M6.5 17.5h11"/>',
  timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.5M9.5 3h5M12 3v2.5M18.5 6.5l1.5-1.5"/>',
  train: '<rect x="5.5" y="3" width="13" height="14" rx="3"/><path d="M5.5 10.5h13M9 14h.01M15 14h.01M8.5 17l-2 3.5M15.5 17l2 3.5"/>',
  film: '<rect x="3.5" y="9.5" width="17" height="11" rx="1.8"/><path d="M3.6 9.5L3 6.2l15.8-3 .7 3.3z"/><path d="M8.3 5.2l1.9 3.1M13.4 4.2l1.9 3.1"/>',
  food: '<path d="M7.5 11v9.5M4.8 3.5v4.3A2.7 2.7 0 0 0 7.5 10.5a2.7 2.7 0 0 0 2.7-2.7V3.5M7.5 3.5v5"/><path d="M17.5 20.5V3.5c-2 .8-3.3 3.2-3.3 6.3v3.7h3.3"/>',
  sofa: '<path d="M5.5 10.5V8A2.5 2.5 0 0 1 8 5.5h8A2.5 2.5 0 0 1 18.5 8v2.5"/><path d="M3 12.3a1.8 1.8 0 0 1 3.6 0v2.2h10.8v-2.2a1.8 1.8 0 0 1 3.6 0v5.2H3z"/><path d="M5.5 17.5v2M18.5 17.5v2"/>',
  dawn: '<path d="M3 18.5h18M7 15a5 5 0 0 1 10 0"/><path d="M12 4v2.7M4.6 7.7l1.8 1.8M19.4 7.7l-1.8 1.8M2.8 14.8h1.7M19.5 14.8h1.7"/>',
  flower: '<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8c0-2.4 1.2-3.8 2.4-3.8s1.6 1.6.6 3.4M14.2 9c2.4 0 3.8 1.2 3.8 2.4s-1.6 1.6-3.4.6M12 11.2c0 2.4-1.2 3.8-2.4 3.8S8 13.4 9 11.6M9.8 9C7.4 9 6 7.8 6 6.6s1.6-1.6 3.4-.6M12 11.5V21M12 17c1.5-2 3.5-2.5 5-2"/>',
  // Familie: Fächer, Gerichte, Aufgaben
  ball: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8.200l3.6 2.6-1.4 4.300H9.800l-1.4-4.300zM12 8.200V3.500M15.6 10.800l4.4-1.500M14.2 15.100l2.8 3.900M9.8 15.100L7 19M8.4 10.800L4 9.3"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.500c2.6 2.4 3.6 5.2 3.6 8.500s-1 6.1-3.6 8.500c-2.6-2.4-3.6-5.2-3.6-8.500s1-6.1 3.6-8.500z"/>',
  math: '<path d="M4.5 7.500h5.500M7.250 4.750v5.500M14 7.500h5.500M5.3 14.300l3.9 3.900M9.2 14.300l-3.9 3.900M14 14.800h5.500M14 17.700h5.5"/>',
  flask: '<path d="M9.5 3.500h5M10.5 3.500v6l-5 8.500A1.7 1.7 0 0 0 7 20.500h10a1.7 1.7 0 0 0 1.5-2.500l-5-8.500v-6M8 14.500h8"/>',
  swim: '<circle cx="17" cy="8.5" r="2"/><path d="M3 18c1.5-1.3 3-1.3 4.5 0s3 1.3 4.5 0 3-1.3 4.5 0 3 1.3 4.5 0M5.5 14.500L11 9l4.5 5M11 9L7.5 7"/>',
  pencil: '<path d="M4.5 19.500l1-4L16 5a2.1 2.1 0 0 1 3 3L8.5 18.500zM14 7l3 3"/>',
  touch: '<path d="M9.5 12V5.6a1.6 1.6 0 0 1 3.2 0v5l4.3 1a2.4 2.4 0 0 1 1.9 2.7l-.6 3.7a3.2 3.2 0 0 1-3.2 2.7h-2.3a3.2 3.2 0 0 1-2.5-1.2l-4.2-5.2a1.5 1.5 0 0 1 2.2-2z"/><path d="M6.2 7.2a5 5 0 0 1 9.8-2"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6"/>',
  keyboard: '<rect x="2.5" y="6" width="19" height="12.5" rx="2"/><path d="M6.2 9.8h.01M9.1 9.8h.01M12 9.8h.01M14.9 9.8h.01M17.8 9.8h.01M6.2 12.6h.01M17.8 12.6h.01M9 15.4h6"/>',
  tick: '<path d="M5.5 12.5l4.5 4.5 8.5-10"/>',
  star: '<path d="M12 3.800l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>',
  bed: '<path d="M3.5 6v13M3.5 16h17v3M20.5 16v-3a2.5 2.5 0 0 0-2.5-2.500h-8V16"/><circle cx="6.8" cy="12.6" r="1.6"/>',
  brush: '<path d="M3.5 14h17v3h-17zM14 14v-4M16.2 14v-4M18.4 14v-4M13.5 10h5.5"/>',
  paw: '<path d="M12 12.500c-2.5 0-4.5 2.5-4.5 4.5 0 1.5 1.2 2.2 2.5 2 .8-.1 1.3-.3 2-.3s1.2.2 2 .3c1.3.2 2.5-.5 2.5-2 0-2-2-4.5-4.5-4.500z"/><path d="M5.5 11.200v.6M9.4 7v.8M14.6 7v.8M18.5 11.200v.6" stroke-width="3"/>',
  backpack: '<path d="M6 20.500V11a6 6 0 0 1 12 0v9.500zM9.5 5.500V4A1.5 1.5 0 0 1 11 2.500h2A1.5 1.5 0 0 1 14.5 4v1.500M6 14.500h12M9.5 14.500V17h5v-2.500M9.5 9.500h5"/>',
  pizza: '<path d="M12 20.500L4 6.500c5-2.6 11-2.6 16 0zM5.4 9c4.2-2 9-2 13.2 0"/><path d="M10.2 12.200h.01M13.8 11.800h.01M12 15.600h.01" stroke-width="2.2"/>',
  soup: '<path d="M3.5 12h17a8.5 8.5 0 0 1-5 7.500h-7a8.5 8.5 0 0 1-5-7.500zM9 8.500c-1-1.2 1-2.3 0-3.500M12.5 8.500c-1-1.2 1-2.3 0-3.500M16 8.500c-1-1.2 1-2.3 0-3.5"/>',
  pasta: '<path d="M3.5 12h17a8.5 8.5 0 0 1-5 7.500h-7a8.5 8.5 0 0 1-5-7.500zM6 12c0-2.2 1.4-3.7 3-3.700S12 9.8 12 12M9.5 8.300C10.3 7 11.6 6.5 13 6.500c2.3 0 4 2 4 5.500M15 7l4.5-4"/>',
  fish: '<path d="M3.5 12c3-4.5 9-6 13-1.800L20.5 7v10l-4-3.200c-4 4.2-10 2.7-13-1.800z"/><path d="M7.6 11.300h.01" stroke-width="2.2"/>',
  meat: '<path d="M9 15c-2.5-2.5-1.5-7 1.5-9.500s7-2.5 8.5-1 1.5 5.5-1 8.5-7 4-9 2zM9 15l-3.3 3.300M5.7 18.300a1.6 1.6 0 1 1-1.9.9 1.6 1.6 0 1 1 .9-1.9"/>',
  burger: '<path d="M4 10.500C4 7 7.5 5 12 5s8 2 8 5.500zM3.5 13.500h17M5 16.500h14v.5a2.5 2.5 0 0 1-2.5 2.500h-9A2.5 2.5 0 0 1 5 17z"/>',
  egg: '<circle cx="9.8" cy="9.8" r="6.3"/><circle cx="9.8" cy="9.8" r="2.4"/><path d="M14.4 14.4l5.8 5.8" stroke-width="2.4"/>',
};

export const iconSvg = (name: string | undefined, cls = ""): SVGTemplateResult =>
  svg`<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${unsafeSVG(PATHS[name ?? ""] ?? PATHS.info)}</svg>`;

/** Ambiframe-Zeichen (kräftige Mini-Fassung aus docs/brand): Rahmen in Textfarbe, Lichtpunkt in Markenbernstein. */
export const brandMark = (size = 20): SVGTemplateResult =>
  svg`<svg class="brand-mark" viewBox="0 0 128 128" width=${size} height=${size} style="flex:none" aria-hidden="true">
    <path d="M110 61.81V80A18 18 0 0 1 92 98H36A18 18 0 0 1 18 80V48A18 18 0 0 1 36 30H78.19" fill="none"
      stroke="currentColor" stroke-width="11" stroke-linecap="round"/>
    <circle cx="104" cy="36" r="15" fill="#F4B14A"/></svg>`;

const CONDITIONS: Record<string, [string, string]> = {
  sunny: ["sun", "Sonnig"],
  "clear-night": ["moon", "Klar"],
  partlycloudy: ["partly", "Teils bewölkt"],
  cloudy: ["cloud", "Bewölkt"],
  rainy: ["rain", "Regen"],
  pouring: ["pour", "Starkregen"],
  snowy: ["snow", "Schnee"],
  "snowy-rainy": ["snow", "Schneeregen"],
  hail: ["snow", "Hagel"],
  fog: ["fog", "Nebel"],
  lightning: ["bolt", "Gewitter"],
  "lightning-rainy": ["bolt", "Gewitter"],
  windy: ["wind", "Windig"],
  "windy-variant": ["wind", "Windig"],
  exceptional: ["bolt", "Unwetter"],
};

export const weatherIcon = (c?: string): string => CONDITIONS[c ?? ""]?.[0] ?? "cloud";
export const weatherLabel = (c?: string): string => (CONDITIONS[c ?? ""] ? t(CONDITIONS[c ?? ""][1]) : (c ?? "–"));

/** mdi:-Icons der Konfiguration auf eigene Linien-Icons abbilden, sonst HA-Icon verwenden. */
export const MDI_MAP: Record<string, string> = {
  // Häufige Symbole aus echten Konfigurationen: gleiche Linienoptik statt gefüllter HA-Symbole
  "mdi:account-alert": "person",
  "mdi:account-multiple": "person",
  "mdi:alert-circle": "warning",
  "mdi:battery-alert": "battery",
  "mdi:bell-outline": "bell",
  "mdi:car-battery": "battery",
  "mdi:car-door": "car",
  "mdi:car-door-lock": "lock",
  "mdi:home-alert": "home",
  "mdi:party-popper": "sparkle",
  "mdi:cake-variant": "sparkle",
  "mdi:printer-3d-nozzle-alert": "printer",
  "mdi:printer-3d-off": "printer",
  "mdi:robot-vacuum-alert": "robot",
  "mdi:sun-wireless-outline": "solar",
  "mdi:weather-pouring": "pour",
  "mdi:window-open-variant": "window",
  "mdi:walk": "motion",
  "mdi:awning-outline": "awning_out",
  "mdi:awning": "awning_out",
  "mdi:window-shutter": "shutter",
  "mdi:window-shutter-open": "shutter_open",
  "mdi:radiator": "thermo",
  "mdi:radiator-off": "thermo",
  "mdi:garage": "garage",
  "mdi:garage-open": "garage",
  "mdi:air-humidifier": "drop",
  "mdi:pine-tree": "leaf",
  "mdi:school-outline": "backpack",
  "mdi:microphone": "mic",
  "mdi:silverware-fork-knife": "food",
  "mdi:star-check-outline": "star",
  "mdi:beach": "sun",
  // Studio-Bedienung: eigene Zeichnungen, damit sie auch ohne HA-Symbolsatz (Demo) erscheinen
  "mdi:view-carousel-outline": "carousel",
  "mdi:motion-play-outline": "pulse",
  "mdi:palette-outline": "palette",
  "mdi:bell-ring-outline": "bell",
  "mdi:tablet": "tablet",
  "mdi:ticker": "text",
  "mdi:image-multiple-outline": "image",
  "mdi:share-variant-outline": "share",
  "mdi:eye-outline": "eye",
  "mdi:eye-off-outline": "eye_off",
  "mdi:magnify": "search",
  "mdi:dots-vertical": "dots",
  "mdi:heart-pulse": "pulse",
  "mdi:bug-outline": "bug",
  "mdi:checkbox-marked-outline": "check_on",
  "mdi:checkbox-blank-outline": "check_off",
  "mdi:undo-variant": "undo",
  "mdi:washing-machine": "washer",
  "mdi:power-plug": "plug",
  "mdi:transmission-tower": "pylon",
  "mdi:fan": "wind",
  "mdi:thermostat": "thermo",
  "mdi:tumble-dryer": "dryer",
  "mdi:bell": "bell",
  "mdi:timer-outline": "timer",
  "mdi:timer-sand": "timer",
  "mdi:train": "train",
  "mdi:bus": "train",
  "mdi:flower-pollen": "flower",
  "mdi:flower": "flower",
  "mdi:pin-outline": "pin",
  "mdi:calendar-clock": "calendar",
  "mdi:radar": "rain",
  "mdi:weather-sunset": "sun",
  "mdi:doorbell": "bell",
  "mdi:window-open": "window",
  "mdi:door-open": "door",
  "mdi:lightbulb": "bulb",
  "mdi:lightbulb-outline": "bulb",
  "mdi:message-reply-text-outline": "reply",
  "mdi:trash-can": "bin",
  "mdi:delete-outline": "bin",
  "mdi:content-copy": "copy",
  "mdi:thermometer": "thermo",
  "mdi:water-percent": "drop",
  "mdi:fire": "flame",
  "mdi:calendar": "calendar",
  "mdi:cctv": "cam",
  "mdi:car": "car",
  // Widget-Katalog: alle Symbole aus derselben Linien-Familie statt gefüllter MDI-Symbole
  "mdi:clock-outline": "clock",
  "mdi:clock-time-four-outline": "clock",
  "mdi:clock-digital": "clock",
  "mdi:calendar-today": "calendar",
  "mdi:calendar-today-outline": "calendar",
  "mdi:format-text": "text",
  "mdi:chart-line": "chart",
  "mdi:chart-box-outline": "chart",
  "mdi:podium": "chart",
  "mdi:gauge": "gauge",
  "mdi:image-outline": "image",
  "mdi:weather-partly-cloudy": "partly",
  "mdi:numeric": "text",
  "mdi:home-thermometer-outline": "thermo",
  "mdi:list-status": "list",
  "mdi:format-list-bulleted": "list",
  "mdi:format-list-checks": "list",
  "mdi:dots-horizontal": "dots",
  "mdi:dots-grid": "grid",
  "mdi:battery-heart-variant": "battery",
  "mdi:creation-outline": "page",
  "mdi:qrcode": "wifi",
  "mdi:newspaper-variant-outline": "page",
  "mdi:book-open-page-variant-outline": "page",
  "mdi:map-marker-radius": "pin",
  "mdi:car-clock": "car",
  "mdi:doorbell-video": "bell",
  "mdi:card-outline": "page",
  "mdi:car-electric": "car",
  "mdi:robot-vacuum": "robot",
  "mdi:account": "person",
  "mdi:home": "home",
  "mdi:solar-power": "solar",
  "mdi:solar-panel": "solar",
  "mdi:lightning-bolt": "charge",
  "mdi:flash": "charge",
  "mdi:leaf": "leaf",
  "mdi:alert": "warning",
  "mdi:map-marker": "pin",
  "mdi:currency-eur": "euro",
  "mdi:motion-sensor": "motion",
  "mdi:lock": "lock",
  "mdi:lock-open": "unlock",
  "mdi:water-alert": "leak",
  "mdi:weather-sunny": "sun",
  "mdi:weather-rainy": "rain",
  "mdi:air-filter": "leaf",
  "mdi:brightness-5": "sun",
  "mdi:music": "music",
  "mdi:cat": "cat",
  "mdi:printer-3d": "printer",
  "mdi:wifi": "wifi",
  "mdi:music-note": "music",
  "mdi:speaker": "music",
};

/** Eigenes Symbol unter seinem kurzen oder seinem mdi-Namen */
export const icon = (name?: string) => iconSvg(name ? MDI_MAP[name] ?? name : undefined);

/**
 * Beliebiges Icon: eigene Linien-Icons (z. B. „car“), bekannte mdi:-Namen werden darauf abgebildet,
 * alle anderen mdi:-Icons zeichnet Home Assistant selbst (<ha-icon>).
 */
export const anyIcon = (name: string | undefined, cls = ""): SVGTemplateResult | TemplateResult => {
  if (!name) return iconSvg(undefined, cls);
  if (PATHS[name]) return iconSvg(name, cls);
  if (MDI_MAP[name]) return iconSvg(MDI_MAP[name], cls);
  if (name.includes(":") && customElements.get("ha-icon")) {
    return html`<ha-icon class="ic ${cls}" icon=${name} style="--mdc-icon-size:1em;width:1em;height:1em;display:inline-flex"></ha-icon>`;
  }
  return iconSvg(undefined, cls);
};

/* ───────── Mülltonnen: deutsche Tonne in ihrer Farbe, Gelber Sack als Sack ───────── */

export const BIN_COLORS: Record<string, string> = {
  bio: "#7a5532",
  braun: "#7a5532",
  gelb: "#f0c419",
  wertstoff: "#f0c419",
  verpackung: "#f0c419",
  papier: "#2f6fb8",
  blau: "#2f6fb8",
  glas: "#3f8f4e",
  grün: "#3f8f4e",
  rest: "#4a4e54",
  grau: "#4a4e54",
  schwarz: "#2e3135",
  // englisch, französisch, niederländisch – Farbwörter zuerst, dann das Material
  brown: "#7a5532",
  yellow: "#f0c419",
  jaune: "#f0c419",
  geel: "#f0c419",
  gele: "#f0c419",
  blue: "#2f6fb8",
  bleu: "#2f6fb8",
  blauw: "#2f6fb8",
  green: "#3f8f4e",
  verte: "#3f8f4e",
  groen: "#3f8f4e",
  black: "#2e3135",
  organic: "#7a5532",
  compost: "#7a5532",
  food: "#7a5532",
  gft: "#7a5532",
  paper: "#2f6fb8",
  cardboard: "#2f6fb8",
  carton: "#2f6fb8",
  karton: "#2f6fb8",
  recycl: "#f0c419",
  plasti: "#f0c419",
  pmd: "#f0c419",
  verre: "#3f8f4e",
};

/** Farbe einer Tonne: eigene Farbe, sonst aus dem Namen („Biotonne“ → braun), sonst Restmüll-Grau */
export const binColor = (name = "", color?: string): string =>
  color ?? BIN_COLORS[Object.keys(BIN_COLORS).find((k) => name.toLowerCase().includes(k)) ?? "rest"];

/** Sack statt Tonne, in allen Sprachen der Oberfläche */
export const SACK = /s[aä]ck|beutel|\bbags?\b|\bsacs?\b|\bzak(ken)?\b/i;

/** Bewegung der Tonne: am Abend vorher rollt sie an die Straße, am Abholtag klappt nur der Deckel, sonst steht sie */
export const binAct = (days: number | null | undefined, hour = new Date().getHours()) => (days === 1 && hour >= 15 ? "sc-open-lid sc-roll" : days === 0 || days === 1 ? "sc-open-lid" : "");

/** Sonderabfuhren: keine Tonne, sondern was am Straßenrand steht */
const EXTRA_WASTE: Record<string, (c: string) => SVGTemplateResult> = {
  tree: (c) => svg`<path d="M12 2.300l4 5.200h-2.200l3.600 4.900H15l4.200 5.600H4.800L9 12.400H6.600l3.600-4.900H8z" fill=${c || "#3f8f4e"} fill-opacity=".85" /><path d="M12 18v3.400M9.300 21.400h5.400" />`,
  bulky: (c) => svg`<path d="M5 12.500V9a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3.500" fill=${c || "#8a6f5a"} fill-opacity=".6" /><path d="M2.800 13.500a2 2 0 0 1 4 0V15h10.400v-1.500a2 2 0 0 1 4 0v5H2.800z" fill=${c || "#8a6f5a"} fill-opacity=".85" /><path d="M5 18.500V21M19 18.500V21M12 6v9" />`,
  hazard: (c) => svg`<path d="M12 2.800l9.200 9.200-9.200 9.200L2.800 12z" fill=${c || "#d9822b"} fill-opacity=".85" /><path d="M12 7.600v5.200M12 16h.01" stroke-width="1.900" />`,
  ewaste: (c) => svg`<path d="M12 7.500L8.500 3M12 7.500L15.500 3M7 19.500V21M17 19.500V21" /><rect x="3" y="7.500" width="18" height="12" rx="2" fill=${c || "#6b7480"} fill-opacity=".85" /><rect x="5.600" y="10" width="9" height="7" rx="1" fill="var(--af-bg, #fff)" fill-opacity=".7" /><path d="M17.800 11.500h.01M17.800 14.500h.01" stroke-width="1.900" />`,
  clothes: (c) => svg`<path d="M8.300 3.800q3.700 2.800 7.400 0l5.500 3-2 4.200-2.400-.9v10.400H7.200V10.100l-2.400.9-2-4.200z" fill=${c || "#4c7fb5"} fill-opacity=".85" />`,
  garden: (c) => svg`<path d="M12 21.500V10.500" /><path d="M12 15.500C6 15.500 4 11 4.500 7c5 0 7.500 3.300 7.500 8.500zM12 11.800c0-5 2.700-8.800 8-9.300.500 5.500-2.700 9.300-8 9.300z" fill=${c || "#3f8f4e"} fill-opacity=".85" />`,
};
const extraWaste = (name: string) => {
  const kind = WORDS.find(([, re]) => re.test(name))?.[0] ?? "";
  return EXTRA_WASTE[kind === "wastetree" ? "tree" : kind];
};

/** Gezeichnete Mülltonne (Deckel, Griff, Räder) – „Gelber Sack“ o. ä. wird ein zugebundener Sack */
export const binIcon = (name = "", color?: string, act: "" | "sc-open-lid" | "sc-open-lid sc-roll" = ""): SVGTemplateResult => {
  const c = binColor(name, color);
  const extra = extraWaste(name);
  const curb = act.includes("roll") ? svg`<path class="sc-curb" d="M-2 23.6h28"/>` : nothing;
  return svg`<svg class="binic sc ${act}" style="filter:var(--af-bin-filter,var(--af-night-dim,none))" viewBox="0 0 24 24" fill="none" stroke="var(--af-ink, currentColor)" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${curb}<g class="sc-bin">${
    extra
      ? extra(color ?? "")
      : SACK.test(name)
      ? svg`<path d="M9 8C5.6 10.4 4.6 15.2 5.6 19c.5 1.9 2.6 2.7 6.4 2.7s5.9-.8 6.4-2.7c1-3.8 0-8.6-3.4-11z" fill=${c} fill-opacity=".85" />
        <path d="M9.2 12.2c.5 2.5.3 4.8-.4 6.8M14.6 12.2c-.3 2.4 0 4.7.6 6.8" stroke-opacity=".4" stroke-width="1" />
        <path d="M9 8h6M10.2 8 8.6 3.6c1.2.7 2.2.8 3.4.2 1.2.6 2.2.5 3.4-.2L13.8 8" fill=${c} />`
      : svg`<path d="M6 7.2 7.2 20a1.3 1.3 0 0 0 1.3 1.2h7A1.3 1.3 0 0 0 16.8 20L18 7.2" fill=${c} fill-opacity=".85" />
        <path d="M10.1 10.8v6.6M13.9 10.8v6.6" stroke-opacity=".4" stroke-width="1" />
        <g class="sc-lid"><path d="M9.2 3.9V2.7h5.6v1.2" /><rect x="4.2" y="3.9" width="15.6" height="3.3" rx="1.2" fill=${c} /></g>`
  }</g></svg>`;
};
