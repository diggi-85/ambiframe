// Weitere große Zeichnungen für Momente (400 × 400), dazu die Bausteine, die mehrere davon brauchen. Regeln wie in moment-art.ts:
// jede Bewegung läuft auf das gezeichnete Bild zu und ruht dann. Klasse „o“ = Fläche mit Umriss.
import { svg, type SVGTemplateResult } from "lit";

export type Motif = { name: string; open?: string; draw: SVGTemplateResult };

export const drops = (n: number, x: number, dx: number, y: number) =>
  Array.from({ length: n }, (_, i) => svg`<path class="ln cold wet dr" style="--i:${(i * 5) % n}" d="M${x + i * dx} ${y + ((i * 37) % 50)}l-7 24"/>`);
export const steam = (x: number, y: number) => [-34, 0, 34].map((d, i) => svg`<path class="ln thin st" style="--i:${i}" d="M${x + d} ${y}q-16-20 0-40t0-40"/>`);
export const cloud = "M112 218q-50 0-50-44t46-46q12-56 74-56 54 0 70 50 66-6 70 48 0 48-52 48z";
/** Flamme mit Fußpunkt x, y */
export const fire = (x: number, y: number, i = 0, k = 1) => svg`<g transform="translate(${x} ${y}) scale(${k})"><path class="a1 fl" style="--i:${i}" d="M0 0q-15-18 0-42 15 24 0 42z"/></g>`;
export const flame = (x: number, y: number, i: number) => svg`<path class="ln" d="M${x} 242V${y + 12}"/>${fire(x, y, i)}`;

/** Tonne mit Mitte x, k = Größe; lid = Klasse des Deckels, der einmal klappt */
export const wheelie = (x: number, k: number, base = 366) => {
  const X = (d: number) => +(x + d * k).toFixed(1);
  const Y = (d: number) => +(base - d * k).toFixed(1);
  const body = `M${X(-92)} ${Y(240)}H${X(92)}L${X(72)} ${Y(18)}H${X(-72)}z`;
  const top = `M${X(-108)} ${Y(268)}H${X(92)}Q${X(110)} ${Y(268)} ${X(110)} ${Y(240)}H${X(-108)}z`;
  return svg`<path class="tone" d=${body}/><path class="ln" d="${body}M${X(-36)} ${Y(206)}L${X(-30)} ${Y(50)}M${x} ${Y(206)}V${Y(50)}M${X(36)} ${Y(206)}L${X(30)} ${Y(50)}"/>
    <g class="lidup"><path class="tone" d=${top}/><path class="ln" d="${top}M${X(-28)} ${Y(268)}V${Y(284)}H${X(28)}V${Y(268)}"/></g><circle class="solid" cx=${X(-58)} cy=${Y(18)} r=${18 * k}/><circle class="solid" cx=${X(58)} cy=${Y(18)} r=${18 * k}/>`;
};
export const sack = (x: number, k: number, base = 366) => {
  const X = (d: number) => +(x + d * k).toFixed(1);
  const Y = (d: number) => +(base - d * k).toFixed(1);
  const bag = `M${X(-26)} ${Y(222)}C${X(-92)} ${Y(186)} ${X(-124)} ${Y(96)} ${X(-108)} ${Y(38)}Q${X(-98)} ${Y(2)} ${x} ${Y(2)}T${X(108)} ${Y(38)}C${X(124)} ${Y(96)} ${X(92)} ${Y(186)} ${X(26)} ${Y(222)}z`;
  return svg`<path class="tone" d=${bag}/><path class="ln" d=${bag}/><path class="tone" d="M${X(-26)} ${Y(222)}L${X(-50)} ${Y(276)}Q${X(-24)} ${Y(262)} ${x} ${Y(276)}T${X(50)} ${Y(276)}L${X(26)} ${Y(222)}z"/>
    <path class="ln" d="M${X(-26)} ${Y(222)}L${X(-50)} ${Y(276)}Q${X(-24)} ${Y(262)} ${x} ${Y(276)}T${X(50)} ${Y(276)}L${X(26)} ${Y(222)}"/><path class="ln wide" d="M${X(-28)} ${Y(222)}H${X(28)}"/>
    <path class="ln thin" d="M${X(-58)} ${Y(158)}Q${X(-40)} ${Y(110)} ${X(-60)} ${Y(52)}M${X(-6)} ${Y(190)}Q${X(10)} ${Y(140)} ${X(-4)} ${Y(84)}M${X(52)} ${Y(168)}Q${X(40)} ${Y(116)} ${X(62)} ${Y(60)}"/>`;
};
/** Was zusammen rausmuss, nebeneinander: jeder Platz Tonne oder Sack, zwei größer als drei */
export const binRow = (n: number, sacks: boolean[] = []) => {
  const [xs, k, base] = n === 2 ? [[108, 292], 0.8, 348] : [[70, 200, 330], 0.56, 310];
  return svg`<path class="ln thin" d="M0 ${base}h400"/><g class="row">${(xs as number[]).map((x, i) => svg`<g class="roll" style="--i:${i};--tone:var(--t${i + 1})">${sacks[i] ? sack(x, k as number, base as number) : wheelie(x, k as number, base as number)}</g>`)}</g>`;
};

