// Seiteneditor: Seitenliste, Leinwand (Raster) und Eigenschaften von Seite und Widgets.
// Der Entwurf gehört dem Studio: Änderungen gehen als „change“ (Funktion + Schlüssel zum Zusammenfassen) zurück,
// Hinweise als „note“. Speichern und Rückgängig (⌘S, ⌘Z) regelt das Studio.
import { dump, load } from "js-yaml";
import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import "./canvas";
import "./form";
import { getPath, type Field } from "./form";
import { errText, t } from "../i18n";
import { WHEN, applyPage, whenOf, type NewPage } from "./page-recipes";
import "./page-wizard";
import { pageMatches, SEARCH_FROM } from "./page-search";
import { lookTargets, spreadLook } from "./tile-look";
import { ACTION_FORM, ALIGN_FIELDS, WIDGET_LOOK_FIELDS, PAGE_FIELDS, WIDGET_FIELDS, defaultOptions, slug, uniqueId } from "./schemas";
import { BASE, GRID_STEP, cellRect, layoutOf, type Orientation, type Pos } from "../display/grid";
import { fixedFor, fixedPos, meets, standing } from "../display/fixed";
import { FIXED_FIELDS, dropFixed, dropOwn, fixedReach, reachText, release, standFixed } from "./fixed-tiles";
import { anyIcon, iconSvg } from "../icons";
import type { AmbiframeConfig, FixedTile, Hass, PageConfig, WidgetConfig } from "../types";
import { missingEntities, pickFile, replaceEntity, saveFile } from "../share";
import { define } from "../widgets/base";
import { WIDGETS } from "../widgets/registry";

const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x));

export type Note = { kind: "ok" | "error"; text: string };

/** Widget-Katalog nach Themen – leichter zu finden als eine lange Reihe; Unbekanntes landet unter „Weitere“ */
const PALETTE: [string, string[]][] = [
  ["Zeit", ["clock", "date", "dayclock", "analog", "wordclock", "pixel", "countdown", "timer"]],
  ["Wetter und Natur", ["weather", "radar", "sunlight", "sky", "air"]],
  ["Zuhause", ["rooms", "status", "warnings", "unusual", "activity", "covers", "vacuum", "batteries", "persons", "map", "pet", "camera", "doorlog", "notifications"]],
  ["Energie und Auto", ["power", "energyflow", "price", "consumers", "balance", "year", "appliances", "beststart", "car", "commute"]],
  ["Alltag", ["important", "today", "agenda", "calendar", "timetable", "meals", "chores", "holidays", "waste", "todo", "board", "departures", "qr", "job"]],
  ["Medien und Inhalte", ["media", "playlists", "news", "newsvideo", "daily", "summary", "infoline", "image", "text", "headline"]],
  ["Werte und Diagramme", ["value", "list", "gauge", "chart", "card"]],
];

/** Seite wie Kachel: oben der Inhalt, darunter „Sichtbarkeit“ und „Darstellung“ */
const WHEN_KEYS = ["show_if", "boost_if", "kids", "private", "no_fixed"];
const isMain = (f: Field) => ["name", "duration", "tickers"].includes(f.key) || f.key.startsWith("background.");
export const PAGE_MAIN = PAGE_FIELDS.filter(isMain);
export const PAGE_WHEN = PAGE_FIELDS.filter((f) => WHEN_KEYS.includes(f.key));
export const PAGE_LOOK = PAGE_FIELDS.filter((f) => !isMain(f) && !WHEN_KEYS.includes(f.key));

export const paletteGroups = (): [string, string[]][] => {
  const listed = new Set(PALETTE.flatMap(([, types]) => types));
  const rest = Object.keys(WIDGETS).filter((type) => !listed.has(type));
  return [...PALETTE, ["Weitere", rest] as [string, string[]]]
    .map(([label, types]) => [label, types.filter((type) => !!WIDGETS[type])] as [string, string[]])
    .filter(([, types]) => types.length);
};

/** Bedienung im Raster, hinter „?“ */
const KEYS: [string, string][] = [
  ["Ziehen", "verschiebt eine Kachel"],
  ["Punkt unten rechts", "ändert die Größe"],
  ["Pfeiltasten", "verschieben, mit ⇧ Größe ändern"],
  ["⇧/⌘-Klick", "wählt mehrere aus"],
  ["⌘C und ⌘V", "kopieren und einfügen"],
  ["⌘D", "dupliziert"],
  ["⌫", "löscht"],
  ["⌘Z", "macht rückgängig"],
];

/** Zuletzt kopierte Kacheln – bleiben erhalten, wenn man den Seiteneditor verlässt und eine andere Seite öffnet */
let copied: WidgetConfig[] | null = null;
/** Felder, in denen ⌘C und ⌘V dem Text gehören */
const TEXT_FIELD = "input:not([type=checkbox], [type=radio], [type=range], [type=color]), textarea, [contenteditable]";

export class AfPageEditor extends LitElement {
  static properties = {
    hoverWidget: { state: true },
    find: { state: true },
    pageFind: { state: true },
    hass: { attribute: false },
    config: { attribute: false },
    pageId: { attribute: false },
    displayId: { attribute: false },
    widgetId: { state: true },
    multi: { state: true },
    clip: { state: true },
    pageImport: { state: true },
    remap: { state: true },
    menu: { state: true },
    wizard: { state: true },
    layout: { state: true },
    zones: { state: true },
  };

  hass?: Hass;
  config?: AmbiframeConfig;
  pageId = "";
  /** Display für Vorschau und Wiedergabeliste neuer Seiten */
  displayId = "";
  /** Widget-Typ unter der Maus (Vorschau in der Seite) und Suchtext der Widget-Liste */
  hoverWidget = "";
  find = "";
  /** Suchtext der Seitenliste */
  pageFind = "";
  /** Verdeckte Bereiche dauerhaft zeigen – beim Ziehen erscheinen sie von selbst */
  private zones = false;
  private widgetId: string | null = null;
  /** weitere ausgewählte Widgets neben widgetId (Mehrfachauswahl) */
  private multi: string[] = [];
  /** Seiten-Import: eingefügter Text (null = zu) */
  private pageImport: string | null = null;
  /** Nach dem Import: Entitäten, die es hier nicht gibt */
  private remap: { page: string; missing: string[] } | null = null;
  private menu: "" | "page" | "widget" = "";
  /** Assistent „Neue Seite“ offen */
  private wizard = false;
  /** Anordnung quer oder hoch bearbeiten */
  private layout: Orientation = "landscape";

  /** Änderung am Entwurf – das Studio wendet sie an (Rückgängig, Speichern) */
  private mutate(fn: (d: AmbiframeConfig) => void, coalesce = ""): void {
    this.dispatchEvent(new CustomEvent("change", { detail: { fn, coalesce } }));
  }

  /** Hinweis ans Studio (oben eingeblendet) */
  private set message(note: Note | null) {
    if (note) this.dispatchEvent(new CustomEvent("note", { detail: note }));
  }

  /** Ende einer Bewegung: das Studio beginnt danach einen neuen Rückgängig-Schritt */
  private set coalesceKey(key: string) {
    if (!key) this.dispatchEvent(new CustomEvent("change-end"));
  }

  connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener("keydown", this.onKey);
    window.addEventListener("copy", this.onCopy);
    window.addEventListener("paste", this.onPaste);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("keydown", this.onKey);
    window.removeEventListener("copy", this.onCopy);
    window.removeEventListener("paste", this.onPaste);
  }

  render() {
    return this.config ? this.renderPages() : nothing;
  }

  protected willUpdate(changed: Map<string, unknown>): void {
    if (changed.has("pageId") || changed.has("layout")) this.multi = [];
    // Seite gelöscht oder per Rückgängig verschwunden: erste Seite nehmen
    if (this.config && !this.config.pages.some((p) => p.id === this.pageId)) this.pageId = this.config.pages[0]?.id ?? "";
    if (this.widgetId && !this.tiles.some((w) => w.id === this.widgetId)) this.widgetId = null;
  }

  /** Alle ausgewählten Widgets der aktuellen Seite (das zuletzt angeklickte zuerst) */
  private get selection(): string[] {
    const ids = new Set(this.tiles.map((w) => w.id));
    return this.widgetId ? [this.widgetId, ...this.multi.filter((id) => id !== this.widgetId && ids.has(id))] : [];
  }

  private onSelect(e: CustomEvent): void {
    const { id, toggle, keep } = e.detail as { id: string | null; toggle?: boolean; keep?: boolean };
    const all = this.selection;
    if (!id) {
      this.widgetId = null;
      this.multi = [];
    } else if (toggle) {
      if (all.includes(id)) {
        const rest = all.filter((x) => x !== id);
        this.widgetId = rest[0] ?? null;
        this.multi = rest.slice(1);
      } else if (!this.widgetId) {
        this.widgetId = id;
      } else {
        this.multi = [...this.multi, id];
      }
    } else if (keep && all.includes(id)) {
      this.widgetId = id;
      this.multi = all.filter((x) => x !== id);
    } else {
      this.widgetId = id;
      this.multi = [];
    }
  }

  /* ───────── Kopieren, Einfügen, Vorlagen, Export ───────── */

  private selectedWidgets(): WidgetConfig[] {
    const ids = this.selection;
    return clone(this.tiles.filter((w) => ids.includes(w.id)));
  }

  private async copyWidgets(widgets = this.selectedWidgets()): Promise<void> {
    if (!widgets.length) return;
    copied = widgets;
    this.requestUpdate();
    try {
      await navigator.clipboard.writeText(dump({ ambiframe_widgets: widgets }, { lineWidth: 120 }));
    } catch {
      /* Zwischenablage gesperrt – „Einfügen“ im Editor geht trotzdem */
    }
    this.message = { kind: "ok", text: widgets.length === 1 ? t("Kachel kopiert – mit ⌘V oder „Einfügen“ auf einer Seite einsetzen.") : t("{n} Kacheln kopiert – mit ⌘V oder „Einfügen“ auf einer Seite einsetzen.", { n: widgets.length }) };
  }

  /** Widgets einfügen: neue IDs, gleiche Position – auf derselben Seite versetzt, auf einer anderen wenn möglich an eine freie Stelle */
  private pasteWidgets(widgets: WidgetConfig[]): void {
    const page = this.page;
    if (!page || !widgets.length) return;
    const taken = this.tiles.map((x) => x.id);
    const ids: string[] = [];
    const { dx, dy } = this.pasteShift(page, widgets);
    const portrait = page.widgets.some((o) => o.portrait);
    this.updatePage((p) => {
      for (const src of widgets) {
        if (!src?.type || !WIDGETS[src.type]) continue;
        const w = clone(src);
        w.id = uniqueId(w.id || w.type, [...taken, ...ids]);
        ids.push(w.id);
        w.w = Math.min(Math.max(1, w.w ?? 2), 12);
        w.h = Math.min(Math.max(1, w.h ?? 1), 8);
        w.x = Math.min(Math.max(0, (w.x ?? 0) + dx), 12 - w.w);
        w.y = Math.min(Math.max(0, (w.y ?? 0) + dy), 8 - w.h);
        w.options ??= {};
        // Kopie einer festen Kachel: hier ist sie eine gewöhnliche
        delete (w as FixedTile).displays;
        delete (w as FixedTile).private;
        if (!portrait) delete w.portrait;
        else if (!w.portrait) w.portrait = { x: 0, y: Math.max(0, BASE.portrait.rows - Math.min(w.h, BASE.portrait.rows)), w: BASE.portrait.cols, h: Math.min(w.h, BASE.portrait.rows) };
        p.widgets.push(w);
      }
    });
    this.widgetId = ids[0] ?? null;
    this.multi = ids.slice(1);
  }

  /** Um wie viele Zellen die Kopie verschoben wird, damit sie nichts verdeckt */
  private pasteShift(page: PageConfig, widgets: WidgetConfig[]): { dx: number; dy: number } {
    const at = (n: number) => widgets.every((w) => page.widgets.some((o) => o.x === w.x + n && o.y === w.y + n && o.type === w.type));
    let n = 0;
    while (at(n)) n++;
    if (n) return { dx: n, dy: n };
    const free = (dx: number, dy: number) =>
      widgets.every((w) => [...page.widgets, ...this.pillars("landscape")].every((o) => w.x + dx >= o.x + o.w || w.x + dx + w.w <= o.x || w.y + dy >= o.y + o.h || w.y + dy + w.h <= o.y));
    if (free(0, 0)) return { dx: 0, dy: 0 };
    const [left, top] = [Math.min(...widgets.map((w) => w.x)), Math.min(...widgets.map((w) => w.y))];
    const [right, bottom] = [Math.max(...widgets.map((w) => w.x + w.w)), Math.max(...widgets.map((w) => w.y + w.h))];
    for (let dy = -top; bottom + dy <= 8; dy++) for (let dx = -left; right + dx <= 12; dx++) if (free(dx, dy)) return { dx, dy };
    return { dx: 0, dy: 0 };
  }

  /** Text aus der Zwischenablage: Widgets oder eine ganze Seite */
  private pasteText(text: string): boolean {
    let raw: any;
    try {
      raw = load(text);
    } catch {
      return false;
    }
    if (Array.isArray(raw?.ambiframe_widgets)) {
      this.pasteWidgets(raw.ambiframe_widgets);
      return true;
    }
    if (raw?.ambiframe_page && typeof raw.ambiframe_page === "object") {
      this.importPage(raw.ambiframe_page);
      return true;
    }
    return false;
  }

  private onCopy = (e: ClipboardEvent): void => {
    const typing = (e.composedPath()[0] as HTMLElement)?.matches?.(TEXT_FIELD);
    if (typing || !this.selection.length) return;
    const widgets = this.selectedWidgets();
    e.preventDefault();
    e.clipboardData?.setData("text/plain", dump({ ambiframe_widgets: widgets }, { lineWidth: 120 }));
    copied = widgets;
    this.requestUpdate();
    this.message = { kind: "ok", text: widgets.length === 1 ? t("Kachel kopiert.") : t("{n} Kacheln kopiert.", { n: widgets.length }) };
  };

  private onPaste = (e: ClipboardEvent): void => {
    const typing = (e.composedPath()[0] as HTMLElement)?.matches?.(TEXT_FIELD);
    if (typing) return;
    const text = e.clipboardData?.getData("text/plain") ?? "";
    if (this.pasteText(text)) e.preventDefault();
    // Über http:// sperrt der Browser das Schreiben in die Zwischenablage: dann gilt die gemerkte Kopie
    else if (copied) {
      e.preventDefault();
      this.pasteWidgets(copied);
    }
  };

  private saveWidgetTemplate(): void {
    const widgets = this.selectedWidgets();
    if (!widgets.length) return;
    const name = prompt(t("Name der Vorlage"), widgets.length === 1 ? t(WIDGETS[widgets[0].type]?.name ?? widgets[0].type) : t("{n} Kacheln", { n: widgets.length }));
    if (!name?.trim()) return;
    this.mutate((d) => {
      const list = ((d.templates ??= {}).widgets ??= []);
      const existing = list.find((x) => x.name === name.trim());
      if (existing) existing.widgets = widgets;
      else list.push({ name: name.trim(), widgets });
    });
    this.message = { kind: "ok", text: t("Vorlage „{name}“ gespeichert – unter „Eigene Vorlagen“.", { name: name.trim() }) };
  }

  private savePageTemplate(): void {
    const p = this.page;
    if (!p) return;
    const name = prompt(t("Name der Seitenvorlage"), p.name);
    if (!name?.trim()) return;
    const { id: _id, name: _name, ...rest } = clone(p);
    this.mutate((d) => {
      const list = ((d.templates ??= {}).pages ??= []);
      const existing = list.find((x) => x.name === name.trim());
      if (existing) existing.page = rest;
      else list.push({ name: name.trim(), page: rest });
    });
    this.menu = "";
    this.message = { kind: "ok", text: t("Seitenvorlage „{name}“ gespeichert – unter „+ Neu“.", { name: name.trim() }) };
  }

  private async exportPage(): Promise<void> {
    const p = this.page;
    if (!p) return;
    const text = dump({ ambiframe_page: p }, { lineWidth: 120 });
    try {
      await navigator.clipboard.writeText(text);
      this.message = { kind: "ok", text: t("Seite „{name}“ als YAML kopiert – woanders mit „+ Neu → Seite importieren“ oder ⌘V einsetzen.", { name: p.name }) };
    } catch {
      this.pageImport = text;
      this.message = { kind: "ok", text: t("Seite unten als YAML – zum Kopieren markieren.") };
    }
  }

  private async importFile(): Promise<void> {
    this.menu = "";
    const text = await pickFile();
    if (text === null) return;
    try {
      const raw = load(text) as any;
      this.importPage(raw?.ambiframe_page ?? raw);
    } catch (err) {
      this.message = { kind: "error", text: t("Import fehlgeschlagen: {error}", { error: errText(err) }) };
    }
  }

  /** Fremde Entität auf der Seite durch eine eigene ersetzen */
  private remapEntity(from: string, to: string): void {
    const r = this.remap;
    if (!r || !to.trim()) return;
    this.mutate((d) => {
      const i = d.pages.findIndex((p) => p.id === r.page);
      if (i >= 0) d.pages[i] = replaceEntity(d.pages[i], from, to.trim());
    });
    const missing = r.missing.filter((x) => x !== from);
    this.remap = missing.length ? { ...r, missing } : null;
  }

  /** Kachel auswählen (vom Studio aus) */
  open(tile: string): void {
    this.widgetId = tile;
  }

  /** Seite aus Vorlage oder Import anlegen (neue ID, in die Wiedergabe des aktuellen Displays) */
  importPage(src: Partial<PageConfig>, name?: string): void {
    if (!Array.isArray(src.widgets)) {
      this.message = { kind: "error", text: t("Keine Seite erkannt (es fehlen „widgets“).") };
      return;
    }
    const title = name ?? src.name ?? t("Importierte Seite");
    const id = uniqueId(slug(title), this.config?.pages.map((p) => p.id) ?? []);
    const page: PageConfig = {
      duration: 30,
      background: { type: "none" },
      palette: "normal",
      ...clone(src),
      id,
      name: title,
    } as PageConfig;
    this.mutate((d) => {
      d.pages.push(page);
      const disp = d.displays.find((x) => x.id === this.displayId) ?? d.displays[0];
      disp?.playlist.push({ page: id });
    });
    this.pageId = id;
    this.widgetId = null;
    this.menu = "";
    this.pageImport = null;
    const missing = missingEntities(page, this.hass);
    this.remap = missing.length ? { page: id, missing } : null;
    this.message = { kind: "ok", text: t("Seite „{name}“ angelegt – Seiten-IDs in Aktionen ggf. anpassen.", { name: title }) };
  }

  private onKey = (e: KeyboardEvent): void => {
    const typing = (e.composedPath()[0] as HTMLElement)?.matches?.("input, textarea, select, [contenteditable]");
    const mod = e.metaKey || e.ctrlKey;
    // Speichern und Rückgängig (⌘S, ⌘Z) übernimmt das Studio
    if (!typing && this.widgetId) {
      // Pfeiltasten verschieben in halben Zellen (wie das Raster)
      const q = GRID_STEP;
      const step: Record<string, [number, number]> = { ArrowLeft: [-q, 0], ArrowRight: [q, 0], ArrowUp: [0, -q], ArrowDown: [0, q] };
      if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        this.removeWidget();
      } else if (e.key === "Escape") {
        this.widgetId = null;
        this.multi = [];
      } else if (step[e.key]) {
        e.preventDefault();
        const [dx, dy] = step[e.key];
        const g = BASE[this.layout];
        const ws = this.tiles.filter((w) => this.selection.includes(w.id));
        const cur = ws.map((w) => ({ id: w.id, pos: this.posOf(w) }));
        if (!cur.length) return;
        if (e.shiftKey) {
          // Größe nur beim angeklickten Widget
          const c = cur[0].pos;
          const next = { ...c, w: Math.min(Math.max(q, c.w + dx), g.cols - c.x), h: Math.min(Math.max(q, c.h + dy), g.rows - c.y) };
          if (!this.blocked([{ id: cur[0].id, pos: next }])) this.updatePage((p, d) => this.setPos(p, cur[0].id, next, d), "keys");
        } else {
          const fits = cur.every(({ pos }) => pos.x + dx >= 0 && pos.x + pos.w + dx <= g.cols && pos.y + dy >= 0 && pos.y + pos.h + dy <= g.rows);
          const next = cur.map(({ id, pos }) => ({ id, pos: { ...pos, x: pos.x + dx, y: pos.y + dy } }));
          if (fits && !this.blocked(next)) this.updatePage((p, d) => next.forEach(({ id, pos }) => this.setPos(p, id, pos, d)), "keys");
        }
      } else if (mod && e.key.toLowerCase() === "d") {
        e.preventDefault();
        this.duplicateWidget();
      }
    }
  };

  /* ───────── Seiten & Widgets ───────── */

  private get page(): PageConfig | undefined {
    return this.config?.pages.find((p) => p.id === this.pageId);
  }

  /** Kacheln auf der Leinwand: die der Seite und die festen dieses Displays */
  private get tiles(): WidgetConfig[] {
    return [...(this.page?.widgets ?? []), ...fixedFor(this.config, this.displayId)];
  }

  private get widget(): WidgetConfig | undefined {
    return this.tiles.find((w) => w.id === this.widgetId);
  }

  private isFixed = (id: string | null | undefined): boolean => !!this.config?.fixed?.some((w) => w.id === id);

  /**
   * Sperrflächen dieser Seite (feste Kacheln, die hier wirklich stehen). Leer, wenn die Seite für sie zusammenrückt –
   * dann liegt ihr ganzes Raster schon daneben und nichts kann mehr darunter geraten.
   */
  private pillars(o: Orientation = this.layout): Pos[] {
    const page = this.page;
    const all = fixedFor(this.config, this.displayId);
    if (!page || !all.length) return [];
    const { away, room } = standing(all, page, BASE[o], o);
    return room ? [] : all.filter((w) => !away[w.id]).map((w) => fixedPos(w, o));
  }

  /** Würde eine Kachel der Seite auf einer Sperrfläche landen? */
  private blocked(next: { id: string; pos: Pos }[]): boolean {
    const g = BASE[this.layout];
    const taken = this.pillars().map((p) => cellRect(g, p));
    return next.some(({ id, pos }) => !this.isFixed(id) && taken.some((r) => meets(r, cellRect(g, pos))));
  }

  private updatePage(fn: (p: PageConfig, d: AmbiframeConfig) => void, coalesce = ""): void {
    const id = this.pageId;
    this.mutate((d) => {
      const p = d.pages.find((x) => x.id === id);
      if (p) fn(p, d);
    }, coalesce);
  }

  /** Position eines Widgets in der gerade bearbeiteten Ausrichtung */
  private posOf(w: WidgetConfig): Pos {
    if (this.isFixed(w.id)) return fixedPos(w, this.layout);
    if (this.layout === "landscape") return { x: w.x, y: w.y, w: w.w, h: w.h };
    return layoutOf(this.page?.widgets ?? [], "portrait")[w.id] ?? { x: 0, y: 0, w: BASE.portrait.cols, h: 1 };
  }

  /**
   * Position setzen. Hochkant: Bei der ersten Änderung wird die automatische Anordnung für alle Widgets der Seite
   * festgeschrieben – so verschiebt sich nichts anderes, wenn man ein Widget bewegt.
   */
  private setPos(p: PageConfig, id: string, pos: Pos, d: AmbiframeConfig): void {
    const fixed = d.fixed?.find((o) => o.id === id);
    if (fixed) {
      if (this.layout === "landscape") Object.assign(fixed, pos);
      else fixed.portrait = { ...pos };
      return;
    }
    const wd = p.widgets.find((o) => o.id === id);
    if (!wd) return;
    if (this.layout === "landscape") {
      Object.assign(wd, pos);
      return;
    }
    if (p.widgets.some((o) => !o.portrait)) {
      const auto = layoutOf(p.widgets, "portrait");
      for (const o of p.widgets) o.portrait ??= auto[o.id] ?? { x: 0, y: BASE.portrait.rows - 1, w: BASE.portrait.cols, h: 1 };
    }
    wd.portrait = { ...pos };
  }

  private updateWidget(fn: (w: WidgetConfig) => void, coalesce = ""): void {
    const id = this.widgetId;
    this.updatePage((p, d) => {
      const w = p.widgets.find((x) => x.id === id) ?? d.fixed?.find((x) => x.id === id);
      if (w) fn(w);
    }, coalesce);
  }

  private addPage(n: NewPage): void {
    this.wizard = false;
    let id = "";
    this.mutate((d) => (id = applyPage(d, n)));
    this.pageId = id;
    this.widgetId = null;
  }

  /** Display, von dem aus bearbeitet wird (sonst das erste) */
  private get targetDisplay() {
    return this.config?.displays.find((x) => x.id === this.displayId) ?? this.config?.displays[0];
  }

  /** Seite aus der Bibliothek in die Wiedergabe dieses Displays aufnehmen */
  private showOnDisplay(): void {
    const page = this.page;
    const id = this.targetDisplay?.id;
    if (!page || !id) return;
    this.mutate((d) => d.displays.find((x) => x.id === id)?.playlist.push({ page: page.id }));
    this.message = { kind: "ok", text: t("„{page}“ läuft jetzt auf „{name}“ – Dauer und „Wann?“ unter Inhalte.", { page: page.name, name: this.targetDisplay!.name }) };
  }

  private duplicatePage(): void {
    const p = this.page;
    if (!p) return;
    const id = uniqueId(`${p.id}_kopie`, this.config?.pages.map((x) => x.id) ?? []);
    // Die Kopie läuft dort, wo das Original läuft (direkt dahinter, gleiche Dauer und Bedingungen) –
    // sonst wie eine neue Seite im aktuellen Display. Vorher landete sie unbemerkt nur in der Bibliothek.
    const where = (this.config?.displays ?? []).filter((x) => x.playlist.some((e) => e.page === p.id)).map((x) => x.name);
    this.mutate((d) => {
      d.pages.push({ ...clone(p), id, name: `${p.name} (Kopie)` });
      const showing = d.displays.filter((x) => x.playlist.some((e) => e.page === p.id));
      for (const disp of showing) {
        const i = disp.playlist.findIndex((e) => e.page === p.id);
        disp.playlist.splice(i + 1, 0, { ...clone(disp.playlist[i]), page: id });
      }
      if (!showing.length) (d.displays.find((x) => x.id === this.displayId) ?? d.displays[0])?.playlist.push({ page: id });
    });
    const target = where.length ? where.join(", ") : (this.config?.displays.find((x) => x.id === this.displayId) ?? this.config?.displays[0])?.name;
    if (target) this.message = { kind: "ok", text: t("Kopie läuft auf: {list} – wie das Original, direkt dahinter.", { list: target }) };
    this.pageId = id;
  }

  private removePage(): void {
    const p = this.page;
    // Ohne Rückfrage: manche Browser (HA-App, eingebettete Fenster) unterdrücken confirm() – Rückgängig holt sie zurück
    if (!p) return;
    // Ohne Seite kann kein Display etwas zeigen – die letzte bleibt
    if ((this.config?.pages.length ?? 0) <= 1) {
      this.message = { kind: "error", text: t("Die letzte Seite lässt sich nicht löschen – lege vorher eine andere an.") };
      return;
    }
    let gone: string[] = [];
    let refilled: string[] = [];
    this.mutate((d) => {
      d.pages = d.pages.filter((x) => x.id !== p.id);
      // Ein Moment, der nur diese Seite zeigt, hat ohne sie keinen Sinn – mit löschen, sonst lässt sich nicht speichern
      const dropped = d.events.filter((e) => (e.kind === "page" || (e.kind === "control" && e.action === "page")) && e.page === p.id);
      gone = dropped.map((e) => e.name || e.title || e.id);
      d.events = d.events.filter((e) => !dropped.includes(e));
      for (const e of d.events) if (e.page === p.id) delete e.page;
      for (const disp of d.displays) {
        disp.playlist = disp.playlist.filter((x) => x.page !== p.id);
        // War es die einzige Seite des Displays: die erste übrige einsetzen, sonst ließe sich nicht speichern
        if (!disp.playlist.length) {
          disp.playlist = [{ page: d.pages[0].id }];
          refilled.push(disp.name);
        }
        if (disp.night?.page === p.id) delete disp.night.page;
        if (Array.isArray(disp.events)) disp.events = disp.events.filter((id) => !dropped.some((e) => e.id === id));
      }
      for (const pg of d.pages)
        for (const w of pg.widgets)
          for (const k of ["tap_action", "hold_action"] as const) if (w[k]?.action === "page" && w[k]?.page === p.id) delete w[k];
    });
    this.widgetId = null;
    const text = gone.length
      ? t("Seite „{name}“ und der Moment „{events}“, der sie zeigt, gelöscht – mit ↶ zurückholen.", { name: p.name, events: gone.join("“, „") })
      : t("Seite „{name}“ gelöscht – mit ↶ zurückholen.", { name: p.name });
    this.message = {
      kind: "ok",
      text: refilled.length ? `${text} ${t("{list} zeigt jetzt „{page}“, weil dort sonst keine Seite mehr liefe.", { list: refilled.join(", "), page: this.config?.pages[0]?.name ?? "" })}` : text,
    };
  }

  /** Wohin ein neues Widget käme: erste freie Stelle in Standardgröße (auch für die Vorschau beim Darüberfahren) */
  private place(type: string): WidgetConfig | null {
    const page = this.page;
    if (!page) return null;
    const [w, h] = WIDGETS[type].size;
    const blocks = [...page.widgets, ...this.pillars("landscape")];
    const taken = (x: number, y: number) => blocks.some((o) => x < o.x + o.w && x + w > o.x && y < o.y + o.h && y + h > o.y);
    const at = (x: number, y: number) => ({ id: uniqueId(type, this.tiles.map((o) => o.id)), type, x, y, w, h, options: defaultOptions(type, this.hass) });
    for (let y = 0; y + h <= 8; y++) for (let x = 0; x + w <= 12; x++) if (!taken(x, y)) return at(x, y);
    return at(0, 0);
  }

  /** Entwurf mit dem Widget, über dessen Knopf die Maus steht – nur zum Ansehen, nichts wird geändert */
  private withGhost(d: AmbiframeConfig): AmbiframeConfig {
    const ghost = this.hoverWidget ? this.place(this.hoverWidget) : null;
    if (!ghost) return d;
    return { ...d, pages: d.pages.map((pg) => (pg.id === this.pageId ? { ...pg, widgets: [...pg.widgets, ghost] } : pg)) };
  }

  private addWidget(type: string): void {
    this.hoverWidget = "";
    const widget = this.place(type);
    if (!widget) return;
    const { w, h } = widget;
    const pillars = this.pillars("portrait");
    this.updatePage((p) => {
      if (p.widgets.some((o) => o.portrait)) {
        const P = BASE.portrait;
        const pw = Math.min(P.cols, Math.max(2, Math.round((w * P.cols) / 12)));
        const blocks = [...p.widgets.flatMap((o) => (o.portrait ? [o.portrait] : [])), ...pillars];
        const busy = (x: number, y: number) => blocks.some((o) => x < o.x + o.w && x + pw > o.x && y < o.y + o.h && y + h > o.y);
        let spot = { x: 0, y: Math.max(0, P.rows - h) };
        search: for (let y = 0; y + h <= P.rows; y++) {
          for (let x = 0; x + pw <= P.cols; x++) {
            if (!busy(x, y)) {
              spot = { x, y };
              break search;
            }
          }
        }
        widget.portrait = { ...spot, w: pw, h: Math.min(h, P.rows) };
      }
      p.widgets.push(widget);
    });
    this.widgetId = widget.id;
    this.menu = "";
  }

  private duplicateWidget(): void {
    const widgets = this.selectedWidgets();
    if (!widgets.length) return;
    const taken = this.tiles.map((x) => x.id);
    const ids: string[] = [];
    this.updatePage((p) => {
      for (const w of widgets) {
        const id = uniqueId(w.id, [...taken, ...ids]);
        ids.push(id);
        const copy = { ...clone(w), id, x: Math.min(w.x + 1, 12 - w.w), y: Math.min(w.y + 1, 8 - w.h) };
        if (w.portrait) copy.portrait = { ...w.portrait, x: Math.min(w.portrait.x + 1, 8 - w.portrait.w), y: Math.min(w.portrait.y + 1, 12 - w.portrait.h) };
        p.widgets.push(copy);
      }
    });
    this.widgetId = ids[0] ?? null;
    this.multi = ids.slice(1);
  }

  private removeWidget(): void {
    const ids = this.selection;
    if (!ids.length) return;
    const fixed = ids.some(this.isFixed);
    this.updatePage((p, d) => {
      p.widgets = p.widgets.filter((w) => !ids.includes(w.id));
      if (fixed) dropFixed(d, ids);
    });
    if (fixed) this.message = { kind: "ok", text: t("Feste Kachel gelöscht – auf allen Seiten. Mit ↶ zurückholen.") };
    this.widgetId = null;
    this.multi = [];
  }

  private onMove(e: CustomEvent): void {
    const { moves, done } = e.detail as { moves: (Pos & { id: string })[]; done: boolean };
    if (done) {
      this.coalesceKey = "";
      return;
    }
    const changed = moves.filter((m) => {
      const wd = this.tiles.find((o) => o.id === m.id);
      if (!wd) return false;
      const cur = this.posOf(wd);
      return cur.x !== m.x || cur.y !== m.y || cur.w !== m.w || cur.h !== m.h;
    });
    if (!changed.length || this.blocked(changed.map(({ id, ...pos }) => ({ id, pos })))) return;
    this.updatePage((p, d) => changed.forEach(({ id, ...pos }) => this.setPos(p, id, pos, d)), `drag-${moves[0]?.id}-${this.layout}`);
  }

  /* ───────── Darstellung ───────── */

  private form(fields: Field[], value: Record<string, any>, onChange: (v: Record<string, any>) => void, coalesce: string): TemplateResult {
    return html`<af-form
      .hass=${this.hass}
      .fields=${fields}
      .value=${value}
      @value-changed=${(e: CustomEvent) => {
        // Nur der Formularwert selbst (Objekt), nie ein einzelner Feldwert
        if (!e.detail?.value || typeof e.detail.value !== "object" || Array.isArray(e.detail.value)) return;
        onChange(e.detail.value);
        this.coalesceKey = coalesce;
      }}
    ></af-form>`;
  }

  /** Alles, was bestimmt, wann die Seite kommt – auch die Tageszeit aus der Wiedergabe dieses Displays */
  private whenText(page: PageConfig): string {
    const d = this.targetDisplay;
    const entry = d?.playlist.find((e) => e.page === page.id && e.show_if?.length);
    const when = WHEN.find((x) => x.id === whenOf(entry?.show_if))?.name ?? "eigene Bedingung";
    return (
      [
        entry && t("auf „{name}“ {when}", { name: d!.name, when: t(when) }),
        page.show_if?.length && t("{n} Bedingungen", { n: page.show_if.length }),
        page.boost_if?.length && t("manchmal öfter"),
        page.kids && t("Für Kinder"),
        page.private && t("Privat"),
        page.no_fixed && !!this.config?.fixed?.length && t("ohne feste Kacheln"),
      ]
        .filter(Boolean)
        .join(" · ") || t("immer")
    );
  }

  private pageForm(page: PageConfig, fields: Field[]): TemplateResult {
    const key = `page-${this.pageId}`;
    return this.form(this.config?.fixed?.length ? fields : fields.filter((f) => f.key !== "no_fixed"), page, (v) => this.updatePage((p) => Object.assign(p, v, { widgets: p.widgets, id: p.id }), key), key);
  }

  /** „Auf allen Seiten“: macht aus der Kachel eine feste (und zurück) – mit der Rechnung, was das für die anderen Seiten heißt */
  private renderSpread(w: WidgetConfig) {
    const n = lookTargets(this.config!, w).length;
    if (!n) return nothing;
    const name = t(WIDGETS[w.type]?.name ?? w.type);
    return html`<p class="actions-row"><button class="small" @click=${() => this.spread(n)}>${t("Aussehen auf {n} weitere übertragen", { n })}</button></p>
      <p class="hint">${t("Gilt für alle Kacheln „{name}“, auch auf anderen Seiten. Inhalt, Größe und Platz bleiben; Nachtseiten bleiben für sich.", { name })}</p>`;
  }

  private spread(n: number): void {
    const [page, id] = [this.pageId, this.widgetId];
    this.mutate((d) => {
      const w = d.pages.find((p) => p.id === page)?.widgets.find((x) => x.id === id) ?? d.fixed?.find((x) => x.id === id);
      if (w) spreadLook(d, w);
    });
    this.message = { kind: "ok", text: t("Aussehen auf {n} Kacheln übertragen. Mit ↶ zurückholen.", { n }) };
  }

  private renderFixed(w: WidgetConfig) {
    const c = this.config!;
    const on = this.isFixed(w.id);
    const reach = on ? fixedReach(c, w as FixedTile, this.displayId) : undefined;
    return html`<div class="everywhere">
      <label>
        <input
          type="checkbox"
          .checked=${on}
          @change=${(e: Event) => {
            const want = (e.target as HTMLInputElement).checked;
            let id = "";
            this.mutate((d) => (id = want ? standFixed(d, this.pageId, w.id) : release(d, this.pageId, w.id)));
            this.widgetId = id || null;
          }}
        />
        <span><b>${t("Auf allen Seiten zeigen")}</b>${on ? nothing : html`<small>${t("Bleibt stehen, während die Seiten wechseln. Ihr Platz ist dann überall gesperrt.")}</small>`}</span>
      </label>
      ${reach
        ? html`<p>${reachText(reach, c.pages.length)}</p>
            ${reach.own.length
              ? html`<button class="small" @click=${() => {
                  this.mutate((d) => dropOwn(d, w as FixedTile, reach.own));
                  this.message = { kind: "ok", text: t("Auf {n} Seiten entfernt – dort steht jetzt die feste Kachel. Mit ↶ zurückholen.", { n: reach.own.length }) };
                }}>${t("Dort die eigene entfernen")}</button>`
              : nothing}
            ${this.form(
              c.displays.length > 1 ? FIXED_FIELDS : FIXED_FIELDS.filter((f) => f.key !== "displays"),
              w,
              (v) =>
                this.updateWidget((x) => {
                  const f = x as FixedTile;
                  if (v.displays?.length) f.displays = v.displays;
                  else delete f.displays;
                  if (v.private) f.private = true;
                  else delete f.private;
                }, `fix-${w.id}`),
              `fix-${w.id}`,
            )}`
        : nothing}
    </div>`;
  }

  /** Warum eine feste Kachel hier fehlt oder die Seite kleiner ist – sonst rätselt man */
  private renderFixedNote() {
    const page = this.page;
    const all = fixedFor(this.config, this.displayId);
    if (!page || !all.length || this.isFixed(this.widgetId)) return nothing;
    const { away, room } = standing(all, page, BASE[this.layout], this.layout, { framed: page.background?.type === "photo" && !!page.background.layout });
    const name = (id: string) => t(WIDGETS[all.find((w) => w.id === id)!.type]?.name ?? "");
    const why = { off: "", own: t("zeigt diese Seite selbst"), frame: t("fehlt neben gerahmten Fotos"), full: t("hat hier keinen Platz") };
    const notes = Object.entries(away).filter(([, x]) => why[x]).map(([id, x]) => `${name(id)} ${why[x]}`);
    if (room) {
      const g = BASE[this.layout];
      const taken = all.filter((w) => !away[w.id]).map((w) => cellRect(g, fixedPos(w, this.layout)));
      const there = page.widgets.filter((w) => taken.some((r) => meets(r, cellRect(g, this.posOf(w))))).map((w) => t(WIDGETS[w.type]?.name ?? w.type));
      notes.unshift(t("Die Seite rückt zusammen, weil am Platz der festen Kachel schon etwas steht: {list}", { list: [...new Set(there)].join(", ") }));
    }
    return notes.length ? html`<p class="hint fixednote">${notes.join(" · ")}</p>` : nothing;
  }

  private renderPages() {
    const d = this.config!;
    const display = d.displays.find((x) => x.id === this.displayId);
    const inPlaylist = new Set(display?.playlist.map((x) => x.page));
    const w = this.widget;
    return html`<h1 class="sr">${this.page?.name ?? t("Seiten")}</h1>${this.wizard
      ? html`<af-page-wizard
          .hass=${this.hass}
          .config=${d}
          .displayId=${this.targetDisplay?.id ?? ""}
          @page-wizard-close=${() => (this.wizard = false)}
          @page-wizard-done=${(e: CustomEvent<{ result: NewPage }>) => this.addPage(e.detail.result)}
        ></af-page-wizard>`
      : nothing}<div class="pages">
      <aside class="list">
        <div class="head">
          <h2>${t("Seiten")}</h2>
          <span class="rel">
            <button class="small" @click=${() => (this.wizard = true)}>${t("+ Neu")}</button>
            <button class="small" aria-haspopup="menu" aria-expanded=${this.menu === "page" ? "true" : "false"} title=${t("Eigene Vorlagen und Import")} aria-label=${t("Eigene Vorlagen und Import")} @click=${() => (this.menu = this.menu === "page" ? "" : "page")}>⋯</button>
            ${this.menu === "page"
              ? html`<div class="menu">
                  ${d.templates?.pages?.length
                    ? html`<div class="sep">${t("Eigene Vorlagen")}</div>
                        ${d.templates.pages.map(
                          (tpl, i) => html`<div class="menu-row">
                            <button @click=${() => this.importPage(tpl.page, tpl.name)}>${tpl.name}</button>
                            <button
                              class="x"
                              title=${t("Vorlage löschen")}
                              @click=${() => this.mutate((dd) => dd.templates!.pages!.splice(i, 1))}
                            >
                              ${iconSvg("close")}
                            </button>
                          </div>`,
                        )}<div class="sep"></div>`
                    : nothing}
                  <button @click=${() => ((this.pageImport = ""), (this.menu = ""))}>${t("Seite importieren …")}</button>
                  <button @click=${() => void this.importFile()}>${t("Seite aus Datei …")}</button>
                </div>`
              : nothing}
          </span>
        </div>
        ${this.remap
          ? html`<div class="import-box remap">
              <span>${t("Diese Entitäten gibt es bei dir nicht – eigene wählen:")}</span>
              ${this.remap.missing.map((id) => {
                const domain = id.split(".")[0];
                const list = `af-ent-${domain}`;
                return html`<label
                  ><code>${id}</code>
                  <input
                    list=${list}
                    placeholder=${`${domain}.…`}
                    @change=${(e: Event) => this.remapEntity(id, (e.target as HTMLInputElement).value)}
                  />
                </label>`;
              })}
              ${[...new Set(this.remap.missing.map((id) => id.split(".")[0]))].map(
                (domain) =>
                  html`<datalist id=${`af-ent-${domain}`}>${Object.keys(this.hass?.states ?? {}).filter((x) => x.startsWith(`${domain}.`)).map((x) => html`<option value=${x}></option>`)}</datalist>`,
              )}
              <span><button class="small" @click=${() => (this.remap = null)}>${t("Später")}</button></span>
            </div>`
          : nothing}
        ${this.pageImport !== null
          ? html`<div class="import-box">
              <textarea
                class="code import"
                rows="8"
                placeholder="ambiframe_page: …"
                .value=${this.pageImport}
                @input=${(e: Event) => (this.pageImport = (e.target as HTMLTextAreaElement).value)}
              ></textarea>
              <span>
                <button
                  class="small"
                  @click=${() => {
                    try {
                      const raw = load(this.pageImport ?? "") as any;
                      this.importPage(raw?.ambiframe_page ?? raw);
                    } catch (err) {
                      this.message = { kind: "error", text: t("Import fehlgeschlagen: {error}", { error: errText(err) }) };
                    }
                  }}
                >
                  ${t("Importieren")}
                </button>
                <button class="small" @click=${() => (this.pageImport = null)}>${t("Abbrechen")}</button>
              </span>
            </div>`
          : nothing}
        <details class="all-pages">
        <summary>${this.page?.name ?? t("Seiten")}</summary>
        ${d.pages.length >= SEARCH_FROM
          ? html`<input class="find" type="search" placeholder=${t("Seite suchen")} aria-label=${t("Seite suchen")} .value=${this.pageFind} @input=${(e: Event) => (this.pageFind = (e.target as HTMLInputElement).value)} />`
          : nothing}
        <div class="entries">
        ${d.pages.filter((p) => pageMatches(this.pageFind, p)).map(
          (p) => html`<button class="entry ${p.id === this.pageId ? "on" : ""}" aria-current=${p.id === this.pageId ? "true" : "false"} @click=${(e: Event) => ((this.pageId = p.id), (this.widgetId = null), (this.pageFind = ""), ((e.currentTarget as HTMLElement).closest("details")!.open = false))}>
            <span class="name">${p.name}</span>
            <span class="meta"
              >${[p.background?.type === "photo" ? t("Foto") : "", p.palette === "night" ? t("Nacht") : "", p.show_if?.length ? t("bedingt") : "", inPlaylist.has(p.id) ? "" : t("nicht in Wiedergabe")]
                .filter(Boolean)
                .join(" · ") || `${p.duration} s`}</span
            >
          </button>`,
        )}
        </div>
        </details>
      </aside>
      <aside class="catalog">
        <details class="add" ?open=${window.innerWidth > 760 || !this.page?.widgets.length || !!this.find}>
        <summary><h2>${t("Kachel hinzufügen")}</h2></summary>
        <input
          class="find"
          type="search"
          placeholder=${t("Kachel suchen")}
          aria-label=${t("Kachel suchen")}
          .value=${this.find}
          @input=${(e: Event) => (this.find = (e.target as HTMLInputElement).value)}
        />
        <p class="hint by-mouse">${t("Mit der Maus darüberfahren zeigt die Kachel in der Seite, Klicken fügt sie hinzu.")}</p>
        <div @mouseleave=${() => (this.hoverWidget = "")}>
          ${paletteGroups()
            .map(([label, types]) => [label, types.filter((type) => t(WIDGETS[type].name).toLowerCase().includes(this.find.trim().toLowerCase()))] as [string, string[]])
            .filter(([, types]) => types.length)
            .map(
              ([label, types]) => html`<div class="palette">
                <span class="glabel">${t(label)}</span>
                <span class="chips">
                  ${types.map(
                    (type) =>
                      html`<button
                        class="chip pick"
                        @mouseenter=${() => (this.hoverWidget = type)}
                        @focus=${() => (this.hoverWidget = type)}
                        @blur=${() => (this.hoverWidget = "")}
                        @click=${() => this.addWidget(type)}
                      >
                        <span class="mini" aria-hidden="true"><i style="width:${(WIDGETS[type].size[0] / 12) * 100}%;height:${(WIDGETS[type].size[1] / 8) * 100}%"></i>${anyIcon(WIDGETS[type].icon)}</span>${t(WIDGETS[type].name)}
                      </button>`,
                  )}
                </span>
              </div>`,
            )}
        </div>
        ${d.templates?.widgets?.length
          ? html`<div class="palette">
              <span class="hint">${t("Eigene Vorlagen:")}</span>
              ${(d.templates?.widgets ?? []).map(
                (tpl, i) => html`<span class="chip tpl">
                  <button @click=${() => this.pasteWidgets(tpl.widgets)}>${tpl.name}</button>
                  <button
                    class="x"
                    title=${t("Vorlage löschen")}
                    @click=${() => this.mutate((dd) => dd.templates!.widgets!.splice(i, 1))}
                  >
                    ${iconSvg("close")}
                  </button>
                </span>`,
              )}
            </div>`
          : nothing}
        </details>
      </aside>
      <section class="stage">
        <div class="row-head">
          <span class="seg">
            ${(["landscape", "portrait"] as const).map(
              (o) => html`<button class="small ${this.layout === o ? "on" : ""}" aria-pressed=${this.layout === o ? "true" : "false"} @click=${() => (this.layout = o)}>${o === "landscape" ? t("Quer") : t("Hoch")}</button>`,
            )}
          </span>
          <button
            class="small ${this.zones ? "on" : ""}"
            aria-pressed=${this.zones ? "true" : "false"}
            title=${t("Zeigt, wo Laufband, Musik, Kamera und Erinnerungen über der Seite liegen. Laufbänder lassen sich je Seite ausblenden.")}
            @click=${() => (this.zones = !this.zones)}
          >${t("Verdeckte Bereiche")}</button>
          ${copied
            ? html`<button class="small" title=${t("Einfügen (⌘V)")} @click=${() => this.pasteWidgets(copied!)}>
                ${t("Einfügen")} (${copied.length === 1 ? t(WIDGETS[copied[0].type]?.name ?? copied[0].type) : t("{n} Kacheln", { n: copied.length })})
              </button>`
            : nothing}
          ${this.layout === "portrait"
            ? this.page?.widgets.some((x) => x.portrait)
              ? html`<span class="hint"
                  >${t("Eigene Hochformat-Anordnung")} ·
                  <button class="small" @click=${() => this.updatePage((p) => p.widgets.forEach((x) => delete x.portrait))}>${t("Automatisch anordnen")}</button></span
                >`
              : html`<span class="hint">${t("Automatisch gestapelt – verschieben legt eine eigene Anordnung an")}</span>`
            : nothing}
        </div>
        <af-canvas
          .hass=${this.hass}
          .config=${this.withGhost(d)}
          .pageId=${this.pageId}
          .displayId=${this.displayId}
          .orientation=${this.layout}
          .zones=${this.zones}
          .selected=${this.widgetId}
          .selection=${this.selection}
          @select=${this.onSelect}
          @move=${this.onMove}
        ></af-canvas>
        ${this.renderFixedNote()}
        <details class="keys">
          <summary title=${t("Tastenkürzel")} aria-label=${t("Tastenkürzel")}>?</summary>
          <dl>
            ${KEYS.map(([k, what]) => html`<dt>${t(k)}</dt><dd>${t(what)}</dd>`)}
          </dl>
        </details>
      </section>
      <aside class="inspector">
        ${this.selection.length > 1
          ? html`<div class="head">
                <h2>${t("{n} Kacheln ausgewählt", { n: this.selection.length })}</h2>
              </div>
              <p class="actions-row">
                <button class="small" @click=${() => void this.copyWidgets()}>${t("Kopieren")}</button>
                <button class="small" @click=${this.duplicateWidget}>${t("Duplizieren")}</button>
                <button class="small" @click=${this.saveWidgetTemplate}>${t("Als Vorlage")}</button>
                <button class="small danger" @click=${this.removeWidget}>${t("Löschen")}</button>
              </p>
              <p class="hint">${t("Ziehen oder Pfeiltasten verschieben alle gemeinsam. ⇧/⌘-Klick nimmt eine heraus, Esc hebt die Auswahl auf.")}</p>`
          : w
          ? html`<div class="head">
                <h2>${anyIcon(WIDGETS[w.type]?.icon)} ${t(WIDGETS[w.type]?.name ?? w.type)}</h2>
                <span>
                  <button class="small" @click=${() => void this.copyWidgets()} title=${t("Kopieren (⌘C)")}>${t("Kopieren")}</button>
                  <button class="small" @click=${this.saveWidgetTemplate} title=${t("Als eigene Vorlage speichern")}>${t("Vorlage")}</button>
                  ${this.isFixed(w.id) ? nothing : html`<button class="small" @click=${this.duplicateWidget} title=${t("Duplizieren")}>${t("Duplizieren")}</button>`}
                  <button class="small danger" @click=${this.removeWidget} title=${t("Löschen")}>${t("Löschen")}</button>
                </span>
              </div>
              ${this.renderFixed(w)}
              <div class="pos">
                ${(["x", "y", "w", "h"] as const).map((k) => {
                  const g = BASE[this.layout];
                  const pos = this.posOf(w);
                  return html`<label
                    >${t({ x: "Spalte", y: "Zeile", w: "Breite", h: "Höhe" }[k])}
                    <input
                      type="number"
                      min=${k === "w" || k === "h" ? 1 : 0}
                      max=${k === "x" || k === "w" ? g.cols : g.rows}
                      .value=${String(pos[k])}
                      @input=${(e: Event) => {
                        const n = Number((e.target as HTMLInputElement).value);
                        if (Number.isFinite(n)) this.updatePage((p, d) => this.setPos(p, w.id, { ...pos, [k]: n }, d), `pos-${k}-${this.layout}`);
                      }}
                  /></label>`;
                })}
              </div>
              ${this.form(WIDGET_FIELDS[w.type] ?? [], w.options, (v) => this.updateWidget((x) => (x.options = v), `opt-${w.id}`), `opt-${w.id}`)}
              <details class="sect" open>
              <summary>${t("Sichtbarkeit")}<small>${w.show_if?.length ? t("{n} Bedingungen", { n: w.show_if.length }) : t("immer")}</small></summary>
              ${this.form(
                [{ key: "show_if", label: "Nur anzeigen wenn …", type: "conditions" }],
                { show_if: w.show_if },
                (v) => this.updateWidget((x) => (x.show_if = v.show_if ?? []), `if-${w.id}`),
                `if-${w.id}`,
              )}
              </details>
              <details class="sect" open>
              <summary>${t("Darstellung")}<small>${(w.look && Object.keys(w.look).length) || ALIGN_FIELDS.some((f) => w.options?.[f.key]) ? t("angepasst") : t("wie die Seite")}</small></summary>
              ${this.form(ALIGN_FIELDS, w.options, (v) => this.updateWidget((x) => (x.options = v), `opt-${w.id}`), `opt-${w.id}`)}
              ${this.form(
                WIDGET_LOOK_FIELDS,
                { look: w.look },
                (v) =>
                  this.updateWidget((x) => {
                    if (v.look && Object.keys(v.look).length) x.look = v.look;
                    else delete x.look;
                  }, `look-${w.id}`),
                `look-${w.id}`,
              )}
              ${this.renderSpread(w)}
              </details>
              <details class="sect" open>
              <summary>${t("Antippen")}<small>${w.tap_action?.action || w.hold_action?.action ? t("eigene Aktion") : t("Standard")}</small></summary>
              ${this.form(
                ACTION_FORM,
                { tap_action: w.tap_action, hold_action: w.hold_action },
                (v) =>
                  this.updateWidget((x) => {
                    for (const k of ["tap_action", "hold_action"] as const) {
                      if (v[k]?.action) x[k] = v[k];
                      else delete x[k];
                    }
                  }, `act-${w.id}`),
                `act-${w.id}`,
              )}
              </details>`
          : this.page
            ? html`<div class="head">
                  <h2>${t("Seite")}</h2>
                  <span>
                    <button class="small" @click=${() => void this.exportPage()} title=${t("Als YAML kopieren")}>${t("Exportieren")}</button>
                    <button class="small" @click=${() => saveFile(`ambiframe-${this.page!.id}.yaml`, dump({ ambiframe_page: this.page }, { lineWidth: 120 }))} title=${t("Als Datei speichern")}>${t("Datei")}</button>
                    <button class="small" @click=${this.savePageTemplate} title=${t("Als eigene Seitenvorlage speichern")}>${t("Vorlage")}</button>
                    ${this.targetDisplay && !this.targetDisplay.playlist.some((e) => e.page === this.page!.id)
                      ? html`<button class="small primary" @click=${this.showOnDisplay}>${t("Auf „{name}“ zeigen", { name: this.targetDisplay.name })}</button>`
                      : nothing}
                    <button class="small" @click=${this.duplicatePage}>${t("Duplizieren")}</button>
                    <button class="small danger" @click=${this.removePage}>${t("Löschen")}</button>
                  </span>
                </div>
                ${this.pageForm(this.page, PAGE_MAIN)}
                <details class="sect" open>
                  <summary>${t("Sichtbarkeit")}<small>${this.whenText(this.page)}</small></summary>
                  ${this.pageForm(this.page, PAGE_WHEN)}
                </details>
                <details class="sect" open>
                  <summary>${t("Darstellung")}<small>${PAGE_LOOK.some((f) => f.key !== "palette" && getPath(this.page as any, f.key) !== undefined) || this.page.palette === "night" ? t("angepasst") : t("wie das Display")}</small></summary>
                  ${this.pageForm(this.page, PAGE_LOOK)}
                </details>
                <p class="hint">${t("Tipp: Eine Kachel anklicken, um sie zu bearbeiten.")}</p>`
            : html`<p class="hint">${t("Noch keine Seite – oben „+ Neu“.")}</p>`}
      </aside>
    </div>`;
  }

  static styles = css`
    details.sect {
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
      margin-top: 8px;
    }
    details.sect > summary {
      display: flex;
      align-items: baseline;
      gap: 8px;
      padding: 12px 0;
      min-height: 24px;
      font-weight: 600;
      cursor: pointer;
      list-style: none;
    }
    details.sect > summary::before {
      content: "›";
      display: inline-block;
      width: 10px;
      transition: transform 0.15s;
    }
    details.sect[open] > summary::before {
      transform: rotate(90deg);
    }
    /* Tastenkürzel hinter „?“ – und nur, wo es Maus und Tastatur gibt */
    .keys summary {
      display: grid;
      place-items: center;
      width: 32px;
      height: 32px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 50%;
      list-style: none;
      cursor: pointer;
      color: var(--secondary-text-color);
    }
    .keys dl {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 4px 16px;
      margin: 8px 0 0;
      font-size: 13px;
    }
    .keys dd {
      margin: 0;
      color: var(--secondary-text-color);
    }
    @media (hover: none) {
      .keys,
      .by-mouse {
        display: none;
      }
    }
    .everywhere {
      margin: 4px 0 12px;
      padding: 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 10px;
    }
    .everywhere label {
      display: flex;
      gap: 10px;
      align-items: flex-start;
      cursor: pointer;
    }
    .everywhere input[type="checkbox"] {
      width: 18px;
      height: 18px;
      margin: 1px 0 0;
      accent-color: var(--primary-color, #f4b14a);
    }
    .everywhere b {
      font-weight: 600;
    }
    .everywhere small {
      display: block;
      margin-top: 2px;
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    .everywhere p {
      margin: 8px 0;
      color: var(--secondary-text-color);
    }
    .fixednote {
      margin-top: 10px;
    }
    .sr {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }
    details.sect > summary small {
      margin-left: auto;
      font-weight: 400;
      color: var(--secondary-text-color);
    }
    :host {
      display: block;
      color: var(--primary-text-color, #eee);
      font-size: 14px;
    }
    button,
    .button,
    select {
      font: inherit;
      color: var(--primary-text-color);
      background: var(--card-background-color, #1c1c1c);
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 8px;
      padding: 8px 16px;
      cursor: pointer;
      text-decoration: none;
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .tab.on,
    .primary,
    .theme.on {
      background: var(--primary-color, #f4b14a);
      border-color: var(--primary-color, #f4b14a);
      color: var(--text-primary-color, #0f1012);
    }
    button:hover:not(:disabled) {
      border-color: color-mix(in srgb, var(--primary-text-color) 24%, transparent);
    }
    :is(button, input, select, textarea, summary):focus-visible {
      outline: 2px solid color-mix(in srgb, #ee9a1f 70%, var(--primary-text-color));
      outline-offset: 2px;
    }
    /* Ausgewählte Seite: ruhige Fläche und der Bernstein-Punkt wie im Logo */
    .entry.on {
      background: color-mix(in srgb, var(--primary-text-color) 8%, var(--card-background-color, #1c1c1c));
      border-color: color-mix(in srgb, var(--primary-color, #f4b14a) 60%, transparent);
    }
    .entry.on .name::before {
      content: "";
      display: inline-block;
      width: 6px;
      height: 6px;
      margin-right: 8px;
      border-radius: 50%;
      background: var(--primary-color, #f4b14a);
      vertical-align: middle;
    }
    .icon {
      padding: 8px 12px;
      font-size: 15px;
    }
    .small {
      padding: 4px 12px;
      font-size: 13px;
    }
    .danger {
      color: var(--secondary-text-color);
    }
    .danger:hover {
      color: var(--error-color, #e57373);
    }
    .dashed {
      border-style: dashed;
      align-self: flex-start;
    }
    .msg {
      margin: 12px 16px 0;
      padding: 12px 16px;
      border-radius: 10px;
      white-space: pre-wrap;
      cursor: pointer;
    }
    .msg.ok {
      background: color-mix(in srgb, var(--success-color, #81c784) 16%, transparent);
    }
    .msg.error {
      background: color-mix(in srgb, var(--error-color, #e57373) 18%, transparent);
    }
    main {
      padding: 16px;
    }
    .hint {
      color: var(--secondary-text-color);
      font-size: 13px;
    }
    h2 {
      margin: 0;
      font-size: 15px;
      font-weight: 600;
    }
    h3 {
      margin: 16px 0 8px;
      font-size: 14px;
      font-weight: 600;
      color: var(--secondary-text-color);
    }
    .ic {
      width: 1.1em;
      height: 1.1em;
      vertical-align: -0.2em;
    }
    /* Ein Scrollbereich für alles; die Seite bleibt beim Scrollen durch Katalog und Einstellungen stehen */
    .pages {
      display: grid;
      grid-template: "list stage inspector" auto "catalog stage inspector" 1fr / 248px minmax(0, 1fr) 380px;
      gap: 16px;
      align-items: start;
    }
    .list {
      grid-area: list;
    }
    .catalog {
      grid-area: catalog;
    }
    .stage {
      grid-area: stage;
      position: sticky;
      top: 0;
    }
    .inspector {
      grid-area: inspector;
    }
    @media (min-width: 1051px) and (max-width: 1250px) {
      /* Einstellungen bleiben neben dem Bild, der Katalog rückt darunter */
      .pages {
        grid-template: "stage inspector" auto "list inspector" auto "catalog inspector" 1fr / minmax(0, 1fr) 340px;
      }
      .stage {
        position: static;
      }
    }
    @media (max-width: 1050px) {
      .pages {
        grid-template: "list stage" auto "catalog stage" auto "catalog inspector" 1fr / 230px minmax(0, 1fr);
      }
      .stage {
        position: static;
      }
    }
    aside,
    section {
      background: var(--card-background-color, #1c1c1c);
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
      border-radius: 14px;
      padding: 12px;
    }
    .stage {
      background: transparent;
      border: 0;
      padding: 0;
    }
    .head,
    .row-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-weight: 500;
      margin-bottom: 8px;
    }
    /* Viele Knöpfe neben „Seite“ oder dem Namen der Kachel: in eigener Zeile darunter */
    .inspector > .head {
      flex-wrap: wrap;
    }
    .inspector > .head > span {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .row-head > .on {
      border-color: #ff9d3c;
      color: #ff9d3c;
    }
    .rel {
      position: relative;
    }
    .menu {
      position: absolute;
      right: 0;
      top: 32px;
      z-index: 10;
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 8px;
      border-radius: 12px;
      background: var(--card-background-color, #222);
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
      min-width: 220px;
    }
    .menu button {
      text-align: left;
      border-radius: 8px;
    }
    .entry {
      display: block;
      width: 100%;
      text-align: left;
      border-radius: 10px;
      margin-top: 8px;
      padding: 8px 12px;
    }
    .entry .name {
      display: block;
      font-weight: 500;
    }
    .entry .meta {
      display: block;
      font-size: 12px;
      opacity: 0.7;
      margin-top: 2px;
      /* lange Entitäten (binary_sensor.…) umbrechen statt über den Rand zu laufen */
      overflow-wrap: anywhere;
    }
    .entry.off {
      opacity: 0.55;
    }
    .find {
      font: inherit;
      color: var(--primary-text-color);
      background: var(--card-background-color, #1c1c1c);
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 8px;
      padding: 8px 12px;
      width: min(320px, 100%);
      box-sizing: border-box;
    }
    .palette {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 12px;
      align-items: baseline;
      margin-top: 8px;
    }
    .palette .glabel {
      width: 100%;
      margin-top: 8px;
      color: var(--secondary-text-color);
    }
    .palette .chips {
      flex: 1;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
      gap: 6px;
    }
    /* Kachel im Katalog: wie viel Platz sie auf der Seite einnimmt, mit ihrem Symbol */
    .chip.pick {
      display: grid;
      gap: 6px;
      align-content: start;
      padding: 6px;
      font-size: 12px;
      line-height: 1.25;
      text-align: left;
      overflow-wrap: anywhere;
    }
    .mini {
      position: relative;
      display: grid;
      place-items: center;
      aspect-ratio: 12 / 8;
      border-radius: 5px;
      background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    }
    .mini i {
      position: absolute;
      top: 0;
      left: 0;
      border-radius: 5px;
      background: color-mix(in srgb, var(--primary-color, #f4b14a) 38%, transparent);
    }
    .mini .ic {
      position: relative;
      width: 20px;
      height: 20px;
    }
    /* Seitenliste zugeklappt: der Katalog darunter ist ohne Scrollen zu sehen */
    .all-pages > summary {
      padding: 8px 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
    }
    .add > summary {
      cursor: pointer;
      margin-bottom: 8px;
    }
    .add > summary h2 {
      display: inline;
    }
    .chip {
      padding: 4px 12px;
      font-size: 13px;
    }
    .chip.accent {
      border-color: var(--primary-color);
    }
    .chip.tpl {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 0;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 8px;
    }
    .chip.tpl button {
      border: 0;
      background: transparent;
      padding: 4px 4px 4px 12px;
      font-size: 13px;
    }
    .chip.tpl button.x,
    .menu-row .x {
      padding: 4px 8px 4px 4px;
      opacity: 0.55;
    }
    .menu .sep {
      margin: 8px 4px 2px;
      font-size: 12px;
      text-transform: none;
      color: var(--secondary-text-color);
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      padding-top: 8px;
    }
    .menu-row {
      display: flex;
      gap: 2px;
    }
    .menu-row button:first-child {
      flex: 1;
    }
    .import-box {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin: 8px 0;
    }
    .remap label {
      display: grid;
      gap: 4px;
      font-size: 13px;
    }
    .remap code {
      opacity: 0.75;
    }
    .actions-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .keys {
      margin-top: 8px;
      justify-self: end;
    }
    .pos {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      margin-bottom: 4px;
    }
    .pos label {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .pos input {
      width: 100%;
      box-sizing: border-box;
      margin-top: 4px;
      font: inherit;
      color: var(--primary-text-color);
      background: rgba(127, 127, 127, 0.08);
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 8px;
      padding: 8px 8px;
    }
    .seg {
      display: inline-flex;
      gap: 4px;
    }
    .seg button.on {
      background: var(--primary-color, #f4b14a);
      color: var(--text-primary-color, #0f1012);
      border-color: transparent;
    }
    [hidden] {
      display: none !important;
    }
    textarea.import {
      width: 100%;
      box-sizing: border-box;
      border-radius: 8px;
      padding: 8px 8px;
      color: var(--primary-text-color);
      background: rgba(127, 127, 127, 0.08);
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      font: 12px ui-monospace, Menlo, monospace;
      margin-top: 8px;
    }
    @media (max-width: 760px) {
      .pages {
        grid-template: "list" auto "stage" auto "catalog" auto "inspector" auto / minmax(0, 1fr);
      }
    }
  `;
}

define("af-page-editor", AfPageEditor);
