// Aussehen der Assistenten „Neue Seite“ und „Neuer Moment“: aussuchen, dann anpassen
import { css } from "lit";

export const pickCss = css`
  :host {
    display: contents;
    --acc: var(--s-acc, var(--primary-color, #ee9a1f));
    --line: var(--divider-color, rgba(127, 127, 127, 0.25));
    --mute: var(--secondary-text-color, #9aa1ab);
    color: var(--primary-text-color, #eee);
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
    height: min(820px, calc(100dvh - 32px));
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
    border-bottom: 1px solid var(--line);
  }
  header .muted {
    flex: 1;
    margin: 0;
  }
  footer {
    border-top: 1px solid var(--line);
  }
  .grow {
    flex: 1;
  }
  main {
    scrollbar-width: thin;
    scrollbar-color: color-mix(in srgb, currentColor 30%, transparent) transparent;
    flex: 1;
    min-height: 0;
    overflow: auto;
    padding: 20px 24px 28px;
  }
  h2 {
    margin: 0 0 6px;
    font-size: 22px;
    font-weight: 600;
    text-wrap: balance;
  }
  h2:focus {
    outline: none;
  }
  h3 {
    margin: 26px 0 8px;
    font-size: 15px;
    font-weight: 600;
  }
  .muted {
    margin: 0 0 10px;
    color: var(--mute);
    font-size: 14px;
    line-height: 1.45;
  }
  button,
  input[type="text"],
  input[type="search"] {
    font: inherit;
    color: inherit;
    background: var(--primary-background-color, #0f1114);
    border: 1px solid var(--line);
    border-radius: 10px;
    padding: 9px 14px;
    min-height: 44px;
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
  :is(button, input):focus-visible,
  .chip:has(input:focus-visible) {
    outline: 2px solid var(--s-acc-ink, var(--acc));
    outline-offset: 2px;
  }
  .ic {
    width: 20px;
    height: 20px;
    flex: none;
  }
  .find {
    width: min(420px, 100%);
    margin-top: 8px;
  }
  .cards {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
    gap: 10px;
  }
  .card {
    display: grid;
    grid-template-columns: 84px 1fr;
    gap: 14px;
    align-items: center;
    padding: 10px 14px 10px 10px;
    text-align: left;
    border-radius: 12px;
  }
  .live {
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  }
  .live .card {
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: 10px;
    padding: 10px 10px 14px;
  }
  .live .preview {
    margin: 0;
    border-radius: 8px;
  }
  .live .txt {
    padding: 0 4px;
  }
  .card:hover {
    border-color: color-mix(in srgb, currentColor 32%, transparent);
  }
  .pic {
    position: relative;
    display: grid;
  }
  .pic .thumb {
    width: 84px;
    height: 56px;
    border-radius: 8px;
  }
  .pic .thumb rect {
    fill: color-mix(in srgb, var(--acc) 22%, transparent);
  }
  .pic i {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    font-size: 24px;
  }
  .pic i .ic {
    width: 24px;
    height: 24px;
  }
  .txt {
    display: grid;
    gap: 2px;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .txt b {
    font-size: 15px;
    font-weight: 600;
  }
  .txt span {
    color: var(--mute);
    font-size: 13px;
    line-height: 1.35;
  }
  .lack .pic {
    opacity: 0.45;
  }
  .adjust {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(320px, 1fr);
    gap: 28px;
    align-items: start;
  }
  .look {
    position: sticky;
    top: 0;
  }
  .preview {
    display: block;
    position: relative;
    aspect-ratio: 16 / 10;
    margin-bottom: 10px;
    border-radius: 12px;
    overflow: hidden;
    background: #000;
  }
  .preview.tall {
    aspect-ratio: 10 / 16;
    max-height: 60dvh;
    margin-inline: auto;
  }
  .preview af-display {
    position: absolute;
    inset: 0;
    pointer-events: none;
    transition-duration: 0.3s;
  }
  .lacking {
    display: flex;
    gap: 10px;
    margin: 14px 0 0;
    padding: 12px 14px;
    font-size: 14px;
    line-height: 1.4;
    border-radius: 10px;
    background: color-mix(in srgb, var(--warning-color, #ffb74d) 14%, transparent);
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 0 0 10px;
  }
  .chip {
    position: relative;
    display: flex;
    align-items: center;
    min-height: 40px;
    padding: 6px 16px;
    font-size: 14px;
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
  .chip:has(input:checked) {
    background: var(--acc);
    border-color: transparent;
    color: var(--s-on-acc, var(--text-primary-color, #000));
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
    .adjust {
      grid-template-columns: minmax(0, 1fr);
      gap: 16px;
    }
    .look {
      position: static;
    }
    .cards {
      grid-template-columns: minmax(0, 1fr);
    }
    .live {
      grid-template-columns: none;
      grid-auto-flow: column;
      grid-auto-columns: 72%;
      margin-inline: -16px;
      padding-inline: 16px;
      overflow-x: auto;
      scroll-snap-type: x proximity;
      scroll-padding: 16px;
    }
    .live .card {
      scroll-snap-align: start;
    }
    footer {
      flex-wrap: wrap;
    }
    footer .grow {
      display: none;
    }
    footer button {
      flex: 1 1 auto;
    }
  }
`;
