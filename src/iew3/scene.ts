// EW-V3: Im Raum hat B eine Eigengerade (Faktor 5) und eine ganze Eigenebene (Faktor 3).
// Danach in der Ebene: Die Scherung hat auch eine doppelte Nullstelle, aber nur eine Eigengerade; die Einheitsmatrix behält jede Richtung.
import {Cam, CamP, camPath, makeCam, V3} from '../ds/canvas3d/camera';
import {arrow3, Ctx, glowStroke, path3} from '../ds/canvas3d/draw';
import {bump, clamp, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {arrow2, drawAxes2, drawGrid, I2, lerpM, M2, mul, P2, seg2, Win, withClip} from '../ima/kit2d';
import {dashed, drawFloor} from '../ivr2/world';
import {B, C, E1, I3, lerp3, mul3, P1, P2v, V5} from './math';
import {T} from './timeline';

const CAM_A: CamP = {th: 20, ph: 312, tg: [0.4, 1.4, 0.9], D: 14, u: 112, cx: 1330, cy: 610};
const CAM_B: CamP = {th: 24, ph: 338, tg: [0.0, 0.9, 0.7], D: 14, u: 118, cx: 1330, cy: 610};
const CAM_C: CamP = {th: 16, ph: 300, tg: [0.0, 0.9, 0.7], D: 14, u: 118, cx: 1330, cy: 610};
export const camAt = (t: number): Cam =>
  makeCam(
    camPath(
      CAM_A,
      [
        {at: T.drei, dur: 4, cam: CAM_B},
        {at: T.egal, dur: 8, cam: CAM_C},
      ],
      t,
    ),
  );

export const W3: Win = {ox: 1350, oy: 600, u: 230, clip: [900, 160, 1840, 1040]};
export const a3D = (t: number) => prog(t, T.reveal, 0.8) * (1 - prog(t, T.gesetz, 0.8));
export const a2D = (t: number) => prog(t, T.gesetz + 0.4, 0.8);

const sc = (v: V3, k: number): V3 => [v[0] * k, v[1] * k, v[2] * k];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const S2 = Math.SQRT1_2;
const pv = (phi: number, r: number): V3 => add(sc(P1, r * Math.cos(phi)), sc(P2v, r * Math.sin(phi) * S2));
export const V5s = sc(V5, 0.45);
export const E1s = sc(E1, 0.9);
// Matrizen im Lauf der Zeit
export const k5 = (t: number) => prog(t, T.streckt, 2.4) * (1 - prog(t, T.drei, 0.8));
export const kE = (t: number) => prog(t, T.ausser + 0.6, 2.2) * (1 - prog(t, T.drei, 0.8));
export const k3 = (t: number) => prog(t, T.jeder, 2.6);
export const fan = (j: number) => pv((j * Math.PI) / 4, 0.6);

const quad = (ctx: Ctx, cam: Cam, pts: V3[], fill: string, fa: number, stroke: string, sa: number, w = 2.5) => {
  const s = path3(cam, pts);
  if (s.length < 3) return;
  ctx.beginPath();
  s.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  if (fa > 0) {
    ctx.globalAlpha = fa;
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (sa > 0) {
    ctx.globalAlpha = sa;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = w;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
};

const draw3D = (ctx: Ctx, t: number, on: number) => {
  const cam = camAt(t);
  drawFloor(ctx, cam, {alpha: 0.22 * on, n: 6, fadeR: 6});
  ctx.strokeStyle = MATH.mist.base;
  ctx.lineWidth = 2.4;
  for (const [a, b] of [
    [[-2.6, 0, 0], [3.8, 0, 0]],
    [[0, -2.6, 0], [0, 4.8, 0]],
    [[0, 0, -1.4], [0, 0, 3.2]],
  ] as [V3, V3][]) {
    const s = path3(cam, [a, b]);
    if (s.length === 2) {
      ctx.globalAlpha = 0.75 * on;
      ctx.beginPath();
      ctx.moveTo(s[0][0], s[0][1]);
      ctx.lineTo(s[1][0], s[1][1]);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
  // Eigenebene x + z = 0
  const pl = on * prog(t, T.drei + 0.8, 1.2);
  if (pl > 0.005) {
    const R = 1.9;
    const corners = [pv(Math.atan2(1, 1), R * Math.SQRT2), pv(Math.atan2(1, -1), R * Math.SQRT2), pv(Math.atan2(-1, -1), R * Math.SQRT2), pv(Math.atan2(-1, 1), R * Math.SQRT2)];
    quad(ctx, cam, corners, MATH.mint.base, 0.11 * pl, MATH.mint.base, 0.55 * pl);
    for (const s of [-1.2, -0.4, 0.4, 1.2]) {
      glowStroke(ctx, path3(cam, [add(sc(P1, s), sc(P2v, -R * S2)), add(sc(P1, s), sc(P2v, R * S2))]), MATH.mint.base, 0.12 * pl, 1.2);
      glowStroke(ctx, path3(cam, [add(sc(P1, -R), sc(P2v, s * S2)), add(sc(P1, R), sc(P2v, s * S2))]), MATH.mint.base, 0.12 * pl, 1.2);
    }
  }
  // Eigengerade durch (1, 2, 1)
  const ln = on * life(t, T.fuenf - 0.2, T.drei + 0.6, 0.8, 0.8);
  const lnBack = on * prog(t, T.liefert, 1.0) * 0.6;
  dashed(ctx, cam, sc(V5, -1.1), sc(V5, 2.6), MATH.coral.base, 0.8 * Math.max(ln, lnBack), 2.6);
  // e₁ und sein Bild
  const e = on * life(t, T.ausser, T.drei, 0.6, 0.8);
  if (e > 0.005) {
    dashed(ctx, cam, [-1.2, 0, 0], [4.2, 0, 0], MATH.chalk.base, 0.5 * e, 2);
    arrow3(ctx, cam, [0, 0, 0], E1s, {color: MATH.chalk.base, alpha: 0.6 * e, width: 0.04, head: 0.16, glow: 0.2});
    arrow3(ctx, cam, [0, 0, 0], mul3(lerp3(I3, B, kE(t)), E1s), {color: MATH.yellow.base, alpha: e, width: 0.05, head: 0.2, glow: 0.4});
  }
  // Pfeil auf der Eigengeraden
  const v = on * life(t, T.fuenf + 0.4, T.drei + 0.4, 0.6, 0.8);
  arrow3(ctx, cam, [0, 0, 0], mul3(lerp3(I3, B, k5(t)), V5s), {color: MATH.coral.base, alpha: v, width: 0.055, head: 0.22, glow: 0.4 + bump(t, T.streckt + 2.4, 1.6)});
  // Fächer und Quadrat in der Ebene
  const f = on * prog(t, T.ebene, 0.8);
  if (f > 0.005) {
    const k = 1 + 2 * k3(t);
    quad(ctx, cam, [[0, 0, 0], sc(fan(0), k), add(sc(fan(0), k), sc(fan(2), k)), sc(fan(2), k)], MATH.mint.base, 0.22 * f * prog(t, T.jeder, 0.6), MATH.mint.base, 0.8 * f * prog(t, T.jeder, 0.6), 2.5);
    for (let j = 0; j < 8; j++) arrow3(ctx, cam, [0, 0, 0], sc(fan(j), k), {color: MATH.mint.base, alpha: f, width: 0.04, head: 0.17, glow: 0.3 + 0.6 * bump(t, T.jeder + 2.6, 1.6)});
  }
};

// 2D: Scherung C, zwischendurch die Einheitsmatrix
export const kC = (t: number) => clamp(prog(t, T.scherung + 1.6, 2.2) - prog(t, T.einheit + 0.4, 1.6) + prog(t, T.alg + 0.2, 1.6));
export const M2At = (t: number): M2 => lerpM(I2, C, kC(t));
const N = 16;
const dir = (j: number): P2 => [Math.cos((j * 2 * Math.PI) / N), Math.sin((j * 2 * Math.PI) / N)];

const draw2D = (ctx: Ctx, t: number, on: number) => {
  const M = M2At(t);
  const hl = prog(t, T.nur, 0.6);
  withClip(ctx, W3, () => {
    drawGrid(ctx, W3, I2, {alpha: 0.12 * on, n: 5});
    drawGrid(ctx, W3, M, {alpha: 0.3 * on, n: 5, colA: MATH.lavender.base, colB: MATH.lavender.base, width: 1.4});
    drawAxes2(ctx, W3, {alpha: 0.6 * on, x: [-2.1, 2.1], y: [-1.9, 1.9]});
    seg2(ctx, W3, [-2.2, 0], [2.2, 0], {color: MATH.mint.base, alpha: 0.8 * on * hl, width: 3, dash: [16, 12]});
    for (let j = 0; j < N; j++) {
      const p = dir(j);
      const q = mul(M, p);
      const cr = p[0] * q[1] - p[1] * q[0];
      const stays = Math.abs(cr) < 0.01 ? 1 : 0;
      arrow2(ctx, W3, [0, 0], p, {color: MATH.chalk.base, alpha: 0.18 * on, width: 3, head: 12});
      const col = stays && hl > 0.5 ? MATH.mint.base : MATH.lavender.base;
      arrow2(ctx, W3, [0, 0], q, {color: col, alpha: on, width: 5, head: 18, glow: stays * hl * 0.5});
    }
  });
};

export const drawScene = (ctx: Ctx, t: number) => {
  const a = a3D(t);
  if (a > 0.005) draw3D(ctx, t, a);
  const b = a2D(t);
  if (b > 0.005) draw2D(ctx, t, b);
};
