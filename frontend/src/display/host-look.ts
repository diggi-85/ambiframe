// Farben und Schriften des Displays: aus Stil, Palette, HA-Theme, Cover, Foto oder Tageszeit – gesetzt am Host, damit alles darunter ihnen folgt
import type { AfDisplay } from "./display";
import { CARD_STYLES, CARD_TOKENS, type ColorSource, MIN_CONTRAST, PALETTES, THEME_DEFS, dataHue, dayHue, haThemeLook, haThemeName, legible, liquidCard, motionOf, motionVars, shadeOf, sunLight, tint, tonesOf } from "../styles";
import { type Hsl, loadPalette } from "./cover";
import { customStyle } from "../util";
import { fontStack } from "../fonts";
import { toHsl } from "../recolor";
import { variableWeight, weightShift } from "../breathe";

/** Liquid Glass braucht backdrop-filter; „weniger Transparenz“ im System bleibt klassisch (einmal geprüft) */
let liquidOk: boolean | undefined;
const liquidSupported = (): boolean =>
  (liquidOk ??=
    typeof CSS !== "undefined" &&
    !!(CSS.supports?.("backdrop-filter", "blur(1px)") || CSS.supports?.("-webkit-backdrop-filter", "blur(1px)")) &&
    !globalThis.matchMedia?.("(prefers-reduced-transparency: reduce)").matches);

export class HostLook {
  /** Farben aus dem laufenden Cover (design.cover_colors) */
  coverPal?: Hsl[];
  private coverUrl?: string;
  private coverClear?: number;
  private coverGen = 0;
  /** Farben aus dem gerade gezeigten Foto (design.photo_colors) */
  private photoPal?: Hsl[];
  private photoUrl?: string;
  private artLook = "";
  private fading = false;
  /** Diese Werte hat das Umfärben gesetzt (nicht der Nutzer) */
  dyed = new Set<string>();

  constructor(private readonly d: AfDisplay) {}

