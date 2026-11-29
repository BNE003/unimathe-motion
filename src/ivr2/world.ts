// Wiederverwendbare Weltbausteine der Vektorraum-Videos (VR-V2, später VR-V3 und VR-V4):
// Boden mit Raster, Achsen, Ebene als Glas, Säulen, Gewebe aus b₁/b₂-Fäden, Schatten mit Lot, Punkte und Ringe.
// Welt: z zeigt nach oben. Gezeichnet mit der Canvas-3D-Technik des Designsystems (Licht an der Kamera).
import {Cam, V2, V3} from '../ds/canvas3d/camera';
import {Ctx, floorShadow, glowStroke, lightOf, path3, rgba, seg3} from '../ds/canvas3d/draw';
import {drawGlass, Face, GlassStyle, surfaceFaces} from '../ds/canvas3d/mesh';
import {clamp} from '../ds/motion';
import {MATH} from '../ds/tokens';

export type Height = (x: number, y: number) => number;

/* ---------- Boden ---------- */
export const FLOOR_COLOR = '#6C96FF';
// Raster in z = 0. keep(x, y) entscheidet je Teilstück (Mittelpunkt), ob es gezeichnet wird.
export const drawFloor = (
  ctx: Ctx,
  cam: Cam,
  o: {alpha: number; n?: number; fadeR?: number; width?: number; keep?: (x: number, y: number) => boolean},
) => {
  const {alpha, n = 7, fadeR = 6.5, width = 1.4, keep} = o;
  if (alpha <= 0.005) return;
  ctx.strokeStyle = FLOOR_COLOR;
  ctx.lineWidth = width;
  const fade = (x: number, y: number) => clamp(1.3 - Math.hypot(x, y) / fadeR);
  for (let k = -n; k <= n; k++) {
    if (k === 0) continue;
    for (let j = -n; j < n; j++) {
      for (const [a, b, mx, my] of [
        [[k, j, 0], [k, j + 1, 0], k, j + 0.5],
        [[j, k, 0], [j + 1, k, 0], j + 0.5, k],
      ] as [V3, V3, number, number][]) {
        if (keep && !keep(mx, my)) continue;
        const f = fade(mx, my);
        if (f <= 0) continue;
        ctx.globalAlpha = alpha * f;
        seg3(ctx, cam, a, b);
      }
    }
  }
  ctx.globalAlpha = 1;
};

/* ---------- Achsen ---------- */
export const drawAxes = (ctx: Ctx, cam: Cam, o: {alpha: number; len?: number; z?: number; zLen?: number; keepZ?: boolean}) => {
  const {alpha, len = 3.4, z = 0, zLen = 4.6} = o;
  if (alpha <= 0) return;
  ctx.strokeStyle = MATH.mist.base;
  ctx.lineWidth = 2.6;
  ctx.globalAlpha = 0.85 * alpha;
  seg3(ctx, cam, [-len, 0, 0], [len, 0, 0]);
  seg3(ctx, cam, [0, -len, 0], [0, len, 0]);
  if (z > 0) {
    ctx.globalAlpha = 0.85 * alpha;
    seg3(ctx, cam, [0, 0, -zLen * z], [0, 0, zLen * z]);
  }
  ctx.globalAlpha = 1;
};
export const axisTips = (len = 3.4, zLen = 4.6) => ({x: [len + 0.35, 0, 0] as V3, y: [0, len + 0.35, 0] as V3, z: [0, 0, zLen + 0.35] as V3});

/* ---------- Ebene als Glas ---------- */
export const GLASS_E: GlassStyle = {glass: '#D9E2FF', dark: '#1E2A5C', rimColor: MATH.sky.base, front: 0.2, back: 0.55};
export const GLASS_G: GlassStyle = {glass: '#8E9AC4', dark: '#1B2550', rimColor: MATH.mist.base, front: 0.13, back: 0.4};

// Viereck [−R, R]² der Ebene z = h(x, y) + dz
export const planeFaces = (cam: Cam, h: Height, R: number, dz = 0, n = 10): Face[] =>
  surfaceFaces(cam, lightOf(cam), (u, v) => {
    const x = -R + 2 * R * u;
    const y = -R + 2 * R * v;
    return [x, y, h(x, y) + dz];
  }, n, n);

