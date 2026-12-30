/** Gemeinsame Bauteile der großen Blätter zum Eintragen (Kalender, Essensplan, Sterne): Tasten, Eingabefeld, Auswahlknöpfe */
import { css } from "lit";

export const sheetStyles = css`
  :host {
    display: block;
    flex: 1;
    min-height: 0;
    cursor: default;
  }
  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    min-width: 60px;
    min-height: 60px;
    padding: 0;
    box-sizing: border-box;
    font: inherit;
    font-size: calc(20px * var(--af-fs, 1));
    color: var(--af-ink);
    background: color-mix(in srgb, var(--af-ink) 7%, var(--af-bg));
    border: 1px solid var(--af-line);
    border-radius: min(var(--af-btn-radius, 18px), 18px);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  button svg {
    width: 26px;
    height: 26px;
  }
  button:active {
    background: color-mix(in srgb, var(--af-accent) 26%, var(--af-bg));
  }
  button:focus-visible {
    outline: 3px solid var(--af-accent);
    outline-offset: 2px;
  }
  button.main {
    border-color: var(--af-accent);
    background: color-mix(in srgb, var(--af-accent) 30%, var(--af-bg));
  }
  button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  h3 {
    margin: 0;
    min-height: 60px;
    font-family: var(--af-display, var(--af-sans));
    font-size: calc(30px * var(--af-fs, 1));
    font-weight: var(--af-display-weight, 400);
    line-height: 1.15;
  }
  label {
    font-size: calc(20px * var(--af-fs, 1));
    color: var(--af-ink-2);
  }
  input {
    width: 100%;
    min-height: 68px;
    box-sizing: border-box;
    padding: 0 20px;
    font: inherit;
    font-size: calc(28px * var(--af-fs, 1));
    color: var(--af-ink);
    caret-color: var(--af-accent);
    background: color-mix(in srgb, var(--af-ink) 5%, var(--af-bg));
    border: 2px solid var(--af-accent);
    border-radius: min(var(--af-btn-radius, 16px), 16px);
    outline: none;
    user-select: text;
    -webkit-user-select: text;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .chip {
    min-width: 0;
    min-height: 50px;
    padding: 0 16px;
    font-size: calc(18px * var(--af-fs, 1));
    border-radius: min(var(--af-btn-radius, 12px), 12px);
  }
  .chip.on {
    border-color: var(--af-accent);
    background: color-mix(in srgb, var(--af-accent) 30%, var(--af-bg));
  }
  .ideas {
    align-content: flex-start;
    height: 50px;
    overflow: hidden;
  }
  :host(:not([portrait])) .ideas {
    flex: 1;
    min-height: 50px;
  }
  .ideas .chip {
    display: block;
    max-width: 100%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    line-height: 48px;
  }
  af-keys {
    margin-top: auto;
  }
`;
