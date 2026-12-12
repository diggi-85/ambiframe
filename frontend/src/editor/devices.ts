// Gerätevorschau im Studio: gängige Wandgeräte mit ihrer Größe in CSS-Pixeln.
// approx = nicht vom Hersteller bestätigt; Android-Werte schwanken mit Anzeigegröße, Fully-Zoom und Leisten.

export interface PreviewDevice {
  id: string;
  name: string;
  w: number;
  h: number;
  approx?: boolean;
}

export const DEVICES: PreviewDevice[] = [
  { id: "ipad10", name: "iPad (10./11. Gen.)", w: 1180, h: 820, approx: true },
  { id: "ipadmini", name: "iPad mini", w: 1133, h: 744, approx: true },
  { id: "ipadpro11", name: "iPad Pro 11″", w: 1210, h: 834, approx: true },
  { id: "ipadpro13", name: "iPad Pro / Air 13″", w: 1376, h: 1032, approx: true },
  { id: "taba9plus", name: "Galaxy Tab A9+", w: 1280, h: 800, approx: true },
  { id: "taba9", name: "Galaxy Tab A9", w: 1005, h: 600, approx: true },
  { id: "tabs9fe", name: "Galaxy Tab S9 FE", w: 1152, h: 720, approx: true },
  { id: "firehd8", name: "Fire HD 8 / Lenovo M8", w: 962, h: 601, approx: true },
  { id: "firehd10", name: "Fire HD 10 / Lenovo M10", w: 1280, h: 800, approx: true },
  { id: "firemax11", name: "Fire Max 11", w: 1333, h: 800, approx: true },
  { id: "echoshow15", name: "Echo Show 15", w: 1920, h: 1080, approx: true },
  { id: "shellyxl", name: "Shelly Wall Display XL", w: 1280, h: 752 },
  { id: "shellyx2i", name: "Shelly Wall Display X2i", w: 720, h: 1440 },
  { id: "shellyx1i", name: "Shelly Wall Display X1i (4″)", w: 480, h: 480, approx: true },
  { id: "nspanel86", name: "SONOFF NSPanel Pro 86", w: 480, h: 480 },
  { id: "nspanel120", name: "SONOFF NSPanel Pro 120", w: 375, h: 667 },
  { id: "panel7", name: "7″-Wandpanel (1024×600)", w: 1024, h: 600, approx: true },
  { id: "rpi2", name: "Raspberry Pi Touch Display 2", w: 1280, h: 720 },
  { id: "tv", name: "Fernseher (Full HD)", w: 1920, h: 1080 },
];

/** Diese zeigt „Nebeneinander“ – von klein bis groß */
export const SIDE_BY_SIDE = ["nspanel86", "nspanel120", "shellyx2i", "taba9", "ipad10", "tv"];

/** Größe für die Ausrichtung des Displays: Hochkant-Display dreht ein Quergerät (und umgekehrt) */
export const deviceSize = (d: PreviewDevice, portrait: boolean): { w: number; h: number } =>
  d.w === d.h || (d.h > d.w) === portrait ? { w: d.w, h: d.h } : { w: d.h, h: d.w };
