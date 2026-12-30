// Vorschaubild eines Stils: eine kleine Wetterseite mit Schrift, Karten und Farben des Stils – im Studio und im Assistenten
import { css, html, nothing, svg } from "lit";
import { COMPOSITION, THEME_DEFS, seasonTheme, tint, type ColorSource, type Tokens } from "../styles";
import type { PageConfig } from "../types";
import { seasonArt } from "../widgets/season-art";

export const RECOMMENDED = "Empfohlen";
/** Dieser Stil trägt den Hinweis „Am besten lesbar“ */
export const BEST_READ = "klartext";
/** Die ersten sechs stehen auch im Einrichtungsassistenten vorn */
const THEME_GROUPS: [string, string[]][] = [
  [RECOMMENDED, ["signature", "klartext", "glass", "editorial", "daheim", "bauhaus", "farbfeld", "papierschnitt", "sternkarte", "ruhig", "wohnapp", "saisonal"]],
  ["Ruhig", ["klar", "rams", "galerie", "lobby", "japandi", "landhaus", "softui", "boho", "nachtwache"]],
  ["Kräftig", ["liquid", "aurora", "cockpit", "axel", "swiss", "leitsystem"]],
  ["Verspielt", ["verspielt", "bilderbuch"]],
  ["Retro", ["pixel", "arcade", "fallblatt", "roehre", "terminal", "artdeco"]],
  ["Spezial", ["papier", "analog", "eink"]],
  ["Aus Home Assistant", ["ha_theme", "hemma", "hemma_schlicht"]],
];

export const themeGroups = (filter: "" | "tiles" | "plain" = ""): [string, string[]][] => {
  const all = THEME_DEFS.filter((td) => !td.hidden && (!filter || !!td.tiles === (filter === "tiles"))).map((td) => td.id as string);
  const listed = new Set(THEME_GROUPS.flatMap(([, ids]) => ids));
  return [...THEME_GROUPS, ["Weitere", all.filter((id) => !listed.has(id))] as [string, string[]]]
    .map(([g, ids]) => [g, ids.filter((id) => all.includes(id))] as [string, string[]])
    .filter(([, ids]) => ids.length);
};

/** src: Farben, in denen sich der Stil zeigt (Palette, Cover …) */
export const styleThumb = (id: string, mode: "light" | "dark", src: ColorSource = {}) => {
  // „Jahreszeiten“ zeigt die Farben von heute
  const def = THEME_DEFS.find((x) => x.id === (id === "saisonal" ? seasonTheme(new Date()) : id)) ?? THEME_DEFS[0];
  const dyed = tint(def.id, mode, src);
  const c: Tokens = { ...def[mode], ...(src.set?.ink ? { ink: src.set.ink } : {}), ...dyed };
  const s: Tokens = { ...def.shared, ...dyed };
  const vars: Record<string, string | undefined> = {
    "--af-bg": c.bg,
    "--af-ink": c.ink,
    "--af-accent": c.accent,
    "--art": c["bg-art"] ?? "none",
    "--bs": s["bg-size"] ?? c["bg-size"] ?? "auto",
    "--card": c.card ?? "transparent",
    "--cb": c["card-border"] ?? s["card-border"] ?? "0 solid transparent",
    "--cr": s["card-radius"] ?? c["card-radius"] ?? "0px",
    "--font": s.display,
    "--sans": s.sans,
    "--w": s["clock-weight"] ?? "400",
    "--mute": c["ink-3"],
    "--flap": s["flap-bg"],
    "--f1": c["field-3"],
    "--f2": c["field-2"],
    "--f3": c["field-4"],
    "--p2": c["paper-2"],
    "--p3": c["paper-3"],
    "--well": c["well-dark"] && `inset 4px 4px 8px ${c["well-dark"]}, inset -4px -4px 8px ${c["well-light"]}`,
  };
  return html`<span class="sthumb ${COMPOSITION[id] ?? ""}" aria-hidden="true" style=${Object.entries(vars).filter(([, v]) => v !== undefined).map(([k, v]) => `${k}:${v}`).join(";")}>
    <span class="a"><i></i><b>14°</b><u></u></span>
    <span class="b"><u></u><u></u><u></u></span>
    <span class="b"><u></u><u></u></span>
    ${COMPOSITION[id] === "season" ? seasonArt(def.id) : nothing}
  </span>`;
};

