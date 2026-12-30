// Weitere Canvas-Effekte: Glühwürmchen, Blätter und Blüten für die Jahreszeiten-Stile, Anlässe (Konfetti, Feuerwerk, Herzen).
// Jeder Effekt hat einen Startzustand und eine Zeichenfunktion für ein Bild (~30 pro Sekunde).

export interface FxContext {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  /** Maßstab: Breite / 1280 */
  u: number;
  /** Zeit in ms und Schritt (1 ≈ 33 ms) */
  t: number;
  dt: number;
  /** Tempo (1 = langsam, 1.8 = normal) und Stärke 1–3 */
  k: number;
  strength: number;
  /** Farbe als „r,g,b“ (Schrift des Stils oder eigene Farbe) */
  rgb: string;
  rnd: () => number;
}

export interface Fx {
  /** Zustand anlegen; n = Anzahl je Stärke (kleiner in der Editor-Vorschau) */
  init: (c: FxContext, n: number) => unknown;
  draw: (c: FxContext, state: any) => void;
  /** Spuren lassen: das letzte Bild nur zum Teil löschen (Anteil je Bild) */
  trails?: number;
  counts: [number, number, number];
}

const TAU = Math.PI * 2;
const hsl = (h: number, s = 80, l = 60, a = 1) => `hsla(${h % 360},${s}%,${l}%,${a})`;

interface Mover {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  a: number;
  ph: number;
  rot: number;
  vr: number;
  hue: number;
}

const movers = (c: FxContext, n: number, f: () => Partial<Mover>): Mover[] =>
  Array.from({ length: n }, () => ({ x: c.rnd() * c.w, y: c.rnd() * c.h, vx: 0, vy: 0, r: 1, a: 1, ph: c.rnd() * TAU, rot: c.rnd() * TAU, vr: 0, hue: 0, ...f() }));

/** Was rausfliegt, kommt auf der anderen Seite wieder */
const wrap = (m: Mover, c: FxContext, pad = 30) => {
  if (m.x < -pad) m.x = c.w + pad;
  if (m.x > c.w + pad) m.x = -pad;
  if (m.y < -pad) m.y = c.h + pad;
  if (m.y > c.h + pad) m.y = -pad;
};

const LEAF_HUES = [28, 18, 38, 8, 45];

/** Blatt oder Blütenblatt: dreht und wendet sich beim Fallen */
const leaf = (c: FxContext, m: Mover, color: string, petal: boolean) => {
  const { ctx } = c;
  ctx.save();
  ctx.translate(m.x, m.y);
  ctx.rotate(m.rot);
  ctx.scale(1, Math.cos(m.rot * 1.7 + m.ph) * 0.8 + 0.2);
  ctx.fillStyle = color;
  ctx.beginPath();
  if (petal) ctx.ellipse(0, 0, m.r, m.r * 0.62, 0, 0, TAU);
  else {
    ctx.moveTo(-m.r, 0);
    ctx.quadraticCurveTo(0, -m.r * 0.7, m.r, 0);
    ctx.quadraticCurveTo(0, m.r * 0.7, -m.r, 0);
  }
  ctx.fill();
  if (!petal) {
    ctx.strokeStyle = "rgba(0,0,0,0.18)";
    ctx.lineWidth = Math.max(0.6, m.r * 0.06);
    ctx.beginPath();
    ctx.moveTo(-m.r, 0);
    ctx.lineTo(m.r, 0);
    ctx.stroke();
  }
  ctx.restore();
};

const heart = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number) => {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.3);
  ctx.bezierCurveTo(x, y, x - s * 0.5, y, x - s * 0.5, y + s * 0.3);
  ctx.bezierCurveTo(x - s * 0.5, y + s * 0.6, x, y + s * 0.8, x, y + s);
  ctx.bezierCurveTo(x, y + s * 0.8, x + s * 0.5, y + s * 0.6, x + s * 0.5, y + s * 0.3);
  ctx.bezierCurveTo(x + s * 0.5, y, x, y, x, y + s * 0.3);
  ctx.fill();
};

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  hue: number;
}

