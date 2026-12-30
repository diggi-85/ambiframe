// Die Zeichnungen der bewegten Bilder – Namen und Zuordnung zu den Stilen stehen in src/scenes.ts
import { type Stage, beat, contour, stretch, turn } from "./scene-kit";

export type Draw = (s: Stage, look: { dark: boolean }) => string;

/** Papierschnitt: je Ecke drei Öffnungen ineinander, [Halbmesser, Wellen, Sekunden je Umdrehung, Atmen] – die tiefste zuletzt */
const HOLES: [number, [number, number, number][], number, number][][] = [
  [
    [660, [[2, 0.05, 0.4], [3, 0.1, 1.9], [5, 0.045, 0.2], [8, 0.012, 2]], 260, 0.035],
    [430, [[2, 0.06, 2.2], [3, 0.1, 0.3], [4, 0.05, 1.1], [7, 0.015, 0]], 190, 0.035],
    [240, [[2, 0.09, 1], [3, 0.1, 2.6], [5, 0.03, 0.8]], 145, 0.035],
  ],
  [
    [540, [[2, 0.05, 1.4], [3, 0.1, 0.2], [5, 0.05, 2.7], [8, 0.012, 1]], 230, 0.035],
    [336, [[2, 0.07, 0.1], [3, 0.1, 2], [4, 0.045, 0.6], [7, 0.015, 1.4]], 170, 0.035],
    [195, [[2, 0.09, 2.4], [3, 0.1, 0.9], [5, 0.03, 1.7]], 130, 0.035],
  ],
];
/** Größte und kleinste Halbmesser für den Test: Keine Öffnung darf über die nächstgrößere ragen */
export const HOLE_SHAPES = HOLES.map((corner) => corner.map(([R, waves, , breath]) => ({ ...contour(R, waves), breath })));
const FLAT: [number, number] = [1.12, 0.82];

/** Farbe des Stils, p % deckend: a = Akzent, b = kühl, g = gut, k = Schrift */
const mix = (c: string, p: number) => `color-mix(in srgb, var(--${c}) ${p}%, transparent)`;
const fill = (c: string, p: number) => `style="fill:${mix(c, p)}"`;
const line = (c: string, p: number, w = 1.5) => `${w < 3 ? 'class="f" ' : ""}fill="none" stroke-width="${w}" style="stroke:${mix(c, p)}"`;
/** Verlaufspunkt; über stop-opacity, sonst mischen Browser Grau hinein */
const stop = (c: string, p: number, at = 0) => `<stop offset="${at}" style="stop-color:var(--${c});stop-opacity:${p / 100}"/>`;
const range = <T>(n: number, f: (i: number) => T): T[] => Array.from({ length: n }, (_, i) => f(i));
const draw = (n: number, f: (i: number) => string) => range(n, f).join("");
/** Immer derselbe Zufall: gleiche Nummer, gleicher Wert 0 … 1 */
const rnd = (i: number) => {
  const x = Math.sin(i * 12.9898 + 4.1) * 43758.5453;
  return x - Math.floor(x);
};
const rad = (deg: number) => (deg * Math.PI) / 180;
const f1 = (v: number) => +v.toFixed(1);
/** Punkt auf dem Kreis um (x, y): 0° = rechts, im Uhrzeigersinn */
const on = (x: number, y: number, r: number, deg: number) => `${f1(x + r * Math.cos(rad(deg)))} ${f1(y + r * Math.sin(rad(deg)))}`;
const arc = (x: number, y: number, r: number, from: number, to: number) => `M${on(x, y, r, from)}A${r} ${r} 0 ${Math.abs(to - from) > 180 ? 1 : 0} ${to > from ? 1 : 0} ${on(x, y, r, to)}`;
const ticks = (x: number, y: number, r: number, n: number, len: (i: number) => number, from = 0, to = 360) =>
  `<path d="${draw(n, (i) => { const g = from + ((to - from) * i) / n; return `M${on(x, y, r, g)}L${on(x, y, r - len(i), g)}`; })}"`;
/** Nahtlose Welle: Höhe über x, eine Periode = T */
const wave = (T: number, len: number, y: (p: number) => number) => range(Math.ceil(len / 20) + 1, (i) => `${i * 20} ${f1(y((i * 20 * 2 * Math.PI) / T))}`);

