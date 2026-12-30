// Piktogramme für Ereignisse (Countdown): zweifarbig – Linie in Schriftfarbe, Fläche (.f) in einem Hauch Akzent, passt so zu jedem Stil
import { svg, type SVGTemplateResult, type TemplateResult } from "lit";
import { unsafeSVG } from "lit/directives/unsafe-svg.js";
import { anyIcon } from "../icons";
import { WORDS as OCCASIONS } from "../moment-words";

const ART: Record<string, string> = {
  tree: '<path class="f" d="M24 8l8 10h-4l8 10h-5l8 10H9l8-10h-5l8-10h-4z"/><path d="M24 38v6M20 44h8"/><path class="a s" d="M24 .8l1.700 3.500 3.900.500-2.900 2.700.8 3.800L24 9.500l-3.500 1.800.8-3.800-2.900-2.700 3.900-.5z"/><path class="a t1" d="M21 23h.01M29 34h.01"/><path class="a t2" d="M27 28h.01M19 33h.01"/>',
  party: '<path class="f" d="M7 42l9-24 15 15z"/><path d="M12 29l8 8M15 21l13 13"/><path class="a" d="M26 16c3-2 2-6 0-9M33 24c2-4 6-3 9-5M31 14l5-5"/><path class="a c" d="M35 5h.01M42 11h.01M40 29h.01M20 9h.01"/>',
  beach: '<path class="f" d="M7 22a16 16 0 0 1 30-6z"/><path d="M22 19l7 20M17 7.500q-3 6-2 12M22.500 6q5 4 7 12"/><path class="w" d="M5 41q4-4 8 0t8 0t8 0t8 0t7-1"/><circle class="a" cx="40" cy="26" r="3.500"/>',
  cake: '<path class="f" d="M8 26a4 4 0 0 1 4-4h24a4 4 0 0 1 4 4v14H8z"/><path d="M5 40h38M8 29q4 5 8 0t8 0t8 0t8 0"/><path d="M16 22v-7M24 22v-7M32 22v-7"/><path class="a" d="M16 11q-2-2 0-5q2 3 0 5zM24 11q-2-2 0-5q2 3 0 5zM32 11q-2-2 0-5q2 3 0 5z"/>',
  gift: '<rect class="f" x="8" y="21" width="32" height="21" rx="2"/><rect x="5" y="14" width="38" height="7" rx="1.500"/><path class="a" d="M24 14v28M24 14c-9 0-11-9-5-9 4 0 5 5 5 9zM24 14c9 0 11-9 5-9-4 0-5 5-5 9z"/>',
  plane: '<path class="f" d="M43 6c-2-2-5-1-7 1l-7 7L10 9l-3 3 15 9-7 7-6-1-3 3 8 4 4 8 3-3-1-6 7-7 9 15 3-3-5-19 7-7c2-2 3-4 2-6z"/>',
  suitcase: '<rect class="f" x="6" y="15" width="36" height="25" rx="4"/><path d="M17 15V9a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6"/><path class="a" d="M14 15v25M34 15v25"/>',
  heart: '<path class="f" d="M24 41C12 32 6 26 6 18a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 8-6 14-18 23z"/><path class="a" d="M12 18a4 4 0 0 1 4-4"/>',
  rings: '<circle class="f" cx="17" cy="29" r="12"/><circle cx="31" cy="29" r="12"/><path class="a" d="M12 12l5 5 5-5-2.500-4h-5z"/>',
  egg: '<path class="f" d="M24 5c8 0 14 13 14 23a14 14 0 0 1-28 0C10 18 16 5 24 5z"/><path class="a" d="M12 20l4 4 4-4 4 4 4-4 4 4 4-4"/><path d="M11 32h26"/>',
  pumpkin: '<path class="f" d="M24 15c4-3 18-2 18 12S32 42 24 40c-8 2-18 1-18-13s14-15 18-12z"/><path d="M24 15q0-7 5-8"/><path class="a" d="M14 25l3-4 3 4zM28 25l3-4 3 4zM14 31q10 7 20 0"/>',
  school: '<path class="f" d="M24 10L4 19l20 9 20-9z"/><path d="M12 23v10q12 8 24 0V23"/><path class="a" d="M44 19v11l-2 6h4l-2-6"/>',
  ball: '<circle class="f" cx="24" cy="24" r="18"/><path class="a" d="M24 16l8 6-3 9H19l-3-9z"/><path d="M24 16V6M32 22l9-3M29 31l6 8M19 31l-6 8M16 22l-9-3"/>',
  music: '<circle class="f" cx="13" cy="37" r="5"/><circle class="f" cx="35" cy="33" r="5"/><path d="M18 37V12l22-5v26"/><path class="a" d="M18 19l22-5"/>',
  ticket: '<path class="f" d="M5 14h38v7a4 4 0 0 0 0 8v7H5v-7a4 4 0 0 0 0-8z"/><path class="a" d="M31 15v4M31 23v4M31 31v4"/><path d="M12 22h12M12 28h8"/>',
  home: '<path class="f" d="M9 22v20h30V22"/><path d="M4 25L24 7l20 18"/><path class="a" d="M20 42V30h8v12"/>',
  train: '<rect class="f" x="11" y="5" width="26" height="30" rx="6"/><path d="M11 21h26M16 35l-5 8M32 35l5 8M14 40h20"/><path class="a" d="M18 28h.01M30 28h.01"/>',
  car: '<path class="f" d="M5 34v-8l6-3 4-10h18l4 10 6 3v8z"/><path d="M12 23h25"/><circle class="a" cx="14" cy="35" r="4"/><circle class="a" cx="34" cy="35" r="4"/>',
  tent: '<path class="f" d="M24 9L5 40h38z"/><path class="a" d="M24 22l-7 18h14z"/><path d="M24 9l-3-4M24 9l3-4"/>',
  baby: '<circle class="f" cx="24" cy="26" r="16"/><path d="M24 10q-1-6 4-5M8 26q-4 0-3 4M40 26q4 0 3 4"/><path class="a" d="M18 25h.01M30 25h.01M18 32q6 5 12 0"/>',
  sun: '<circle class="f" cx="24" cy="24" r="9"/><path class="a" d="M24 4v5M24 39v5M4 24h5M39 24h5M10 10l3.500 3.500M34.500 34.500L38 38M10 38l3.500-3.500M34.500 13.500L38 10"/>',
  mountain: '<path class="f" d="M4 40l14-24 8 13 5-8 13 19z"/><path class="a" d="M13 25l5 4 5-5"/><circle cx="36" cy="11" r="4"/>',
  calendar: '<rect class="f" x="7" y="10" width="34" height="32" rx="4"/><path d="M7 19h34M16 6v8M32 6v8"/><path class="a" d="M24 25l1.800 3.700 4 .6-2.900 2.800.7 4-3.600-1.900-3.600 1.900.7-4-2.900-2.800 4-.6z"/>',
  star: '<path class="f" d="M24 6l5.300 11.200 12.200 1.600-9 8.500 2.300 12.200L24 33.500l-10.800 6 2.300-12.200-9-8.500 12.200-1.600z"/><path class="a" d="M8 7v4M6 9h4M40 34v6M37 37h6"/>',
  candle: '<rect class="f" x="17" y="20" width="14" height="20" rx="2"/><path d="M10 42h28M24 20v-4M17 26q3 4 6 0t8 1"/><path class="a" d="M24 5q6 6 0 11q-6-5 0-11z"/>',
  flower: '<path class="f" d="M13 9q6 2 7.500 6.500Q21 9 24 5q3 4 3.500 10.500Q29 11 35 9q4 18-11 18T13 9z"/><path d="M24 27v17M24 40q-10 0-12-9q10 0 12 9zM24 43q9-1 11-9q-10 0-11 9z"/><path class="a" d="M20.500 15.500q0 5 3.500 7q3.500-2 3.500-7"/>',
  flag: '<path class="f" d="M11 9q8-4 14 0t14 0v18q-8 4-14 0t-14 0z"/><path d="M11 5v38M7 43h8"/><path class="a" d="M11 18q8-4 14 0t14 0"/>',
  book: '<path class="f" d="M24 13q-8-6-19-4v28q11-2 19 4q8-6 19-4V9q-11-2-19 4z"/><path d="M24 13v28"/><path class="a" d="M11 17q4 0 8 2M11 24q4 0 8 2M37 17q-4 0-8 2M37 24q-4 0-8 2"/>',
  dove: '<path class="f" d="M5 27q9 1 13-5q-5-7-4-15q12 3 16 13q2-6 8-5l4 3-4 1q1 13-11 17q-7 2-12 0l-6 5q0-7 3-10q-5 0-7-4z"/><path class="a" d="M42 26q-4 0-6 4M39 24q3 2 3 6"/><path d="M36 18h.01"/>',
  poppy: '<path class="f" d="M24 27C11 29 6 18 12 10q6-5 12 1q6-6 12-1c6 8 1 19-12 17z"/><circle class="a" cx="24" cy="19" r="4"/><path d="M24 27q2 9-2 16M23 37q6-1 9-6"/>',
  globe: '<circle class="f" cx="24" cy="24" r="18"/><path d="M6 24h36M24 6q-15 18 0 36q15-18 0-36z"/><path class="a" d="M10 14q14 7 28 0M10 34q14-7 28 0"/>',
  clover: '<path class="f" d="M23 21c-9 2-15-3-13-8q3-5 8-2q0-6 6-5c6 1 5 9-1 15zM24 22c4-8 12-10 15-5q2 5-3 7q5 4 1 8c-5 4-12-2-13-10zM22 23c1 9-4 14-9 12q-4-3-1-7q-6-1-5-6c2-5 10-4 15 1z"/><path class="a" d="M24 23q0 13 8 20"/>',
  leaf: '<path class="f" d="M9 39C3 18 17 6 41 7c2 23-10 38-32 32z"/><path class="a" d="M5 43Q18 24 32 16"/><path d="M17 29v-9M17 29h10M24 22v-7M24 22h9"/>',
  mask: '<path class="f" d="M5 14q10 5 19 2q9 3 19-2q2 20-10 21q-6 0-9-6q-3 6-9 6Q3 34 5 14z"/><path d="M11 23q5-4 9 1q-5 3-9-1zM37 23q-5-4-9 1q5 3 9-1z"/><path class="a" d="M24 11V4M17 11l-4-6M31 11l4-6"/>',
  lantern: '<path class="f" d="M14 16h20l3 20H11z"/><path d="M12 16h24M9 36h30M18 16q0-7 6-7t6 7M24 9V4M16 41h16"/><path class="a" d="M24 21q6 6 0 11q-6-5 0-11z"/>',
  drop: '<path class="f" d="M24 5q14 16 14 25a14 13 0 0 1-28 0Q10 21 24 5z"/><path class="a" d="M17 30q0 7 7 7"/>',
  paw: '<path class="f" d="M24 23c7 0 13 8 12 14c-1 6-7 5-12 3c-5 2-11 3-12-3c-1-6 5-14 12-14z"/><ellipse class="a" cx="18" cy="12" rx="3.500" ry="5"/><ellipse class="a" cx="30" cy="12" rx="3.500" ry="5"/><ellipse class="a" cx="9" cy="21" rx="3" ry="4.500"/><ellipse class="a" cx="39" cy="21" rx="3" ry="4.500"/>',
  bee: '<ellipse class="f" cx="25" cy="29" rx="15" ry="10"/><path d="M20 20q-3 9 0 18M28 19q-3 10 0 20M40 29l4 1M12 24q-3-4-7-3M14 21q-1-5-5-6"/><path class="a" d="M22 19q-9-9-4-13t8 13M27 19q1-13 7-11t-4 12"/>',
  turtle: '<path class="f" d="M7 31q2-17 16-17t15 17z"/><path d="M4 31h34q7 0 7-6t-5-5q-4 1-4 6M12 31l-3 7h6l2-7M29 31l2 7h6l-3-7"/><path class="a" d="M16 31l3-9h8l3 9M19 22l-3-5M27 22l3-5"/>',
  bike: '<circle class="f" cx="11" cy="32" r="8"/><circle class="f" cx="37" cy="32" r="8"/><path d="M11 32l7-15h12l7 15M18 17l6 15H11M24 32l7-13"/><path class="a" d="M14 14h7M30 17l-1-6h6"/>',
  fish: '<path class="f" d="M5 24q15-20 30 0q-15 20-30 0z"/><path d="M35 24l9-9q-3 9 0 18zM12 21h.01"/><path class="a" d="M20 18q4 6 0 12M27 20q3 4 0 8"/>',
  cat: '<path class="f" d="M9 23L10 6l9 6q5-1.500 10 0l9-6 1 17q1 17-15 18Q8 40 9 23z"/><path d="M17 24h.01M31 24h.01"/><path class="a" d="M22 30h4l-2 2.500zM24 32.500q-1 4-5 3M24 32.500q1 4 5 3M4 27l8 2M4 34l8-1M44 27l-8 2M44 34l-8-1"/>',
  // linke Hand, Handrücken: am Tag der Linkshänder zählt das
  hand: '<g transform="matrix(-1 0 0 1 48 0)"><path class="f" d="M14 26V12a3 3 0 0 1 6 0V8a3 3 0 0 1 6 0v3a3 3 0 0 1 6 0v5a3 3 0 0 1 6 0v14q0 13-13 13q-8 0-12-7L6 27q2-5 8-1z"/><path class="a" d="M20 14v9M26 13v10M32 17v7M15.700 12v1.300a1.300 1.300 0 0 0 2.600 0V12M21.700 8v1.300a1.300 1.300 0 0 0 2.600 0V8M27.700 11v1.300a1.300 1.300 0 0 0 2.600 0V11M33.700 16v1.300a1.300 1.300 0 0 0 2.600 0V16"/></g>',
  bin: '<path class="f" d="M12 15h24l-3 26H15z"/><path d="M9 15h30M12 15l1-5h22l1 5M20 10V6h8v4M20 21l1 14M28 21l-1 14"/><path class="a" d="M17 43h.01M31 43h.01M5 44h38"/>',
  camera: '<path class="f" d="M5 15h9l4-6h12l4 6h9v25H5z"/><circle cx="24" cy="27" r="8.500"/><circle class="a" cx="24" cy="27" r="3.500"/><path class="a" d="M37 21h.01"/>',
  pirate: '<path class="f" d="M12 22a12 12 0 0 1 24 0q0 6-5 8v5H17v-5q-5-2-5-8z"/><path d="M22 35v-3M26 35v-3M23 27l1-2 1 2z"/><path d="M27 21a3 3 0 1 0 6 0a3 3 0 1 0-6 0"/><path class="a" d="M15 20h7v3a3.500 3 0 0 1-7 0zM11 15l24 5M8 36l32 8M40 36L8 44"/>',
  coffee: '<path class="f" d="M8 19h27v12q0 10-10 10h-7Q8 41 8 31z"/><path d="M35 23h3q6 0 6 5.500T38 34h-3M5 45h33"/><path class="a" d="M16 13q-3-3 0-5t0-4M26 13q-3-3 0-5t0-4"/>',
  pasta: '<path class="f" d="M5 25h38q0 16-19 16T5 25z"/><path d="M16 45h16"/><path class="a" d="M10 25q0-9 7-9t7 9M18 25q0-11 8-11t8 11M29 18q8-1 9 7"/><path d="M32 13l8-9"/>',
  wreath1: '<path class="f" fill-rule="evenodd" d="M4 35a20 9 0 1 0 40 0a20 9 0 1 0-40 0zM13 34a11 3.500 0 1 0 22 0a11 3.500 0 1 0-22 0z"/><path d="M8 29V18h5v9M16 27V14h5v12M27 26V14h5v13M35 27V18h5v11"/><path class="a" d="M10.500 15q-2-2 0-5q2 3 0 5z"/>',
  wreath2: '<path class="f" fill-rule="evenodd" d="M4 35a20 9 0 1 0 40 0a20 9 0 1 0-40 0zM13 34a11 3.500 0 1 0 22 0a11 3.500 0 1 0-22 0z"/><path d="M8 29V18h5v9M16 27V14h5v12M27 26V14h5v13M35 27V18h5v11"/><path class="a" d="M10.500 15q-2-2 0-5q2 3 0 5zM18.500 11q-2-2 0-5q2 3 0 5z"/>',
  wreath3: '<path class="f" fill-rule="evenodd" d="M4 35a20 9 0 1 0 40 0a20 9 0 1 0-40 0zM13 34a11 3.500 0 1 0 22 0a11 3.500 0 1 0-22 0z"/><path d="M8 29V18h5v9M16 27V14h5v12M27 26V14h5v13M35 27V18h5v11"/><path class="a" d="M10.500 15q-2-2 0-5q2 3 0 5zM18.500 11q-2-2 0-5q2 3 0 5zM29.500 11q-2-2 0-5q2 3 0 5z"/>',
  wreath4: '<path class="f" fill-rule="evenodd" d="M4 35a20 9 0 1 0 40 0a20 9 0 1 0-40 0zM13 34a11 3.500 0 1 0 22 0a11 3.500 0 1 0-22 0z"/><path d="M8 29V18h5v9M16 27V14h5v12M27 26V14h5v13M35 27V18h5v11"/><path class="a" d="M10.500 15q-2-2 0-5q2 3 0 5zM18.500 11q-2-2 0-5q2 3 0 5zM29.500 11q-2-2 0-5q2 3 0 5zM37.500 15q-2-2 0-5q2 3 0 5z"/>',
  fireworks: '<path d="M24 12V4M24 24v7M18 18h-8M30 18h8M19.800 13.800l-5.600-5.600M28.200 13.800l5.600-5.600M19.800 22.200l-5.600 5.600M28.200 22.200l5.600 5.600"/><circle class="f" cx="24" cy="18" r="2.500"/><path class="a" d="M9 34v-3M9 41v3M5.500 37.500h-3M12.500 37.500h3M39 34v-3M39 41v3M35.500 37.500h-3M42.500 37.500h3M24 36v8"/>',
  crown: '<path class="f" d="M8 35L4 14l11 8 9-14 9 14 11-8-4 21z"/><path d="M8 41h32"/><path class="a" d="M4 13h.01M24 7h.01M44 13h.01M16 29h.01M24 29h.01M32 29h.01"/>',
  wagon: '<path d="M17 21v-7l2-3V7h4v4l2 3v7M29 21v-7l2-3V7h4v4l2 3v7"/><path class="f" d="M10 21h34l-4 13H14z"/><path d="M10 21L4 9M1 11l6-3"/><circle class="a" cx="18" cy="39" r="4.500"/><circle class="a" cx="36" cy="39" r="4.500"/>',
  boot: '<path class="f" d="M13 15h18v14l8 3q6 2 5 11H13z"/><rect x="10" y="8" width="24" height="8" rx="3"/><path class="a" d="M17 8V4q0-3 3-3t3 3M29 8l2-6M13 39h31"/>',
  maypole: '<path d="M24 14v30M16 44h16"/><path class="f" d="M24 2l5 7h-3l4 6H18l4-6h-3z"/><ellipse class="f" cx="24" cy="21" rx="14" ry="4"/><path class="a" d="M10 22q-3 7 0 13M17 25q-2 5 0 12M31 25q2 5 0 12M38 22q3 7 0 13"/>',
  berlin: '<path class="f" d="M5 14h38v6H5zM11 8h26v6H11z"/><path d="M8 20v21M14.500 20v21M21 20v21M27 20v21M33.500 20v21M40 20v21M3 42h42"/><path class="a" d="M19 8V5h10v3M24 5V2"/>',
  bouquet: '<path d="M18 24l4 6M30 24l-4 6M24 20v9"/><path class="f" d="M12 28q12 5 24 0L27 45h-6z"/><circle class="f" cx="13" cy="18" r="6"/><circle class="f" cx="35" cy="18" r="6"/><circle class="f" cx="24" cy="12" r="7"/><path class="a" d="M13 18h.01M24 12h.01M35 18h.01M19 36q5 2 10 0"/>',
  wheat: '<path class="f" d="M24 14q-5-5 0-11q5 6 0 11zM24 23q-8 0-8-8q8 0 8 8zM24 23q8 0 8-8q-8 0-8 8zM24 32q-8 0-8-8q8 0 8 8zM24 32q8 0 8-8q-8 0-8 8z"/><path d="M24 14v31M12 44q3-9-2-20M36 44q-3-9 2-20"/><path class="a" d="M13 38q11 5 22 0"/>',
  beer: '<path class="f" d="M8 17h23v26H8z"/><path d="M31 22h4q5 0 5 5v6q0 5-5 5h-4M14 24v13M19.500 24v13M25 24v13"/><path class="a" d="M8 17q-4-5 2-7q2-6 8-3q5-5 9 0q7-1 6 6q1 3-2 4z"/>',
  crescent: '<path class="f" d="M26 5A20 20 0 1 0 43 32A16 16 0 0 1 26 5z"/><path class="a" d="M36 11l1.800 3.700 4 .6-2.900 2.800.7 4-3.600-1.900-3.600 1.900.7-4-2.900-2.800 4-.6z"/>',
  menorah: '<path d="M24 12v28M19 15a5 5 0 0 0 10 0M14 15a10 10 0 0 0 20 0M9 15a15 15 0 0 0 30 0M4 15a20 20 0 0 0 40 0"/><path class="f" d="M14 45l3-5h14l3 5z"/><path class="a" d="M4 11q-2-2 0-5q2 3 0 5zM9 11q-2-2 0-5q2 3 0 5zM14 11q-2-2 0-5q2 3 0 5zM19 11q-2-2 0-5q2 3 0 5zM29 11q-2-2 0-5q2 3 0 5zM34 11q-2-2 0-5q2 3 0 5zM39 11q-2-2 0-5q2 3 0 5zM44 11q-2-2 0-5q2 3 0 5zM24 8q-2-2 0-5q2 3 0 5z"/>',
  medal: '<path d="M15 3l6 17M33 3l-6 17M11 3h26"/><circle class="f" cx="24" cy="31" r="13"/><path class="a" d="M24 24l2 4.200 4.600.700-3.300 3.200.8 4.600-4.100-2.200-4.100 2.200.8-4.600-3.300-3.200 4.600-.7z"/>',
  doctor: '<path d="M12 5H7v11a9.500 9.500 0 0 0 19 0V5h-5M16.500 25.500V32a9.500 9.500 0 0 0 19 0v-4"/><circle class="f" cx="35.500" cy="22" r="6"/><path class="a" d="M35.500 22h.01"/>',
  balloons: '<ellipse class="f" cx="15" cy="15" rx="9.500" ry="11.500"/><ellipse class="f" cx="33" cy="19" rx="9.500" ry="11.500"/><path d="M15 26.500q2 9 9 19M33 30.500q-2 8-9 15"/><path class="a" d="M10.500 13q1-4.500 4.500-5M28.500 17q1-4.500 4.500-5"/>',
  cone: '<path d="M10 17q-3-9 4-12 2 5 5 5 1-7 6-7t6 7q3 0 4-5 6 3 3 12"/><path class="f" d="M9 17h30L24 46z"/><path class="a" d="M14 27l18-5M19 36l9-3"/>',
  rocket: '<path d="M15 21l-7 8v8l8-4M33 21l7 8v8l-8-4"/><path class="f" d="M24 2q12 9 9 30H15Q12 11 24 2z"/><circle cx="24" cy="17" r="4"/><path class="a" d="M20 36q-1 5 4 10q5-5 4-10"/>',
  letter: '<rect class="f" x="5" y="11" width="38" height="27" rx="3"/><path d="M6 13l18 14 18-14"/><path class="a" d="M7 36l10-10M41 36L31 26"/>',
  flask: '<path class="f" d="M19 5v13L8 38q-2 5 3 5h26q5 0 3-5L29 18V5z"/><path d="M16 5h16"/><path class="a" d="M13 32q5-3 11 0t11 0M20 38h.01M28 37h.01"/>',
};

