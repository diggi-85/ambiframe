// „Schrift atmet mit dem Tag“ (design.type_breathe): Strichstärke der Titelschrift wandert sanft mit der Uhrzeit
import { FONTS } from "./fonts";

/**
 * Verschiebung der Strichstärke um den Wert des Stils: +amp um 9 Uhr, −amp um 21 Uhr, dazwischen als Kosinus.
 * Auf 5 Minuten gerastert und ganzzahlig – ein Schritt ist höchstens ~1 Gewichtseinheit, also nie sichtbar.
 */
export const weightShift = (date: Date, amp = 40): number => {
  const min = Math.floor((date.getHours() * 60 + date.getMinutes()) / 5) * 5;
  return Math.round(amp * Math.cos((2 * Math.PI * (min / 60 - 9)) / 24)) || 0;
};

/** Hat die erste Schrift des Stapels („"Ambiframe Fraunces", …“) eine wght-Achse? Statische Schriften würden springen oder künstlich fett. */
export const variableWeight = (stack?: string): boolean => {
  const m = /^"Ambiframe ([^"]+)"/.exec(stack ?? "");
  return !!m && FONTS.some((f) => f.name.replace(/ \(.*\)$/, "") === m[1] && f.weight.includes(" "));
};
