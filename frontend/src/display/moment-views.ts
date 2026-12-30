// So sehen die Momente aus: Klingel, Hinweis, Kamera im Bild, Anlass-Effekt und die Erinnerungen oben rechts.
// Nur Vorlagen – wann etwas kommt und geht, entscheidet das Display.
import { html, nothing } from "lit";
import type { AfDisplay } from "./display";
import type { EventConfig } from "../types";
import { MOTIFS, momentArt, motifOf, wasteArt } from "../moment-art";
import { anyIcon, icon } from "../icons";
import { binsDue } from "../statement";
import { duration, fmt, fmtTime } from "../util";
import { keyed } from "lit/directives/keyed.js";
import { lang, t } from "../i18n";
import { lookOf, paperBits, stage } from "./moment-stage";
import { onPhotoVars, themeMoment } from "../styles";
import { repeat } from "lit/directives/repeat.js";

export interface Overlay {
  ev: EventConfig;
  at: Date;
  secs: number;
  seq: number;
  /** Klingel: scharfes Bild (camera_hd) auf Knopfdruck */
  hd?: boolean;
  /** Offenes, um das es geht (Tor, Fenster, Licht) – schließt es sich wirklich, sagt der Moment es und geht */
  subj?: string[];
  closed?: boolean;
}

export interface PipOverlay extends Overlay {
  text: string;
  /** Kamera im Vollbild (angetippt oder „gleich im Vollbild“); secs 0 = bis man sie schließt */
  full?: boolean;
  /** Zweite Kamera meldet gleichzeitig: beide Streams nebeneinander */
  also?: EventConfig;
}

export interface NoticeOverlay extends Overlay {
  duration?: number;
  cost?: number | null;
  /** Gestapelt: Hinweise, die noch offen waren, als dieser kam (neueste zuerst) */
  earlier?: { ev: EventConfig; at: Date }[];
  /** „Später“ ist aufgeklappt */
  later?: boolean;
  /** Knopf gedrückt: warten, bis das Gerät es wirklich getan hat (Zeitpunkt in ms) */
  wait?: number;
  /** Gerät hat nicht reagiert */
  failed?: boolean;
}

export interface Chip {
  id: string;
  icon?: string;
  text: string;
  at: Date;
  /** Zeitpunkt (ms), ab dem die Erinnerung verschwindet; fehlt = bis angetippt */
  until?: number;
  /** Offenes dazu: ist es zu, verschwindet die Erinnerung */
  subj?: string[];
}

export class MomentViews {
  constructor(private readonly d: AfDisplay) {}

  /** Auftritt dieses Moments: neue Bühne, leise Karte, Warnfarbe – oder wie bis 1.3 */
  lookFor(ev: EventConfig) {
    return lookOf(ev, this.motif(ev), this.d.config?.design.moments?.look === "classic");
  }

  motif(ev: EventConfig): string | undefined {
    const m = motifOf(ev, this.d.hass);
    return !m && !ev.art && ev.id.startsWith("notify-") ? "message" : m;
  }

  private picture(ev: EventConfig) {
    if (ev.image) return html`<img class="dpic" src=${this.imageSrc(ev.image)} alt="" />`;
    if (ev.art === "none") return undefined;
    const m = this.motif(ev);
    // „Biotonne“, „Gelber Sack“ …: haben ihre eigene Farbe, der Müllkalender redet nicht mit
    const single = /^bin(bio|paper|pack|rest|sack)$/.test(m ?? "");
    if (!m?.startsWith("bin") || (single && ev.art && m !== "binsack")) return momentArt(m, ev.icon);
    // Tonnen in ihren Farben: aus dem Text des Moments, sonst was als Nächstes abgeholt wird
    const said = wasteArt([`${ev.title}, ${this.d.eventText(ev)}`]);
    const due = said.tones.length || single ? said : wasteArt([1, 0].map((d) => binsDue(this.d.hass, d)).find((x) => x.length) ?? []);
    return momentArt((ev.art || m === "bintruck" ? undefined : due.motif) ?? m, ev.icon, due.tones, due.sacks);
  }

  /** Bild einer Benachrichtigung: Link oder Kamera-Entität (deren aktuelles Standbild) */
  private imageSrc(src: string): string {
    if (/^camera\.[\w]+$/.test(src)) return String(this.d.hass?.states[src]?.attributes.entity_picture ?? "");
    return src;
  }

