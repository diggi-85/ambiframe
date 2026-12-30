// Einrichtungsassistent: ein Weg für das erste und jedes weitere Display.
// Willkommen → Ort → Stil → „Passt das so?“ → Verbinden. Alles ist vorgeschlagen, ändern kann man es, muss es aber nicht.
// Arbeitet auf einer Kopie; gespeichert wird genau einmal (`save`), erst danach geht es ans Verbinden.
import "../display/display";
import "./connect";
import type { DeviceKind } from "./connect";
import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { t, type Lang } from "../i18n";
import { brandMark, iconSvg } from "../icons";
import { SOUNDS, playSound } from "../sound";
import { THEMES } from "../styles";
import { SCENES, isScene, sceneOf, type SceneKind } from "../scenes";
import { STRENGTHS, sceneGallery, sceneGalleryCss, sceneLook, sceneTile } from "./scene-gallery";
import { paletteCss, paletteName, palettePicker, sourceOf, type ColorChoice } from "./palette-picker";
import { BEST_READ, RECOMMENDED, pageThumb, styleThumb, styleThumbCss, themeGroups } from "./style-thumb";
import { placeholderOf } from "../data";
import type { AmbiframeConfig, DisplayConfig, EventConfig, Hass, PageConfig, PlaceholderSource, TextSize, Theme } from "../types";
import { TOUCH_CARDS, touchPicture, touchPictureCss } from "../panel/touch-editor";
import { controlAreas, countText, suggestRoom } from "../rooms";
import { define } from "../widgets/base";
import { displayFromProfile, PAGE_KINDS, PROFILES, profilePlaylist, usesPhotos, type Profile } from "./profiles";
import { MOMENT_TEMPLATES, SURE_MOMENTS, applianceCandidates, applianceLook, applianceTrigger, homeFinds, live, luxSensors, momentFrom, momentOffers, pageOffers, presenceSensors, roomFirst, roomSetup, roomsOf } from "./suggest";
import { EVENT_TEMPLATES, PAGE_TEMPLATES, PLACEHOLDER_OPTIONS, dashboardOptions, dashboardsOf, slug, uniqueId } from "./schemas";
import { clearProgress, readProgress, writeProgress, type SetupMode } from "./setup-progress";

type Step = "welcome" | "place" | "style" | "review" | "connect";
const FIRST: Step[] = ["welcome", "place", "style", "review", "connect"];
const ADD: Step[] = ["place", "style", "review", "connect"];
/** Unterseiten von „Passt das so?“ */
type Part = "" | "place" | "pages" | "moments" | "photos" | "ticker" | "device";

/** Stil-Vorschlag je Profil – gilt, bis selbst einer gewählt ist */
const SUGGESTED: Record<string, Theme> = { kitchen: "signature", hallway: "klartext", bedroom: "ruhig", tv: "editorial" };
type PhotoSource = "none" | "samples" | "folder" | "icloud" | "google";

/** Diese Antworten merkt sich der Browser, falls man zwischendurch schließt. Der Link zum Fotoalbum gehört nicht dazu. */
const KEEP = "device room other profileId name named pages extras language theme themePicked colors backdrop backdropStrength distance source doorbell motion appliances moments control dashboard presence lux touch area voice ticker".split(" ");

interface EventChoice {
  on: boolean;
  entity: string;
  camera: string;
  sound: string;
}

const clone = <T>(v: T): T => structuredClone(v);
const ids = (hass: Hass | undefined, domain: string) => Object.keys(hass?.states ?? {}).filter((id) => id.startsWith(`${domain}.`));
/** „input_boolean.waschmaschine_running“ → „Waschmaschine running“: lesbar, wenn der Name in HA fehlt */
const humanId = (id: string): string => {
  const words = id.slice(id.indexOf(".") + 1).replace(/_/g, " ").trim();
  return words ? words[0].toUpperCase() + words.slice(1) : id;
};
/** Eingestelltes bewegtes Bild; leer = Signatur, Lichtstimmung oder aus */
const pictureOf = (c: AmbiframeConfig): "" | "scene" | SceneKind => {
  const type = c.design.ambient?.type;
  return type === "scene" || isScene(type) ? type : "";
};
const label = (hass: Hass | undefined, id: string): string => String(hass?.states[id]?.attributes.friendly_name || humanId(id));
/** Nur Name und lesbare ID zählen; Unterstriche werden zu Leerzeichen, damit ganze Wörter erkannt werden */
const matches = (hass: Hass | undefined, id: string, re: RegExp) => re.test(humanId(id)) || re.test(label(hass, id));

/** Ganze Wörter: „ring“ steckt sonst in „Monitoring“, „ding“ in „Building“ */
const DOORBELL = /klingel|doorbell|besucher|visitor|\bding\b|\bring\b|\bbell\b/i;
const DOOR = /t[üu]r|door|front|eingang|haus|entrance/i;

