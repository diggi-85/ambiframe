// Farbwahl mit Bildern: jede Palette zeigt den gewählten Stil in ihren Farben – im Studio und im Einrichtungsassistenten
import { css, html, nothing } from "lit";
import { t } from "../i18n";
import { toHsl } from "../recolor";
import { dayHue, hasMotif, PALETTE_GROUPS, PALETTES, shadeOf, THEME_DEFS, tonesOf, type ColorSource } from "../styles";
import { styleThumb } from "./style-thumb";

export interface ColorChoice {
  palette?: string;
  /** Farbe der Palette „eigen“ */
  tone?: string;
  cover_colors?: boolean;
  photo_colors?: boolean;
  motif?: string;
}

/** Vorschlag, bis eine eigene Farbe gewählt ist */
export const FIRST_TONE = "#3f7d8c";
/** Beispiele für „Cover“ und „Foto“ */
const COVER = [{ h: 345, s: 0.7, l: 0.5 }, { h: 28, s: 0.75, l: 0.5 }, { h: 265, s: 0.5, l: 0.5 }];
const PHOTO = [{ h: 165, s: 0.45, l: 0.4 }, { h: 200, s: 0.5, l: 0.5 }, { h: 45, s: 0.6, l: 0.5 }];

export const sourceOf = (id: string | undefined, theme: string, mode: "light" | "dark", tone?: string): ColorSource =>
  id === "tagesverlauf"
    ? { tones: tonesOf({ h: dayHue(new Date()), s: 0.6, l: 0.5 }) }
    : id === "eigen"
      ? { tones: tonesOf(toHsl(tone ?? FIRST_TONE) ?? toHsl(FIRST_TONE)!) }
      : { set: PALETTES[id ?? ""]?.[shadeOf(theme, mode)] };

/** Name ohne den Zusatz in Klammern, der steht klein darunter */
const parts = (name: string): [string, string] => {
  const m = /^(.*?) \((.*)\)$/.exec(name);
  return m ? [m[1], m[2]] : [name, ""];
};

export const paletteName = (id?: string): string =>
  id === "tagesverlauf" ? t("Tagesverlauf") : id === "eigen" ? t("Eigene Farbe") : PALETTES[id ?? ""] ? parts(t(PALETTES[id!].name))[0] : t("Farben des Stils");

export const palettePicker = (o: {
  theme: string;
  mode: "light" | "dark";
  value: ColorChoice;
  set: (change: ColorChoice) => void;
  /** Nur ansehen: Palette unter der Maus (undefined = nichts) */
  peek?: (change?: ColorChoice) => void;
}) => {
  const { theme, mode, value: v, set, peek } = o;
  if (THEME_DEFS.find((x) => x.id === theme)?.still) return html`<p class="muted">${t("Dieser Stil bleibt schwarz-weiß – Farben gelten, sobald du einen anderen wählst.")}</p>`;
  const look = (change: ColorChoice) => ({
    onEnter: () => peek?.(change),
    onLeave: () => peek?.(),
  });
  const card = (name: string, note: string, src: ColorSource, on: boolean, change: ColorChoice, badge: unknown = nothing) => {
    const { onEnter, onLeave } = look(change);
    return html`<button class="pal ${on ? "on" : ""}" aria-pressed=${on ? "true" : "false"} title=${note} @mouseenter=${onEnter} @mouseleave=${onLeave} @focus=${onEnter} @blur=${onLeave} @click=${() => (peek?.(), set(change))}>
      <span class="pic">${styleThumb(theme, mode, src)}${badge}</span><b>${name}</b><small>${note}</small>
    </button>`;
  };
  const palette = (id: string) => {
    const [name, note] = parts(t(PALETTES[id].name));
    // Ihre Farben als Punkte: In hellen Stilen sähen sich die Bilder sonst zu ähnlich
    const { light, dark } = PALETTES[id];
    const dots = html`<i class="dots">${[light.accent, dark.accent, dark.bg].map((c) => html`<i style="background:${c}"></i>`)}</i>`;
    return card(name, note, sourceOf(id, theme, mode), v.palette === id, { palette: id }, dots);
  };
  const tone = v.tone ?? FIRST_TONE;
  return html`<div class="group auto-colors">
      <span class="glabel">${t("Folgt von selbst")}</span>
      <div class="pals">
        ${card(t("Cover"), t("solange Musik läuft"), { tones: COVER }, !!v.cover_colors, { cover_colors: !v.cover_colors }, html`<i class="badge cover"></i>`)}
        ${card(t("Foto"), t("bis zum nächsten Foto"), { tones: PHOTO }, !!v.photo_colors, { photo_colors: !v.photo_colors }, html`<i class="badge photo"></i>`)}
        ${card(t("Tagesverlauf"), t("wandert mit der Uhrzeit"), sourceOf("tagesverlauf", theme, mode), v.palette === "tagesverlauf", { palette: v.palette === "tagesverlauf" ? undefined : "tagesverlauf" }, html`<i class="badge day"></i>`)}
      </div>
      <p class="muted small">${t("Der ganze Stil färbt sich mit, auch sein Bild im Hintergrund. Vorrang hat das Cover, dann das Foto, dann die Palette.")}</p>
    </div>
    <div class="group palettes">
      <span class="glabel">${t("Palette")}</span>
      <div class="pals">
        ${card(t("Farben des Stils"), t("wie entworfen"), {}, !v.palette, { palette: undefined })}
        ${card(t("Eigene Farbe"), t("färbt den ganzen Stil"), sourceOf("eigen", theme, mode, tone), v.palette === "eigen", { palette: "eigen", tone })}
      </div>
      ${v.palette === "eigen"
        ? html`<label class="tone"><input type="color" aria-label=${t("Eigene Farbe")} .value=${tone} @change=${(e: Event) => set({ tone: (e.target as HTMLInputElement).value })} /><span>${t("Ton wählen – Helligkeit und Kontrast passt der Stil an")}</span></label>`
        : nothing}
      ${PALETTE_GROUPS.map(([group, ids]) => html`<span class="glabel">${t(group)}</span><div class="pals">${ids.map(palette)}</div>`)}
    </div>
    ${hasMotif(theme)
      ? html`<div class="group motif">
          <span class="glabel">${t("Bild im Hintergrund")}</span>
          <div class="chips">
            ${([[undefined, "in den gewählten Farben"], ["style", "immer in den Farben des Stils"], ["none", "ohne Bild"]] as [string | undefined, string][]).map(
              ([id, name]) => html`<button class="chip ${v.motif === id ? "on" : ""}" aria-pressed=${v.motif === id ? "true" : "false"} @click=${() => set({ motif: id })}>${t(name)}</button>`,
            )}
          </div>
        </div>`
      : nothing}`;
};

