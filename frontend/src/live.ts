// Live-Abos, die einen Neustart von HA überstehen. Die HA-Verbindung erneuert ein Abo nach dem Wiederverbinden genau
// einmal – ist der zuständige Teil von HA dann noch nicht geladen, kommt nie wieder etwas. Deshalb erneuern wir selbst.
import type { Hass } from "./types";

/** Abstand der Versuche, solange HA das Abo ablehnt */
export const LIVE_RETRY_MS = 30e3;

type Unsub = (() => unknown) | undefined | void;

/** Abonnieren, bis die Rückgabe aufgerufen wird. onError meldet jeden abgelehnten Versuch. */
export const keepLive = <T>(hass: Hass, cb: (msg: T) => void, msg: Record<string, unknown>, onError?: (err: { code?: string; message?: string }) => void): (() => void) => {
  const conn = hass.connection;
  let run = 0;
  let unsub: Unsub;
  let timer: number | undefined;
  const close = (u: Unsub): void => void Promise.resolve(u?.()).catch(() => undefined);
  const open = (): void => {
    clearTimeout(timer);
    // Nach dem Wiederverbinden zählt HA die Abos neu: das alte nie abbestellen, seine Nummer gehört dann einem anderen
    unsub = undefined;
    const mine = ++run;
    Promise.resolve(conn.subscribeMessage<T>((m) => void (mine === run && cb(m)), msg, { resubscribe: false })).then(
      (u) => (mine === run ? (unsub = u) : close(u)),
      (err) => {
        if (mine !== run) return;
        timer = window.setTimeout(open, LIVE_RETRY_MS);
        onError?.(err ?? {});
      },
    );
  };
  open();
  conn.addEventListener?.("ready", open);
  return () => {
    run++;
    clearTimeout(timer);
    conn.removeEventListener?.("ready", open);
    close(unsub);
    unsub = undefined;
  };
};
