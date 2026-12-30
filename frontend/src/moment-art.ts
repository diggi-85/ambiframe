// Große Zeichnungen für Momente: je Anlass eine Szene, die sich einmal bewegt und dann ruht.
// Ohne Animation (Stillmodus, E-Ink, „weniger Bewegung“) steht immer das fertige Bild: Jede Bewegung läuft auf den Endzustand zu.
import { css, html, svg, type SVGTemplateResult, type TemplateResult } from "lit";
import { anyIcon, BIN_COLORS, binColor, SACK } from "./icons";
import { EVERYDAY } from "./moment-everyday";
import { FESTIVE, binRow, cloud, drops, flame, sack, steam, wheelie, type Motif } from "./moment-motifs";
import { ICONS, WORDS } from "./moment-words";
import type { Condition, EventConfig, Hass, TapAction } from "./types";

const drum = (inner: SVGTemplateResult) => svg`<rect class="body" x="50" y="20" width="300" height="360" rx="34"/><path class="ln" d="M50 92h300"/><circle class="ln" cx="300" cy="56" r="13"/><path class="ln thin" d="M84 56h76"/>
  <circle class="well" cx="200" cy="232" r="104"/><clipPath id="mc-drum"><circle cx="200" cy="232" r="88"/></clipPath><g clip-path="url(#mc-drum)">${inner}</g>
  <circle class="ln" cx="200" cy="232" r="88"/><circle class="ring" cx="200" cy="232" r="104" pathLength="1" transform="rotate(-90 200 232)"/>`;
const laundry = svg`<g class="drum"><path class="a2" d="M100 262q34-42 78-24t62-4 60 20v90H100z"/><path class="mu" d="M100 284q40-26 84-8t116-18v90H100z"/><path class="a1" d="M100 300q52-22 96-2t104-12v70H100z"/></g>`;
const car = svg`<path class="solid" d="M118 340v-34q0-14 14-18l14-36q4-10 16-10h76q12 0 16 10l14 36q14 4 14 18v34q0 8-8 8h-14q-8 0-8-8v-6h-104v6q0 8-8 8h-14q-8 0-8-8z"/><circle class="a1" cx="146" cy="308" r="8"/><circle class="a1" cx="254" cy="308" r="8"/>`;
const house = svg`<path class="body" d="M50 362V178L200 60l150 118v184z"/><path class="ln thin" d="M10 362h380"/>`;
const bottle = (x: number, cls: string, i: number) =>
  svg`<g class="up" style="--i:${i * 2}"><path class=${cls} d="M${x - 12} 64h24v52q0 14 14 30 8 10 8 26v120h-68V172q0-16 8-26 14-16 14-30z"/><path class="ln" d="M${x - 12} 64h24v52q0 14 14 30 8 10 8 26v120h-68V172q0-16 8-26 14-16 14-30zM${x - 15} 84h30"/></g>`;

