/**
 * Bedienblatt der Großansicht: je Art eine Kachel, die zuerst den ganzen Raum meint – Licht, Rollläden, Heizung, Musik,
 * Szenen. Darin steht das Gerät als Zeichnung in seinem echten Zustand (control-art). Form, Rahmen, Balken und Ziffern kommen aus den Tokens des Stils – wie bei den Kacheln der Seiten. Einzelne Geräte erst nach dem Aufklappen. Befehle laufen über das Display (af-action): dort greifen
 * Vorschau-Schutz, Rückfrage und Fehlermeldung.
 */
import { css, html, LitElement, nothing } from "lit";
import type { DisplayContext } from "../data";
import { t } from "../i18n";
import { anyIcon, iconSvg } from "../icons";
import { activePlayer, askCover, brightnessOf, canMove, type ControlRow, countUse, coverAction, type CoverMove, dimAction, dimmable, domainOf, groupsCover, heatMode, isDay, lightAction, moving, nextTemp, openOf, PLAYER, playerCan, reached, rowsOf, sceneIcon, spansRooms, useRanks, vacuumAreas, vacuumCan } from "../rooms";
import type { Hass, HassEntity, TapAction } from "../types";
import { cssUrl, fmt, isAvailable, nameOf } from "../util";
import { sceneStyles } from "../widgets/scene-styles";
import { vinyl } from "../widgets/scenes";
import { artStyles, awningArt, fanArt, gateArt, heatArt, lampArt, plugArt, robotArt, shutterArt } from "./control-art";

/** Danach gilt ein Befehl, auf den nichts passiert, als nicht angekommen */
const REACT_MS = 8000;
/** So lange gilt der eigene Wert, auch wenn HA noch den alten meldet – sonst gehen schnelle Tipper verloren */
const TRUST_MS = 4000;
/** Solange der Finger auf dem Regler liegt, darf der Wert nicht verfallen – sonst springt er unter dem Finger zurück */
const HOLD_MS = 30e3;
/** Heizkörper antworten langsam */
const TRUST_TEMP_MS = 20000;
const DIM_STEP = 10;
/** Erst ein Skript, das länger läuft, bricht das nächste Antippen ab */
const STOP_AFTER_MS = 2000;

/** Reihenfolge auf der Seite: Was man am häufigsten anfasst, zuerst */
const ORDER: ControlRow["kind"][] = ["light", "climate", "cover", "media", "fan", "switch", "vacuum"];
/** Licht mit seinen Lampen und Musik mit dem Cover brauchen mehr Breite */
const WIDE: Partial<Record<ControlRow["kind"], number>> = { light: 1.45, media: 1.45 };
/**
 * Breiten der Kacheln (von 24), Reihe für Reihe: quer bis drei nebeneinander und höchstens zwei Reihen, solange das geht;
 * hochkant füllen Licht und Musik die Reihe, der Rest steht zu zweit. Jede Reihe geht auf.
 */
export const spans = (kinds: ControlRow["kind"][], portrait = false): number[][] => {
  const rows: ControlRow["kind"][][] = [];
  if (portrait) {
    for (const k of kinds) {
      const last = rows.at(-1);
      if (last?.length === 1 && !WIDE[k] && !WIDE[last[0]]) last.push(k);
      else rows.push([k]);
    }
  } else {
    const n = Math.ceil(kinds.length / 3);
    for (let r = 0, at = 0; r < n; r++) {
      const size = Math.ceil((kinds.length - at) / (n - r));
      rows.push(kinds.slice(at, (at += size)));
    }
  }
  return rows.map((row, r) => {
    // zwei gleich breite Kacheln: gegen die Reihe darüber versetzt, sonst steht alles in Spalten
    const w = row.map((k, i) => WIDE[k] ?? (row.length === 2 && !portrait && r % 2 && i === 1 && !WIDE[row[0]] ? 1.45 : 1));
    const sum = w.reduce((a, b) => a + b, 0);
    const cols = w.map((x) => Math.round((x / sum) * 24));
    const widest = w.indexOf(Math.max(...w));
    cols[widest] += 24 - cols.reduce((a, b) => a + b, 0);
    return cols;
  });
};

/** Szenen in gleich langen Reihen: eine einzelne soll nicht allein in der letzten stehen. Lange Namen (long) brauchen breitere Tasten */
export const perRow = (n: number, portrait = false, long = false): number => {
  const max = portrait || long ? 4 : 7;
  return Math.ceil(n / Math.ceil(n / max));
};

const VACUUM_TEXT: Record<string, string> = { cleaning: "saugt", docked: "an der Station", returning: "fährt zur Station", paused: "pausiert", idle: "wartet", error: "Fehler" };

export class AfControls extends LitElement {
  static properties = { hass: { attribute: false }, entities: { attribute: false }, room: {}, ctx: { attribute: false }, night: { type: Boolean }, portrait: { type: Boolean }, all: { state: true }, open: { state: true } };

  hass?: Hass;
  entities: string[] = [];
  /** Raumname – steht schon oben und fällt deshalb vor den Gerätenamen weg */
  room = "";
  ctx?: DisplayContext;
  /** Nachts nur Licht und Rollläden – der Rest auf Wunsch */
  night = false;
  portrait = false;
  private all = false;
  private open = "";
  private own = new Map<string, { v: number; until: number; timer: number }>();
  private sent = new Map<string, { perform: string; at: number }>();
  private timers = new Set<number>();
  /** Räume je Sauger, einmal gefragt; und welche davon gerade ausgewählt sind */
  private areas = new Map<string, { id: string; name: string }[] | undefined>();
  private picked: string[] = [];
  /** Vorn steht, was hier oft benutzt wird – festgehalten, solange der Raum offen ist: Unter dem Finger rückt nichts */
  private rank: (ids: string[]) => number = () => 0;
  private rankFor?: string;

  protected willUpdate(): void {
    const key = this.entities.join();
    if (key === this.rankFor) return;
    this.rankFor = key;
    const { config, displayId } = this.ctx ?? {};
    this.rank = config?.displays.find((d) => d.id === displayId)?.touch_order === "used" ? useRanks(displayId) : () => 0;
  }
  private often(ids: string[]): string[] {
    return [...ids].sort((a, b) => this.rank([b]) - this.rank([a]));
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.timers.forEach(clearTimeout);
  }

  private later(ms: number): number {
    const id = window.setTimeout(() => (this.timers.delete(id), this.requestUpdate()), ms + 50);
    this.timers.add(id);
    return id;
  }