  /** Nach jedem Zeichnen: Akzent, Flächen und Schriften aus Design, HA-Theme, Palette und Cover an den Host */
  apply(): void {
    // Akzentfarbe und Schriften aus dem Design direkt am Host – so gelten sie auch für abgeleitete Werte
    const design = this.d.config?.design;
    const set = (name: string, value?: string) => (value ? this.d.style.setProperty(name, value) : this.d.style.removeProperty(name));
    // Farbpalette unter den eigenen Farben
    // Hemma-Stile und „Wie mein HA-Theme“: Farben, Schrift, Ecken live aus dem HA-Theme – eigene Werte gehen vor
    const themes = (this.d.hass as { themes?: unknown } | undefined)?.themes;
    const ht = haThemeLook(themes, haThemeName(this.d.theme, this.d.display?.design?.ha_theme ?? design?.ha_theme, themes), this.d.mode);
    const src = this.colorSource(this.d.mode);
    const c = src.set!;
    const dyed = Object.entries(tint(this.d.theme, this.d.mode, src)).map(([k, v]) => [`--af-${k}`, v] as const);
    const styled = `${this.d.theme}|${this.d.mode}`;
    if (this.artLook === styled && this.d.style.getPropertyValue("--af-bg-art") !== (dyed.find(([k]) => k === "--af-bg-art")?.[1] ?? "")) this.fadeArt();
    this.artLook = styled;
    for (const name of this.dyed) if (!dyed.some(([k]) => k === name)) set(name);
    const mix = (color: string | undefined, pct: number) => (color ? `color-mix(in srgb, ${color} ${pct}%, transparent)` : undefined);
    // Lesbarkeit: kleinere Texte größer, gedämpfte Schrift kräftiger (Display vor Design)
    const size = (this.d.kids && this.d.display?.kids_text_size) || (this.d.display?.text_size ?? design?.text_size ?? "normal");
    set("--af-fs", size === "large" ? "1.15" : size === "xlarge" ? "1.3" : size === "far" ? "1.3" : undefined);
    // aus der Ferne: Kleingedrucktes entfällt (widgetStyles) · Zahlen und Balken ohne Bewegung, wenn abgeschaltet
    set("--af-far", size === "far" ? "1" : undefined);
    // Bewegung von Balken, Kurven und Ringen: eigene Wahl oder passend zum Stil dieses Displays
    for (const [k, v] of Object.entries(motionVars(motionOf(design, undefined, this.d.theme)))) set(k, v);
    // Nachtseite in tiefem Rot statt Bernstein (Nachtfarbe „Rot“)
    set("--af-night-rgb", this.d.display?.night?.tone === "red" ? "122, 30, 18" : undefined);
    const high = (this.d.display?.contrast ?? design?.contrast) === "high";
    set("--af-c2", high ? "0.9" : undefined);
    set("--af-c3", high ? "0.72" : undefined);
    const ink = c.ink ?? (high ? "var(--af-ink)" : undefined);
    set("--af-accent", c.accent ?? design?.accent);
    set("--af-accent-soft", mix(c.accent ?? design?.accent, 14));
    set("--af-bg", c.bg);
    set("--af-ink", c.ink);
    set("--af-ink-2", mix(ink, high ? 86 : 66));
    set("--af-ink-3", mix(ink, high ? 66 : 40));
    // Akzent und Grün als kleine Schrift: auch bei eigenen Farben lesbar nachziehen
    const base = THEME_DEFS.find((x) => x.id === this.d.theme)?.[this.d.mode];
    const asText = (own?: string) => own && legible(own, MIN_CONTRAST["accent-text"], c.ink ?? base?.ink ?? "", c.bg ?? base?.bg ?? "", c.card ? undefined : base?.card);
    set("--af-accent-text", asText(c.accent ?? design?.accent ?? (c.bg ? base?.accent : undefined)));
    set("--af-good-text", asText(c.good ?? (c.bg ? base?.good : undefined)));
    set("--af-lead", c.ink);
    set("--af-line", mix(ink, high ? 20 : 12));
    set("--af-surface", mix(c.ink, 5));
    // Kartenstil aller Widgets – eine eigene Kartenfarbe geht vor (außer bei „nur Umriss“ und „ohne Fläche“)
    const def = THEME_DEFS.find((x) => x.id === this.d.theme);
    const cs: Partial<Record<string, string>> = { ...(design?.card_style ? CARD_STYLES[design.card_style] : {}) };
    // Liquid Glass: Milchglas-Karten mit Lichtkante nach dem Sonnenstand – ohne backdrop-filter oder bei „weniger Transparenz“ klassisch
    // Stil „Liquid Glass“ bringt sie selbst mit – nur „klassisch“ schaltet sie dort ab
    const liquid = design?.glass === "liquid" || (this.d.theme === "liquid" && design?.glass !== "classic");
    if (liquid && !this.d.eink && liquidSupported()) {
      const sun = this.d.hass?.states["sun.sun"]?.attributes;
      const own = (k: "card-filter" | "card-shadow") => cs[`--af-${k}`] ?? def?.[this.d.mode][k];
      Object.assign(cs, liquidCard(own("card-filter"), own("card-shadow"), this.d.mode, sunLight(sun?.azimuth, sun?.elevation)));
    }
    const bare = design?.card_style === "outline" || design?.card_style === "none";
    for (const name of CARD_TOKENS) set(name, cs[name]);
    // Die Karte einer Palette behält die Durchsicht des Stils (tint) – fest gesetzt wird nur die eigene, die des HA-Themes und wo der Stil keine hat
    const card = design?.colors?.[this.d.mode]?.card || c.card_opacity != null || (ht.colors.card && !PALETTES[design?.palette ?? ""]) || !def?.[this.d.mode].card;
    set("--af-card", c.card && card && !bare ? mix(c.card, Number(c.card_opacity ?? 100)) : cs["--af-card"]);
    set("--af-good", c.good);
    set("--af-alert", c.alert);
    set("--af-cold", c.cold);
    set("--af-warn", ht.warn);
    set("--af-card-radius", design?.radius != null ? `${design.radius}px` : ht.radius);
    set("--af-display", fontStack(design?.fonts?.display) || ht.font);
    // eine Schrift für alles: Die eigene Titelschrift gilt auch für Texte, solange dort keine andere gewählt ist
    set("--af-sans", fontStack(design?.fonts?.text) || fontStack(design?.fonts?.display) || ht.font);
    // Schrift atmet mit dem Tag: nur variable Titelschriften, nie bei E-Ink, Standbild oder „weniger Bewegung“
    const breathe =
      design?.type_breathe && !this.d.eink && !this.d.still && !matchMedia("(prefers-reduced-motion: reduce)").matches && variableWeight(fontStack(design?.fonts?.display) || ht.font || def?.shared.display);
    set("--af-clock-weight-shift", breathe ? String(weightShift(new Date())) : undefined);
    // Farben vom Cover zuletzt – sie gehen vor Stil und eigenen Farben, solange Musik läuft
    // Tagesverlauf: wie die Cover-Farben, nur nach der Uhrzeit (Cover geht vor)
    // E-Ink: keine Farben aus Cover oder Tageszeit (Graustufen, kein Überblenden)
    // Kartenstil und eigene Kartenfarbe bleiben
    const mine = dyed.filter(([k]) => !(k in cs) && !(high && /^--af-(ink-[23]|line)$/.test(k)) && !(k === "--af-card" && c.card && card && !bare));
    for (const [k, v] of mine) if (this.d.style.getPropertyValue(k) !== v) set(k, v);
    this.dyed = new Set(mine.map(([k]) => k));
    // Eigenes CSS als letzter Stil im Shadow-DOM
    customStyle(this.d.renderRoot, design?.css);
  }

