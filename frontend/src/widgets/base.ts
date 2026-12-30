// Basisklasse aller Widgets: bekommt hass, Optionen und den Display-Kontext
import { LitElement, type CSSResultGroup, type PropertyValues } from "lit";
import type { DisplayContext } from "../data";
import { MOTION_BASE, motionOf, widgetStyles, type Motion } from "../styles";
import type { Hass } from "../types";

/** Stufen der Auto-Anpassung: [Zeilenabstand, Schrift] */
const FIT_STEPS: [number, number][] = [
  [0.94, 1],
  [0.85, 1],
  [0.65, 1],
  [0.45, 0.94],
  [0.35, 0.88],
  [0.3, 0.82],
];
/** … und umgekehrt, wenn in einer Karte viel leer bleibt: lange nur Luft zwischen den Zeilen, erst dann größere Schrift */
const GROW_STEPS: [number, number][] = [
  [1.3, 1],
  [1.6, 1],
  [1.6, 1.1],
  [1.9, 1.1],
  [1.9, 1.2],
  [2.2, 1.2],
  [2.2, 1.3],
  [2.6, 1.3],
];

/**
 * Zahl in einem Text – für „Zahlen, die sich bewegen“: Vorspann, Wert, Nachkommastellen, Trennzeichen, Rest.
 * null, wenn der Text nicht genau eine schlichte Zahl enthält (Uhrzeit, Spanne, Tausenderpunkt).
 */
export const parseCount = (text: string): { pre: string; post: string; sep: string; decimals: number; value: number; minus: string } | null => {
  const m = /^([^\d]*?)([-−]?)(\d+(?:[.,]\d+)?)([^\d]*)$/s.exec(text);
  if (!m) return null;
  const [, pre, minus, num, post] = m;
  const sep = /[.,]/.exec(num)?.[0] ?? "";
  const decimals = sep ? num.length - num.indexOf(sep) - 1 : 0;
  if (decimals === 3) return null; // 1.234 ist eher ein Tausenderpunkt
  return { pre, post, sep, decimals, minus: minus || "-", value: (minus ? -1 : 1) * parseFloat(num.replace(",", ".")) };
};

/** Darstellung nach Größe („Bento“): kompakt = nur das Wesentliche, normal = wie bisher, ausführlich = mehr Information */
export type Density = "compact" | "normal" | "full";

/**
 * Grenzen in Bühnen-Pixeln (Größe der Kachel ohne Kartenrand): schmaler/niedriger als `compact` → kompakt,
 * mindestens `full` in Breite und Höhe → ausführlich. Ohne Grenze gibt es die Stufe nicht.
 */
export interface DensityLimits {
  compact?: [number, number];
  full?: [number, number];
}

/**
 * Schwellen je Kachel-Typ (Bühne 1280×800: Spalte ≈ 83 px, Zeile 74 px, Abstand 16 px; Karten ziehen bis 2 × 40 px Rand ab).
 * So gewählt, dass alle heutigen Größen aus Vorlagen, Beispielen und Testseiten „normal“ bleiben – auch auf 4:3, 16:9 und
 * hochkant gestapelt (siehe test/density.test.ts). Nur deutlich kleinere oder größere Kacheln wechseln die Stufe.
 */
export const DENSITY_LIMITS: Record<string, DensityLimits> = {
  // kompakt unter ~2½ Spalten oder ~2½ Zeilen; ausführlich ab ~7½ Spalten × 4 Zeilen (daneben die nächsten Tage) –
  // hochkant gestapelte Kacheln (volle Breite, aber 3–3½ Zeilen hoch) bleiben darunter
  weather: { compact: [220, 190], full: [700, 330] },
  // kompakt erst bei einer Zeile Höhe (eine 3×2-Karte mit breitem Rand bleibt normal)
  value: { compact: [140, 80] },
  // Preis, Einordnung und Balken brauchen ~4 Spalten × 4 Zeilen – darunter nur Preis und Ampelfarbe
  price: { compact: [330, 300] },
  // unter ~2½ Zeilen nur der nächste Termin; ausführlich ab ~6½ Spalten × 4 Zeilen (hochkant: volle Breite): großes Kalenderblatt, Schrift nach Inhalt
  agenda: { compact: [260, 200], full: [600, 330] },
  // das Raster mit großen Zahlen braucht ~4 Spalten × 4 Zeilen – darunter eine kompakte Liste
  rooms: { compact: [330, 300] },
  // Erzeugung/Verbrauch ohne Quellen-Zeilen und Balken unter ~3 Zeilen
  power: { compact: [300, 190] },
  // Personen ohne Ort und mit kleinem Bild unter ~2½ Zeilen
  persons: { compact: [240, 200] },
};