  private send(action: TapAction | undefined, confirm?: string): void {
    if (!action) return;
    this.dispatchEvent(new CustomEvent("af-action", { detail: { action: confirm ? { ...action, confirm } : action, quiet: true }, bubbles: true, composed: true }));
    // Nach einer Rückfrage ist offen, ob der Befehl überhaupt kam – dann nicht nachhalten
    if (this.ctx?.preview) return;
    const ids = [action.data?.entity_id ?? action.entity ?? []].flat() as string[];
    countUse(this.ctx?.displayId, ids);
    if (confirm) return;
    for (const id of (action.data?.entity_id as string[]) ?? []) this.sent.set(id, { perform: action.perform!, at: Date.now() });
    this.later(REACT_MS);
  }

  /** Geräte, die auf den letzten Befehl nicht reagiert haben */
  private silent(ids: string[]): string[] {
    return ids.filter((id) => {
      const c = this.sent.get(id);
      if (!c) return false;
      const ok = reached(c.perform, this.hass?.states[id]);
      if (ok !== false) {
        this.sent.delete(id);
        return false;
      }
      return Date.now() - c.at >= REACT_MS;
    });
  }

  private trust(key: string, v: number, ms = TRUST_MS): void {
    if (this.ctx?.preview) return;
    // beim Ziehen kommt das viele Male pro Sekunde – nur der letzte Wert muss wieder verfallen
    const old = this.own.get(key);
    if (old) {
      clearTimeout(old.timer);
      this.timers.delete(old.timer);
    }
    this.own.set(key, { v, until: Date.now() + ms, timer: this.later(ms) });
    this.requestUpdate();
  }
  private trusted(key: string): number | undefined {
    const o = this.own.get(key);
    return o && Date.now() < o.until ? o.v : undefined;
  }

  private short(id: string): string {
    const name = nameOf(this.hass, id);
    const rest = this.room && name.toLowerCase().startsWith(`${this.room.toLowerCase()} `) ? name.slice(this.room.length + 1).trim() : "";
    return rest || name;
  }

  /** Name auf der Kachel. Heißt das Gerät wie der Raum, sagt sie, was es ist – sonst stünde „Küche“ mehrmals in der Küche. */
  private called(id: string, what: string, sub: boolean): string {
    const name = this.short(id);
    return !sub && what && name.toLowerCase() === this.room?.toLowerCase() ? what : name;
  }

  private btn(ic: string, label: string, go: () => void, opts: { on?: boolean; off?: boolean; text?: boolean } = {}) {
    return html`<button class="${opts.on ? "on" : ""} ${opts.text ? "wide" : ""}" ?disabled=${!!opts.off} aria-label=${label} @click=${go}>${iconSvg(ic)}${opts.text ? html`<span>${label}</span>` : nothing}</button>`;
  }

  /**
   * Regler in der Balkenform des Stils: Der Balken liegt unter einem durchsichtigen Schieberegler, --v (0–1) füllt ihn.
   * hold: beim Ziehen zeigt die Kachel schon den neuen Wert, go schaltet erst beim Loslassen.
   */
  private slider(o: { min: number; max: number; value: number; fill: number; label: string; text?: string; off?: boolean; hold: (v: number) => void; go: (v: number) => void }) {
    const val = (e: Event) => Number((e.target as HTMLInputElement).value);
    return html`<span class="slide" style="--v:${o.fill}"><i class="bar"><i></i></i>
      <input type="range" min=${o.min} max=${o.max} step="1" aria-label=${o.label} aria-valuetext=${o.text ?? nothing} ?disabled=${!!o.off} .value=${String(o.value)}
        @input=${(e: Event) => {
          [".slide", ".row"].forEach((c) => (e.target as HTMLElement).closest<HTMLElement>(c)!.style.setProperty("--v", String(val(e) / o.max)));
          o.hold(val(e));
        }}
        @change=${(e: Event) => o.go(val(e))} /></span>`;
  }

  /** Ein Knopf, der tut, was als Nächstes sinnvoll ist: Läuft etwas, schaltet er aus */
  private power(name: string, on: boolean, alive: boolean, go: (on: boolean) => void) {
    return html`<span class="pow" role="group" aria-label=${name}>${this.btn("power", on ? t("Aus") : t("An"), () => go(!on), { on, off: !alive })}</span>`;
  }

  /**
   * Kachel: Zeichnung des Geräts, Name mit Zustand, daneben An/Aus (side), unten die Tasten (keys). Mehrere Geräte lassen
   * sich aufklappen; die einzelnen (sub) stehen als schlichte Zeile mit Symbol da.
   */
  private line(row: ControlRow, name: string, ic: string, state: string, active: boolean, side: unknown, keys: unknown, sub: boolean, o: { art?: unknown; big?: unknown; v?: number; extra?: { label: string; body: unknown }; below?: unknown } = {}) {
    const key = `${row.kind}:${row.ids[0]}`;
    const more = !sub && (row.ids.length > 1 || !!o.extra);
    const dead = this.silent(row.ids);
    const note = dead.length ? (dead.length === row.ids.length ? t("reagiert nicht") : t("{names}: reagiert nicht", { names: dead.map((id) => this.short(id)).join(", ") })) : "";
    const head = html`${sub ? html`<span class="sym ${active ? "on" : ""}">${iconSvg(ic)}</span>` : nothing}
      <span class="tx"><b>${name}${more ? html`<span class="chev ${this.open === key ? "up" : ""}">${iconSvg("forward")}</span>` : nothing}</b><small class=${note ? "bad" : ""} role=${note ? "status" : nothing}>${note || state}</small></span>`;
    return html`<div class="row ${sub ? "sub" : "tile"} ${active ? "active" : ""}" data-kind=${row.kind} style=${`${sub ? "" : `grid-column:span ${this.width.shift() ?? 24};`}--v:${o.v ?? 0}`}>
        ${sub ? nothing : (o.art ?? nothing)}
        ${more
          ? html`<button class="head" aria-expanded=${this.open === key ? "true" : "false"} aria-label=${`${name}: ${o.extra?.label ?? t("einzeln")}`} @click=${() => this.unfold(key)}>${head}</button>`
          : html`<div class="head">${head}</div>`}
        ${side === nothing ? nothing : html`<div class="keys side">${side}</div>`}
        ${!sub && o.big ? html`<div class="big num">${o.big}</div>` : nothing}
        ${o.below ?? nothing}
        ${keys === nothing ? nothing : html`<div class="keys main">${keys}</div>`}
      </div>
      ${more && this.open === key ? html`<div class="subs">${o.extra?.body ?? this.each(row)}</div>` : nothing}`;
  }

