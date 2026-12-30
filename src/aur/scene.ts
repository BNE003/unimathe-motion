// Teil d) im Raum: x + y = k für ganze k sind parallele Ebenen, der halbierte Pfeil endet dazwischen.
import {makeCam, V3} from '../ds/canvas3d/camera';
import {arrow3, Ctx, glowStroke, path3, seg3} from '../ds/canvas3d/draw';
import {bump, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {dot, drawParamEdge, drawPlane, GLASS_E, paramFaces} from '../ivr2/world';
import {V} from './math';
import {OUTRO, T} from './timeline';

export const ORIGIN: [number, number] = [1430, 585];
export const cam = makeCam({th: 44, ph: 298, tg: [0.25, 0.25, 0], D: 14, u: 200, cx: ORIGIN[0], cy: ORIGIN[1]});
export const KS = [2, 1, 0, -1]; // von hinten nach vorn
const R = 1.0;
const H = 0.45;
export const plane = (k: number) => (u: number, v: number): V3 => {
  const s = R * (2 * u - 1);
  return [k / 2 + s, k / 2 - s, H * (2 * v - 1)];
};
export const planeAt = (k: number) => T.dEb + 0.3 + 0.3 * (k + 1);
export const sceneA = (t: number) => life(t, T.dEb - 0.2, OUTRO + 0.3, 0.7, 0.4);
export const tip = (t: number): V3 => {
  const k = 1 - 0.5 * prog(t, T.dHalb + 0.3, 1.2);
  return [V[0] * k, V[1] * k, V[2] * k];
};
export const drawScene = (ctx: Ctx, t: number) => {
  const a = sceneA(t);
  if (a <= 0) return;
  // Schnitt jeder Ebene mit z = 0: dort liegen Pfeil und Spitze
  const spur = (k: number) => path3(cam, [plane(k)(0, 0.5), plane(k)(1, 0.5)]);
  ctx.strokeStyle = MATH.mist.base;
  ctx.lineWidth = 2.4;
  ctx.globalAlpha = 0.7 * a;
  seg3(ctx, cam, [-1.7, 0, 0], [2.3, 0, 0]);
  seg3(ctx, cam, [0, -1.5, 0], [0, 2.3, 0]);
  seg3(ctx, cam, [0, 0, -0.8], [0, 0, 1]);
  ctx.globalAlpha = 1;
  for (const k of KS) {
    const p = prog(t, planeAt(k), 0.7) * a;
    if (p <= 0) continue;
    const hot = (k === 0 ? bump(t, T.dNull, 1.4) : 0) + (k === 1 ? bump(t, T.dVE, 1.4) : 0);
    drawPlane(ctx, paramFaces(cam, plane(k), 10), GLASS_E, p * 0.75);
    drawParamEdge(ctx, cam, plane(k), {color: MATH.sky.base, alpha: p * (0.7 + 0.3 * hot), width: 2.4 + 3 * hot});
    glowStroke(ctx, spur(k), MATH.sky.base, p * (0.55 + 0.45 * hot), 3 + 3 * hot);
  }
  const v = prog(t, T.dV + 0.3, 0.9);
  dot(ctx, cam, [0, 0, 0], MATH.chalk.base, a * prog(t, T.dNull, 0.4), 8, 0.4);
  if (v > 0) {
    const g = prog(t, T.dHalb + 0.3, 1.2);
    if (g > 0) arrow3(ctx, cam, [0, 0, 0], V, {color: MATH.yellow.base, alpha: 0.28 * a, width: 0.03, head: 0.16});
    const q = tip(t);
    arrow3(ctx, cam, [0, 0, 0], [q[0] * v, q[1] * v, q[2] * v], {color: MATH.yellow.base, alpha: a, width: 0.045, head: 0.17, glow: 0.4 + bump(t, T.dZw, 1.5)});
  }
  ctx.globalAlpha = 1;
};
