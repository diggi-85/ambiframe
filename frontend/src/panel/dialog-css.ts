import { css } from "lit";
import { ref } from "lit/directives/ref.js";

/** Öffnet einen <dialog>, sobald er im Dokument steht – Fokus, Escape und Hintergrund regelt dann der Browser */
export const openModal = () =>
  ref((el) => {
    const d = el as HTMLDialogElement | undefined;
    if (d && !d.open) queueMicrotask(() => d.isConnected && !d.open && d.showModal?.());
  });

/** Dialoge des Studios: gleiche Karte, Kopf mit ×, Inhalt rollt, Knöpfe unten */
export const dialogCss = css`
  dialog {
    width: min(620px, calc(100vw - 24px));
    max-height: min(84vh, 860px);
    box-sizing: border-box;
    padding: 0;
    border: 1px solid var(--s-line);
    border-radius: 18px;
    background: var(--s-card);
    color: var(--s-ink);
    font-size: 14px;
    box-shadow: 0 24px 70px rgba(0, 0, 0, 0.45);
    overflow: hidden;
  }
  dialog[open] {
    display: flex;
    flex-direction: column;
  }
  dialog::backdrop {
    background: rgba(0, 0, 0, 0.45);
  }
  .dhead {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 18px 12px 12px 24px;
  }
  .dhead h2 {
    flex: 1;
    margin: 0;
    font-size: 20px;
    font-weight: 600;
  }
  .dbody {
    flex: 1;
    min-height: 0;
    overflow: auto;
    padding: 0 24px 16px;
  }
  .dbody p {
    margin: 0 0 14px;
    line-height: 1.5;
    color: var(--s-mute);
  }
  .dfoot {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 10px;
    padding: 14px 24px;
    border-top: 1px solid var(--s-line);
  }
  dialog button {
    font: inherit;
    min-height: 40px;
    padding: 8px 16px;
    border: 1px solid var(--s-line);
    border-radius: 10px;
    background: none;
    color: inherit;
    cursor: pointer;
  }
  dialog button.primary {
    border-color: var(--s-acc);
    background: var(--s-acc);
    color: var(--s-on-acc);
    font-weight: 600;
  }
  dialog button.danger {
    color: var(--s-bad);
  }
  dialog button.x {
    display: grid;
    place-items: center;
    min-width: 44px;
    min-height: 44px;
    padding: 0;
    border: 0;
  }
  dialog button.x .ic {
    width: 20px;
    height: 20px;
  }
  dialog button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  dialog :focus-visible {
    outline: 2px solid var(--s-acc);
    outline-offset: 2px;
  }
`;