  private unfold(key: string): void {
    this.open = this.open === key ? "" : key;
    this.picked = [];
  }

  private each(row: ControlRow): unknown {
    return this.often(row.ids).map((id) => this.row({ kind: row.kind, ids: [id] }, true));
  }

  private light(r: ControlRow, sub: boolean) {
    const states = r.ids.map((id) => this.hass!.states[id]);
    const on = states.filter((s) => s.state === "on").length;
    const alive = states.filter(isAvailable).length;
    const one = r.ids.length === 1;
    const key = r.ids.join();
    const pct = this.trusted(key) ?? brightnessOf(this.hass, r.ids);
    const dim = (v: number) => {
      this.trust(key, v);
      this.send(dimAction(this.hass, r.ids, v));
    };
    const step = (dir: 1 | -1) => dim(Math.min(100, Math.max(1, Math.round(((pct ?? 0) + dir * DIM_STEP) / DIM_STEP) * DIM_STEP)));
    const state = !alive ? t("nicht erreichbar") : !on ? t("aus") : [one ? t("an") : on === r.ids.length ? t("alle an") : t("{on} von {n} an", { on, n: r.ids.length }), pct && sub ? `${pct} %` : ""].filter(Boolean).join(" · ");
    const canDim = states.some((s) => isAvailable(s) && dimmable(s));
    return this.line(
      r,
      one ? this.called(r.ids[0], t("Licht"), sub) : t("Licht"),
      "bulb",
      state,
      on > 0,
      this.power(t("Licht"), on > 0, alive > 0, (v) => this.send(lightAction(this.hass, r.ids, v))),
      canDim
        ? html`<span class="dim">${this.btn("minus", t("Dunkler"), () => step(-1), { off: !on })}
            ${this.slider({ min: 1, max: 100, value: on ? (pct ?? 100) : 1, fill: on ? (pct ?? 100) / 100 : 0, label: t("Helligkeit"), hold: (v) => this.trust(key, v, HOLD_MS), go: dim })}
            ${this.btn("plus", t("Heller"), () => step(1))}</span>`
        : nothing,
      sub,
      {
        // Brennt nur ein Teil, schaltet der Knopf aus – „Alle an“ steht bei den einzelnen Lampen
        extra: one || !on || on >= alive ? undefined : { label: t("einzeln"), body: html`<div class="scenes"><button @click=${() => this.send(lightAction(this.hass, r.ids, true))}>${iconSvg("bulb")}<span>${t("Alle an")}</span></button></div>${this.each(r)}` },
        v: on ? (pct ?? 100) / 100 : 0,
        big: on && canDim && pct ? `${pct} %` : undefined, art: lampArt(states.map((s) => ({ on: s.state === "on", rgb: s.attributes.rgb_color as number[] | undefined }))),
      },
    );
  }

  private cover(r: ControlRow, sub: boolean) {
    const states = r.ids.map((id) => this.hass!.states[id]);
    const one = r.ids.length === 1;
    const awning = states[0].attributes.device_class === "awning";
    const shut = states.filter((s) => s.state === "closed").length;
    const alive = states.filter(isAvailable).length;
    const pos = one && typeof states[0].attributes.current_position === "number" ? states[0].attributes.current_position : undefined;
    const isShut = awning ? t("eingefahren") : t("zu");
    const state = !alive
      ? t("nicht erreichbar")
      : moving(this.hass, r.ids)
        ? t("fährt …")
        : one
          ? shut ? isShut : pos !== undefined && pos < 98 ? `${pos} % ${awning ? t("ausgefahren") : t("offen")}` : awning ? t("ausgefahren") : t("offen")
          : shut === r.ids.length ? t("alle zu") : shut ? t("{on} von {n} zu", { on: shut, n: r.ids.length }) : t("alle offen");
    const confirm = one && askCover(states[0]) ? t("{name} – wirklich?", { name: this.short(r.ids[0]) }) : undefined;
    const go = (m: CoverMove, ic: string, label: string) =>
      canMove(this.hass, r.ids, m).length ? this.btn(ic, label, () => this.send(coverAction(this.hass, r.ids, m), m === "stop" ? undefined : confirm), { text: true }) : nothing;
    const mean = openOf(this.hass, r.ids);
    const day = isDay(this.hass);
    const drives = moving(this.hass, r.ids);
    return this.line(
      r,
      one ? this.called(r.ids[0], awning ? t("Markise") : groupsCover(states[0]) ? t("Rollladen") : "", sub) : t("Rollläden"),
      awning ? (shut ? "awning" : "awning_out") : groupsCover(states[0]) ? "shutter" : "door",
      state,
      shut < r.ids.length && alive > 0,
      nothing,
      html`${go("open", awning ? "awning_out" : "shutter_open", awning ? t("Ausfahren") : t("Auf"))}${go("stop", "stop", t("Stopp"))}${go("close", awning ? "awning" : "shutter", awning ? t("Einfahren") : t("Zu"))}`,
      sub,
      { art: awning ? awningArt(mean, day) : groupsCover(states[0]) ? shutterArt(mean, drives, day) : gateArt(mean, drives) },
    );
  }