export const ground = svg`<path class="ln thin" d="M20 366h360"/>`;
export const grass = svg`<path class="good" d="M16 372q6-30 14-34 2 18 8 26 6-32 18-40 0 24 8 40 8-26 20-34 0 20 6 34 10-34 22-42-2 24 6 42 10-24 20-30-2 18 4 30 12-34 24-40-4 22 4 40 10-24 22-30-4 18 2 30 14-32 26-38-4 22 2 38 12-26 22-32-2 18 4 32 12-32 24-38-4 22 4 38 10-24 22-30-2 18 4 30 10-20 20-24 0 14 4 32z"/>`;
/** Etwas an Ort und Stelle: verschoben, gedreht, skaliert */
export const at = (x: number, y: number, r: number, inner: unknown, k = 1) => svg`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${inner}</g>`;
export const later = (i: number, inner: unknown, cls = "up") => svg`<g class=${cls} style="--i:${i}">${inner}</g>`;
export const dots = (list: number[][], cls = "a1 star", from = 0) => list.map(([x, y, r], i) => svg`<circle class=${cls} style="--i:${from + i}" cx=${x} cy=${y} r=${r}/>`);
export const spark = (x: number, y: number, k: number, i: number) => at(x, y, 0, svg`<path class="a1 star" style="--i:${i}" d="M0-22q3 19 22 22-19 3-22 22-3-19-22-22 19-3 22-22z"/>`, k);
export const starPath = "M0-30l9 19 21 3-15 15 4 21-19-10-19 10 4-21-15-15 21-3z";
export const wheel = (x: number, y: number, r: number, spokes = 6) =>
  at(x, y, 0, svg`<g class="wheel"><circle class="body" r=${r}/>${Array.from({ length: spokes / 2 }, (_, i) => svg`<path class="ln thin" transform="rotate(${(i * 360) / spokes})" d="M${-r} 0H${r}"/>`)}<circle class="solid" r=${r * 0.2}/></g>`);
const flower = (x: number, y: number, k: number, cls: string, i: number) =>
  at(x, y, 0, svg`<g class="pop" style="--i:${i}">${[0, 72, 144, 216, 288].map((r) => svg`<ellipse class="${cls} o" transform="rotate(${r})" cx="0" cy="-22" rx="15" ry="20"/>`)}<circle class="plate" r="11"/></g>`, k);
export const apple = svg`<path class="a1 o" d="M0 40c-32 0-48-24-44-50 4-22 28-26 44-15 16-11 40-7 44 15 4 26-12 50-44 50z"/><path class="ln" d="M0-24q1-16 12-24"/><path class="good" d="M4-34q18-20 34-6-14 18-34 6z"/>`;

/** Tonne mit offenem Deckel, aus der herausschaut, was hineingehört */
const fullBin = (id: string, inside: unknown) => svg`${ground}<g transform="translate(20 62) scale(.83)"><g class="flap"><path class="tone o" d="M92 98h200q18 0 18 28H92z"/></g><clipPath id="mc-${id}"><path d="M60-80h280v200H60z"/></clipPath><g clip-path="url(#mc-${id})">${inside}</g>
  <path class="tone o" d="M108 130h184l-20 218H128z"/><path class="ln" d="M164 166l6 150M200 166v150M236 166l-6 150"/><path class="tone o" d="M96 118h208v18H96z"/><circle class="solid" cx="142" cy="348" r="18"/><circle class="solid" cx="258" cy="348" r="18"/></g>`;

const burst = (x: number, y: number, r: number, n: number, i: number) =>
  at(x, y, 0, svg`<g class="pop" style="--i:${i}">${Array.from({ length: n }, (_, j) => svg`<g transform="rotate(${(j * 360) / n})"><path class="ln ${j % 2 ? "ac" : ""}" d="M0 ${-r * 0.34}V${-r * (j % 2 ? 0.78 : 0.92)}"/><circle class=${j % 2 ? "a1" : "a2"} cy=${-r * (j % 2 ? 0.94 : 1.1)} r=${j % 2 ? 6 : 5}/></g>`)}</g>`);
const crown = (x: number, y: number, k: number, cls: string, i: number) =>
  at(x, y, 0, svg`<g class="up" style="--i:${i}"><path class="${cls} o" d="M-58 0l-14-78 36 30 36-54 36 54 36-30-14 78z"/><path class="plate" d="M-62-4H62v22H-62z"/>${[[-72, -84], [0, -110], [72, -84]].map(([a, b]) => svg`<circle class="a1 o" cx=${a} cy=${b} r="9"/>`)}<circle class="a1" cx="-30" cy="7" r="5"/><circle class="a1" cx="0" cy="7" r="5"/><circle class="a1" cx="30" cy="7" r="5"/></g>`, k);
const egg = (x: number, y: number, k: number, r: number, cls: string, line: string, i: number) =>
  at(x, y, r, svg`<g class="up" style="--i:${i}"><path class="${cls} o" d="M0-72c34 0 56 48 56 82a56 56 0 0 1-112 0c0-34 22-82 56-82z"/><path class="ln" d=${line}/></g>`, k);
const pretzel = "M-30 40C-16 8 16 0 28-22 42-54 76-34 66 4 58 36 30 46 0 46-30 46-58 36-66 4-76-34-42-54-28-22-16 0 16 8 30 40";
const flute = svg`<path class="body" d="M-34-120h68l-9 104q-5 40-25 40t-25-40z"/><path class="a1" d="M-29-82h58l-6 64q-5 36-23 36t-23-36z"/><path class="ln" d="M0 24v98M-38 122h76"/>`;

