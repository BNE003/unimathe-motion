// Bausteine der In-App-Videos zu „Integralrechnung“ (IR-V0 bis IR-V7): Streifen (Riemann-Summen) mit Vorzeichenfarbe,
// gefüllte Flächen unter und zwischen Graphen, Flächenzähler, Rechtecke in Weltkoordinaten und numerisches Integrieren.
// Farben: Himmelblau Graphen, Mint positive Streifen, Lavendel negative Streifen und Vergleichsflächen,
// Gelb Zähler und Ergebnisse, Koralle Fallen.
import {Ctx, rgba} from '../ds/canvas3d/draw';
import {FONT} from '../ds/fonts';
import {clamp} from '../ds/motion';
import {label, linePx, XY} from '../img/kitSet';
import {CHALK, GF, gp, KOR, LAV, MINT, MIST, SKY, YEL} from '../igw/kitLimits';

export * from '../igw/kitLimits';

// Simpson-Regel (n gerade)
export const integ = (f: (x: number) => number, a: number, b: number, n = 400) => {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
};
// Riemann-Summe: mode 'l' linker Rand, 'r' rechter Rand
export const riemann = (f: (x: number) => number, a: number, b: number, n: number, mode: 'l' | 'r') => {
  const dx = (b - a) / n;
  let s = 0;
  for (let k = 0; k < n; k++) s += f(a + (k + (mode === 'r' ? 1 : 0)) * dx);
  return s * dx;
};

// Rechteck in Weltkoordinaten
export const rectW = (
  ctx: Ctx,
  G: GF,
  x0: number,
  x1: number,
  y0: number,
  y1: number,
  o: {alpha: number; color?: string; fill?: number; stroke?: number; width?: number; dash?: [number, number]},
) => {
  const {alpha, color = MINT, fill = 0.32, stroke = 0.9, width = 2, dash} = o;
  if (alpha <= 0.005) return;
  const p = gp(G, Math.min(x0, x1), Math.max(y0, y1));
  const q = gp(G, Math.max(x0, x1), Math.min(y0, y1));
  ctx.globalAlpha = alpha * fill;
  ctx.fillStyle = color;
  ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]);
  if (stroke > 0) {
    ctx.globalAlpha = alpha * stroke;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash(dash ?? []);
    ctx.strokeRect(p[0], p[1], q[0] - p[0], q[1] - p[1]);
    ctx.setLineDash([]);
  }
  ctx.globalAlpha = 1;
};

// Streifen einer Riemann-Summe; show (0…n) blendet sie nacheinander ein, Vorzeichen bestimmt die Farbe
export const strips = (
  ctx: Ctx,
  G: GF,
  f: (x: number) => number,
  a: number,
  b: number,
  n: number,
  o: {alpha: number; mode?: 'l' | 'r' | 'm'; show?: number; fill?: number; stroke?: number; pos?: string; neg?: string; width?: number},
) => {
  const {alpha, mode = 'l', show = n, fill = 0.34, stroke = 0.9, pos = MINT, neg = LAV} = o;
  if (alpha <= 0.005) return;
  const dx = (b - a) / n;
  const w = o.width ?? (n > 40 ? 1 : n > 12 ? 1.5 : 2.2);
  for (let k = 0; k < n; k++) {
    const ak = alpha * clamp(show - k);
    if (ak <= 0.005) continue;
    const xs = a + (k + (mode === 'r' ? 1 : mode === 'm' ? 0.5 : 0)) * dx;
    const y = f(xs);
    rectW(ctx, G, a + k * dx, a + (k + 1) * dx, 0, y, {alpha: ak, color: y >= 0 ? pos : neg, fill, stroke, width: w});
  }
};

// Fläche zwischen Graph und Achse (oder unterer Funktion g), oberhalb Mint, unterhalb Lavendel
export const area = (
  ctx: Ctx,
  G: GF,
  f: (x: number) => number,
  a: number,
  b: number,
  o: {alpha: number; pos?: string; neg?: string; fill?: number; g?: (x: number) => number; N?: number},
) => {
  const {alpha, pos = MINT, neg = LAV, fill = 0.3, g = () => 0, N = 240} = o;
  if (alpha <= 0.005 || Math.abs(b - a) < 1e-9) return;
  const part = (sel: (d: number) => number, color: string) => {
    ctx.beginPath();
    for (let i = 0; i <= N; i++) {
      const x = a + ((b - a) * i) / N;
      const p = gp(G, x, g(x) + sel(f(x) - g(x)));
      if (i === 0) ctx.moveTo(p[0], p[1]);
      else ctx.lineTo(p[0], p[1]);
    }
    for (let i = N; i >= 0; i--) {
      const x = a + ((b - a) * i) / N;
      const p = gp(G, x, g(x));
      ctx.lineTo(p[0], p[1]);
    }
    ctx.closePath();
    ctx.globalAlpha = alpha * fill;
    ctx.fillStyle = color;
    ctx.fill();
  };
  part((d) => Math.max(d, 0), pos);
  part((d) => Math.min(d, 0), neg);
  ctx.globalAlpha = 1;
};