  /** Gemeinsames für Hinweis, Klingel und Anlass */
  private stageBase(ev: EventConfig, m: { cls: string; style: string | typeof nothing }, cls: string) {
    const urgent = this.lookFor(ev) === "urgent";
    return {
      theme: this.d.theme,
      cls: `${cls}${m.cls}`,
      style: m.style === nothing ? "" : String(m.style),
      urgent,
      alert: urgent ? getComputedStyle(this.d).getPropertyValue("--af-alert") : "",
      night: this.d.night,
      calm: this.d.still || this.d.eink,
      art: this.picture(ev),
    };
  }

  /** Moment erscheinen lassen: Ereignis vor design.moments; nichts gesetzt (oder E-Ink/still) = wie bisher */
  entrance(ev: EventConfig): { cls: string; style: string | typeof nothing } {
    const g = this.d.config?.design.moments;
    const enter = ev.enter ?? g?.enter;
    const inS = ev.enter_duration ?? g?.duration;
    const outS = ev.exit_duration ?? g?.exit;
    if (this.d.still || this.d.eink) return { cls: "", style: nothing };
    // nichts gewählt: wie der Stil (Fallblatt klappt, Röhre glimmt …) · „flott“: das schnelle Erscheinen von früher
    const kind = enter === "quick" ? undefined : enter === undefined ? `t-${themeMoment(this.d.theme)}` : enter;
    if (!kind && outS === undefined) return { cls: "", style: nothing };
    const style = [inS === undefined ? "" : `--m-in:${inS}s`, outS === undefined ? "" : `--m-out:${outS}s`].filter(Boolean).join(";");
    return { cls: ` m-in${kind ? ` m-${kind}` : ""}`, style: style || nothing };
  }

  /** Über einem großen Kamerabild gilt die dunkle Fassung des Stils – wie auf Fotoseiten */
  onCamera(style: string | typeof nothing): string | typeof nothing {
    const colors = this.d.getAttribute("mode") === "light" ? onPhotoVars(this.d.theme, (name) => !!this.d.style.getPropertyValue(name) && !this.d.hostLook.dyed.has(name), this.d.hostLook.colorSource("dark")) : "";
    return `${colors}${style === nothing ? "" : String(style)}` || nothing;
  }

  private timer(o: Overlay, color: string) {
    return keyed(o.seq, html`<div class="timer"><i style="background:${color};animation-duration:${o.secs}s"></i></div>`);
  }

  /** An der Tür antworten: Schnellantworten und eigene Knöpfe */
  answers(ev: EventConfig) {
    const replies = ev.reply_select ? ((this.d.hass?.states[ev.reply_select]?.attributes.options as string[] | undefined) ?? []).slice(0, 6) : [];
    const own = ev.answers ?? [];
    if ((!replies.length && !own.length) || this.d.viewOnly || this.d.locked || this.d.kids || (this.d.guest && ev.guest_answers === false)) return nothing;
    return html`<div class="answers">
      ${replies.map((o) => html`<button data-reply=${o}>${anyIcon("mdi:message-reply-text-outline")}<span>${o}</span></button>`)}
      ${own.map((a, i) => html`<button data-answer=${i}>${a.icon ? anyIcon(a.icon) : nothing}<span>${a.name ?? a.title ?? t("Aktion")}</span></button>`)}
    </div>`;
  }

  private closedTitle(o: Overlay): string | undefined {
    const say = MOTIFS[this.motif(o.ev) ?? ""]?.open;
    return o.closed && say ? t(say) : undefined;
  }

  effect() {
    const e = this.d.effect;
    if (!e) return nothing;
    const title = e.ev.title ?? "";
    const m = this.entrance(e.ev);
    if (title && this.lookFor(e.ev) !== "classic") {
      const kind = e.ev.effect ?? "confetti";
      const calm = this.d.still || this.d.eink;
      const text = this.d.eventText(e.ev);
      const now = fmtTime(e.at);
      return stage({
        ...this.stageBase(e.ev, m, "effect"),
        key: `fx${e.seq}`,
        eyebrow: text ? html`<span>${e.ev.where || t("Heute")}</span>` : html`<span>${t("Heute")}</span><span class="num">${now}</span>`,
        title,
        sub: text || e.ev.where,
        bits: calm ? undefined : kind === "confetti" ? paperBits(this.d.theme) : html`<af-ambient .type=${kind} .strength=${1} .speed=${"slow"}></af-ambient>`,
        click: () => ((this.d.effect = undefined), this.d.requestUpdate()),
      });
    }
    return html`<div class="effect ${title ? "titled" : ""}${m.cls}" style=${m.style} @click=${() => ((this.d.effect = undefined), this.d.requestUpdate())}>
      <af-ambient .type=${e.ev.effect ?? "confetti"} .strength=${3} .speed=${"normal"}></af-ambient>
      ${title ? html`<div class="effect-title display">${title}${e.ev.where ? html`<small>${e.ev.where}</small>` : nothing}</div>` : nothing}
    </div>`;
  }