export const paletteCss = css`
  .pals {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
    gap: 8px;
  }
  .glabel {
    display: block;
    margin-bottom: 8px;
    font-size: 14px;
    font-weight: 500;
    opacity: 0.8;
  }
  .group + .group {
    margin-top: 18px;
  }
  .pals + p {
    margin-top: 10px;
  }
  .pals + .glabel {
    margin-top: 16px;
  }
  .pal {
    display: grid;
    align-content: start;
    padding: 0;
    overflow: hidden;
    text-align: left;
    border-radius: 10px;
  }
  .pal .pic {
    position: relative;
    display: block;
    min-width: 0;
  }
  .pal b,
  .pal small {
    padding: 0 10px;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .pal b {
    padding-top: 7px;
    font-size: 13px;
    font-weight: 500;
  }
  .pal small {
    padding-bottom: 8px;
    line-height: 1.3;
    font-size: 11.5px;
    opacity: 0.7;
  }
  .pal.on {
    border-color: var(--s-acc, var(--acc));
    box-shadow: 0 0 0 2px var(--s-acc, var(--acc));
  }
  .badge {
    position: absolute;
    right: 8px;
    bottom: 8px;
    width: 30px;
    height: 30px;
    border-radius: 5px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
  }
  .dots {
    position: absolute;
    right: 7px;
    bottom: 7px;
    display: flex;
  }
  .dots i {
    width: 20px;
    height: 20px;
    margin-left: -6px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 1px 5px rgba(0, 0, 0, 0.3);
  }
  .badge.cover {
    background: radial-gradient(circle at 68% 34%, #f6a25c 0 24%, transparent 25%), linear-gradient(160deg, #c22d52, #5b2f86);
  }
  .badge.photo {
    width: 40px;
    border: 2px solid #fff;
    background: linear-gradient(168deg, transparent 52%, #2c6b58 53%), linear-gradient(192deg, transparent 44%, #4d8f7c 45%), linear-gradient(#a9d3e6, #f5e3b8);
  }
  .badge.day {
    border-radius: 50%;
    background: conic-gradient(#33489c, #7c5fc0, #f0935a, #f3cf62, #57b6d8, #f0a552, #c05aa6, #33489c);
  }
  .tone {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 12px 0 4px;
  }
  .tone input {
    flex: none;
    width: 52px;
    height: 36px;
    padding: 2px;
    cursor: pointer;
  }
`;
