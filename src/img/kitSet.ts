// Bausteine der In-App-Videos zu „Mengen und Abbildungen“ (MG-V0 bis MG-V5): Hüllen (Mengen), Marken (Elemente),
// Text und Pfeile in Pixelkoordinaten. Alles wird auf der Canvas-Bühne gezeichnet, damit auch die Vorschaufenster im
// Intro vollständig sind (keine React-Ebenen nötig).
import {Ctx, glowStroke, rgba} from '../ds/canvas3d/draw';
import {FONT} from '../ds/fonts';
import {clamp, lerp} from '../ds/motion';
import {MATH} from '../ds/tokens';

export type XY = [number, number];
export const lerpXY = (a: XY, b: XY, k: number): XY => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
export const STAGE = '#0A1430';

// Hülle: weiches Rechteck mit stark gerundeten Ecken (Superellipse), Mittelpunkt c, Halbachsen r
export const hull = (
  ctx: Ctx,
  c: XY,
  r: XY,
  o: {color: string; alpha: number; fill?: number; width?: number; glow?: number; dash?: [number, number]},
) => {
  const {color, alpha, fill = 0.1, width = 3, glow = 0, dash} = o;
  if (alpha <= 0.005 || r[0] < 1 || r[1] < 1) return;
  const n = 3.2;
  const pts: XY[] = [];
  for (let i = 0; i < 96; i++) {
    const a = (i / 96) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    pts.push([c[0] + r[0] * Math.sign(ca) * Math.abs(ca) ** (2 / n), c[1] + r[1] * Math.sign(sa) * Math.abs(sa) ** (2 / n)]);
  }
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  if (fill > 0) {
    ctx.globalAlpha = alpha * fill;
    ctx.fillStyle = color;
    ctx.fill();
  }
  if (glow > 0) glowStroke(ctx, [...pts, pts[0]], color, glow * alpha * 0.5, width * 1.6);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  if (dash) ctx.setLineDash(dash);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
};

// Text auf der Zeichenfläche (Inter), zentriert an p
export const label = (
  ctx: Ctx,
  p: XY,
  s0: string,
  o: {size?: number; color?: string; alpha: number; weight?: number; align?: CanvasTextAlign; mono?: boolean; italic?: boolean},
) => {
  const s = s0 === 'w' && o.mono ? 't' : s0; // Wahrheitswert „wahr“ heißt im Englischen t (true)
  const {size = 34, color = MATH.chalk.base, alpha, weight = 600, align = 'center', mono = false, italic = false} = o;
  if (alpha <= 0.005) return;
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.font = `${italic ? 'italic ' : ''}${weight} ${size}px "${mono ? FONT.mono : FONT.body}"`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(s, p[0], p[1] + size * 0.04);
  ctx.globalAlpha = 1;
};

// Marke: ein Element als runde Scheibe mit Beschriftung
export const token = (
  ctx: Ctx,
  p: XY,
  s: string,
  o: {alpha: number; color?: string; r?: number; ring?: number; glow?: number; scale?: number; ink?: string; size?: number; fillA?: number},
) => {
  const {alpha, color = MATH.chalk.base, r = 34, ring = 3, glow = 0, scale = 1, ink, size, fillA = 1} = o;
  if (alpha <= 0.005 || scale <= 0.01) return;
  const R = r * scale;
  if (glow > 0) {
    ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], R * 2.6);
    g.addColorStop(0, rgba(color, 0.5 * glow * alpha));
    g.addColorStop(1, rgba(color, 0));
    ctx.fillStyle = g;
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(p[0], p[1], R * 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
  }
  ctx.globalAlpha = alpha * fillA;
  ctx.fillStyle = '#132452';
  ctx.beginPath();
  ctx.arc(p[0], p[1], R, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = ring;
  ctx.stroke();
  label(ctx, p, s, {size: (size ?? r * 0.95) * scale, color: ink ?? color, alpha, weight: 700});
};