  private climate(r: ControlRow, sub: boolean) {
    const id = r.ids[0];
    const s = this.hass!.states[id];
    const target = this.trusted(id) ?? (typeof s.attributes.temperature === "number" ? s.attributes.temperature : undefined);
    const is = s.attributes.current_temperature;
    const now = typeof is === "number" ? t("gerade {temp}°", { temp: fmt(is, 1) }) : "";
    const off = s.state === "off";
    const mode = heatMode(s);
    const set = (dir: 1 | -1) => {
      const v = nextTemp(s, target!, dir);
      this.trust(id, v, TRUST_TEMP_MS);
      this.send({ action: "perform", perform: "climate.set_temperature", data: { entity_id: [id], temperature: v } });
    };
    // Heizen und Kühlen zugleich: zwei Grenzen statt einer Solltemperatur
    const { target_temp_low: low, target_temp_high: high } = s.attributes;
    const range = target === undefined && typeof low === "number" && typeof high === "number" ? [this.trusted(`${id}:0`) ?? low, this.trusted(`${id}:1`) ?? high] : undefined;
    const setRange = (i: 0 | 1, dir: 1 | -1) => {
      const next = [...range!];
      next[i] = nextTemp(s, next[i], dir);
      if (next[0] >= next[1]) return;
      next.forEach((v, n) => this.trust(`${id}:${n}`, v, TRUST_TEMP_MS));
      this.send({ action: "perform", perform: "climate.set_temperature", data: { entity_id: [id], target_temp_low: next[0], target_temp_high: next[1] } });
    };
    const limit = (i: 0 | 1, label: string) =>
      html`<span class="dim" role="group" aria-label=${label}>${this.btn("minus", `${label}: ${t("Kälter")}`, () => setRange(i, -1))}<span class="val"><small>${label}</small><span class="temp num">${fmt(range![i], 1)}°</span></span>${this.btn("plus", `${label}: ${t("Wärmer")}`, () => setRange(i, 1))}</span>`;
    // Voreinstellungen (Eco, Abwesend …) erst nach dem Aufklappen – in der Sprache, in der HA sie nennt
    const presets = playerCan(s, 16) ? ((s.attributes.preset_modes as string[] | undefined) ?? []) : [];
    const preset = s.attributes.preset_mode as string | undefined;
    const say = (p: string) => (p === "none" ? t("Keine") : this.hass!.formatEntityAttributeValue?.(s, "preset_mode", p) || p);
    const extra =
      presets.length > 1 && isAvailable(s)
        ? {
            label: t("Voreinstellung"),
            body: html`<div class="scenes presets" role="group" aria-label=${t("Voreinstellung")}>${presets.map(
              (p) => html`<button class=${p === preset ? "on" : ""} aria-pressed=${p === preset ? "true" : "false"} @click=${() => this.send({ action: "perform", perform: "climate.set_preset_mode", data: { entity_id: [id], preset_mode: p } })}>${say(p)}</button>`,
            )}</div>`,
          }
        : undefined;
    const turn = (hvac_mode: string) => this.send({ action: "perform", perform: "climate.set_hvac_mode", data: { entity_id: [id], hvac_mode } });
    const live = isAvailable(s);
    const side = !live
      ? nothing
      : off
        ? mode ? this.btn("power", t("Einschalten"), () => turn(mode)) : nothing
        : ((s.attributes.hvac_modes as string[]) ?? []).includes("off") ? this.btn("power", t("Aus"), () => turn("off"), { on: true }) : nothing;
    const keys = !live || off
      ? nothing
      : target !== undefined
        ? html`<span class="dim">${this.btn("minus", t("Kälter"), () => set(-1))}<span class="temp num">${fmt(target, 1)}°</span>${this.btn("plus", t("Wärmer"), () => set(1))}</span>`
        : range ? html`<span class="limits">${limit(0, t("Heizen ab"))}${limit(1, t("Kühlen ab"))}</span>` : nothing;
    const state = !isAvailable(s) ? t("nicht erreichbar") : [off ? t("aus") : s.attributes.hvac_action === "heating" ? t("heizt") : s.attributes.hvac_action === "cooling" ? t("kühlt") : "", now, extra && preset && !["none", "home"].includes(preset) ? say(preset) : ""].filter(Boolean).join(" · ");
    return this.line(r, this.called(id, t("Heizung"), false), "thermo", state, ["heating", "cooling"].includes(String(s.attributes.hvac_action)), side, keys, sub, { extra, art: range ? nothing : heatArt(Number(s.attributes.min_temp ?? 5), Number(s.attributes.max_temp ?? 30), typeof is === "number" ? is : undefined, live && !off ? target : undefined, s.attributes.hvac_action === "heating") });
  }

  private vacuum(r: ControlRow, sub: boolean) {
    const id = r.ids[0];
    const s: HassEntity = this.hass!.states[id];
    const go = (what: string, data = {}) => this.send({ action: "perform", perform: `vacuum.${what}`, data: { entity_id: [id], ...data } });
    if (!sub && !this.areas.has(id)) {
      this.areas.set(id, undefined);
      void vacuumAreas(this.hass!, id).then((a) => (this.areas.set(id, a), this.requestUpdate()));
    }
    const areas = isAvailable(s) ? (this.areas.get(id) ?? []) : [];
    const key = `vacuum:${id}`;
    const busy = s.state === "cleaning";
    const home = s.state === "docked" || s.state === "returning";
    const keys = !isAvailable(s)
      ? nothing
      : html`${busy
          ? vacuumCan(s, "pause") ? this.btn("pause", t("Pause"), () => go("pause"), { text: true }) : nothing
          : vacuumCan(s, "start") ? this.btn("play", s.state === "paused" ? t("Weiter") : t("Saugen"), () => go("start"), { text: true }) : nothing}
        ${vacuumCan(s, "dock") && !home ? this.btn("home", t("Zur Station"), () => go("return_to_base"), { text: true }) : nothing}`;
    const side = areas.length ? this.btn("grid", t("Räume"), () => this.unfold(key), { text: true, on: this.open === key }) : nothing;
    const text = VACUUM_TEXT[s.state];
    const picked = areas.filter((a) => this.picked.includes(a.id));
    const toggle = (a: string) => {
      this.picked = this.picked.includes(a) ? this.picked.filter((x) => x !== a) : [...this.picked, a];
      this.requestUpdate();
    };
    const extra = areas.length
      ? {
          label: t("Räume"),
          body: html`<div class="scenes presets" role="group" aria-label=${t("Räume")}>${areas.map(
              (a) => html`<button class=${this.picked.includes(a.id) ? "on" : ""} aria-pressed=${this.picked.includes(a.id) ? "true" : "false"} @click=${() => toggle(a.id)}><span>${a.name}</span></button>`,
            )}</div>
            <div class="scenes go"><button class=${picked.length ? "on" : ""} ?disabled=${!picked.length} @click=${() => {
              // in der Reihenfolge des Antippens – manche Sauger halten sich daran
              go("clean_area", { cleaning_area_id: this.picked.filter((x) => areas.some((a) => a.id === x)) });
              this.picked = [];
              this.open = "";
            }}>${iconSvg("robot")}<span>${!picked.length ? t("Räume antippen, dann saugen") : picked.length === 1 ? t("{room} saugen", { room: picked[0].name }) : t("{n} Räume saugen", { n: picked.length })}</span></button></div>`,
        }
      : undefined;
    return this.line(r, this.short(id), "robot", !isAvailable(s) ? t("nicht erreichbar") : text ? t(text) : s.state, busy, side, keys, sub, { extra, below: this.ownKeys(id), art: robotArt(busy) });
  }

  /** An/Aus wie beim Licht; mehrere Steckdosen gemeinsam zu schalten wäre zu riskant – die gibt es nur einzeln */
  private onOff(ids: string[], on: boolean, alive: boolean, label: string) {
    const send = (v: boolean) => this.send({ action: "perform", perform: `${domainOf(ids[0])}.turn_${v ? "on" : "off"}`, data: { entity_id: ids } });
    return this.power(label, on, alive, send);
  }

