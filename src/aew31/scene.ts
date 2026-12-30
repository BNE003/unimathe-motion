// Die beiden Eigenräume im Raum: Ebene zur 2, Gerade zur −1.
import {camPath, CamP, makeCam, V3} from '../ds/canvas3d/camera';
import {arrow3, Ctx, glowStroke, path3, seg3} from '../ds/canvas3d/draw';
import {bump, easeOut, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {dot, drawParamEdge, drawPlane, GLASS_E, paramFaces} from '../ivr2/world';
import {V1, V2, V3_} from './math';
import {OUTRO, T} from './timeline';

export const ORIGIN: [number, number] = [1500, 610];
const C: CamP = {th: 17, ph: 262, tg: [0, 0, 0], D: 16, u: 97, cx: ORIGIN[0], cy: ORIGIN[1]};
export const camAt = (t: number) =>
  makeCam(camPath(C, [{at: T.ebene - 0.3, dur: 4, cam: {...C, ph: 284}}, {at: T.gerade - 1.5, dur: 4, cam: {...C, ph: 266}}, {at: T.d, dur: 6, cam: {...C, ph: 260}}], t));
const O: V3 = [0, 0, 0];
const k3 = (v: V3, k: number): V3 => [v[0] * k, v[1] * k, v[2] * k];
export const comb = (a: number, b: number): V3 => [a * V1[0] + b * V2[0], a * V1[1] + b * V2[1], a * V1[2] + b * V2[2]];
export const sceneA = (t: number) => life(t, T.frei - 0.6, OUTRO + 0.3, 0.8, 0.4);
// u schrumpft auf den Nullvektor
export const uAt = (t: number): V3 => k3(comb(0.95, 0.5), 1 - prog(t, T.null + 0.7, 1.7));

export const drawScene = (ctx: Ctx, t: number) => {
  const a = sceneA(t);
  if (a <= 0) return;
  const cam = camAt(t);
  ctx.strokeStyle = MATH.mist.base;
  ctx.lineWidth = 2.4;
  ctx.globalAlpha = 0.7 * a;
  seg3(ctx, cam, [-2.9, 0, 0], [2.9, 0, 0]);
  seg3(ctx, cam, [0, -2.9, 0], [0, 2.9, 0]);
  seg3(ctx, cam, [0, 0, -2.9], [0, 0, 2.9]);
  ctx.globalAlpha = 1;

  const line = prog(t, T.gerade - 0.4, 1.2);
  const lineNear = () => line > 0 && glowStroke(ctx, path3(cam, [O, k3(V3_, -1.05 * line)]), MATH.coral.base, a * 0.75, 5);
  const lineFar = () => line > 0 && glowStroke(ctx, path3(cam, [O, k3(V3_, 1.3 * line)]), MATH.coral.base, a * 0.75, 5);
  // Kamera steht auf der Seite, auf der x − y + z > 0 ist; dort liegt −v3, also v3 zuerst
  lineFar();
  const kv = prog(t, T.genauV + 1.2, 0.9);
  const dim = 1 - 0.55 * life(t, T.u, T.c3, 0.6, 0.6);
  if (kv > 0) arrow3(ctx, cam, O, k3(V3_, kv), {color: MATH.coral.base, alpha: a * dim, width: 0.075, head: 0.3, glow: 0.35 + bump(t, T.c3, 1.4)});
  const g = prog(t, T.ebene - 0.3, 1.5, easeOut);
  if (g > 0) {
    const R = 1.75 * g;
    const pos = (u: number, v: number) => comb(R * (2 * u - 1), R * (2 * v - 1));
    drawPlane(ctx, paramFaces(cam, pos, 12), GLASS_E, a * 0.95);
    drawParamEdge(ctx, cam, pos, {color: MATH.sky.base, alpha: 0.85 * a, width: 2.6});
  }
  lineNear();
  const k1 = prog(t, T.basis, 0.9);
  const k2 = prog(t, T.basis + 0.6, 0.9);
  if (k1 > 0) arrow3(ctx, cam, O, k3(V1, k1), {color: MATH.sky.base, alpha: a * dim, width: 0.075, head: 0.3, glow: 0.35 + bump(t, T.c12, 1.6)});
  if (k2 > 0) arrow3(ctx, cam, O, k3(V2, k2), {color: MATH.sky.base, alpha: a * dim, width: 0.075, head: 0.3, glow: 0.35 + bump(t, T.c12, 1.6)});
  // u und die beiden Forderungen an Au
  const ua = life(t, T.u, T.c12, 0.4, 0.6) * a;
  if (ua > 0) {
    const u = uAt(t);
    const len = Math.hypot(...u);
    const kd = prog(t, T.verd - 0.1, 0.9);
    const ku = prog(t, T.umd, 0.9);
    if (len > 0.12) {
      if (kd > 0) arrow3(ctx, cam, O, k3(u, 1 + kd), {color: MATH.mint.base, alpha: ua, width: 0.06, head: 0.28, glow: 0.4});
      if (ku > 0) arrow3(ctx, cam, O, k3(u, 1 - 2 * ku), {color: MATH.lavender.base, alpha: ua, width: 0.06, head: 0.28, glow: 0.4});
      arrow3(ctx, cam, O, k3(u, prog(t, T.u, 0.8)), {color: MATH.yellow.base, alpha: ua, width: 0.09, head: 0.33, glow: 0.5});
    }
    dot(ctx, cam, O, MATH.yellow.base, ua * prog(t, T.null + 1.8, 0.5), 12, 1);
  }
  ctx.globalAlpha = 1;
};