// Pfeil in Pixeln, optional gebogen (bend = seitliche Auslenkung der Mitte in Pixeln)
export const arrowPx = (
  ctx: Ctx,
  a: XY,
  b: XY,
  o: {color: string; alpha: number; width?: number; head?: number; bend?: number; glow?: number; dash?: [number, number]; draw?: number},
) => {
  const {color, alpha, width = 4, head = 18, bend = 0, glow = 0, dash, draw = 1} = o;
  if (alpha <= 0.005 || draw <= 0.005) return;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const L = Math.hypot(dx, dy);
  if (L < 2) return;
  const nx = -dy / L;
  const ny = dx / L;
  const m: XY = [(a[0] + b[0]) / 2 + nx * bend, (a[1] + b[1]) / 2 + ny * bend];
  const q = (s: number): XY => [(1 - s) ** 2 * a[0] + 2 * (1 - s) * s * m[0] + s * s * b[0], (1 - s) ** 2 * a[1] + 2 * (1 - s) * s * m[1] + s * s * b[1]];
  const N = 28;
  const end = clamp(draw);
  const pts: XY[] = [];
  for (let i = 0; i <= N; i++) pts.push(q((i / N) * end));
  const tip = pts[pts.length - 1];
  const prev = q(Math.max(0, end - 0.04));
  let tx = tip[0] - prev[0];
  let ty = tip[1] - prev[1];
  const tl = Math.hypot(tx, ty) || 1;
  tx /= tl;
  ty /= tl;
  const hl = Math.min(head, L * 0.45);
  // Schaft endet am Ansatz der Spitze
  const shaft = pts.filter((p) => Math.hypot(p[0] - tip[0], p[1] - tip[1]) > hl * 0.8);
  if (glow > 0) glowStroke(ctx, pts, color, glow * alpha * 0.55, width * 1.3);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (dash) ctx.setLineDash(dash);
  if (shaft.length > 1) {
    ctx.beginPath();
    shaft.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
  }
  ctx.setLineDash([]);
  const base: XY = [tip[0] - tx * hl, tip[1] - ty * hl];
  const hw = hl * 0.5;
  ctx.beginPath();
  ctx.moveTo(tip[0], tip[1]);
  ctx.lineTo(base[0] - ty * hw, base[1] + tx * hw);
  ctx.lineTo(base[0] + ty * hw, base[1] - tx * hw);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
};

// Strecke in Pixeln
export const linePx = (ctx: Ctx, a: XY, b: XY, o: {color: string; alpha: number; width?: number; dash?: [number, number]; glow?: number}) => {
  const {color, alpha, width = 3, dash, glow = 0} = o;
  if (alpha <= 0.005) return;
  if (glow > 0) glowStroke(ctx, [a, b], color, glow * alpha, width);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath();
  ctx.moveTo(a[0], a[1]);
  ctx.lineTo(b[0], b[1]);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
};

// Häkchen bzw. Kreuz als Strichzeichen
export const check = (ctx: Ctx, p: XY, s: number, color: string, alpha: number, draw = 1) => {
  if (alpha <= 0.005) return;
  const a: XY = [p[0] - s * 0.5, p[1]];
  const b: XY = [p[0] - s * 0.12, p[1] + s * 0.38];
  const c: XY = [p[0] + s * 0.55, p[1] - s * 0.45];
  const k = clamp(draw);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = s * 0.16;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(a[0], a[1]);
  if (k < 0.4) ctx.lineTo(lerp(a[0], b[0], k / 0.4), lerp(a[1], b[1], k / 0.4));
  else {
    ctx.lineTo(b[0], b[1]);
    ctx.lineTo(lerp(b[0], c[0], (k - 0.4) / 0.6), lerp(b[1], c[1], (k - 0.4) / 0.6));
  }
  ctx.stroke();
  ctx.globalAlpha = 1;
};
export const cross = (ctx: Ctx, p: XY, s: number, color: string, alpha: number) => {
  if (alpha <= 0.005) return;
  linePx(ctx, [p[0] - s / 2, p[1] - s / 2], [p[0] + s / 2, p[1] + s / 2], {color, alpha, width: s * 0.16});
  linePx(ctx, [p[0] + s / 2, p[1] - s / 2], [p[0] - s / 2, p[1] + s / 2], {color, alpha, width: s * 0.16});
};

// Waagerechtes bzw. senkrechtes Band (Zeile oder Spalte markieren)
export const band = (ctx: Ctx, x0: number, y0: number, x1: number, y1: number, color: string, alpha: number) => {
  if (alpha <= 0.005) return;
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(Math.min(x0, x1), Math.min(y0, y1), Math.abs(x1 - x0), Math.abs(y1 - y0), 14);
  ctx.fill();
  ctx.globalAlpha = 1;
};

// Prüft eine Bedingung beim Laden des Moduls (Zahlen im Video müssen stimmen)
export const ok = (cond: boolean, msg: string) => {
  if (!cond) throw new Error(`Prüfung fehlgeschlagen: ${msg}`);
};