  private switch(r: ControlRow, sub: boolean) {
    const states = r.ids.map((id) => this.hass!.states[id]);
    const on = states.filter((s) => s.state === "on").length;
    const alive = states.some(isAvailable);
    const one = r.ids.length === 1;
    const name = one ? this.called(r.ids[0], t("Steckdose"), sub) : t("Schalter");
    const state = !alive ? t("nicht erreichbar") : one ? (on ? t("an") : t("aus")) : on ? t("{on} von {n} an", { on, n: r.ids.length }) : t("alle aus");
    return this.line(r, name, "plug", state, on > 0, one ? this.onOff(r.ids, on > 0, alive, name) : nothing, nothing, sub, { art: plugArt(on > 0) });
  }

  /** Skripte, die nach dem Gerät heißen („Haube Licht“ zu „Haube“, „Sauger Küche“ zu „Sauger“) – sie stehen bei ihm statt unten bei den Szenen */
  private helpers(id: string): string[] {
    const own = `${this.short(id).toLowerCase()} `;
    return this.entities.filter((x) => domainOf(x) === "script" && this.hass?.states[x] && this.short(x).toLowerCase().startsWith(own));
  }

  private ownKeys(id: string) {
    const scripts = this.helpers(id);
    const name = this.short(id);
    if (!scripts.length) return nothing;
    return html`<div class="scenes own" role="group" aria-label=${name}>${scripts.map((x) => {
      const rest = this.short(x).slice(name.length + 1).trim();
      return this.sceneBtn(x, rest.charAt(0).toUpperCase() + rest.slice(1));
    })}</div>`;
  }

  /** Szene oder Skript als Taste. Läuft ein Skript noch (Nachlauf, Timer), leuchtet sie und das nächste Antippen bricht es ab. */
  private sceneBtn(id: string, label = this.short(id)) {
    const s = this.hass!.states[id];
    const own = s.attributes.icon as string | undefined;
    const runs = domainOf(id) === "script" && s.state === "on";
    const go = () => {
      // kurze Skripte sind nach einem Doppeltipp noch dabei – die soll er nicht mittendrin abbrechen
      const stop = runs && Date.now() - Date.parse(s.last_changed) > STOP_AFTER_MS;
      this.send({ action: "perform", perform: `${domainOf(id)}.turn_${stop ? "off" : "on"}`, data: { entity_id: [id] } }, !stop && spansRooms(this.hass, id) ? t("{name} – wirklich?", { name: this.short(id) }) : undefined);
    };
    return html`<button class=${runs ? "on" : ""} aria-pressed=${domainOf(id) === "script" ? String(runs) : nothing} @click=${go}>${own ? anyIcon(own) : iconSvg(sceneIcon(label))}<span>${label}</span></button>`;
  }

  private fan(r: ControlRow, sub: boolean) {
    const id = r.ids[0];
    const s = this.hass!.states[id];
    const alive = isAvailable(s);
    const name = this.short(id); // so beginnen auch seine Skripte
    const called = this.called(id, t("Ventilator"), sub);
    const by = Number(s.attributes.percentage_step) || 0;
    const pct = this.trusted(id) ?? (typeof s.attributes.percentage === "number" ? s.attributes.percentage : undefined);
    const set = (v: number) => {
      this.trust(id, v);
      this.send(v ? { action: "perform", perform: "fan.set_percentage", data: { entity_id: [id], percentage: v } } : { action: "perform", perform: "fan.turn_off", data: { entity_id: [id] } });
    };
    const below = this.ownKeys(id);
    // Wenige feste Stufen: Regler von Aus bis zur höchsten Stufe, auch wenn das Gerät noch aus ist
    if (by >= 10 && playerCan(s, 1)) {
      const top = Math.round(100 / by);
      const level = s.state !== "on" && this.trusted(id) === undefined ? 0 : Math.round((pct ?? 0) / by);
      const share = (n: number) => Math.floor((Math.min(top, Math.max(0, n)) * 100) / top);
      const go = (n: number) => set(share(n));
      const say = (n: number) => (n ? t("Stufe {n}", { n }) : t("aus"));
      return this.line(
        r,
        called,
        "fan",
        !alive ? t("nicht erreichbar") : level || s.state !== "on" || this.trusted(id) !== undefined ? say(level) : t("an"),
        alive && level > 0,
        this.power(name, level > 0, alive, (v) => (v ? go(1) : set(0))),
        html`<span class="dim">${this.btn("minus", t("Langsamer"), () => go(level - 1), { off: !alive || !level })}
          ${this.slider({ min: 0, max: top, value: level, fill: level / top, label: `${name}: ${t("Stufe")}`, text: say(level), off: !alive, hold: (n) => this.trust(id, share(n), HOLD_MS), go })}
          ${this.btn("plus", t("Schneller"), () => go(level + 1), { off: !alive || level >= top })}</span>`,
        sub,
        { below, art: fanArt(alive ? level / top : 0) },
      );
    }
    const on = s.state === "on";
    const step = (dir: 1 | -1) => set(Math.round(Math.min(100, Math.max(10, (pct ?? 0) + dir * 10))));
    return this.line(
      r,
      called,
      "fan",
      !alive ? t("nicht erreichbar") : on ? t("an") : t("aus"),
      on,
      this.onOff(r.ids, on, alive, name),
      on && pct !== undefined && playerCan(s, 1)
        ? html`<span class="dim">${this.btn("minus", t("Langsamer"), () => step(-1))}<span class="temp num">${Math.round(pct)} %</span>${this.btn("plus", t("Schneller"), () => step(1))}</span>`
        : nothing,
      sub,
      { below, art: fanArt(on ? (pct ?? 50) / 100 : 0) },
    );
  }

