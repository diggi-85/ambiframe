/**
 * „Was darf man hier?“ – vier Karten statt einer Auswahlliste, darunter beim Bedienen die Räume:
 * Bereiche und Geräte kommen aus Home Assistant, bedienbar ist nur, was hier angehakt ist.
 */
import { css, html, LitElement, nothing, svg } from "lit";
import "../editor/form";
import type { Field } from "../editor/form";
import { displayFields, VOICE_PAGES_FIELDS } from "../editor/schemas";
import { t } from "../i18n";
import { anyIcon, iconSvg } from "../icons";
import { controlAreas, countText, domainOf, foundIn, replacementFor, ROOM_DOMAINS, roomAreaOf, roomName, sceneIcon, suggestRoom, vacuumAreas } from "../rooms";
import type { AmbiframeConfig, DisplayConfig, Hass, RoomConfig } from "../types";
import { nameOf } from "../util";

type Touch = DisplayConfig["touch"];

/** Kleine Bilder: was ein Fingertipp auslöst */
const frame = svg`<rect x="4" y="4" width="112" height="68" rx="9" class="s"/>`;
const PICTURES = {
  view: svg`${frame}<rect x="16" y="16" width="40" height="44" rx="5" class="f"/><rect x="64" y="16" width="40" height="19" rx="5" class="f"/><rect x="64" y="41" width="40" height="19" rx="5" class="f"/><path d="M44 38s6-9 16-9 16 9 16 9-6 9-16 9-16-9-16-9Z" class="b"/><circle cx="60" cy="38" r="4" class="a"/>`,
  own: svg`${frame}<rect x="16" y="16" width="40" height="44" rx="5" class="f"/><rect x="64" y="16" width="40" height="19" rx="5" class="f"/><rect x="64" y="41" width="40" height="19" rx="5" class="f"/><rect x="73" y="19.500" width="22" height="12" rx="6" class="a"/><circle cx="89" cy="25.500" r="4" class="w"/>`,
  details: svg`${frame}<rect x="16" y="16" width="26" height="18" rx="4" class="f"/><rect x="34" y="22" width="70" height="42" rx="6" class="b"/><path d="m42 56 14-16 10 11 8-7 14 12" class="l"/><circle cx="88" cy="33" r="4" class="a"/>`,
  control: svg`${frame}<rect x="14" y="14" width="92" height="48" rx="6" class="b"/><rect x="22" y="22" width="76" height="7" rx="3.500" class="f"/><rect x="22" y="22" width="46" height="7" rx="3.500" class="a"/><circle cx="68" cy="25.500" r="6" class="k"/><rect x="22" y="40" width="22" height="13" rx="6.500" class="f"/><rect x="49" y="40" width="22" height="13" rx="6.500" class="f"/><rect x="76" y="40" width="22" height="13" rx="6.500" class="a"/>`,
};

/** Einstellungen des Displays, die hier stehen und nicht unter „Gerät“ */
export const TOUCH_KEYS = ["touch", "touch_idle", "touch_ground", "touch_order", "voice.enabled", "voice.pipeline", "voice.speak", "voice.button"];

export const TOUCH_CARDS: { touch: Touch; pic: keyof typeof PICTURES; name: string; text: string }[] = [
  { touch: "view", pic: "view", name: "Nur ansehen", text: "Nichts schaltet, nichts öffnet sich. Blättern und Hinweise wegtippen geht." },
  { touch: undefined, pic: "own", name: "Nur eigene Schalter", text: "Schalter, Timer und eigene Aktionen in Kacheln gehen. Daneben tippen öffnet das Dashboard." },
  { touch: "details", pic: "details", name: "Groß öffnen", text: "Dazu öffnen sich Kameras, Nachrichten, Videos und Musik bildschirmfüllend." },
  { touch: "control", pic: "control", name: "Bedienen", text: "Dazu Licht, Rollläden, Heizung, Musik und Szenen je Raum. Die Seiten bleiben frei von Knöpfen." },
];

