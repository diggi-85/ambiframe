/** Reihenfolge der Seiten: unter „Alle Displays“ gilt sie für die gemeinsame Liste und für jede Wiedergabeliste */
import type { AmbiframeConfig, DisplayConfig } from "../types";

/** Seiten, die ein Display genau einmal zeigt. Was öfter kommt (Fotos zwischen anderen Seiten), hat keinen einen Platz in der Reihenfolge. */
const once = (d: DisplayConfig): string[] => {
  const ids = d.playlist.map((e) => e.page);
  return ids.filter((id) => ids.indexOf(id) === ids.lastIndexOf(id));
};

/** Was in `order` steht, in diese Reihenfolge bringen; alles andere behält seinen Platz */
const arrange = <T>(list: T[], id: (x: T) => string, order: string[]): T[] => {
  const sorted = order.map((o) => list.find((x) => id(x) === o)).filter((x) => x !== undefined);
  return list.map((x) => (order.includes(id(x)) ? sorted.shift()! : x));
};

/** Displays, die ihre Seiten anders sortiert zeigen als die gemeinsame Liste */
export const otherOrder = (c: AmbiframeConfig): DisplayConfig[] =>
  c.displays.filter((d) => {
    const own = once(d).filter((id) => c.pages.some((p) => p.id === id));
    return c.pages.filter((p) => own.includes(p.id)).map((p) => p.id).join() !== own.join();
  });

/** Alle Displays gleich sortieren: wie dieses Display, ohne Angabe wie die gemeinsame Liste */
export const alignOrder = (c: AmbiframeConfig, like?: string): void => {
  const d = c.displays.find((x) => x.id === like);
  if (d) c.pages = arrange(c.pages, (p) => p.id, [...new Set(d.playlist.map((e) => e.page))]);
  for (const x of c.displays) {
    const own = once(x);
    x.playlist = arrange(x.playlist, (e) => e.page, c.pages.map((p) => p.id).filter((id) => own.includes(id)));
  }
};

/** Eine Seite in der gemeinsamen Liste verschieben und auf jedem Display, das sie zeigt, neben dieselbe Nachbarin. Sonst rückt nichts um. */
export const movePage = (c: AmbiframeConfig, from: number, to: number): boolean => {
  if (![from, to].every((i) => Number.isInteger(i) && c.pages[i]) || from === to) return false;
  const id = c.pages[from].id;
  c.pages.splice(to, 0, ...c.pages.splice(from, 1));
  const ids = c.pages.map((p) => p.id);
  for (const { playlist, ...d } of c.displays) {
    const place = (page: string) => playlist.findIndex((e) => e.page === page);
    if (place(id) < 0) continue;
    const [entry] = playlist.splice(place(id), 1);
    const own = once({ ...d, playlist });
    const before = ids.slice(0, to).reverse().find((x) => own.includes(x));
    const after = ids.slice(to + 1).find((x) => own.includes(x));
    playlist.splice(to === 0 ? 0 : to === ids.length - 1 ? playlist.length : before ? place(before) + 1 : after ? place(after) : playlist.length, 0, entry);
  }
  return true;
};
