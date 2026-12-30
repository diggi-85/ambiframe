// Bewegte Bilder zum Aussuchen: die echten Zeichnungen in den Farben des Stils. Sie stehen still und bewegen sich, sobald man darauf zeigt.
import { css, html, nothing } from "lit";
import { t } from "../i18n";
import { SCENES, SCENE_GROUPS, hasFigures, type SceneKind } from "../scenes";
import { THEME_DEFS, pageLook, seasonTheme, type ColorSource } from "../styles";
import type { AfScene } from "../display/scene";
import "../display/scene";

export const STRENGTHS: [1 | 2 | 3, string][] = [
  [1, "dezent"],
  [2, "mittel"],
  [3, "deutlich"],
];

const run = (on: boolean) => (e: Event) => {
  const scene = (e.currentTarget as HTMLElement).querySelector<AfScene>("af-scene");
  if (scene) scene.rest = !on;
};

/** Ein Bild als Knopf; name/note weichen für „passend zum Stil“ ab */
export const sceneTile = (kind: SceneKind, on: boolean, pick: () => void, mode: "light" | "dark", name: string = t(SCENES[kind][0]), note?: string, strength: 1 | 2 | 3 = 2) => html`<button
  type="button"
  class="scn ${on ? "on" : ""}"
  aria-pressed=${on ? "true" : "false"}
  title=${t(SCENES[kind][1])}
  @click=${pick}
  @pointerenter=${run(true)}
  @pointerleave=${run(false)}
  @focus=${run(true)}
  @blur=${run(false)}
>
  <span class="scn-pic" aria-hidden="true"><af-scene small rest .kind=${kind} .w=${176} .h=${110} .at=${40} .strength=${strength} .speed=${"normal"} .dark=${mode === "dark"}></af-scene></span>
  <b>${name}</b>${note ? html`<small>${note}</small>` : nothing}
</button>`;

/** Rahmen mit den Farben des Stils – darin stehen die Bilder */
export const sceneLook = (theme: string, mode: "light" | "dark", src?: ColorSource): string => {
  const id = theme === "saisonal" ? seasonTheme(new Date()) : THEME_DEFS.some((x) => x.id === theme) ? theme : "signature";
  return `${pageLook(id, mode, src)};--scn-art:${hasFigures(id) ? "none" : "var(--af-bg-art, none)"}`;
};

export const sceneGallery = (value: string | undefined, pick: (kind: SceneKind) => void, mode: "light" | "dark") =>
  SCENE_GROUPS.map(
    ([group, kinds]) => html`<span class="scn-group">${t(group)}</span>
      <div class="scns">${kinds.map((k) => sceneTile(k, value === k, () => pick(k), mode))}</div>`,
  );

export const sceneGalleryCss = css`
  .scns {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(128px, 1fr));
    gap: 10px;
    margin-bottom: 14px;
  }
  .scn-group {
    display: block;
    margin: 0 0 8px;
    font-size: 14px;
    font-weight: 500;
    opacity: 0.72;
  }
  .scn {
    display: grid;
    align-content: start;
    gap: 6px;
    min-width: 0;
    padding: 6px 6px 8px;
    border: 1px solid var(--s-line, var(--line, var(--divider-color, rgba(127, 127, 127, 0.3))));
    border-radius: 12px;
    background: var(--s-card, transparent);
    color: inherit;
    font: inherit;
    font-size: 13px;
    line-height: 1.25;
    text-align: left;
    cursor: pointer;
    /* 48 Zeichnungen: nur malen, was gerade zu sehen ist */
    content-visibility: auto;
    contain-intrinsic-size: auto 128px;
  }
  .scn b {
    padding: 0 4px;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .scn small {
    padding: 0 4px;
    font-size: 12px;
    opacity: 0.72;
  }
  .scn.on {
    border-color: var(--s-acc, var(--primary-color, #03a9f4));
    box-shadow: 0 0 0 2px var(--s-acc, var(--primary-color, #03a9f4));
  }
  .scn-pic {
    position: relative;
    display: block;
    aspect-ratio: 176 / 110;
    border-radius: 8px;
    overflow: hidden;
    background: var(--scn-art, none) center / cover, var(--af-bg, #111);
    container-type: inline-size;
  }
  /* gezeichnet in 176 × 110, auf die Breite der Kachel gebracht (tan/atan2 macht aus zwei Längen eine Zahl) */
  .scn-pic af-scene {
    width: 176px;
    height: 110px;
    right: auto;
    bottom: auto;
    transform-origin: 0 0;
    transform: scale(tan(atan2(100cqw, 176px)));
  }
`;