export const FX: Record<string, Fx> = {
  /* ───── Jahreszeiten-Stile (nicht mehr frei wählbar) ───── */
  fireflies: {
    counts: [18, 30, 48],
    init: (c, n) => movers(c, n, () => ({ r: (1.6 + c.rnd() * 1.8) * c.u * 1.4, hue: 70 + c.rnd() * 25, vr: 0.3 + c.rnd() * 0.5 })),
    draw: (c, s: Mover[]) => {
      const { ctx } = c;
      for (const m of s) {
        // umherirren: die Richtung ändert sich langsam
        m.x += Math.cos(c.t / 3000 + m.ph) * 0.35 * c.u * c.dt * c.k;
        m.y += Math.sin(c.t / 2300 + m.ph * 1.3) * 0.25 * c.u * c.dt * c.k;
        wrap(m, c);
        const glow = Math.max(0, Math.sin((c.t / 1000) * m.vr + m.ph)) ** 2;
        if (glow < 0.02) continue;
        const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 7);
        g.addColorStop(0, hsl(m.hue, 100, 70, 0.9 * glow));
        g.addColorStop(0.25, hsl(m.hue, 100, 60, 0.35 * glow));
        g.addColorStop(1, hsl(m.hue, 100, 50, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 7, 0, TAU);
        ctx.fill();
      }
    },
  },
  leaves: {
    counts: [14, 24, 38],
    init: (c, n) =>
      movers(c, n, () => ({
        r: (7 + c.rnd() * 9) * c.u * 1.3,
        vy: (0.5 + c.rnd() * 0.7) * c.u,
        vx: (0.2 + c.rnd() * 0.4) * c.u,
        vr: (c.rnd() - 0.5) * 0.04,
        hue: LEAF_HUES[Math.floor(c.rnd() * LEAF_HUES.length)],
      })),
    draw: (c, s: Mover[]) => {
      for (const m of s) {
        m.x += (m.vx + Math.sin(c.t / 1400 + m.ph) * 0.9 * c.u) * c.dt * c.k;
        m.y += m.vy * c.dt * c.k;
        m.rot += m.vr * c.dt * c.k;
        wrap(m, c);
        leaf(c, m, hsl(m.hue, 70, 45, 0.85), false);
      }
    },
  },
  blossoms: {
    counts: [24, 40, 60],
    init: (c, n) =>
      movers(c, n, () => ({
        r: (3.5 + c.rnd() * 4) * c.u * 1.3,
        vy: (0.35 + c.rnd() * 0.5) * c.u,
        vx: (0.35 + c.rnd() * 0.5) * c.u,
        vr: (c.rnd() - 0.5) * 0.06,
        hue: 330 + c.rnd() * 25,
        a: 0.6 + c.rnd() * 0.35,
      })),
    draw: (c, s: Mover[]) => {
      for (const m of s) {
        m.x += (m.vx + Math.sin(c.t / 1100 + m.ph) * 0.6 * c.u) * c.dt * c.k;
        m.y += m.vy * c.dt * c.k;
        m.rot += m.vr * c.dt * c.k;
        wrap(m, c);
        leaf(c, m, hsl(m.hue, 80, 86, m.a), true);
      }
    },
  },

  /* ───── Anlässe ───── */
  confetti: {
    counts: [70, 120, 180],
    init: (c, n) =>
      movers(c, n, () => ({
        y: -c.rnd() * c.h,
        r: (5 + c.rnd() * 5) * c.u * 1.3,
        vy: (1.2 + c.rnd() * 1.8) * c.u,
        vr: (c.rnd() - 0.5) * 0.25,
        hue: c.rnd() * 360,
      })),
    draw: (c, s: Mover[]) => {
      const { ctx } = c;
      for (const m of s) {
        m.x += Math.sin(c.t / 500 + m.ph) * 0.8 * c.u * c.dt;
        m.y += m.vy * c.dt * c.k;
        m.rot += m.vr * c.dt * c.k;
        if (m.y > c.h + 20) {
          m.y = -20;
          m.x = c.rnd() * c.w;
        }
        ctx.save();
        ctx.translate(m.x, m.y);
        ctx.rotate(m.rot);
        ctx.scale(1, Math.cos(m.rot * 2.3));
        ctx.fillStyle = hsl(m.hue, 85, 60);
        ctx.fillRect(-m.r / 2, -m.r / 4, m.r, m.r / 2);
        ctx.restore();
      }
    },
  },
  fireworks: {
    counts: [3, 5, 7],
    trails: 0.12,
    init: (_c, n) => ({ max: n, rockets: [] as Spark[], sparks: [] as Spark[], next: 0 }),
    draw: (c, s: { max: number; rockets: Spark[]; sparks: Spark[]; next: number }) => {
      const { ctx } = c;
      if (c.t > s.next && s.rockets.length < s.max) {
        s.rockets.push({ x: c.w * (0.15 + c.rnd() * 0.7), y: c.h, vx: (c.rnd() - 0.5) * 1.5 * c.u, vy: -(9 + c.rnd() * 4) * c.u, life: 1, hue: c.rnd() * 360 });
        s.next = c.t + 250 + c.rnd() * 700;
      }
      for (const r of s.rockets) {
        r.x += r.vx * c.dt;
        r.y += r.vy * c.dt;
        r.vy += 0.16 * c.u * c.dt;
        ctx.fillStyle = hsl(r.hue, 60, 85);
        ctx.fillRect(r.x, r.y, 2.5 * c.u, 6 * c.u);
        if (r.vy > -1.2 * c.u) {
          r.life = 0;
          // Explosion: Funken in alle Richtungen
          const n = 60 + Math.floor(c.rnd() * 40);
          for (let i = 0; i < n; i++) {
            const a = (i / n) * TAU;
            const v = (2 + c.rnd() * 3.5) * c.u;
            s.sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, hue: r.hue + (c.rnd() - 0.5) * 30 });
          }
        }
      }
      s.rockets = s.rockets.filter((r) => r.life > 0);
      for (const p of s.sparks) {
        p.x += p.vx * c.dt;
        p.y += p.vy * c.dt;
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.05 * c.u * c.dt;
        p.life -= 0.008 * c.dt;
        ctx.fillStyle = hsl(p.hue, 90, 65, Math.max(0, p.life));
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2 * c.u, 0, TAU);
        ctx.fill();
      }
      s.sparks = s.sparks.filter((p) => p.life > 0);
    },
  },
  hearts: {
    counts: [16, 26, 40],
    init: (c, n) => movers(c, n, () => ({ r: (10 + c.rnd() * 18) * c.u * 1.2, vy: -(0.5 + c.rnd() * 0.8) * c.u, a: 0.35 + c.rnd() * 0.45, hue: 340 + c.rnd() * 30 })),
    draw: (c, s: Mover[]) => {
      const { ctx } = c;
      for (const m of s) {
        m.x += Math.sin(c.t / 900 + m.ph) * 0.5 * c.u * c.dt;
        m.y += m.vy * c.dt * c.k;
        wrap(m, c, m.r * 2);
        ctx.fillStyle = hsl(m.hue, 85, 62, m.a);
        heart(ctx, m.x, m.y, m.r);
      }
    },
  },
};