/** Mini-Raster der Seite: jede Kachel als Rechteck im 12×8-Raster (nur Lage, keine echte Darstellung) */
export const pageThumb = (p?: Pick<PageConfig, "widgets">) => html`<svg class="thumb" viewBox="0 0 12 8" aria-hidden="true">
  ${(p?.widgets ?? []).map((w) => svg`<rect x=${w.x + 0.15} y=${w.y + 0.15} width=${Math.max(0.3, w.w - 0.3)} height=${Math.max(0.3, w.h - 0.3)} rx="0.35" />`)}
</svg>`;

export const styleThumbCss = css`
  .thumb {
    flex: none;
    width: 48px;
    height: 32px;
    border-radius: 5px;
    background: color-mix(in srgb, currentColor 6%, transparent);
    border: 1px solid var(--s-line, var(--divider-color));
  }
  .thumb rect {
    fill: color-mix(in srgb, var(--s-acc, var(--primary-color)) 55%, transparent);
  }
  .sthumb {
    display: grid;
    grid-template: 1fr 1fr / 1.15fr 1fr;
    gap: 5px;
    box-sizing: border-box;
    aspect-ratio: 16 / 10;
    padding: 9px;
    overflow: hidden;
    background: var(--art) var(--af-bg);
    background-size: var(--bs);
    color: var(--af-ink);
  }
  .sthumb > span {
    display: grid;
    align-content: center;
    gap: 4px;
    min-width: 0;
    padding: 5px 7px;
    overflow: hidden;
    background: var(--card);
    border: var(--cb);
    border-width: min(var(--sthumb-line, 1px), 2px);
    border-radius: min(var(--cr), 8px);
  }
  .sthumb .a {
    grid-row: span 2;
    align-content: end;
  }
  .sthumb b {
    padding: 0;
    font: var(--w) 30px / 1 var(--font);
    letter-spacing: -0.02em;
  }
  .sthumb i {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--af-accent);
  }
  .sthumb u {
    display: block;
    height: 3px;
    width: 86%;
    border-radius: 2px;
    background: var(--mute);
  }
  .sthumb u:nth-child(2) {
    width: 60%;
  }
  /* Komposition der ausgebauten Stile, wie auf dem Display */
  .sthumb.band {
    grid-template: 1.5fr 1fr / 1fr 1fr;
  }
  .sthumb.band .a {
    grid-area: 1 / 1 / 2 / 3;
    background: none;
    border: 0;
    border-radius: 0;
    padding: 0 2px;
  }
  .sthumb.band i {
    display: none;
  }
  .sthumb.band b {
    font-size: 34px;
  }
  .sthumb.band .b {
    background: var(--af-ink);
    border: 0;
    border-radius: 0;
  }
  .sthumb.pane {
    grid-template: 1fr / 1fr;
    padding: 12px 22%;
  }
  .sthumb.pane .b {
    display: none;
  }
  .sthumb.pane .a {
    grid-row: auto;
    align-content: center;
    justify-items: center;
  }
  .sthumb.print .a {
    grid-column: 2;
    border-left: 1px solid var(--af-ink);
    border-radius: 0;
  }
  .sthumb.print .b {
    grid-column: 1;
    grid-row: 1;
    align-content: end;
  }
  .sthumb.print .b + .b {
    grid-row: 2;
    align-content: start;
  }
  .sthumb.print .b:not(.b + .b) u {
    height: 7px;
    width: 92%;
    background: var(--af-ink);
  }
  .sthumb.tile {
    grid-template: 1fr / 1fr 1.25fr;
    align-content: center;
    padding: 16px 9px;
  }
  .sthumb.tile .a {
    grid-row: auto;
  }
  .sthumb.tile .b + .b {
    display: none;
  }
  .sthumb.tile .b {
    align-content: end;
  }
  .sthumb:is(.bento, .dock, .half, .app) .b + .b,
  .sthumb:is(.bento, .dock, .half, .app) .a u {
    display: none;
  }
  .sthumb.bento {
    grid-template: 1fr auto / 1fr;
  }
  .sthumb:is(.bento, .dock, .half, .app) .a {
    grid-row: auto;
    grid-auto-flow: column;
    align-items: center;
    justify-content: space-between;
  }
  .sthumb.bento .a {
    background: linear-gradient(155deg, color-mix(in srgb, var(--af-accent) 79%, #0a1440), color-mix(in srgb, var(--af-accent) 62%, #0a1440));
    color: #fff;
  }
  .sthumb.bento i {
    background: #fff;
  }
  /* eine Karte, oben rechts der Lichtkegel */
  .sthumb.dock {
    grid-template: 1fr auto / 1fr;
    gap: 0;
  }
  .sthumb.dock .a {
    border-radius: 8px 8px 0 0;
    background: radial-gradient(60px 50px at 84% 32%, color-mix(in srgb, var(--af-accent) 55%, transparent), transparent), var(--card);
  }
  .sthumb.dock .b {
    border-radius: 0 0 8px 8px;
  }
  .sthumb.season {
    grid-template: 1fr / 1fr 1fr;
    align-items: center;
  }
  .sthumb.season > span {
    background: none;
    border: 0;
    padding: 0 0 0 4px;
  }
  .sthumb.season :is(i, .b) {
    display: none !important;
  }
  .sthumb .season {
    width: 100%;
    stroke-width: 0.6;
    overflow: visible;
  }
  .sthumb .season * {
    vector-effect: non-scaling-stroke;
  }
  .sthumb.half {
    grid-template: 1fr / 1.1fr 1fr;
  }
  .sthumb.half .a {
    grid-auto-flow: row;
    justify-content: center;
    justify-items: center;
    background: color-mix(in srgb, var(--af-accent) 18%, var(--card));
  }
  .sthumb.half .b {
    background: none;
    border: 0;
  }
  .sthumb.app {
    grid-template: auto auto / 1fr;
    align-content: center;
    gap: 0;
  }
  .sthumb.app .a {
    justify-content: start;
    gap: 8px;
    border-radius: 8px 8px 0 0;
  }
  .sthumb.app .b {
    border-radius: 0 0 8px 8px;
  }
  .sthumb.app i {
    width: 26px;
    height: 26px;
  }
  .sthumb.block {
    grid-template: 1fr / auto 1fr;
    align-items: center;
  }
  .sthumb.block .a {
    grid-row: auto;
    width: 62px;
    height: 62px;
    box-sizing: border-box;
    padding: 0;
    place-content: center;
    border: 0;
    border-radius: 50%;
    background: var(--af-accent);
    color: #fff;
  }
  .sthumb.block :is(i, .a u),
  .sthumb.block .b + .b {
    display: none;
  }
  /* Zahl in einer Form links, Satz rechts */
  .sthumb:is(.enso, .arch, .well, .cut, .frame) {
    grid-template: 1fr / auto 1fr;
    align-items: center;
  }
  .sthumb:is(.enso, .arch, .well, .cut, .frame) .a {
    grid-row: auto;
    width: 62px;
    height: 62px;
    box-sizing: border-box;
    padding: 0;
    place-content: center;
    border: 0;
    background: none;
  }
  .sthumb:is(.enso, .arch, .well, .cut, .frame, .slab, .sign, .pill, .flap, .tube, .poster, .led, .split, .low, .mast) .a u,
  .sthumb:is(.enso, .arch, .well, .cut, .frame, .slab, .sign, .pill, .flap, .tube, .poster, .led, .split, .low, .mast, .neon, .lens, .axis, .dial, .mark, .device, .term) .b + .b {
    display: none;
  }
  .sthumb:is(.enso, .arch, .well, .cut, .frame, .split, .flap, .tube, .low, .slab, .pill, .axis, .dial, .poster, .device) i {
    display: none;
  }
  .sthumb:is(.enso, .arch, .well, .cut, .frame, .slab) b {
    font-size: 26px;
  }
  .sthumb.enso .a {
    border: 2px solid var(--af-ink);
    border-radius: 50%;
  }
  .sthumb.enso b {
    font-size: 21px;
  }
  .sthumb.field {
    gap: 0;
    padding: 0;
  }
  .sthumb.field > span {
    padding: 9px;
    background: var(--f1);
  }
  /* das Studio hat selbst eine Klasse „field“ mit grauer Schrift */
  .sthumb.field b {
    color: var(--af-ink);
  }
  .sthumb.field > .b {
    background: var(--f2);
  }
  .sthumb.field > .b:last-of-type {
    background: var(--f3);
  }
  .sthumb:is(.paper, .chart) .a {
    justify-self: center;
    align-self: center;
    align-content: center;
    justify-items: center;
    aspect-ratio: 1;
    padding: 0;
    height: min(100%, 74px);
    border-radius: 50%;
  }
  .sthumb:is(.paper, .chart) .a > :is(i, u) {
    display: none;
  }
  .sthumb:is(.paper, .chart) b {
    font-size: 21px;
  }
  .sthumb.paper .a {
    background: var(--p3);
    box-shadow: inset 0 3px 5px rgba(0, 0, 0, 0.4), inset 0 0 0 5px var(--p2);
  }
  .sthumb.chart .a {
    border: 1px solid var(--af-accent);
    outline: 2px dotted var(--mute);
    outline-offset: 2px;
  }
  .sthumb.arch .a {
    border-radius: 99px 99px 4px 4px;
    background: var(--af-accent);
    color: var(--af-bg);
  }
  .sthumb.well .a {
    border-radius: 16px;
    box-shadow: var(--well);
  }
  .sthumb.cut .a {
    border: var(--cb);
    border-width: 1px;
    border-radius: 56% 44% 48% 52% / 50% 56% 44% 50%;
    background: var(--af-accent);
    color: var(--card);
  }
  .sthumb.frame .a {
    border: 1.5px solid color-mix(in srgb, var(--af-ink) 72%, transparent);
    outline: 1px solid var(--mute);
    outline-offset: -9px;
  }
  /* Mittelachse */
  .sthumb:is(.axis, .dial, .neon, .lens) {
    grid-template: 1fr auto / 1fr;
    justify-items: center;
  }
  .sthumb:is(.axis, .dial, .neon, .lens) .a {
    grid-row: auto;
    align-content: center;
    justify-items: center;
    padding: 0 12px;
    background: none;
    border: 0;
  }
  .sthumb:is(.axis, .dial, .neon, .lens) .b {
    justify-items: center;
    width: 70%;
  }
  .sthumb.axis .b {
    background: none;
    border: 0;
    border-top: 1px solid var(--af-accent);
    border-radius: 0;
  }
  .sthumb.dial .a {
    border: 1px dotted var(--af-ink);
    border-bottom: 0;
    border-radius: 60px 60px 0 0;
  }
  .sthumb.neon .b {
    border: 1px solid var(--af-accent);
    border-radius: 6px;
  }
  .sthumb.lens .b {
    border-radius: 20px;
    width: 86%;
    box-sizing: border-box;
  }
  /* Zahl oben, Satz darunter über die ganze Breite */
  .sthumb:is(.flap, .tube, .sign, .pill, .led, .mast, .poster, .term, .mark, .device) {
    grid-template: 1fr auto / 1fr;
  }
  .sthumb:is(.flap, .tube, .sign, .pill, .led, .mast, .poster) .a {
    grid-row: auto;
    align-content: center;
    justify-self: start;
    background: none;
    border: 0;
    padding: 0 4px;
  }
  .sthumb:is(.flap, .tube, .led) b {
    font-size: 38px;
  }
  .sthumb.flap b {
    padding: 2px 6px;
    border-radius: 4px;
    background: linear-gradient(transparent calc(50% - 1px), #000 0 calc(50% + 1px), transparent 0), var(--flap);
    color: #f4f1e8;
  }
  .sthumb.tube b {
    padding: 3px 7px;
    border: 1px solid var(--af-accent);
    border-radius: 14px 14px 3px 3px;
  }
  .sthumb.sign .a {
    justify-self: stretch;
    background: #ffc400;
    color: #141414;
    grid-auto-flow: column;
    justify-content: start;
    align-items: center;
    gap: 8px;
  }
  .sthumb.sign i {
    width: 22px;
    height: 22px;
    border-radius: 3px;
    background: #141414;
  }
  .sthumb.pill .a {
    padding: 2px 14px;
    border-radius: 99px;
    background: var(--af-accent);
    color: #fff;
  }
  .sthumb.pill .b {
    margin-left: 22px;
    border-radius: 99px;
    padding: 7px 14px;
  }
  .sthumb:is(.mast, .poster) .b {
    order: -1;
    background: none;
    border: 0;
    border-bottom: 1px solid var(--af-ink);
    border-radius: 0;
  }
  .sthumb.mast .b {
    border-bottom-width: 1px;
  }
  .sthumb.poster {
    grid-template: auto 1fr / 1fr;
  }
  .sthumb.mast {
    grid-template: auto 1fr / 1fr;
  }
  .sthumb.poster b {
    font-size: 54px;
    letter-spacing: -0.05em;
  }
  .sthumb:is(.term, .mark, .device) .a {
    grid-row: 1 / 3;
    align-content: center;
  }
  .sthumb:is(.term, .mark, .device) .b {
    display: none;
  }
  .sthumb.mark .a {
    border-radius: 14px;
    position: relative;
  }
  .sthumb.mark i {
    position: absolute;
    top: 8px;
    right: 8px;
    width: 7px;
    height: 7px;
  }
  .sthumb.term .a {
    border-top: 7px solid color-mix(in srgb, var(--af-ink) 12%, transparent);
  }
  .sthumb.device .a {
    background: radial-gradient(circle, color-mix(in srgb, var(--af-ink) 50%, transparent) 0 0.7px, transparent 1.1px) 0 0 / 4px 4px, var(--card);
    background-clip: content-box, border-box;
    background-origin: content-box, border-box;
    padding: 12px 10px 12px 58%;
    background-repeat: repeat;
    position: relative;
  }
  .sthumb.device b {
    position: absolute;
    left: 12px;
    bottom: 26px;
  }
  .sthumb.device :is(i, u) {
    position: absolute;
    left: 13px;
    bottom: 14px;
    width: 30%;
  }
  .sthumb.device i {
    width: 7px;
    height: 7px;
    bottom: auto;
    top: 13px;
  }
  /* zwei Spalten */
  .sthumb:is(.split, .low, .slab) {
    grid-template: 1fr / 1.2fr 1fr;
  }
  .sthumb:is(.split, .low) :is(.a, .b),
  .sthumb.slab .b {
    grid-row: auto;
    background: none;
    border: 0;
  }
  .sthumb.split b {
    font-size: 46px;
  }
  .sthumb.split .a {
    align-content: center;
  }
  .sthumb:is(.low, .slab) .a {
    order: 1;
    grid-row: auto;
    align-content: end;
  }
  .sthumb:is(.low, .slab) .b {
    align-content: end;
  }
  .sthumb.slab .a {
    background: var(--af-accent);
    color: #fbf6ea;
    border: 0;
    align-content: space-between;
  }
  .sthumb.slab i {
    background: currentColor;
  }
  .sthumb .b u:first-child {
    width: 44%;
    background: var(--af-accent);
  }
`;