export const DRAW: Record<string, Draw> = {
  // Die Kante jeder Öffnung ist eine unregelmäßige Form, die sich um die Ecke dreht und dabei dehnt: der Schnitt verändert sich laufend.
  // Der Schatten liegt gleichmäßig innen an der Kante, denn er dreht sich mit.
  cutout: ({ W, H, box }) =>
    HOLES.map((corner, c) =>
      corner
        .map(([R, waves, seconds, breath], k) => {
          const m = Math.ceil(contour(R, waves).max) + 4;
          const { d } = contour(R, waves, m);
          const id = `h${c}${k}`;
          const shade = [3, 7, 12, 18, 25, 33, 42, 52].map((w) => `<path d="${d}" stroke-width="${w}"/>`).join("");
          const hole =
            `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" style="fill:var(--h${k})"/>` +
            `<g clip-path="url(#${id})" fill="none" stroke="#000" style="stroke-opacity:var(--dp)">${shade}</g><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".13" stroke-width="1.4"/>`;
          const [x, y] = c ? [-50, H + 40] : [W + 50, -40];
          return box(x - m, y - m, 2 * m, 2 * m, stretch(31 + 9 * k + 5 * c, breath, breath, ...FLAT), box(0, 0, 2 * m, 2 * m, turn(seconds, (k + c) % 2 === 1), hole));
        })
        .join(""),
    ).join(""),

  // Feine runde Rahmen wie im Zeichen, ineinander gesetzt; zwei tragen den Lichtpunkt
  frames: ({ W, H, box, sway }) =>
    draw(5, (k) => {
      const [w, h, d] = [W * (0.98 - 0.17 * k), H * (0.98 - 0.17 * k), k % 2 ? -1 : 1];
      return box(W * 0.55 - w / 2, H * 0.53 - h / 2, w, h, sway(13 + 3 * k, { x: d * (16 + 8 * k), y: -d * (12 + 5 * k), r: d * (0.35 + 0.28 * k) }),
        `<rect x="1" y="1" width="${f1(w - 2)}" height="${f1(h - 2)}" rx="${46 - 5 * k}" ${line("k", 12 + 2 * k)}/>${k % 2 ? `<circle cx="${f1(w - 34)}" cy="34" r="5.5" ${fill("a", 90)}/>` : ""}`);
    }),

  // Bambusstäbe in zwei Reihen, die vordere gleitet weiter
  bamboo: ({ W, H, box, sway }) =>
    draw(2, (k) => {
      const [w, n] = [W + 260, k ? 9 : 12];
      const stalks = draw(n, (i) => {
        const [x, b] = [(w * (i + 0.2 + 0.6 * rnd(i + 20 * k))) / n, (k ? 15 : 8) + 7 * rnd(i + 5)];
        let y = -30 - 90 * rnd(i + 9);
        let out = "";
        for (let j = 0; y < H + 120; j++) {
          const h = 92 + 70 * rnd(i * 7 + j);
          out += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(b)}" height="${f1(h - 5)}" rx="4"/>`;
          y += h;
        }
        return out;
      });
      return box(-130, -40, w, H + 80, sway(k ? 17 : 26, { x: k ? 62 : -34, r: k ? 0.7 : -0.5 }), `<g ${fill("a", k ? 11 : 6)}>${stalks}</g>`);
    }),

  // Eine Scheibe in der Farbe des Hintergrunds verdeckt die helle: Es bleibt eine Sichel, die um den Rand wandert
  crescent: ({ W, H, box, sway }) =>
    [[0.73, 0.57, 250, 74, 9], [0.47, 0.2, 58, 52, 4]]
      .map(([x, y, r, s, d], k) =>
        box(W * x - r, H * y - r, 2 * r, 2 * r, sway(61 - 14 * k, { x: k ? 34 : -22, y: k ? 16 : -18 }),
          box(0, 0, 2 * r, 2 * r, "", `<circle cx="${r}" cy="${r}" r="${r}" ${fill("a", 58)}/>`) + box(0, 0, 2 * r, 2 * r, turn(s, !!k), `<circle cx="${r + d}" cy="${r}" r="${r - 0.6}" style="fill:var(--af-bg)"/>`)))
      .join(""),

  // Große Glasscheiben gleiten übereinander; wo sie sich decken, wird es heller
  panes: ({ W, H, box, sway }, { dark }) =>
    [[0.2, 0.75, 210, 90, -50, 47], [0.62, 0.2, 160, -110, 60, 39], [0.84, 0.72, 250, -80, -70, 58], [0.5, 0.86, 120, 120, -40, 33]]
      .map(([x, y, r, dx, dy, s], k) =>
        box(W * x - r, H * y - r, 2 * r, 2 * r, sway(s, { x: dx, y: dy }),
          `<linearGradient id="p${k}" x2=".8" y2="1"><stop stop-color="#fff" stop-opacity="${dark ? 0.17 : 0.6}"/><stop offset="1" stop-color="#fff" stop-opacity="${dark ? 0.02 : 0.12}"/></linearGradient>` +
          `<linearGradient id="e${k}" x2=".7" y2="1"><stop stop-color="#fff" stop-opacity="${dark ? 0.55 : 1}"/><stop offset=".6" stop-color="#fff" stop-opacity="${dark ? 0.06 : 0.3}"/><stop offset="1" stop-color="#fff" stop-opacity="${dark ? 0.3 : 0.8}"/></linearGradient>` +
          `<circle cx="${r}" cy="${r}" r="${r - 1}" fill="url(#p${k})" stroke="url(#e${k})" stroke-width="1.6"/>`))
      .join(""),

  // Tropfen aus klarem Glas: Sie drehen und dehnen sich, der Glanz bleibt oben links stehen
  drops: ({ W, H, box, sway }, { dark }) =>
    [[0.12, 0.2, 150, 41], [0.55, 0.88, 190, 53], [0.93, 0.36, 210, 47], [0.4, 0.13, 74, 29], [0.77, 0.9, 88, 35]]
      .map(([x, y, R, s], k) => {
        const waves: [number, number, number][] = [[2, 0.09, k], [3, 0.07, 2 * k + 1]];
        const m = Math.ceil(contour(R, waves).max) + 3;
        const d = contour(R, waves, m).d;
        const o = dark ? [0.2, 0.03, 0.6] : [0.75, 0.2, 1];
        return box(W * x - m, H * y - m, 2 * m, 2 * m, sway(s + 12, { x: k % 2 ? 60 : -46, y: k % 2 ? -34 : 40 }),
          box(0, 0, 2 * m, 2 * m, stretch(s - 14, 0.07), box(0, 0, 2 * m, 2 * m, turn(s * 3, k % 2 === 1),
            `<radialGradient id="d${k}"><stop offset=".55" stop-color="#fff" stop-opacity="${o[1]}"/><stop offset="1" stop-color="#fff" stop-opacity="${o[0]}"/></radialGradient><path d="${d}" fill="url(#d${k})" stroke="#fff" stroke-opacity="${o[2] * 0.7}" stroke-width="1.5"/>`)) +
          box(0, 0, 2 * m, 2 * m, "", `<path d="${arc(m, m, R * 0.76, 200, 252)}" fill="none" stroke="#fff" stroke-opacity="${o[2]}" stroke-width="${f1(R * 0.05)}" stroke-linecap="round"/>`));
      })
      .join(""),

  // Runde Kacheln wie Fenster am Abend: mal geht hier das Licht an, mal dort
  windows: ({ W, H, box }) => {
    const [size, step] = [116, 138];
    const [nx, ny] = [Math.ceil(W / step), Math.ceil(H / step)];
    const [x0, y0] = [(W - nx * step + 22) / 2, (H - ny * step + 22) / 2];
    const tile = (x: number, y: number, look: string) => `<rect x="${f1(x)}" y="${f1(y)}" width="${size}" height="${size}" rx="32" ${look}/>`;
    const lit = [...Array(nx * ny).keys()].sort((a, b) => rnd(a + 3) - rnd(b + 3)).slice(0, 14);
    return (
      box(0, 0, W, H, "", draw(nx * ny, (i) => tile(x0 + (i % nx) * step, y0 + Math.floor(i / nx) * step, fill("k", 3.5)))) +
      lit.map((i, k) => box(x0 + (i % nx) * step, y0 + Math.floor(i / nx) * step, size, size, beat(11 + 2.3 * (k % 6), 0, 1, k * 5), tile(0, 0, fill(k % 4 === 3 ? "b" : "a", 24)))).join("")
    );
  },

  // Zwei Vorhänge aus Lichtfäden ziehen gegeneinander
  curtain: ({ H, box, pass }) =>
    draw(2, (k) => {
      const T = 1400;
      const [n, c] = [k ? 30 : 38, k ? "b" : "a"];
      const thread = (i: number, dx: number) => {
        const [h, y] = [H * (0.5 + 0.38 * rnd(i + 40 * k)), H * 0.02 + 60 * rnd(i + 7)];
        return `<rect x="${f1((T * (i + rnd(i + 2))) / n + dx)}" y="${f1(y)}" width="${f1(5 + 26 * rnd(i + 11) ** 2)}" height="${f1(h)}" fill="url(#c${k})" opacity="${f1(0.35 + 0.65 * rnd(i + 90))}"/>`;
      };
      return box(k ? -T - 200 : -200, 0, 2 * T + 200, H, pass(k ? 150 : 210, k ? T : -T, 0),
        `<linearGradient id="c${k}" x2="0" y2="1">${stop(c, 0)}${stop(c, k ? 20 : 26, 0.62)}${stop(c, 0, 1)}</linearGradient><g transform="skewX(-9)">${draw(n, (i) => thread(i, 160))}${draw(n, (i) => thread(i, T + 160))}</g>`);
    }),

  // Ein riesiges Satzzeichen im Anschnitt, wie auf einer Magazinseite; nach einer Weile löst es das nächste ab
  glyphs: ({ W, H, box, sway }) =>
    ["&", "?", "§"]
      .map((c, k) =>
        box(W * 0.72 - 320, H * 0.02, 640, 780, sway(19 + 4 * k, { x: 40, y: k % 2 ? 26 : -30, r: k % 2 ? -3 : 3 }),
          box(0, 0, 640, 780, `animation:third calc(84s * var(--ls)) linear calc(var(--at) - ${28 * k}s * var(--ls)) infinite`,
            `<text x="320" y="640" text-anchor="middle" font-size="820" ${fill("k", 8)}>${c === "&" ? "&amp;" : c}</text>`)))
      .join(""),

  // Eine Welle aus Leuchtpunkten, die Spalte für Spalte weiterrückt
  dotwave: ({ H, box, pass }) =>
    draw(2, (k) => {
      const [P, C] = [20, 64];
      const T = P * C;
      const rows = (c: number) => Math.round((k ? 3.4 : 2.4) + 1.6 * Math.sin((2 * Math.PI * 2 * c) / C + k) + 1.2 * Math.sin((2 * Math.PI * (k ? 3 : 5) * c) / C + 2 * k));
      const col = (c: number) => draw(Math.max(1, rows(c % C)), (r) => `<circle cx="${c * P + 10}" cy="${190 - r * P}" r="6.5" ${r === Math.max(1, rows(c % C)) - 1 ? fill(k ? "a" : "b", k ? 62 : 50) : ""}/>`);
      return box(k ? -T : 0, H - 200, T * 2, 200, pass(k ? 80 : 58, k ? T : -T, 0, C), `<g ${fill(k ? "a" : "b", k ? 15 : 12)}>${draw(C * 2, col)}</g>`);
    }),

  // Neonraster bis zum Horizont: Die Querlinien kommen näher, jede Runde rückt genau um eine Linie vor
  horizon: ({ W, H, box }) => {
    const [y, h, q] = [H * 0.62, H * 0.38, 1.36];
    return (
      box(0, y, W, h, "", `<path d="${draw(27, (i) => `M${f1(W / 2 + (i - 13) * 22)} 0L${f1(W / 2 + (i - 13) * 230)} ${f1(h)}`)}" ${line("a", 32, 1.4)}/><path d="M0 0H${f1(W)}" ${line("b", 75, 2)}/>`) +
      box(0, y, W, h * 1.4, `transform-origin:0 0;animation:zoom calc(4.2s * var(--ls)) cubic-bezier(0.33, 0.283, 0.67, 0.614) var(--at) infinite;--q:${q}`,
        `<g ${line("a", 42)}>${draw(16, (i) => { const at = h * q ** -i; return `<path d="M0 ${f1(at)}H${f1(W)}" stroke-width="${f1(Math.max(0.5, 2.6 * q ** -i))}"/>`; })}</g>`)
    );
  },

  // Zwei große Teilungen wandern gegenläufig durch den oberen und den unteren Rand, in der Mitte steht der Zeiger
  gauge: ({ W, H, box, sway }) => {
    const R = 0.9 * W;
    const ring = (y: number, s: number, way: number, from: number) =>
      box(W / 2 - R, y - R, 2 * R, 2 * R, sway(s, { r: way }), `${ticks(R, R, R - 2, 56, (i) => (i % 7 ? 15 : 34), from, from + 112)} ${line("k", 30)}/><path d="${arc(R, R, R - 44, from, from + 112)}" ${line("k", 13)}/><path d="${arc(R, R, R - 7, from + 63, from + 77)}" ${line("a", 75, 5)}/>`);
    return ring(R + H * 0.03, 47, 11, 214) + ring(H * 0.98 - R, 39, -13, 34) + box(W / 2 - 2, H * 0.03 - 14, 4, 40, "", `<rect width="4" height="40" rx="2" ${fill("a", 95)}/>`) + box(W / 2 - 2, H * 0.98 - 26, 4, 40, "", `<rect width="4" height="40" rx="2" ${fill("a", 95)}/>`);
  },

  // Sprachwelle: drei weiche Bänder laufen und schwellen an
  voice: ({ W, H, box, pass }) =>
    draw(3, (k) => {
      const [A, h] = [120 - 26 * k, 300];
      const up = wave(W, 2 * W, (p) => h / 2 - A * (0.35 + 0.65 * Math.sin(p + k * 2) ** 2) * (0.6 + 0.4 * Math.sin(2 * p + k)));
      const down = wave(W, 2 * W, (p) => h / 2 + A * (0.35 + 0.65 * Math.sin(p + k * 2 + 0.7) ** 2) * (0.6 + 0.4 * Math.sin(3 * p + k)));
      return box(0, H * 0.78 - h / 2, W, h, stretch(7 + 2.6 * k, 0, 0.3, 1, 0.85),
        box(k % 2 ? -W : 0, 0, 2 * W, h, pass(46 + 17 * k, k % 2 ? W : -W, 0), `<path d="M${up.join("L")}L${down.reverse().join("L")}Z" ${fill(k === 1 ? "b" : "a", 21 - 3 * k)}/><path d="M${up.join("L")}" ${line(k === 1 ? "b" : "a", 34)}/>`));
    }),

  // Drei riesige Schalter legen sich bedächtig um
  switches: ({ W, H, box }, { dark }) =>
    [[0.52, 0.6, 620, 280, 17], [0.3, -0.06, 380, 168, 13], [-0.09, 0.72, 330, 146, 21]]
      .map(([x, y, w, h, s], k) => {
        const go = (name: string) => `animation:${name} calc(${s}s * var(--ls)) ease-in-out calc(var(--at) - ${k * 5}s) infinite alternate`;
        const pill = (look: string) => `<rect width="${w}" height="${h}" rx="${h / 2}" ${look}/>`;
        const r = h / 2 - 16;
        return box(W * x, H * y, w, h, "",
          box(0, 0, w, h, "", pill(fill("k", 7))) + box(0, 0, w, h, go("lit"), pill(fill(k === 1 ? "g" : "a", 30))) +
          box(16, 16, 2 * r, 2 * r, `${go("knob")};--x:${f1((100 * (w - h)) / (2 * r))}%`, `<circle cx="${r}" cy="${r}" r="${r}" ${dark ? fill("k", 20) : `fill="#fff"`}/>`));
      })
      .join(""),

  // Ein einziger Streifen läuft einmal um den ganzen Rand
  border: ({ W, H, box }) => {
    const b = 9;
    const run = (i: number, x: number, y: number, w: number, h: number, long: boolean) =>
      box(x, y, w, h, `overflow:hidden;background:${mix("a", 12)}`,
        box(0, 0, long ? w * 0.32 : w, long ? h : h * 0.32, `background:var(--a);animation:edge calc(30s * var(--ls)) linear calc(var(--at) + (${i} * 7.5s - 30s) * var(--ls)) infinite;--x:${long ? (i ? "-100%" : "100%") : "0%"};--y:${long ? "0%" : i === 1 ? "100%" : "-100%"}${i > 1 ? `;${long ? "left:auto;right:0" : "top:auto;bottom:0"}` : ""}`, ""));
    return run(0, 0, 0, W, b, true) + run(1, W - b, 0, b, H, false) + run(2, 0, H - b, W, b, true) + run(3, 0, 0, b, H, false);
  },

  // Leere Fallblätter; nacheinander klappt mal hier, mal dort eins um
  flaps: ({ W, H, box }) => {
    const [w, h, gx, gy] = [86, 116, 94, 126];
    const [nx, ny] = [Math.ceil(W / gx), Math.ceil(H / gy)];
    const [x0, y0] = [(W - nx * gx + 8) / 2, (H - ny * gy + 10) / 2];
    const some = [...Array(nx * ny).keys()].sort((a, b) => rnd(a + 1) - rnd(b + 1)).slice(0, 22);
    return (
      box(0, 0, W, H, "", draw(nx * ny, (i) => { const [x, y] = [f1(x0 + (i % nx) * gx), f1(y0 + Math.floor(i / nx) * gy)]; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" ${fill("k", 4)}/><path d="M${x} ${y + h / 2}h${w}" ${line("k", 9, 2)}/>`; })) +
      some.map((i, k) => box(x0 + (i % nx) * gx, y0 + Math.floor(i / nx) * gy, w, h / 2, `transform-origin:50% 100%;animation:flap calc(${9 + (k % 5) * 2}s * var(--ls)) ease-in calc(var(--at) - ${k * 1.7}s) infinite alternate`,
        `<path d="M0 ${h / 2}V9a9 9 0 0 1 9-9H${w - 9}a9 9 0 0 1 9 9V${h / 2}z" ${fill(k % 7 === 3 ? "a" : "k", k % 7 === 3 ? 34 : 13)}/>`)).join("")
    );
  },

  // Die große Scheibe rollt auf der Unterkante, die kleine hängt oben und rollt andersherum; genau so weit, wie der Umfang es verlangt
  discs: ({ W, H, box, sway }) => {
    const disc = (r: number, x: number, y: number, way: number, s: number, n: number) =>
      box(x - r, y - r, 2 * r, 2 * r, sway(s, { x: way, r: (Math.abs(way) / r) * (180 / Math.PI) * (n === 1 ? 1 : -1) }),
        `<circle cx="${r}" cy="${r}" r="${r}" style="fill:var(--e${n})"/><path d="M${r} ${r}V0A${r} ${r} 0 0 0 0 ${r}Z" fill="#000" fill-opacity=".19"/>`);
    return disc(0.1 * Math.hypot(0.9 * W, 0.96 * H), 0.86 * W, 0.96 * H, 0.09 * W, 64, 1) + disc(0.06 * Math.hypot(0.57 * W, 1.02 * H), 0.55 * W, -0.02 * H, 0.08 * W, 49, 2) +
      box(0.74 * W, 0, 4, H, sway(83, { x: 0.05 * W }), `<rect width="3.2" height="${f1(H)}" style="fill:var(--e3)"/>`);
  },

  // Flächen aus einem Guss heben sich aus dem Grund und sinken wieder ein
  relief: ({ W, H, box }, { dark }) =>
    [[0.05, 0.62, 230, 0], [0.4, 0.02, 150, 1], [0.86, 0.1, 210, 0], [0.55, 0.8, 190, 1], [0.93, 0.8, 130, 0]]
      .map(([x, y, d, up], k) => {
        const [lo, hi] = dark ? ["rgba(0,0,0,.42)", "rgba(255,255,255,.06)"] : ["rgba(120,132,160,.42)", "rgba(255,255,255,.95)"];
        const look = (inset: string) => `;border-radius:50%;box-shadow:${inset}14px 14px 30px ${lo},${inset}-14px -14px 30px ${hi}`;
        const s = 15 + 3 * k;
        return box(W * x - d / 2, H * y - d / 2, d, d, beat(s, up ? 0 : 1, up ? 1 : 0, k * 3) + look(""), "") + box(W * x - d / 2, H * y - d / 2, d, d, beat(s, up ? 1 : 0, up ? 0 : 1, k * 3) + look("inset "), "");
      })
      .join(""),

  // Bögen aus Ton: Sie drehen sich verschieden weit und fächern sich auf und wieder zu
  arches: ({ W, H, box, sway }) =>
    [[0.88, 1.02, 7, 78, 1, 48], [0.05, -0.03, 4, 60, -1, 58]]
      .map(([x, y, n, r0, d, s]) =>
        draw(n, (k) => {
          const r = r0 + 46 * k;
          return box(W * x - r - 16, H * y - r - 16, 2 * r + 32, 2 * r + 32, sway(s, { r: d * (6 + 11 * k) }),
            `<path d="${arc(r + 16, r + 16, r, d > 0 ? 180 : 0, d > 0 ? 360 : 180)}" stroke-linecap="round" ${line(["a", "g", "k"][k % 3], [36, 26, 13][k % 3], 27)}/>`);
        }))
      .join(""),

  // Karo auf dem Webstuhl: Längs- und Querstreifen wandern, das Muster webt sich immer neu
  weave: ({ W, H, box, pass }) => {
    const T = 168;
    const bands = (n: number, l: number, v: boolean) => draw(n, (i) => [[0, 70, 6], [92, 5, 17], [106, 5, 17], [134, 14, 9]].map(([at, w, p]) => `<rect ${v ? `x="${i * T + at}" y="0" width="${w}" height="${f1(l)}"` : `x="0" y="${i * T + at}" width="${f1(l)}" height="${w}"`} ${fill("a", p)}/>`).join(""));
    const [nx, ny] = [Math.ceil(W / T) + 1, Math.ceil(H / T) + 1];
    return box(-T, 0, nx * T, H, pass(29, T, 0), bands(nx, H, true)) + box(0, 0, W, ny * T, pass(38, 0, -T), bands(ny, W, false));
  },

  // Leere Bilderrahmen ziehen vorbei, als gingest du an der Wand entlang
  gallery: ({ H, box, pass }) => {
    const all = [[40, 0.3, 230, 300], [330, 0.16, 330, 230], [360, 0.56, 260, 190], [720, 0.24, 210, 270], [990, 0.4, 340, 250], [1390, 0.18, 190, 190], [1400, 0.5, 250, 320]];
    const T = 1720;
    const frame = ([x, y, w, h]: number[]) =>
      `<g transform="translate(${x} ${f1(H * y)})"><rect x="5" y="9" width="${w}" height="${h}" fill="#000" fill-opacity=".06"/><rect width="${w}" height="${h}" style="fill:color-mix(in srgb, var(--k) 5%, var(--af-bg));stroke:${mix("k", 17)}" stroke-width="2.5"/>` +
      `<rect x="${w * 0.17}" y="${h * 0.17}" width="${f1(w * 0.66)}" height="${f1(h * 0.66)}" style="fill:${mix("a", 6)};stroke:${mix("k", 9)}"/></g>`;
    return box(0, 0, 2 * T, H, pass(130, -T, 0), all.map(frame).join("") + `<g transform="translate(${T})">${all.map(frame).join("")}</g>`);
  },

  // Gefaltetes Papier: Die Flächen zwischen den Knicken neigen sich, mal liegt die eine heller, mal die andere
  fold: ({ W, H, box }, { dark }) => {
    const [nx, ny] = W > H ? [6, 4] : [4, 6];
    const pt = (i: number, j: number) => [((i + (i && i < nx ? 0.7 * (rnd(i * 9 + j) - 0.5) : 0)) * W) / nx, ((j + (j && j < ny ? 0.7 * (rnd(i + j * 11 + 50) - 0.5) : 0)) * H) / ny].map(f1).join(" ");
    const faces = range(nx * ny, (n) => n).flatMap((n) => {
      const [i, j] = [n % nx, Math.floor(n / nx)];
      const [a, b, c, d] = [pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)];
      return (i + j) % 2 ? [`M${a}L${b}L${c}Z`, `M${a}L${c}L${d}Z`] : [`M${a}L${b}L${d}Z`, `M${b}L${c}L${d}Z`];
    });
    return draw(5, (g) => box(0, 0, W, H, beat(13 + 4.3 * g, 0, 1, g * 9), `<path d="${faces.filter((_, i) => Math.floor(rnd(i + 70) * 5) === g).join("")}" fill="${g % 2 ? "#000" : "#fff"}" fill-opacity="${g % 2 ? (dark ? 0.24 : 0.075) : dark ? 0.06 : 0.5}"/>`)) +
      box(0, 0, W, H, "", `<path d="${faces.join("")}" ${line("k", 8, 1)}/>`);
  },

  // Zwei Druckfarben auf einem Blatt: Das Punktraster und die Schraffur laufen nie ganz genau übereinander
  misprint: ({ W, H, box, sway }) =>
    [[0.74, 0.66, 270, 1], [0.1, 0.1, 130, 0.6]]
      .map(([x, y, R], k) => {
        const p = k ? 13 : 17;
        const n = Math.ceil(R / p);
        const dots = draw((2 * n + 1) ** 2, (i) => { const [a, b] = [((i % (2 * n + 1)) - n) * p, (Math.floor(i / (2 * n + 1)) - n) * p]; const q = Math.hypot(a, b) / R; return q < 1 ? `<circle cx="${R + a}" cy="${R + b}" r="${f1(p * 0.56 * (1 - q) ** 0.6)}"/>` : ""; });
        const m = 22 + 20 * (1 - k);
        return box(W * x - R, H * y - R, 2 * R, 2 * R, sway(21 - 4 * k, { x: -m, y: m * 0.7, r: 5 }), `<g transform="rotate(18 ${R} ${R})" ${fill("a", 18)}>${dots}</g>`) +
          box(W * x - R, H * y - R, 2 * R, 2 * R, sway(18 - 3 * k, { x: m, y: -m * 0.5, r: -4 }), `<clipPath id="m${k}"><circle cx="${R}" cy="${R}" r="${R}"/></clipPath><path clip-path="url(#m${k})" d="${draw(Math.ceil((4 * R) / 14), (i) => `M${i * 14 - 2 * R} ${2 * R}L${i * 14} 0`)}" ${line("k", 12, 1.6)}/>`);
      })
      .join(""),

  // Ein Fächer aus Goldlamellen, oben in der Mitte aufgehängt, öffnet und schließt sich
  fan: ({ W, box, sway }) => {
    const [n, R] = [11, 460];
    return draw(n, (k) => {
      const i = k - (n - 1) / 2;
      const blade = `<g transform="rotate(${i * 12.5} ${R} 0)"><path d="M${R - 6} 74L${R - 46} ${R - 58}A48 48 0 0 0 ${R + 46} ${R - 58}L${R + 6} 74Z" style="fill:${mix("a", 6)};stroke:${mix("a", 52)}" stroke-width="1.5"/><path d="M${R} 92V${R - 40}M${R - 5} 130L${R - 24} ${R - 60}M${R + 5} 130L${R + 24} ${R - 60}" ${line("a", 26, 1)}/><circle cx="${R}" cy="${R - 62}" r="15" ${line("a", 38, 1)}/></g>`;
      return box(W / 2 - R, 0, 2 * R, R, `transform-origin:50% 0;${sway(32, { r: i * 4.2 })}`, blade);
    }) + box(W / 2 - 70, 0, 140, 70, "", `<path d="M2 0A68 68 0 0 0 138 0" style="fill:${mix("a", 12)};stroke:${mix("a", 70)}" stroke-width="1.6"/><path d="M14 0A56 56 0 0 0 126 0" ${line("a", 40, 1)}/>`);
  },

  // Programmzeilen wandern Zeile für Zeile nach oben, wie die Ausgabe eines alten Rechners
  log: ({ W, box, pass }) => {
    const [n, p] = [34, 27];
    const rows = (dy: number, k: number) => draw(n, (i) => {
      if (rnd(i + 3) < 0.12) return "";
      let x = 34 * Math.floor(3 * rnd(i + 17));
      return draw(1 + Math.floor(4 * rnd(i + 31)), (j) => { const w = 24 + 110 * rnd(i * 5 + j); const at = x; x += w + 13; return `<rect x="${f1(at)}" y="${dy + i * p}" width="${f1(w)}" height="11" rx="2" ${j ? "" : fill("a", k ? 9 : 22)}/>`; });
    });
    return draw(2, (k) => box(W * (k ? 0.06 : 0.54), 0, W * 0.4, 2 * n * p, pass(k ? 61 : 41, 0, -n * p, n), `<g ${fill("a", k ? 4 : 11)}>${rows(0, k)}${rows(n * p, k)}</g>`));
  },

  // Bunte Formen purzeln langsam durchs Bild
  toys: ({ W, H, box, sway }) => {
    const d = 150;
    const shapes = [
      `<circle cx="75" cy="75" r="70"/>`,
      `<path d="M75 8L145 135H5Z" stroke-linejoin="round" stroke-width="12"/>`,
      `<path d="M10 45q22-50 44 0t44 0t44 0" fill="none" stroke-width="20" stroke-linecap="round"/>`,
      `<path d="M55 8h40v47h47v40H95v47H55V95H8V55h47z" stroke-linejoin="round" stroke-width="10"/>`,
      `<path d="M5 75a70 70 0 0 1 140 0z"/>`,
      `<circle cx="75" cy="75" r="52" fill="none" stroke-width="28"/>`,
      `<path d="M75 5l20 46 50 5-38 33 12 50-44-27-44 27 12-50L5 56l50-5z" stroke-linejoin="round" stroke-width="10"/>`,
      `<rect x="20" y="20" width="110" height="110" rx="26"/>`,
    ];
    return [[0.07, 0.13], [0.46, 0.06], [0.9, 0.12], [0.97, 0.52], [0.8, 0.93], [0.45, 0.94], [0.08, 0.92], [0.28, 0.5]]
      .map(([x, y], k) => box(W * x - d / 2, H * y - d / 2, d, d, sway(19 + 4 * k, { x: k % 2 ? 48 : -40, y: k % 3 ? 34 : -44, r: (k % 2 ? 1 : -1) * (40 + 9 * k) }), `<g style="fill:${mix(["a", "b", "g"][k % 3], 30)};stroke:${mix(["a", "b", "g"][k % 3], k === 2 || k === 5 ? 30 : 0)}">${shapes[k]}</g>`))
      .join("");
  },

  // Große Pfeile rücken in Gehrichtung weiter
  arrows: ({ W, H, box, pass }) => {
    const row = (y: number, h: number, step: number, dir: number, s: number, p: number) => {
      const n = Math.ceil(W / step) + 3;
      const b = step * 0.42;
      return box(dir > 0 ? -2 * step : -step, y, n * step, h, pass(s, dir * step, 0), `<g ${fill("a", p)}>${draw(n, (i) => { const x = i * step + (dir > 0 ? 0 : h * 0.5); return `<path d="M${f1(x)} 0h${f1(b)}l${f1(dir * h * 0.5)} ${h / 2}l${f1(-dir * h * 0.5)} ${h / 2}h${f1(-b)}l${f1(dir * h * 0.5)} ${-h / 2}z"/>`; })}</g>`);
    };
    return row(H * 0.52, 330, 230, 1, 13, 11) + row(H * 0.03, 84, 74, -1, 9, 9);
  },

  // Balken auf dem Spaltenraster wachsen und schrumpfen, einer davon in der Signalfarbe
  columns: ({ W, H, box }) =>
    [[0, 0, 0.7, 5], [2, 1, 0.42, 7], [3, 0, 0.5, 4], [5, 1, 0.8, 5], [6, 0, 0.36, 7], [8, 1, 0.5, 17], [9, 0, 0.75, 5], [11, 1, 0.6, 7]]
      .map(([c, top, f, p], k) => box((c * W) / 12, 0, W / 12, H, `transform-origin:50% ${top ? 0 : 100}%;${stretch(25 + 3.7 * k, 0, 0.42, 1, f)}`, `<rect width="${f1(W / 12)}" height="${f1(H)}" ${fill(k === 5 ? "a" : "k", p)}/>`))
      .join(""),

  // Ein großer Drehregler sucht seine Einstellung, der Zeiger auf der Skala läuft mit
  knob: ({ W, H, box, sway }) => {
    const [R, x, y] = [205, W * 0.79, H * 0.76];
    const c = R + 50;
    return (
      box(x - c, y - c, 2 * c, 2 * c, "", `<circle cx="${c}" cy="${c}" r="${R}" style="fill:color-mix(in srgb, var(--k) 7%, var(--af-bg));stroke:${mix("k", 18)}"/><circle cx="${c}" cy="${c}" r="${R - 26}" ${line("k", 9)}/>${ticks(c, c, R + 40, 40, (i) => (i % 5 ? 10 : 22), 135, 412)} ${line("k", 24)}/>`) +
      box(x - R, y - R, 2 * R, 2 * R, sway(29, { r: 82 }), `<rect x="${R - 4}" y="12" width="8" height="62" rx="4" ${fill("a", 95)}/>${ticks(R, R, R - 2, 60, () => 9)} ${line("k", 12)}/>`) +
      box(W * 0.24, H * 0.05, W * 0.56, 30, "", `<path d="${draw(61, (i) => `M${f1(1 + (i * W * 0.556) / 60)} 30v${i % 5 ? -9 : -20}`)}" ${line("k", 20, 1.2)}/>`) +
      box(W * 0.52, H * 0.05 - 8, 3, 44, sway(29, { x: W * 0.17 }), `<rect width="3" height="44" ${fill("a", 95)}/>`)
    );
  },

  // Etagenanzeige über der Aufzugtür: Der Zeiger wandert von Stockwerk zu Stockwerk
  floors: ({ W, H, box, sway }) => {
    const [R, x, y] = [330, W * 0.72, H * 0.98];
    const deg = (i: number) => 180 + (i * 180) / 8;
    return (
      box(x - R, y - R, 2 * R, R + 4, "", `<path d="${arc(R, R, R - 2, 180, 360)}" ${line("a", 55, 2)}/><path d="${arc(R, R, R - 10, 180, 360)}" ${line("a", 30, 1)}/><path d="${arc(R, R, R * 0.62, 180, 360)}" ${line("a", 40, 1.5)}/><path d="${arc(R, R, 46, 180, 360)}Z" style="fill:${mix("a", 16)};stroke:${mix("a", 50)}"/>` +
        `<path d="${draw(33, (i) => `M${on(R, R, 52, 180 + (i * 180) / 32)}L${on(R, R, R * 0.6, 180 + (i * 180) / 32)}`)}" ${line("a", 17, 1)}/>${draw(9, (i) => `<circle cx="${on(R, R, R * 0.81, i ? (i === 8 ? 356 : deg(i)) : 184).replace(" ", '" cy="')}" r="15" ${line("a", 45)}/>`)}`) +
      box(x - R, y - R, 2 * R, R, `transform-origin:50% 100%;${sway(27, { r: 52 })}`, `<path d="M${R - 7} ${R}L${R} ${R * 0.13}L${R + 7} ${R}Z" ${fill("a", 85)}/><circle cx="${R}" cy="${R * 0.3}" r="7" ${fill("a", 85)}/>`)
    );
  },

  // Bilderbuch: Sonne oder Mond nach der Uhr, davor Wolken oder Sterne und Hügel, die sich gegeneinander schieben
  storybook: ({ W, H, box, sway }, { dark }) => {
    // flacher Bogen im freien Streifen zwischen Titel und Uhr: weiter links stünde der helle Mond stundenlang hinter heller Schrift
    const r = (dark ? 0.035 : 0.039) * Math.hypot(0.62 * W, 0.92 * H);
    // Ort in Vielfachen des eigenen Durchmessers; --p0/--p1 (Sonne, Mond) stellt af-scene nach der Uhr, ohne neu zu zeichnen
    const at = (v: number) => `${f1((100 * v) / (2 * r))}%`;
    const orb = (k: number) =>
      box(-r, -r, 2 * r, 2 * r, `opacity:var(--o${k});transition:transform 60s linear,opacity 60s linear;transform:translate(calc(${at(0.48 * W)} + ${at(0.38 * W)} * var(--p${k})), calc(${at(0.07 * H)} + ${at(0.2 * H)} * var(--q${k})))`, `<circle cx="${f1(r)}" cy="${f1(r)}" r="${f1(r)}" style="fill:var(--e1)"/>`);
    const hill = (x: number, y: number, rx: number, ry: number, n: number, s: number, dx: number) => box(W * x - W * rx, H * y - H * ry, 2 * W * rx, 2 * H * ry, sway(s, { x: dx * W, y: 0.012 * H }), `<ellipse cx="${f1(W * rx)}" cy="${f1(H * ry)}" rx="${f1(W * rx)}" ry="${f1(H * ry)}" style="fill:var(--e${n})"/>`);
    const cloud = (x: number, y: number, w: number, s: number, dx: number) => box(W * x, H * y, w, w * 0.4, sway(s, { x: dx }), `<path transform="scale(${f1(w / 40) / 10})" d="M60 150a48 48 0 0 1 4-96 78 78 0 0 1 146-22 58 58 0 0 1 88 26 46 46 0 0 1 36 92z" style="fill:var(--e4)"/>`);
    return (
      orb(0) + orb(1) +
      (dark
        ? [[0.2, 0.07, 5], [0.46, 0.04, 4], [0.34, 0.09, 4], [0.07, 0.035, 3.6], [0.28, 0.03, 3], [0.41, 0.11, 3]].map(([x, y, s], k) => box(W * x - s, H * y - s, 2 * s, 2 * s, beat(5 + k, 0.35, 1, k * 2), `<circle cx="${s}" cy="${s}" r="${s}" style="fill:var(--e4)"/>`)).join("")
        : cloud(0.07, 0.03, 210, 44, 46) + cloud(0.33, 0.025, 130, 36, -60)) +
      hill(0.92, 1.12, 0.6, 0.38, 3, 34, -0.07) + hill(0.52, 1.1, 0.34, 0.17, 2, 27, 0.1) + hill(0.18, 1.09, 0.62, 0.15, 2, 43, 0.06)
    );
  },

  // Schiebetüren aus Milchglas gleiten voreinander
  sliding: ({ W, H, box, sway }, { dark }) =>
    [[0.02, 0.3, 0.15, 47], [0.3, 0.24, -0.13, 39], [0.5, 0.34, 0.12, 55], [0.78, 0.26, -0.17, 43]]
      .map(([x, w, dx, s], k) =>
        box(W * x, -10, W * w, H + 20, sway(s, { x: dx * W }), `<linearGradient id="s${k}"><stop stop-color="#fff" stop-opacity="${dark ? 0.11 : 0.62}"/><stop offset="1" stop-color="#fff" stop-opacity="${dark ? 0.025 : 0.14}"/></linearGradient><rect width="${f1(W * w)}" height="${f1(H + 20)}" fill="url(#s${k})"/><path d="M1 0V${f1(H + 20)}" stroke="#fff" stroke-opacity="${dark ? 0.32 : 0.95}" stroke-width="1.6"/><path d="M${f1(W * w - 1)} 0V${f1(H + 20)}" ${line("k", dark ? 7 : 12)}/>`))
      .join(""),

  // Zwei flache Flächen; nur die Kante zwischen ihnen wandert
  planes: ({ W, H, box, sway }) => {
    const d = Math.hypot(W, H) * 1.3;
    return box(W * 0.6, H / 2 - d / 2, d, d, `transform-origin:0 50%;${sway(30, { x: 0.05 * W, r: 13 })}`, `<rect width="${f1(d)}" height="${f1(d)}" ${fill("k", 5)}/>`) + box(W * 0.34 - d, H / 2 - d / 2, d, d, `transform-origin:100% 50%;${sway(38, { x: -0.05 * W, r: 17 })}`, `<rect width="${f1(d)}" height="${f1(d)}" ${fill("a", 7)}/>`);
  },

  // Eine Reihe Röhren am unteren Rand; jede glimmt in ihrem eigenen Takt
  tubes: ({ W, H, box }) => {
    const n = Math.round(W / 150);
    const [w, h] = [92, 200];
    const glass = `M8 ${h}V46a38 38 0 0 1 76 0V${h}`;
    return draw(n, (k) => {
      const [x, y] = [(W * (k + 0.5)) / n - w / 2, H - h * (k % 2 ? 0.8 : 0.95)];
      return box(x, y, w, h, "", `<path d="${glass}" style="fill:${mix("k", 3)};stroke:${mix("k", 20)}" stroke-width="1.5"/><path d="M46 8V-6M30 ${h}V96M62 ${h}V96" ${line("k", 16)}/>`) +
        box(x - 50, y - 20, w + 100, h + 20, beat(3.4 + 1.1 * ((k * 3) % 5), 0.25, 1, k * 2.3), `<radialGradient id="t${k}">${stop("a", 42)}${stop("a", 0, 1)}</radialGradient><ellipse cx="96" cy="112" rx="94" ry="92" fill="url(#t${k})"/><path d="M80 142V84l8 14 8-14 8 14 8-14v58" stroke-linejoin="round" ${line("a", 92, 2.6)}/>`);
    });
  },

  // Ein Ensō aus Tusche: Zwei Pinselstriche drehen sich gegeneinander, der Kreis öffnet und schließt sich
  enso: ({ W, H, box }) => {
    const [R, c] = [250, 285];
    const hair = (i: number, from: number, len: number, p: number) => { const r = R - 26 + (52 * i) / 26 + 3 * rnd(i); return `<path d="${arc(c, c, f1(r), from + 26 * rnd(i + 3), from + len - 60 * rnd(i + 8))}" stroke-linecap="round" ${line("k", p * (0.5 + 0.7 * rnd(i + 21)), 1.2 + 2.4 * rnd(i + 5))}/>`; };
    return box(W * 0.72 - c, H * 0.56 - c, 2 * c, 2 * c, turn(170), draw(26, (i) => hair(i, 0, 290, 14))) + box(W * 0.72 - c, H * 0.56 - c, 2 * c, 2 * c, turn(230, true), draw(20, (i) => hair(i + 3, 200, 170, 11)));
  },

  // Dunkle Ringe atmen ein und aus, in der Ruhe eines Schlafenden
  breath: ({ W, H, box }) =>
    draw(3, (k) => {
      const R = 170 + 62 * k;
      return box(W * 0.72 - R, H * 0.55 - R, 2 * R, 2 * R, `animation:stretch calc(9s * var(--ls)) ease-in-out calc(var(--at) - ${0.7 * k}s) infinite alternate;--fx:1;--fy:1;--sx:calc(.13 * var(--amp));--sy:calc(-.13 * var(--amp))`, `<circle cx="${R}" cy="${R}" r="${R - 2}" ${line("a", 44 - 12 * k, 1.8)}/>`);
    }),

  // Farbflächen von Kante zu Kante, ihre Grenzen wandern
  fields: ({ W, H, box, sway }) =>
    [[-0.3, -0.1, 0.62, 1.2, "a", 13, 0.09, 0], [0.32, -0.1, 0.4, 0.66, "b", 11, 0.08, 0.05], [0.72, -0.1, 0.6, 1.2, "g", 11, -0.09, 0], [0.32, 0.56, 0.4, 0.6, "a", 7, 0.08, 0.05]]
      .map(([x, y, w, h, c, p, dx, dy], k) => box(W * +x, H * +y, W * +w, H * +h, sway(k % 3 === 2 ? 29 : 23, { x: +dx * W, y: +dy * H }), `<rect width="${f1(W * +w)}" height="${f1(H * +h)}" ${fill(String(c), +p)}/>`))
      .join(""),

  // Sternkarte: Der Himmel dreht sich ganz um seinen Pol, auf den Bahnen ziehen Wandelsterne
  chart: ({ W, H, box }) => {
    const [R, x, y] = [1130, W * 0.766, H * 0.375];
    const c = R;
    const star = (i: number) => { const [r, g] = [R * Math.sqrt(rnd(i + 1)), 360 * rnd(i + 200)]; return `<circle cx="${on(c, c, r, g).replace(" ", '" cy="')}" r="${[0.9, 1.1, 1.7, 2.4][i % 4]}"/>`; };
    const rings = [[150, 0.5], [290, 0.5], [430, 0.7], [438, 0.4], [620, 0.4], [800, 0.35], [808, 0.25], [1010, 0.3]];
    const planet = (r: number, s: number, size: number, at: number, k: number) => box(x + r - size, y - size, 2 * size, 2 * size, `transform-origin:calc(50% - var(--d)) 50%;--d:calc(${f1(r / (2 * size))} * 100%);${turn(s, k === 1).replace("var(--at)", `calc(var(--at) - ${at}s)`)}`, `<circle cx="${size}" cy="${size}" r="${size}" ${fill("a", 85)}/>`);
    return (
      box(x - R, y - R, 2 * R, 2 * R, turn(520), `<g ${line("k", 34, 0.8)}>${rings.map(([r, o]) => `<circle cx="${c}" cy="${c}" r="${r}" stroke-opacity="${o}"/>`).join("")}<path stroke-opacity=".3" d="${draw(24, (i) => `M${on(c, c, 150, i * 15)}L${on(c, c, 1010, i * 15)}`)}"/>${ticks(c, c, 438, 180, () => 8)} stroke-opacity=".6"/>${ticks(c, c, 808, 360, (i) => (i % 5 ? 6 : 12))} stroke-opacity=".5"/><ellipse cx="${c + 90}" cy="${c + 40}" rx="520" ry="470" stroke-dasharray="3 7" stroke-opacity=".7"/></g><g ${fill("k", 46)}>${draw(230, star)}</g>`) +
      planet(150, 61, 4, 10, 0) + planet(290, 97, 5.5, 44, 1) + planet(430, 139, 4.5, 90, 2) + planet(620, 201, 6, 120, 0)
    );
  },

  // Knoten und Leitungen; ab und zu wandert ein Signal von einem zum nächsten
  network: ({ W, H, box }) => {
    const at = [[0.06, 0.12], [0.33, 0.05], [0.62, 0.13], [0.79, 0.04], [0.93, 0.36], [0.96, 0.8], [0.7, 0.93], [0.42, 0.88], [0.12, 0.93], [0.04, 0.52], [0.5, 0.48]].map(([x, y]) => [x * W, y * H]);
    const links = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 0], [10, 1], [10, 4], [10, 7], [10, 9], [2, 4]];
    return (
      box(0, 0, W, H, "", `<path d="${links.map(([a, b]) => `M${at[a].map(f1).join(" ")}L${at[b].map(f1).join(" ")}`).join("")}" ${line("k", 13, 1.2)}/>${at.map(([x, y], i) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${i === 10 ? 17 : 9 + (i % 3) * 2}" style="fill:color-mix(in srgb, var(--k) 12%, var(--af-bg));stroke:${mix("k", 26)}"/>`).join("")}`) +
      [0, 2, 4, 6, 8, 10, 12, 13].map((l, k) => {
        const [a, b] = links[l].map((i) => at[i]);
        return box(a[0] - 5, a[1] - 5, 10, 10, `animation:signal calc(${13 + 2 * (k % 4)}s * var(--ls)) ease-in-out calc(var(--at) - ${k * 3.1}s) infinite;--x:${f1((b[0] - a[0]) * 10)}%;--y:${f1((b[1] - a[1]) * 10)}%`, `<circle cx="5" cy="5" r="5" ${fill("a", 95)}/>`);
      }).join("")
    );
  },

  // Lichterkette am oberen Rand; drei Gruppen glimmen im Wechsel
  garland: ({ W, box }) => {
    const n = Math.round(W / 320);
    const span = W / n;
    const sag = (x: number) => -6 + 104 * ((x % span) / span) * (1 - (x % span) / span);
    const bulbs = range(n * 8, (i) => ((i + 0.5) * span) / 8);
    return box(0, 0, W, 140, "", `<path d="M${range(n * 16 + 1, (i) => `${f1((i * span) / 16)} ${f1(sag((i * span) / 16 - (i % 16 ? 0 : 0.01)))}`).join("L")}" ${line("k", 26)}/>${bulbs.map((x) => `<rect x="${f1(x - 3)}" y="${f1(sag(x))}" width="6" height="7" ${fill("k", 32)}/>`).join("")}`) +
      draw(3, (g) => box(0, 0, W, 140, beat(4.2 + 1.3 * g, 0.22, 1, g * 3), bulbs.map((x, i) => (i % 3 === g ? `<circle cx="${f1(x)}" cy="${f1(sag(x) + 14)}" r="20" ${fill(["a", "w", "g"][g], 15)}/><ellipse cx="${f1(x)}" cy="${f1(sag(x) + 14)}" rx="6" ry="9" ${fill(["a", "w", "g"][g], 90)}/>` : "")).join("")));
  },

  // Haarfeine Goldstrahlen gehen auf und verblassen
  sparks: ({ W, H, box }) =>
    [[0.8, 0.26, 210], [0.18, 0.2, 150], [0.58, 0.72, 180], [0.94, 0.8, 160], [0.36, 0.9, 130]]
      .map(([x, y, R], k) => box(W * x - R, H * y - R, 2 * R, 2 * R, `animation:bloom calc(15s * var(--ls)) cubic-bezier(0.1, 0.6, 0.3, 1) calc(var(--at) - ${3 * k}s * var(--ls)) infinite`, `<path d="${draw(36, (i) => `M${on(R, R, R * (i % 2 ? 0.34 : 0.5), i * 10)}L${on(R, R, R * (i % 3 ? 0.84 : 0.97), i * 10)}`)}" stroke-linecap="round" ${line("a", 78, 1.8)}/>${draw(12, (i) => `<circle cx="${on(R, R, R * 0.985, i * 30).replace(" ", '" cy="')}" r="2.6" ${fill("a", 90)}/>`)}`))
      .join(""),

  // Herzen als feine Linien wachsen auseinander heraus
  heartlines: ({ W, H, box }) =>
    draw(5, (k) => box(W * 0.74 - 330, H * 0.6 - 330, 660, 660, `animation:bloom calc(30s * var(--ls)) linear calc(var(--at) - ${6 * k}s * var(--ls)) infinite`, `<path d="M330 610C90 440 20 320 20 205A155 155 0 0 1 330 160A155 155 0 0 1 640 205C640 320 570 440 330 610Z" ${line("a", 60, 2)}/>`)),

  // Bemalte Eier am unteren Rand wippen auf der Stelle
  eggs: ({ W, H, box, sway }) =>
    draw(Math.round(W / 190), (k) => {
      const [w, h] = [118 - 14 * (k % 3), 156 - 18 * (k % 3)];
      const c = ["a", "b", "g"][k % 3];
      const egg = `M${w / 2} 0C${w * 0.86} 0 ${w} ${h * 0.42} ${w} ${h * 0.62}A${w / 2} ${h * 0.38} 0 0 1 0 ${h * 0.62}C0 ${h * 0.42} ${w * 0.14} 0 ${w / 2} 0Z`;
      const band = (y: number) => `<path d="M-4 ${f1(y)}${draw(9, () => `l${w / 16} -11l${w / 16} 11`)}" ${line("k", 26, 3)}/>`;
      return box(190 * k + 40, H - h * 0.86, w, h, `transform-origin:50% 88%;${sway(7 + 1.7 * (k % 4), { r: k % 2 ? 9 : -11, x: k % 2 ? 9 : -11 })}`, `<clipPath id="g${k}"><path d="${egg}"/></clipPath><path d="${egg}" ${fill(c, 42)}/><g clip-path="url(#g${k})">${band(h * 0.4)}${band(h * 0.56)}<rect x="0" y="${f1(h * 0.66)}" width="${w}" height="9" ${fill("k", 16)}/></g>`);
    }),

  // Ein blasser Mond, vor dem hin und wieder Fledermäuse vorbeiziehen
  bats: ({ W, H, box, sway }) =>
    box(W * 0.8 - 150, H * 0.28 - 150, 300, 300, sway(71, { x: 26, y: 12 }), `<circle cx="150" cy="150" r="148" ${fill("a", 14)}/><circle cx="108" cy="112" r="26" ${fill("a", 9)}/><circle cx="186" cy="178" r="36" ${fill("a", 9)}/><circle cx="190" cy="92" r="14" ${fill("a", 9)}/>`) +
    [[0.14, 96, 23, 0], [0.34, 66, 31, 9], [0.62, 118, 38, 20]]
      .map(([y, w, s, at], k) => box(-w, H * y, w, w * 0.46, `animation:fly calc(${s}s * var(--ls)) linear calc(var(--at) - ${at}s) infinite;--x:${f1((100 * (W + 2 * w)) / w)}%`,
        box(0, 0, w, w * 0.46, `animation:stretch 0.42s ease-in-out ${-0.1 * k}s infinite alternate;--fx:1;--fy:0.8;--sx:.06;--sy:.42`, `<path transform="scale(${w / 200})" d="M100 34l-7-14 1 16C80 20 40 0 0 12c18 6 26 20 28 38 14-8 26-4 34 10 10-12 26-8 38 18 12-26 28-30 38-18 8-14 20-18 34-10 2-18 10-32 28-38-40-12-80 8-94 24l1-16z" ${fill("k", 34)}/>`)))
      .join(""),

  // Eine Blüte: drei Kränze aus Blättern drehen sich gegeneinander und atmen
  petals: ({ W, H, box }) =>
    [[330, 9, 200, 13, "a"], [230, 8, 150, 17, "g"], [140, 7, 110, 26, "a"]]
      .map(([R, n, s, p, c], k) => {
        const [r, w] = [+R, (+R * 2.5) / +n];
        const leaf = `M${r} ${r}C${f1(r - w)} ${f1(r * 0.55)} ${f1(r - w * 0.62)} 4 ${r} 4C${f1(r + w * 0.62)} 4 ${f1(r + w)} ${f1(r * 0.55)} ${r} ${r}Z`;
        return box(W * 0.76 - r, H * 0.62 - r, 2 * r, 2 * r, stretch(17 + 5 * k, 0.05, -0.05), box(0, 0, 2 * r, 2 * r, turn(+s, k === 1), `<g style="fill:${mix(String(c), +p * 0.45)};stroke:${mix(String(c), +p + 10)}" stroke-width="1.4">${draw(+n, (i) => `<path transform="rotate(${f1((i * 360) / +n)} ${r} ${r})" d="${leaf}"/>`)}</g>`));
      })
      .join(""),

  // Ein Sonnenschirm von oben gesehen dreht sich gemächlich
  parasol: ({ W, H, box }) =>
    [[0.94, 0.02, 400, 118, 0], [0.04, 1.0, 230, 84, 1]]
      .map(([x, y, R, s, k]) => {
        const seg = (i: number) => `M${R} ${R}L${on(R, R, R * 0.95, i * 30)}Q${on(R, R, R * 1.04, i * 30 + 15)} ${on(R, R, R * 0.95, i * 30 + 30)}Z`;
        return box(W * x - R, H * y - R, 2 * R, 2 * R, turn(s, !!k), `<path d="${draw(6, (i) => seg(2 * i))}" ${fill("a", 24)}/><path d="${draw(6, (i) => seg(2 * i + 1))}" ${fill("k", 6)}/><path d="${draw(12, (i) => `M${R} ${R}L${on(R, R, R * 0.95, i * 30)}`)}" ${line("k", 14, 1.2)}/><circle cx="${R}" cy="${R}" r="9" ${fill("k", 26)}/>`);
      })
      .join(""),

  // Laternen aus Papier pendeln an langen Schnüren
  lanterns: ({ W, H, box, sway }) =>
    [[0.24, 0.05, 78, 5.5], [0.4, 0.02, 60, 5], [0.55, 0.07, 100, 7], [0.7, 0.03, 70, 5.5], [0.84, 0.09, 92, 7.5]]
      .map(([x, y, d, s], k) => {
        const l = H * y;
        const c = ["a", "w", "a"][k % 3];
        return box(W * x - d, -6, 2 * d, l + d * 1.7, `transform-origin:50% 0;${sway(s, { r: k % 2 ? 4.5 : -5.5 })}`,
          `<radialGradient id="l${k}">${stop(c, 26)}${stop(c, 0, 1)}</radialGradient><circle cx="${d}" cy="${f1(l + d * 0.6)}" r="${d}" fill="url(#l${k})"/><path d="M${d} 0V${f1(l + 6)}" ${line("k", 30)}/>` +
          `<ellipse cx="${d}" cy="${f1(l + d * 0.52)}" rx="${d / 2}" ry="${f1(d * 0.46)}" ${fill(c, 44)}/><path d="${draw(5, (i) => { const [v, h] = [(i - 2) * 0.17 * d, Math.sqrt(1 - ((i - 2) * 0.37) ** 2) * (d / 2)]; return `M${f1(d - h)} ${f1(l + d * 0.52 + v)}Q${d} ${f1(l + d * 0.52 + v + 7)} ${f1(d + h)} ${f1(l + d * 0.52 + v)}`; })}" ${line("k", 22, 1.2)}/><path d="M${d - 12} ${f1(l + d * 0.06)}h24M${d - 12} ${f1(l + d * 0.98)}h24" ${line("k", 40, 4)}/>`);
      })
      .join(""),

  // Ein Kristall aus feinen Linien: Sechs Arme drehen sich, der Stern darin läuft zurück
  crystal: ({ W, H, box }) =>
    [[0.76, 0.6, 300, 190], [0.2, 0.12, 110, 120]]
      .map(([x, y, R, s], k) => {
        const arm = (at: [number, number][]) => draw(6, (i) => `<g transform="rotate(${i * 60} ${R} ${R})"><path d="M${R} ${R}V6${at.map(([p, l]) => `M${R} ${f1(R - R * p)}l${f1(-R * l * 0.866)} ${f1(-R * l * 0.5)}M${R} ${f1(R - R * p)}l${f1(R * l * 0.866)} ${f1(-R * l * 0.5)}`).join("")}"/></g>`);
        const hex = (r: number) => `<path d="M${range(6, (i) => on(R, R, r, i * 60 + 30)).join("L")}Z"/>`;
        return box(W * x - R, H * y - R, 2 * R, 2 * R, turn(s, !!k), `<g stroke-linecap="round" ${line("k", 24, 1.8)}>${arm([[0.42, 0.2], [0.6, 0.26], [0.78, 0.16]])}</g>`) +
          box(W * x - R, H * y - R, 2 * R, 2 * R, turn(s * 0.7, !k), `<g ${line("a", 42)}>${hex(R * 0.3)}${hex(R * 0.18)}${draw(6, (i) => `<path d="M${on(R, R, R * 0.18, i * 60 + 30)}L${on(R, R, R * 0.36, i * 60 + 30)}"/>`)}</g>`);
      })
      .join(""),
};