/** Woran ein Motiv zu erkennen ist – im mdi:-Namen oder im Namen des Ereignisses (de, en, fr, nl). Reihenfolge zählt. */
const WORDS: [string, RegExp][] = [
  ["tree", /pine-tree|weihnacht|heiligabend|advent|christmas|xmas|no[eë]l\b|kerst/],
  ["party", /party|firework|champagne|glass-wine|balloon|silvester|neujahr|new year|nouvel an|nieuwjaar|oud en nieuw|karneval|fasching|carnaval/],
  ["cake", /cake|cupcake|geburtstag|birthday|anniversaire|verjaardag/],
  ["egg", /egg|ostern|easter|p[aâ]ques|pasen/],
  ["pumpkin", /pumpkin|halloween/],
  ["rings", /ring\b|hochzeit|wedding|mariage|bruiloft|trouw/],
  ["heart", /heart|valentin|jahrestag|anniversary|jubil/],
  ["gift", /gift|geschenk|nikolaus|cadeau|sinterklaas|bescherung/],
  ["baby", /baby|geburt\b|taufe|naissance|geboorte/],
  ["tent", /tent|camp|zelt|festival/],
  ["mountain", /mountain|\bski|snowboard|wander|berge?\b|hiking/],
  ["beach", /beach|umbrella-beach|palm|island|strand|meer\b|nordsee|ostsee|plage|\bzee\b|sea\b/],
  ["plane", /airplane|flug|flight|\bvol\b|vlucht/],
  ["train", /train|bahn|zugfahrt|trein/],
  ["suitcase", /suitcase|bag-|urlaub|ferien|reise|holiday|vacation|vacances|vakantie|\btrip\b|voyage/],
  ["school", /school|schul|einschul|abitur|[eé]cole|graduat|abschluss|studium/],
  ["ball", /soccer|football|fu(ß|ss)ball|voetbal|\bspiel\b|\bwm\b|\bem\b/],
  ["music", /music|guitar|konzert|concert/],
  ["ticket", /ticket|theater|kino|cinema|movie/],
  ["home", /home|house|umzug|einzug|moving|d[eé]m[eé]nagement|verhuiz/],
  ["car", /\bcar\b|t[üu]v|auto\b|voiture/],
  ["bin", /trash|m[üu]ll|abfall|\btonnen?\b|garbage|waste|poubelle|afval/],
  ["sun", /sunny|sommer|summer|[eé]t[eé]\b|zomer/],
];