export const touchPicture = (pic: keyof typeof PICTURES) => html`<svg viewBox="0 0 120 76" aria-hidden="true">${PICTURES[pic]}</svg>`;
/** Farben der Bilder – auch für den Einrichtungsassistenten */
export const touchPictureCss = css`
  .s {
    fill: none;
    stroke: var(--s-mute);
    stroke-width: 2;
  }
  .f {
    fill: color-mix(in srgb, var(--s-mute) 26%, transparent);
  }
  .b {
    fill: var(--s-card);
    stroke: var(--s-acc);
    stroke-width: 2;
  }
  .l {
    fill: none;
    stroke: var(--s-acc);
    stroke-width: 2;
    stroke-linejoin: round;
  }
  .a {
    fill: var(--s-acc);
  }
  .w {
    fill: var(--s-card);
  }
  .k {
    fill: var(--s-card);
    stroke: var(--s-acc);
    stroke-width: 2.5;
  }
`;

const ROW_ICON: Record<string, string> = { light: "bulb", switch: "plug", fan: "fan", media_player: "music", cover: "shutter", climate: "thermo", vacuum: "robot" };
const ORDER = ROOM_DOMAINS;

export class AfTouchEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    display: { attribute: false },
    mutate: { attribute: false },
    toAll: { attribute: false },
    highlight: {},
    open: { state: true },
  };

  hass?: Hass;
  config!: AmbiframeConfig;
  /** fehlt = „Alle Displays“: Stufe je Display, gemeinsames Dashboard und die Räume */
  display?: DisplayConfig;
  /** Zur gemeinsamen Liste der Räume (Studio, einzelnes Display); fehlt = Liste gleich hier (Einrichtung) */
  toAll?: () => void;
  /** Änderung am Entwurf – „Rückgängig“ und Speichern übernimmt das Studio */
  mutate!: (fn: (c: AmbiframeConfig) => void) => void;
  highlight = "";
  private open?: string;
  /** Sauger, die einzelne Räume könnten, denen in HA aber noch keine zugeordnet sind (je Gerät einmal gefragt) */
  private roomless = new Map<string, boolean>();

  private lacksRooms(id: string): boolean {
    if (!this.roomless.has(id)) {
      this.roomless.set(id, false);
      void vacuumAreas(this.hass!, id).then((a) => (this.roomless.set(id, a?.length === 0), this.requestUpdate()));
    }
    return this.roomless.get(id)!;
  }

  protected updated(changed: Map<string, unknown>): void {
    if (changed.has("highlight") && this.highlight === "touch") this.scrollIntoView?.({ block: "center" });
  }

  /** Szenen und Skripte mit demselben Symbol wie auf dem Display */
  private symbol(id: string) {
    if (!["scene", "script"].includes(domainOf(id))) return iconSvg(ROW_ICON[domainOf(id)] ?? "plus");
    const own = this.hass?.states[id]?.attributes.icon as string | undefined;
    return own ? anyIcon(own) : iconSvg(sceneIcon(nameOf(this.hass, id)));
  }

  private change(fn: (d: DisplayConfig, c: AmbiframeConfig) => void, id = this.display?.id): void {
    this.mutate((c) => {
      const d = c.displays.find((x) => x.id === id);
      if (d) fn(d, c);
    });
  }

  private pick(touch: Touch, display: DisplayConfig): void {
    // heißt das Display wie ein Raum, ist die Frage nach dem Raum schon beantwortet
    const name = display.name.trim().toLowerCase();
    const guess = touch === "control" && !display.room ? controlAreas(this.hass).find((a) => a.name.toLowerCase() === name)?.id : undefined;
    this.change((d, c) => {
      if (touch) d.touch = touch;
      else delete d.touch;
      if (guess) this.setOwn(d, c, guess);
    }, display.id);
  }

  private setOwn(d: DisplayConfig, c: AmbiframeConfig, id: string): void {
    d.room = id;
    if (!c.rooms?.some((r) => r.id === id)) c.rooms = [...(c.rooms ?? []), suggestRoom(this.hass!, id)];
  }

  private own(id: string): void {
    this.open = undefined;
    this.change((d, c) => (d.room === id ? delete d.room : this.setOwn(d, c, id)));
  }

  private toggleRoom(id: string, on: boolean): void {
    this.mutate((c) => {
      c.rooms = (c.rooms ?? []).filter((r) => r.id !== id);
      if (on) c.rooms.push(suggestRoom(this.hass!, id));
      else for (const d of c.displays) if (d.room === id) delete d.room;
    });
  }

  private setDevice(room: string, id: string, on: boolean): void {
    this.mutate((c) => {
      const r = c.rooms?.find((x) => x.id === room);
      if (!r) return;
      r.entities = r.entities.filter((x) => x !== id);
      const skip = (r.skip ?? []).filter((x) => x !== id);
      (on ? r.entities : skip).push(id);
      if (skip.length) r.skip = skip;
      else delete r.skip;
    });
  }

  private replace(room: string, gone: string, by: string): void {
    this.mutate((c) => {
      const r = c.rooms?.find((x) => x.id === room);
      if (r) r.entities = r.entities.map((x) => (x === gone ? by : x));
    });
  }

  private renderDevices(r: RoomConfig) {
    const found = foundIn(this.hass, r.id);
    const known = new Set([...r.entities, ...(r.skip ?? [])]);
    const all = [...new Set([...r.entities, ...(r.skip ?? []), ...found])];
    const rank = (id: string) => ORDER.indexOf(domainOf(id));
    all.sort((a, b) => rank(a) - rank(b) || nameOf(this.hass, a).localeCompare(nameOf(this.hass, b)));
    const add: Field[] = [{ key: "add", label: "Gerät ergänzen", type: "entity", domains: ROOM_DOMAINS, help: "Zum Beispiel Szenen ohne Bereich oder die Leuchte nebenan." }];
    return html`<div class="devices">
      <div class="chips">
        ${all.map((id) => {
          const on = r.entities.includes(id);
          const gone = !this.hass?.states[id];
          return html`<button class="dev ${on ? "on" : ""} ${gone ? "gone" : ""}" aria-pressed=${on ? "true" : "false"} title=${id} @click=${() => this.setDevice(r.id, id, !on)}>
            ${on ? iconSvg("check") : nothing}${this.symbol(id)}<span>${nameOf(this.hass, id)}</span>${gone ? html`<em>${t("fehlt")}</em>` : known.has(id) ? nothing : html`<em>${t("neu")}</em>`}
          </button>`;
        })}
      </div>
      ${r.entities
        .filter((id) => this.hass && !this.hass.states[id])
        .map((id) => {
          const by = replacementFor(this.hass, r, id);
          return html`<p class="hint lost" role="status">${iconSvg("warning", "ic")}<span>${t("{id} gibt es in Home Assistant nicht mehr.", { id })}</span>
            ${by ? html`<button class="dev on" @click=${() => this.replace(r.id, id, by)}>${t("Durch „{name}“ ersetzen", { name: nameOf(this.hass, by) })}</button>` : nothing}
            <button class="dev" @click=${() => this.mutate((c) => { const x = c.rooms?.find((y) => y.id === r.id); if (x) x.entities = x.entities.filter((y) => y !== id); })}>${t("Entfernen")}</button></p>`;
        })}
      ${r.entities
        .filter((id) => domainOf(id) === "vacuum" && this.hass?.states[id] && this.lacksRooms(id))
        .map((id) => html`<p class="hint">${t("{name} kann einzelne Räume saugen. Ordne dafür in Home Assistant einmal seine Zimmer den Bereichen zu: Sauger öffnen, dann aufs Zahnrad. Danach steht am Display die Taste „Räume“.", { name: nameOf(this.hass, id) })}</p>`)}
      ${found.some((id) => /^(switch|media_player)\./.test(id) && !known.has(id)) ? html`<p class="hint">${t("Steckdosen und Player sind anfangs aus: Hinter einer Steckdose kann auch die Kühltruhe hängen.")}</p>` : nothing}
      <af-form
        .hass=${this.hass}
        .fields=${add}
        .value=${{}}
        @value-changed=${(e: CustomEvent) => {
          e.stopPropagation();
          const id = e.detail?.value?.add as string | undefined;
          if (id && this.hass?.states[id] && ROOM_DOMAINS.includes(domainOf(id))) this.setDevice(r.id, id, true);
        }}
      ></af-form>
    </div>`;
  }

  /** Mikrofon je Display – hier sucht man es, wenn man die Sprache abschalten will */
  private renderVoice(list: DisplayConfig[]) {
    const able = list.filter((d) => d.touch === "control" && d.profile !== "tv");
    if (!able.length) return nothing;
    return html`<h3>${t("Sprechen")}</h3>
      <div class="chips voice">
        ${able.map((d) => {
          const on = !!d.voice?.enabled;
          return html`<button class="dev ${on ? "on" : ""}" aria-pressed=${on ? "true" : "false"} @click=${() => this.change((x) => {
            const { enabled: _, ...rest } = x.voice ?? {};
            if (!on) x.voice = { ...rest, enabled: true };
            else if (Object.keys(rest).length) x.voice = rest;
            else delete x.voice;
          }, d.id)}>${on ? iconSvg("check") : nothing}${iconSvg("mic")}<span>${d.name}</span></button>`;
        })}
      </div>
      <p class="hint">${t("Ein Mikrofon am Rand des Displays, hier für jedes ein- und ausschaltbar. Assistent und Vorlesen stehen weiter unten.")}</p>`;
  }

  /** „Alle Displays“: Stufe je Display und ein Dashboard für alle */
  private renderAll() {
    const list = this.config.displays.filter((d) => !d.stream?.enabled);
    const boards = new Set(list.map((d) => d.control?.dashboard ?? ""));
    const board = displayFields(this.config).filter((f) => f.key === "control.dashboard" && f.type === "select").map((f) => ({ ...f, when: undefined }));
    return html`<h3>${t("Was darf man hier?")}</h3>
      <div class="rooms">
        ${list.map(
          (d) => html`<label class="room level"><b>${d.name}</b>
            <select @change=${(e: Event) => this.pick(((e.target as HTMLSelectElement).value || undefined) as Touch, d)}>
              ${TOUCH_CARDS.map((c) => html`<option value=${c.touch ?? ""} ?selected=${d.touch === c.touch}>${t(c.name)}</option>`)}
            </select></label>`,
        )}
      </div>
      ${this.renderDevicesOfRooms()}
      <h3>${t("Welches Dashboard öffnet sich?")}</h3>
      ${boards.size > 1 ? html`<p class="hint">${t("Zurzeit je Display verschieden. Eine Auswahl hier gilt für alle.")}</p>` : nothing}
      <af-form
        .hass=${this.hass}
        .fields=${board}
        .value=${{ control: { dashboard: boards.size === 1 ? [...boards][0] || undefined : undefined } }}
        @value-changed=${(e: CustomEvent) => {
          e.stopPropagation();
          const v = e.detail?.value?.control?.dashboard as string | undefined;
          this.mutate((c) => {
            for (const d of c.displays) {
              if (d.stream?.enabled) continue;
              const control = { ...d.control } as NonNullable<DisplayConfig["control"]>;
              if (v) control.dashboard = v;
              else delete (control as Partial<typeof control>).dashboard;
              d.control = control;
            }
          });
        }}
      ></af-form>
      ${this.renderVoice(list)}
      <h3>${t("Seiten per Sprache")}</h3>
      <af-form
        .hass=${this.hass}
        .fields=${VOICE_PAGES_FIELDS}
        .value=${this.config}
        .highlight=${this.highlight}
        @value-changed=${(e: CustomEvent) => {
          e.stopPropagation();
          const on = (e.detail?.value as AmbiframeConfig | undefined)?.voice_pages;
          this.mutate((c) => {
            if (on) c.voice_pages = true;
            else delete c.voice_pages;
          });
        }}
      ></af-form>
      ${this.config.voice_pages ? this.renderSayings() : nothing}`;
  }

  /** Beispielsätze mit den eigenen Seiten und Displays */
  private renderSayings() {
    const pages = this.config.pages.filter((p) => p.palette !== "night" && p.background?.type !== "photo").slice(0, 3);
    const display = this.config.displays[0]?.name;
    if (!pages.length || !display) return nothing;
    return html`<p class="hint">
      ${t("Das kannst du sagen:")}
      ${pages.map((p, i) => html`<br />${i === 1 ? t("„Zeig mir {page} auf {display}“", { page: p.name, display }) : t("„Zeig mir {page}“", { page: p.name })}`)}
      <br />${t("Weitere Namen gibst du einer Seite in ihren Einstellungen unter „Hört auch auf“. Nach dem Speichern gilt es sofort.")}
    </p>`;
  }

  private renderRooms(d: DisplayConfig) {
    const areas = controlAreas(this.hass);
    return html`${areas.length
        ? html`<h3>${t("In welchem Raum hängt es?")}</h3>
            <p class="hint">${t("Dieser Raum öffnet sich, wenn man auf eine freie Stelle tippt. Die anderen sind über den Raumnamen oder langes Drücken erreichbar.")}</p>
            <div class="chips" role="group" aria-label=${t("In welchem Raum hängt es?")}>
              ${areas.map((a) => html`<button class="dev ${d.room === a.id ? "on" : ""}" aria-pressed=${d.room === a.id ? "true" : "false"} @click=${() => this.own(a.id)}>${a.name}</button>`)}
            </div>`
        : nothing}
      ${this.toAll
        ? html`<div class="chips"><button class="dev on toall" @click=${this.toAll}>${iconSvg("bulb")}<span>${t("Räume und Geräte zum Bedienen")}</span>${iconSvg("forward")}</button></div>`
        : this.renderDevicesOfRooms(d)}`;
  }

  private renderDevicesOfRooms(d?: DisplayConfig) {
    const areas = controlAreas(this.hass);
    const rooms = this.config.rooms ?? [];
    // Räume, deren Bereich es in HA nicht mehr gibt, bleiben sichtbar – sonst wären sie nicht mehr abzuschalten
    const list = [...areas, ...rooms.filter((r) => !areas.some((a) => a.id === r.id)).map((r) => ({ id: r.id, name: roomName(this.hass, r) }))];
    if (!list.length) return html`<p class="hint">${t("In Home Assistant ist noch kein Bereich mit Licht, Rollläden, Heizung oder Szenen angelegt. Lege dort Bereiche an und ordne die Geräte zu – dann erscheinen sie hier.")}</p>`;
    list.sort((a, b) => Number(b.id === d?.room) - Number(a.id === d?.room));
    const loose = Object.keys(this.hass?.states ?? {}).filter((id) => ["light", "cover", "climate", "scene"].includes(domainOf(id)) && !roomAreaOf(this.hass!, id) && !this.hass!.entities?.[id]?.entity_category).length;
    return html`<h3>${t(d ? "Was lässt sich dort bedienen?" : "Räume und Geräte zum Bedienen")}</h3>
      <p class="hint">${t("Gilt für alle Displays. Nur Angehaktes lässt sich schalten – neue Geräte kommen nie von allein dazu.")}</p>
      <div class="rooms">
        ${list.map((a) => {
          const r = rooms.find((x) => x.id === a.id);
          const open = (this.open ?? d?.room) === a.id && !!r;
          const fresh = r ? foundIn(this.hass, a.id).filter((id) => !r.entities.includes(id) && !r.skip?.includes(id)).length : 0;
          return html`<div class="room ${r ? "on" : ""}">
            <div class="rh">
              <button class="name" ?disabled=${!r} aria-expanded=${open ? "true" : "false"} @click=${() => (this.open = open ? "" : a.id)}>
                <span class="chev ${open ? "up" : ""}">${r ? iconSvg("forward") : nothing}</span>
                <span><b>${a.name}</b><small>${r ? countText(this.hass, r.entities) || t("nichts ausgewählt") : countText(this.hass, foundIn(this.hass, a.id))}</small></span>
                ${fresh ? html`<em>${t("{n} neu", { n: fresh })}</em>` : nothing}
              </button>
              <label class="switch"><input type="checkbox" aria-label=${a.name} .checked=${!!r} @change=${(e: Event) => this.toggleRoom(a.id, (e.target as HTMLInputElement).checked)} /><span></span></label>
            </div>
            ${open ? this.renderDevices(r!) : nothing}
          </div>`;
        })}
      </div>
      ${loose ? html`<p class="hint">${t("{n} Geräte haben in Home Assistant noch keinen Bereich. Dort zuordnen – oder oben bei „Gerät ergänzen“ auswählen.", { n: loose })}</p>` : nothing}`;
  }

  render() {
    const d = this.display;
    if (!d) return this.renderAll();
    const idle = displayFields(this.config).filter((f) => f.key !== "touch" && TOUCH_KEYS.includes(f.key));
    return html`<div class="cards" role="radiogroup" aria-label=${t("Was darf man hier?")}>
        ${TOUCH_CARDS.map(
          (c) => html`<button class="card ${d.touch === c.touch ? "on" : ""}" role="radio" aria-checked=${d.touch === c.touch ? "true" : "false"} @click=${() => this.pick(c.touch, d)}>
            ${touchPicture(c.pic)}<b>${t(c.name)}</b><small>${t(c.text)}</small>
          </button>`,
        )}
      </div>
      <p class="hint">${t("Schützt vor versehentlichem Bedienen, ersetzt aber keine Benutzerrechte in Home Assistant.")}</p>
      ${d.touch === "control" ? this.renderRooms(d) : nothing}
      ${d.touch === "details" || d.touch === "control"
        ? html`<af-form
            .hass=${this.hass}
            .fields=${idle}
            .value=${d}
            .highlight=${this.highlight}
            @value-changed=${(e: CustomEvent) => {
              e.stopPropagation();
              const { touch_idle, touch_ground, touch_order, voice } = e.detail.value as DisplayConfig;
              this.change((x) => {
                Object.assign(x, { touch_idle, touch_ground, touch_order, voice });
                if (touch_idle === undefined) delete x.touch_idle;
                if (touch_ground === undefined) delete x.touch_ground;
                if (touch_order === undefined) delete x.touch_order;
                if (voice === undefined) delete x.voice;
              });
            }}
          ></af-form>`
        : nothing}
      ${d.touch === "control" && d.voice?.enabled
        ? html`<p class="hint">${t("Beim Sprechen gilt die PIN nicht. Was der Sprachassistent schalten darf, legst du in Home Assistant unter Einstellungen → Sprachassistenten fest. Garagentore sind dort meist von selbst freigegeben: Nimm sie heraus, wenn sie nur mit PIN aufgehen sollen.")}</p>
            ${this.config.voice_pages ? nothing : html`<p class="hint">${t("Zum Beispiel „Zeig mir das Wetter“: Seiten per Sprache öffnen schaltest du unter Alle Displays → Bedienung ein.")}</p>`}`
        : nothing}`;
  }

  static styles = [touchPictureCss, css`
    :host {
      display: grid;
      gap: 12px;
    }
    h3 {
      margin: 12px 0 0;
      font-size: 15px;
      font-weight: 600;
    }
    .hint {
      margin: 0;
      font-size: 13px;
      line-height: 1.45;
      color: var(--s-mute);
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
      border: 1px solid var(--s-line);
      background: var(--s-card);
    }
    button:focus-visible {
      outline: 2px solid var(--s-acc);
      outline-offset: 2px;
    }
    .cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(clamp(140px, 45%, 240px), 1fr));
      gap: 10px;
    }
    .card {
      display: grid;
      align-content: start;
      gap: 6px;
      padding: 14px;
      border-radius: 14px;
      text-align: left;
    }
    .card.on {
      border-color: var(--s-acc);
      background: color-mix(in srgb, var(--s-acc) 12%, var(--s-card));
    }
    .card svg {
      width: 100%;
      max-width: 150px;
      margin-bottom: 4px;
    }
    .card b {
      font-size: 15px;
    }
    small {
      color: var(--s-mute);
      font-size: 12.5px;
      line-height: 1.4;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .dev {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-height: 40px;
      padding: 0 14px;
      border-radius: 20px;
      font-size: 14px;
      color: var(--s-mute);
    }
    .dev.on {
      color: inherit;
      border-color: var(--s-acc);
      background: color-mix(in srgb, var(--s-acc) 14%, var(--s-card));
    }
    .lost {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 12px;
    }
    .lost .dev.on {
      color: var(--s-ink);
    }
    .dev.gone span {
      text-decoration: line-through;
    }
    svg.ic,
    .dev > svg,
    .chev svg {
      width: 17px;
      height: 17px;
      flex: none;
    }
    em {
      white-space: nowrap;
      padding: 2px 8px;
      border-radius: 9px;
      font-size: 12px;
      font-style: normal;
      font-weight: 600;
      color: var(--s-acc-ink, var(--s-acc));
      background: color-mix(in srgb, var(--s-acc) 20%, transparent);
    }
    .rooms {
      border: 1px solid var(--s-line);
      border-radius: 14px;
      overflow: hidden;
    }
    .room + .room {
      border-top: 1px solid var(--s-line);
    }
    .level {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      min-height: 56px;
      padding: 6px 14px;
    }
    .level select {
      min-height: 44px;
      max-width: 60%;
      padding: 0 12px;
      border: 1px solid var(--s-line);
      border-radius: 10px;
      font: inherit;
      color: inherit;
      background: var(--s-card);
    }
    .rh {
      display: flex;
      align-items: center;
      gap: 12px;
      padding-right: 14px;
    }
    .name {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 56px;
      padding: 8px 14px;
      border: 0;
      background: none;
      text-align: left;
    }
    .name:disabled {
      cursor: default;
      opacity: 0.65;
    }
    .name > span:nth-child(2) {
      display: grid;
      gap: 1px;
    }
    .name b {
      font-size: 14.5px;
      font-weight: 600;
    }
    .chev {
      width: 17px;
      transform: rotate(90deg);
      transition: transform 0.2s;
      color: var(--s-mute);
    }
    .chev.up {
      transform: rotate(-90deg);
    }
    .devices {
      display: grid;
      gap: 12px;
      padding: 4px 14px 16px 41px;
    }
    .switch {
      position: relative;
      flex: none;
      width: 46px;
      height: 44px;
      display: grid;
      align-items: center;
      cursor: pointer;
    }
    .switch input {
      position: absolute;
      inset: 0;
      margin: 0;
      opacity: 0;
      cursor: pointer;
    }
    .switch span {
      height: 26px;
      border-radius: 13px;
      background: color-mix(in srgb, var(--s-mute) 40%, transparent);
      transition: background 0.2s;
    }
    .switch span::after {
      content: "";
      display: block;
      width: 20px;
      height: 20px;
      margin: 3px;
      border-radius: 50%;
      background: #fff;
      transition: transform 0.2s;
    }
    .switch input:checked + span {
      background: var(--s-acc);
    }
    .switch input:checked + span::after {
      transform: translateX(20px);
    }
    .switch input:focus-visible + span {
      outline: 2px solid var(--s-acc);
      outline-offset: 2px;
    }
    @media (max-width: 560px) {
      .cards {
        grid-template-columns: 1fr 1fr;
      }
      .devices {
        padding-left: 14px;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      * {
        transition: none !important;
      }
    }
  `];
}

if (!customElements.get("af-touch-editor")) customElements.define("af-touch-editor", AfTouchEditor);