export const drawPlane = (ctx: Ctx, faces: Face[], style: GlassStyle, alpha: number) => {
  drawGlass(ctx, faces, 'back', style, alpha);
  drawGlass(ctx, faces, 'front', style, alpha);
};

export const planeEdge = (h: Height, R: number, dz = 0, n = 40): V3[] => {
  const pts: V3[] = [];
  const side = (fn: (s: number) => [number, number]) => {
    for (let i = 0; i < n; i++) {
      const [x, y] = fn(i / n);
      pts.push([x, y, h(x, y) + dz]);
    }
  };
  side((s) => [-R + 2 * R * s, -R]);
  side((s) => [R, -R + 2 * R * s]);
  side((s) => [R - 2 * R * s, R]);
  side((s) => [-R, R - 2 * R * s]);
  pts.push(pts[0]);
  return pts;
};

// Rand der Ebene, leuchtend (oder gestrichelt für G)
export const drawEdge = (ctx: Ctx, cam: Cam, h: Height, R: number, o: {color: string; alpha: number; width?: number; dz?: number; dashed?: boolean}) => {
  const {color, alpha, width = 2, dz = 0, dashed} = o;
  if (alpha <= 0) return;
  const pts = path3(cam, planeEdge(h, R, dz));
  if (dashed) {
    ctx.setLineDash([14, 12]);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    return;
  }
  glowStroke(ctx, pts, color, alpha, width);
};