  /** Farben blenden selbst über (auch die des bewegten Bildes), ein Hintergrundbild nicht: Das alte liegt kurz über dem neuen und löst sich auf */
  private fadeArt(): void {
    const root = this.d.renderRoot.querySelector("af-ground")?.shadowRoot?.querySelector(".root");
    if (!root || this.fading || this.d.eink || this.d.still || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { backgroundImage, backgroundSize } = getComputedStyle(root);
    const old = document.createElement("div");
    if (backgroundImage === "none" || !old.animate) return;
    Object.assign(old.style, { position: "absolute", inset: "0", pointerEvents: "none", backgroundImage, backgroundSize });
    root.after(old);
    this.fading = true;
    const done = () => (old.remove(), (this.fading = false));
    old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 2000, easing: "ease" }).finished.then(done, done);
  }

  /** Woher die Farben gerade kommen – auch für Seiten mit eigenem Stil und für Flächen auf Fotos (page.ts) */
  colorSource(mode: "light" | "dark"): ColorSource {
    const design = this.d.config?.design;
    const themes = (this.d.hass as { themes?: unknown } | undefined)?.themes;
    const ht = haThemeLook(themes, haThemeName(this.d.theme, this.d.display?.design?.ha_theme ?? design?.ha_theme, themes), mode);
    const own = design?.colors?.[mode];
    const set = { ...ht.colors, ...(design?.accent && { accent: design.accent }), ...(this.d.eink ? {} : PALETTES[design?.palette ?? ""]?.[shadeOf(this.d.theme, mode)]), ...own };
    if (this.d.eink) return { set };
    // in Schritten von 4° – sonst würde der ganze Stil jede Minute (oder mit jedem Messwert) neu gefärbt
    const now = dataHue(this.d.hass, design?.data_color) ?? (design?.palette === "tagesverlauf" ? dayHue(new Date()) : undefined);
    const hue = now === undefined ? undefined : Math.round(now / 4) * 4;
    const tone = hue !== undefined ? { h: hue, s: 0.6, l: 0.5 } : design?.palette === "eigen" ? toHsl(design.tone ?? "") : undefined;
    const tones = this.coverPal ?? this.photoPal ?? (tone && tonesOf(tone));
    return { set, tones, motif: design?.motif };
  }

  /** Cover des laufenden Players beobachten; nach 15 s ohne Musik zurück zu den Farben des Stils */
  watchCover(): void {
    const design = this.d.config?.design;
    const states = this.d.hass?.states ?? {};
    const players = design?.cover_players?.length ? design.cover_players : Object.keys(states).filter((id) => id.startsWith("media_player."));
    const pic = design?.cover_colors
      ? players.map((id) => states[id]).find((s) => s?.state === "playing" && s.attributes.entity_picture)?.attributes.entity_picture
      : undefined;
    if (typeof pic === "string") {
      clearTimeout(this.coverClear);
      this.coverClear = undefined;
      if (pic === this.coverUrl) return;
      this.coverUrl = pic;
      const gen = ++this.coverGen;
      void loadPalette(pic).then((pal) => {
        if (gen !== this.coverGen || !pal) return;
        this.coverPal = pal;
        this.d.requestUpdate();
      });
      return;
    }
    if (!this.coverPal || this.coverClear) return;
    const reset = () => {
      this.coverPal = this.coverUrl = this.coverClear = undefined;
      this.coverGen++;
      this.d.requestUpdate();
    };
    // Ausgeschaltet: sofort zurück; sonst Pause zwischen zwei Titeln abwarten
    if (!design?.cover_colors) reset();
    else this.coverClear = window.setTimeout(reset, 15e3);
  }

  /**
   * Foto der obersten Seite: dessen Farben übernehmen (design.photo_colors) – fremde Bilder ohne CORS bleiben beim Stil.
   * Die Farben bleiben auf den Seiten danach, bis das nächste Foto kommt: Auf der Fotoseite selbst verdeckt das Bild den Hintergrund.
   */
  watchPhoto(): void {
    const top = this.d.layers.filter((l) => !l.leaving).at(-1);
    const on = this.d.config?.design?.photo_colors && !this.d.eink;
    const url = on ? (top?.page.background?.type === "photo" && top.photo?.url) || this.photoUrl : undefined;
    if (url === this.photoUrl) return;
    this.photoUrl = url;
    if (!url) {
      if (this.photoPal) (this.photoPal = undefined), this.d.requestUpdate();
      return;
    }
    void loadPalette(url).then((pal) => {
      if (url !== this.photoUrl) return;
      this.photoPal = pal ?? undefined;
      this.d.requestUpdate();
    });
  }
}