  /** Eine Zeile für alles, was hier Musik macht: Pause und Lautstärke dessen, was gerade läuft */
  private media(r: ControlRow) {
    const id = activePlayer(this.hass, r.ids);
    const s = id ? this.hass!.states[id] : undefined;
    const row: ControlRow = { kind: "media", ids: [id ?? r.ids[0]] };
    if (!id || !s) return this.line(row, t("Musik"), "music", t("nichts läuft"), false, nothing, nothing, false, { art: html`<span class="art cover">${vinyl(false)}</span>` });
    const go = (service: string, data: Record<string, unknown> = {}) => this.send({ action: "perform", perform: `media_player.${service}`, entity: id, data });
    const playing = s.state === "playing";
    const pct = this.trusted(id) ?? (typeof s.attributes.volume_level === "number" ? Math.round(s.attributes.volume_level * 100) : undefined);
    const louder = (dir: 1 | -1) => {
      if (pct === undefined || !playerCan(s, PLAYER.volume_set)) return go(dir > 0 ? "volume_up" : "volume_down");
      const v = Math.min(100, Math.max(0, pct + dir * 3));
      this.trust(id, v);
      go("volume_set", { volume_level: v / 100 });
    };
    const stop = playerCan(s, PLAYER.pause) ? "media_pause" : playerCan(s, PLAYER.stop) ? "media_stop" : "";
    const pic = s.attributes.entity_picture as string | undefined;
    const title = (s.attributes.media_title as string) || nameOf(this.hass, id);
    const by = (s.attributes.media_artist as string) || (s.attributes.media_title ? nameOf(this.hass, id) : "");
    return this.line(
      row,
      title,
      "music",
      playing || s.state === "on" ? by || t("Musik") : [t("Pause"), by].filter(Boolean).join(" · "),
      playing,
      playing && stop
        ? this.btn("pause", t("Pause"), () => go(stop), { on: true })
        : s.state === "paused" && playerCan(s, PLAYER.play) ? this.btn("play", t("Weiter"), () => go("media_play")) : nothing,
      playerCan(s, PLAYER.volume_set | PLAYER.volume_step)
        ? html`<span class="dim">${this.btn("minus", t("Leiser"), () => louder(-1))}<span class="temp num">${pct === undefined ? "" : `${pct} %`}</span>${this.btn("plus", t("Lauter"), () => louder(1))}</span>`
        : nothing,
      false,
      { art: pic ? html`<span class="art haze" style="background-image:${cssUrl(pic)}"></span><span class="art cover" style="background-image:${cssUrl(pic)}"></span>` : html`<span class="art cover">${vinyl(playing)}</span>` },
    );
  }

  private row(r: ControlRow, sub = false): unknown {
    return this[r.kind](r, sub);
  }

  updated(): void {
    // Stile, deren Karten nur eine Linie oben sind: Inhalt bündig mit der Linie
    const css = getComputedStyle(this);
    this.toggleAttribute("ruled", css.getPropertyValue("--af-card").trim() === "transparent" && /^0/.test(css.getPropertyValue("--af-card-border").trim()));
  }

  /** Breiten der Kacheln, die noch zu zeichnen sind */
  private width: number[] = [];