/** Anlass → Name im Studio und Zeichnung (400 × 400). `open`: etwas steht offen oder ist an – `done` zeigt es zu oder aus. */
export const MOTIFS: Record<string, Motif> = {
  washer: { name: "Waschmaschine", draw: drum(svg`<rect class="cool dn" x="100" y="250" width="200" height="120"/>${laundry}`) },
  dryer: { name: "Trockner", draw: drum(svg`${laundry}${steam(200, 212)}`) },
  dishwasher: {
    name: "Spülmaschine",
    draw: svg`<rect class="body" x="60" y="60" width="280" height="310" rx="20"/><path class="ln" d="M60 112h280"/><circle class="a1" cx="306" cy="86" r="8"/><rect class="well" x="84" y="132" width="232" height="150"/>
      ${[122, 162, 202, 242, 282].map((x, i) => svg`<g class="up" style="--i:${i}"><ellipse class="${i % 2 ? "a2" : "plate"}" cx=${x} cy="236" rx="13" ry="42"/></g>`)}<path class="ln" d="M96 280h208"/>
      <g class="lid"><path class="body" d="M60 296h280l28 48H32z"/><path class="ln thin" d="M150 320h100"/></g>${steam(200, 110)}`,
  },
  coffee: {
    name: "Kaffee",
    draw: svg`<path class="body" d="M80 170h210v96q0 74-74 74h-62q-74 0-74-74z"/><path class="ln" d="M290 192h22q38 0 38 38t-38 38h-24"/><clipPath id="mc-cup"><path d="M88 178h194v88q0 66-66 66h-62q-66 0-66-66z"/></clipPath><g clip-path="url(#mc-cup)"><rect class="a1 fill" x="80" y="204" width="210" height="140"/></g><path class="ln" d="M56 368h260"/>${steam(186, 146)}`,
  },
  oven: {
    name: "Ofen",
    draw: svg`<rect class="body" x="50" y="50" width="300" height="320" rx="22"/><path class="ln" d="M50 118h300M100 146h200"/>${[96, 148, 200].map((x) => svg`<circle class="ln" cx=${x} cy="84" r="13"/>`)}<rect class="ln" x="270" y="72" width="54" height="24" rx="5"/>
      <rect class="a2 gl" x="86" y="172" width="228" height="160" rx="12"/><rect class="ln" x="86" y="172" width="228" height="160" rx="12"/><path class="ln thin" d="M86 296h228"/><path class="a1 rise" d="M136 296q-10-60 64-60t64 60z"/>`,
  },
  garage: {
    name: "Garage", open: "Die Garage ist zu",
    draw: svg`<path class="body" d="M30 370V158L200 48l170 110v212z"/><rect class="a2" x="80" y="190" width="240" height="180"/>${car}
      <clipPath id="mc-gar"><path d="M80 190h240v180H80z"/></clipPath><g clip-path="url(#mc-gar)"><g class="gate"><rect class="plate" x="80" y="190" width="240" height="180"/><path class="ln thin" d="M80 226h240M80 262h240M80 298h240M80 334h240M80 369h240"/></g></g><rect class="ln" x="80" y="190" width="240" height="180"/><path class="ln thin" d="M8 370h384"/>`,
  },
  gate: {
    name: "Tor", open: "Das Tor ist zu",
    draw: svg`<path class="ln thin" d="M8 350h384"/><g class="slide"><path class="ln" d="M96 170h208M96 326h208M96 170v156M130 170v156M165 170v156M200 170v156M235 170v156M270 170v156M304 170v156"/></g>
      <rect class="body" x="50" y="120" width="40" height="232" rx="4"/><rect class="body" x="310" y="120" width="40" height="232" rx="4"/><circle class="a1" cx="70" cy="104" r="14"/><circle class="a1" cx="330" cy="104" r="14"/>`,
  },
  window: {
    name: "Fenster", open: "Alles zu",
    draw: svg`<rect class="a2" x="80" y="50" width="240" height="290" rx="6"/><rect class="ln" x="80" y="50" width="240" height="290" rx="6"/><path class="body" d="M54 340h292v22H54z"/>
      <path class="ln thin air" pathLength="1" d="M210 130h96q30 0 30-24"/><path class="ln thin air" style="--i:1" pathLength="1" d="M196 196h150q28 0 28 26"/><path class="ln thin air" style="--i:2" pathLength="1" d="M210 262h90"/>
      <g class="sash"><rect class="pane" x="88" y="58" width="224" height="274" rx="4"/><path class="ln" d="M200 58v274M88 195h224"/><path class="ln ac" d="M290 176v38"/></g>`,
  },
  window_rain: {
    name: "Fenster bei Regen", open: "Alles zu",
    draw: svg`<rect class="cool" x="80" y="50" width="240" height="290" rx="6"/>${drops(9, 100, 26, 80)}${drops(8, 112, 26, 220)}<rect class="ln" x="80" y="50" width="240" height="290" rx="6"/><path class="body" d="M54 340h292v22H54z"/>
      <g class="sash"><rect class="pane" x="88" y="58" width="224" height="274" rx="4"/><path class="ln" d="M200 58v274M88 195h224"/><path class="ln ac" d="M290 176v38"/></g>`,
  },
  door: {
    name: "Tür", open: "Die Tür ist zu",
    draw: svg`<path class="ln thin" d="M20 366h360"/><path class="a2 beam" d="M110 366h180l70 26H40z"/><rect class="a2" x="110" y="40" width="180" height="326"/><path class="ln" d="M96 366V28h208v338"/>
      <g class="leaf"><rect class="body" x="110" y="42" width="180" height="324"/><rect class="ln thin" x="138" y="74" width="124" height="108"/><rect class="ln thin" x="138" y="212" width="124" height="120"/><circle class="a1" cx="268" cy="206" r="9"/></g>`,
  },
  lock: {
    name: "Schloss", open: "Abgeschlossen",
    draw: svg`<path class="ln wide shackle" d="M128 190v-54a72 72 0 0 1 144 0v54"/><rect class="body" x="84" y="190" width="232" height="176" rx="26"/><circle class="a1" cx="200" cy="262" r="20"/><path class="ln wide ac" d="M200 278v36"/>`,
  },
  shutter: {
    name: "Rollladen", open: "Rollladen unten",
    draw: svg`<rect class="night" x="84" y="70" width="232" height="270"/><circle class="a1 rise" cx="250" cy="150" r="26"/><path class="ln thin" d="M200 70v270"/><clipPath id="mc-sh"><path d="M84 70h232v270H84z"/></clipPath><g clip-path="url(#mc-sh)"><g class="blind"><rect class="plate" x="84" y="70" width="232" height="270"/>${Array.from({ length: 10 }, (_, i) => svg`<path class="ln thin" d="M84 ${97 + i * 27}h232"/>`)}</g></g>
      <rect class="ln" x="84" y="70" width="232" height="270"/><rect class="body" x="68" y="40" width="264" height="34" rx="6"/><path class="body" d="M58 340h284v20H58z"/>`,
  },
  awning: {
    name: "Markise", open: "Die Markise ist drin",
    draw: svg`${drops(13, 44, 26, 210)}<path class="ln" d="M60 60v306M340 60v306M20 366h360"/><g class="cloth"><path class="body" d="M60 84h280l36 96H24z"/>${[0, 1, 2].map((i) => svg`<path class="a1" d="M${100 + i * 80} 84h40l${i * 10 - 5} 96h-${50}z"/>`)}<path class="ln" d="M24 180q22 26 44 0t44 0 44 0 44 0 44 0 44 0 44 0 44 0"/></g><rect class="body" x="48" y="62" width="304" height="24" rx="10"/>`,
  },
  light: {
    name: "Licht", open: "Das Licht ist aus",
    draw: svg`<circle class="a2 glow" cx="200" cy="250" r="130"/><path class="ln" d="M200 0v124"/><path class="body" d="M120 220q0-96 80-96t80 96z"/><path class="a1 lit" d="M160 220h80a40 40 0 0 1-80 0z"/><g class="lit">${[-60, -30, 0, 30, 60].map((r) => svg`<path class="ln ac" d="M200 296v34" transform="rotate(${r} 200 220)"/>`)}</g>`,
  },
  fridge: {
    name: "Kühlschrank", open: "Der Kühlschrank ist zu",
    draw: svg`<rect class="body" x="90" y="24" width="200" height="350" rx="20"/><path class="ln" d="M90 140h200"/><path class="ln ac" d="M262 70v40"/><rect class="cool" x="102" y="152" width="176" height="206" rx="8"/><path class="ln thin" d="M102 220h176M102 290h176"/><rect class="a1" x="124" y="184" width="26" height="36" rx="4"/><circle class="a2" cx="180" cy="206" r="14"/><path class="mu" d="M126 290v-26h62v26z"/>
      <g class="leaf"><rect class="body" x="90" y="142" width="200" height="232" rx="14"/><path class="ln ac" d="M262 170v66"/></g>${[0, 1, 2].map((i) => svg`<path class="ln cold thin air" style="--i:${i}" pathLength="1" d="M300 ${200 + i * 54}q24-14 40 0t40 0"/>`)}`,
  },
  heating: {
    name: "Heizung",
    draw: svg`${[0, 1, 2, 3, 4].map((i) => svg`<rect class="${i % 2 ? "a2" : "body"}" x=${66 + i * 54} y="170" width="44" height="176" rx="20"/>`)}<path class="ln" d="M50 206h16M334 310h30v56M90 346v22M306 346v22"/>${[118, 200, 282].map((x, i) => svg`<path class="ln ac st" style="--i:${i}" d="M${x} 142q-18-22 0-46t0-46"/>`)}`,
  },
  bin: {
    name: "Mülltonne",
    draw: svg`<path class="ln thin" d="M8 366h384"/><g class="roll"><path class="tone" d="M108 126h184l-20 222H128z"/><path class="ln" d="M108 126h184l-20 222H128zM164 160l6 156M200 160v156M236 160l-6 156"/><g class="lidup"><path class="tone" d="M92 98h200q18 0 18 28H92z"/><path class="ln" d="M92 98h200q18 0 18 28H92zM172 98V82h56v16"/></g><circle class="solid" cx="142" cy="348" r="18"/><circle class="solid" cx="258" cy="348" r="18"/></g>`,
  },
  bins: { name: "Mehrere Tonnen", draw: binRow(3) },
  binsack: {
    name: "Gelber Sack",
    draw: svg`<path class="ln thin" d="M20 366h360"/><g class="drop">${sack(158, 1)}</g><g class="drop" style="animation-delay:.7s">${sack(316, 0.6)}</g>`,
  },
  bintruck: {
    name: "Müllauto",
    draw: svg`<path class="ln thin" d="M0 366h400"/><g class="drivein"><path class="body" d="M22 330V238q0-10 6-18l34-44q8-10 20-10h36v164z"/><path class="pane" d="M46 236l28-38q4-6 12-6h14v44z"/><path class="a2" d="M126 106h144q12 0 18 10l30 74v140H126z"/><path class="ln" d="M126 106h144q12 0 18 10l30 74v140H126zM166 128v180M206 128v180M246 128v180M272 190h46"/>
      <rect class="a1 low" x="62" y="146" width="30" height="18" rx="6"/>${[78, 196, 262].map((x) => svg`<circle class="solid" cx=${x} cy="334" r="32"/><circle class="a2" cx=${x} cy="334" r="12"/>`)}</g>${wheelie(358, 0.36)}`,
  },
  glass: {
    name: "Altglas",
    draw: svg`<path class="ln thin" d="M20 366h360"/>${bottle(118, "good", 0)}${bottle(200, "a2", 1)}${bottle(282, "good", 2)}<path class="body" d="M52 226h296l-14 140H66z"/><rect class="well" x="160" y="254" width="80" height="24" rx="12"/><path class="ln thin" d="M64 306h272"/>`,
  },
  paper: {
    name: "Altpapier",
    draw: svg`<path class="ln thin" d="M20 366h360"/>${[0, 1, 2, 3, 4, 5].map((i) => svg`<g class="up" style="--i:${i}"><rect class="${i % 2 ? "a2" : "plate"}" x=${78 + (i * 7) % 12} y=${326 - i * 38} width="236" height="38" rx="6"/><path class="ln" d="M${78 + (i * 7) % 12} ${364 - i * 38}h236v-38h-236"/><path class="ln thin" d="M${100 + (i * 7) % 12} ${345 - i * 38}h150"/></g>`)}
      <path class="ln ac wide run" style="--i:6" pathLength="1" d="M204 366V134"/><path class="ln ac wide run" style="--i:9" pathLength="1" d="M204 136q-14-18-34-16M204 136q10-22 34-22"/><circle class="a1 star" style="--i:12" cx="204" cy="136" r="9"/>`,
  },
  bulky: {
    name: "Sperrmüll",
    draw: svg`<path class="ln thin" d="M0 366h400"/><g class="drop"><path class="a2" d="M50 176q0-34 34-34h152q34 0 34 34v100H50z"/><path class="ln" d="M50 230v-54q0-34 34-34h152q34 0 34 34v54M160 142v98"/><path class="body" d="M24 230q0-22 22-22t22 22v26h184v-26q0-22 22-22t22 22v106H24z"/><path class="ln" d="M68 256v44h184v-44M46 336v28M274 336v28"/></g><g class="drop" style="animation-delay:.7s"><path class="ln" d="M348 364V146M316 364h64"/><path class="a1" d="M326 78h44l22 68h-88z"/></g>`,
  },
  garden: {
    name: "Gartenabfall",
    draw: svg`<path class="ln thin" d="M10 366h380"/>${[[132, 214, -62], [268, 214, 62], [152, 190, -34], [248, 190, 34], [178, 176, -12], [222, 176, 14], [200, 200, 0]].map(([x, y, r], i) => svg`<g transform="translate(${x} ${y}) rotate(${r})"><g class="up" style="--i:${i}"><path class="${i % 3 === 1 ? "a2" : "good"}" d="M0 0q-44-46 0-112q44 66 0 112z"/><path class="ln" d="M0 0q-44-46 0-112q44 66 0 112zM0 6v-88"/></g></g>`)}
      <path class="body" d="M104 206h192l12 140q2 20-20 20H112q-22 0-20-20z"/><path class="ln wide" d="M126 224q8 62 44 0M230 224q36 62 44 0"/><path class="ln thin" d="M118 330h164"/>
      ${[[52, 356, 72], [350, 358, -66]].map(([x, y, r], i) => svg`<g transform="translate(${x} ${y}) rotate(${r})"><g class="up" style="--i:${i + 8}"><path class="a1" d="M0 0q-22-22 0-54q22 32 0 54z"/></g></g>`)}`,
  },
  pill: {
    name: "Medikament",
    draw: svg`<g class="drop"><path class="body" d="M96 118h150v232q0 16-16 16H112q-16 0-16-16z"/><rect class="a2" x="82" y="64" width="178" height="54" rx="12"/><path class="ln" d="M94 64h154q12 0 12 12v30q0 12-12 12H94q-12 0-12-12V76q0-12 12-12zM118 78v26M150 78v26M182 78v26M214 78v26"/><rect class="plate" x="96" y="176" width="150" height="116"/><path class="ln ac wide" d="M171 200v68M137 234h68"/></g>
      <g class="up" style="--i:6"><g transform="rotate(-28 316 326)"><rect class="a1" x="270" y="306" width="46" height="40" rx="20"/><rect class="plate" x="306" y="306" width="50" height="40" rx="20"/><rect class="ln" x="270" y="306" width="86" height="40" rx="20"/></g></g>`,
  },
  pet: {
    name: "Futter",
    draw: svg`<path class="ln thin" d="M20 366h360"/><g class="rise"><path class="a2" d="M200 92c40 0 70 40 66 74-4 30-38 26-66 16-28 10-62 14-66-16-4-34 26-74 66-74z"/><path class="ln" d="M200 92c40 0 70 40 66 74-4 30-38 26-66 16-28 10-62 14-66-16-4-34 26-74 66-74z"/></g>${[[116, 92], [166, 46], [234, 46], [284, 92]].map(([x, y], i) => svg`<ellipse class="a1 star" style="--i:${i + 3}" cx=${x} cy=${y} rx="18" ry="25"/>`)}
      <path class="mu" d="M92 272q14-40 44-26 26-34 62-10 38-26 64 8 34-10 46 28z"/><path class="body" d="M70 272h260l34 94H36z"/><path class="ln thin" d="M96 326h208"/>`,
  },
  food: {
    name: "Essen ist fertig",
    draw: svg`<path class="body" d="M66 186h268v128q0 46-46 46H112q-46 0-46-46z"/><path class="ln wide" d="M66 226H36v36h30M334 226h30v36h-30"/><path class="a2" d="M54 160h292v28H54z"/><path class="ln" d="M54 160h292v28H54z"/><circle class="a1" cx="200" cy="142" r="16"/><path class="ln thin" d="M108 322h184"/>${steam(200, 118)}`,
  },
  bus: {
    name: "Bus oder Bahn",
    draw: svg`<path class="ln thin" d="M0 366h400"/><g class="roll"><rect class="body" x="42" y="110" width="250" height="222" rx="26"/><rect class="a2" x="42" y="240" width="250" height="34"/>${[62, 138, 214].map((x) => svg`<rect class="pane" x=${x} y="142" width="60" height="74" rx="8"/>`)}<path class="ln" d="M42 240h250M42 274h250"/><circle class="a1" cx="272" cy="300" r="9"/>${[104, 230].map((x) => svg`<circle class="solid" cx=${x} cy="334" r="32"/><circle class="a2" cx=${x} cy="334" r="12"/>`)}</g>
      <path class="ln" d="M348 366V96"/><circle class="a1" cx="348" cy="70" r="34"/><path class="ln wide" d="M338 88V52M338 70h20M358 88V52"/>`,
  },
  school: {
    name: "Schule",
    draw: svg`<path class="ln thin" d="M20 366h360"/><g class="drop"><path class="ln wide" d="M160 90V62q0-20 20-20h40q20 0 20 20v28"/><path class="body" d="M84 366V148q0-60 60-60h112q60 0 60 60v218z"/><path class="a2" d="M84 206V148q0-60 60-60h112q60 0 60 60v58q-116 44-232 0z"/><path class="ln" d="M84 206V148q0-60 60-60h112q60 0 60 60v58q-116 44-232 0z"/><rect class="plate" x="116" y="262" width="168" height="78" rx="12"/><path class="ln" d="M116 290h168"/><rect class="a1" x="184" y="206" width="32" height="40" rx="7"/></g>`,
  },
  mail: {
    name: "Brief",
    draw: svg`<clipPath id="mc-mail"><path d="M0 0h400v182H0z"/></clipPath><g clip-path="url(#mc-mail)"><g class="post"><rect class="plate" x="116" y="70" width="168" height="124" rx="6"/><path class="ln" d="M116 76l84 62 84-62"/><rect class="ln" x="116" y="70" width="168" height="124" rx="6"/></g></g>
      <path class="body" d="M70 176h260v150q0 14-14 14H84q-14 0-14-14z"/><path class="ln" d="M104 182h192"/><path class="ln thin" d="M130 250h140M130 284h90"/><path class="ln" d="M200 340v44"/><g class="flag"><path class="ln ac" d="M330 250v-88"/><path class="a1" d="M330 162h44v32h-44z"/></g>`,
  },
  parcel: {
    name: "Paket",
    draw: svg`<path class="ln thin" d="M20 352h360"/><g class="drop"><path class="body" d="M70 160l130-54 130 54v136l-130 56-130-56z"/><path class="ln" d="M70 160l130 56 130-56M200 216v136"/><path class="a1" d="M124 137l130 55v50l-26-14-14 20v-40L98 149z" opacity=".9"/></g>`,
  },
  home: {
    name: "Zuhause",
    draw: svg`${house}<path class="ln" d="M282 122V74h34v75"/><rect class="a2 on1" x="92" y="196" width="62" height="62"/><rect class="ln" x="92" y="196" width="62" height="62"/><rect class="a2 on2" x="246" y="196" width="62" height="62"/><rect class="ln" x="246" y="196" width="62" height="62"/><path class="a1 on3" d="M168 362V240h64v122z"/><path class="ln" d="M168 362V240h64v122"/>`,
  },
  car: {
    name: "Auto lädt",
    draw: svg`<g transform="translate(-36 0)">${car}</g><path class="ln thin" d="M10 350h380"/><rect class="body" x="306" y="150" width="62" height="200" rx="14"/><rect class="ln" x="320" y="170" width="34" height="26" rx="4"/><path class="ln ac wide run" pathLength="1" d="M306 270q-28 0-28 28t-30 26"/><path class="a1 lit" d="M344 218l-22 34h14l-6 26 24-36h-14z"/>`,
  },
  battery: {
    name: "Batterie leer",
    draw: svg`<rect class="body" x="110" y="70" width="180" height="300" rx="30"/><rect class="ln" x="162" y="40" width="76" height="30" rx="8"/><clipPath id="mc-bat"><rect x="124" y="84" width="152" height="272" rx="18"/></clipPath><g clip-path="url(#mc-bat)"><rect class="a2 ebb" x="124" y="84" width="152" height="272"/></g><rect class="warn low" x="124" y="306" width="152" height="50" rx="16"/>`,
  },
  plant: {
    name: "Pflanze",
    draw: svg`<path class="body" d="M120 262h160l-20 108H140z"/><path class="ln" d="M108 236h184v28H108z"/><g class="sway"><path class="ln" d="M200 236V96"/><path class="good" d="M200 190q-76 4-92-66 82-6 92 66zM200 150q74 2 88-64-78-6-88 64zM200 104q-34-26-8-72 38 32 8 72z"/></g>${[0, 1, 2].map((i) => svg`<path class="water dripin" style="--i:${i}" d="M${318 + i * 22} ${196 - i * 22}q-15 22 0 30 15-8 0-30z"/>`)}`,
  },
  leak: {
    name: "Wasser",
    draw: svg`<path class="body" d="M40 76h150q58 0 58 58v24h-56v-20q0-12-12-12H40z"/><path class="ln" d="M178 158h84v18h-84z"/><path class="water drip" d="M220 196q-26 40 0 54 26-14 0-54z"/><ellipse class="cool pool" cx="220" cy="336" rx="130" ry="26"/><ellipse class="ln cold thin wave" cx="220" cy="336" rx="80" ry="15"/><ellipse class="ln cold thin wave" style="--i:1" cx="220" cy="336" rx="130" ry="26"/>`,
  },
  smoke: {
    name: "Rauch",
    draw: svg`<path class="body" d="M90 40h220v30q0 34-34 34H124q-34 0-34-34z"/><path class="ln thin" d="M124 72h152"/><circle class="warn low" cx="200" cy="88" r="9"/>${[-52, 0, 52].map((d, i) => svg`<path class="ln wide st" style="--i:${i}" d="M${200 + d} 362q-40-38 0-76t0-76 0-56"/>`)}`,
  },
  storm: {
    name: "Sturm",
    draw: svg`<path class="ln wide run" pathLength="1" d="M20 150h218a52 52 0 1 0-50-66"/><path class="ln wide run" style="--i:1" pathLength="1" d="M60 206h266a46 46 0 1 1-44 60"/><path class="ln wide run" style="--i:2" pathLength="1" d="M20 262h170a44 44 0 1 1-42 58"/>`,
  },
  thunder: { name: "Gewitter", draw: svg`<path class="body" d=${cloud}/><path class="a1 bolt" d="M214 196l-62 92h42l-20 78 78-106h-46l28-64z"/>` },
  rain: { name: "Regen", draw: svg`<path class="body" d=${cloud}/>${drops(8, 96, 28, 246)}` },
  snow: {
    name: "Schnee und Frost",
    draw: svg`<g class="turn">${[0, 60, 120].map((r) => svg`<path class="ln wide" transform="rotate(${r} 200 200)" d="M200 50v300M168 82l32 30 32-30M168 318l32-30 32 30"/>`)}</g><circle class="a1" cx="200" cy="200" r="14"/>`,
  },
  sun: { name: "Sonne", draw: svg`<circle class="a1 rise" cx="200" cy="200" r="74"/><g class="turn">${Array.from({ length: 12 }, (_, i) => svg`<path class="ln wide" transform="rotate(${i * 30} 200 200)" d="M200 92V${i % 2 ? 62 : 44}"/>`)}</g>` },
  moon: { name: "Nacht", draw: svg`<path class="a1 rise" d="M286 262A132 132 0 0 1 140 82a132 132 0 1 0 146 180z"/>${[[276, 92, 8], [330, 156, 5], [240, 150, 4], [312, 44, 4]].map(([x, y, r], i) => svg`<circle class="solid star" style="--i:${i}" cx=${x} cy=${y} r=${r}/>`)}` },
  power: { name: "Strom", draw: svg`<circle class="well" cx="200" cy="200" r="150"/><circle class="ring" cx="200" cy="200" r="150" pathLength="1" transform="rotate(-90 200 200)"/><path class="a1 bolt" d="M216 92L128 226h60l-20 92 104-138h-62l24-88z"/>` },
  calendar: {
    name: "Termin",
    draw: svg`<rect class="body" x="64" y="80" width="272" height="280" rx="24"/><path class="ln" d="M64 150h272M128 54v50M272 54v50"/>${Array.from({ length: 11 }, (_, i) => svg`<circle class="mu" cx=${116 + (i % 4) * 56} cy=${196 + Math.floor(i / 4) * 54} r="9"/>`)}<circle class="ring" cx="228" cy="250" r="30" pathLength="1" transform="rotate(-90 228 250)"/>`,
  },
  timer: {
    name: "Timer",
    draw: svg`<circle class="body" cx="200" cy="220" r="140"/><path class="ln" d="M200 80V46M168 42h64M302 118l24-24"/>${Array.from({ length: 12 }, (_, i) => svg`<path class="ln thin" transform="rotate(${i * 30} 200 220)" d="M200 96v${i % 3 ? 10 : 20}"/>`)}<circle class="ring" cx="200" cy="220" r="140" pathLength="1" transform="rotate(-90 200 220)"/><path class="ln ac wide hand" d="M200 220v-92"/><circle class="a1" cx="200" cy="220" r="12"/>`,
  },
  message: {
    name: "Nachricht",
    draw: svg`<path class="body bub" d="M90 70h220q40 0 40 40v130q0 40-40 40H190l-70 66v-66H90q-40 0-40-40V110q0-40 40-40z"/><path class="ln ac wide run" pathLength="1" d="M104 134h192"/><path class="ln wide thin run" style="--i:1" pathLength="1" d="M104 176h192"/><path class="ln wide thin run" style="--i:2" pathLength="1" d="M104 218h112"/>`,
  },
  bell: { name: "Klingel", draw: svg`<g class="swing"><path class="ln" d="M200 48v26"/><path class="body" d="M92 292q34-32 34-96 0-122 74-122t74 122q0 64 34 96z"/><path class="a1" d="M166 310h68a34 34 0 0 1-68 0z"/></g>${[1, -1].map((s) => svg`<g transform="translate(200 0) scale(${s} 1)"><path class="ln ac wide wave" d="M126 110q24 40 0 84"/><path class="ln ac thin wide wave" style="--i:1" d="M154 86q38 66 0 132"/></g>`)}` },
  robot: { name: "Saugroboter", draw: svg`<path class="ln thin" d="M10 330h380"/><path class="body" d="M300 330V200q0-20 20-20h36v150z"/><circle class="a1 lit" cx="330" cy="212" r="7"/><g class="roll"><path class="body" d="M70 318q0-66 100-66t100 66z"/><path class="ln" d="M110 268q60-18 120 0"/><circle class="a1" cx="170" cy="284" r="9"/><path class="solid" d="M96 318h30v12H96zM214 318h30v12h-30z"/></g>` },
  printer: { name: "3D-Druck", draw: svg`<rect class="ln" x="60" y="50" width="280" height="310" rx="16"/><path class="ln thin" d="M60 110h280"/><rect class="body" x="100" y="320" width="200" height="18" rx="4"/><g class="build"><path class="a1" d="M150 320v-50h100v50z"/><path class="a2" d="M160 270v-46h80v46z"/><path class="a1" d="M172 224q0-46 28-60 28 14 28 60z"/></g><g class="nozzle"><path class="body" d="M176 92h48v36l-16 20h-16l-16-20z"/></g>` },
  cake: { name: "Geburtstag", draw: svg`<path class="body" d="M70 360V268q0-26 26-26h208q26 0 26 26v92z"/><path class="ln" d="M70 292q22 26 44 0t43 0 43 0 43 0 43 0 44 0M36 360h328"/>${flame(136, 156, 0)}${flame(200, 138, 1)}${flame(264, 156, 2)}` },
  heart: { name: "Herz", draw: svg`<path class="a2" d="M200 340Q52 236 52 148q0-74 72-78 50 0 76 52 26-52 76-52 72 4 72 78 0 88-148 192z" transform="translate(16 12)"/><path class="ln wide run slow" pathLength="1" d="M200 340Q52 236 52 148q0-74 72-78 50 0 76 52 26-52 76-52 72 4 72 78 0 88-148 192z"/>` },
  tree: { name: "Weihnachten", draw: svg`<path class="body" d="M200 60l84 106h-40l66 84h-44l70 88H64l70-88H90l66-84h-40z"/><path class="ln" d="M178 338v36h44v-36"/><path class="a1 rise" d="M200 22l12 26 28 3-21 19 6 28-25-15-25 15 6-28-21-19 28-3z"/>${[[172, 150], [226, 182], [160, 224], [236, 262], [184, 290], [130, 312], [274, 314]].map(([x, y], i) => svg`<circle class="a1 star" style="--i:${i}" cx=${x} cy=${y} r="8"/>`)}` },
  star: { name: "Besonderer Tag", draw: svg`<g class="turn">${Array.from({ length: 12 }, (_, i) => svg`<path class="${i % 2 ? "ln ac" : "ln"} wide burst" style="--i:${i % 3}" pathLength="1" transform="rotate(${i * 30} 200 200)" d="M200 128V${i % 2 ? 72 : 36}"/>`)}</g><circle class="a1 rise" cx="200" cy="200" r="30"/>` },
  shield: { name: "Alarmanlage", draw: svg`<path class="body" d="M200 34l136 50v104q0 118-136 178Q64 306 64 188V84z"/><path class="ln wide" d="M200 130v92"/><circle class="solid low" cx="200" cy="266" r="12"/>` },
  warning: { name: "Warnung", draw: svg`<path class="ln wide run slow" pathLength="1" d="M200 60l158 274q8 16-10 16H52q-18 0-10-16z"/><path class="ln wide" d="M200 156v96"/><circle class="solid low" cx="200" cy="298" r="11"/>` },
  check: { name: "Haken", draw: svg`<circle class="well" cx="200" cy="200" r="150"/><circle class="ring" cx="200" cy="200" r="150" pathLength="1" transform="rotate(-90 200 200)"/><path class="ln ac wide run" style="--i:3" pathLength="1" d="M130 206l48 48 92-104"/>` },
  ...FESTIVE,
  ...EVERYDAY,
};