// Polygon in Pixeln füllen
export const polyPx = (ctx: Ctx, pts: XY[], o: {alpha: number; color: string; fill?: number; stroke?: number; width?: number}) => {
  const {alpha, color, fill = 0.32, stroke = 0, width = 2.5} = o;
  if (alpha <= 0.005 || pts.length < 3) return;
  ctx.beginPath();
  pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  ctx.closePath();
  ctx.globalAlpha = alpha * fill;
  ctx.fillStyle = color;
  ctx.fill();
  if (stroke > 0) {
    ctx.globalAlpha = alpha * stroke;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
};

// Zähler: kleine Überschrift, darunter große Zahl in einem Kasten
export const meter = (ctx: Ctx, c: XY, name: string, value: string, o: {alpha: number; color?: string; w?: number; size?: number; glow?: number}) => {
  const {alpha, color = YEL, w = 300, size = 40, glow = 0} = o;
  if (alpha <= 0.005) return;
  const h = size * 2.3;
  ctx.globalAlpha = alpha;
  ctx.fillStyle = rgba('#081130', 0.92);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5 + glow * 3;
  ctx.beginPath();
  ctx.roundRect(c[0] - w / 2, c[1] - h / 2, w, h, 16);
  ctx.fill();
  ctx.stroke();
  ctx.globalAlpha = 1;
  label(ctx, [c[0], c[1] - h * 0.24], name, {size: size * 0.5, color: MIST, alpha, weight: 700});
  label(ctx, [c[0], c[1] + h * 0.14], value, {size, color, alpha, weight: 800, mono: true});
};

// senkrechte Grenze mit Beschriftung unten
export const bound = (ctx: Ctx, G: GF, x: number, y0: number, y1: number, o: {alpha: number; color?: string; name?: string; width?: number}) => {
  const {alpha, color = YEL, name, width = 3.5} = o;
  if (alpha <= 0.005) return;
  linePx(ctx, gp(G, x, y0), gp(G, x, y1), {color, alpha, width});
  if (name) label(ctx, [gp(G, x, y0)[0], gp(G, x, y0)[1] + 34], name, {size: 26, color, alpha, weight: 800, mono: true, italic: true});
};

// Doppelpfeil in Pixeln (Maß)
export const span = (ctx: Ctx, a: XY, b: XY, o: {alpha: number; color?: string; width?: number}) => {
  const {alpha, color = YEL, width = 3} = o;
  if (alpha <= 0.005) return;
  linePx(ctx, a, b, {color, alpha, width});
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const L = Math.hypot(dx, dy) || 1;
  const ux = dx / L;
  const uy = dy / L;
  const head = (p: XY, s: number) => {
    linePx(ctx, p, [p[0] + s * (ux * 12 - uy * 7), p[1] + s * (uy * 12 + ux * 7)], {color, alpha, width});
    linePx(ctx, p, [p[0] + s * (ux * 12 + uy * 7), p[1] + s * (uy * 12 - ux * 7)], {color, alpha, width});
  };
  head(a, 1);
  head(b, -1);
};

// durchgestrichener Text (Falle)
export const strike = (ctx: Ctx, c: XY, s: string, o: {alpha: number; size?: number; color?: string; draw?: number; mono?: boolean}) => {
  const {alpha, size = 30, color = KOR, draw = 1, mono = true} = o;
  if (alpha <= 0.005) return;
  label(ctx, c, s, {size, color, alpha, weight: 800, mono});
  ctx.font = `800 ${size}px "${mono ? FONT.mono : FONT.body}"`;
  const w = ctx.measureText(s).width + 16;
  if (draw > 0.01) linePx(ctx, [c[0] - w / 2, c[1] + size * 0.3], [c[0] - w / 2 + w * clamp(draw), c[1] - size * 0.3], {color: KOR, alpha, width: 4});
};

export const sqr = (x: number) => x * x;
export const SKYC = SKY;
export const CHALKC = CHALK;
