// Schlagzeile: eine Aussage riesig, eine kleine Zeile darunter – Text oder Vorlage, Größe passt sich der Kachel an
import { css, html, nothing, type PropertyValues } from "lit";
import { lang } from "../i18n";
import { anyIcon } from "../icons";
import { alignStyles, widgetStyles } from "../styles";
import { TemplateWatch } from "../template";
import { AfWidget, define } from "./base";

/**
 * Optionen: text, subtitle (beide dürfen Jinja enthalten), icon, size (huge = riesig, sonst groß), accent (Schlagzeile
 * in der Akzentfarbe). Ausrichtung über die allgemeinen Felder align/valign.
 */
class AfHeadline extends AfWidget {
  static styles = [
    widgetStyles,
    alignStyles,
    css`
      :host {
        overflow: hidden;
        gap: 0.4em;
      }
      .hl {
        margin: 0;
        line-height: 1;
        font-size: 64px;
        hyphens: auto;
        -webkit-hyphens: auto;
        overflow-wrap: break-word;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
        max-width: 100%;
        /* nicht stauchen lassen – sonst läuft die Kachel nie über und die Einpassung merkt nichts */
        flex-shrink: 0;
      }
      .hl.accent {
        color: var(--af-accent-text);
      }
      .ic {
        color: var(--af-accent);
        font-size: calc(36px * var(--af-fs, 1));
      }
      .sub {
        font-size: calc(22px * var(--af-fs, 1));
        line-height: 1.3;
        color: var(--af-ink-2);
      }
      .wait {
        opacity: 0.35;
      }
    `,
  ];

  private head = new TemplateWatch(this);
  private sub = new TemplateWatch(this);

  protected willUpdate(): void {
    this.head.set(this.hass, this.options.text);
    this.sub.set(this.hass, this.options.subtitle);
  }

  /** Erst die Schlagzeile einpassen, dann darf die allgemeine Einpassung (fitToBox) den Rest prüfen */
  protected updated(changed: PropertyValues): void {
    this.fit();
    super.updated(changed);
  }

  /** Größte Schrift, bei der die Schlagzeile in höchstens drei Zeilen und mit Untertitel in die Kachel passt */
  private fit(): void {
    const h = this.renderRoot.querySelector<HTMLElement>(".hl");
    const H = this.clientHeight;
    if (!h || !H) return;
    let fs = Math.min(H * (this.options.size === "huge" ? 0.9 : 0.5), this.clientWidth * 0.4);
    const over = () => this.scrollHeight > H + 2 || h.scrollHeight > fs * 3.1 || h.scrollWidth > h.clientWidth + 2;
    for (let i = 0; i < 40; i++) {
      h.style.fontSize = `${fs}px`;
      if (!over() || fs < 14) return;
      fs *= 0.92;
    }
  }

  render() {
    const o = this.options;
    const text = this.head.text(o.text);
    const sub = this.sub.text(o.subtitle);
    return html`${o.icon ? html`<div class="ic">${anyIcon(o.icon)}</div>` : nothing}
      <h2 class="hl display ${o.accent ? "accent" : ""} ${text === undefined ? "wait" : ""}" lang=${lang()}>${text ?? "…"}</h2>
      ${sub ? html`<div class="sub">${sub}</div>` : nothing}`;
  }
}

define("af-headline", AfHeadline);