export const isMotif = (id?: string): id is string => !!id && id in MOTIFS;

/** Zeichnung eines Moments; ohne passendes Motiv das eigene Symbol, groß im Ring. `tones`: Farben der Tonnen */
export const momentArt = (motif: string | undefined, icon?: string, tones: string[] = [], sacks: boolean[] = []): TemplateResult =>
  isMotif(motif)
    ? html`<svg class="mart" data-m=${motif} viewBox="0 0 400 400" style=${tones.length ? `--tone:${tones[0]};${tones.slice(0, 3).map((c, i) => `--t${i + 1}:${c}`).join(";")}` : ""} aria-hidden="true">${motif === "bins" && tones.length > 1 ? binRow(Math.min(3, tones.length), sacks) : MOTIFS[motif].draw}</svg>`
    : html`<div class="mart own" aria-hidden="true"><svg viewBox="0 0 400 400"><circle class="well" cx="200" cy="200" r="150"/><circle class="ring" cx="200" cy="200" r="150" pathLength="1" transform="rotate(-90 200 200)"/></svg>${anyIcon(icon ?? "info")}</div>`;

const WASTE: [string, RegExp][] = [["binbio", /bio|gft|kompost|compost/i], ["binpaper", /papier|paper/i], ["binpack", /gelb|yellow|jaune|geel|gele|wertstoff|verpackung|recycl|plasti|pmd/i], ["binrest", /rest/i]];
/** Welche Müll-Zeichnung zu den fälligen Tonnen passt – `names`: was ansteht, einzeln oder als „Bio und Papier“; `sacks`: welche davon Säcke sind */
export const wasteArt = (names: string[]): { motif?: string; tones: string[]; sacks: boolean[] } => {
  const parts = names.flatMap((x) => x.split(/\s*(?:[,;/+&\n]|\b(?:und|and|et|en)\b)\s*/i)).filter((x) => Object.keys(BIN_COLORS).some((k) => x.toLowerCase().includes(k)));
  const due = new Map(parts.map((x) => [binColor(x), x]));
  const sacks = [...due.values()].map((x) => SACK.test(x));
  return { motif: due.size > 1 ? "bins" : sacks[0] ? "binsack" : parts[0] ? pick(WASTE, parts[0]) : undefined, tones: [...due.keys()], sacks };
};

