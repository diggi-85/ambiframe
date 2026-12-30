// QR-Code als SVG – für WLAN-Zugang und „auf dem Handy weiterlesen“
import qrcode from "qrcode-generator";
import { svg, type SVGTemplateResult } from "lit";

export const qrSvg = (data: string): SVGTemplateResult => {
  const qr = qrcode(0, "M");
  qr.addData(data, "Byte");
  qr.make();
  const n = qr.getModuleCount();
  let path = "";
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) path += `M${c} ${r}h1v1h-1z`;
  return svg`<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" aria-label="QR-Code"><path d=${path} fill="#000"/></svg>`;
};