/** Stufe einer Kachel: eine gesetzte Option (options.density) gewinnt; unbekannte Größe (0, noch nicht gemessen) bleibt normal. */
export const densityOf = (w: number, h: number, limits: DensityLimits, option?: unknown): Density => {
  if (option === "compact" || option === "normal" || option === "full") return option;
  if (!w || !h) return "normal";
  const { compact, full } = limits;
  if (compact && (w < compact[0] || h < compact[1])) return "compact";
  if (full && w >= full[0] && h >= full[1]) return "full";
  return "normal";
};

/** Zustände, die „an“ bedeuten – darauf pulsiert die Kachel, sonst hüpft sie einmal */
const ACTIVE = new Set(["on", "open", "opening", "playing", "home", "detected", "unlocked", "heat", "cool", "cleaning", "active", "triggered", "running"]);

/** Was eine Kachel ihrer Großansicht mitgibt: je Eintrag die Optionen (zum Durchwischen), type = andere Ansicht als die Kachel */
export interface BigView {
  type?: string;
  items: Record<string, unknown>[];
  index: number;
}

export abstract class AfWidget extends LitElement {
  static properties = {
    hass: { attribute: false },
    options: { attribute: false },
    ctx: { attribute: false },
  };

  static styles: CSSResultGroup = widgetStyles;

  hass?: Hass;
  options: Record<string, any> = {};
  ctx?: DisplayContext;

  /** Inhalt der Großansicht (path = Weg des Klicks); undefined = gerade gibt es nichts zu zeigen */
  bigView?(path: EventTarget[]): BigView | undefined;

  /** Antippen in der Kachel selbst behandeln (path = Weg des Klicks); true = erledigt, der Tipp geht nicht weiter */
  pickItem?(path: EventTarget[]): boolean;

  private sizeWatch?: ResizeObserver;
  private stage?: Density;

  /**
   * Stufe nach Größe für diese Kachel – beim ersten Aufruf wird die Größe beobachtet und nur neu gezeichnet, wenn
   * sich die Stufe ändert. Spiegelt sie als Attribut (density), damit das CSS darauf reagieren kann.
   * `fixed`: Die Kachel hat eine feste Darstellung gewählt (variant/style) – die gewinnt, Stufe bleibt normal.
   */
  protected density(limits: DensityLimits, fixed = false): Density {
    if (fixed) {
      this.removeAttribute("density");
      return "normal";
    }
    const stage = densityOf(this.offsetWidth, this.offsetHeight, limits, this.options.density);
    if (!this.sizeWatch && typeof ResizeObserver !== "undefined") {
      this.sizeWatch = new ResizeObserver(() => {
        if (densityOf(this.offsetWidth, this.offsetHeight, limits, this.options.density) !== this.stage) this.requestUpdate();
      });
      this.sizeWatch.observe(this);
    }
    this.stage = stage;
    this.setAttribute("density", stage);
    return stage;
  }

  /**
   * Dürfen sich die gezeichneten Szenen bewegen? Nicht nachts, auf E-Ink, im Standbild, bei „Solange eine Seite steht: nichts“,
   * bei stiller Kachel oder options.animate = false. Steht als Attribut an der Kachel, das CSS hält danach alles an.
   */
  protected get lively(): boolean {
    const ctx = this.ctx;
    if (!ctx || ctx.still || ctx.night || this.options?.animate === false) return false;
    const m = ctx.motion ?? motionOf(ctx.config?.design, undefined, ctx.theme);
    return m.style !== "off" && m.idle !== "off";
  }

  protected update(changed: PropertyValues): void {
    this.toggleAttribute("lively", this.lively);
    super.update(changed);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.sizeWatch?.disconnect();
    this.sizeWatch = undefined;
  }

  /** Entitäten, deren Änderung ein Neuzeichnen auslöst – alles andere wird ignoriert. */
  protected watched(): (string | undefined)[] {
    return [];
  }

  /**
   * Passt der Inhalt nicht in den Kasten, erst die Zeilenabstände (--af-dense), dann die Schrift (--af-fs) schrittweise
   * verkleinern – statt in das Widget darunter zu laufen. Nach jedem Neuzeichnen neu, damit es auch wieder wächst.
   */
  protected updated(changed: PropertyValues): void {
    super.updated?.(changed);
    this.fitToBox();
    this.countUp();
  }

