// Bilder rechts: Ebene mit C (Probe, Teil b), Raum mit dem Weg zum Kernvektor (c), Raum über Ebene (d).
import {Cam, CamP, camPath, makeCam, V3} from '../ds/canvas3d/camera';
import {arrow3, Ctx, glowStroke, path3, seg3} from '../ds/canvas3d/draw';
import {bump, easeOut, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {dot, drawParamEdge, drawPlane, GLASS_E, paramFaces} from '../ivr2/world';
import {B, C, C1, C2, comb2, comb3, KV, LAM, P2} from './math';
import {OUTRO, T} from './timeline';

export const ORIGIN: [number, number] = [1480, 580];
export const O: V3 = [0, 0, 0];
export const z0 = (p: P2, k = 1): V3 => [p[0] * k, p[1] * k, 0];
export const k3 = (v: V3, k: number): V3 => [v[0] * k, v[1] * k, v[2] * k];
export const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const flat = (u: number, cx: number, cy: number) => makeCam({th: 90, ph: 270, tg: [0, 0, 0], D: 40, u, cx, cy});

// Probe: −3c₁, dann +3c₂
export const camP = flat(84, 1610, 700);
export const Q1 = z0(comb2([-3, 0], C));
export const Q2 = z0(comb2([-3, 3], C));
export const sP = (t: number) => life(t, T.probe, T.b - 0.2, 0.6, 0.4);
// b): 6c₂
export const camB = flat(38, 1500, 930);
export const sB = (t: number) => life(t, T.bv - 0.2, T.c - 0.2, 0.6, 0.4);
// c)
const K0: CamP = {th: 14, ph: 292, tg: [0.9, -0.6, -1.0], D: 16, u: 118, cx: 1340, cy: 610};
export const camK = (t: number) => makeCam(camPath(K0, [{at: T.k1, dur: 9, cam: {...K0, ph: 302}}], t));
export const sK = (t: number) => life(t, T.nein + 0.3, T.d - 0.1, 0.7, 0.4);
export const W1 = comb3([LAM[0], 0, 0], B);
export const W2 = comb3([LAM[0], LAM[1], 0], B);
export const W3 = comb3(LAM, B);
// d)
export const camR = makeCam({th: 20, ph: 300, tg: [0, 0, 0], D: 14, u: 118, cx: 1500, cy: 375});
export const camE = flat(78, 1420, 935);
export const sD = (t: number) => life(t, T.lies, OUTRO + 0.3, 0.7, 0.4);

const axes2 = (ctx: Ctx, cam: Cam, a: number, x0: number, x1: number, y0: number, y1: number) => {
  ctx.lineWidth = 1.3;
  ctx.strokeStyle = '#6C96FF';
  ctx.globalAlpha = 0.22 * a;
  for (let x = Math.ceil(x0); x <= x1; x++) seg3(ctx, cam, [x, y0, 0], [x, y1, 0]);
  for (let y = Math.ceil(y0); y <= y1; y++) seg3(ctx, cam, [x0, y, 0], [x1, y, 0]);
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = MATH.mist.base;
  ctx.globalAlpha = 0.85 * a;
  seg3(ctx, cam, [x0, 0, 0], [x1, 0, 0]);
  seg3(ctx, cam, [0, y0, 0], [0, y1, 0]);
  ctx.globalAlpha = 1;
};
const axes3 = (ctx: Ctx, cam: Cam, a: number, l: number, lo = -l) => {
  ctx.strokeStyle = MATH.mist.base;
  ctx.lineWidth = 2.4;
  ctx.globalAlpha = 0.7 * a;
  seg3(ctx, cam, [-l, 0, 0], [l, 0, 0]);
  seg3(ctx, cam, [0, -l, 0], [0, l, 0]);
  seg3(ctx, cam, [0, 0, lo], [0, 0, l]);
  ctx.globalAlpha = 1;
};
// Pfeil mit fester Größe in Pixeln, u = Pixel je Einheit
const arr = (ctx: Ctx, cam: Cam, u: number, a: V3, b: V3, k: number, color: string, alpha: number, glow = 0.35, w = 7) => {
  if (k > 0.01) arrow3(ctx, cam, a, lerp3(a, b, k), {color, alpha, width: w / u, head: 28 / u, glow});
};

export const drawScene = (ctx: Ctx, t: number) => {
  const p = sP(t);
  if (p > 0) {
    axes2(ctx, camP, p, -3.4, 1.9, -3.4, 3.4);
    arr(ctx, camP, 84, O, Q1, prog(t, T.p1, 1.2), MATH.mint.base, 0.55 * p, 0.2);
    arr(ctx, camP, 84, Q1, Q2, prog(t, T.p2, 1.3), MATH.mint.base, 0.55 * p, 0.2);
    arr(ctx, camP, 84, O, z0(C[0]), prog(t, T.probe + 0.6, 0.7), MATH.mint.base, p);
    arr(ctx, camP, 84, O, z0(C[1]), prog(t, T.probe + 0.9, 0.7), MATH.mint.base, p);
    arr(ctx, camP, 84, O, Q2, prog(t, T.p3, 0.8), MATH.lavender.base, p, 0.5, 9);
  }
  const b = sB(t);
  if (b > 0) {
    axes2(ctx, camB, b, -1.4, 7.4, -1.4, 12.6);
    const n = 6 * prog(t, T.bv + 0.4, 1.8);
    for (let i = 0; i < 6; i++) arr(ctx, camB, 38, z0(C[1], i), z0(C[1], i + 1), Math.min(1, Math.max(0, n - i)), MATH.mint.base, b, 0.25, 6);
    dot(ctx, camB, z0(C[1], 6), MATH.lavender.base, b * prog(t, T.bvE, 0.4), 13, 1);
  }
  const k = sK(t);
  if (k > 0) {
    const cam = camK(t);
    axes3(ctx, cam, k, 1.9, -3.2);
    const ln = prog(t, T.fak, 1.4, easeOut);
    if (ln > 0) glowStroke(ctx, path3(cam, [k3(KV, -1.1 * ln), k3(KV, 2.7 * ln)]), MATH.coral.base, k * 0.5, 4);
    arr(ctx, cam, 118, O, W1, prog(t, T.k1, 0.8), MATH.sky.base, k);
    arr(ctx, cam, 118, W1, W2, prog(t, T.k2, 1.1), MATH.sky.base, k);
    arr(ctx, cam, 118, W2, W3, prog(t, T.k3, 0.8), MATH.sky.base, k);
    const s = 2 - prog(t, T.fak + 0.9, 1);
    arr(ctx, cam, 118, O, k3(KV, s), prog(t, T.kE, 1), MATH.coral.base, k, 0.5, 9);
  }
  const d = sD(t);
  if (d > 0) {
    axes3(ctx, camR, d, 1.45);
    axes2(ctx, camE, d, -0.8, 3.4, -0.8, 2.6);
    const kv = prog(t, T.kern + 0.3, 0.9);
    // Kernvektor zeigt nach unten: liegt hinter der Ebene der ersten beiden Vektoren
    if (kv > 0) glowStroke(ctx, path3(camR, [O, k3(KV, 1.35 * kv)]), MATH.coral.base, d * 0.45, 4);
    arr(ctx, camR, 118, O, KV, kv, MATH.coral.base, d, 0.5, 8);
    const g = prog(t, T.klappt, 1.2, easeOut);
    if (g > 0) {
      const pos = (u: number, v: number): V3 => [g * (2.6 * u - 1.3), g * (2.6 * v - 1.3), 0];
      drawPlane(ctx, paramFaces(camR, pos, 12), GLASS_E, d * 0.8);
      drawParamEdge(ctx, camR, pos, {color: MATH.sky.base, alpha: 0.6 * d, width: 2});
    }
    if (kv > 0) glowStroke(ctx, path3(camR, [O, k3(KV, -1.2 * kv)]), MATH.coral.base, d * 0.45, 4);
    arr(ctx, camR, 118, O, [1, 0, 0], prog(t, T.e + 0.7, 0.7), MATH.sky.base, d);
    arr(ctx, camR, 118, O, [0, 1, 0], prog(t, T.e2, 0.7), MATH.sky.base, d);
    arr(ctx, camE, 78, O, z0(C1), prog(t, T.c1, 0.8), MATH.mint.base, d, 0.35 + bump(t, T.viel, 1.5));
    arr(ctx, camE, 78, O, z0(C2), prog(t, T.c2, 0.8), MATH.mint.base, d, 0.35 + bump(t, T.viel, 1.5));
    dot(ctx, camE, O, MATH.coral.base, d * prog(t, T.kern + 1.4, 0.5), 11, 1);
    const q = prog(t, T.lies + 0.3, 0.8);
    if (q > 0) {
      ctx.globalAlpha = 0.8 * d;
      ctx.strokeStyle = MATH.mist.base;
      ctx.fillStyle = MATH.mist.base;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(1240, 520);
      ctx.lineTo(1240, 520 + 170 * q);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(1240, 520 + 170 * q + 22);
      ctx.lineTo(1228, 520 + 170 * q - 4);
      ctx.lineTo(1252, 520 + 170 * q - 4);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }
  ctx.globalAlpha = 1;
};