  render() {
    let scenes = this.entities.filter((id) => ["scene", "script"].includes(domainOf(id)) && this.hass?.states[id]);
    let rows = rowsOf(this.hass, this.entities);
    const taken = new Set(rows.filter((r) => r.kind === "fan" || r.kind === "vacuum").flatMap((r) => this.helpers(r.ids[0])));
    scenes = this.often(scenes.filter((id) => !taken.has(id)));
    const calm = this.night && !this.all ? rows.filter((r) => r.kind === "light" || (r.kind === "cover" && r.ids.every((id) => groupsCover(this.hass!.states[id])))) : [];
    const less = calm.length > 0 && (calm.length < rows.length || scenes.length > 0);
    if (less) [rows, scenes] = [calm, []];
    if (!rows.length && !scenes.length) return html`<p class="none">${t("Hier ist noch nichts ausgewählt – im Studio unter Gerät → Was darf man hier?")}</p>`;
    rows = [...rows].sort((a, b) => this.rank(b.ids) - this.rank(a.ids) || ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind));
    const cols = spans(rows.map((r) => r.kind), this.portrait);
    this.width = cols.flat();
    this.toggleAttribute("calm", !!this.ctx?.still || this.night);
    return html`${rows.length ? html`<div class="tiles" style="--rows:${cols.length}">${rows.map((r) => this.row(r))}</div>` : nothing}
      ${scenes.length
        ? html`<div class="scenes ${this.portrait ? "stack" : ""}" role="group" aria-label=${t("Szenen")} style="--c:${perRow(scenes.length, this.portrait, scenes.some((id) => this.short(id).length > 22))}">
            ${scenes.map((id) => this.sceneBtn(id))}
          </div>`
        : nothing}
      ${less ? html`<button class="wide more" @click=${() => (this.all = true)}>${t("Alles zeigen")}</button>` : nothing}`;
  }

  static styles = [sceneStyles, artStyles, css`
    :host {
      --go: var(--af-accent-text, var(--af-accent));
      --fill: var(--af-fill, var(--go));
      --fill-ink: var(--af-fill-ink, var(--af-bg));
      --r: min(var(--af-btn-radius, 30px), 30px);
      --key: color-mix(in srgb, var(--af-ink) 8%, transparent);
      /* Flächen in den Zeichnungen: der Grund, einen Hauch heller */
      --shade: color-mix(in srgb, var(--af-ink) 7%, var(--af-bg));
      /* Schrift der Steuerung: etwas kleiner als auf den Seiten, man steht davor */
      --cs: calc(var(--af-fs, 1) * 0.86);
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: 16px;
      width: min(1320px, 100%);
      min-height: 100%;
      margin: 0 auto;
    }
    .tiles {
      flex: 1;
      display: grid;
      grid-template-columns: repeat(24, minmax(0, 1fr));
      /* auto: eine Kachel mit vielen Tasten wird höher, statt sie abzuschneiden */
      grid-auto-rows: minmax(auto, 1fr);
      grid-auto-flow: row dense;
      gap: 16px;
      /* wenige Geräte: große Kacheln, aber keine Wände – darüber bleibt der Hintergrund frei */
      max-height: calc(var(--rows) * 260px + 110px);
      margin-top: auto;
    }
    .tiles:has(.subs) {
      max-height: none;
      grid-auto-rows: auto;
    }
    .row {
      box-sizing: border-box;
      position: relative;
      min-width: 0;
      /* dieselbe Karte wie auf den Seiten; auf einem Foto liegt der Grund des Stils darunter */
      background:
        var(--af-card-art, none),
        linear-gradient(var(--af-card-tint, transparent), var(--af-card-tint, transparent)),
        linear-gradient(var(--af-card, var(--af-surface)), var(--af-card, var(--af-surface))),
        var(--af-under, transparent);
      border: var(--af-card-border, 1px solid var(--af-line));
      border-top: var(--af-card-rule, var(--af-card-border, 1px solid var(--af-line)));
      border-radius: min(var(--af-card-radius, 24px), 34px);
      box-shadow: var(--af-card-shadow, none);
      clip-path: var(--af-card-clip, none);
    }
    .tile {
      container-type: inline-size;
      display: grid;
      grid-template: auto 1fr auto auto / minmax(0, 1fr) auto;
      gap: 10px 14px;
      min-height: 210px;
      padding: 18px 20px;
      overflow: hidden;
      animation: auf 0.6s var(--af-ease, ease) backwards;
    }
    .tile:nth-child(2) {
      animation-delay: 0.05s;
    }
    .tile:nth-child(3) {
      animation-delay: 0.1s;
    }
    .tile:nth-child(n + 4) {
      animation-delay: 0.15s;
    }
    @keyframes auf {
      from {
        opacity: 0;
        transform: translateY(18px);
      }
    }
    .tile > :not(.art) {
      position: relative;
      z-index: 1;
    }
    .sub {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      gap: 8px 18px;
      padding: 12px 22px;
      box-shadow: none;
    }
    .subs {
      grid-column: 1 / -1;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(max(420px, 34%), 1fr));
      gap: 14px;
      align-content: start;
      position: relative;
      animation: auf 0.4s var(--af-ease, ease) backwards;
    }
    .subs > .scenes {
      grid-column: 1 / -1;
    }
    .head {
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 16px;
      text-align: left;
      align-self: start;
    }
    .sub .head {
      align-self: center;
    }
    button.head {
      justify-content: flex-start;
      min-height: 50px;
      border: 0;
      padding: 0;
      background: none;
      box-shadow: none;
    }
    .sym {
      flex: none;
      width: 48px;
      height: 48px;
      display: grid;
      place-items: center;
      border-radius: var(--af-sym-radius, min(var(--af-btn-radius, 27px), 27px));
      position: relative;
      color: var(--af-ink-2);
      background: var(--af-sym-fill, var(--key));
    }
    .sym.on {
      color: var(--af-sym-ink, var(--fill-ink));
      background: var(--af-sym-fill, var(--fill));
    }
    /* gezeichneter Ring um das Symbol, wenn der Stil einen mitbringt (Ensō) */
    .sym::before {
      content: "";
      position: absolute;
      inset: -3px;
      background: currentColor;
      opacity: 0.35;
      -webkit-mask: var(--af-sym-ring, linear-gradient(transparent, transparent)) center / contain no-repeat;
      mask: var(--af-sym-ring, linear-gradient(transparent, transparent)) center / contain no-repeat;
    }
    .sym.on::before {
      opacity: 1;
    }
    .tx {
      min-width: 0;
      display: grid;
      gap: 2px;
    }
    .tx b {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: calc(25px * var(--cs));
      font-weight: 600;
      line-height: 1.2;
      overflow-wrap: anywhere;
    }
    .sub .tx b {
      font-size: calc(20px * var(--cs));
      font-weight: 500;
    }
    small {
      font-size: calc(18px * var(--cs));
      line-height: 1.25;
      color: var(--af-ink-2);
    }
    .tx small {
      display: -webkit-box;
      /* hohe Unterlängen (z. B. Art déco) nicht anschneiden */
      line-height: 1.4;
      padding-bottom: 3px;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    small.bad {
      color: var(--af-alert, var(--go));
      font-weight: 600;
    }
    .chev {
      color: var(--af-ink-2);
      transition: transform 0.25s var(--af-ease, ease);
      transform: rotate(90deg);
    }
    .chev.up {
      transform: rotate(-90deg);
    }
    .big {
      grid-area: 2 / 1 / 3 / -1;
      align-self: end;
      font-family: var(--af-display, var(--af-sans));
      font-variation-settings: var(--af-display-axes, normal);
      font-weight: var(--af-clock-weight, 300);
      letter-spacing: var(--af-clock-track, 0);
      font-size: calc(68px * var(--cs));
      line-height: 1;
      color: var(--af-lead, inherit);
      text-shadow: var(--af-glow, none);
    }
    .keys {
      min-width: 0;
      display: flex;
      gap: 10px;
    }
    .keys.side {
      grid-area: 1 / 2;
      align-self: start;
    }
    .keys.main {
      grid-area: 4 / 1 / 5 / -1;
      align-items: center;
    }
    .own {
      grid-area: 3 / 1 / 4 / -1;
    }
    .sub .keys.side {
      grid-area: 1 / 2;
      align-self: center;
    }
    .sub .keys.main {
      grid-area: 2 / 1 / 3 / -1;
    }
    .pow {
      display: flex;
      gap: 10px;
    }
    .dim {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
    }

    /* Rollläden: Tasten übereinander – auf, Stopp, zu – wie am Wandschalter, daneben das Fenster */
    .tile[data-kind="cover"] .keys.main {
      grid-area: 1 / 2 / 5 / 3;
      flex-direction: column;
      align-items: stretch;
      width: 52px;
    }
    .tile[data-kind="cover"] .keys.main button {
      flex: 1;
      padding: 0;
    }
    .tile[data-kind="cover"] .keys.main button span {
      display: none;
    }
    .tile[data-kind="cover"] .window {
      position: relative;
      inset: auto;
      grid-area: 2 / 1 / 5 / 2;
      min-height: 90px;
    }
    /* Heizung: der Bogen um die Solltemperatur, die Tasten an seinen Enden */
    .tile[data-kind="climate"] .keys.main {
      position: static;
    }
    /* zwei Grenzen (Heizen und Kühlen): untereinander, ohne Bogen */
    .limits {
      flex: 1;
      display: grid;
      gap: 12px;
    }
    .tile[data-kind="climate"] .dim > button {
      z-index: 1;
    }
    .tile[data-kind="climate"] :is(.arc, .dim > .temp) {
      position: absolute;
      inset: 64px 74px 12px;
      width: calc(100% - 148px);
      height: calc(100% - 76px);
      margin: 0;
    }
    .tile[data-kind="climate"] .dim > .temp {
      display: grid;
      place-items: center;
      /* Mitte des Kreises, nicht des Bogens */
      padding-top: 18px;
      box-sizing: border-box;
      font-size: min(calc(54px * var(--cs)), 13cqi);
      pointer-events: none;
    }
    /* Musik: das Cover füllt die linke Seite, sein Licht die Kachel */
    .tile[data-kind="media"] {
      grid-template-columns: minmax(0, 1fr) auto;
      padding-left: calc(20px + 40%);
    }
    .cover {
      filter: var(--af-bin-filter, var(--af-night-dim, none));
      top: 0;
      left: 0;
      bottom: 0;
      width: 40%;
      background: center / cover no-repeat;
      display: grid;
      place-items: center;
    }
    .haze {
      inset: -40px;
      background: center / cover no-repeat;
      filter: blur(38px) saturate(1.2) var(--af-bin-filter, var(--af-night-dim, opacity(1)));
      opacity: 0.34;
    }

    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      min-width: 52px;
      min-height: 50px;
      padding: 0;
      border-radius: var(--r);
      border: var(--af-card-border, 1px solid var(--af-line));
      background: var(--key);
      /* nur Soft UI setzt diese Töne: Dort stehen Tasten plastisch auf der Fläche */
      box-shadow: 4px 4px 9px var(--af-well-dark, transparent), -4px -4px 9px var(--af-well-light, transparent);
      color: var(--af-ink);
      font: inherit;
      font-size: calc(19px * var(--cs));
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
      transition: transform 0.2s var(--af-ease, ease), background 0.3s, color 0.3s;
    }
    button.wide,
    .scenes button {
      padding: 0 16px;
    }
    .sub .keys > button.wide {
      flex: 1 1 0;
      min-width: 0;
      padding: 0 14px;
    }
    button:active:not(.head) {
      transform: scale(0.94);
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    button:focus-visible,
    input:focus-visible {
      outline: 3px solid var(--go);
      outline-offset: 3px;
    }
    :is(button, .sym, .chev) :is(svg, ha-icon) {
      display: block;
      width: 24px;
      height: 24px;
      --mdc-icon-size: 24px;
      flex: none;
    }
    /* an: volle Farbe des Stils, die Schrift nimmt den Grund */
    .pow button.on,
    .side > button.on,
    .scenes button.on {
      background: var(--fill);
      color: var(--fill-ink);
      font-weight: 600;
    }
    /* Werte in den Ziffern des Stils, wie Uhr und Temperatur auf den Seiten */
    .temp {
      text-align: center;
      font-family: var(--af-display, var(--af-sans));
      font-variation-settings: var(--af-display-axes, normal);
      font-weight: var(--af-clock-weight, 300);
      letter-spacing: var(--af-clock-track, 0);
      font-size: calc(46px * var(--cs));
      line-height: 1;
      white-space: nowrap;
      color: var(--af-lead, inherit);
      text-shadow: var(--af-glow, none);
    }
    .val {
      display: grid;
      justify-items: center;
      gap: 4px;
    }
    .val .temp {
      font-size: calc(32px * var(--cs));
    }
    .slide {
      position: relative;
      flex: 1;
      min-width: 0;
      height: 50px;
    }
    .bar {
      position: absolute;
      inset: 0;
      margin: auto 0;
      height: clamp(6px, calc(var(--af-bar-h, 8px) * 1.8), 22px);
      border-radius: calc(var(--af-bar-radius, 4px) * 1.6);
      overflow: hidden;
      background: color-mix(in srgb, var(--af-ink) 18%, transparent);
      -webkit-mask-image: var(--af-bar-mask, none);
      mask-image: var(--af-bar-mask, none);
    }
    .bar i {
      display: block;
      height: 100%;
      /* bis zur Mitte des Griffs (16 px) */
      width: calc(8px + (100% - 16px) * var(--v));
      background: var(--af-bar-fill, var(--go));
    }
    input[type="range"] {
      -webkit-appearance: none;
      appearance: none;
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      margin: 0;
      background: none;
      cursor: pointer;
      touch-action: none;
    }
    input::-webkit-slider-runnable-track {
      height: 44px;
      background: none;
    }
    input::-moz-range-track {
      background: none;
    }
    /* Griff: ein schmaler Steg, deutlich höher als der Balken */
    input::-webkit-slider-thumb {
      -webkit-appearance: none;
      box-sizing: border-box;
      width: 16px;
      height: 44px;
      border-radius: min(var(--af-btn-radius, 8px), 8px);
      border: 4px solid var(--shade);
      background: var(--go);
    }
    input::-moz-range-thumb {
      box-sizing: border-box;
      width: 16px;
      height: 44px;
      border-radius: min(var(--af-btn-radius, 8px), 8px);
      border: 4px solid var(--shade);
      background: var(--go);
    }
    .scenes {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      position: relative;
      z-index: 1;
    }
    .scenes:not(.own, .presets) {
      display: grid;
      grid-template-columns: repeat(var(--c, 1), minmax(0, 1fr));
    }
    .scenes button {
      flex: 1 1 auto;
      min-width: 0;
      min-height: 52px;
      font-size: calc(17px * var(--cs));
      line-height: 1.2;
    }
    /* Namen dürfen lang sein, die Taste nicht: höchstens zwei Zeilen */
    .scenes button span {
      min-width: 0;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      overflow-wrap: anywhere;
      text-wrap: balance;
    }
    .stack button span {
      -webkit-line-clamp: 3;
    }
    /* schmale Tasten: Symbol über dem Namen */
    :is(.own, .scenes.stack) button {
      flex-direction: column;
      gap: 4px;
      padding: 8px 6px;
    }
    /* frei auf dem Grund: deckend, damit dessen Muster nicht durch die Schrift läuft; dieselbe Karte wie die Kacheln, sonst verschwimmt die Taste mit ihm */
    .scenes:not(.own) button:not(.on) {
      background: linear-gradient(var(--af-card, var(--key)), var(--af-card, var(--key))), var(--af-under, var(--af-bg));
      box-shadow: var(--af-card-shadow, none);
    }
    :host([ruled]) .scenes:not(.own) button:not(.on) {
      background: linear-gradient(var(--key), var(--key)), var(--af-under, var(--af-bg));
    }
    /* Tasten über dem Regler: Der Ventilator dreht im freien Feld darüber */
    .tile:has(.own) .fan {
      top: 20px;
      right: 50%;
      height: max(120px, calc(100% - 156px));
      translate: 54% 0;
    }
    /* Tasten eines Geräts: so viele nebeneinander, wie wirklich passen, der Rest darunter */
    .own {
      gap: 8px;
    }
    .own button {
      flex: 1 1 calc(80px * var(--cs));
      min-width: min-content;
      max-width: 100%;
      font-size: calc(16px * var(--cs));
    }
    .own button span {
      overflow-wrap: break-word;
    }
    .own button:not(.on) {
      background: var(--shade);
    }
    .more {
      align-self: center;
      color: var(--af-ink-2);
    }
    .none {
      margin: auto;
      text-align: center;
      font-size: calc(22px * var(--cs));
      color: var(--af-ink-2);
    }
    :host([calm]) :is(.tile, .subs) {
      animation: none;
    }
    @media (prefers-reduced-motion: reduce) {
      button,
      .chev,
      .tile,
      .subs {
        transition: none;
        animation: none;
      }
    }
  `];
}

if (!customElements.get("af-controls")) customElements.define("af-controls", AfControls);
