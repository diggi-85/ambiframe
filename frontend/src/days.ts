// Rechnen mit Kalendertagen – eigene Datei, weil auch holidays.ts sie braucht (util.ts lädt holidays.ts)
export const startOfDay = (d: Date): Date => {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
};
export const dayDiff = (d: Date, from = new Date()): number => Math.round((startOfDay(d).getTime() - startOfDay(from).getTime()) / 864e5);
