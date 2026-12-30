// Große Zeichnungen für den Alltag: Haushalt, Garten, Unterwegs, Termine, Wetter und Sicherheit. Bausteine und Regeln: moment-motifs.ts
import { svg } from "lit";
import { apple, at, cloud, dots, drops, fire, grass, ground, later, spark, starPath, steam, wheel, type Motif } from "./moment-motifs";

const flakes = (list: number[][]) => list.map(([x, y], i) => svg`<path class="ln thin st" style="--i:${i % 3}" d="M${x - 8} ${y}h16M${x} ${y - 8}v16"/>`);
const waves = (y: number) => svg`<path class="ln" d="M20 ${y}q30-16 60 0t60 0 60 0 60 0 60 0 60 0"/>`;
const dropPath = "M0-46q32 40 32 62a32 32 0 0 1-64 0q0-22 32-62z";
const balloon = (x: number, y: number, cls: string, i: number, end: number) => svg`<path class="ln thin run" style="--i:${i + 3}" pathLength="1" d="M${x} ${y + 78}Q${x + (200 - x) * 0.2} ${y + 170} ${end} 366"/>${at(x, y, 0, svg`<g class="up" style="--i:${i}"><path class="${cls} o" d="M0 70l-10 16h20z"/><ellipse class="${cls} o" rx="58" ry="72"/><path class="ln thin" d="M-34-22q6-24 26-32"/></g>`)}`;
const gear = (x: number, y: number, k: number, cls: string, n = 8) =>
  at(x, y, 0, svg`<g class="wheel">${Array.from({ length: n }, (_, i) => svg`<path class="${cls} o" transform="rotate(${(i * 360) / n})" d="M-17-84l5-28h24l5 28z"/>`)}<circle class="${cls} o" r="86"/><circle class="body" r="34"/></g>`, k);
const kernel = (x: number, y: number) => svg`<path class="plate" d="M${x - 12} ${y + 4}q-6-14 8-16 6-12 16 0 14 2 8 16-4 10-16 6-12 4-16-6z"/>`;