/* ───────── Welches Motiv passt? ───────── */

const CLASSES: Record<string, string> = { awning: "awning", shutter: "shutter", blind: "shutter", curtain: "shutter", garage: "garage", gate: "gate", garage_door: "garage", window: "window", door: "door", moisture: "leak", smoke: "smoke", gas: "smoke", battery: "battery", lock: "lock" };
// „Alles Gute!“ ohne Anlass ist meist ein Geburtstag – aber nicht „Alles Gute im neuen Jahr“
const WISHES = /alles (gute|liebe)\b(?!.*jahr)|gefeliciteerd/i;
const EFFECT_ART: Record<string, string> = { hearts: "heart", snow: "snow", christmas: "tree", fireworks: "fireworks", balloons: "balloons", petals: "bouquet" };

const pick = (list: [string, RegExp][], text: string) => (text ? list.find(([, re]) => re.test(text))?.[0] : undefined);
const idsOf = (a: { entity?: string; data?: Record<string, unknown> }): string[] => [a.entity, ...[a.data?.entity_id ?? []].flat()].filter((x): x is string => typeof x === "string");
const inConditions = (list: Condition[] = []): string[] => list.flatMap((c) => [(c as { entity?: string }).entity, ...((c as { entities?: string[] }).entities ?? [])].filter((x): x is string => !!x));