/** Adventskranz, n Kerzen brennen */
const wreath = (n: number) => svg`${n ? svg`<ellipse class="a2 gl" cx="200" cy="150" rx="170" ry="110" opacity=".5"/>` : ""}
  ${[[134, 262], [266, 262], [84, 288], [316, 288]].map(([x, y]) => [x, y]).map(([x, y], j) => {
    const lit = [2, 0, 1, 3].indexOf(j) < n;
    return svg`<path class="a1 o" d="M${x - 17} ${y}v-112q17 12 34 0v112z"/><path class="ln" d="M${x} ${y - 107}v-12"/>${lit ? fire(x, y - 117, [2, 0, 1, 3].indexOf(j) * 2, 1.15) : ""}`;
  })}
  <path class="good" fill-rule="evenodd" d="M30 296q0-52 170-52t170 52q0 66-170 66T30 296zm76-4q0 24 94 24t94-24q0-18-94-18t-94 18z"/>
  <path class="ln thin" d="M52 288l22 18M48 312l28 6M86 334l16-20M126 348l6-24M168 354l-2-24M232 354l2-24M274 348l-6-24M314 334l-16-20M352 312l-28 6M348 288l-22 18"/>${dots([[70, 324, 8], [330, 324, 8], [146, 340, 8], [254, 340, 8]], "a1 o", 2)}
  <path class="a1 o" d="M200 334l-42-20q-10 24 0 42zM200 334l42-20q10 24 0 42z"/><circle class="a1 o" cx="200" cy="335" r="11"/>`;