/** Anlässe, die schon die Momente am Titel erkennen, mit ihrem Piktogramm */
const FROM_MOMENT: Record<string, string> = { advent1: "wreath1", advent2: "wreath2", advent3: "wreath3", advent4: "wreath4", fireworks: "fireworks", cheers: "party", kings: "crown", mask: "mask", easter: "egg", candle: "candle", maypole: "maypole", bouquet: "bouquet", dove: "dove", wagon: "wagon", flag: "flag", berlin: "berlin", pumpkin: "pumpkin", lantern: "lantern", boot: "boot", harvest: "wheat", beer: "beer", cone: "cone", crescent: "crescent", menorah: "menorah", clover: "clover", trophy: "medal", sport: "medal", poppy: "poppy", graduation: "school", doctor: "doctor", tooth: "doctor", balloons: "balloons", book: "book", bike: "bike", dog: "paw", pet: "paw" };
const occasion = (name: string): string | undefined => FROM_MOMENT[OCCASIONS.find(([, re]) => re.test(name))?.[0] ?? ""];

const motif = (text: string): string | undefined => WORDS.find(([, re]) => re.test(text.toLowerCase()))?.[0];

/** Motiv zum Ereignis: das gewählte Icon gewinnt, sonst entscheidet der Name; nichts erkannt = Kalender */
export const pictogramOf = (icon?: string, name = ""): string | undefined => (icon ? (ART[icon] ? icon : motif(icon.replace(/^mdi:/, ""))) : (occasion(name) ?? motif(name) ?? "calendar"));

/** Je näher der Tag, desto lebhafter: Faktor auf die Dauer der Bewegung */
export const pictogramTempo = (days: number): number => (days <= 1 ? 0.6 : days <= 7 ? 0.8 : days <= 30 ? 1.2 : 1.8);

/** Piktogramm, mit days bewegt – für gewählte Icons ohne eigenes Motiv das Icon selbst */
export const pictogram = (icon?: string, name?: string, days?: number): SVGTemplateResult | TemplateResult => {
  const key = pictogramOf(icon, name);
  if (!key) return anyIcon(icon);
  return svg`<svg class="picto ${days == null ? "" : `sc sc-pic sc-${key}`}" style="--sc-t:${pictogramTempo(days ?? 0)}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="sc-all">${unsafeSVG(ART[key])}</g></svg>`;
};