/** Motiv eines Moments: im Studio gewählt, sonst aus Titel, Gerät und Symbol. undefined = eigenes Symbol zeigen */
export const motifOf = (ev: EventConfig, hass?: Hass): string | undefined => {
  if (ev.art === "icon") return undefined;
  if (isMotif(ev.art)) return ev.art;
  const cls = (id: string) => CLASSES[String(hass?.states[id]?.attributes.device_class ?? "")] ?? (id.startsWith("lock.") ? "lock" : undefined);
  const cover = (ev.answers ?? []).flatMap(idsOf).filter((id) => id.startsWith("cover.")).map(cls).find(Boolean);
  // Erst der Titel, dann Symbol und Gerät; der Text darunter nur, wenn sonst nichts passt
  const found = cover ?? pick(WORDS, ev.title ?? "") ?? pick(ICONS, ev.icon ?? "") ?? (ev.entity ? (cls(ev.entity) ?? pick(WORDS, `${hass?.states[ev.entity]?.attributes.friendly_name ?? ""}`)) : undefined) ?? pick(WORDS, ev.message ?? "") ?? (WISHES.test(ev.title ?? "") ? "cake" : ev.kind === "effect" ? (EFFECT_ART[ev.effect ?? ""] ?? "star") : ev.kind === "alarm" ? "warning" : undefined);
  // Regnet es hinein?
  return found === "window" && (ev.icon === "rain" || /regnet|regen|\brain|pluie|pleut|regent/i.test(ev.title ?? "")) ? "window_rain" : found;
};


