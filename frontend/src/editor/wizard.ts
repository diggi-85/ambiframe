// Einrichtungsassistent: geführter erster Start und „Neues Display“ – ohne YAML.
// Arbeitet auf einer Kopie der Konfiguration und gibt sie am Ende mit „wizard-done“ zurück (der Editor speichert).
import "../display/display";
import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { unsafeSVG } from "lit/directives/unsafe-svg.js";
import qrcode from "qrcode-generator";
import { t, type Lang } from "../i18n";
import { brandMark, iconSvg } from "../icons";
import { SOUNDS, playSound } from "../sound";
import { THEMES } from "../styles";
import { BEST_READ, RECOMMENDED, pageThumb, styleThumb, styleThumbCss, themeGroups } from "./style-thumb";
import { placeholderOf } from "../data";
import type { AmbiframeConfig, DisplayConfig, EventConfig, Hass, PageConfig, PlaceholderSource, TextSize, Theme } from "../types";
import { define } from "../widgets/base";
import { displayFromProfile, PAGE_KINDS, PROFILES, profilePlaylist, usesPhotos, type Profile } from "./profiles";
import { MOMENT_TEMPLATES, SURE_MOMENTS, live, luxSensors, momentFrom, momentOffers, pageOffers, presenceSensors, roomFirst, roomSetup, roomsOf } from "./suggest";
import { EVENT_TEMPLATES, PAGE_TEMPLATES, PLACEHOLDER_OPTIONS, dashboardOptions, dashboardsOf, slug, uniqueId } from "./schemas";

type Step = "place" | "style" | "content" | "events" | "photos" | "device" | "done";
const FIRST: Step[] = ["place", "style", "content", "events", "photos", "device", "done"];
const ADD: Step[] = ["place", "content", "device", "done"];

const STEP_NAMES: Record<Step, string> = { place: "Ort", style: "Stil", content: "Inhalte", events: "Momente", photos: "Fotos", device: "Bedienung", done: "Fertig" };
/** Stil-Vorschlag je Profil – gilt, bis selbst einer gewählt ist */
const SUGGESTED: Record<string, Theme> = { kitchen: "signature", hallway: "klartext", bedroom: "ruhig", tv: "editorial" };
type PhotoSource = "none" | "samples" | "folder" | "icloud" | "google";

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
const label = (hass: Hass | undefined, id: string): string => String(hass?.states[id]?.attributes.friendly_name || humanId(id));
const matches = (hass: Hass | undefined, id: string, re: RegExp) => re.test(id) || re.test(label(hass, id));

const DOORBELL = /klingel|doorbell|ding|besucher|visitor|ring/i;
const DOOR = /t[üu]r|door|front|eingang|haus|entrance/i;
const APPLIANCE = /wasch|washer|washing|trockner|dryer|sp[üu]l|dishwash/i;

