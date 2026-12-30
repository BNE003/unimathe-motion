// Die beiden Eigenräume im Raum: Ebene zur −1, Gerade zur 4.
import {camPath, CamP, makeCam, V3} from '../ds/canvas3d/camera';
import {arrow3, Ctx, glowStroke, path3, seg3} from '../ds/canvas3d/draw';
import {GlassStyle} from '../ds/canvas3d/mesh';
import {bump, easeOut, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {drawParamEdge, drawPlane, paramFaces} from '../ivr2/world';
import {V1, V2, V3_} from './math';
import {OUTRO, T} from './timeline';

export const ORIGIN: [number, number] = [1500, 620];
const GLASS: GlassStyle = {glass: '#FFE3DB', dark: '#3A2140', rimColor: MATH.coral.base, front: 0.16, back: 0.45};
const C: CamP = {th: 20, ph: 124, tg: [0, 0, 0], D: 16, u: 106, cx: ORIGIN[0], cy: ORIGIN[1]};
export const camAt = (t: number) =>
  makeCam(camPath(C, [{at: T.ebene, dur: 5, cam: {...C, ph: 134}}, {at: T.v3 - 0.5, dur: 5, cam: {...C, ph: 129}}, {at: T.probe, dur: 6, cam: {...C, ph: 131}}], t));
const O: V3 = [0, 0, 0];
const k3 = (v: V3, k: number): V3 => [v[0] * k, v[1] * k, v[2] * k];
const comb = (a: number, b: number): V3 => [a * V1[0] + b * V2[0], a * V1[1] + b * V2[1], a * V1[2] + b * V2[2]];
export const sceneA = (t: number) => life(t, T.ebene - 0.6, OUTRO + 0.3, 0.8, 0.4);

export const drawScene = (ctx: Ctx, t: number) => {
  const a = sceneA(t);
  if (a <= 0) return;
  const cam = camAt(t);
  ctx.strokeStyle = MATH.mist.base;
  ctx.lineWidth = 2.4;
  ctx.globalAlpha = 0.7 * a;
  seg3(ctx, cam, [-2.7, 0, 0], [2.7, 0, 0]);
  seg3(ctx, cam, [0, -2.7, 0], [0, 2.7, 0]);
  seg3(ctx, cam, [0, 0, -2.5], [0, 0, 2.5]);
  ctx.globalAlpha = 1;

  const line = prog(t, T.gerade - 0.2, 1.2);
  // Kamera steht auf der Seite x + 2y + z > 0, dort liegt v3; der Rest der Geraden liegt hinter der Ebene
  if (line > 0) glowStroke(ctx, path3(cam, [O, k3(V3_, -1.1 * line)]), MATH.sky.base, a * 0.75, 5);
  const g = prog(t, T.ebene + 1.6, 1.5, easeOut);
  if (g > 0) {
    const R = 1.4 * g;
    const pos = (u: number, v: number) => comb(R * (2 * u - 1), R * (2 * v - 1));
    drawPlane(ctx, paramFaces(cam, pos, 12), GLASS, a * 0.95);
    drawParamEdge(ctx, cam, pos, {color: MATH.coral.base, alpha: 0.85 * a, width: 2.6});
  }
  const arr = (v: V3, at: number, color: string, hit: number) => {
    const k = prog(t, at, 0.9);
    if (k > 0) arrow3(ctx, cam, O, k3(v, k), {color, alpha: a, width: 0.075, head: 0.3, glow: 0.35 + bump(t, hit, 1.6)});
  };
  arr(V1, T.v1e, MATH.coral.base, T.wechs);
  arr(V2, T.v2e, MATH.coral.base, T.wechs);
  if (line > 0) glowStroke(ctx, path3(cam, [O, k3(V3_, 1.3 * line)]), MATH.sky.base, a * 0.75, 5);
  arr(V3_, T.v3 + 1.4, MATH.sky.base, T.mal4);
  ctx.globalAlpha = 1;
};