const SHUT: Record<string, (s: string) => boolean> = {
  cover: (s) => s === "closed",
  light: (s) => s === "off",
  lock: (s) => s === "locked",
  binary_sensor: (s) => s === "off",
};
const OPENING: Record<string, RegExp> = { window: /^(window|opening)$/, window_rain: /^(window|opening)$/, door: /^(door|opening)$/, fridge: /^(door|opening)$/, garage: /^(garage_door|garage|opening|door)$/, gate: /^(gate|opening|door|garage_door)$/, lock: /^lock$/ };
const COVERS: Record<string, RegExp> = { garage: /^garage$/, gate: /^gate$/, awning: /^awning$/, shutter: /^(shutter|blind|curtain|shade)$/, door: /^door$/, window: /^window$/ };

/** Geräte, um die es geht und die offen oder an sein können – nur dann darf die Zeichnung „zu“ zeigen */
export const subjectsOf = (ev: EventConfig, motif: string | undefined, hass?: Hass): string[] => {
  if (!motif || !MOTIFS[motif]?.open) return [];
  const fits = (id: string) => {
    const s = hass?.states[id];
    if (!s) return false;
    const cls = String(s.attributes.device_class ?? "");
    if (id.startsWith("cover.")) return !!COVERS[motif]?.test(cls);
    if (id.startsWith("binary_sensor.")) return !!OPENING[motif]?.test(cls);
    return (id.startsWith("light.") && motif === "light") || (id.startsWith("lock.") && motif === "lock");
  };
  const all = [...(ev.answers ?? []).flatMap((a: TapAction) => idsOf(a)), ...inConditions(ev.show_if), ev.entity, ...(ev.entities ?? [])];
  return [...new Set(all.filter((x): x is string => !!x))].filter(fits);
};
/** Steht davon noch etwas offen? „Nicht erreichbar“ gilt als offen – lieber stehen lassen als falsch beruhigen */
export const stillOpen = (ids: string[], hass?: Hass): boolean => ids.some((id) => !SHUT[id.split(".")[0]]?.(hass?.states[id]?.state ?? ""));

/* ───────── Farben und Bewegung ───────── */

