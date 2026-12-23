// Piktogramme für Ereignisse (Countdown): zweifarbig – Linie in Schriftfarbe, Fläche (.f) in einem Hauch Akzent, passt so zu jedem Stil
import { svg, type SVGTemplateResult, type TemplateResult } from "lit";
import { unsafeSVG } from "lit/directives/unsafe-svg.js";
import { anyIcon } from "../icons";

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
  ["sun", /sunny|sommer|summer|[eé]t[eé]\b|zomer/],
];

const motif = (text: string): string | undefined => WORDS.find(([, re]) => re.test(text.toLowerCase()))?.[0];

/** Motiv zum Ereignis: das gewählte Icon gewinnt, sonst entscheidet der Name; nichts erkannt = Kalender */
export const pictogramOf = (icon?: string, name = ""): string | undefined => (icon ? (ART[icon] ? icon : motif(icon.replace(/^mdi:/, ""))) : (motif(name) ?? "calendar"));

/** Je näher der Tag, desto lebhafter: Faktor auf die Dauer der Bewegung */
export const pictogramTempo = (days: number): number => (days <= 1 ? 0.6 : days <= 7 ? 0.8 : days <= 30 ? 1.2 : 1.8);

/** Piktogramm, mit days bewegt – für gewählte Icons ohne eigenes Motiv das Icon selbst */
export const pictogram = (icon?: string, name?: string, days?: number): SVGTemplateResult | TemplateResult => {
  const key = pictogramOf(icon, name);
  if (!key) return anyIcon(icon);
  return svg`<svg class="picto ${days == null ? "" : `sc sc-pic sc-${key}`}" style="--sc-t:${pictogramTempo(days ?? 0)}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="sc-all">${unsafeSVG(ART[key])}</g></svg>`;
};