export const FESTIVE: Record<string, Motif> = {
  /* ───────── Müll ───────── */
  binbio: {
    name: "Biotonne",
    draw: fullBin("binbio", svg`${at(146, 148, -20, later(6, svg`<path class="good" d="M0 0q-38-44 0-104 38 60 0 104zM0 0v-74"/>`))}${at(254, 152, 20, later(9, svg`<path class="a2 o" d="M-20-66q20-12 40 0L4 30h-8z"/><path class="ln" d="M-12-40h14M-4-16h12"/><path class="ln wet" d="M0-70v-34M-4-70l-16-26M4-70l16-26"/>`))}${at(200, 106, 6, later(7, apple))}`),
  },
  binpaper: {
    name: "Papiertonne",
    draw: fullBin("binpaper", svg`${at(146, 160, -13, later(6, svg`<path class="plate" d="M-34-116h68v130h-68z"/><path class="ln thin" d="M-20-94h40M-20-76h40M-20-58h26"/>`))}${at(258, 160, 14, later(8, svg`<path class="a2 o" d="M-36-90h72V20h-72z"/><path class="ln" d="M-36-90l14-24h72l-14 24M0-90v34"/>`))}${at(202, 160, 2, later(7, svg`<path class="body" d="M-36-134h72V10h-72z"/><path class="a1" d="M-24-120h48v28h-48z"/><path class="ln thin" d="M-24-78h20M-24-64h20M4-78h20M4-64h20"/>`))}`),
  },
  binpack: {
    name: "Gelbe Tonne",
    draw: fullBin("binpack", svg`${at(146, 156, -12, later(6, svg`<path class="body" d="M-30-84l12-28h36l12 28V20h-60z"/><path class="ln" d="M-30-84h60M-18-112v-10h36v10"/><path class="a1" d="M-28-62h56v26h-56z"/>`))}${at(258, 156, 12, later(8, svg`<path class="plate" d="M-28-84h56V20h-56z"/><ellipse class="body" cy="-84" rx="28" ry="9"/><path class="ln" d="M-28-56h56M-6-86q10-8 14 2"/>`))}${at(202, 152, 3, later(7, svg`<path class="cool o" d="M-11-140h22v20q0 12 11 22 8 9 8 24V20h-60v-94q0-15 8-24 11-10 11-22z"/><path class="a1 o" d="M-13-154h26v16h-26z"/><path class="ln thin" d="M-30-50h60M-30-20h60"/>`))}`),
  },
  binrest: {
    name: "Restmülltonne",
    draw: fullBin("binrest", svg`${at(232, 160, 8, later(8, svg`<path class="mu o" d="M-14-66C-52-50-66-16-60 20H60C66-16 52-50 14-66z"/><path class="mu o" d="M-14-66l-14-30q14 8 28 0 14 8 28 0L14-66z"/><path class="ln" d="M-16-66h32M-26-40q8 20-2 44M18-44q-4 22 8 46"/>`))}${at(152, 160, -10, later(6, svg`<path class="solid o" d="M-14-70C-48-54-58-16-54 20H50C54-16 44-54 12-70z"/><path class="solid o" d="M-14-70l-12-28q12 8 24 0 12 8 24 0L12-70z"/>`))}`),
  },
  wastetree: {
    name: "Weihnachtsbaum-Abholung",
    draw: svg`${ground}${[[60, 96], [128, 60], [214, 104], [292, 62], [346, 118], [40, 170], [330, 186]].map(([x, y], i) => svg`<path class="ln thin st" style="--i:${i % 3}" d="M${x - 8} ${y}h16M${x} ${y - 8}v16"/>`)}
      <g class="drop">${at(322, 274, -90, svg`<path class="body" d="M-12-30h24v52h-24z"/><path class="good" d="M0-262l52 78h-26l46 64h-28l48 92H-92l48-92h-28l46-64h-26z"/><path class="ln thin" d="M-40-52l18-20M30-54l-14-22M-22-140l14-18M24-138l-12-20M2-206l-8-18M-4-88l8-18"/>`)}</g>
      ${[[92, 356, 30], [142, 360, -20], [206, 357, 12], [262, 361, -34], [312, 358, 24], [352, 361, -8]].map(([x, y, r], i) => at(x, y, r, svg`<path class="ln thin dripin" style="--i:${4 + i}" d="M-7 0h14"/>`))}${at(66, 330, 18, svg`<path class="a1 star" style="--i:10" d=${starPath}/>`, 0.8)}`,
  },
  hazard: {
    name: "Schadstoffe",
    draw: svg`${ground}<g class="drop"><path class="body" d="M56 366V168l44-46h112q14 0 14 14v230z"/><path class="ln" d="M150 122V94h48v28M100 122v34q0 12-12 12H56"/>${at(141, 262, 45, svg`<path class="plate" d="M-46-46h92v92h-92z"/><path class="ln wide" style="stroke:var(--af-alert)" d="M-46-46h92v92h-92z"/>`)}<path class="ln wide" d="M141 232v34"/><circle class="solid low" cx="141" cy="288" r="6"/></g>
      <g class="drop" style="animation-delay:.6s"><path class="body" d="M252 262h104v104H252z"/><ellipse class="a1 o" cx="304" cy="262" rx="52" ry="15"/><path class="a1" d="M268 268h20v44q-10 12-20 0zM296 274h14v24q-7 8-14 0z"/><path class="ln" d="M252 262q52-96 104 0"/></g>`,
  },
  ewaste: {
    name: "Elektroschrott",
    draw: svg`${ground}<g class="drop"><path class="ln" d="M168 146L108 72M168 146l56-84"/><circle class="a1" cx="108" cy="72" r="8"/><circle class="a1" cx="224" cy="62" r="8"/><rect class="body" x="44" y="146" width="250" height="196" rx="24"/><path class="ln wide" d="M88 342v20M250 342v20"/><rect class="a2 o" x="66" y="170" width="158" height="148" rx="22"/><circle class="ln" cx="258" cy="200" r="15"/><circle class="ln" cx="258" cy="244" r="15"/><path class="ln thin" d="M246 280h24M246 294h24M246 308h24"/></g>
      <path class="ln run" style="--i:7" pathLength="1" d="M92 184l36 40-14 18 46 24-10 36"/><path class="ln wet run slow" style="--i:3" pathLength="1" d="M294 316q50 0 46-52t-6-74"/><path class="body" d="M314 190v-34h40v34q0 16-20 16t-20-16z"/><path class="ln wide" d="M324 156v-24M344 156v-24"/>`,
  },
  clothes: {
    name: "Altkleider",
    draw: svg`${ground}<clipPath id="mc-cloth"><path d="M0 0h400v214H0z"/></clipPath><g clip-path="url(#mc-cloth)"><g class="post"><path class="a1 o" d="M150 34q50 34 100 0l58 30 26 60-46 22-20-26v120H132V120l-20 26-46-22 26-60z"/><path class="ln" d="M150 34q50 56 100 0M172 134h28v30h-28z"/></g></g>
      <path class="body" d="M54 208h292l-14 158H68z"/><path class="ln" d="M54 208h292v24H54z"/><path class="a2 o" d="M120 262h160v56H120z"/><path class="ln wide" d="M176 290h48"/>`,
  },
  recycle: {
    name: "Wertstoffe",
    draw: svg`${[0, 120, 240].map((r, i) => svg`<g transform="rotate(${r} 200 222)"><path class="ln ac fat run" style="--i:${i * 3}" pathLength="1" d="M178 86q22-38 44 0l56 97"/><path class="a1 star" style="--i:${i * 3 + 4}" d="M300 222l-54-22 58-34z"/></g>`)}`,
  },

  /* ───────── Feste und Feiertage ───────── */
  fireworks: {
    name: "Feuerwerk",
    draw: svg`<path class="ln thin run" pathLength="1" d="M200 372Q206 300 200 236"/><path class="ln thin run" style="--i:3" pathLength="1" d="M132 372Q118 320 98 280"/><path class="ln thin run" style="--i:5" pathLength="1" d="M268 372Q286 330 306 296"/>
      ${burst(200, 122, 96, 16, 5)}${burst(92, 226, 56, 12, 8)}${burst(312, 238, 60, 12, 10)}${spark(58, 92, 0.7, 12)}${spark(344, 100, 0.9, 13)}${spark(202, 300, 0.6, 14)}`,
  },
  cheers: {
    name: "Anstoßen",
    draw: svg`<g class="inl">${at(122, 232, 17, flute, 1.12)}</g><g class="inr">${at(278, 232, -17, flute, 1.12)}</g>${[-40, -14, 14, 40].map((r, i) => svg`<path class="ln ac wide run" style="--i:${8 + i}" pathLength="1" transform="rotate(${r} 200 110)" d="M200 66V34"/>`)}${dots([[126, 236, 5], [138, 200, 4], [274, 220, 5], [262, 188, 4], [280, 254, 4]], "plate star", 8)}`,
  },
  kings: {
    name: "Drei Könige",
    draw: svg`${at(200, 92, 0, svg`<path class="a1 rise" d=${starPath}/>`, 1.9)}${[30, 62, 118, 150, 210, 242, 298, 330].map((r, i) => svg`<path class="ln thin run" style="--i:${i % 4}" pathLength="1" transform="rotate(${r} 200 92)" d="M200 20V0"/>`)}
      ${crown(86, 326, 0.86, "a2", 3)}${crown(314, 326, 0.86, "a2", 5)}${crown(200, 344, 1.14, "body", 7)}<path class="ln thin" d="M20 366h360"/>`,
  },
  mask: {
    name: "Karneval",
    draw: svg`${[[-34, "a2"], [-12, "body"], [12, "a1"], [34, "a2"]].map(([r, c], i) => svg`<g transform="translate(200 176) rotate(${r})"><g class="up" style="--i:${i + 2}"><path class="${c} o" d="M0 0q-40-66 0-150 40 84 0 150z"/><path class="ln thin" d="M0-8v-106"/></g></g>`)}
      <g class="drop"><path class="a1 o" d="M44 162q80 38 156 14 76 24 156-14 14 138-80 150-52 4-76-46-24 50-76 46-94-12-80-150z"/><path class="night o" d="M92 218q40-32 82 10-46 28-82-10zM308 218q-40-32-82 10 46 28 82-10z"/></g>
      <path class="ln ac run slow" pathLength="1" d="M40 340q18-34 36 0t36 0 36 0 36 0"/>${dots([[56, 96, 8], [96, 50, 6], [330, 74, 8], [352, 132, 6], [248, 350, 7], [300, 334, 9], [346, 356, 6]], "a1 star", 5)}${[[36, 134, 30], [300, 36, -24], [272, 372, 14]].map(([x, y, r], i) => at(x, y, r, svg`<path class="mu star" style="--i:${6 + i}" d="M-8-5h16V5H-8z"/>`))}`,
  },
  easter: {
    name: "Ostern",
    draw: svg`<g class="rise">${at(164, 128, -9, svg`<ellipse class="body" rx="25" ry="78"/><ellipse class="a2" cy="8" rx="11" ry="54"/>`)}${at(236, 128, 9, svg`<ellipse class="body" rx="25" ry="78"/><ellipse class="a2" cy="8" rx="11" ry="54"/>`)}<path class="body" d="M124 262q0-76 76-76t76 76q0 70-76 70t-76-70z"/><circle class="solid" cx="174" cy="244" r="7"/><circle class="solid" cx="226" cy="244" r="7"/><path class="plate" d="M188 288h24v22q0 6-6 6h-12q-6 0-6-6z"/><path class="ln" d="M200 276v12M200 288v26M172 284q14 12 28-2 14 14 28 2"/><path class="a1 o" d="M186 262h28l-14 15z"/><path class="ln thin" d="M158 268l-46-8M158 278l-44 6M242 268l46-8M242 278l44 6"/></g>
      ${egg(82, 306, 0.78, -10, "a1", "M-50-6l17 16 17-16 16 16 16-16 17 16 17-16M-54 28H54", 5)}${egg(318, 306, 0.78, 10, "a2", "M-48-16q24 18 48 0t48 0M-56 14q28 18 56 0t56 0", 7)}
      ${grass}`,
  },
  candle: {
    name: "Kerze",
    draw: svg`<circle class="a2 gl" cx="200" cy="106" r="102" opacity=".55"/><path class="body" d="M148 182q0-14 14-14h76q14 0 14 14v162H148z"/><path class="plate" d="M148 182q0-14 14-14h76q14 0 14 14v44q-9 16-18 0v-14q-10-14-20 0v40q-9 14-18 0v-44q-10-12-20 0v18q-14 18-28-4z"/><path class="ln" d="M200 168v-24"/>${fire(200, 146, 0, 2.1)}<path class="a1 o" d="M96 344h208q-6 26-44 26H140q-38 0-44-26z"/><path class="ln wide" d="M304 344q44 0 30-26-14-14-26 0"/>`,
  },
  maypole: {
    name: "Maibaum",
    draw: svg`${ground}<path class="body" d="M193 60h14v306h-14z"/><path class="ln ac" d="M193 340l14-16M193 300l14-16M193 260l14-16M193 220l14-16M193 180l14-16"/><path class="good" d="M200 6l26 40h-12l20 30h-68l20-30h-12z"/>
      <g class="swing" style="transform-origin:200px 96px"><path class="ln" d="M200 92l-88 40M200 92l88 40M200 92v36"/><path class="good" fill-rule="evenodd" d="M100 136q0-24 100-24t100 24-100 24-100-24zm26 0q0 10 74 10t74-10-74-10-74 10z"/>${[110, 146, 200, 254, 290].map((x, i) => svg`<path class="ln ${i % 2 ? "" : "ac"} wide run" style="--i:${i * 2}" pathLength="1" d="M${x} ${i % 4 ? 158 : 146}q${i < 2 ? -26 : i > 2 ? 26 : 12} 50 ${i < 2 ? -8 : i > 2 ? 8 : 0} ${i === 2 ? 70 : 104}"/>`)}</g>
      ${[[56, 366], [340, 366], [108, 366]].map(([x, y], i) => svg`<path class="ln" d="M${x} ${y}v-28"/>${flower(x, y - 40, 0.55, i % 2 ? "a2" : "a1", 7 + i)}`)}`,
  },
  bouquet: {
    name: "Blumenstrauß",
    draw: svg`${[[-46, 108], [-24, 74], [0, 60], [24, 74], [46, 108]].map(([r]) => svg`<path class="ln" transform="rotate(${r} 200 300)" d="M200 270V150"/>`)}${at(96, 196, -58, later(1, svg`<path class="good" d="M0 0q-30-34 0-84 30 50 0 84zM0 0v-58"/>`))}${at(304, 196, 58, later(2, svg`<path class="good" d="M0 0q-30-34 0-84 30 50 0 84zM0 0v-58"/>`))}
      ${flower(110, 156, 1.05, "a2", 3)}${flower(290, 156, 1.05, "a2", 5)}${flower(154, 92, 1.1, "a1", 4)}${flower(246, 92, 1.1, "a1", 6)}${flower(200, 160, 1.3, "body", 8)}
      <path class="body" d="M104 212q96 44 192 0l-64 154h-64z"/><path class="ln thin" d="M150 232l32 120M250 232l-32 120M200 236v116"/><path class="a1 o" d="M200 300l-46-20q-10 26 0 46zM200 300l46-20q10 26 0 46z"/><circle class="a1 o" cx="200" cy="302" r="12"/>`,
  },
  dove: {
    name: "Friedenstaube",
    draw: svg`<g class="float"><path class="body" d="M36 236q72 8 104-40-40-56-32-120 96 24 128 104 16-48 64-40l32 24-32 8q8 104-88 136-56 16-96 0l-48 40q0-56 24-80-40 0-56-32z"/><path class="ln thin" d="M124 100q60 30 82 84M126 134q44 22 62 58"/><circle class="solid" cx="296" cy="164" r="6"/></g>
      <path class="ln run" style="--i:4" pathLength="1" d="M330 166q36 10 52 54"/>${[[346, 172, 60], [360, 186, -10], [370, 204, 80], [380, 220, 12]].map(([x, y, r], i) => at(x, y, r, later(7 + i, svg`<path class="good" d="M0 0q-12-14 0-34 12 20 0 34z"/>`)))}`,
  },
  wagon: {
    name: "Bollerwagen",
    draw: svg`${ground}<g class="roll"><path class="ln wide" d="M84 262L30 150M14 160l34-18"/>${[[132, 0], [176, 1], [220, 0]].map(([x, c]) => svg`<path class="${c ? "good" : "a1 o"}" d="M${x - 9} 118h18v22q0 10 8 18 5 7 5 16v44h-44v-44q0-9 5-16 8-8 8-18z"/><path class="plate" d="M${x - 11} 106h22v14h-22z"/>`)}<path class="a2 o" d="M258 160q38-18 60 14l-8 44h-52z"/><path class="ln" d="M270 186h40"/>
      <path class="body" d="M72 212h272l-20 86H92z"/><path class="ln" d="M77 238h262M84 268h248M140 212l8 86M208 212v86M276 212l-8 86"/>${wheel(132, 328, 37)}${wheel(286, 328, 37)}</g>`,
  },
  flag: {
    name: "Flagge",
    draw: svg`${ground}<path class="ln wide" d="M92 366V48"/><circle class="a1 o" cx="92" cy="38" r="12"/><g class="flut"><path class="a1" d="M98 62q56-30 112 0t112 0v54q-56 30-112 0t-112 0z"/><path class="plate" d="M98 116q56-30 112 0t112 0v54q-56 30-112 0t-112 0z"/><path class="a2" d="M98 170q56-30 112 0t112 0v54q-56 30-112 0t-112 0z"/><path class="ln" d="M98 62q56-30 112 0t112 0v162q-56 30-112 0t-112 0z"/></g>`,
  },
  berlin: {
    name: "Brandenburger Tor",
    draw: svg`${ground}<path class="a2 gl" d="M60 350h280V170H60z"/>${[62, 114, 166, 218, 270, 322].map((x, i) => later(i, svg`<path class="body" d="M${x - 11} 350V182h22v168z"/><path class="ln thin" d="M${x - 4} 340V192M${x + 4} 340V192"/><path class="plate" d="M${x - 16} 172h32v11h-32zM${x - 16} 340h32v12h-32z"/>`))}
      <g class="drop"><path class="body" d="M36 132h328v42H36z"/><path class="ln thin" d="M36 146h328"/><path class="body" d="M76 100h248v32H76z"/><path class="body" d="M146 78h108v22H146z"/>${[160, 178, 196].map((x) => svg`<path class="solid" d="M${x - 9} 78V60q0-14 13-16l6 7-7 5 3 22h-5l-2-10-3 10z"/>`)}<path class="solid" d="M212 78v-14h30l-4 14z"/><path class="ln" d="M226 62V34M226 44l-14 12M226 44l12 8M218 34h16"/><circle class="a1" cx="226" cy="26" r="7"/></g><path class="body" d="M20 352h360v14H20z"/>`,
  },
  pumpkin: {
    name: "Halloween",
    draw: svg`<path class="good" d="M186 110q-6-46 28-66l22 14q-26 18-18 52z"/><g class="drop"><ellipse class="a2 o" cx="106" cy="232" rx="70" ry="110"/><ellipse class="a2 o" cx="294" cy="232" rx="70" ry="110"/><ellipse class="a2 o" cx="152" cy="232" rx="66" ry="124"/><ellipse class="a2 o" cx="248" cy="232" rx="66" ry="124"/><ellipse class="a2 o" cx="200" cy="232" rx="58" ry="128"/></g>
      <g class="gl"><path class="a1 o" d="M104 206l32-50 34 50zM296 206l-32-50-34 50zM186 240l14-26 14 26z"/><path class="a1 o" d="M84 256q22 14 40 10l8 18 20-10 14 20 34-8 34 8 14-20 20 10 8-18q18 4 40-10-20 76-116 76T84 256z"/></g>`,
  },
  lantern: {
    name: "Laterne",
    draw: svg`<circle class="a2 gl" cx="170" cy="232" r="146" opacity=".5"/><path class="ln wide" d="M170 104L372 40"/><g class="swing" style="transform-origin:170px 104px"><path class="ln" d="M170 104v28"/><circle class="a1" cx="170" cy="236" r="92"/><path class="ln" d="M170 144q-124 92 0 184 124-92 0-184zM170 144v184"/><circle class="ln" cx="170" cy="236" r="92"/><path class="body" d="M132 130h76v20h-76zM136 324h68v18h-68z"/><path class="ln" d="M150 342v28M170 342v36M190 342v28"/></g>${spark(318, 128, 0.9, 5)}${spark(350, 214, 0.6, 7)}${spark(44, 72, 0.8, 6)}${spark(300, 330, 0.6, 9)}`,
  },
  boot: {
    name: "Nikolausstiefel",
    draw: svg`${ground}${at(156, 112, -14, later(5, svg`<path class="ln wide" d="M0 0v-62q0-24 22-24t22 24"/><path class="ln ac wide" d="M0-22v-22M12-84q10-6 20 0"/>`))}${at(214, 92, 0, later(7, apple), 0.8)}${at(262, 116, 12, later(6, svg`<path class="good" d="M0 0q-24-28 0-72 24 44 0 72zM0 0q-34-4-44-38 34 2 44 38zM0 0q34-4 44-38-34 2-44 38z"/>`))}
      <g class="drop"><path class="a1 o" d="M134 128h150v110q0 24 24 30l34 10q34 10 34 46v42H134z"/><path class="solid" d="M134 346h242v20H134z"/><path class="ln thin" d="M284 214q-18 8-36 4M286 240q-18 10-38 4"/><path class="plate" d="M118 108q0-18 18-18h146q18 0 18 18v22q0 18-18 18H136q-18 0-18-18z"/></g>${dots([[60, 338, 11], [90, 352, 11], [40, 356, 10]], "mu star", 9)}`,
  },
  advent1: { name: "1. Advent", draw: wreath(1) },
  advent2: { name: "2. Advent", draw: wreath(2) },
  advent3: { name: "3. Advent", draw: wreath(3) },
  advent4: { name: "4. Advent", draw: wreath(4) },
  gift: {
    name: "Geschenk",
    draw: svg`<path class="body" d="M78 192h244v174H78z"/><path class="a1 o" d="M178 192h44v174h-44z"/><g class="drop"><path class="a2 o" d="M58 142h284v52H58z"/><path class="a1 o" d="M178 142h44v52h-44z"/><path class="a1 o" d="M200 142q-20-84-76-80-44 6-28 44 18 34 104 36zM200 142q20-84 76-80 44 6 28 44-18 34-104 36z"/><path class="ln" d="M200 142q-30-40-66-46M200 142q30-40 66-46"/><circle class="a1 o" cx="200" cy="138" r="16"/></g>${spark(48, 96, 0.8, 8)}${spark(352, 88, 1, 10)}`,
  },
  harvest: {
    name: "Erntedank",
    draw: svg`${ground}${[-40, -27, -13, 0, 13, 27, 40].map((r, i) => at(176, 330, r, later(i % 4, svg`<path class="ln" d="M0 0V-206"/>${[0, 1, 2, 3].map((j) => svg`<ellipse class="a1 o" cx="-10" cy=${-214 - j * 19} rx="7" ry="13" transform="rotate(-20 -10 ${-214 - j * 19})"/><ellipse class="a1 o" cx="10" cy=${-214 - j * 19} rx="7" ry="13" transform="rotate(20 10 ${-214 - j * 19})"/>`)}<ellipse class="a1 o" cy="-296" rx="7" ry="13"/>`), 0.94))}
      <path class="a2 o" d="M138 246q38 18 76 0l6 26q-44 20-88 0z"/><path class="body" d="M132 366l12-88q32 12 64 0l12 88z"/><path class="ln thin" d="M160 290l-6 70M176 292v70M192 290l6 70"/>
      <g class="drop"><ellipse class="a2 o" cx="276" cy="322" rx="34" ry="44"/><ellipse class="a2 o" cx="338" cy="322" rx="34" ry="44"/><ellipse class="a2 o" cx="307" cy="322" rx="32" ry="46"/><path class="good" d="M300 278q-2-22 12-30l12 8q-10 8-8 22z"/></g>${at(66, 332, 0, later(8, apple), 0.8)}`,
  },
  beer: {
    name: "Oktoberfest",
    draw: svg`${ground}<path class="ln wide" d="M224 178h32q34 0 34 34v70q0 34-34 34h-32"/><path class="body" d="M66 138h160v228H66z"/><clipPath id="mc-beer"><path d="M72 144h148v216H72z"/></clipPath><g clip-path="url(#mc-beer)"><rect class="a1 fill" x="66" y="150" width="160" height="220"/></g><path class="ln" d="M100 190v136M146 190v136M192 190v136"/>
      <g class="rise"><path class="plate" d="M58 150q-22-34 16-46 10-40 50-28 26-28 56-2 46-6 44 36 22 18 4 40-14 14-28 0-14 18-30 0-14 16-30 0-14 16-32 0-20 16-50 0z"/></g>
      ${at(318, 304, 0, svg`<g class="up" style="--i:9"><path class="ln fat" style="--w:21" d=${pretzel}/><path class="ln fat ac" style="--w:15" d=${pretzel}/>${[[-50, 24], [-22, 42], [10, 45], [42, 32], [-58, -14], [58, -12]].map(([x, y]) => svg`<circle class="plate" cx=${x} cy=${y} r="2.5"/>`)}</g>`, 0.96)}`,
  },
  cone: {
    name: "Einschulung",
    draw: svg`${at(152, 88, -16, later(6, svg`<path class="ln fat ac" style="--w:10" d="M0 40v-90"/><path class="body" d="M-6-50h12l-6-20z"/>`))}${at(248, 88, 14, later(7, svg`<path class="body" d="M-14 40h28v-100h-28z"/><path class="ln thin" d="M-14-44h12M-14-28h8M-14-12h12M-14 4h8"/>`))}
      <g class="drop"><path class="plate" d="M104 138q-26-52 14-64 6 22 24 24 4-34 30-40 6 26 28 30 22-4 28-30 26 6 30 40 18-2 24-24 40 12 14 64z"/><path class="a2 o" d="M104 136h192l-96 232z"/><clipPath id="mc-cone"><path d="M104 136h192l-96 232z"/></clipPath><g clip-path="url(#mc-cone)"><path class="a1" d="M90 196l220-46v34L90 230zM90 276l220-46v34L90 310z"/></g><path class="ln" d="M104 136h192l-96 232z"/><path class="a1 o" d="M200 138l-50-22q-12 24 0 46zM200 138l50-22q12 24 0 46z"/><circle class="a1 o" cx="200" cy="139" r="12"/></g>${spark(62, 214, 0.9, 9)}${spark(330, 246, 1, 10)}${spark(82, 320, 0.6, 11)}`,
  },
  rings: {
    name: "Hochzeit",
    draw: svg`<g class="inl"><circle class="ln fat ac" style="--w:20" cx="146" cy="244" r="86"/><circle class="ln" cx="146" cy="244" r="97"/><circle class="ln" cx="146" cy="244" r="75"/></g><g class="inr"><circle class="ln fat ac" style="--w:20" cx="254" cy="244" r="86"/><circle class="ln" cx="254" cy="244" r="97"/><circle class="ln" cx="254" cy="244" r="75"/>
      <path class="body" d="M254 148l-42-46 18-28h48l18 28z"/><path class="ln" d="M212 102h84M238 102l16 46 16-46-16-28z"/></g>${spark(330, 82, 0.9, 9)}${spark(180, 62, 0.7, 10)}`,
  },
  pram: {
    name: "Baby",
    draw: svg`${ground}<g class="roll"><path class="ln wide" d="M312 196l44-56h20"/><path class="a2 o" d="M190 196V72a122 122 0 0 0-122 124z"/><path class="ln" d="M190 196L104 110M190 196l-34-118"/><path class="body" d="M68 196h246q0 100-100 100h-46q-100 0-100-100z"/><path class="a1 o" d="M190 216c-9-14-32-8-28 10 4 15 28 28 28 28s24-13 28-28c4-18-19-24-28-10z"/><path class="ln" d="M130 288l-16 30M252 288l16 30"/>${wheel(118, 328, 36)}${wheel(268, 328, 36)}</g>`,
  },
  crescent: {
    name: "Ramadan und Zuckerfest",
    draw: svg`<path class="a1 rise" d="M206 330A140 140 0 1 1 232 64a112 112 0 1 0-26 266z"/>${at(196, 158, 0, svg`<path class="a1 star" style="--i:4" d=${starPath}/>`, 1.1)}<g class="swing" style="transform-origin:306px 20px"><path class="ln" d="M306 20v88"/><path class="body" d="M306 108l34 40h-68z"/><path class="a2 o" d="M268 148h76l14 40-14 74h-76l-14-74z"/><path class="ln" d="M306 148v114M288 148l-8 40 8 74M324 148l8 40-8 74M254 188h104"/><path class="body" d="M264 262h84v16h-84z"/><path class="ln" d="M306 278v26"/><circle class="a1" cx="306" cy="312" r="8"/></g>${spark(262, 344, 0.6, 7)}`,
  },
  menorah: {
    name: "Chanukka",
    draw: svg`${[128, 96, 64, 32].map((r, i) => svg`<path class="ln wide run" style="--i:${i}" pathLength="1" d="M${200 - r} 172a${r} ${r} 0 0 0 ${2 * r} 0"/>`)}<path class="ln wide" d="M200 150v196"/><path class="a1 o" d="M144 346h112l14 22H130z"/>${[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => svg`<path class="a2 o" d="M${200 + i * 32 - 8} ${i ? 172 : 146}v-46h16v46z"/>${fire(200 + i * 32, (i ? 172 : 146) - 50, Math.abs(i), 0.86)}`)}`,
  },
  clover: {
    name: "Kleeblatt",
    draw: svg`<path class="ln wide run" pathLength="1" d="M200 196q8 100 72 164"/>${[45, 135, 225, 315].map((r, i) => at(200, 186, r, svg`<g class="pop" style="--i:${i * 2 + 2};transform-origin:50% 100%"><path class="good" d="M0-6C-76-46-92-104-56-128-26-146-4-126 0-104 4-126 26-146 56-128 92-104 76-46 0-6z"/><path class="ln thin" d="M0-14v-66"/></g>`))}`,
  },
  trophy: {
    name: "Pokal",
    draw: svg`<path class="ln wide" d="M118 104H62q0 92 74 100M282 104h56q0 92-74 100"/><g class="rise"><path class="a1 o" d="M112 60h176v82q0 100-88 116-88-16-88-116z"/><path class="plate" d="M98 46h204v24H98z"/></g>${at(200, 152, 0, svg`<path class="plate star" style="--i:5" d=${starPath}/>`, 1.25)}<path class="body" d="M184 256h32v46h-32z"/><path class="body" d="M140 302h120v28H140z"/><path class="a2 o" d="M118 330h164v36H118z"/>${dots([[42, 60, 7], [72, 26, 5], [330, 30, 7], [364, 74, 5], [40, 236, 5], [356, 232, 7]], "a1 star", 7)}`,
  },
  clockshift: {
    name: "Zeitumstellung",
    draw: svg`<circle class="body" cx="200" cy="216" r="118"/>${Array.from({ length: 12 }, (_, i) => svg`<path class="ln ${i % 3 ? "thin" : ""}" transform="rotate(${i * 30} 200 216)" d="M200 112v${i % 3 ? 10 : 18}"/>`)}<path class="ln wide" d="M200 216v-62"/><g class="hand" style="transform-origin:200px 216px"><path class="ln ac wide" d="M200 216l66 38"/></g><circle class="solid" cx="200" cy="216" r="9"/><path class="ln ac fat run slow" style="--w:14" pathLength="1" d="M70 122A160 160 0 0 1 310 100"/><path class="a1 star" style="--i:12" d="M338 134l-52-18 38-38z"/>`,
  },
  poppy: {
    name: "Gedenken",
    draw: svg`<path class="ln wide run" pathLength="1" d="M206 220q18 76-14 148"/>${at(196, 318, -56, later(4, svg`<path class="good" d="M0 0q-26-30 0-80 26 50 0 80zM0 0v-54"/>`))}<g class="rise"><path class="a1 o" d="M200 176Q92 224 74 134q-6-82 68-84 44 0 58 42 14-42 58-42 74 2 68 84-18 90-126 42z"/><path class="a1 o" d="M200 160q-92 8-96 62 14 52 96 28 82 24 96-28-4-54-96-62z"/><circle class="solid" cx="200" cy="170" r="28"/></g>${dots([[200, 132, 4], [234, 150, 4], [240, 184, 4], [166, 150, 4], [160, 184, 4], [216, 206, 4], [184, 206, 4]], "solid star", 5)}`,
  },
};