  alarm() {
    const a = this.d.alarm;
    if (!a) return nothing;
    const m = this.entrance(a.ev);
    if (this.lookFor(a.ev) !== "classic") return this.alarmStage(a, m);
    return html`<div class="ov alarm${a.ev.camera ? " onphoto" : ""}${m.cls}" style=${a.ev.camera ? this.onCamera(m.style) : m.style}>
      ${a.ev.camera
        ? html`<af-camera-view .hass=${this.d.hass} .entity=${a.ev.camera} .fallback=${"shared"} .poster=${this.d.camPoster.get(a.ev.id) ?? ""} .osd=${`DEMO · ${a.ev.where.toUpperCase()}`}></af-camera-view>
            ${a.hd ? html`<af-camera-view class="hd" .hass=${this.d.hass} .entity=${a.ev.camera_hd} .fallback=${"retry"} .poster=${""}></af-camera-view>` : nothing}
            <div class="shade"></div>
            <div class="live"><i></i>${t("Live")}${a.ev.where ? ` · ${a.ev.where}` : ""}</div>`
        : html`<div class="plain"></div>`}
      <div class="msg">
        <div class="bell">${icon(a.ev.icon ?? "bell")}</div>
        <div><h1 class="display">${a.ev.title}</h1><p class="num">${[a.ev.where, fmtTime(a.at)].filter(Boolean).join(" · ")}</p>${this.answers(a.ev)}</div>
      </div>
      ${!this.d.viewOnly && a.ev.camera && a.ev.camera_hd && a.ev.camera_hd !== a.ev.camera ? html`<button class="ahd" aria-pressed=${a.hd ? "true" : "false"} aria-label=${t("Kamera in groß")}>HD</button>` : nothing}
      ${!this.d.viewOnly ? html`<button class="aclose">${icon("close")}<span>${t("Schließen")}</span></button>` : nothing}
      ${this.timer(a, "var(--af-accent)")}
    </div>`;
  }

  /** Klingel und Dringendes im neuen Auftritt */
  private alarmStage(a: Overlay, m: ReturnType<typeof this.entrance>) {
    const ev = a.ev;
    const base = this.stageBase(ev, m, "ov alarm");
    const text = this.d.eventText(ev);
    const replies = ev.reply_select ? ((this.d.hass?.states[ev.reply_select]?.attributes.options as string[] | undefined) ?? []).slice(0, 6) : [];
    const own = ev.answers ?? [];
    const may = !this.d.viewOnly && !this.d.locked && !this.d.kids && (!this.d.guest || ev.guest_answers !== false);
    const hd = ev.camera && ev.camera_hd && ev.camera_hd !== ev.camera;
    const answers = may ? [...replies.map((o) => html`<button class="db" data-reply=${o}>${o}</button>`), ...own.map((x, i) => html`<button class="db" data-answer=${i}>${x.icon ? anyIcon(x.icon) : nothing}<span>${x.name ?? x.title ?? t("Aktion")}</span></button>`)] : [];
    return stage({
      ...base,
      cls: `${base.cls}${ev.camera ? " onphoto" : ""}`,
      style: ev.camera ? String(this.onCamera(m.style) === nothing ? "" : this.onCamera(m.style)) : base.style,
      key: `al${ev.id}${+a.at}`,
      done: a.closed,
      eyebrow: html`${ev.where ? html`<span>${ev.where}</span>` : nothing}<span class="num">${fmtTime(a.at)}</span>`,
      title: this.closedTitle(a) ?? ev.title,
      sub: a.closed ? "" : text,
      camera: ev.camera
        ? html`<af-camera-view .hass=${this.d.hass} .entity=${ev.camera} .fallback=${"shared"} .poster=${this.d.camPoster.get(ev.id) ?? ""} .osd=${`DEMO · ${ev.where.toUpperCase()}`}></af-camera-view>
            ${a.hd ? html`<af-camera-view class="hd" .hass=${this.d.hass} .entity=${ev.camera_hd} .fallback=${"retry"} .poster=${""}></af-camera-view>` : nothing}`
        : undefined,
      actions:
        a.closed || (this.d.viewOnly && !answers.length)
          ? undefined
          : html`${answers}${!this.d.viewOnly && hd ? html`<button class="db" data-ahd="1" aria-pressed=${a.hd ? "true" : "false"} aria-label=${t("Kamera in groß")}>HD</button>` : nothing}
              ${!this.d.viewOnly ? html`<button class="db p" data-aclose="1">${base.urgent ? t("Verstanden") : t("Ausblenden")}</button>` : nothing}`,
    });
  }