export class AfWizard extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    mode: {},
    step: { state: true },
    profileId: { state: true },
    name: { state: true },
    pages: { state: true },
    extras: { state: true },
    language: { state: true },
    theme: { state: true },
    doorbell: { state: true },
    motion: { state: true },
    appliances: { state: true },
    photos: { state: true },
    control: { state: true },
    dashboard: { state: true },
    presence: { state: true },
    lux: { state: true },
    room: { state: true },
    moments: { state: true },
    distance: { state: true },
    source: { state: true },
  };

  hass?: Hass;
  config?: AmbiframeConfig;
  /** first: erster Start · display: weiteres Display anlegen */
  mode: "first" | "display" = "first";

  private step = 0;
  private profileId = "kitchen";
  private name = "";
  private pages = new Set<string>();
  private extras = new Set<string>();
  private language: "auto" | Lang = "auto";
  private theme: Theme = "ruhig";
  /** Selbst gewählt – dann ändert ein anderes Profil den Stil nicht mehr */
  private themePicked = false;
  /** Leseentfernung = Textgröße des Displays */
  private distance: TextSize = "normal";
  /** Fotos sind aus, bis man sich hier dafür entscheidet */
  private source: PhotoSource = "none";
  private doorbell: EventChoice = { on: false, entity: "", camera: "", sound: "klangschale" };
  private motion: EventChoice = { on: false, entity: "", camera: "", sound: "hinweis" };
  private appliances = new Set<string>();
  private photos = { folder: "", icloud: "", google: "", placeholder: "samples" as PlaceholderSource };
  private control: "embedded" | "screensaver" | "off" = "embedded";
  private dashboard = "/";
  /** Anwesenheit und Raumlicht für dieses Display – leer = aus; angeboten nur, wenn es solche Sensoren gibt */
  private presence = "";
  private lux = "";
  /** Bereich aus HA, in dem das Display hängt – leer = keiner gewählt */
  private room = "";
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
    this.language = c.design.language ?? "auto";
    this.theme = c.design.theme;
    this.photos = { folder: c.photos.folder ?? "", icloud: c.photos.icloud ?? "", google: c.photos.google ?? "", placeholder: placeholderOf(c.photos) };
    this.source = !usesPhotos(c) ? "none" : c.photos.folder ? "folder" : c.photos.icloud ? "icloud" : c.photos.google ? "google" : "samples";
    this.dashboard = c.displays[0]?.control?.dashboard ?? "/";
    this.pickProfile(this.profileId);
    this.detectEvents();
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

  private applianceCandidates(): string[] {
    const h = this.hass;
    return [...ids(h, "input_boolean"), ...ids(h, "binary_sensor")].filter((id) => matches(h, id, APPLIANCE));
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
    this.appliances = new Set(this.applianceCandidates().filter((id) => !existing.has(id) && live(this.hass, id)));
    this.moments = new Set(momentOffers(this.hass, events).map((m) => m.id).filter((id) => SURE_MOMENTS.has(id)));
  }

  /** Raum gewählt: was er mitbringt, ist gleich eingestellt (und bleibt auf den nächsten Schritten änderbar) */
  private pickRoom(room: string): void {
    this.room = room;
    const s = roomSetup(this.hass, room);
    this.presence = (room && s.presence) || "";
    this.lux = (room && s.lux) || "";
    if (!room) return;
    if (s.profile) this.pickProfile(s.profile);
    this.name = s.name;
  }

  private pickProfile(id: string): void {
    const oldName = t(this.profile.name);
    this.profileId = id;
    const profile = this.profile;
    if (!this.name || this.name === oldName) this.name = t(profile.name);
    this.pages = new Set(profilePlaylist(profile, this.config?.pages ?? [], this.source !== "none").map((p) => p.page));
    this.distance = profile.display.text_size ?? "normal";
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
      if (this.language === "auto") delete c.design.language;
      else c.design.language = this.language;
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
    const id = first ? first.id : uniqueId(slug(name) || "display", c.displays.map((d) => d.id));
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
    if (this.presence) display.presence = { entities: [this.presence] };
    if (this.lux) display.brightness = { entity: this.lux };
    if (first) {
      // Bewährtes behalten (Nachtmodus, Neustart-Taste), Profil drüberlegen
      c.displays[0] = { ...first, ...display, night: display.night.page ? display.night : first.night } as DisplayConfig;
    } else {
      c.displays.push(display);
    }
    c.setup_complete = true;
    return { config: c, displayId: id };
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
      const text = id + label(this.hass, id);
      const dryer = /trockner|dryer/i.test(text);
      const dish = /sp[üu]l|dishwash/i.test(text);
      add("geraet", {
        name: label(this.hass, id),
        entity: id,
        title: dryer ? t("Trockner fertig") : dish ? t("Spülmaschine fertig") : t("Waschmaschine fertig"),
        chip: dryer ? t("Trockner fertig") : dish ? t("Spülmaschine fertig") : t("Wäsche fertig"),
        icon: dryer ? "dryer" : "washer",
        sound: "glas",
        volume: 50,
        quiet: { after: "22:00", before: "07:00" },
        quiet_action: "mute",
      });
    }
  }

  /** „Start-URL laden“ eines Fully-Geräts als Neustart-Taste – nur wenn es genau eines gibt, das noch kein anderes Display nutzt */
  private fullyButton(): string | undefined {
    if (this.control === "off") return undefined;
    const used = new Set(
      (this.config?.displays ?? []).filter((d, i) => !(this.mode === "first" && i === 0)).map((d) => d.watchdog?.button),
    );
    const buttons = ids(this.hass, "button").filter((id) => /start_?url/i.test(id) && !used.has(id));
    return buttons.length === 1 ? buttons[0] : undefined;
  }

  private go(by: number): void {
    this.peek = "";
    this.step += by;
    // Neuer Schritt: oben anfangen, Vorleser liest die Überschrift
    void this.updateComplete.then(() => {
      this.renderRoot.querySelector("main")?.scrollTo?.(0, 0);
      this.renderRoot.querySelector<HTMLElement>("h2")?.focus();
    });
  }

  private get dialog(): HTMLDialogElement | null {
    return this.renderRoot.querySelector("dialog");
  }

  protected updated(): void {
    // Echter Dialog: der Rest der Seite ist gesperrt, der Fokus bleibt drin
    if (this.dialog && !this.dialog.open) this.dialog.showModal?.();
  }

  /** Escape geht einen Schritt zurück – schließen (und nie wieder fragen) nur über den Knopf */
  private onCancel(e: Event): void {
    e.preventDefault();
    if (this.step > 0) this.go(-1);
  }

  private finish(): void {
    this.dispatchEvent(new CustomEvent("wizard-done", { detail: this.build(), bubbles: true, composed: true }));
  }

  private close(): void {
    this.dispatchEvent(new CustomEvent("wizard-close", { bubbles: true, composed: true }));
  }

  /* ───────── Darstellung ───────── */

  protected render() {
    if (!this.config) return nothing;
    const steps = this.steps;
    const step = steps[this.step];
    const last = this.step === steps.length - 1;
    return html`<dialog class="card" aria-labelledby="titel" @cancel=${(e: Event) => this.onCancel(e)} @close=${() => this.isConnected && this.dialog?.showModal?.()}>
      <header>
        <div class="title" id="titel">${this.mode === "first" ? brandMark(22) : iconSvg("sparkle", "ic")}${this.mode === "first" ? t("Willkommen bei Ambiframe") : t("Neues Display")}</div>
        <div class="where" aria-live="polite">${t("Schritt {n} von {all}: {name}", { n: this.step + 1, all: steps.length, name: t(STEP_NAMES[step]) })}</div>
        <i class="bar" style="width:${((this.step + 1) / steps.length) * 100}%"></i>
      </header>
      <main>${this.renderStep(step)}</main>
      <footer>
        <button class="ghost" @click=${() => this.close()}>${this.mode === "first" ? t("Überspringen") : t("Abbrechen")}</button>
        <span class="grow"></span>
        ${this.step > 0 ? html`<button @click=${() => this.go(-1)}>${t("Zurück")}</button>` : nothing}
        ${last
          ? html`<button class="primary" @click=${() => this.finish()}>${t("Fertig – speichern")}</button>`
          : html`<button class="primary" ?disabled=${step === "place" && !this.name.trim()} @click=${() => this.go(1)}>${t("Weiter")}</button>`}
      </footer>
    </dialog>`;
  }

  private renderStep(step: Step): TemplateResult {
    switch (step) {
      case "place":
        return this.renderPlace();
      case "style":
        return this.renderStyle();
      case "content":
        return this.renderContent();
      case "events":
        return this.renderEvents();
      case "photos":
        return this.renderPhotos();
      case "device":
        return this.renderDevice();
      default:
        return this.renderDone();
    }
  }

  /** Echte Vorschau des Ergebnisses – neu gebaut nur, wenn sich etwas ändert (sonst finge sie bei jedem Zustand von vorn an) */
  private shown?: { text: string; config: AmbiframeConfig };
  private renderPreview(fallback?: string) {
    const { config, displayId } = this.build();
    const text = JSON.stringify(config);
    if (this.shown?.text !== text) this.shown = { text, config };
    return html`<div class="preview"><af-display preview .hass=${this.hass} .config=${this.shown!.config} display-id=${displayId} .fixedPage=${config.pages.some((p) => p.id === this.peek) ? this.peek : (fallback ?? null)} .speed=${0.15}></af-display></div>`;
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
      ><span>${t("Sprache")}</span>
      <select @change=${(e: Event) => (this.language = (e.target as HTMLSelectElement).value as "auto" | Lang)}>
        ${langs.map(([v, l]) => html`<option value=${v} ?selected=${this.language === v}>${l}</option>`)}
      </select></label
    >`;
  }

  /** Erst der Ort, dann der Stil: das Profil bringt einen passenden Vorschlag mit */
  private renderStyle() {
    const groups = themeGroups();
    const best = groups.find(([g]) => g === RECOMMENDED)![1].slice(0, 6);
    const rest = groups.flatMap(([, ids]) => ids).filter((id) => !best.includes(id));
    const suggested = SUGGESTED[this.profileId];
    const mode = (this.profile.display.mode ?? this.config!.design.mode) === "dark" ? "dark" : "light";
    const card = (id: string) => {
      const th = THEMES.find((x) => x.id === id);
      if (!th) return nothing;
      const note = id === suggested ? t("Vorschlag für „{name}“", { name: t(this.profile.name) }) : id === BEST_READ ? t("Am besten lesbar") : "";
      return html`<button
        class="choice pic ${this.theme === id ? "on" : ""}"
        aria-pressed=${this.theme === id ? "true" : "false"}
        title=${t(th.hint)}
        @click=${() => {
          this.theme = id as Theme;
          this.themePicked = true;
        }}
      >
        ${styleThumb(id, mode)}<b>${t(th.name)}</b>${note ? html`<span>${note}</span>` : nothing}
      </button>`;
    };
    // Vorschlag zuerst
    const front = [...best].sort((a, b) => Number(b === suggested) - Number(a === suggested));
    return html`<h2 tabindex="-1">${t("Wie soll es aussehen?")}</h2>
      <div class="pinned">${this.renderPreview(this.config!.pages.find((p) => p.widgets.some((w) => w.type === "weather" && w.w >= 4))?.id)}</div>
      <div class="grid pics">${front.map(card)}</div>
      <details ?open=${rest.includes(this.theme)}>
        <summary>${t("Mehr Stile ({n})", { n: rest.length })}</summary>
        <div class="grid pics">${rest.map(card)}</div>
      </details>`;
  }

  /** Quelle gewählt: Die Fotoseite kommt dazu, bei „Keine Fotos“ fällt sie weg */
  private pickSource(source: PhotoSource): void {
    this.source = source;
    const photo = (this.config?.pages ?? []).filter(PAGE_KINDS.photo).map((p) => p.id);
    const next = new Set(this.pages);
    if (source === "none") for (const id of photo) next.delete(id);
    else if (photo[0] && !photo.some((id) => next.has(id))) next.add(photo[0]);
    this.pages = next;
  }

  /** Das erste Bild ist die Fotoseite – sie zeigt am besten, was Ambiframe ist */
  private photoPage(): string | undefined {
    return this.config?.pages.find((p) => this.pages.has(p.id) && p.background.type === "photo")?.id;
  }

  private renderPlace() {
    const first = this.mode === "first";
    const far: [TextSize, string, string][] = [
      ["normal", t("Nah davor"), t("bis etwa 1 Meter, z. B. am Bett")],
      ["large", t("Zwei bis drei Meter"), t("im Vorbeigehen, vom Esstisch aus")],
      ["far", t("Quer durch den Raum"), t("Schrift noch größer, Nebensächliches entfällt")],
    ];
    return html`<h2 tabindex="-1">${t("Wo hängt das Display?")}</h2>
      <p class="lead">
        ${first
          ? t("In wenigen Schritten richtest du dein erstes Display ein: wo es hängt, was es zeigt, worauf es reagiert. Alles lässt sich später im Studio ändern.")
          : t("Das Profil wählt passende Seiten, Bedienung, Töne und Aussehen. Du kannst danach alles anpassen.")}
      </p>
      ${first ? this.renderLanguage() : nothing} ${this.renderRoomSelect()}
      <div class="grid gap">
        ${PROFILES.map(
          (p) => html`<button class="choice ${this.profileId === p.id ? "on" : ""}" aria-pressed=${this.profileId === p.id ? "true" : "false"} @click=${() => this.pickProfile(p.id)}>
            <b>${iconSvg(p.icon, "ic")}${t(p.name)}</b><span>${t(p.hint)}</span>
          </button>`,
        )}
      </div>
      <h3>${t("Aus welcher Entfernung schaust du meistens?")}</h3>
      <div class="grid">
        ${far.map(
          ([v, name, hint]) => html`<button class="choice ${this.distance === v ? "on" : ""}" aria-pressed=${this.distance === v ? "true" : "false"} @click=${() => (this.distance = v)}>
            <b>${name}</b><span>${hint}</span>
          </button>`,
        )}
      </div>
      <label class="field"
        ><span>${t("Name")}</span><input .value=${this.name} @input=${(e: Event) => (this.name = (e.target as HTMLInputElement).value)}
      /></label>`;
  }

  private renderRoomSelect() {
    const rooms = roomsOf(this.hass);
    if (!rooms.length) return nothing;
    const found = [this.presence, this.lux].filter(Boolean).map((id) => label(this.hass, id));
    return html`<label class="field"
        ><span>${t("Raum in Home Assistant")}</span
        ><select @change=${(e: Event) => this.pickRoom((e.target as HTMLSelectElement).value)}>
          <option value="" ?selected=${!this.room}>${t("auswählen …")}</option>
          ${rooms.map((r) => html`<option value=${r} ?selected=${r === this.room}>${r}</option>`)}
        </select></label
      >
      <p class="hint">
        ${this.room && found.length ? t("Gefunden und eingestellt: {list}", { list: found.join(", ") }) : t("Füllt Name, Vorgaben, Anwesenheit und Raumlicht aus.")}
      </p>`;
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
      <p class="lead">${t("Vorausgewählt nach Profil. Fotos sind nur dabei, wenn du sie dazunimmst.")}</p>
      <div class="checks">
        ${this.config!.pages.map(
          (p) => html`<label class="check"
            ><input type="checkbox" .checked=${this.pages.has(p.id)} @change=${() => {
                this.pages = this.toggled(this.pages, p.id);
                this.peek = this.pages.has(p.id) ? p.id : "";
                // Fotoseite hier an- oder abgewählt: der Schritt „Fotos“ zeigt dasselbe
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
      ${this.extras.has("morgen") && !this.config!.summary?.enabled ? html`<p class="hint">${t("Die Zusammenfassung schreibt eine KI. Einschalten: Studio → Alle Displays → Fotos & KI.")}</p>` : nothing}
      ${this.renderPreview(this.photoPage())}`;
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
      <div class="rows">
        <label><span>${t("Auslöser")}</span>${this.entitySelect(choice.entity, candidates, (v) => set({ ...choice, entity: v }))}</label>
        <label><span>${t("Kamera")}</span>${this.entitySelect(choice.camera, ids(this.hass, "camera"), (v) => set({ ...choice, camera: v }))}</label>
        <label><span>${t("Ton")}</span>${this.soundSelect(choice.sound, (v) => set({ ...choice, sound: v }), volume)}</label>
      </div>
      ${note ? html`<p class="hint">${note}</p>` : nothing}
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
    const appliances = this.applianceCandidates();
    return html`<h2 tabindex="-1">${t("Worauf soll es reagieren?")}</h2>
      <p class="lead">${t("Gefunden in deinem Home Assistant. Töne sind dezent und passen zum Design – daneben kannst du sie anhören.")}</p>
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
        ${options.map(
          ([v, name, hint]) => html`<button class="choice ${this.control === v ? "on" : ""}" @click=${() => (this.control = v)}>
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
      ${this.renderRoom()}
      <p class="hint">
        ${this.fullyButton()
          ? t("Fully Kiosk gefunden: Ambiframe stellt Start-Seite und Bildschirmschoner selbst ein und startet das Tablet neu, falls es hängt.")
          : t("Tipp: Mit Fully Kiosk (und dessen HA-Integration) stellt Ambiframe das Tablet selbst ein.")}
      </p>`;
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

  private renderDone() {
    const { config, displayId } = this.build();
    const display = config.displays.find((d) => d.id === displayId)!;
    const url = `${location.origin}/ambiframe-display?display=${encodeURIComponent(displayId)}`;
    const qr = qrcode(0, "M");
    qr.addData(url);
    qr.make();
    const newEvents = config.events.length - this.config!.events.length;
    const controlName =
      this.control === "off" ? t("Nur anzeigen") : this.control === "screensaver" ? t("Ambiframe als Bildschirmschoner") : t("Dashboard über Ambiframe");
    return html`<h2 tabindex="-1">${t("Fertig!")}</h2>
      <p class="lead">
        ${t("So richtest du das Gerät ein: diese Adresse im Browser des Tablets oder Fernsehers öffnen (bei Fully als Start-URL) und einmal bei Home Assistant anmelden.")}
      </p>
      <div class="done">
        <div class="qr">${unsafeSVG(qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true }))}</div>
        <div>
          <code>${url}</code>
          <p><button class="small" @click=${() => navigator.clipboard?.writeText(url)}>${t("Adresse kopieren")}</button></p>
          <ul>
            <li>${t("Display „{name}“ mit {n} Seiten", { name: display.name, n: display.playlist.length })}</li>
            ${newEvents > 0 ? html`<li>${t("{n} neue Ereignisse", { n: newEvents })}</li>` : nothing}
            <li>${controlName}</li>
          </ul>
        </div>
      </div>
      ${this.renderPreview()}`;
  }

  static styles = [styleThumbCss, css`
    :host {
      --acc: var(--s-acc, var(--primary-color, #ee9a1f));
      display: contents;
      color: var(--primary-text-color, #eee);
      font-family: var(--paper-font-body1_-_font-family, system-ui, sans-serif);
    }
    dialog::backdrop {
      background: rgba(0, 0, 0, 0.55);
      backdrop-filter: blur(6px);
    }
    .card {
      width: min(760px, calc(100% - 32px));
      max-width: none;
      max-height: calc(100dvh - 32px);
      box-sizing: border-box;
      padding: 0;
      color: inherit;
      accent-color: var(--acc);
    }
    .card[open] {
      display: flex;
      flex-direction: column;
      background: var(--card-background-color, #1c1c1c);
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 18px;
      box-shadow: 0 24px 80px rgba(0, 0, 0, 0.45);
      overflow: hidden;
    }
    header,
    footer {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 14px 20px;
    }
    header {
      position: relative;
      justify-content: space-between;
      border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
    }
    footer {
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
    }
    .title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 600;
    }
    .ic {
      width: 18px;
      height: 18px;
      flex: none;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .where {
      color: var(--secondary-text-color, #aaa);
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
    h2:focus {
      outline: none;
    }
    :is(button, select, input, summary):focus-visible {
      outline: 2px solid var(--s-acc-ink, var(--acc));
      outline-offset: 2px;
    }
    main {
      padding: 6px 20px 18px;
      overflow: auto;
    }
    h2 {
      margin: 14px 0 6px;
      font-size: 21px;
      font-weight: 600;
    }
    h3 {
      margin: 18px 0 8px;
      font-size: 15px;
    }
    .lead,
    .hint {
      color: var(--secondary-text-color, #aaa);
      margin: 0 0 12px;
      line-height: 1.45;
    }
    .hint {
      font-size: 13px;
      margin-top: 8px;
    }
    .gap {
      margin-top: 16px;
    }
    .choice.pic {
      padding: 0 0 10px;
      gap: 6px;
      overflow: hidden;
    }
    .choice.pic .sthumb {
      width: 100%;
      box-sizing: border-box;
    }
    .choice.pic > :is(b, span:not(.sthumb)) {
      padding: 0 12px;
    }
    .grid.pics {
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    }
    @media (min-width: 620px) {
      .grid.pics {
        grid-template-columns: repeat(3, 1fr);
      }
    }
    summary {
      cursor: pointer;
      padding: 12px 0;
      font-weight: 500;
    }
    /* Vorschau bleibt beim Wählen im Blick */
    .pinned {
      position: sticky;
      top: 0;
      z-index: 1;
      margin: 0 -20px 14px;
      padding: 8px 20px 10px;
      background: var(--card-background-color, #1c1c1c);
    }
    .pinned .preview {
      margin: 0 auto;
      width: min(100%, 48dvh);
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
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
      gap: 6px;
      font-size: 15px;
    }
    .choice > span:not(.sthumb) {
      color: var(--secondary-text-color, #aaa);
      font-size: 13px;
      line-height: 1.35;
    }
    .choice.on {
      border-color: var(--acc);
      box-shadow: inset 0 0 0 1px var(--acc);
    }
    button,
    select,
    input:not([type="checkbox"]) {
      font: inherit;
      color: inherit;
      background: var(--primary-background-color, #111);
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 8px;
      padding: 8px 12px;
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
      border-color: var(--acc);
      color: var(--s-on-acc, var(--text-primary-color, #fff));
    }
    button.ghost {
      background: none;
      border-color: transparent;
      color: var(--secondary-text-color, #aaa);
    }
    button.small {
      padding: 6px 10px;
    }
    .grow {
      flex: 1;
    }
    .field {
      display: grid;
      grid-template-columns: 140px 1fr;
      align-items: center;
      gap: 10px;
      margin: 12px 0 0;
    }
    .field span,
    .rows label span {
      color: var(--secondary-text-color, #aaa);
      font-size: 14px;
    }
    .checks {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 6px 14px;
    }
    .check {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
    }
    .check span {
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .check small {
      display: block;
      color: var(--secondary-text-color, #aaa);
      font-size: 12px;
    }
    .preview {
      position: relative;
      aspect-ratio: 16 / 9;
      margin-top: 16px;
      border-radius: 12px;
      overflow: hidden;
    }
    .preview af-display {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .event {
      margin: 12px 0;
      padding: 12px 14px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 12px;
    }
    .event b {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .event.off .rows {
      opacity: 0.45;
    }
    .switch {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .rows {
      display: grid;
      gap: 8px;
      margin-top: 10px;
    }
    .rows label {
      display: grid;
      grid-template-columns: 90px 1fr;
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
    .done {
      display: grid;
      grid-template-columns: 170px 1fr;
      gap: 18px;
      align-items: start;
    }
    .qr {
      background: #fff;
      padding: 8px;
      border-radius: 10px;
    }
    .qr svg {
      display: block;
      width: 100%;
      height: auto;
    }
    code {
      word-break: break-all;
      font-size: 13px;
    }
    ul {
      padding-left: 18px;
      color: var(--secondary-text-color, #aaa);
    }
    @media (max-width: 560px) {
      .field,
      .rows label,
      .done {
        grid-template-columns: 1fr;
      }
      .done .qr {
        width: 160px;
      }
    }
  `];
}

define("af-wizard", AfWizard);