  private counts = new WeakMap<Element, { last: string; value: number; raf: number; safety?: number; trend?: number; reel?: Element; shown?: string }>();

  /**
   * Zahlen zählen zum neuen Wert, statt zu springen – beim Erscheinen der Seite von 0 (bei „dezent“ ab ~65 %), aber erst,
   * wenn der Seitenwechsel die Seite weitgehend eingeblendet hat (ctx.motionAt) plus Versatz der Karte. Ändert sich ein
   * Wert, während die Seite steht: gleiten (motion.when) und kurz hervorheben (motion.highlight). Nur auf einem Display,
   * nicht bei E-Ink/Vorschau-Standbild, „weniger Bewegung“, im Videostream oder im Hintergrund.
   */
  private countUp(): void {
    const ctx = this.ctx;
    if (!ctx || ctx.still || ctx.ticker === false || document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const m = ctx.motion ?? motionOf(ctx.config?.design, undefined, ctx.theme);
    const moving = m.style === "soft" || m.style === "spring";
    const els = this.renderRoot.querySelectorAll(".big.num, .v.num, .now.num, .val.num");
    if (!els.length) return;
    const ms = m.duration * 1000;
    let wait: number | undefined;
    for (const el of els) {
      const node = [...el.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && /\d/.test((n as Text).data)) as Text | undefined;
      const st = this.counts.get(el);
      // Steht noch, was wir zuletzt geschrieben haben, hat Lit nichts Neues gesetzt
      if (!node || node.data === st?.last) continue;
      cancelAnimationFrame(st?.raf ?? 0);
      clearTimeout(st?.safety);
      st?.reel?.remove();
      const target = node.data;
      const p = parseCount(target);
      const counts = moving && (m.count === "all" || (m.count === "big" && !el.classList.contains("val")));
      const changed = !!st && !!p && p.value !== st.value;
      if (changed && m.style !== "off") this.highlight(el, p!.value > st!.value, m, st!);
      // beim Erscheinen ab 0 (dezent: ab ~65 %), danach vom alten Wert – oder springen, wenn nur beim Seitenwechsel
      const from = st ? st.value : p ? (ctx.calm ? p.value : p.value * (m.strength === "subtle" ? 0.65 : 0)) : 0;
      if (changed && m.change === "roll" && m.when !== "page" && m.style !== "off" && (m.count === "all" || (m.count === "big" && !el.classList.contains("val")))) {
        const reel = this.roll(el, node, st!.shown ?? st!.last, p!.value > st!.value, ms);
        if (reel) {
          const state = { last: "", value: p!.value, raf: 0, trend: st!.trend, reel, shown: target, safety: 0 };
          state.safety = window.setTimeout(() => {
            reel.remove();
            state.last = node.data = target;
          }, ms + 60);
          this.counts.set(el, state);
          continue;
        }
      }
      if (!p || !counts || p.value === from || (st && m.when === "page")) {
        this.counts.set(el, { ...st, shown: undefined, reel: undefined, last: target, value: p?.value ?? from, raf: 0 });
        continue;
      }
      if (wait === undefined) {
        // erstes Erscheinen: auf den Seitenwechsel und die eigene Karte warten
        const cs = getComputedStyle(this);
        const stagger = (parseFloat(cs.getPropertyValue("--af-i")) || 0) * (parseFloat(cs.getPropertyValue("--af-stagger")) || 0);
        wait = st ? 0 : Math.max(0, (ctx.motionAt ?? 0) + stagger - performance.now());
      }
      const state: { last: string; value: number; raf: number; safety?: number; trend?: number } = { last: target, value: from, raf: 0, trend: st?.trend };
      this.counts.set(el, state);
      // Sicherheitsnetz: Hält der Browser die Animation an (Tab im Hintergrund), steht trotzdem der echte Wert da
      state.safety = window.setTimeout(() => {
        cancelAnimationFrame(state.raf);
        state.value = p.value;
        state.last = node.data = target;
      }, wait + ms + 300);
      const start = performance.now() + wait;
      // federnd: Nachschwingen je nach Größe der Änderung – kleine Änderungen schwingen kaum
      const rel = Math.min(1, Math.abs(p.value - from) / Math.max(Math.abs(p.value), Math.abs(from), 1e-9));
      const c1 = m.style === "spring" ? 1.2 * rel : 0;
      const ease = (k: number) => 1 + (c1 + 1) * (k - 1) ** 3 + c1 * (k - 1) ** 2;
      const step = (now: number) => {
        const k = Math.max(0, Math.min(1, (now - start) / ms));
        state.value = from + (p.value - from) * ease(k);
        const shown = Math.abs(state.value).toFixed(p.decimals).replace(".", p.sep || ".");
        state.last = node.data = k === 1 ? target : `${p.pre}${state.value < 0 ? p.minus : ""}${shown}${p.post}`;
        if (k < 1) state.raf = requestAnimationFrame(step);
      };
      step(performance.now());
    }
  }

  /**
   * Zählwerk: jede geänderte Ziffer rollt auf ihren neuen Wert. Der Textknoten von Lit bleibt stehen (leer), das Rollwerk steht
   * so lange direkt dahinter. Nicht möglich bei Schrift mit Farbverlauf – dann zählt die Zahl wie gewohnt.
   */
  private roll(el: Element, node: Text, before: string, up: boolean, ms: number): HTMLElement | undefined {
    const target = node.data;
    if (before === target || typeof el.animate !== "function" || getComputedStyle(el).backgroundClip === "text") return;
    const reel = document.createElement("span");
    reel.className = "reel";
    const old = before.trim().padStart(target.trim().length, " ").slice(-target.trim().length);
    [...target.trim()].forEach((c, i) => {
      if (!/\d/.test(c) || c === old[i]) return reel.append(c);
      const from = /\d/.test(old[i]) ? Number(old[i]) : 0;
      const steps = [from];
      while (steps.at(-1) !== Number(c)) steps.push((steps.at(-1)! + (up ? 1 : 9)) % 10);
      if (!up) steps.reverse();
      const cell = document.createElement("span");
      cell.className = "rd";
      const strip = document.createElement("span");
      const digit = (d: number | string) => Object.assign(document.createElement("i"), { textContent: String(d) });
      strip.append(...steps.map(digit));
      cell.append(digit(c), strip);
      reel.append(cell);
      const far = `translateY(-${((steps.length - 1) / steps.length) * 100}%)`;
      strip.animate(up ? [{ transform: "none" }, { transform: far }] : [{ transform: far }, { transform: "none" }], { duration: ms, easing: "cubic-bezier(0.3, 0.1, 0.2, 1)", fill: "both" });
    });
    node.data = "";
    node.after(reel);
    return reel;
  }

  /** Neuer Wert, während die Seite steht: kurz in der Akzentfarbe aufleuchten und/oder Pfeil ▲▼ */
  private highlight(el: Element, up: boolean, m: Motion, st: { trend?: number }): void {
    if (m.highlight === "glow" || m.highlight === "both") {
      const accent = getComputedStyle(el).getPropertyValue("--af-accent").trim() || "currentColor";
      const glow = m.strength === "subtle" ? 8 : m.strength === "strong" ? 28 : m.strength === "stage" ? 40 : 16;
      el.animate?.([{ color: accent, textShadow: `0 0 ${glow}px ${accent}` }, {}], { duration: 1800 * (m.duration / MOTION_BASE), easing: "ease-out" });
    }
    if (m.highlight === "arrow" || m.highlight === "both") {
      const h = el as HTMLElement;
      clearTimeout(st.trend);
      h.dataset.trend = "";
      delete h.dataset.trend;
      void h.offsetWidth; // Pfeil-Animation neu starten
      h.dataset.trend = up ? "up" : "down";
      st.trend = window.setTimeout(() => delete h.dataset.trend, 6000);
    }
  }

  /** Wartet schon auf die Schrift */
  private fontWait = false;

  protected fitToBox(): void {
    // Mit der Ersatzschrift gemessen? Dann noch einmal, sobald die richtige da ist – sonst bleibt der Text zu klein oder zu groß
    if (document.fonts?.status === "loading" && !this.fontWait) {
      this.fontWait = true;
      document.fonts.addEventListener(
        "loadingdone",
        () => {
          this.fontWait = false;
          this.grown.key = ""; // gleiche Höhe, andere Breiten: die gemerkte Stufe gilt für die richtige Schrift nicht
          if (this.isConnected) this.fitToBox();
        },
        { once: true },
      );
    }
    const reset = () => {
      for (const name of ["--af-dense", "--af-fs"]) this.style.removeProperty(name);
      for (const name of ["tight", "bare"]) this.removeAttribute(name);
    };
    reset();
    for (const r of this.fitRows()) r.style.removeProperty("display");
    if (!this.clientHeight) return;
    const base = parseFloat(getComputedStyle(this).getPropertyValue("--af-fs")) || 1;
    const set = ([dense, scale]: [number, number]) => {
      this.style.setProperty("--af-dense", String(dense));
      this.style.setProperty("--af-fs", String(base * scale));
    };
    const over = () => this.scrollHeight - this.clientHeight;
    let spare = 2;
    // Zierde und die Unterlänge von Riesenziffern ragen auf jeder Stufe gleich weit hinaus – das ist kein Platzmangel
    if (over() > spare && !this.dropRows) {
      this.setAttribute("bare", "");
      this.setAttribute("tight", "");
      set(FIT_STEPS.at(-1)!);
      spare = Math.max(spare, over());
      reset();
    }
    if (this.grows) this.growToBox(base);
    if (over() <= spare) return;
    // Bei Platzmangel: erst Abstände enger, dann geht der Schmuck (Fahrbahn, Saugspur), erst danach wird Text kleiner
    for (const [dense, scale] of FIT_STEPS) {
      if (scale !== 1) break;
      this.style.setProperty("--af-dense", String(dense));
      if (over() <= spare) return;
    }
    this.style.removeProperty("--af-dense");
    this.setAttribute("bare", "");
    if (over() <= spare) return;
    // reicht das nicht: Zweitzeilen weglassen (tight) und noch einmal von vorn – lieber weniger als zu klein
    for (const tight of [false, true]) {
      this.toggleAttribute("tight", tight);
      for (const step of FIT_STEPS) {
        set(step);
        if (over() <= spare) return;
      }
    }
    // … und zuletzt ganze Zeilen von unten – nie eine halb abgeschnittene
    const rows = this.fitRows();
    while (rows.length > 1 && over() > spare) rows.pop()!.style.display = "none";
  }

  /** Kachel mit Zeilen: Bleibt in ihrer Karte viel leer, wächst der Inhalt – „free“ auch ohne Karte (growToBox) */
  protected grows: boolean | "free" = false;
  /** Zuletzt gefundene Stufe (Luft, Schrift) – gilt, solange Kasten und Inhalt gleich groß bleiben (sonst würde jeder Messwert neu messen) */
  private grown = { key: "", dense: 1, scale: 1, base: 1 };

  private grow(dense: number, scale: number): void {
    dense !== 1 ? this.style.setProperty("--af-dense", String(dense)) : this.style.removeProperty("--af-dense");
    scale !== 1 ? this.style.setProperty("--af-fs", String(this.grown.base * scale)) : this.style.removeProperty("--af-fs");
  }

  private growToBox(base: number): void {
    const cell = this.parentElement;
    if (this.grows !== "free" && !cell?.classList.contains("boxed")) return;
    const natural = () => {
      Object.assign(this.style, { height: "auto", alignSelf: "flex-start" });
      const h = this.offsetHeight;
      Object.assign(this.style, { height: "", alignSelf: "" });
      return h;
    };
    const rest = natural();
    const room = this.clientHeight * 0.96;
    const key = [this.clientWidth, this.clientHeight, rest, base, this.renderRoot.textContent?.length].join();
    if (this.grown.key !== key) {
      this.grown = { key, dense: 1, scale: 1, base };
      const cut = () => [...this.renderRoot.querySelectorAll("*")].reduce((n, e) => n + (e.clientWidth ? Math.max(0, e.scrollWidth - e.clientWidth - 1) : 0), 0);
      const before = cut();
      let max = Infinity;
      for (const [dense, want] of rest && rest < room * 0.86 ? GROW_STEPS : []) {
        let scale = Math.min(want, max);
        this.grow(dense, scale);
        // „Wohnzim…“ wäre schlechter als kleinere Schrift: würde mehr abgeschnitten, bleibt die Schrift, nur die Luft wächst weiter
        if (cut() > before) this.grow(dense, (scale = max = this.grown.scale));
        if (natural() > room) break;
        Object.assign(this.grown, { dense, scale });
      }
    }
    // Alle Karten einer Seite schreiben gleich groß: Es gilt die kleinste Schriftstufe, den Rest füllt die Luft
    const page = [...(cell?.parentElement?.querySelectorAll(":scope > .cell.boxed > *") ?? [])].filter((e): e is AfWidget => e instanceof AfWidget && !!e.grows && !!e.grown.key);
    if (!page.includes(this)) page.push(this);
    const scale = Math.min(...page.map((e) => e.grown.scale));
    // volle Karten bleiben, wie sie sind (sie können gerade verkleinert sein)
    for (const e of page) if (e === this || e.grown.dense > 1) e.grow(e.grown.dense, scale);
  }

  /** Dürfen bei Platzmangel Zeilen von unten entfallen? Nur, wo die letzten die unwichtigsten sind – nie Timer, Geräte, Warnungen */
  protected dropRows = false;

  private fitRows(): HTMLElement[] {
    return !this.dropRows ? [] : [...this.renderRoot.querySelectorAll<HTMLElement>(".row")];
  }

  /** Der Augenblick, den die Kachel zeigt: jetzt – oder der gewählte der Zeitreise */
  protected get now(): Date {
    return new Date(this.ctx?.at ?? Date.now());
  }

  protected shouldUpdate(changed: PropertyValues): boolean {
    if (changed.size === 1 && changed.has("hass")) {
      const old = changed.get("hass") as Hass | undefined;
      if (!old || !this.hass) return true;
      const hit = this.watched().filter((id) => id && old.states[id] !== this.hass!.states[id]) as string[];
      if (hit.length) this.react(old, hit);
      return hit.length > 0;
    }
    return true;
  }

  /**
   * „Kachel reagiert“ (motion.react): schaltet ein Gerät der Kachel, während die Seite steht – an/offen/läuft: zweimal
   * pulsieren, aus/fertig: einmal hüpfen. Zahlen nicht (die leuchten über highlight auf). Nie bei Still/E-Ink/weniger Bewegung.
   */
  private react(old: Hass, ids: string[]): void {
    const ctx = this.ctx;
    const m = ctx?.motion;
    if (!m || m.react !== "pulse" || m.style === "off" || ctx.still || ctx.ticker === false || document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const changed = ids
      .map((id) => [old.states[id]?.state, this.hass!.states[id]?.state] as const)
      .find(([a, b]) => a !== b && a != null && b != null && isNaN(Number(b)) && !["unavailable", "unknown"].includes(a) && !["unavailable", "unknown"].includes(b));
    if (!changed) return;
    const card = (this.parentElement ?? this) as HTMLElement;
    const big = m.strength === "subtle" ? 0.5 : m.strength === "strong" || m.strength === "stage" ? 1.6 : 1;
    const accent = getComputedStyle(this).getPropertyValue("--af-accent").trim() || "currentColor";
    const on = ACTIVE.has(changed[1]);
    card.animate?.(
      on
        ? [
            { transform: "scale(1)", boxShadow: `0 0 0 0 ${accent}` },
            { transform: `scale(${1 + 0.04 * big})`, boxShadow: `0 0 0 ${10 * big}px color-mix(in srgb, ${accent} 35%, transparent)`, offset: 0.25 },
            { transform: "scale(1)", offset: 0.5 },
            { transform: `scale(${1 + 0.025 * big})`, boxShadow: `0 0 0 ${6 * big}px color-mix(in srgb, ${accent} 20%, transparent)`, offset: 0.75 },
            { transform: "scale(1)", boxShadow: "0 0 0 0 transparent" },
          ]
        : [
            { transform: "translateY(0)" },
            { transform: `translateY(${-14 * big}px)`, offset: 0.35, easing: "cubic-bezier(0.3, 0, 0.5, 1)" },
            { transform: "translateY(0)", offset: 0.7 },
            { transform: `translateY(${-4 * big}px)`, offset: 0.85 },
            { transform: "translateY(0)" },
          ],
      { duration: 1400 * (m.duration / MOTION_BASE), easing: "ease-out", composite: "add" },
    );
  }
}

/** Zeichnet ein Widget jede volle Minute neu (Uhr, Datum, relative Zeiten). */
export abstract class AfTickingWidget extends AfWidget {
  private tickTimer?: number;

  connectedCallback(): void {
    super.connectedCallback();
    const schedule = () => {
      const ms = 60e3 - (Date.now() % 60e3) + 50;
      this.tickTimer = window.setTimeout(() => {
        this.requestUpdate();
        schedule();
      }, ms);
    };
    schedule();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this.tickTimer);
  }
}

export const define = (name: string, ctor: CustomElementConstructor): void => {
  if (!customElements.get(name)) customElements.define(name, ctor);
};