export const momentArtStyles = css`
  .mart {
    display: block;
    width: 100%;
    overflow: visible;
    --p: color-mix(in srgb, var(--af-ink) 7%, var(--af-bg));
  }
  .mart .body {
    fill: color-mix(in srgb, var(--af-ink) 4%, var(--af-bg));
    stroke: var(--af-ink);
    stroke-width: 3;
    stroke-linejoin: round;
  }
  .mart :is(.ln, .ring) {
    fill: none;
    stroke: var(--af-ink);
    stroke-width: 3;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .mart .wide {
    stroke-width: 8;
  }
  .mart .thin {
    stroke-opacity: 0.42;
  }
  .mart .ac,
  .mart .ring {
    stroke: var(--af-accent);
  }
  .mart .ring {
    stroke-width: 9;
  }
  .mart .cold {
    stroke: var(--af-cold, var(--af-accent));
  }
  .mart .cool {
    fill: color-mix(in srgb, var(--af-cold, var(--af-accent)) 34%, var(--af-bg));
  }
  .mart .wet {
    stroke-width: 5;
  }
  .mart .water {
    fill: color-mix(in srgb, var(--af-cold, var(--af-accent)) 80%, var(--af-bg));
  }
  .mart .well {
    fill: color-mix(in srgb, var(--af-ink) 7%, transparent);
  }
  .mart .plate {
    fill: var(--p);
    stroke: var(--af-ink);
    stroke-width: 2;
  }
  .mart .pane {
    fill: color-mix(in srgb, var(--af-bg) 55%, transparent);
    stroke: var(--af-ink);
    stroke-width: 3;
  }
  .mart .a1 {
    fill: var(--af-accent);
  }
  .mart .a2 {
    fill: color-mix(in srgb, var(--af-accent) 38%, var(--af-bg));
  }
  .mart .mu {
    fill: color-mix(in srgb, var(--af-ink) 42%, var(--af-bg));
  }
  .mart .solid {
    fill: color-mix(in srgb, var(--af-ink) 78%, var(--af-bg));
  }
  .mart .night {
    fill: color-mix(in srgb, var(--af-ink) 14%, var(--af-bg));
  }
  .mart .good {
    fill: color-mix(in srgb, var(--af-good) 62%, var(--af-bg));
    stroke: var(--af-ink);
    stroke-width: 3;
  }
  .mart .warn {
    fill: var(--af-alert);
  }
  .mart .tone {
    fill: var(--tone, color-mix(in srgb, var(--af-accent) 38%, var(--af-bg)));
  }
  /* Mehrere Tonnen: ohne bekannte Farben braun, blau, grau */
  .mart[data-m="bins"] {
    --t1: #7a5532;
    --t2: #2f6fb8;
    --t3: #4a4e54;
  }
  .mart[data-m="binsack"] {
    --tone: #f0c419;
  }
  .mart[data-m="binpack"] {
    --tone: #f0c419;
  }
  .mart[data-m="binbio"] {
    --tone: #7a5532;
  }
  .mart[data-m="binpaper"] {
    --tone: #2f6fb8;
  }
  .mart[data-m="binrest"] {
    --tone: #4a4e54;
  }
  .mart[data-m^="bin"] .tone {
    filter: var(--af-bin-filter, none);
  }
  /* Fläche mit Umriss; dicke Linie */
  .mart .o {
    stroke: var(--af-ink);
    stroke-width: 3;
    stroke-linejoin: round;
  }
  .mart .fat {
    stroke-width: var(--w, 20);
  }
  .mart .flap {
    transform-origin: 306px 120px;
    transform: rotate(104deg);
    animation: ma-shut 1.1s 0.3s cubic-bezier(0.34, 1.3, 0.64, 1) backwards;
  }
  .mart.own {
    position: relative;
    display: grid;
    place-items: center;
  }
  .mart.own > * {
    grid-area: 1 / 1;
  }
  .mart.own > svg:first-child {
    width: 100%;
  }
  .mart.own .ic {
    font-size: var(--own, 120px);
    color: var(--af-ink);
  }

  /* Offen und zu: der Übergang gehört dem echten Zustand, nicht der Uhr */
  .mart :is(.gate, .slide, .sash, .leaf, .blind, .cloth, .shackle, .glow, .lit, .air) {
    transition: transform 1.8s cubic-bezier(0.45, 0, 0.2, 1), opacity 0.8s;
  }
  .mart .gate {
    transform: translateY(-152px);
  }
  .mart .slide {
    transform: translateX(-120px);
  }
  .mart .sash {
    transform-origin: 88px 195px;
    transform: scaleX(0.46) skewY(-9deg);
  }
  .mart .leaf {
    transform-origin: 110px 200px;
    transform: scaleX(0.42) skewY(7deg);
  }
  .mart[data-m="fridge"] .leaf {
    transform-origin: 90px 200px;
    transform: scaleX(-0.32) skewY(9deg);
  }
  .mart .blind {
    transform: translateY(-228px);
  }
  .mart .shackle {
    transform-origin: 272px 190px;
    transform: translateY(-26px) rotate(14deg);
  }
  .done .mart :is(.gate, .slide, .sash, .leaf, .blind, .shackle) {
    transform: none;
  }
  .done .mart .cloth {
    transform: scaleY(0.04);
  }
  .mart .cloth {
    transform-origin: 200px 84px;
  }
  .done .mart :is(.glow, .lit, .air, .beam) {
    opacity: 0;
  }

  /* Einmalige Bewegungen: alle enden im gezeichneten Bild */
  .mart .ring,
  .mart .run,
  .mart .burst,
  .mart .air {
    stroke-dasharray: 1;
    animation: ma-draw 1.5s calc(0.35s + var(--i, 0) * 0.16s) cubic-bezier(0.16, 1, 0.3, 1) backwards;
  }
  .mart .slow {
    animation-duration: 2.4s;
  }
  .mart .drum {
    transform-origin: 200px 232px;
    animation: ma-spin 3s cubic-bezier(0.12, 0.6, 0.2, 1) backwards;
  }
  .mart[data-m="washer"] .ring,
  .mart[data-m="dryer"] .ring {
    animation-delay: 1.1s;
    animation-duration: 1.8s;
  }
  .mart .dn {
    transform: translateY(130px);
    animation: ma-sink 1.6s 1s ease-in-out backwards;
  }
  .mart .st {
    animation: ma-steam 1.9s calc(0.4s + var(--i) * 0.45s) ease-in-out 5 alternate backwards;
  }
  .mart .dr {
    animation: ma-rain 1.1s calc(var(--i) * 0.13s) linear 9 backwards;
  }
  .mart .fill,
  .mart .build {
    transform-box: fill-box;
    transform-origin: 50% 100%;
    animation: ma-grow 2.4s 0.4s cubic-bezier(0.3, 0, 0.2, 1) backwards;
  }
  .mart .up,
  .mart .rise,
  .mart .star,
  .mart .bub {
    transform-box: fill-box;
    transform-origin: 50% 70%;
    animation: ma-rise 0.9s calc(0.35s + var(--i, 0) * 0.12s) cubic-bezier(0.16, 1, 0.3, 1) backwards;
  }
  .mart .lid {
    transform-origin: 200px 296px;
    animation: ma-lid 1.4s 0.2s cubic-bezier(0.3, 0, 0.2, 1) backwards;
  }
  .mart .gl {
    animation: ma-glow 2.6s 0.3s ease-in-out backwards;
  }
  .mart .roll {
    animation: ma-roll 1.8s 0.1s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  }
  .mart .lidup {
    transform-origin: 300px 120px;
    animation: ma-lidup 1.1s 1.4s ease-in-out backwards;
  }
  .mart .row .roll {
    animation-delay: calc(0.1s + var(--i) * 0.32s);
  }
  .mart .row .lidup,
  .mart[data-m="bintruck"] .lidup {
    transform-box: fill-box;
    transform-origin: 100% 100%;
    animation-delay: calc(1.5s + var(--i, 2) * 0.32s);
  }
  .mart .drivein {
    animation: ma-drive 2.2s 0.1s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  }
  .mart .post {
    transform: translateY(34px);
    animation: ma-post 1.5s 0.4s cubic-bezier(0.4, 0, 0.2, 1) backwards;
  }
  .mart .flag {
    transform-origin: 330px 250px;
    animation: ma-flag 0.8s 1.6s cubic-bezier(0.34, 1.4, 0.64, 1) backwards;
  }
  .mart .drop {
    transform-origin: 200px 352px;
    animation: ma-drop 0.9s 0.25s cubic-bezier(0.3, 0, 0.3, 1) backwards;
  }
  .mart :is(.on1, .on2, .on3) {
    animation: ma-on 0.7s 0.6s ease backwards;
  }
  .mart .on2 {
    animation-delay: 1s;
  }
  .mart .on3 {
    animation-delay: 1.5s;
  }
  .mart .ebb {
    transform: translateY(230px);
    animation: ma-ebb 1.9s 0.3s cubic-bezier(0.4, 0, 0.2, 1) backwards;
  }
  .mart .low {
    animation: ma-blink 1.1s 1.6s ease-in-out 3;
  }
  .mart .sway {
    transform-origin: 200px 236px;
    animation: ma-sway 2.6s 0.3s cubic-bezier(0.3, 0, 0.2, 1) backwards;
  }
  .mart .dripin {
    animation: ma-dripin 0.9s calc(0.2s + var(--i) * 0.25s) ease-in backwards;
  }
  .mart .drip {
    animation: ma-drip 1.5s 0.3s ease-in 6;
  }
  .mart .pool {
    transform-box: fill-box;
    transform-origin: center;
    animation: ma-pool 4s 0.6s ease-out backwards;
  }
  .mart .wave {
    transform-box: fill-box;
    transform-origin: center;
    animation: ma-wave 1.6s calc(0.4s + var(--i, 0) * 0.3s) ease-out 4;
  }
  .mart .bolt {
    animation: ma-bolt 1.5s 0.5s linear backwards;
  }
  .mart .turn {
    transform-origin: 200px 200px;
    animation: ma-turn 2.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  }
  .mart .hand {
    transform-origin: 200px 220px;
    animation: ma-hand 1.9s 0.3s cubic-bezier(0.4, 0, 0.2, 1) backwards;
  }
  .mart .swing {
    transform-origin: 200px 48px;
    animation: ma-swing 2.4s 0.2s ease-in-out;
  }
  .mart .inl {
    animation: ma-inl 1.1s 0.3s cubic-bezier(0.3, 1.25, 0.5, 1) backwards;
  }
  .mart .inr {
    animation: ma-inr 1.1s 0.3s cubic-bezier(0.3, 1.25, 0.5, 1) backwards;
  }
  .mart .pop {
    transform-box: fill-box;
    transform-origin: center;
    animation: ma-lit 0.8s calc(0.4s + var(--i, 0) * 0.12s) cubic-bezier(0.3, 1.3, 0.5, 1) backwards;
  }
  .mart .wheel {
    transform-box: fill-box;
    transform-origin: center;
    animation: ma-wheel 1.8s 0.1s cubic-bezier(0.16, 1, 0.3, 1) backwards;
  }
  .mart .nip {
    transform: rotate(var(--r));
    animation: ma-nip 0.7s 0.5s ease-in-out 3;
  }
  .mart .float {
    animation: ma-float 3.4s 0.3s ease-in-out 3;
  }
  .mart .flut {
    transform-origin: 92px 140px;
    animation: ma-flut 1.7s 0.2s ease-in-out 5;
  }
  .mart .nozzle {
    animation: ma-nozzle 2.4s 0.4s ease-in-out backwards;
  }
  .mart .fl {
    transform-box: fill-box;
    transform-origin: 50% 100%;
    animation: ma-lit 0.5s calc(0.7s + var(--i) * 0.2s) cubic-bezier(0.16, 1, 0.3, 1) backwards, ma-flick 2.4s calc(1.4s + var(--i) * 0.3s) ease-in-out 12 alternate;
  }
  @keyframes ma-draw {
    from {
      stroke-dashoffset: 1;
      opacity: 0;
    }
    1% {
      opacity: 1;
    }
  }
  @keyframes ma-spin {
    from {
      transform: rotate(-900deg);
    }
  }
  @keyframes ma-sink {
    from {
      transform: none;
    }
  }
  @keyframes ma-steam {
    from {
      opacity: 0.08;
      transform: translateY(20px);
    }
  }
  @keyframes ma-rain {
    from {
      opacity: 0;
      transform: translate(12px, -40px);
    }
    40% {
      opacity: 1;
    }
  }
  @keyframes ma-grow {
    from {
      transform: scaleY(0);
    }
  }
  @keyframes ma-rise {
    from {
      opacity: 0;
      transform: translateY(26px) scale(0.86);
    }
  }
  @keyframes ma-lid {
    from {
      transform: scaleY(-1.6);
    }
  }
  @keyframes ma-glow {
    from {
      opacity: 0;
    }
  }
  @keyframes ma-roll {
    from {
      opacity: 0;
      transform: translateX(-170px);
    }
  }
  @keyframes ma-drive {
    from {
      opacity: 0;
      transform: translateX(260px);
    }
  }
  @keyframes ma-lidup {
    50% {
      transform: rotate(22deg);
    }
  }
  @keyframes ma-post {
    from {
      transform: translateY(-90px);
      opacity: 0;
    }
  }
  @keyframes ma-flag {
    from {
      transform: rotate(90deg);
    }
  }
  @keyframes ma-drop {
    0% {
      opacity: 0;
      transform: translateY(-150px);
    }
    62% {
      opacity: 1;
      transform: none;
    }
    76% {
      transform: scaleY(0.95) scaleX(1.02);
    }
    100% {
      transform: none;
    }
  }
  @keyframes ma-on {
    from {
      opacity: 0;
    }
  }
  @keyframes ma-ebb {
    from {
      transform: none;
    }
  }
  @keyframes ma-blink {
    50% {
      opacity: 0.2;
    }
  }
  @keyframes ma-sway {
    from {
      transform: rotate(22deg) scaleY(0.84);
    }
  }
  @keyframes ma-dripin {
    from {
      opacity: 0;
      transform: translateY(-50px);
    }
  }
  @keyframes ma-drip {
    0% {
      opacity: 0;
      transform: translateY(-14px);
    }
    25% {
      opacity: 1;
      transform: none;
    }
    100% {
      opacity: 0.4;
      transform: translateY(96px);
    }
  }
  @keyframes ma-pool {
    from {
      transform: scale(0.1);
    }
  }
  @keyframes ma-wave {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
    50% {
      opacity: 1;
    }
  }
  @keyframes ma-bolt {
    0%,
    12%,
    24% {
      opacity: 0;
    }
    6%,
    30% {
      opacity: 1;
    }
  }
  @keyframes ma-turn {
    from {
      transform: rotate(-70deg) scale(0.86);
      opacity: 0;
    }
  }
  @keyframes ma-hand {
    from {
      transform: rotate(-330deg);
    }
  }
  @keyframes ma-swing {
    15% {
      transform: rotate(9deg);
    }
    35% {
      transform: rotate(-8deg);
    }
    55% {
      transform: rotate(5deg);
    }
    75% {
      transform: rotate(-2.5deg);
    }
  }
  @keyframes ma-nozzle {
    0%,
    40%,
    80% {
      transform: translateX(-60px);
    }
    20%,
    60% {
      transform: translateX(60px);
    }
  }
  @keyframes ma-shut {
    from {
      transform: none;
    }
  }
  @keyframes ma-inl {
    from {
      opacity: 0;
      transform: translateX(-110px) rotate(-6deg);
    }
  }
  @keyframes ma-inr {
    from {
      opacity: 0;
      transform: translateX(110px) rotate(6deg);
    }
  }
  @keyframes ma-wheel {
    from {
      transform: rotate(-280deg);
    }
  }
  @keyframes ma-nip {
    50% {
      transform: rotate(calc(var(--r) * 0.2));
    }
  }
  @keyframes ma-arm {
    from {
      transform: rotate(-32deg);
    }
  }
  @keyframes ma-float {
    50% {
      transform: translateY(-12px) rotate(-1.5deg);
    }
  }
  @keyframes ma-flut {
    30% {
      transform: skewY(-3deg) scaleX(0.985);
    }
    70% {
      transform: skewY(2.5deg);
    }
  }
  @keyframes ma-lit {
    from {
      transform: scale(0);
    }
  }
  @keyframes ma-flick {
    to {
      transform: scale(1.07, 0.93) skewX(4deg);
    }
  }
`;