export class AfWizard extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    mode: {},
    save: { attribute: false },
    unsaved: { attribute: false },
    step: { state: true },
    sub: { state: true },
    device: { state: true },
    other: { state: true },
    themePicked: { state: true },
    saving: { state: true },
    failed: { state: true },
    saved: { state: true },
    resumed: { state: true },
    linked: { state: true },
    profileId: { state: true },
    name: { state: true },
    pages: { state: true },
    extras: { state: true },
    language: { state: true },
    theme: { state: true },
    colors: { state: true },
    backdrop: { state: true },
    backdropStrength: { state: true },
    doorbell: { state: true },
    motion: { state: true },
    appliances: { state: true },
    photos: { state: true },
    ticker: { state: true },
    control: { state: true },
    dashboard: { state: true },
    presence: { state: true },
    lux: { state: true },
    room: { state: true },
    moments: { state: true },
    distance: { state: true },
    source: { state: true },
    touch: { state: true },
    area: { state: true },
    voice: { state: true },
  };

  hass?: Hass;
  config?: AmbiframeConfig;
  /** first: erster Start · display: weiteres Display anlegen */
  mode: SetupMode = "first";
  /** Im Studio standen schon ungespeicherte Änderungen – sie gehen beim Speichern mit */
  unsaved = false;
  /** Speichert die fertige Konfiguration; "" = gespeichert, sonst der Grund, warum nicht */
  save?: (config: AmbiframeConfig) => Promise<string>;

  private step: Step = "welcome";
  private sub: Part = "";
  private saving = false;
  private failed = "";
  /** Gespeichertes Ergebnis – ab hier wird nichts mehr neu gebaut */
  private saved?: { config: AmbiframeConfig; displayId: string };
  /** Mit den Antworten vom letzten Mal geöffnet */
  private resumed = false;
  /** Das Gerät hat sich gemeldet */
  private linked = false;
  private device: DeviceKind = "tablet";
  /** Name selbst getippt – Vorschläge überschreiben ihn nicht mehr */
  private named = false;
  /** „Anderer Ort“ statt eines Raums aus HA */
  private other = false;
  private profileId = "kitchen";
  private name = "";
  private pages = new Set<string>();
  private extras = new Set<string>();
  private language: "auto" | Lang = "auto";
  private theme: Theme = "ruhig";
  /** Selbst gewählt – dann ändert ein anderes Profil den Stil nicht mehr */
  private themePicked = false;
  /** Hier gewählte Farben – leer = wie bisher bzw. wie die anderen Displays */
  private colors: ColorChoice = {};
  /** Bewegtes Hintergrundbild: leer = keins, „scene“ = passend zum Stil, sonst ein bestimmtes */
  private backdrop: "" | "scene" | SceneKind = "";
  private backdropStrength: 1 | 2 | 3 = 1;
  /** Leseentfernung = Textgröße des Displays */
  private distance: TextSize = "normal";
  /** Fotos sind aus, bis man sich hier dafür entscheidet */
  private source: PhotoSource = "none";
  private doorbell: EventChoice = { on: false, entity: "", camera: "", sound: "klangschale" };
  private motion: EventChoice = { on: false, entity: "", camera: "", sound: "hinweis" };
  private appliances = new Set<string>();
  /** Nachrichten-Laufband: aus, nacheinander einblenden oder durchlaufen */
  private ticker: "off" | "fade" | "scroll" = "off";
  private photos = { folder: "", icloud: "", google: "", placeholder: "samples" as PlaceholderSource };
  private control: "embedded" | "screensaver" | "off" = "embedded";
  private dashboard = "/";
  /** Anwesenheit und Raumlicht für dieses Display – leer = aus; angeboten nur, wenn es solche Sensoren gibt */
  private presence = "";
  private lux = "";
  /** Bereich aus HA, in dem das Display hängt – leer = keiner gewählt */
  private room = "";
  /** „Was darf man hier?“ – das Profil schlägt vor */
  private touch: DisplayConfig["touch"] = "details";
  /** Beim Bedienen: Bereich (ID), der sich beim Antippen öffnet */
  private area = "";
  private voice = false;
  /** Gerade angehakte Seite – die Vorschau zeigt sie */
  private peek = "";
  /** Weitere Momente (IDs aus MOMENT_TEMPLATES) */
  private moments = new Set<string>();
  private prepared = false;

  private get steps(): Step[] {
    return this.mode === "first" ? FIRST : ADD;
  }

  private get profile(): Profile {
    return PROFILES.find((p) => p.id === this.profileId) ?? PROFILES[0];
  }

  protected willUpdate(): void {
    if (this.prepared || !this.config) return;
    this.prepared = true;
    const c = this.config;
    this.step = this.steps[0];
    this.language = c.design.language ?? "auto";
    this.theme = c.design.theme;
    this.backdrop = pictureOf(c);
    this.backdropStrength = c.design.ambient?.strength ?? 1;
    this.photos = { folder: c.photos.folder ?? "", icloud: c.photos.icloud ?? "", google: c.photos.google ?? "", placeholder: placeholderOf(c.photos) };
    this.ticker = !c.design.news_band?.enabled ? "off" : c.design.news_band.flow === "fade" ? "fade" : "scroll";
    this.source = !usesPhotos(c) ? "none" : c.photos.folder ? "folder" : c.photos.icloud ? "icloud" : c.photos.google ? "google" : "samples";
    this.dashboard = c.displays[0]?.control?.dashboard ?? "/";
    this.other = !roomsOf(this.hass).length;
    this.pickProfile("kitchen");
    if (this.other) this.suggestName();
    this.detectEvents();
    this.resume();
  }

  /* ───────── Weitermachen, wo man aufgehört hat ───────── */

  private get self(): Record<string, unknown> {
    return this as unknown as Record<string, unknown>;
  }

  private resume(): void {
    const old = readProgress(this.mode);
    const step = old && this.steps.find((s) => s === old.step && s !== "connect");
    if (!old || !step) return;
    for (const k of KEEP) {
      const v = old.answers[k];
      if (v === undefined) continue;
      this.self[k] = this.self[k] instanceof Set ? new Set(v as string[]) : v;
    }
    // „Nur eigene Schalter“ ist kein Wert und fehlt deshalb im Gemerkten
    this.touch = old.answers.touch as DisplayConfig["touch"];
    // Inzwischen gelöscht? Dann gilt die Antwort nicht mehr
    const known = (id: string) => (this.hass?.states[id] ? id : "");
    const rooms = roomsOf(this.hass);
    if (this.room && !rooms.includes(this.room)) this.room = "";
    if (this.area && !controlAreas(this.hass).some((a) => a.id === this.area)) this.area = "";
    this.presence = known(this.presence);
    this.lux = known(this.lux);
    for (const e of ["doorbell", "motion"] as const) {
      const entity = known(this[e].entity);
      this[e] = { ...this[e], entity, camera: known(this[e].camera), on: this[e].on && !!entity };
    }
    const only = (set: Set<string>, ok: (id: string) => boolean) => new Set([...set].filter(ok));
    this.pages = only(this.pages, (id) => this.config!.pages.some((p) => p.id === id));
    this.extras = only(this.extras, (id) => this.offers().some((o) => o.id === id));
    this.appliances = only(this.appliances, (id) => !!known(id));
    const moments = momentOffers(this.hass, this.config!.events);
    this.moments = only(this.moments, (id) => moments.some((m) => m.id === id));
    this.step = step === "welcome" || this.placed ? step : "place";
    this.resumed = true;
  }

  private remember(): void {
    if (!this.prepared || this.saved || this.saving || this.step === this.steps[0] && !this.room && !this.resumed) return;
    writeProgress(this.mode, this.step, Object.fromEntries(KEEP.map((k) => [k, this.self[k] instanceof Set ? [...(this.self[k] as Set<string>)] : this.self[k]])));
  }

  private restart(): void {
    clearProgress(this.mode);
    const fresh = new (this.constructor as typeof AfWizard)();
    for (const k of KEEP) this.self[k] = fresh.self[k];
    this.resumed = false;
    this.sub = "";
    this.prepared = false;
    this.requestUpdate();
  }

  /* ───────── Vorschläge aus den vorhandenen Entitäten ───────── */

  private doorbellCandidates(): string[] {
    const h = this.hass;
    return [...ids(h, "binary_sensor"), ...ids(h, "event")].filter(
      (id) => matches(h, id, DOORBELL) || h?.states[id]?.attributes.device_class === "doorbell",
    );
  }

  private motionCandidates(): string[] {
    const h = this.hass;
    const motion = ids(h, "binary_sensor").filter(
      (id) => ["motion", "occupancy", "presence"].includes(h?.states[id]?.attributes.device_class) || matches(h, id, /bewegung|motion/i),
    );
    return [...motion.filter((id) => matches(h, id, DOOR)), ...motion.filter((id) => !matches(h, id, DOOR))];
  }

  private detectEvents(): void {
    const events = this.config?.events ?? [];
    const existing = new Set(events.flatMap((e) => [e.entity, ...(e.entities ?? [])]));
    const cams = ids(this.hass, "camera");
    const cam = cams.find((id) => matches(this.hass, id, DOOR)) ?? cams[0] ?? "";
    // Gibt es so ein Ereignis schon, ist es vorbelegt, aber aus (nichts doppelt anlegen)
    const bellEvent = events.find((e) => e.kind === "alarm" && e.entity && matches(this.hass, e.entity, DOORBELL));
    const moveEvent = events.find((e) => e.kind === "live");
    const firstLive = (list: string[]) => list.find((id) => live(this.hass, id)) ?? "";
    const bell = bellEvent?.entity ?? firstLive(this.doorbellCandidates());
    const move = moveEvent?.entity ?? firstLive(this.motionCandidates());
    this.doorbell = { ...this.doorbell, on: !!bell && !bellEvent, entity: bell, camera: bellEvent?.camera ?? cam };
    // Nur mit Kamera und einem Melder, der nach Tür klingt – sonst meldet sich jede Bewegung im Zimmer
    this.motion = { ...this.motion, on: !!move && !moveEvent && !!cam && matches(this.hass, move, DOOR), entity: move, camera: moveEvent?.camera ?? cam };
    this.appliances = new Set(applianceCandidates(this.hass).filter((id) => !existing.has(id) && live(this.hass, id)));
    this.moments = new Set(momentOffers(this.hass, events).map((m) => m.id).filter((id) => SURE_MOMENTS.has(id)));
  }

  /** Steht fest, wo das Display hängt? */
  private get placed(): boolean {
    return !!this.room || (this.other && !!this.name.trim());
  }

  /** Raum gewählt: was er mitbringt, ist gleich eingestellt (und bleibt auf den nächsten Schritten änderbar) */
  private pickRoom(room: string): void {
    this.room = room;
    this.other = !room;
    const s = roomSetup(room);
    // Melder und Lichtsensor des vorigen Raums; dunkler wird ein Display nur auf Wunsch
    this.presence = this.lux = "";
    this.area = controlAreas(this.hass).find((a) => a.name === room)?.id ?? "";
    // Unbekannter Raum: die allgemeine Vorgabe, nicht die des vorher gewählten
    this.pickProfile(this.device === "tv" ? "tv" : (s.profile ?? "kitchen"));
    this.named = false;
    this.suggestName();
  }

  private pickDevice(device: DeviceKind): void {
    if (device === this.device) return;
    const tv = device === "tv" || this.device === "tv";
    this.device = device;
    if (tv) this.pickProfile(device === "tv" ? "tv" : (roomSetup(this.room).profile ?? "kitchen"));
    // Den Bildschirmschoner gibt es nur mit Fully
    if (device !== "tablet" && this.control === "screensaver") this.control = "embedded";
    this.suggestName();
  }

  private suggestName(): void {
    if (!this.named) this.name = this.freeName(this.room || t(this.profile.name));
  }

  /** Zwei Displays im selben Raum: das zweite heißt „Küche 2“ */
  private freeName(name: string): string {
    const taken = new Set(this.mode === "first" ? [] : this.config!.displays.map((d) => d.name));
    let n = 2;
    let free = name;
    while (taken.has(free)) free = `${name} ${n++}`;
    return free;
  }

  private pickProfile(id: string): void {
    this.profileId = id;
    const profile = this.profile;
    this.pages = new Set(profilePlaylist(profile, this.config?.pages ?? [], this.source !== "none").map((p) => p.page));
    this.distance = profile.display.text_size ?? "normal";
    this.touch = profile.display.touch;
    if (!this.themePicked && this.mode === "first") this.theme = SUGGESTED[id] ?? this.theme;
    const ctl = profile.display.control;
    this.control = ctl?.enabled === false ? "off" : (ctl?.mode ?? "embedded");
    this.extras = new Set(this.offers().filter((o) => o.kind && profile.pages.includes(o.kind)).map((o) => o.id));
  }

  private offers() {
    return pageOffers(this.hass, this.config?.pages ?? []);
  }

  /* ───────── Ergebnis ───────── */

  private build(): { config: AmbiframeConfig; displayId: string } {
    const c = clone(this.config!);
    if (this.mode === "first") {
      c.design.theme = this.theme;
      Object.assign(c.design, this.colors);
      if (this.language === "auto") delete c.design.language;
      else c.design.language = this.language;
      if (this.ticker !== "off") c.design.news_band = { ...c.design.news_band, enabled: true, flow: this.ticker === "fade" ? "fade" : undefined };
      else if (c.design.news_band?.enabled) c.design.news_band = { ...c.design.news_band, enabled: false };
      c.photos = { ...c.photos, placeholder: this.photos.placeholder };
      // Nur das Feld der gewählten Quelle übernehmen – was in den anderen getippt wurde, zählt nicht
      const src = this.source;
      if (src !== "samples" && src !== "none") {
        const value = this.photos[src].trim();
        if (value || src === "folder") c.photos[src] = value;
        else delete c.photos[src];
      }
      this.addEvents(c);
    }
    // Zusätzliche Seiten aus Vorlagen
    const added: string[] = [];
    const hass = roomFirst(this.hass, this.room);
    for (const tid of this.extras) {
      const tpl = PAGE_TEMPLATES.find((x) => x.id === tid);
      if (!tpl) continue;
      const id = uniqueId(tid, c.pages.map((p) => p.id));
      c.pages.push({ id, name: t(tpl.name), ...tpl.build(hass) });
      added.push(id);
    }
    const profile = this.profile;
    const name = this.name.trim() || t(profile.name);
    const first = this.mode === "first" ? c.displays[0] : undefined;
    const id = first ? first.id : uniqueId(slug(name) || "display", ["ambiframe", ...c.displays.map((d) => d.id)]); // „ambiframe“ ist in HA schon das Hauptgerät
    const display = displayFromProfile(profile, c, id, name, c.pages.some((p) => PAGE_KINDS.photo(p) && this.pages.has(p.id)));
    // Reihenfolge des Profils, dann weitere gewählte Seiten, dann neue Vorlagen
    const order = display.playlist.map((p) => p.page).filter((p) => this.pages.has(p));
    const rest = c.pages.map((p) => p.id).filter((p) => this.pages.has(p) && !order.includes(p));
    const playlist = [...order, ...rest, ...added];
    display.playlist = (playlist.length ? playlist : [c.pages[0].id]).map((page) => ({ page }));
    display.control =
      this.control === "off"
        ? { enabled: false, dashboard: this.dashboard, idle: 60 }
        : { ...display.control, enabled: true, mode: this.control, dashboard: this.dashboard };
    const watchdog = this.fullyButton();
    if (watchdog) display.watchdog = { button: watchdog, after: 120 };
    // Nur Melder angeben – Wartezeit, Abdunkeln und Lux-Grenzen bleiben bei den Standardwerten (im Studio einstellbar)
    if (this.distance === "normal") delete display.text_size;
    else display.text_size = this.distance;
    if (this.presence) display.presence = { entities: [this.presence], idle: "dim" };
    if (this.lux) display.brightness = { entity: this.lux };
    // Weiteres Display: Der gemeinsame Stil bleibt, ein anderer gilt nur hier
    if (!first && this.themePicked && this.theme !== c.design.theme) display.theme = this.theme;
    if (!first && Object.keys(this.colors).length) display.design = { ...display.design, ...(this.colors as DisplayConfig["design"]) };
    if (this.backdrop !== pictureOf(c) || (this.backdrop && this.backdropStrength !== (c.design.ambient?.strength ?? 1))) {
      const ambient = { ...c.design.ambient, type: this.backdrop || ("signature" as const), ...(this.backdrop ? { strength: this.backdropStrength } : {}) };
      if (first) c.design.ambient = ambient;
      else display.design = { ...display.design, ambient };
    }
    if (first) {
      // Bewährtes behalten (Nachtmodus, Neustart-Taste), Profil drüberlegen
      c.displays[0] = { ...first, ...display, night: display.night.page ? display.night : first.night } as DisplayConfig;
    } else {
      c.displays.push(display);
    }
    if (this.control !== "off") this.applyTouch(c, c.displays.find((d) => d.id === id)!);
    c.setup_complete = true;
    return { config: c, displayId: id };
  }

  private applyTouch(c: AmbiframeConfig, d: DisplayConfig): void {
    if (this.touch) d.touch = this.touch;
    else delete d.touch;
    if (this.touch === "control" && this.voice) {
      d.voice = { enabled: true };
      c.voice_pages = true;
    }
    if (this.touch !== "control" || !this.area) return void delete d.room;
    d.room = this.area;
    if (!c.rooms?.some((r) => r.id === this.area)) c.rooms = [...(c.rooms ?? []), suggestRoom(this.hass!, this.area)];
  }

  private addEvents(c: AmbiframeConfig): void {
    const taken = () => c.events.map((e) => e.id);
    const add = (tplId: string, extra: Partial<EventConfig>) => {
      const tpl = EVENT_TEMPLATES.find((x) => x.id === tplId)!;
      c.events.push({ ...tpl.build(this.hass, c), ...extra, id: uniqueId(tplId, taken()) } as EventConfig);
    };
    const bell = this.doorbell;
    if (bell.on && bell.entity) {
      const isEvent = bell.entity.startsWith("event.");
      add("klingel", { entity: bell.entity, to: isEvent ? "*" : "on", camera: bell.camera || undefined, sound: bell.sound || undefined, volume: 80 });
    }
    const move = this.motion;
    if (move.on && move.entity) {
      add("bewegung", {
        entity: move.entity,
        camera: move.camera || undefined,
        sound: move.sound || undefined,
        volume: 30,
        quiet: { after: "22:00", before: "07:00" },
        quiet_action: "mute",
      });
    }
    for (const m of MOMENT_TEMPLATES) if (this.moments.has(m.id)) c.events.push(momentFrom(this.hass, m, uniqueId(m.id, taken())));
    for (const id of this.appliances) {
      add("geraet", {
        name: label(this.hass, id),
        entity: id,
        ...applianceLook(this.hass, id),
        ...applianceTrigger(this.hass, id),
        sound: "glas",
        volume: 50,
        quiet: { after: "22:00", before: "07:00" },
        quiet_action: "mute",
      });
    }
  }

  /** „Start-URL laden“ eines Fully-Geräts als Neustart-Taste – nur wenn es genau eines gibt, das noch kein anderes Display nutzt */
  private fullyButton(): string | undefined {
    if (this.control === "off" || this.device !== "tablet") return undefined;
    const used = new Set(
      (this.config?.displays ?? []).slice(this.mode === "first" ? 1 : 0).map((d) => d.watchdog?.button),
    );
    const buttons = ids(this.hass, "button").filter((id) => /start_?url/i.test(id) && !used.has(id));
    return buttons.length === 1 ? buttons[0] : undefined;
  }

  private go(step: Step, part: Part = ""): void {
    this.peek = "";
    this.failed = "";
    this.step = step;
    this.sub = part;
    // Neuer Schritt: oben anfangen, Vorleser liest die Überschrift
    void this.updateComplete.then(() => {
      this.renderRoot.querySelector("main")?.scrollTo?.(0, 0);
      this.renderRoot.querySelector<HTMLElement>("h2")?.focus();
    });
  }

  private get index(): number {
    return this.steps.indexOf(this.step);
  }

  private back(): void {
    if (this.saving) return;
    if (this.saved) return this.finish();
    if (this.sub) {
      const from = this.sub;
      this.go("review");
      return void this.updateComplete.then(() => this.renderRoot.querySelector<HTMLElement>(`[data-part="${from}"]`)?.focus());
    }
    if (this.index > 0) this.go(this.steps[this.index - 1]);
    else this.close();
  }

  private get dialog(): HTMLDialogElement | null {
    return this.renderRoot.querySelector("dialog");
  }

  protected updated(): void {
    // Echter Dialog: der Rest der Seite ist gesperrt, der Fokus bleibt drin
    if (this.dialog && !this.dialog.open) this.dialog.showModal?.();
    this.remember();
  }

  /** Escape geht einen Schritt zurück; ganz vorn schließt es – die Antworten bleiben für das nächste Mal */
  private onCancel(e: Event): void {
    e.preventDefault();
    this.back();
  }

  /** Erst speichern, dann verbinden: Sonst zeigt das Gerät beim Scannen noch die Standardseiten */
  private async store(): Promise<void> {
    if (this.saving) return;
    const result = this.build();
    this.saving = true;
    this.failed = "";
    const error = (await this.save?.(result.config)) ?? "";
    this.saving = false;
    if (error) return void (this.failed = error);
    this.saved = result;
    clearProgress(this.mode);
    this.go("connect");
  }

  private finish(): void {
    this.dispatchEvent(new CustomEvent("wizard-done", { detail: { displayId: this.saved!.displayId, linked: this.linked }, bubbles: true, composed: true }));
  }

  private close(): void {
    if (this.saving) return;
    if (this.saved) return this.finish();
    this.dispatchEvent(new CustomEvent("wizard-close", { bubbles: true, composed: true }));
  }

  /* ───────── Darstellung ───────── */

  private stepName(step: Step): string {
    return { welcome: t("Willkommen"), place: t("Ort"), style: t("Stil"), review: t("Überblick"), connect: t("Verbinden") }[step];
  }

  protected render() {
    if (!this.config) return nothing;
    const { steps, step } = this;
    return html`<dialog class=${step} aria-labelledby="titel" @cancel=${(e: Event) => this.onCancel(e)} @close=${() => this.isConnected && this.dialog?.showModal?.()}>
      <header>
        <b id="titel">${brandMark(22)}${this.mode === "first" ? t("Ambiframe einrichten") : t("Neues Display")}</b>
        <span class="where" aria-live="polite">${t("Schritt {n} von {all}: {name}", { n: this.index + 1, all: steps.length, name: this.stepName(step) })}</span>
        <button class="icon" aria-label=${t("Schließen")} title=${this.saved ? t("Schließen") : t("Schließen – deine Antworten bleiben gemerkt")} @click=${() => this.close()}>${iconSvg("close", "ic")}</button>
        <i class="bar" style="width:${((this.index + 1) / steps.length) * 100}%"></i>
      </header>
      <main>
        <div class="split">
          <div class="look">${this.renderLook()}</div>
          <div class="ask">
            ${this.resumed && !this.sub && step !== "connect"
              ? html`<p class="resumed">${t("Du machst weiter, wo du aufgehört hast.")} <button class="link" @click=${() => this.restart()}>${t("Von vorn beginnen")}</button></p>`
              : nothing}
            ${this.renderStep()}
          </div>
        </div>
      </main>
      ${this.renderFooter()}
    </dialog>`;
  }

  private renderFooter() {
    const { step } = this;
    if (step === "connect")
      return html`<footer><span class="grow"></span><button class=${this.linked ? "primary" : ""} @click=${() => this.finish()}>${this.linked ? t("Fertig") : t("Später verbinden")}</button></footer>`;
    if (this.sub) return html`<footer><span class="grow"></span><button class="primary" @click=${() => this.back()}>${t("Übernehmen")}</button></footer>`;
    return html`<footer>
      ${this.index > 0 ? html`<button class="ghost" ?disabled=${this.saving} @click=${() => this.back()}>${t("Zurück")}</button>` : nothing}
      <span class="grow"></span>
      ${step === "review"
        ? html`<button class="primary" ?disabled=${this.saving} @click=${() => this.store()}>${this.saving ? t("Speichert …") : t("Speichern und verbinden")}</button>`
        : html`<button class="primary" ?disabled=${step === "place" && !this.placed} @click=${() => this.go(this.steps[this.index + 1])}>${step === "welcome" ? t("Los geht’s") : t("Weiter")}</button>`}
    </footer>`;
  }

  /** Links steht immer das Display, wie es gerade würde */
  private renderLook() {
    const { step } = this;
    // Stile unterscheiden sich am besten auf einer Seite mit mehreren Kacheln
    const kinds = (p: PageConfig) => p.widgets.filter((w) => w.type === "weather").length;
    const weather = [...this.config!.pages].sort((a, b) => kinds(b) - kinds(a)).find(kinds)?.id;
    const note =
      step === "connect"
        ? nothing
        : html`<p class="muted">${step === "welcome" ? t("Das ist keine Beispielgrafik: So sieht dein Zuhause auf dem Display aus.") : t("Vorschau mit deinen echten Daten.")}</p>`;
    return html`${this.renderPreview(step === "style" ? weather : this.sub === "photos" ? this.photoPage() : undefined)}${note}`;
  }

  private renderStep(): TemplateResult {
    switch (this.step) {
      case "welcome":
        return this.renderWelcome();
      case "place":
        return this.renderPlace();
      case "style":
        return this.renderStyle();
      case "connect":
        return this.renderConnect();
      default:
        switch (this.sub) {
          case "place":
            return this.renderName();
          case "pages":
            return this.renderContent();
          case "moments":
            return this.renderEvents();
          case "photos":
            return this.renderPhotos();
          case "ticker":
            return this.renderTicker();
          case "device":
            return this.renderDevice();
          default:
            return this.renderReview();
        }
    }
  }

  /** Echte Vorschau des Ergebnisses – neu gebaut nur, wenn sich etwas ändert (sonst finge sie bei jedem Zustand von vorn an) */
  private shown?: { text: string; config: AmbiframeConfig };
  private renderPreview(fallback?: string) {
    const { config, displayId } = this.saved ?? this.build();
    const text = JSON.stringify(config);
    if (this.shown?.text !== text) this.shown = { text, config };
    return html`<div class="preview" inert><af-display preview .hass=${this.hass} .config=${this.shown!.config} display-id=${displayId} .fixedPage=${config.pages.some((p) => p.id === this.peek) ? this.peek : (fallback ?? null)} .speed=${0.15}></af-display></div>`;
  }

  /* ───────── 1 Willkommen ───────── */

  private renderWelcome() {
    const finds = homeFinds(this.hass);
    return html`<h2 tabindex="-1">${t("Willkommen bei Ambiframe")}</h2>
      <p class="lead">${t("Dein Zuhause auf einem ruhigen Bildschirm. In vier kurzen Schritten hängt es an der Wand.")}</p>
      ${finds.length
        ? html`<h3>${t("In deinem Home Assistant gefunden")}</h3>
            <ul class="finds">${finds.map((f) => html`<li>${iconSvg(f.icon, "ic")}<span>${f.text}</span></li>`)}</ul>
            <p class="muted">${t("Daraus baut Ambiframe deine ersten Seiten. Ändern kannst du später alles.")}</p>`
        : html`<p class="muted">${t("In deinem Home Assistant gibt es noch wenig zu zeigen. Uhr und Datum laufen trotzdem, der Rest kommt dazu, sobald du Geräte hast.")}</p>`}
      ${this.renderLanguage()}`;
  }

  private renderLanguage() {
    const langs: [string, string][] = [
      ["auto", t("automatisch (wie der HA-Benutzer)")],
      ["de", "Deutsch"],
      ["en", "English"],
      ["nl", "Nederlands"],
      ["fr", "Français"],
    ];
    return html`<label class="field"
      ><span>${t("Sprache auf dem Display")}</span>
      <select @change=${(e: Event) => (this.language = (e.target as HTMLSelectElement).value as "auto" | Lang)}>
        ${langs.map(([v, l]) => html`<option value=${v} ?selected=${this.language === v}>${l}</option>`)}
      </select></label
    >`;
  }

  /* ───────── 2 Ort ───────── */

  private renderPlace() {
    const rooms = roomsOf(this.hass);
    const devices: [DeviceKind, string, string, string][] = [
      ["tablet", "tablet", t("Tablet oder Bilderrahmen"), t("Android, Fire, Fully Kiosk oder ein Browser")],
      ["ipad", "phone", t("iPad oder iPhone"), t("Mit der Home-Assistant-App")],
      ["tv", "tv", t("Fernseher"), t("Nur anzeigen, ohne Bedienung und Ton")],
    ];
    return html`<h2 tabindex="-1">${t("Wo hängt das Display?")}</h2>
      ${rooms.length
        ? html`<p class="lead">${t("Tippe den Raum an. Ambiframe stellt danach alles Passende ein.")}</p>
            <div class="chips" role="radiogroup" aria-label=${t("Raum")}>
              ${rooms.map((r) => this.chip("room", r, r === this.room, () => this.pickRoom(r)))} ${this.chip("room", t("Anderer Ort"), this.other, () => this.pickRoom(""))}
            </div>`
        : nothing}
      ${this.other
        ? html`<h3>${t("Was passt am ehesten?")}</h3>
            <div class="grid">
              ${PROFILES.filter((p) => (p.id === "tv") === (this.device === "tv")).map(
                (p) => html`<button class="choice ${this.profileId === p.id ? "on" : ""}" aria-pressed=${this.profileId === p.id ? "true" : "false"} @click=${() => {
                  this.pickProfile(p.id);
                  this.suggestName();
                }}>
                  <b>${iconSvg(p.icon, "ic")}${t(p.name)}</b><span>${t(p.hint)}</span>
                </button>`,
              )}
            </div>
            ${this.nameField()}`
        : nothing}
      <h3>${t("Welches Gerät ist es?")}</h3>
      <div class="grid">
        ${devices.map(
          ([v, icon, name, hint]) => html`<button class="choice ${this.device === v ? "on" : ""}" aria-pressed=${this.device === v ? "true" : "false"} @click=${() => this.pickDevice(v)}>
            <b>${iconSvg(icon, "ic")}${name}</b><span>${hint}</span>
          </button>`,
        )}
      </div>`;
  }

  private chip(group: string, name: string, on: boolean, pick: () => void) {
    return html`<label class="chip"><input type="radio" name=${group} .checked=${on} @change=${pick} /><span>${name}</span></label>`;
  }

  private nameField() {
    return html`<label class="field"
      ><span>${t("Name")}</span><input .value=${this.name} @input=${(e: Event) => {
        this.name = (e.target as HTMLInputElement).value;
        this.named = !!this.name.trim();
      }}
    /></label>`;
  }

  /* ───────── 3 Stil ───────── */

  private renderStyle() {
    const first = this.mode === "first";
    const groups = themeGroups();
    const suggested = SUGGESTED[this.profileId];
    // Der Vorschlag für den Ort steht immer vorn und ist sichtbar gewählt
    const best = [...new Set([suggested, ...groups.find(([g]) => g === RECOMMENDED)![1]])].filter((id) => THEMES.some((x) => x.id === id)).slice(0, 6);
    const rest = groups.flatMap(([, list]) => list).filter((id) => !best.includes(id));
    const mode = (this.profile.display.mode ?? this.config!.design.mode) === "dark" ? "dark" : "light";
    const same = !first && !this.themePicked;
    const look: ColorChoice = { ...this.config!.design, ...this.colors };
    if (look.palette === "stil") look.palette = undefined;
    const mine = look.motif === "none" ? undefined : sceneOf(this.theme);
    const card = (id: string) => {
      const th = THEMES.find((x) => x.id === id);
      if (!th) return nothing;
      const on = this.theme === id && !same;
      const note = id === suggested ? t("Vorschlag für „{name}“", { name: this.name || t(this.profile.name) }) : id === BEST_READ ? t("Am besten lesbar") : "";
      return html`<button
        class="choice pic ${on ? "on" : ""}"
        aria-pressed=${on ? "true" : "false"}
        title=${t(th.hint)}
        @click=${() => {
          this.theme = id as Theme;
          this.themePicked = true;
        }}
      >
        ${styleThumb(id, mode)}<b>${t(th.name)}</b>${note ? html`<span>${note}</span>` : nothing}
      </button>`;
    };
    return html`<h2 tabindex="-1">${t("Wie soll es aussehen?")}</h2>
      ${first
        ? html`<p class="lead">${t("Tippe einen Stil an, die Vorschau wechselt sofort mit.")}</p>`
        : html`<button class="choice same ${same ? "on" : ""}" aria-pressed=${same ? "true" : "false"} @click=${() => {
            this.themePicked = false;
            this.theme = this.config!.design.theme;
          }}>
            <b>${t("Wie deine anderen Displays")}</b><span>${t("Ein anderer Stil gilt nur für dieses Display.")}</span>
          </button>`}
      <div class="grid pics">${best.map(card)}</div>
      <details ?open=${this.themePicked && rest.includes(this.theme)}>
        <summary>${t("Mehr Stile ({n})", { n: rest.length })}</summary>
        <div class="grid pics">${rest.map(card)}</div>
      </details>
      <details class="colors" ?open=${!!Object.keys(this.colors).length}>
        <summary>${t("Farben")} · ${paletteName(look.palette)}</summary>
        ${palettePicker({
          theme: this.theme,
          mode,
          value: look,
          set: (x) => (this.colors = { ...this.colors, ...x, ...("palette" in x && !x.palette && this.config!.design.palette ? { palette: "stil" } : {}) }),
        })}
      </details>
      ${sceneOf(this.theme) ? this.renderScene(mine, mode, look) : nothing}`;
  }

  /** Bewegtes Hintergrundbild: Schalter, darunter passend zum Stil oder frei gewählt, in drei Stärken */
  private renderScene(mine: SceneKind | undefined, mode: "light" | "dark", look: ColorChoice) {
    const shown = isScene(this.backdrop) ? this.backdrop : mine;
    return html`<label class="check"
        ><input type="checkbox" .checked=${!!this.backdrop} @change=${() => (this.backdrop = this.backdrop ? "" : mine ? "scene" : "cutout")} /><span
          >${t("Bewegter Hintergrund")}<small>${shown ? t(SCENES[shown][1]) : t("Formen und Linien bewegen sich leise hinter den Kacheln")}</small></span
        ></label
      >
      ${this.backdrop
        ? html`<div class="strength" role="group" aria-label=${t("Wie deutlich?")}>
              ${STRENGTHS.map(([n, name]) => html`<button class="chip ${this.backdropStrength === n ? "on" : ""}" aria-pressed=${this.backdropStrength === n ? "true" : "false"} @click=${() => (this.backdropStrength = n)}>${t(name)}</button>`)}
            </div>
            <details>
              <summary>${t("Anderes Bild wählen")} · ${isScene(this.backdrop) ? t(SCENES[this.backdrop][0]) : t("Passend zum Stil")}</summary>
              <div style=${sceneLook(this.theme, mode, sourceOf(look.palette, this.theme, mode, look.tone))}>
                ${mine ? html`<div class="scns">${sceneTile(mine, this.backdrop === "scene", () => (this.backdrop = "scene"), mode, t("Passend zum Stil"), undefined, this.backdropStrength)}</div>` : nothing}
                ${sceneGallery(this.backdrop, (k) => (this.backdrop = k), mode)}
              </div>
            </details>`
        : nothing}`;
  }

  /* ───────── 4 Überblick ───────── */

  private renderReview() {
    const list = (names: string[], max = 4) => names.slice(0, max).join(", ") + (names.length > max ? ` +${names.length - max}` : "");
    const far = { normal: t("Nah davor"), large: t("Zwei bis drei Meter"), far: t("Quer durch den Raum") }[this.distance as "normal" | "large" | "far"] ?? "";
    const pages = [...this.config!.pages.filter((p) => this.pages.has(p.id)).map((p) => p.name), ...[...this.extras].map((id) => t(PAGE_TEMPLATES.find((p) => p.id === id)?.name ?? ""))];
    const moments = [
      this.doorbell.on && this.doorbell.entity && label(this.hass, this.doorbell.entity),
      this.motion.on && this.motion.entity && label(this.hass, this.motion.entity),
      ...[...this.appliances].map((id) => t("{name} fertig", { name: label(this.hass, id) })),
      ...MOMENT_TEMPLATES.filter((m) => this.moments.has(m.id)).map((m) => t(m.name)),
    ].filter((x): x is string => !!x);
    const link = this.source === "icloud" || this.source === "google" ? this.photos[this.source].trim() : "x";
    const photos = {
      none: t("Aus"),
      samples: t("Beispielfotos"),
      icloud: t("iCloud-Album"),
      google: t("Google-Fotos-Album"),
      folder: t("Ordner in Home Assistant"),
    }[this.source];
    const touch = {
      view: t("Nur ansehen"),
      own: t("Eigene Schalter antippen"),
      details: t("Antippen öffnet Kameras, Nachrichten und Musik groß"),
      control: t("Licht, Rollläden, Heizung und Musik antippen"),
    }[this.touch ?? "own"];
    const device = [this.control === "off" ? t("Nur anzeigen") : touch, this.presence && t("ruht, wenn niemand da ist"), this.lux && t("Helligkeit nach Raumlicht"), this.touch === "control" && this.voice && t("Sprechen")].filter(Boolean).join(" · ");
    const row = (part: Part, icon: string, name: string, text: string) => html`<li>
      <button data-part=${part} @click=${() => this.go("review", part)}>
        ${iconSvg(icon, "ic")}<span><b>${name}</b><span>${text}</span></span><em>${t("Ändern")}</em>
      </button>
    </li>`;
    const none = !this.pages.size && !this.extras.size;
    return html`<h2 tabindex="-1">${t("Passt das so?")}</h2>
      <p class="lead">${t("Das hat Ambiframe für dich vorbereitet. Du kannst direkt speichern oder einzelne Punkte ändern.")}</p>
      <ul class="rows-list">
        ${row("place", "home", this.name.trim() || t(this.profile.name), far)}
        ${row("pages", "page", t("{n} Seiten", { n: pages.length }), none ? t("Noch keine gewählt – dann läuft nur die erste Seite.") : list(pages))}
        ${this.mode === "first"
          ? html`${row("moments", "bell", t("Momente"), moments.length ? list(moments, 3) : t("Keine – das Display bleibt ruhig."))}
              ${row("photos", "image", t("Fotos"), link ? photos : t("{name}: Der Link fehlt noch, bis dahin laufen Beispielfotos.", { name: photos }))}
              ${row("ticker", "news", t("Laufband"), { off: t("Aus"), fade: t("Schlagzeilen nacheinander"), scroll: t("Schlagzeilen laufen durch") }[this.ticker])}`
          : nothing}
        ${row("device", "tablet", t("Bedienung"), device)}
      </ul>
      ${this.mode === "display" ? html`<p class="muted">${t("Momente, Fotoalbum und Laufband gelten für alle Displays und bleiben, wie sie sind.")}</p>` : nothing}
      ${this.unsaved ? html`<p class="muted">${t("Im Studio sind noch Änderungen offen. Sie werden mitgespeichert.")}</p>` : nothing}
      ${this.failed ? html`<p class="failed" role="alert">${iconSvg("warning", "ic")}<span>${this.failed}</span></p>` : nothing}`;
  }

  private renderName() {
    const far: [TextSize, string, string][] = [
      ["normal", t("Nah davor"), t("bis etwa 1 Meter, z. B. am Bett")],
      ["large", t("Zwei bis drei Meter"), t("im Vorbeigehen, vom Esstisch aus")],
      ["far", t("Quer durch den Raum"), t("Schrift noch größer, Nebensächliches entfällt")],
    ];
    return html`<h2 tabindex="-1">${t("Name und Entfernung")}</h2>
      ${this.nameField()}
      <h3>${t("Aus welcher Entfernung schaust du meistens?")}</h3>
      <div class="grid">
        ${far.map(
          ([v, name, hint]) => html`<button class="choice ${this.distance === v ? "on" : ""}" aria-pressed=${this.distance === v ? "true" : "false"} @click=${() => (this.distance = v)}>
            <b>${name}</b><span>${hint}</span>
          </button>`,
        )}
      </div>`;
  }

  /* ───────── 5 Verbinden ───────── */

  private renderConnect() {
    const { config, displayId } = this.saved!;
    const name = config.displays.find((d) => d.id === displayId)!.name;
    return html`<h2 tabindex="-1">${this.linked ? t("Geschafft!") : t("Jetzt das Gerät verbinden")}</h2>
      <p class="lead">${this.linked ? t("Dein Display läuft. Alles Weitere stellst du im Studio ein.") : t("Gespeichert ist schon alles. Du kannst das Gerät auch später verbinden.")}</p>
      <af-connect .hass=${this.hass} .displayId=${displayId} .name=${name} .kind=${this.device} ?many=${config.displays.length > 1} live @connected=${() => (this.linked = true)}></af-connect>`;
  }

  /* ───────── Unterseiten des Überblicks ───────── */

  /** Quelle gewählt: Die Fotoseite kommt dazu, bei „Keine Fotos“ fällt sie weg */
  private pickSource(source: PhotoSource): void {
    this.source = source;
    const photo = (this.config?.pages ?? []).filter(PAGE_KINDS.photo).map((p) => p.id);
    const next = new Set(this.pages);
    if (source === "none") for (const id of photo) next.delete(id);
    else if (photo[0] && !photo.some((id) => next.has(id))) next.add(photo[0]);
    this.pages = next;
  }

  private photoPage(): string | undefined {
    return this.config?.pages.find((p) => this.pages.has(p.id) && p.background.type === "photo")?.id;
  }

  private toggled(set: Set<string>, id: string): Set<string> {
    const next = new Set(set);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    return next;
  }

  private renderContent() {
    const offer = this.offers();
    const hass = roomFirst(this.hass, this.room);
    return html`<h2 tabindex="-1">${t("Was soll das Display zeigen?")}</h2>
      <p class="lead">${t("Angehakt ist, was zum Ort passt. Die Vorschau zeigt, was du gerade antippst.")}</p>
      <div class="checks">
        ${this.config!.pages.map(
          (p) => html`<label class="check"
            ><input type="checkbox" .checked=${this.pages.has(p.id)} @change=${() => {
                this.pages = this.toggled(this.pages, p.id);
                this.peek = this.pages.has(p.id) ? p.id : "";
                // Fotoseite hier an- oder abgewählt: „Fotos“ zeigt dasselbe
                const shown = this.config!.pages.some((x) => PAGE_KINDS.photo(x) && this.pages.has(x.id));
                if (shown !== (this.source !== "none")) this.source = shown ? "samples" : "none";
              }} />${pageThumb(p)}<span
              >${p.name}</span
            ></label
          >`,
        )}
      </div>
      ${offer.length
        ? html`<h3>${t("Neue Seiten dazu")}</h3>
            <div class="checks">
              ${offer.map(
                (o) => html`<label class="check"
                  ><input type="checkbox" .checked=${this.extras.has(o.id)} @change=${() => {
                    this.extras = this.toggled(this.extras, o.id);
                    this.peek = this.extras.has(o.id) ? o.id : "";
                  }} />${pageThumb(PAGE_TEMPLATES.find((p) => p.id === o.id)!.build(hass) as Pick<PageConfig, "widgets">)}<span
                    >${t(PAGE_TEMPLATES.find((p) => p.id === o.id)!.name)}${o.from.length
                      ? html`<small>${o.from.slice(0, 3).join(", ")}${o.from.length > 3 ? ` +${o.from.length - 3}` : ""}</small>`
                      : nothing}</span
                  ></label
                >`,
              )}
            </div>`
        : nothing}
      ${this.extras.has("morgen") && !this.config!.summary?.enabled ? html`<p class="hint">${t("Die Zusammenfassung schreibt eine KI. Einschalten: Studio → Alle Displays → Fotos & KI.")}</p>` : nothing}`;
  }

  private entitySelect(value: string, options: string[], onChange: (v: string) => void) {
    return html`<select @change=${(e: Event) => onChange((e.target as HTMLSelectElement).value)}>
      <option value="" ?selected=${!value}>${t("keine")}</option>
      ${options.map(
        (id) => html`<option value=${id} ?selected=${id === value}>${label(this.hass, id)}${live(this.hass, id) ? "" : ` (${t("nicht verfügbar")})`}</option>`,
      )}
    </select>`;
  }

  private soundSelect(value: string, onChange: (v: string) => void, volume: number) {
    return html`<span class="sound">
      <select @change=${(e: Event) => onChange((e.target as HTMLSelectElement).value)}>
        <option value="" ?selected=${!value}>${t("ohne Ton")}</option>
        ${SOUNDS.filter(([id]) => id !== "alarm").map(([id, name]) => html`<option value=${id} ?selected=${id === value}>${t(name)}</option>`)}
      </select>
      <button class="small" ?disabled=${!value} title=${t("Anhören")} aria-label=${t("Anhören")} @click=${() => value && playSound(value, volume)}>${iconSvg("play", "ic")}</button>
    </span>`;
  }

  private renderEvent(icon: string, title: string, choice: EventChoice, set: (c: EventChoice) => void, candidates: string[], volume: number, note?: string, missing?: string) {
    // Nichts Passendes in HA: ehrlich sagen statt einen leeren Schalter anbieten
    if (!candidates.length && !choice.entity) return html`<div class="event off"><b>${iconSvg(icon, "ic")}${title}</b><p class="hint">${missing}</p></div>`;
    return html`<div class="event ${choice.on ? "" : "off"}">
      <label class="switch"
        ><input type="checkbox" .checked=${choice.on} @change=${() => set({ ...choice, on: !choice.on })} /><b>${iconSvg(icon, "ic")}${title}</b></label
      >
      ${!choice.on ? nothing : html`<div class="rows">
        <label><span>${t("Auslöser")}</span>${this.entitySelect(choice.entity, candidates, (v) => set({ ...choice, entity: v }))}</label>
        <label><span>${t("Kamera")}</span>${this.entitySelect(choice.camera, ids(this.hass, "camera"), (v) => set({ ...choice, camera: v }))}</label>
        <label><span>${t("Ton")}</span>${this.soundSelect(choice.sound, (v) => set({ ...choice, sound: v }), volume)}</label>
      </div>`}
      ${choice.on && note ? html`<p class="hint">${note}</p>` : nothing}
    </div>`;
  }

  private renderMoments() {
    const offer = momentOffers(this.hass, this.config?.events ?? []);
    if (!offer.length) return nothing;
    return html`<h3>${t("Weitere Momente")}</h3>
      <div class="checks">
        ${offer.map(
          (m) => html`<label class="check"
            ><input type="checkbox" .checked=${this.moments.has(m.id)} @change=${() => (this.moments = this.toggled(this.moments, m.id))} /><span
              >${t(m.name)}<small>${m.from}</small></span
            ></label
          >`,
        )}
      </div>`;
  }

  private renderEvents() {
    const appliances = applianceCandidates(this.hass);
    return html`<h2 tabindex="-1">${t("Worauf soll es reagieren?")}</h2>
      <p class="lead">${t("Gefunden in deinem Home Assistant. Töne sind dezent, daneben kannst du sie anhören.")}</p>
      ${this.renderEvent("bell", t("Klingel → Vollbild mit Kamera"), this.doorbell, (c) => (this.doorbell = c), this.doorbellCandidates(), 80, undefined, t("Keine Klingel in Home Assistant gefunden – lässt sich später im Studio unter Momente einrichten."))}
      ${this.renderEvent(
        "motion",
        t("Bewegung an der Tür → Kamera als Bild-im-Bild"),
        this.motion,
        (c) => (this.motion = c),
        this.motionCandidates(),
        30,
        t("Leiser als die Klingel, nachts (22–7 Uhr) stumm."),
        t("Kein Bewegungsmelder gefunden – lässt sich später im Studio unter Momente einrichten."),
      )}
      ${appliances.length
        ? html`<div class="event">
            <b>${iconSvg("washer", "ic")}${t("Gerät fertig → Hinweis und Erinnerung")}</b>
            <div class="checks">
              ${appliances.map(
                (id) => html`<label class="check"
                  ><input type="checkbox" .checked=${this.appliances.has(id)} @change=${() => (this.appliances = this.toggled(this.appliances, id))} /><span
                    >${label(this.hass, id)}</span
                  ></label
                >`,
              )}
            </div>
          </div>`
        : nothing}
      ${this.renderMoments()}`;
  }

  private renderTicker() {
    const choices: [typeof this.ticker, string, string][] = [
      ["off", t("Kein Laufband"), t("Der untere Rand bleibt frei. Einschalten geht später jederzeit im Studio.")],
      ["fade", t("Schlagzeilen nacheinander"), t("Eine Meldung steht ruhig unten am Rand und blendet dann weich zur nächsten über.")],
      ["scroll", t("Schlagzeilen laufen durch"), this.profileId === "tv" ? t("Am Fernseher ruckelt das – dort bleibt dieses Laufband aus.") : t("Die Meldungen ziehen langsam von rechts nach links.")],
    ];
    return html`<h2 tabindex="-1">${t("Nachrichten am unteren Rand?")}</h2>
      <p class="lead">${t("Das Laufband liegt über allen Seiten. Quellen, Größe und Uhrzeiten stellst du später im Studio ein.")}</p>
      <div class="grid gap">
        ${choices.map(
          ([v, name, hint]) => html`<button class="choice ${this.ticker === v ? "on" : ""}" aria-pressed=${this.ticker === v ? "true" : "false"} @click=${() => (this.ticker = v)}>
            <b>${name}</b><span>${hint}</span>
          </button>`,
        )}
      </div>`;
  }

  private renderPhotos() {
    const p = this.photos;
    const sources: [PhotoSource, string, string][] = [
      ["none", t("Keine Fotos"), t("Das Display zeigt Uhr und Info-Seiten im gewählten Stil. Fotos lassen sich später jederzeit einschalten.")],
      ["samples", t("Erst einmal Beispielfotos"), t("Eigene Fotos lassen sich später im Studio eintragen.")],
      ["icloud", t("iCloud-Album"), t("Fotos-App → Album teilen → „Öffentliche Website“ an → Link kopieren.")],
      ["google", t("Google-Fotos-Album"), t("Album teilen → Link kopieren.")],
      ["folder", t("Ordner in Home Assistant"), t("HA → Medien → Lokale Medien → Ordner „ambiframe“ anlegen und Fotos hochladen.")],
    ];
    const field = (key: "folder" | "icloud" | "google", name: string, placeholder: string) =>
      html`<label class="field"
        ><span>${name}</span><input .value=${p[key]} placeholder=${placeholder} @input=${(e: Event) => (this.photos = { ...this.photos, [key]: (e.target as HTMLInputElement).value })}
      /></label>`;
    return html`<h2 tabindex="-1">${t("Möchtest du Fotos zeigen?")}</h2>
      <div class="grid gap">
        ${sources.map(
          ([v, name, hint]) => html`<button class="choice ${this.source === v ? "on" : ""}" aria-pressed=${this.source === v ? "true" : "false"} @click=${() => this.pickSource(v)}>
            <b>${name}</b><span>${hint}</span>
          </button>`,
        )}
      </div>
      ${this.source === "icloud"
        ? field("icloud", t("Link zum Album"), "https://photos.icloud.com/shared/album/…")
        : this.source === "google"
          ? field("google", t("Link zum Album"), "https://photos.app.goo.gl/…")
          : this.source === "folder"
            ? field("folder", t("Fotoordner"), "media-source://media_source/local/ambiframe")
            : this.source === "none"
              ? nothing
              : html`<label class="field"
                ><span>${t("Platzhalter-Bilder")}</span
                ><select @change=${(e: Event) => (this.photos = { ...p, placeholder: (e.target as HTMLSelectElement).value as PlaceholderSource })}>
                  ${PLACEHOLDER_OPTIONS.map(([id, name]) => html`<option value=${id} ?selected=${p.placeholder === id}>${t(name)}</option>`)}
                </select></label
              >`}`;
  }

  private renderDevice() {
    const options: ["embedded" | "screensaver" | "off", string, string][] = [
      ["embedded", t("Dashboard über Ambiframe"), t("Ambiframe läuft immer; Antippen blendet das HA-Dashboard ein, danach geht es von selbst zurück.")],
      [
        "screensaver",
        t("Ambiframe als Bildschirmschoner"),
        t("Fully zeigt das Dashboard; nach einer Minute ohne Berührung erscheint Ambiframe. Klingel und Kamera holen es sofort nach vorn."),
      ],
      ["off", t("Nur anzeigen"), t("Keine Bedienung – z. B. für den Fernseher.")],
    ];
    return html`<h2 tabindex="-1">${t("Bedienung")}</h2>
      <div class="grid">
        ${options.filter(([v]) => v !== "screensaver" || this.device === "tablet").map(
          ([v, name, hint]) => html`<button class="choice ${this.control === v ? "on" : ""}" aria-pressed=${this.control === v ? "true" : "false"} @click=${() => (this.control = v)}>
            <b>${name}</b><span>${hint}</span>
          </button>`,
        )}
      </div>
      ${this.control !== "off"
        ? html`<label class="field"
            ><span>${t("Dashboard")}</span
            ><select @change=${(e: Event) => (this.dashboard = (e.target as HTMLSelectElement).value)}>
              ${dashboardOptions(this.dashboard, dashboardsOf(this.hass)).map(
                ([path, name]) => html`<option value=${path ?? "/"} ?selected=${(path ?? "/") === this.dashboard}>${t(name)}</option>`,
              )}
            </select></label
          >`
        : nothing}
      ${this.control !== "off" ? this.renderTouch() : nothing}
      ${this.renderRoom()}
      ${this.device !== "tablet"
        ? nothing
        : html`<p class="hint">
            ${this.fullyButton()
              ? t("Fully Kiosk gefunden: Ambiframe stellt Start-Seite und Bildschirmschoner selbst ein und startet das Tablet neu, falls es hängt.")
              : t("Tipp: Mit Fully Kiosk (und dessen HA-Integration) stellt Ambiframe das Tablet selbst ein.")}
          </p>`}`;
  }

  /** „Was darf man hier?“ – dieselben vier Karten wie im Studio; beim Bedienen gleich mit Raum */
  private renderTouch() {
    const areas = controlAreas(this.hass);
    const room = this.touch === "control" && this.area ? (this.config!.rooms?.find((r) => r.id === this.area) ?? suggestRoom(this.hass!, this.area)) : undefined;
    return html`<h3>${t("Was darf man hier?")}</h3>
      <div class="grid touch">
        ${TOUCH_CARDS.map(
          (c) => html`<button class="choice ${this.touch === c.touch ? "on" : ""}" aria-pressed=${this.touch === c.touch ? "true" : "false"} @click=${() => (this.touch = c.touch)}>
            ${touchPicture(c.pic)}<b>${t(c.name)}</b><span>${t(c.text)}</span>
          </button>`,
        )}
      </div>
      ${this.touch !== "control"
        ? nothing
        : areas.length
          ? html`<label class="field"
                ><span>${t("Antippen öffnet den Raum")}</span
                ><select @change=${(e: Event) => (this.area = (e.target as HTMLSelectElement).value)}>
                  <option value="" ?selected=${!this.area}>${t("bitte wählen")}</option>
                  ${areas.map((a) => html`<option value=${a.id} ?selected=${a.id === this.area}>${a.name}</option>`)}
                </select></label
              >
              <p class="hint">${room ? t("Zum Bedienen dabei: {list}. Einzelne Geräte und weitere Räume wählst du später im Studio unter Gerät.", { list: countText(this.hass, room.entities) || t("nichts ausgewählt") }) : t("Ohne Raum öffnet Antippen das Dashboard.")}</p>`
          : html`<p class="hint">${t("In Home Assistant ist noch kein Bereich mit Licht, Rollläden, Heizung oder Szenen angelegt. Lege dort Bereiche an und ordne die Geräte zu – dann erscheinen sie hier.")}</p>`}
      ${this.touch === "control"
        ? html`<div class="checks">
            <label class="check"
              ><input type="checkbox" .checked=${this.voice} @change=${() => (this.voice = !this.voice)} /><span
                >${t("Sprechen")}<small>${t("Mikrofon-Knopf für den Sprachassistenten von Home Assistant. „Zeig mir das Wetter“ öffnet die passende Seite.")}</small></span
              ></label
            >
          </div>`
        : nothing}`;
  }

  /** Anwesenheit und Raumlicht – nur, wenn es passende Sensoren gibt; von sich aus aus */
  private renderRoom() {
    const people = presenceSensors(this.hass);
    const lux = luxSensors(this.hass);
    if (!people.length && !lux.length) return nothing;
    return html`<h3>${t("Im Raum")}</h3>
      ${people.length
        ? html`<label class="field"
              ><span>${t("Ruhen, wenn niemand da ist")}</span>${this.entitySelect(this.presence, people, (v) => (this.presence = v))}</label
            >
            <p class="hint">${t("Nach 10 Minuten ohne Bewegung dunkelt das Display ab; wer kommt, weckt es.")}</p>`
        : nothing}
      ${lux.length
        ? html`<label class="field"
              ><span>${t("Helligkeit nach Raumlicht")}</span>${this.entitySelect(this.lux, lux, (v) => (this.lux = v))}</label
            >
            <p class="hint">${t("Im dunklen Raum gedämpft, bei Tageslicht voll.")}</p>`
        : nothing}`;
  }

  static styles = [styleThumbCss, paletteCss, touchPictureCss, sceneGalleryCss, css`
    :host {
      --acc: var(--s-acc, var(--primary-color, #ee9a1f));
      --line: var(--divider-color, rgba(127, 127, 127, 0.25));
      --mute: var(--secondary-text-color, #9aa1ab);
      display: contents;
      color: var(--primary-text-color, #eee);
      font-family: var(--paper-font-body1_-_font-family, system-ui, sans-serif);
    }
    * {
      box-sizing: border-box;
    }
    dialog::backdrop {
      background: rgba(0, 0, 0, 0.55);
    }
    dialog {
      width: min(1080px, calc(100% - 32px));
      max-width: none;
      height: min(700px, calc(100dvh - 32px));
      max-height: none;
      padding: 0;
      color: inherit;
      accent-color: var(--acc);
      background: var(--card-background-color, #181b20);
      border: 1px solid var(--line);
      border-radius: 18px;
      overflow: hidden;
    }
    dialog[open] {
      display: flex;
      flex-direction: column;
    }
    header,
    footer {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 24px;
      flex: none;
    }
    header {
      position: relative;
      border-bottom: 1px solid var(--line);
    }
    header b {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    footer {
      border-top: 1px solid var(--line);
    }
    .where {
      flex: 1;
      color: var(--mute);
      font-size: 14px;
      text-align: right;
    }
    .bar {
      position: absolute;
      left: 0;
      bottom: -1px;
      height: 2px;
      background: var(--acc);
      transition: width 0.3s ease;
    }
    @media (prefers-reduced-motion: reduce) {
      .bar {
        transition: none;
      }
    }
    main {
      flex: 1;
      min-height: 0;
      overflow: auto;
      scrollbar-width: thin;
      scrollbar-color: color-mix(in srgb, currentColor 30%, transparent) transparent;
      padding: 24px;
    }
    .split {
      display: grid;
      grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
      gap: 32px;
      align-items: start;
    }
    .welcome .split {
      grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
    }
    .look {
      position: sticky;
      top: 0;
    }
    .preview {
      position: relative;
      aspect-ratio: 16 / 10;
      border-radius: 14px;
      overflow: hidden;
      background: #000;
    }
    .preview af-display {
      position: absolute;
      inset: 0;
      pointer-events: none;
      /* Farbwechsel des Displays dauert sonst 2 s – das erste Bild käme aus dem Schwarzen */
      transition-duration: 0.3s;
    }
    .look .muted {
      margin: 10px 0 0;
      font-size: 13px;
    }
    .ic {
      width: 20px;
      height: 20px;
      flex: none;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    h2 {
      margin: 0 0 6px;
      font-size: 24px;
      font-weight: 600;
      line-height: 1.2;
      text-wrap: balance;
    }
    h2:focus {
      outline: none;
    }
    h3 {
      margin: 24px 0 10px;
      font-size: 15px;
      font-weight: 600;
    }
    .lead,
    .muted,
    .hint {
      margin: 0 0 16px;
      color: var(--mute);
      font-size: 15px;
      line-height: 1.45;
      text-wrap: pretty;
    }
    .muted,
    .hint {
      font-size: 14px;
    }
    .hint {
      margin: 8px 0 0;
    }
    .resumed {
      margin: 0 0 16px;
      font-size: 14px;
      color: var(--mute);
    }
    .finds {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 10px 16px;
      margin: 0 0 16px;
      padding: 0;
      list-style: none;
      font-size: 15px;
    }
    .finds li {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }
    .finds .ic,
    .rows-list .ic {
      color: var(--s-acc-ink, var(--acc));
    }
    .failed {
      display: flex;
      gap: 10px;
      margin: 14px 0 0;
      font-size: 14px;
      line-height: 1.4;
    }
    .failed {
      padding: 12px 14px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--error-color, #db4437) 16%, transparent);
    }
    button,
    select,
    input:not([type="checkbox"], [type="radio"]) {
      font: inherit;
      color: inherit;
      background: var(--primary-background-color, #0f1114);
      border: 1px solid var(--line);
      border-radius: 10px;
      padding: 9px 14px;
      min-height: 44px;
      min-width: 0;
    }
    button {
      cursor: pointer;
    }
    button:disabled {
      opacity: 0.45;
      cursor: default;
    }
    button.primary {
      background: var(--acc);
      border-color: transparent;
      color: var(--s-on-acc, var(--text-primary-color, #000));
    }
    button.ghost,
    button.icon {
      background: none;
      border-color: transparent;
    }
    button.icon {
      display: grid;
      place-items: center;
      width: 44px;
      padding: 0;
      margin-right: -10px;
    }
    button.link {
      min-height: 0;
      padding: 4px 0;
      border: 0;
      background: none;
      color: var(--s-acc-ink, var(--acc));
      text-decoration: underline;
    }
    :is(button, select, input, summary):focus-visible,
    .chip:has(input:focus-visible) {
      outline: 2px solid var(--s-acc-ink, var(--acc));
      outline-offset: 2px;
    }
    .grow {
      flex: 1;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .chip {
      position: relative;
      display: flex;
      align-items: center;
      min-height: 44px;
      padding: 6px 18px;
      font-size: 15px;
      border: 1px solid var(--line);
      border-radius: 999px;
      cursor: pointer;
    }
    .chip input {
      position: absolute;
      inset: 0;
      margin: 0;
      opacity: 0;
      cursor: pointer;
    }
    .chip.on,
    .chip:has(input:checked) {
      background: var(--acc);
      border-color: transparent;
      color: var(--s-on-acc, var(--text-primary-color, #000));
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 10px;
    }
    .choice {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 4px;
      padding: 12px 14px;
      text-align: left;
      border-radius: 12px;
    }
    .choice > b {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 15px;
      font-weight: 600;
    }
    .choice > span:not(.sthumb) {
      color: var(--mute);
      font-size: 13px;
      line-height: 1.35;
    }
    .choice.on {
      border-color: var(--acc);
      box-shadow: inset 0 0 0 1px var(--acc);
    }
    .choice.same {
      width: 100%;
      margin: 8px 0 12px;
    }
    .choice.pic {
      padding: 0 0 10px;
      gap: 6px;
      overflow: hidden;
    }
    .choice.pic .sthumb {
      width: 100%;
    }
    .choice.pic > :is(b, span:not(.sthumb)) {
      padding: 0 12px;
    }
    .choice > svg:not(.ic) {
      width: 100%;
      max-width: 120px;
      margin-bottom: 4px;
    }
    .grid.touch {
      grid-template-columns: repeat(auto-fit, minmax(clamp(130px, 42%, 160px), 1fr));
    }
    summary {
      cursor: pointer;
      padding: 14px 0;
      font-weight: 500;
    }
    .rows-list {
      margin: 0 0 16px;
      padding: 0;
      list-style: none;
      border: 1px solid var(--line);
      border-radius: 14px;
      overflow: hidden;
    }
    .rows-list li + li {
      border-top: 1px solid var(--line);
    }
    .rows-list button {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center;
      gap: 14px;
      width: 100%;
      padding: 12px 16px;
      text-align: left;
      border: 0;
      border-radius: 0;
      background: none;
    }
    .rows-list button:hover {
      background: color-mix(in srgb, currentColor 5%, transparent);
    }
    .rows-list button:focus-visible {
      outline-offset: -3px;
    }
    .rows-list b {
      display: block;
      font-weight: 600;
    }
    .rows-list span span {
      color: var(--mute);
      font-size: 14px;
      line-height: 1.4;
      overflow-wrap: anywhere;
    }
    .rows-list em {
      color: var(--s-acc-ink, var(--acc));
      font-size: 14px;
      font-style: normal;
    }
    .field {
      display: grid;
      grid-template-columns: 140px 1fr;
      align-items: center;
      gap: 10px;
      margin: 16px 0 0;
    }
    .field span,
    .rows label > span:first-child {
      color: var(--mute);
      font-size: 14px;
    }
    .checks {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
      gap: 4px 14px;
    }
    .check {
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 44px;
      font-size: 14px;
      cursor: pointer;
    }
    .check span {
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .strength {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 4px 0 12px;
    }
    .check small {
      display: block;
      color: var(--mute);
      font-size: 12px;
    }
    input[type="checkbox"] {
      width: 18px;
      height: 18px;
      flex: none;
      margin: 0;
    }
    .event {
      margin: 12px 0;
      padding: 12px 14px;
      border: 1px solid var(--line);
      border-radius: 12px;
    }
    .event b {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 600;
    }
    .switch {
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 32px;
      cursor: pointer;
    }
    .rows {
      display: grid;
      gap: 8px;
      margin-top: 10px;
    }
    .rows label {
      display: grid;
      grid-template-columns: 90px minmax(0, 1fr);
      align-items: center;
      gap: 10px;
    }
    .sound {
      display: flex;
      gap: 6px;
    }
    .sound select {
      flex: 1;
    }
    @media (max-width: 820px) {
      dialog {
        width: 100%;
        height: 100dvh;
        margin: 0;
        border: 0;
        border-radius: 0;
      }
      main {
        padding: 16px;
      }
      header,
      footer {
        padding: 10px 16px;
      }
      .split,
      .welcome .split {
        grid-template-columns: minmax(0, 1fr);
        gap: 20px;
      }
      /* Vorschau bleibt beim Wählen im Blick, nimmt aber höchstens ein Drittel der Höhe */
      .look {
        top: -16px;
        z-index: 2;
        margin: -16px -16px 0;
        padding: 16px 16px 10px;
        background: var(--card-background-color, #181b20);
      }
      .preview {
        width: min(100%, 48dvh);
        margin-inline: auto;
      }
      .look .muted {
        text-align: center;
      }
      .connect .look {
        display: none;
      }
      footer .primary {
        flex: 1;
      }
      .grow {
        display: none;
      }
      .connect footer button {
        flex: 1;
      }
    }
    @media (max-width: 480px) {
      header b {
        font-size: 15px;
      }
      .field,
      .rows label {
        grid-template-columns: 1fr;
        gap: 4px;
      }
      .grid.pics {
        grid-template-columns: 1fr 1fr;
      }
    }
  `];
}

define("af-wizard", AfWizard);