  notice() {
    const n = this.d.notice;
    if (!n) return nothing;
    const look = this.lookFor(n.ev);
    if (look === "stage" || look === "edge" || look === "urgent") return this.noticeStage(n, look);
    const stats: [string, string][] = [];
    if (n.duration && n.duration > 60e3) stats.push([t("Dauer"), duration(n.duration)]);
    if (n.cost != null) stats.push([t("Kosten"), `${fmt(n.cost, 2)} €`]);
    const m = this.entrance(n.ev);
    const sub = this.d.eventText(n.ev) || [n.ev.where, (n.ev.kind === "info" && n.ev.from ? t("fertig um {time}", { time: fmtTime(n.at) }) : t("seit {time}", { time: fmtTime(n.at) }))].filter(Boolean).join(" · ");
    const statsHtml = stats.length ? html`<div class="stats">${stats.map(([k, v]) => html`<div><div class="k">${k}</div><div class="val display num">${v}</div></div>`)}</div>` : nothing;
    const more = n.earlier ?? [];
    const stackHtml = more.length
      ? html`<ul class="stack" aria-label=${t("Außerdem")}>
          ${more.map((x) => html`<li>${icon(x.ev.icon ?? "info")}<span>${[x.ev.title, x.ev.where].filter(Boolean).join(" · ")}</span><time class="num">${fmtTime(x.at)}</time></li>`)}
        </ul>`
      : nothing;
    const later =
      n.ev.later !== false
        ? html`<div class="later" role="group" aria-label=${t("Später erinnern")}>
            ${this.d.laterChoices().map(([id, label]) => html`<button class="lbtn" data-later=${id}>${label}</button>`)}
          </div>`
        : nothing;
    const own = this.d.noticeActions(n.ev);
    const done = !this.d.viewOnly
      ? html`${own.length
            ? html`<div class="do">
                ${own.map((a, i) => html`<button class="pill" data-do=${i} data-ev=${n.ev.id}>${a.icon ? anyIcon(a.icon) : nothing}<span>${a.name || a.title || t("Aktion")}</span></button>`)}
                <button class="pill plain" data-done="1">${t("Erledigt")}</button>
              </div>`
            : html`<button class="pill" data-done="1">${t("Erledigt")}</button>`}
          ${later}
          ${n.ev.reminder === "off" || this.d.display?.reminders === false ? nothing : html`<div class="fine">${t("Ohne „Erledigt“ bleibt oben rechts eine kleine Erinnerung.")}</div>`}`
      : nothing;
    // Schlagzeile: Titel über die ganze Seite – Größe nach Länge, höchstens drei Zeilen (430/n), Fläche (66/√n)
    if (n.ev.info_layout === "headline") {
      const len = Math.max(4, (n.ev.title ?? "").length);
      const art = this.picture(n.ev);
      return html`<div class="ov notice headline${art ? " pic" : ""}${this.d.still || this.d.eink ? " calm" : ""}${m.cls}" style=${m.style}>
        ${art ? html`<div class="hart">${art}</div>` : nothing}
        <div class="hl" style="--hl-fs:${Math.min(430 / len, 66 / Math.sqrt(len)).toFixed(2)}cqw;--hl-word:${Math.max(...(n.ev.title ?? "").split(/[\s-]+/).map((x) => x.length), 1)}">
          <h2 class="display" lang=${lang()}>${n.ev.title}</h2>
          <div class="sub">${sub}</div>
          ${statsHtml}${stackHtml}${done}
        </div>
      </div>`;
    }
    return html`<div class="ov notice${m.cls}" style=${m.style}>
      <div class="box ${more.length ? `stacked s${Math.min(2, more.length)}` : ""}">
        ${n.ev.image ? html`<img class="pic" src=${this.imageSrc(n.ev.image)} alt="" />` : html`<div class="icw">${icon(n.ev.icon ?? "info")}${more.length ? html`<span class="more num">+${more.length}</span>` : nothing}</div>`}
        <h2 class="display">${n.ev.title}</h2>
        <div class="sub">${sub}</div>
        ${statsHtml}${stackHtml}${done}
      </div>
    </div>`;
  }