export const EVERYDAY: Record<string, Motif> = {
  /* ───────── Haushalt ───────── */
  shopping: {
    name: "Einkaufen",
    draw: svg`${ground}${at(146, 182, -13, later(3, svg`<path class="a2 o" d="M-21 10V-98q0-26 21-26t21 26V10z"/><path class="ln" d="M-10-88l20 12M-10-62l20 12M-10-36l20 12"/>`))}${at(256, 182, 13, later(5, svg`<path class="good" d="M-9 0C-10-50-40-80-46-112-14-94-2-62 0-40 4-66 14-98 44-114 40-78 12-50 9 0z"/>`))}${at(202, 184, 2, later(4, svg`<path class="body" d="M-30 0v-92l16-26h28l16 26V0z"/><path class="ln" d="M-30-92h60M-14-118v-14h28v14"/><path class="a1" d="M-28-66h56v28h-56z"/>`))}
      <g class="drop"><path class="body" d="M104 172${"l12-14 12 14".repeat(8)}l-10 194H114z"/><path class="ln thin" d="M136 180l8 186M264 180l-8 186"/></g>${at(200, 276, 0, later(8, apple), 0.95)}`,
  },
  cleaning: {
    name: "Putzen",
    draw: svg`${ground}${at(318, 366, 9, svg`<g class="sway" style="transform-origin:0 0"><path class="ln wide" d="M0-74V-306"/><path class="a1 o" d="M-32-78h64l14 72h-92z"/><path class="ln thin" d="M-18-56l-7 50M0-56v50M18-56l7 50"/></g>`)}
      <path class="ln" d="M78 216q86-118 172 0"/><g class="rise">${[[106, 208, 23], [222, 208, 23], [142, 194, 28], [186, 192, 28], [164, 178, 22]].map(([x, y, r]) => svg`<circle class="plate" cx=${x} cy=${y} r=${r}/>`)}</g><path class="body" d="M78 212h172l-22 154H100z"/><path class="a2 o" d="M85 258h158l-6 42H91z"/>
      ${[[122, 132, 11], [186, 104, 15], [150, 66, 8], [226, 142, 8]].map(([x, y, r], i) => svg`<circle class="ln cold bub" style="--i:${i * 2 + 3}" cx=${x} cy=${y} r=${r}/>`)}${spark(66, 92, 0.8, 9)}`,
  },
  ironing: {
    name: "Bügeln",
    draw: svg`${ground}<path class="ln wide" d="M130 282l122 84M252 282l-122 84"/><path class="plate" d="M24 268h318q34 0 34 16H24z"/><g class="roll"><path class="ln run" pathLength="1" d="M300 138q50-10 70-100"/><path class="ln fat" style="--w:15" d="M166 166q4-40 48-40h54q26 0 32 34"/><path class="a1 o" d="M92 254q8-88 120-92h70q22 0 28 22l20 70z"/><path class="body" d="M82 252h256v14H82z"/><circle class="plate" cx="228" cy="208" r="17"/><path class="ln" d="M228 208l9-10"/></g>${steam(62, 236)}`,
  },
  clothesline: {
    name: "Wäsche aufhängen",
    draw: svg`${ground}<path class="ln" d="M16 92q184 44 368 0"/><g class="swing" style="transform-origin:102px 104px"><path class="a1 o" d="M78 106q24 18 48 2l38 22-14 40-20-8v96H74v-96l-20 8-14-40z"/></g><g class="swing" style="transform-origin:236px 112px;animation-delay:.35s"><path class="a2 o" d="M198 114h76v140h-76z"/><path class="ln thin" d="M198 224h76M198 236h76"/></g><g class="swing" style="transform-origin:322px 104px;animation-delay:.6s"><path class="body" d="M306 106h32v70q0 10 10 16l16 10q12 10 2 22-10 10-26 2l-28-16q-6-4-6-12z"/><path class="ln ac" d="M306 122h32"/></g>
      ${[[84, 94], [120, 98], [206, 102], [266, 100], [322, 92]].map(([x, y]) => svg`<path class="solid" d="M${x - 4} ${y}h8v24h-8z"/>`)}<path class="body" d="M118 304h164l-16 62H134z"/><path class="ln thin" d="M124 324h152M129 344h142M160 306l4 58M200 306v58M240 306l-4 58"/>`,
  },
  filter: {
    name: "Filter wechseln",
    draw: svg`<g class="drop"><rect class="body" x="84" y="70" width="196" height="264" rx="14"/><path class="a2 o" d="M104 90h156v224H104z"/><path class="ln run slow" style="--i:3" pathLength="1" d="M104 314l13-224 13 224 13-224 13 224 13-224 13 224 13-224 13 224 13-224 13 224 13-224 13 224"/></g>
      <path class="ln cold wet run" style="--i:6" pathLength="1" d="M302 140h68l-14-12M370 140l-14 12"/><path class="ln cold wet run" style="--i:7" pathLength="1" d="M302 202h68l-14-12M370 202l-14 12"/><path class="ln cold wet run" style="--i:8" pathLength="1" d="M302 264h68l-14-12M370 264l-14 12"/>${dots([[52, 118, 6], [30, 156, 8], [60, 190, 5], [24, 220, 6], [54, 250, 9], [32, 286, 5]], "mu star", 3)}`,
  },
  tank: {
    name: "Behälter voll",
    draw: svg`<path class="body" d="M152 40h96v34h-96z"/><rect class="body" x="92" y="72" width="216" height="288" rx="28"/><clipPath id="mc-tank"><rect x="94" y="74" width="212" height="284" rx="26"/></clipPath><g clip-path="url(#mc-tank)"><path class="water fill" d="M80 122q30-16 60 0t60 0 60 0 60 0v250H80z"/></g><rect class="ln" x="92" y="72" width="216" height="288" rx="28"/><path class="ln" d="M278 132h30M288 172h20M278 212h30M288 252h20M278 292h30"/>${at(184, 240, 0, svg`<path class="plate star" style="--i:9" d=${dropPath}/>`, 1.15)}`,
  },
  fireplace: {
    name: "Kamin",
    draw: svg`${ground}<path class="body" d="M66 150h268v216H66z"/><path class="ln thin" d="M66 192h40M66 236h34M66 280h34M66 324h34M294 192h40M300 236h34M300 280h34M300 324h34M86 150v42M80 236v44M80 324v42M314 150v42M320 236v44M320 324v42"/><path class="night o" d="M104 366V244q0-60 96-60t96 60v122z"/><path class="plate" d="M42 122h316v30H42z"/>
      ${fire(200, 338, 0, 2.7)}${fire(156, 340, 2, 1.7)}${fire(246, 340, 4, 1.8)}<g class="fl"><path class="plate" d="M200 338q-12-16 0-40 12 24 0 40z"/></g>${at(200, 346, 9, svg`<rect class="a2 o" x="-76" y="-10" width="152" height="20" rx="10"/>`)}${at(200, 346, -9, svg`<rect class="a2 o" x="-76" y="-10" width="152" height="20" rx="10"/>`)}
      <path class="a1 o" d="M94 122V82h16v40z"/>${fire(102, 78, 5, 0.8)}<path class="body" d="M284 122l-6-34h40l-6 34z"/><path class="good" d="M298 88q-30-10-26-40 24 4 26 40zM298 88q0-34 28-42 2 32-28 42z"/>`,
  },
  grill: {
    name: "Grillen",
    draw: svg`${ground}<path class="ln wide" d="M150 268l-34 94M250 268l34 94M134 318h132"/>${wheel(120, 344, 22, 4)}<path class="a1 o" d="M82 196h236q0 88-118 88T82 196z"/><path class="ln" d="M104 232q96 26 192 0"/><path class="plate" d="M66 184h268v14H66z"/>
      ${[[122, -4], [200, 3], [278, -3]].map(([x, r], i) => at(x, 170, r, later(i * 2 + 2, svg`<rect class="a2 o" x="-33" y="-13" width="66" height="26" rx="13"/><path class="ln" d="M-14-8l-6 16M4-8l-6 16M22-8l-6 16"/>`)))}${steam(200, 146)}`,
  },
  sauna: {
    name: "Sauna",
    draw: svg`${ground}<path class="body" d="M216 194h148v172H216z"/><path class="a1 gl" d="M240 262h100v72H240z"/><path class="ln" d="M240 262h100v72H240zM260 262v72M280 262v72M300 262v72M320 262v72"/>${[[240, 182, 21], [284, 178, 25], [332, 182, 22], [262, 152, 20], [308, 150, 22]].map(([x, y, r]) => svg`<circle class="mu o" cx=${x} cy=${y} r=${r}/>`)}${steam(286, 116)}
      <path class="ln wide" d="M150 268l34-104"/><path class="ln" d="M44 262q62-96 124 0"/><path class="a2 o" d="M42 258h128l-12 108H54z"/><path class="ln thin" d="M74 262l4 104M106 262v104M138 262l-4 104"/><path class="ln" d="M46 288h120M50 338h112"/><ellipse class="cool o" cx="106" cy="258" rx="64" ry="13"/>`,
  },
  bath: {
    name: "Badewanne",
    draw: svg`${ground}<path class="ln wide" d="M346 200v-84q0-30-30-30t-30 28"/><path class="ln wide" d="M332 148h28"/>${[[84, 190, 24], [122, 178, 30], [216, 180, 30], [170, 186, 26], [258, 190, 24]].map(([x, y, r]) => svg`<circle class="plate" cx=${x} cy=${y} r=${r}/>`)}
      ${at(170, 152, 0, svg`<g class="float"><path class="a1 o" d="M-52-4q4-10 26-6 14 2 18-12-10-28 14-38 28-6 34 22 0 12-8 22 22 14 6 38-16 18-46 16-40 0-44-42z"/><path class="a2 o" d="M32-46l22 8-20 12z"/><circle class="solid" cx="18" cy="-42" r="4"/><path class="ln" d="M-24 10q16 14 32-2"/></g>`)}
      <path class="body" d="M36 208h328q0 126-92 126H128q-92 0-92-126z"/><path class="plate" d="M22 194h356v20H22z"/><path class="ln wide" d="M112 334l-12 28M288 334l12 28"/>${[[64, 128, 9], [96, 92, 13], [52, 74, 7], [252, 96, 8]].map(([x, y, r], i) => svg`<circle class="ln cold bub" style="--i:${i * 2 + 2}" cx=${x} cy=${y} r=${r}/>`)}`,
  },
  shower: {
    name: "Dusche",
    draw: svg`<path class="ln wide" d="M92 366V76q0-40 40-40h52q36 0 36 38v24"/><path class="a1 o" d="M146 140q0-44 74-44t74 44z"/>${drops(8, 158, 18, 164)}<circle class="body" cx="92" cy="226" r="22"/><path class="ln" d="M92 226l12-12"/><ellipse class="water pool" cx="222" cy="352" rx="100" ry="14"/>`,
  },
  kettle: {
    name: "Tee und Wasserkocher",
    draw: svg`<path class="body" d="M128 204L66 160l18-20 70 40z"/><path class="ln fat" style="--w:14" d="M262 172q68 4 60 82-6 50-40 62"/><path class="body" d="M118 342q-18-112 32-174h108q50 62 32 174z"/><path class="a2 o" d="M146 170q58-46 116 0z"/><circle class="a1 o" cx="204" cy="136" r="12"/><rect class="body" x="226" y="214" width="26" height="100" rx="13"/><clipPath id="mc-kett"><rect x="228" y="216" width="22" height="96" rx="11"/></clipPath><g clip-path="url(#mc-kett)"><path class="water fill" d="M226 246h28v70h-28z"/></g><path class="solid o" d="M106 342h196v22H106z"/><circle class="a1 low" cx="150" cy="353" r="5"/>${steam(72, 124)}`,
  },
  toaster: {
    name: "Toaster",
    draw: svg`${ground}${[[150, 0], [234, 2]].map(([x, i]) => at(x, 172, 0, svg`<g class="up" style="--i:${i + 2}"><path class="a2 o" d="M-34 20v-88q-16-8-10-26 8-18 44-18t44 18q6 18-10 26v88z"/><path class="ln thin" d="M-20 10v-72M20 10v-72"/></g>`))}<path class="body" d="M70 206q0-32 32-32h180q32 0 32 32v124q0 16-16 16H86q-16 0-16-16z"/><path class="a1 o" d="M70 290h244v22H70z"/><path class="ln wide" d="M336 212v26M314 226h22"/><circle class="plate" cx="270" cy="244" r="15"/><path class="ln" d="M270 244v-9"/><path class="solid" d="M92 346h30v18H92zM262 346h30v18h-30z"/>${steam(192, 56)}`,
  },
  cooking: {
    name: "Kochen und Herd",
    draw: svg`<path class="plate" d="M30 330h340v34H30z"/>${dots([[90, 347, 7], [130, 347, 7], [310, 347, 7]], "a1", 0)}${[-60, -30, 0, 30, 60].map((d, i) => svg`<g transform="translate(${200 + d} 328)"><path class="water fl" style="--i:${i}" d="M0 0q-13-12 0-32 13 20 0 32z"/></g>`)}<path class="ln wide" d="M88 208H56v26h34M312 208h32v26h-34"/><path class="body" d="M88 182h224v92q0 22-22 22H110q-22 0-22-22z"/><path class="a1 o" d="M88 226h224v18H88z"/><g class="sway" style="transform-origin:310px 180px"><path class="a2 o" d="M80 182q10-48 120-48t120 48z"/><circle class="a1 o" cx="200" cy="124" r="12"/></g>${steam(200, 104)}`,
  },
  air: {
    name: "Lüften und Luftqualität",
    draw: svg`<path class="well" d="M92 52h216v270H92z"/><path class="ln" d="M92 52h216v270H92z"/><path class="body" d="M92 52L30 88v256l62-22zM308 52l62 36v256l-62-22z"/><path class="pane" d="M82 74l-42 26v226l42-15zM318 74l42 26v226l-42-15z"/><path class="plate" d="M76 322h248v20H76z"/>
      <path class="ln cold wide run" pathLength="1" d="M116 150h112q32 0 32-27t-27-25-25 21"/><path class="ln cold wide run" style="--i:3" pathLength="1" d="M116 194h154"/><path class="ln cold wide run" style="--i:5" pathLength="1" d="M116 238h96q30 0 30 26t-25 24-23-19"/>`,
  },
  wifi: {
    name: "Internet und WLAN",
    draw: svg`<path class="ln wide" d="M106 270V166M294 270V166"/><circle class="solid" cx="106" cy="160" r="9"/><circle class="solid" cx="294" cy="160" r="9"/><path class="body" d="M58 266h284v72q0 16-16 16H74q-16 0-16-16z"/>${dots([[96, 310, 8], [126, 310, 8], [156, 310, 8]], "a1 on2")}<path class="ln thin" d="M220 300h90M220 318h90"/><circle class="a1" cx="200" cy="224" r="12"/><path class="ln ac fat run" style="--w:12;--i:1" pathLength="1" d="M166 192q34-32 68 0"/><path class="ln ac fat run" style="--w:12;--i:3" pathLength="1" d="M136 156q64-58 128 0"/><path class="ln ac fat run" style="--w:12;--i:5" pathLength="1" d="M106 120q94-86 188 0"/>`,
  },
  tv: {
    name: "Fernsehen und Film",
    draw: svg`${ground}<path class="ln wide" d="M170 302v26M116 330h108"/><rect class="body" x="22" y="78" width="310" height="224" rx="18"/><rect class="night o" x="38" y="94" width="278" height="192" rx="8"/><path class="a1 o up" style="--i:3" d="M150 146l72 44-72 44z"/>${at(318, 366, 0, svg`<g class="drop" style="transform-origin:0 0">${[[-26, -112], [-6, -122], [16, -116], [30, -104], [-14, -100], [6, -102]].map(([x, y]) => kernel(x, y))}<path class="body" d="M-44-96h88L32 0h-64z"/><path class="a1" d="M-27-96h18l4 96h-14zM9-96h18L18 0H4z"/><path class="ln" d="M-44-96h88L32 0h-64z"/></g>`)}`,
  },
  music: {
    name: "Musik",
    draw: svg`<g class="wheel"><circle class="night o" cx="172" cy="214" r="142"/><circle class="ln thin" cx="172" cy="214" r="118"/><circle class="ln thin" cx="172" cy="214" r="96"/><circle class="ln thin" cx="172" cy="214" r="74"/><circle class="a1 o" cx="172" cy="214" r="48"/><path class="ln" d="M172 180v-8M172 256v-8"/><circle class="body" cx="172" cy="214" r="8"/></g><g class="hand" style="transform-origin:350px 84px;animation-name:ma-arm"><path class="ln wide" d="M350 84v132l-62 66"/><path class="a1 o" d="M300 262l-26 30 14 12 26-30z"/></g><circle class="body" cx="350" cy="84" r="24"/><circle class="solid" cx="350" cy="84" r="9"/>${at(330, 366, 0, later(7, svg`<path class="ln wide" d="M-10-8v-62l42-10v62"/><ellipse class="a1 o" cx="-22" cy="-8" rx="15" ry="11"/><ellipse class="a1 o" cx="20" cy="-18" rx="15" ry="11"/>`))}`,
  },
  gaming: {
    name: "Spielen",
    draw: svg`<path class="ln run slow" pathLength="1" d="M200 132q0-46 40-54t34-60"/><g class="drop"><path class="body" d="M118 130h164q58 0 80 96 22 100-28 112-34 6-62-58H128q-28 64-62 58-50-12-28-112 22-96 80-96z"/><path class="solid" d="M112 168h28v22h22v28h-22v22h-28v-22H90v-28h22z"/><circle class="a2 o" cx="166" cy="258" r="24"/><circle class="a2 o" cx="234" cy="258" r="24"/><path class="ln wide" d="M188 168h24"/></g>${dots([[278, 176, 13], [306, 204, 13], [250, 204, 13], [278, 232, 13]], "a1 o star", 4)}`,
  },
  bed: {
    name: "Bett beziehen",
    draw: svg`${ground}<path class="a2 o" d="M46 306V140q0-24 24-24h260q24 0 24 24v166z"/><rect class="body up" style="--i:2" x="78" y="176" width="112" height="70" rx="22"/><rect class="body up" style="--i:4" x="210" y="176" width="112" height="70" rx="22"/><g class="rise"><path class="a1 o" d="M34 254q166-34 332 0v74H34z"/><path class="plate" d="M34 254q166-34 332 0v26q-166-34-332 0z"/></g><path class="solid" d="M52 328h20v36H52zM328 328h20v36h-20z"/>${spark(70, 78, 0.8, 7)}${spark(326, 70, 1, 8)}`,
  },
  tooth: {
    name: "Zähne und Zahnarzt",
    draw: svg`<path class="body" d="M190 146c-36-28-112-22-114 54-2 48 20 62 28 108 6 36 10 64 30 64 28 0 18-82 56-82s28 82 56 82c20 0 24-28 30-64 8-46 30-60 28-108-2-76-78-82-114-54z"/><path class="ln thin" d="M104 188q6-28 34-26"/><g transform="translate(196 98) rotate(-14)"><g class="nozzle"><path class="plate" d="M-86 10h88v34h-88z"/><path class="ln thin" d="M-70 14v28M-52 14v28M-34 14v28M-16 14v28"/><rect class="a1 o" x="-96" y="-12" width="286" height="24" rx="12"/></g></g>${spark(330, 210, 1, 9)}${spark(52, 262, 0.7, 11)}${spark(348, 300, 0.6, 12)}`,
  },
  phone: {
    name: "Anruf",
    draw: svg`<g class="swing" style="transform-origin:200px 340px"><rect class="body" x="124" y="44" width="152" height="312" rx="28"/><rect class="night o" x="138" y="76" width="124" height="232" rx="8"/><path class="ln" d="M184 60h32"/><circle class="a2 o" cx="200" cy="150" r="34"/><path class="solid" d="M180 172q0-20 20-20t20 20zM200 128a11 11 0 1 1-.1 0z"/><circle class="good" cx="200" cy="254" r="26"/><path class="ln wide" d="M190 246q0 18 18 18"/></g><path class="ln ac wide run" style="--i:3" pathLength="1" d="M94 150q-24 50 0 100"/><path class="ln ac wide run" style="--i:5" pathLength="1" d="M60 126q-40 74 0 148"/><path class="ln ac wide run" style="--i:3" pathLength="1" d="M306 150q24 50 0 100"/><path class="ln ac wide run" style="--i:5" pathLength="1" d="M340 126q40 74 0 148"/>`,
  },
  gear: { name: "Technik und Updates", draw: svg`${gear(156, 232, 1.16, "a2", 9)}${gear(306, 112, 0.6, "a1")}` },

  /* ───────── Garten und Tiere ───────── */
  mowing: {
    name: "Rasen mähen",
    draw: svg`<path class="ln thin" d="M20 366h360"/><g transform="translate(-4 0)"><path class="good" d="M8 366q4-34 14-48 0 24 6 34 6-38 20-50-2 30 4 46 10-32 24-40-6 30 2 58z"/></g><g class="roll"><path class="ln wide" d="M262 276l78-146h34"/><path class="ln" d="M196 224q90 0 128-64"/><path class="body" d="M136 208h96q10 0 10 10v52H126v-52q0-10 10-10z"/><path class="ln" d="M144 226h80M144 242h80"/><path class="a1 o" d="M112 268h150q18 0 22 20l8 40H84l8-40q4-20 20-20z"/>${wheel(118, 334, 32)}${wheel(262, 334, 32)}</g>${[[70, 262, 30], [52, 228, -20], [88, 234, 70], [40, 276, 10], [72, 196, 40]].map(([x, y, r], i) => at(x, y, r, later(i + 5, svg`<path class="good" d="M0 10q-6-10 0-22 6 12 0 22z"/>`)))}`,
  },
  sprinkler: {
    name: "Bewässerung",
    draw: svg`${["M196 232Q150 110 40 176", "M198 228Q170 50 92 84", "M200 226V44", "M202 228Q230 50 308 84", "M204 232Q250 110 360 176"].map((d, i) => svg`<path class="ln cold wet run" style="--i:${Math.abs(i - 2) * 2}" pathLength="1" d=${d}/>`)}${[[36, 204], [84, 116], [200, 24], [316, 116], [364, 204], [128, 70], [272, 70], [66, 146], [334, 146]].map(([x, y], i) => at(x, y, 0, svg`<path class="water star" style="--i:${i + 4}" d=${dropPath}/>`, 0.24))}<path class="ln wide" d="M200 270v72"/><path class="a1 o" d="M172 236h56l-10 36h-36z"/><path class="body" d="M184 222h32v16h-32z"/>${grass}`,
  },
  pool: {
    name: "Pool und Schwimmen",
    draw: svg`<circle class="a1 rise" cx="72" cy="74" r="32"/><path class="ln wide" d="M268 330V112q0-34 30-34M336 330V112q0-34 30-34"/><path class="ln wide" d="M268 160h68M268 204h68"/><path class="water" d="M20 244q30-16 60 0t60 0 60 0 60 0 60 0 60 0v122H20z"/>${waves(244)}${at(136, 236, -7, svg`<g class="float"><path class="a1 o" fill-rule="evenodd" d="M-94 0a94 34 0 1 0 188 0a94 34 0 1 0-188 0zM-46-5a46 14 0 1 0 92 0a46 14 0 1 0-92 0z"/><path class="plate" d="M-88-12l44 4q-4 6 0 10l-40 10q-14-12-4-24zM88-12l-44 4q4 6 0 10l40 10q14-12 4-24zM-14 9h28l6 24h-40z"/></g>`)}<path class="ln thin" d="M40 300q24-12 48 0t48 0M176 330q24-12 48 0t48 0 48 0M52 350q20-10 40 0"/>`,
  },
  shovel: {
    name: "Schnee schippen",
    draw: svg`${flakes([[48, 80], [112, 40], [90, 142], [186, 96], [300, 44], [356, 96], [352, 176]])}${at(258, 296, 24, svg`<g class="sway" style="transform-origin:0 20px"><path class="ln wide" d="M0-60V-226M-26-228h52"/><path class="a1 o" d="M-54-62H54v76q-54 26-108 0z"/><path class="ln thin" d="M-24-54V8M0-54v66M24-54V8"/></g>`)}<path class="plate rise" d="M14 366q14-84 78-78 30-58 88-24 44-18 66 28 40-20 66 12 54-4 74 62z"/><path class="ln thin" d="M70 330q18-14 36 0M150 310q18-14 36 0M250 338q18-14 36 0"/>`,
  },
  hen: {
    name: "Hühner",
    draw: svg`${ground}<path class="ln wide" d="M178 306v52M226 306v52M158 364l20-8 20 8M206 364l20-8 20 8"/><g class="rise"><path class="a1 o" d="M250 100q-12-28 12-28 4-24 22-12 20-10 20 14 10 12-4 30z"/><path class="a1 o" d="M306 136q18 12 6 34-18-6-16-28z"/><path class="a2 o" d="M314 108l36 14-36 14z"/><path class="body" d="M58 122C82 190 150 210 196 190 236 174 236 138 244 112 254 76 310 78 314 118 318 152 342 182 330 228 316 290 252 318 200 316 128 314 62 250 58 122z"/><circle class="solid" cx="286" cy="114" r="6"/><path class="ln" d="M112 212q34 66 104 48 32-10 36-46-22 14-44 6-46 16-96-8z"/></g><ellipse class="plate up" style="--i:6" cx="330" cy="342" rx="21" ry="25"/><ellipse class="a2 o up" style="--i:8" cx="284" cy="346" rx="17" ry="21"/>`,
  },
  aquarium: {
    name: "Aquarium",
    draw: svg`<rect class="body" x="34" y="84" width="332" height="262" rx="18"/><clipPath id="mc-aqua"><rect x="36" y="86" width="328" height="258" rx="16"/></clipPath><g clip-path="url(#mc-aqua)"><path class="cool" d="M34 120q28-12 56 0t56 0 56 0 56 0 56 0 56 0v230H34z"/><path class="ln wide" style="stroke:var(--af-good)" d="M76 330q-20-40 0-80t0-80M104 334q16-30 0-60t0-50M320 334q-18-34 0-70t0-70"/><path class="a2 o" d="M30 318q80-24 170 0t174-6v50H30z"/></g>
      ${at(206, 208, 0, svg`<g class="float"><path class="a1 o" d="M-52 0l-40-34q10 34 0 68z"/><path class="a1 o" d="M-62 0q46-54 106-28 20 10 30 28-10 18-30 28-60 26-106-28z"/><path class="ln" d="M14-34q14 34 0 68M-20-6q14 10 26 0"/><circle class="solid" cx="44" cy="-8" r="6"/></g>`)}${at(268, 278, 180, svg`<g class="float" style="animation-delay:.9s"><path class="body" d="M-26 0l-22-18q6 18 0 36z"/><path class="body" d="M-32 0q24-28 56-14 10 5 16 14-6 9-16 14-32 14-56-14z"/></g>`)}${[[300, 178, 7], [308, 152, 10], [298, 136, 5], [148, 270, 6], [142, 248, 9]].map(([x, y, r], i) => svg`<circle class="ln bub" style="--i:${i * 2 + 2}" cx=${x} cy=${y} r=${r}/>`)}<rect class="solid o" x="26" y="66" width="348" height="22" rx="10"/>`,
  },
  dog: {
    name: "Gassi gehen",
    draw: svg`${ground}<path class="ln run slow" pathLength="1" d="M262 186Q210 40 40 60"/><path class="ln wide" d="M40 60q-22 4-20-14"/><g class="rise"><path class="ln fat" style="--w:15" d="M88 210q-40-14-34-70"/><path class="body" d="M80 224q0-34 34-34h112q22-2 30-24l14-36q10-26 38-24l18 2q50 6 54 30 0 22-34 26-22 2-28 18l-18 52v132h-28v-92q-70 18-138 0v92h-28V262q-26-10-26-38z"/><path class="a2 o" d="M282 112q-40 2-38 66 32 4 46-44z"/><circle class="solid" cx="316" cy="132" r="5"/><path class="solid" d="M364 130q16-4 16 8t-14 10z"/></g><path class="ln fat ac" style="--w:11" d="M246 186l50 18"/><circle class="a1 o" cx="270" cy="212" r="9"/>`,
  },
  birds: {
    name: "Vögel füttern",
    draw: svg`${ground}<path class="ln fat" style="--w:14" d="M170 316v48"/><path class="body" d="M94 176h152v122H94z"/><path class="a1 o" d="M60 184L170 82l110 102z"/><path class="ln thin" d="M110 160h120M136 134h68"/><circle class="solid o" cx="170" cy="230" r="32"/><path class="plate" d="M52 298h332v20H52z"/>${dots([[96, 294, 5], [112, 292, 4], [126, 295, 5], [230, 294, 5], [246, 292, 4]], "a1 dripin", 2)}${at(338, 245, 0, svg`<g class="inr"><path class="a2 o" d="M56 30l-46-8 18-24z"/><path class="a2 o" d="M-50-12q2-34 38-36 34 0 40 34 10 40-30 48-46 4-48-46z"/><path class="a1 o" d="M-48-18l-24 10 24 8z"/><path class="ln" d="M-14-4q14 22 38 6"/><circle class="solid" cx="-28" cy="-22" r="5"/><path class="ln" d="M-14 33v18M4 32v19"/></g>`)}`,
  },
  dandelion: {
    name: "Pollenflug",
    draw: svg`${ground}<path class="ln wide run" pathLength="1" d="M150 172q14 110-10 192"/><path class="good" d="M142 362q-70-8-96-58 66 0 96 58zM144 362q30-50 84-50-20 46-84 50z"/><g class="gl"><circle class="well" cx="146" cy="130" r="92"/>${Array.from({ length: 16 }, (_, i) => svg`<g transform="translate(146 130) rotate(${i * 22.5})"><path class="ln thin" d="M0-14V-70M0-70l-11-17M0-70v-20M0-70l11-17"/></g>`)}<circle class="solid" cx="146" cy="130" r="14"/></g>${[[276, 108, 52], [318, 58, 34], [338, 150, 70], [288, 200, 60], [370, 96, 48], [364, 214, 80]].map(([x, y, r], i) => at(x, y, r, later(i * 2 + 2, svg`<path class="ln" d="M0 24V-4M0-4l-13-16M0-4v-20M0-4l13-16"/><ellipse class="a1" cy="26" rx="4" ry="8"/>`)))}`,
  },

  /* ───────── Unterwegs ───────── */
  suitcase: {
    name: "Reise und Koffer",
    draw: svg`${ground}<g class="drop"><path class="ln wide" d="M154 124V76q0-16 16-16h60q16 0 16 16v48"/><rect class="a1 o" x="80" y="122" width="240" height="220" rx="26"/><path class="ln" d="M130 124v216M270 124v216"/><path class="body" d="M108 122h20v220h-20zM272 122h20v220h-20z"/><circle class="solid" cx="122" cy="354" r="12"/><circle class="solid" cx="278" cy="354" r="12"/></g>${at(200, 222, -8, later(6, svg`<circle class="plate" r="42"/><path class="ln" d="M-42 0h84M0-42q-34 42 0 84M0-42q34 42 0 84"/>`))}<g class="swing" style="transform-origin:246px 84px"><path class="ln" d="M246 84l44 24"/>${at(318, 126, 30, svg`<path class="body" d="M-34-18h56l14 18-14 18h-56z"/><path class="ln thin" d="M-22-5h34M-22 6h24"/>`)}</g>`,
  },
  plane: {
    name: "Flug",
    draw: svg`${at(40, 214, 0, svg`<g class="gl"><path class="plate" d=${cloud}/></g>`, 0.42)}${at(248, 30, 0, svg`<g class="gl"><path class="plate" d=${cloud}/></g>`, 0.34)}<path class="ln thin run" pathLength="1" d="M14 330q34-4 62-26"/><path class="ln thin run" style="--i:2" pathLength="1" d="M34 366q40-10 74-44"/><g class="inl">${at(206, 200, -20, svg`<path class="a2 o" d="M20-26l-46-76h34l78 76z"/><path class="body" d="M-162 18q-10-42 40-44H66q74 2 102 38 6 18-22 20H-118q-38 0-44-14z"/><path class="a1 o" d="M-126-22l-40-64h42l60 62z"/><path class="ln" d="M106-18q18 20 58 22"/><path class="a1 o" d="M34 10l-66 100h42L122 10z"/>${[-80, -52, -24, 4, 32, 60].map((x) => svg`<circle class="cool o" cx=${x} cy="-8" r="6"/>`)}`)}</g>`,
  },
  train: {
    name: "Bahn",
    draw: svg`<path class="ln wide" d="M146 306L86 368M254 306l60 62"/><path class="ln" d="M124 330h152M100 354h200"/><g class="drop"><path class="ln" d="M160 44l40-28 40 28M176 16h48"/><path class="body" d="M100 86q0-42 42-42h116q42 0 42 42v188q0 34-34 34H134q-34 0-34-34z"/><path class="cool o" d="M122 92q0-18 18-18h120q18 0 18 18v72q-78 18-156 0z"/><path class="ln" d="M200 74v100"/><path class="a1 o" d="M100 200q100 24 200 0v28q-100 24-200 0z"/><path class="solid o" d="M128 306h144v16H128z"/></g><circle class="a1 o on2" cx="136" cy="266" r="16"/><circle class="a1 o on2" cx="264" cy="266" r="16"/>`,
  },
  traffic: {
    name: "Verkehr und Stau",
    draw: svg`${ground}<path class="ln fat" style="--w:16" d="M290 300v64"/><rect class="body" x="236" y="44" width="108" height="262" rx="34"/><circle class="warn o on1" cx="290" cy="98" r="30"/><circle class="well" cx="290" cy="175" r="30"/><circle class="ln" cx="290" cy="175" r="30"/><circle class="well" cx="290" cy="252" r="30"/><circle class="ln" cx="290" cy="252" r="30"/>${[[118, 330, 1, 4], [112, 226, 0.78, 2], [106, 146, 0.6, 0]].map(([x, y, k, i]) => at(x, y, 0, svg`<g class="up" style="--i:${i}"><path class="solid" d="M-66 6h30v28h-30zM36 6h30v28H36z"/><path class="a2 o" d="M-50-34l14-38q4-10 16-10h40q12 0 16 10l14 38z"/><path class="cool o" d="M-38-36l10-28h56l10 28z"/><path class="${i === 4 ? "a1" : "body"} o" d="M-72 20v-30q0-24 24-24h96q24 0 24 24v30z"/><circle class="warn" cx="-52" cy="-6" r="8"/><circle class="warn" cx="52" cy="-6" r="8"/><path class="plate" d="M-20-6h40v14h-40z"/></g>`, k))}`,
  },
  fuel: {
    name: "Tanken",
    draw: svg`${ground}<path class="ln wide run slow" pathLength="1" d="M246 176h22q24 0 24 26v96q0 26 24 26t24-26V160"/><g class="drop"><path class="a1 o" d="M76 84q0-26 26-26h118q26 0 26 26v268H76z"/><rect class="plate" x="102" y="86" width="118" height="78" rx="8"/><path class="ln" d="M118 112h50M118 134h30"/><path class="body" d="M58 348h206v18H58z"/></g>${at(160, 256, 0, svg`<path class="plate star" style="--i:6" d=${dropPath}/>`)}<path class="body" d="M322 160V108l-24-28 14-12 46 44v48z"/><path class="ln wide" d="M298 82l-18-6"/>`,
  },
  tyre: {
    name: "Reifen und Werkstatt",
    draw: svg`${ground}<g class="wheel"><circle class="solid o" cx="166" cy="230" r="136"/><circle class="ln thin" style="stroke:var(--af-bg);stroke-width:7;stroke-dasharray:14 12;stroke-opacity:.5" cx="166" cy="230" r="120"/><circle class="body" cx="166" cy="230" r="92"/>${[0, 72, 144, 216, 288].map((r) => svg`<path class="a2 o" transform="rotate(${r} 166 230)" d="M154 206l-10-62q22-10 44 0l-10 62z"/>`)}<circle class="a1 o" cx="166" cy="230" r="28"/>${[36, 108, 180, 252, 324].map((r) => svg`<circle class="solid" transform="rotate(${r} 166 230)" cx="166" cy="214" r="4"/>`)}</g>${at(326, 116, 34, svg`<g class="sway" style="transform-origin:0 0"><path class="a1 o" d="M-13 34v108a13 13 0 0 0 26 0V34q30-14 30-46 0-24-20-38v38L0 14-23-12v-38q-20 14-20 38 0 32 30 46z"/></g>`)}`,
  },
  bike: {
    name: "Fahrrad",
    draw: svg`<path class="ln thin" d="M10 352h380"/>${wheel(98, 272, 78, 8)}${wheel(302, 272, 78, 8)}<path class="ln ac fat run" style="--w:11" pathLength="1" d="M98 272l64-124h112l28 124M162 148l42 124H98M204 272l70-124"/><path class="ln wide" d="M162 148l-9-26M126 120h50M274 148l-12-44h46q12 4 6 18"/><circle class="body" cx="204" cy="272" r="17"/><path class="ln wide" d="M204 272l22 30M214 304h24"/>`,
  },

  /* ───────── Termine und Freizeit ───────── */
  doctor: {
    name: "Arzt und Impfung",
    draw: svg`<path class="ln fat run" style="--w:11" pathLength="1" d="M130 48h-20q-22 0-22 24v54q0 76 68 76t68-76V72q0-24-22-24h-20"/><path class="ln fat run slow" style="--w:11;--i:3" pathLength="1" d="M156 202v70q0 74 72 74t72-74v-36"/><g class="up" style="--i:9"><circle class="a1 o" cx="300" cy="196" r="44"/><circle class="plate" cx="300" cy="196" r="25"/></g><circle class="solid" cx="134" cy="48" r="10"/><circle class="solid" cx="178" cy="48" r="10"/>${at(74, 304, 0, later(6, svg`<rect class="body" x="-52" y="-52" width="104" height="104" rx="24"/><path class="warn" d="M-11-34h22v23h23v22H11v23h-22V11h-23v-22h23z"/>`))}`,
  },
  scissors: {
    name: "Friseur",
    draw: svg`<g transform="translate(158 206)"><g class="nip" style="--r:26deg"><path class="body" d="M-10 14V-128q2-34 20-50V14z"/><path class="ln fat" style="--w:12" d="M0 14l-6 46"/><circle class="ln fat ac" style="--w:16" cx="-10" cy="104" r="38"/></g><g class="nip" style="--r:-26deg"><path class="body" d="M10 14V-128q-2-34-20-50V14z"/><path class="ln fat" style="--w:12" d="M0 14l6 46"/><circle class="ln fat ac" style="--w:16" cx="10" cy="104" r="38"/></g><circle class="solid" r="8"/></g>${at(350, 214, 8, later(5, svg`<path class="a2 o" d="M-10-130q0-12 12-12h14q12 0 12 12v260q0 12-12 12H2q-12 0-12-12z"/><path class="ln wide" d="${Array.from({ length: 13 }, (_, i) => `M-12 ${-120 + i * 20}h-26`).join("")}"/>`))}`,
  },
  football: {
    name: "Fußball",
    draw: svg`<path class="ln thin" d="${Array.from({ length: 9 }, (_, i) => `M${40 + i * 40} 70v272`).join("")}${Array.from({ length: 6 }, (_, i) => `M30 ${104 + i * 40}h340`).join("")}"/><path class="ln fat" style="--w:13" d="M30 352V66h340v286"/><path class="ln thin" d="M4 358h392"/>${at(200, 252, 0, svg`<g class="drop" style="transform-origin:0 100px"><g class="wheel"><circle class="body" r="102"/><clipPath id="mc-ball"><circle r="101"/></clipPath><g clip-path="url(#mc-ball)">${[0, 72, 144, 216, 288].map((r) => svg`<g transform="rotate(${r})"><path class="a1 o" d="M0-78l34-18 12-30H-46l12 30z"/><path class="ln" d="M0-36v-42M34-96l34 12"/></g>`)}<path class="a1 o" d="M0-36l34 25-13 40h-42l-13-40z"/></g><circle class="ln" r="102"/></g></g>`)}`,
  },
  sport: {
    name: "Sport",
    draw: svg`${ground}${at(200, 206, -24, svg`<g class="rise"><path class="ln fat" style="--w:20" d="M-166 0h332"/><path class="ln ac wide" d="M-30 0h60"/><path class="a1 o" d="M-112-76q0-10 10-10h18q10 0 10 10V76q0 10-10 10h-18q-10 0-10-10zM74-76q0-10 10-10h18q10 0 10 10V76q0 10-10 10H84q-10 0-10-10z"/><path class="a2 o" d="M-146-52q0-10 10-10h24V62h-24q-10 0-10-10zM146-52q0-10-10-10h-24V62h24q10 0 10-10z"/></g>`)}${[[64, 96, -24], [92, 60, -24], [336, 316, -24], [308, 342, -24]].map(([x, y, r], i) => svg`<path class="ln thin run" style="--i:${i + 5}" pathLength="1" transform="translate(${x} ${y}) rotate(${r})" d="M-24 0h48"/>`)}`,
  },
  book: {
    name: "Lesen und Lernen",
    draw: svg`<path class="a1 o" d="M28 120q96-22 172 20 76-42 172-20v226q-96-20-172 20-76-40-172-20z"/><g class="rise"><path class="body" d="M200 134q-66-40-152-24v216q86-16 152 24z"/><path class="body" d="M200 134q66-40 152-24v216q-86-16-152 24z"/><path class="ln thin" d="M74 146q56-6 100 14M74 178q56-6 100 14M74 210q56-6 100 14M74 242q30-4 60 4M326 146q-56-6-100 14M326 178q-56-6-100 14M326 210q-30-4-60 4"/></g><path class="a2 o on2" d="M284 106h30v92l-15-14-15 14z"/>${spark(120, 60, 0.9, 6)}${spark(204, 78, 0.7, 8)}${spark(276, 46, 1.1, 9)}`,
  },
  tools: {
    name: "Handwerker",
    draw: svg`${ground}${at(118, 230, -12, later(3, svg`<path class="body" d="M-9 0h18v-120h-18z"/><path class="solid o" d="M-44-150q30-24 62-6h30v40H-18q-10-16-26-10z"/>`))}${at(200, 230, 3, later(4, svg`<path class="ln wide" d="M0-10v-112"/><path class="a1 o" d="M-14-122q-8-40-2-70 16-12 32 0 6 30-2 70z"/>`))}${at(280, 230, 14, later(5, svg`<path class="a2 o" d="M-10 0h20v-96q24-12 24-38 0-20-16-30v30l-18 18-18-18v-30q-16 10-16 30 0 26 24 38z"/>`))}
      <g class="drop"><path class="a1 o" d="M48 214h304v150H48z"/><path class="body" d="M36 196h328v44H36z"/><path class="plate" d="M96 226h34v36H96zM270 226h34v36h-34z"/><path class="ln" d="M150 300h100"/></g>`,
  },
  ticket: {
    name: "Kino und Veranstaltung",
    draw: svg`${at(214, 262, 9, later(1, svg`<path class="a2 o" d="M-148-58h296v38a20 20 0 0 0 0 40v38h-296v-38a20 20 0 0 0 0-40z"/><path class="ln thin" d="M78-50v100M-120-24h120M-120 0h90"/>`))}${at(186, 152, -11, later(4, svg`<path class="body" d="M-148-60h296v40a20 20 0 0 0 0 40v40h-296v-40a20 20 0 0 0 0-40z"/><path class="ln" style="stroke-dasharray:7 9" d="M80-54v108"/><path class="ln thin" d="M-24-26h80M-24-4h80M-24 18h50"/><path class="ln wide" d="M108-28v56M122-28v56"/>`))}${at(108, 166, -11, svg`<path class="a1 star" style="--i:8" d=${starPath}/>`, 1.3)}`,
  },
  papers: {
    name: "Unterlagen",
    draw: svg`<g class="drop"><path class="body" d="M66 34h158l62 62v270H66z"/><path class="ln" d="M224 34v62h62"/></g><path class="ln ac wide run" style="--i:5" pathLength="1" d="M94 146l14 14 24-28"/><path class="ln ac wide run" style="--i:7" pathLength="1" d="M94 212l14 14 24-28"/><path class="ln thin" d="M154 146h98M154 212h98M96 276h110M96 304h80"/><g class="inr">${at(300, 262, 32, svg`<path class="a1 o" d="M-15-120h30V46h-30z"/><path class="body" d="M-15 46h30L0 84z"/><path class="solid" d="M-5 71H5L0 84z"/><path class="plate" d="M-15-120h30v-22q-15-12-30 0z"/><path class="ln" d="M-5-116V42M5-116V42"/>`)}</g>`,
  },
  graduation: {
    name: "Abschluss geschafft",
    draw: svg`<g class="drop"><path class="a2 o" d="M100 176v88q100 58 200 0v-88z"/><path class="a1 o" d="M200 62L20 144l180 84 180-84z"/></g><circle class="body" cx="200" cy="144" r="10"/><g class="swing" style="transform-origin:336px 166px"><path class="ln wide" d="M200 144l136 26v70"/><path class="a1 o" d="M324 236h24l8 56h-40z"/></g>${at(186, 336, -5, later(6, svg`<rect class="body" x="-108" y="-22" width="216" height="44" rx="8"/><ellipse class="plate" cx="108" rx="10" ry="22"/><path class="a1 o" d="M-14-23h28v46h-28z"/>`))}${spark(66, 70, 0.9, 9)}${spark(340, 62, 0.8, 10)}`,
  },
  balloons: { name: "Party", draw: svg`${balloon(100, 134, "a2", 0, 196)}${balloon(300, 126, "body", 3, 204)}${balloon(200, 92, "a1", 5, 200)}${dots([[40, 246, 6], [66, 296, 5], [336, 262, 6], [366, 222, 5], [310, 318, 5], [106, 344, 4]], "a1 star", 8)}` },
  teddy: {
    name: "Kinder",
    draw: svg`${ground}<g class="drop"><circle class="a2 o" cx="124" cy="78" r="34"/><circle class="a2 o" cx="276" cy="78" r="34"/><circle class="plate" cx="124" cy="78" r="16"/><circle class="plate" cx="276" cy="78" r="16"/><ellipse class="a2 o" cx="98" cy="258" rx="28" ry="50" transform="rotate(28 98 258)"/><ellipse class="a2 o" cx="302" cy="258" rx="28" ry="50" transform="rotate(-28 302 258)"/><ellipse class="a2 o" cx="200" cy="286" rx="86" ry="80"/><ellipse class="plate" cx="200" cy="296" rx="48" ry="50"/><circle class="a2 o" cx="130" cy="342" r="32"/><circle class="a2 o" cx="270" cy="342" r="32"/><circle class="plate" cx="130" cy="344" r="15"/><circle class="plate" cx="270" cy="344" r="15"/><ellipse class="a2 o" cx="200" cy="140" rx="98" ry="88"/><ellipse class="plate" cx="200" cy="168" rx="42" ry="34"/><path class="solid" d="M184 150h32q0 18-16 20-16-2-16-20z"/><path class="ln" d="M200 170v12M182 184q18 12 36 0"/><circle class="solid" cx="156" cy="128" r="8"/><circle class="solid" cx="244" cy="128" r="8"/></g><g class="up" style="--i:7"><path class="a1 o" d="M200 234l-46-20q-10 22 0 44zM200 234l46-20q10 22 0 44z"/><circle class="a1 o" cx="200" cy="235" r="11"/></g>`,
  },
  keys: {
    name: "Haus verlassen",
    draw: svg`<g class="swing" style="transform-origin:150px 62px"><circle class="ln wide" cx="150" cy="84" r="40"/><g transform="translate(168 118) rotate(-20)"><path class="a1 o" fill-rule="evenodd" d="M0 0a46 46 0 0 1 14 90v114h26v24H14v18h20v24h-48V90A46 46 0 0 1 0 0zM0 24a20 20 0 1 0 .1 0z"/></g><g transform="translate(122 118) rotate(22)"><path class="ln" d="M0 0v26"/><path class="body" d="M-52 90L0 28l52 62v84h-104z"/><path class="a2 o" d="M-16 174v-46h32v46z"/></g></g><path class="ln ac wide run" style="--i:6" pathLength="1" d="M292 118h84l-26-26M376 118l-26 26"/>`,
  },

  /* ───────── Sicherheit und Wetter ───────── */
  sos: {
    name: "Hilfe",
    draw: svg`<g class="turn"><path class="warn o" fill-rule="evenodd" d="M200 48a152 152 0 1 0 .1 0zM200 128a72 72 0 1 1-.1 0z"/>${[45, 135, 225, 315].map((r) => svg`<path class="plate" transform="rotate(${r} 200 200)" d="M170 51q30-6 60 0l-14 79q-16-4-32 0z"/>`)}<path class="ln" d="M200 34q-60 0-100 34M366 200q0-60-34-100M200 366q60 0 100-34M34 200q0 60 34 100"/></g>`,
  },
  motion: {
    name: "Bewegung und Kamera",
    draw: svg`${ground}<path class="a2 gl" opacity=".55" d="M212 128L390 206v160H160z"/><path class="plate" d="M28 42h24v128H28z"/><path class="ln fat" style="--w:14" d="M52 100h40"/>${at(140, 104, 20, svg`<g class="sway" style="transform-origin:-50px 0"><rect class="body" x="-60" y="-38" width="140" height="76" rx="18"/><path class="solid o" d="M80-28h22v56H80z"/><circle class="warn low" cx="-32" cy="-12" r="7"/></g>`)}<g class="inr"><circle class="solid" cx="300" cy="196" r="21"/><path class="solid" d="M276 226q24-10 46 4l28 40-14 12-22-24-2 34 24 70h-22l-24-58-28 58h-22l32-84v-30l-18 28-16-10z"/></g>`,
  },
  flood: {
    name: "Hochwasser",
    draw: svg`<path class="body" d="M96 300V164h208v136z"/><path class="a2 o" d="M68 174L200 62l132 112z"/><path class="a1 o" d="M128 194h50v50h-50zM222 194h50v50h-50z"/><path class="ln" d="M153 194v50M247 194v50"/><g class="rise"><path class="cool o" d="M0 272q34-20 67 0t67 0 66 0 67 0 66 0 67 0v94H0z"/><path class="water" d="M0 310q34-20 67 0t67 0 66 0 67 0 66 0 67 0v56H0z"/><path class="ln" d="M0 310q34-20 67 0t67 0 66 0 67 0 66 0 67 0"/></g><path class="ln wide run" style="--i:6;stroke:var(--af-alert)" pathLength="1" d="M362 220v-90l-22 24M362 130l22 24"/>`,
  },
  thermo: {
    name: "Temperatur",
    draw: svg`<path class="body" d="M156 82a44 44 0 0 1 88 0v156a76 76 0 1 1-88 0z"/><path class="a1 fill" d="M184 300V128q0-16 16-16t16 16v172z"/><circle class="a1" cx="200" cy="300" r="50"/><path class="ln" d="M270 90h44M270 124h26M270 158h44M270 192h26M270 226h44"/><path class="ln thin" d="M178 274q-14 14-10 34"/>`,
  },
  fog: {
    name: "Nebel",
    draw: svg`<circle class="a2 gl" cx="206" cy="128" r="72"/>${["M70 150h186M296 150h44", "M36 194h88M164 194h200", "M84 238h232", "M40 282h140M220 282h136", "M110 326h90M240 326h70"].map((d, i) => svg`<path class="ln fat run" style="--w:11;--i:${i * 2};stroke-opacity:${0.4 + i * 0.12}" pathLength="1" d=${d}/>`)}`,
  },
  rainbow: {
    name: "Regenbogen",
    draw: svg`${["var(--af-alert)", "var(--af-accent)", "var(--af-good)", "var(--af-cold, var(--af-accent))"].map((c, i) => svg`<path class="ln fat run slow" style="--w:21;--i:${i * 2};stroke:${c};stroke-linecap:butt" pathLength="1" d="M${46 + i * 22} 300a${154 - i * 22} ${154 - i * 22} 0 0 1 ${308 - i * 44} 0"/>`)}${at(-20, 208, 0, svg`<g class="up" style="--i:4"><path class="plate" d=${cloud}/></g>`, 0.52)}${at(220, 208, 0, svg`<g class="up" style="--i:9"><path class="plate" d=${cloud}/></g>`, 0.52)}`,
  },
  fullmoon: {
    name: "Vollmond",
    draw: svg`<circle class="a2 gl" cx="200" cy="184" r="158" opacity=".4"/><g class="rise"><circle class="a1" cx="200" cy="184" r="122"/><circle class="a2" cx="158" cy="146" r="26"/><circle class="a2" cx="238" cy="124" r="15"/><circle class="a2" cx="254" cy="206" r="32"/><circle class="a2" cx="174" cy="236" r="19"/><circle class="a2" cx="124" cy="200" r="11"/></g>${at(20, 220, 0, svg`<g class="inl"><path class="body" d=${cloud}/></g>`, 0.6)}${at(236, 246, 0, svg`<g class="inr"><path class="body" d=${cloud}/></g>`, 0.42)}${spark(46, 70, 0.7, 6)}${spark(352, 60, 0.9, 8)}`,
  },
  sunrise: {
    name: "Sonne am Horizont",
    draw: svg`${[-72, -48, -24, 0, 24, 48, 72].map((r, i) => svg`<path class="ln ac wide run" style="--i:${Math.abs(i - 3) + 4}" pathLength="1" transform="rotate(${r} 200 270)" d="M200 138v-44"/>`)}<clipPath id="mc-dawn"><path d="M0 0h400v270H0z"/></clipPath><g clip-path="url(#mc-dawn)"><circle class="a1 rise" cx="200" cy="270" r="100"/></g><path class="ln wide" d="M30 272h340"/><path class="ln wide thin" d="M84 306h232M124 338h152"/>`,
  },
  solar: {
    name: "Solarstrom",
    draw: svg`${ground}<circle class="a1 rise" cx="304" cy="86" r="42"/>${Array.from({ length: 8 }, (_, i) => svg`<path class="ln ac wide run" style="--i:${i}" pathLength="1" transform="rotate(${i * 45} 304 86)" d="M304 28V12"/>`)}<path class="ln wide" d="M196 306v58M150 364h92"/><g class="drop"><path class="cool o" d="M104 164h226l-46 146H34z"/><path class="ln" d="M179 164l-62 146M255 164l-54 146M88 212h228M62 260h238"/></g><path class="ln thin run" style="--i:8" pathLength="1" d="M126 184l-18 40"/>`,
  },
};
