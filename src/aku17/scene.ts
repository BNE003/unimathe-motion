// Das Bild von A in den Koordinaten zur Basis a1, a2, a4: a3 = 2a1 − a2 und a5 = 2a2 − a4 liegen in Ebenen.
import {camPath, CamP, makeCam, V3} from '../ds/canvas3d/camera';
import {arrow3, Ctx} from '../ds/canvas3d/draw';
import {bump, easeOut, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {dashed, drawParamEdge, drawPlane, GLASS_E, paramFaces} from '../ivr2/world';
import {OUTRO, T} from './timeline';

export const ORIGIN: [number, number] = [1470, 620];
const C: CamP = {th: 24, ph: 232, tg: [0, 0, 0], D: 14, u: 154, cx: ORIGIN[0], cy: ORIGIN[1]};
export const camAt = (t: number) => makeCam(camPath(C, [{at: T.ebene - 0.4, dur: 4, cam: {...C, ph: 222}}, {at: T.c2, dur: 5, cam: {...C, ph: 238, th: 19}}], t));
export const P1: V3 = [1, 0, 0];
export const P2: V3 = [0, 1, 0];
export const P4: V3 = [0, 0, 1];
export const P3: V3 = [2, -1, 0];
export const P5: V3 = [0, 2, -1];
const O: V3 = [0, 0, 0];
const k3 = (v: V3, k: number): V3 => [v[0] * k, v[1] * k, v[2] * k];
export const sceneA = (t: number) => life(t, T.cD - 0.2, OUTRO + 0.3, 0.8, 0.4);

export const drawScene = (ctx: Ctx, t: number) => {
  const a = sceneA(t);
  if (a <= 0) return;
  const cam = camAt(t);
  const second = t > T.c2;
  const dim24 = 1 - 0.65 * prog(t, T.c2, 0.8);
  const ar = (v: V3, at: number, color: string, al = 1, hit = 0) => {
    const k = prog(t, at, 0.9);
    if (k > 0) arrow3(ctx, cam, O, k3(v, k), {color, alpha: a * al, width: 0.06, head: 0.24, glow: 0.35 + hit});
  };
  const d1 = () => ar(P1, T.cD, MATH.sky.base, 1 - 0.6 * life(t, T.ebene, T.c2, 0.6, 0.6));
  const d2 = () => ar(P2, T.cD + 0.3, MATH.sky.base, dim24);
  const d4 = () => ar(P4, T.cD + 0.6, MATH.sky.base, dim24);
  const d3 = () => ar(P3, T.a3 + 0.8, MATH.coral.base, 1 - 0.6 * life(t, T.ebene, T.c2, 0.6, 0.6));
  const d5 = () => ar(P5, T.a5 + 0.8, MATH.coral.base, 1, bump(t, T.ebene, 1.6) + bump(t, T.vor, 1.6));
  const plane = (pos: (u: number, v: number) => V3, al: number) => {
    drawPlane(ctx, paramFaces(cam, pos, 12), GLASS_E, al);
    drawParamEdge(ctx, cam, pos, {color: MATH.sky.base, alpha: 0.8 * al, width: 2.4});
  };
  const h3 = life(t, T.a3, T.e2, 0.4, 0.5) * a;
  dashed(ctx, cam, O, k3(P1, 2), MATH.sky.base, h3, 3);
  dashed(ctx, cam, k3(P1, 2), P3, MATH.sky.base, h3, 3);
  const h5 = life(t, T.a5, T.keine, 0.4, 0.5) * a;
  if (!second) {
    // Kamera steht bei x < 0: a1 und a3 liegen hinter der Ebene x = 0
    d1();
    d3();
    const g = prog(t, T.ebene, 1.3, easeOut);
    if (g > 0) plane((u, v) => [0, 0.55 + 1.85 * g * (2 * u - 1), 0.1 + 1.5 * g * (2 * v - 1)], a);
    dashed(ctx, cam, O, k3(P2, 2), MATH.sky.base, h5, 3);
    dashed(ctx, cam, k3(P2, 2), P5, MATH.sky.base, h5, 3);
    d2();
    d4();
    d5();
  } else {
    const o = 1 - prog(t, T.c2, 0.6);
    if (o > 0) plane((u, v) => [0, 0.55 + 1.85 * (2 * u - 1), 0.1 + 1.5 * (2 * v - 1)], a * o);
    d5();
    const g = prog(t, T.c2 + 0.8, 1.3, easeOut);
    if (g > 0) plane((u, v) => [0.85 + 1.4 * g * (2 * u - 1), 1.45 * g * (2 * v - 1), 0], a);
    d2();
    d4();
    d1();
    d3();
  }
  ctx.globalAlpha = 1;
};
