// Gemeinsame 2D-Bausteine der In-App-Matrizen-Videos (MA-V0 bis MA-V4): Koordinatenfenster, Gitter unter einer
// Matrix, Pfeile, Punkte, Ringe, Geraden. Gezeichnet auf der Canvas-Bühne (Canvas3D), Pixelmaße bei 1080p.
import {Ctx, glowStroke, rgba} from '../ds/canvas3d/draw';
import {clamp, lerp} from '../ds/motion';

export type P2 = [number, number];
export type M2 = [[number, number], [number, number]]; // Zeilen
export const I2: M2 = [
  [1, 0],
  [0, 1],
];
export const mul = (M: M2, p: P2): P2 => [M[0][0] * p[0] + M[0][1] * p[1], M[1][0] * p[0] + M[1][1] * p[1]];
export const mulM = (A: M2, B: M2): M2 => [
  [A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]],
  [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]],
];
export const det = (M: M2) => M[0][0] * M[1][1] - M[0][1] * M[1][0];
export const lerpM = (A: M2, B: M2, k: number): M2 => [
  [lerp(A[0][0], B[0][0], k), lerp(A[0][1], B[0][1], k)],
  [lerp(A[1][0], B[1][0], k), lerp(A[1][1], B[1][1], k)],
];
export const rot = (phi: number): M2 => [
  [Math.cos(phi), -Math.sin(phi)],
  [Math.sin(phi), Math.cos(phi)],
];
export const add = (a: P2, b: P2): P2 => [a[0] + b[0], a[1] + b[1]];
export const sc = (a: P2, k: number): P2 => [a[0] * k, a[1] * k];
export const L2 = (a: P2, b: P2, k: number): P2 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
export const col = (M: M2, j: 0 | 1): P2 => [M[0][j], M[1][j]];

/* ---------- Koordinatenfenster ---------- */
// Ursprung (ox, oy) in Pixeln, u Pixel je Einheit, clip = sichtbares Rechteck [x0, y0, x1, y1] in Pixeln.
export type Win = {ox: number; oy: number; u: number; clip?: [number, number, number, number]};
export const px = (w: Win, p: P2): P2 => [w.ox + p[0] * w.u, w.oy - p[1] * w.u];

export const withClip = (ctx: Ctx, w: Win, fn: () => void) => {
  ctx.save();
  if (w.clip) {
    ctx.beginPath();
    ctx.rect(w.clip[0], w.clip[1], w.clip[2] - w.clip[0], w.clip[3] - w.clip[1]);
    ctx.clip();
  }
  fn();
  ctx.restore();
};

const strokeLine = (ctx: Ctx, a: P2, b: P2) => {
  ctx.beginPath();
  ctx.moveTo(a[0], a[1]);
  ctx.lineTo(b[0], b[1]);
  ctx.stroke();
};

export const GRID_COLOR = '#6C96FF';

// Gitter als Bild des Einheitsgitters unter M. Linien x = k bzw. y = k für |k| ≤ n.
// colA/colB färben die Linien in e₁- bzw. e₂-Richtung (Standard: neutral).
export const drawGrid = (
  ctx: Ctx,
  w: Win,
  M: M2,
  o: {alpha: number; n?: number; width?: number; colA?: string; colB?: string; fadeR?: number},
) => {
  const {alpha, n = 12, width = 1.4, colA = GRID_COLOR, colB = GRID_COLOR, fadeR} = o;
  if (alpha <= 0.005) return;
  ctx.lineWidth = width;
  for (let k = -n; k <= n; k++) {
    const f = fadeR ? clamp(1.2 - Math.abs(k) / fadeR) : 1;
    if (f <= 0) continue;
    // Linie in e₁-Richtung (y = k)
    ctx.strokeStyle = colA;
    ctx.globalAlpha = alpha * f;
    strokeLine(ctx, px(w, mul(M, [-n, k])), px(w, mul(M, [n, k])));
    // Linie in e₂-Richtung (x = k)
    ctx.strokeStyle = colB;
    strokeLine(ctx, px(w, mul(M, [k, -n])), px(w, mul(M, [k, n])));
  }
  ctx.globalAlpha = 1;
};

export const drawAxes2 = (ctx: Ctx, w: Win, o: {alpha: number; x: [number, number]; y: [number, number]; color?: string}) => {
  if (o.alpha <= 0) return;
  ctx.strokeStyle = o.color ?? '#7F8BB3';
  ctx.lineWidth = 2.6;
  ctx.globalAlpha = 0.9 * o.alpha;
  strokeLine(ctx, px(w, [o.x[0], 0]), px(w, [o.x[1], 0]));
  strokeLine(ctx, px(w, [0, o.y[0]]), px(w, [0, o.y[1]]));
  ctx.globalAlpha = 1;
};