  /** Hinweis im neuen Auftritt: groß mit Zeichnung, oder leise als Karte am Rand */
  private noticeStage(n: NoticeOverlay, look: string) {
    const ev = n.ev;
    const m = this.entrance(ev);
    const base = this.stageBase(ev, m, "ov notice");
    const run = [
      n.duration && n.duration > 60e3 ? t("{time} gelaufen", { time: duration(n.duration) }) : "",
      n.cost != null ? `${fmt(n.cost, 2)} €` : "",
    ].filter(Boolean).join(", ");
    const text = this.d.eventText(ev);
    const eyebrow = html`${ev.where ? html`<span>${ev.where}</span>` : nothing}<span class="num">${fmtTime(n.at)}</span>`;
    const title = this.closedTitle(n) ?? ev.title;
    const sub = n.closed ? "" : [text, run].filter(Boolean).join(" · ");
    const own = this.d.noticeActions(ev);
    const actions = n.closed
      ? undefined
      : n.wait
        ? html`<div class="dnote" role="status">${t("Einen Moment …")}</div>`
        : this.d.viewOnly
          ? undefined
          : n.later
            ? html`${this.d.laterChoices().map(([id, label]) => html`<button class="db" data-later=${id}>${label}</button>`)}<button class="db q" data-done="1">${t("Erledigt")}</button>`
            : html`${own.map((a, i) => html`<button class="db ${i ? "" : "p"}" data-do=${i} data-ev=${ev.id}>${a.icon ? anyIcon(a.icon) : nothing}<span>${a.name || a.title || t("Aktion")}</span></button>`)}
                <button class="db ${own.length ? "" : "p"}" data-done="1">${look === "urgent" ? t("Verstanden") : t("Erledigt")}</button>
                ${ev.later !== false && look !== "urgent" ? html`<button class="db q" data-more="1" aria-label=${t("Später erinnern")}>${t("Später")}</button>` : nothing}`;
    const failed = n.failed && !n.closed ? html`<div class="dsub d3">${t("Es tut sich nichts. Bitte dort nachsehen.")}</div>` : nothing;
    const key = `no${ev.id}${+n.at}`;
    if (look === "edge")
      return keyed(
        key,
        html`<div class="medge ${n.closed ? "done" : ""} ${base.calm ? "calm" : ""}" role="status">
          <div class="dart">${base.art}</div>
          <div><div class="eye">${eyebrow}</div><h2 class="display">${title}</h2>${sub ? html`<div class="dsub">${sub}</div>` : nothing}${failed}</div>
          ${actions ? html`<div class="dacts">${actions}</div>` : nothing}
        </div>`,
      );
    const more = n.earlier ?? [];
    const rows = more.length
      ? html`<ul class="dmore d3" aria-label=${t("Außerdem")}>
          ${more.slice(0, 3).map((x) => html`<li>${icon(x.ev.icon ?? "info")}<span>${[x.ev.title, x.ev.where].filter(Boolean).join(" · ")}</span></li>`)}
          ${more.length > 3 ? html`<li><span>${t("und {n} weitere", { n: more.length - 3 })}</span></li>` : nothing}
        </ul>`
      : nothing;
    return stage({ ...base, key, done: n.closed, eyebrow, title, sub, extra: html`${failed}${rows}`, actions });
  }