/* ---------- Säulen ---------- */
// Säule über (x, y) von z = 0 bis z = h·grow; Spitze als Punkt
export const drawColumn = (ctx: Ctx, cam: Cam, x: number, y: number, h: number, o: {alpha: number; grow?: number; color?: string; width?: number; dot?: number; glow?: number}) => {
  const {alpha, grow = 1, color = MATH.chalk.base, width = 3, dot = 7, glow = 0} = o;
  if (alpha <= 0 || grow <= 0) return;
  const top: V3 = [x, y, h * grow];
  const A = cam.p([x, y, 0]);
  const B = cam.p(top);
  if (glow > 0) glowStroke(ctx, [A, B], color, glow * alpha, width * 1.3);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(A[0], A[1]);
  ctx.lineTo(B[0], B[1]);
  ctx.stroke();
  // Fußpunkt klein, Spitze deutlich
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha * 0.5;
  ctx.beginPath();
  ctx.arc(A[0], A[1], dot * 0.45, 0, Math.PI * 2);
  ctx.fill();
  if (grow >= 0.98) {
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(B[0], B[1], dot, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
};

/* ---------- Punkte, Ringe, Lote ---------- */
export const dot = (ctx: Ctx, cam: Cam, p: V3, color: string, alpha: number, r = 10, glow = 0) => {
  if (alpha <= 0) return;
  const s = cam.p(p);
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

// Hohler Ring (nicht enthaltener Punkt)
export const ring = (ctx: Ctx, cam: Cam, p: V3, color: string, alpha: number, r = 13, width = 4) => {
  if (alpha <= 0) return;
  const s = cam.p(p);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(s[0], s[1], r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
};

export const dashed = (ctx: Ctx, cam: Cam, a: V3, b: V3, color: string, alpha: number, width = 2.5, dash: [number, number] = [10, 9]) => {
  if (alpha <= 0) return;
  ctx.setLineDash(dash);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.globalAlpha = alpha;
  seg3(ctx, cam, a, b);
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
};

// Schatten eines Punktes: weicher Fleck am Boden, dünnes Lot und ein kleiner Bodenpunkt
export const drawShadow = (ctx: Ctx, cam: Cam, p: V3, alpha: number, color = MATH.chalk.base) => {
  if (alpha <= 0) return;
  floorShadow(ctx, cam, [p[0], p[1], 0], [1, 0], 0.32, 0.32, 0.95 * alpha);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.6;
  ctx.globalAlpha = 0.6 * alpha;
  seg3(ctx, cam, [p[0], p[1], 0], p);
  ctx.globalAlpha = 1;
  dot(ctx, cam, [p[0], p[1], 0], color, 0.85 * alpha, 6);
};

/* ---------- Gewebe aus b₁- und b₂-Fäden ---------- */
// Knoten a·b₁ + b·b₂ für a, b ∈ [−R, R] mit Schrittweite step. at(a, b) liefert 0..1 (Auftauchen).
export const drawWeave = (
  ctx: Ctx,
  cam: Cam,
  comb: (a: number, b: number) => V3,
  o: {R: number; step: number; alpha: number; at?: (a: number, b: number) => number; nodes?: boolean; width?: number; colA?: string; colB?: string},
) => {
  const {R, step, alpha, at = () => 1, nodes = true, width = 2.2, colA = MATH.sky.base, colB = MATH.coral.base} = o;
  if (alpha <= 0) return;
  const n = Math.round(R / step);
  ctx.lineCap = 'round';
  ctx.lineWidth = width;
  for (let i = -n; i <= n; i++) {
    for (let j = -n; j <= n; j++) {
      const a = i * step;
      const b = j * step;
      const p0 = at(a, b);
      // Faden in b₁-Richtung (a wächst) und in b₂-Richtung (b wächst)
      if (i < n) {
        const p = Math.min(p0, at(a + step, b));
        if (p > 0) {
          ctx.strokeStyle = colA;
          ctx.globalAlpha = alpha * p * 0.9;
          seg3(ctx, cam, comb(a, b), comb(a + step * clamp(p * 1.2), b));
        }
      }
      if (j < n) {
        const p = Math.min(p0, at(a, b + step));
        if (p > 0) {
          ctx.strokeStyle = colB;
          ctx.globalAlpha = alpha * p * 0.9;
          seg3(ctx, cam, comb(a, b), comb(a, b + step * clamp(p * 1.2)));
        }
      }
    }
  }
  if (nodes) {
    for (let i = -n; i <= n; i++)
      for (let j = -n; j <= n; j++) {
        const p = at(i * step, j * step);
        if (p > 0) dot(ctx, cam, comb(i * step, j * step), MATH.chalk.base, alpha * p, 5.5 * Math.min(1, p * 1.3));
      }
  }
  ctx.globalAlpha = 1;
};

export const screen = (cam: Cam, p: V3): V2 => cam.p(p);

/* ---------- Beliebig parametrisierte Flächenstücke (Rechteck, gedrehte Ebene) ---------- */
export type Param = (u: number, v: number) => V3; // u, v ∈ [0, 1]
export const paramFaces = (cam: Cam, pos: Param, n = 10): Face[] => surfaceFaces(cam, lightOf(cam), pos, n, n);
export const paramEdge = (pos: Param, n = 40): V3[] => {
  const pts: V3[] = [];
  for (let i = 0; i < n; i++) pts.push(pos(i / n, 0));
  for (let i = 0; i < n; i++) pts.push(pos(1, i / n));
  for (let i = 0; i < n; i++) pts.push(pos(1 - i / n, 1));
  for (let i = 0; i < n; i++) pts.push(pos(0, 1 - i / n));
  pts.push(pts[0]);
  return pts;
};
export const drawParamEdge = (ctx: Ctx, cam: Cam, pos: Param, o: {color: string; alpha: number; width?: number; dashed?: boolean}) => {
  const {color, alpha, width = 2, dashed: d} = o;
  if (alpha <= 0) return;
  const pts = path3(cam, paramEdge(pos));
  if (d) {
    ctx.setLineDash([14, 12]);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    return;
  }
  glowStroke(ctx, pts, color, alpha, width);
};
// Rechteck [x0, x1] × [y0, y1] auf der Fläche z = h(x, y)
export const rectParam = (h: Height, x0: number, x1: number, y0: number, y1: number): Param => (u, v) => {
  const x = x0 + (x1 - x0) * u;
  const y = y0 + (y1 - y0) * v;
  return [x, y, h(x, y)];
};