/* ---------- Pfeil ---------- */
export const arrow2 = (
  ctx: Ctx,
  w: Win,
  from: P2,
  to: P2,
  o: {color: string; alpha?: number; width?: number; head?: number; glow?: number; dash?: [number, number]},
) => {
  const {color, alpha = 1, width = 6, head = 24, glow = 0, dash} = o;
  if (alpha <= 0.005) return;
  const A = px(w, from);
  const B = px(w, to);
  const dx = B[0] - A[0];
  const dy = B[1] - A[1];
  const L = Math.hypot(dx, dy);
  if (L < 1) return;
  const ux = dx / L;
  const uy = dy / L;
  const hl = Math.min(head, L * 0.6);
  const base: P2 = [B[0] - ux * hl, B[1] - uy * hl];
  if (glow > 0) glowStroke(ctx, [A, B], color, glow * alpha * 0.55, width * 1.3);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineCap = 'round';
  ctx.lineWidth = width;
  if (dash) ctx.setLineDash(dash);
  strokeLine(ctx, A, base);
  ctx.setLineDash([]);
  const hw = hl * 0.5;
  ctx.beginPath();
  ctx.moveTo(B[0], B[1]);
  ctx.lineTo(base[0] - uy * hw, base[1] + ux * hw);
  ctx.lineTo(base[0] + uy * hw, base[1] - ux * hw);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
};

/* ---------- Punkte, Ringe, Linien ---------- */
export const dot2 = (ctx: Ctx, w: Win, p: P2, color: string, alpha: number, r = 10, glow = 0) => {
  if (alpha <= 0.005) return;
  const s = px(w, p);
  if (glow > 0) {
    ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(s[0], s[1], 0, s[0], s[1], r * 4);
    g.addColorStop(0, rgba(color, 0.55 * glow * alpha));
    g.addColorStop(1, rgba(color, 0));
    ctx.fillStyle = g;
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(s[0], s[1], r * 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
  }
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(s[0], s[1], r, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
};

export const ring2 = (ctx: Ctx, w: Win, p: P2, color: string, alpha: number, r = 15, width = 4) => {
  if (alpha <= 0.005) return;
  const s = px(w, p);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(s[0], s[1], r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
};

// Strecke (optional gestrichelt oder leuchtend); draw ∈ [0, 1] zeichnet sie von a aus
export const seg2 = (
  ctx: Ctx,
  w: Win,
  a: P2,
  b: P2,
  o: {color: string; alpha: number; width?: number; dash?: [number, number]; glow?: boolean; draw?: number},
) => {
  const {color, alpha, width = 3, dash, glow, draw = 1} = o;
  if (alpha <= 0.005 || draw <= 0) return;
  const A = px(w, a);
  const B = px(w, L2(a, b, draw));
  if (glow) {
    glowStroke(ctx, [A, B], color, alpha, width);
    return;
  }
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  if (dash) ctx.setLineDash(dash);
  strokeLine(ctx, A, B);
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
};

// Parallelogramm aus zwei Kanten (z. B. Bild des Einheitsquadrats)
export const para2 = (ctx: Ctx, w: Win, o: P2, a: P2, b: P2, fill: string, fillA: number, stroke?: string, strokeA = 1, width = 3) => {
  const pts = [o, add(o, a), add(add(o, a), b), add(o, b)].map((p) => px(w, p));
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  if (fillA > 0) {
    ctx.globalAlpha = fillA;
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke && strokeA > 0) {
    ctx.globalAlpha = strokeA;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
};

// Vieleck (Weltkoordinaten), unter M abgebildet
export const poly2 = (ctx: Ctx, w: Win, M: M2, pts: P2[], fill: string, fillA: number, stroke: string, strokeA: number, width = 3) => {
  const s = pts.map((p) => px(w, mul(M, p)));
  ctx.beginPath();
  s.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  if (fillA > 0) {
    ctx.globalAlpha = fillA;
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (strokeA > 0) {
    ctx.globalAlpha = strokeA;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
};

// Weg zwischen zwei Matrizen: Drehungen über den Winkel, sonst linear (Strecken bleibt Strecken)
export const pathM = (A: M2, B: M2, k: number, rotate = false): M2 => {
  if (!rotate) return lerpM(A, B, k);
  // B = R(φ)·A mit einer Drehung R(φ): über den Winkel interpolieren
  const phi = Math.atan2(B[1][0] * A[0][0] - B[0][0] * A[1][0] + (B[1][1] * A[0][1] - B[0][1] * A[1][1]), B[0][0] * A[0][0] + B[1][0] * A[1][0] + (B[0][1] * A[0][1] + B[1][1] * A[1][1]));
  return mulM(rot(phi * k), A);
};

// Zahl mit deutschem Komma
export const de = (x: number, d = 1) => {
  const s = (Math.round(x * 10 ** d) / 10 ** d).toFixed(d);
  return (s === '-0.0' ? '0.0' : s).replace('.', '{,}');
};