  pip() {
    const p = this.d.pip;
    if (!p) return nothing;
    const ev = p.ev;
    // Ohne eigene Beschreibung nicht doppelt sagen, was schon im Titel steht („Bewegung an der Haustür“)
    const quote = p.text !== t("Bewegung erkannt") ? `„${p.text}“` : /beweg|motion|mouvement/i.test(ev.title) ? (ev.title.includes(ev.where) ? "" : ev.where) : p.text;
    const quoteHtml = quote ? html`<div class="q">${quote}</div>` : nothing;
    // Fernseher & Co. (nicht bedienbar): keine Knöpfe, die niemand antippen kann
    const snooze =
      ev.pip_snooze === false || this.d.viewOnly
        ? nothing
        : html`<div class="snz">
            <button data-snooze="30">${t("30 min ausblenden")}</button>
            <button data-snooze="60">${t("1 h ausblenden")}</button>
          </div>`;
    // Ein Kamera-Element für Bild-im-Bild und Vollbild: Antippen vergrößert, ohne den Stream neu aufzubauen
    const video = ev.pip_layout === "video";
    const look = p.full ? "camfull" : ["pip", `pos-${ev.pip_position ?? "bottom-right"}`, ev.pip_size ? `size-${ev.pip_size}` : "", video ? "lay-video" : "", p.also ? "two" : ""].join(" ");
    const cams = p.also ? [ev, p.also] : [ev];
    const m = this.entrance(ev);
    return html`<div class=${`${look}${p.full && p.also ? " two" : ""}${m.cls}`} style=${p.full ? this.onCamera(m.style) : m.style}>
      <div class=${p.also ? "v two" : "v"}>
        ${cams.map((c) => html`<div class="cam"><af-camera-view ?contain=${p.full} .hass=${this.d.hass} .entity=${(p.full && c.camera_hd) || c.camera} .poster=${this.d.camPoster.get(c.id) ?? ""} .osd=${`DEMO · ${c.title.toUpperCase()}`}></af-camera-view>${p.full && p.also ? html`<div class="cn">${c.title}</div>` : nothing}</div>`)}
        ${p.full ? nothing : html`<div class="live small"><i></i>${t("Live")}</div>`}
        ${!p.full && video ? html`<div class="vt">${icon(ev.icon ?? "cam")}<span>${ev.title}</span><span class="tm num">${fmtTime(p.at)}</span></div>` : nothing}
      </div>
      ${p.full
        ? html`<div class="cf-top">
              <div class="live small"><i></i>${t("Live")}</div>
              <div class="cf-t">${icon(ev.icon ?? "cam")}${p.also ? nothing : html`<span>${ev.title}</span>`}<span class="tm num">${[p.also ? "" : ev.where, fmtTime(p.at)].filter(Boolean).join(" · ")}</span></div>
              ${this.d.viewOnly ? nothing : html`<div class="cf-x" title=${t("Schließen")}>✕</div>`}
            </div>
            <div class="cf-bottom">${quoteHtml}${snooze}${!this.d.viewOnly ? html`<div class="hint">${t("Tippen zum Schließen")}</div>` : nothing}</div>`
        : video
          ? ev.pip_snooze === false
            ? nothing
            : html`<div class="m">${snooze}</div>`
          : html`<div class="m">
              <div class="r">${icon(ev.icon ?? "cam")}<span>${cams.map((c) => c.title).join(" · ")}</span><span class="tm num">${fmtTime(p.at)}</span></div>
              ${quoteHtml}
              ${snooze}
            </div>`}
      ${!p.full || p.secs ? this.timer(p, "var(--af-accent)") : nothing}
    </div>`;
  }

  /**
   * Erinnerungen oben rechts. Ab `reminders_stack` (Standard 3, 0 = nie) liegen sie als Stapel mit Zahl übereinander –
   * wie Mitteilungen bei iOS; Antippen klappt ihn auf (nach 20 s wieder zu), dort auch „Alle entfernen“.
   */
  chips() {
    if (!this.d.chips.length || this.d.alarm) return nothing;
    const chip = (c: Chip) => html`<div class="chip" data-id=${c.id}>${icon(c.icon)}<span>${c.text}</span><span class="faint num">${fmtTime(c.at)}</span></div>`;
    const limit = this.d.display?.reminders_stack ?? 3;
    const newest = [...this.d.chips].reverse();
    if (!limit || this.d.chips.length < limit) return html`<div class="chips">${repeat(this.d.chips, (c) => c.id, chip)}</div>`;
    if (!this.d.chipsOpen) {
      return html`<div class="chips stack" data-open="1">
        ${chip(newest[0])}
        <span class="layer l1"></span><span class="layer l2"></span>
        <span class="count num">${this.d.chips.length}</span>
      </div>`;
    }
    return html`<div class="chips open">
      ${repeat(newest, (c) => c.id, chip)}
      <div class="chip clear" data-clear="1">${icon("close")}<span>${t("Alle entfernen")}</span></div>
      ${this.d.display?.history === false ? nothing : html`<div class="chip clear" data-history="1">${icon("bell")}<span>${t("Mitteilungen")}</span></div>`}
    </div>`;
  }
}
