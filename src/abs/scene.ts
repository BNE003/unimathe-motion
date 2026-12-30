// U + W hat Dimension 3, also passt das ganze Bild in den Raum: Koordinaten bezüglich (u1, u2, w2).
// U = Boden, W = senkrechte Ebene über der Diagonalen, Schnitt = Gerade durch w1.
import {add3, camPath, CamP, makeCam, V3} from '../ds/canvas3d/camera';
import {arrow3, Ctx, glowStroke, path3, seg3} from '../ds/canvas3d/draw';
import {bump, easeOut, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {dot, drawParamEdge, drawPlane, GLASS_E, Param, paramFaces} from '../ivr2/world';
import {K} from './math';
import {OUTRO, T} from './timeline';

export const ORIGIN: [number, number] = [1440, 640];
const C: CamP = {th: 24, ph: 288, tg: [0.35, 0.35, 0.45], D: 17, u: 133, cx: ORIGIN[0], cy: ORIGIN[1]};
export const camAt = (t: number) =>
  makeCam(camPath(C, [{at: T.gerade - 1, dur: 4, cam: {...C, ph: 276}}, {at: T.c, dur: 5, cam: {...C, ph: 288}}, {at: T.weg - 1.5, dur: 3, cam: {...C, ph: 280, th: 20}}], t));
const O: V3 = [0, 0, 0];
const k3 = (v: V3, k: number): V3 => [v[0] * k, v[1] * k, v[2] * k];
export const sceneA = (t: number) => life(t, T.bild - 0.1, OUTRO + 0.3, 0.7, 0.4);
const A0 = -1.65;
const A1 = 2.45;
const Z0 = -1.45;
const Z1 = 2.5;
const GLASS_W = {...GLASS_E, glass: '#FFD9CC', dark: '#4A2430', rimColor: MATH.coral.base};

export const drawScene = (ctx: Ctx, t: number) => {
  const a = sceneA(t);
  if (a <= 0) return;
  const cam = camAt(t);
  const gu = prog(t, T.bild, 1.3, easeOut);
  const gw = prog(t, T.bildW, 1.3, easeOut);
  const l = prog(t, T.gerade + 0.3, 1.1);
  const inC = life(t, T.uebrig - 0.3, T.weg - 0.4, 0.6, 0.5);
  const inD = life(t, T.weg - 0.2, Infinity, 0.6);
  const base = 1 - 0.65 * inD;
  const wPlane = (z0: number, z1: number): Param => (u, v) => {
    const s = (A0 + (A1 - A0) * u) * gw;
    return [s, s, (z0 + (z1 - z0) * v) * gw];
  };
  const uPlane: Param = (u, v) => [(A0 + (A1 - A0) * u) * gu, (A0 + (A1 - A0) * v) * gu, 0];
  // Kamera steht über dem Boden: unterer Teil von W, dann U, dann oberer Teil von W
  if (gw > 0) {
    drawPlane(ctx, paramFaces(cam, wPlane(Z0, 0), 10), GLASS_W, a * 0.8);
    drawParamEdge(ctx, cam, wPlane(Z0, 0), {color: MATH.coral.base, alpha: 0.6 * a, width: 2.2});
  }
  drawPlane(ctx, paramFaces(cam, uPlane, 12), GLASS_E, a * 0.95);
  drawParamEdge(ctx, cam, uPlane, {color: MATH.sky.base, alpha: 0.85 * a, width: 2.6});
  if (gw > 0) {
    drawPlane(ctx, paramFaces(cam, wPlane(0, Z1), 10), GLASS_W, a * 0.8);
    drawParamEdge(ctx, cam, wPlane(0, Z1), {color: MATH.coral.base, alpha: 0.85 * a, width: 2.6});
  }
  if (l > 0) {
    const s = (k: number): V3 => [k, k, 0];
    glowStroke(ctx, path3(cam, [s(A0 * l), s(A1 * l)]), MATH.yellow.base, a * (0.85 + 0.15 * bump(t, T.doppelt, 2)) * (1 - 0.4 * inD), 6 + 5 * bump(t, T.doppelt, 2.2));
  }
  const arr = (v: V3, p: number, color: string, al: number, from: V3 = O, w = 0.05) => p > 0 && al > 0.01 && arrow3(ctx, cam, from, add3(from, k3(v, p)), {color, alpha: a * al, width: w, head: 0.24, glow: 0.35});
  arr(K.u2, prog(t, T.bild + 0.8, 0.8), MATH.sky.base, base);
  arr(K.w2, prog(t, T.bildW + 0.8, 0.8), MATH.coral.base, base);
  arr(K.w1, prog(t, T.gw1, 0.8), MATH.coral.base, (1 - 0.75 * inC) * base);
  arr(K.u1, prog(t, T.bild + 0.5, 0.8), MATH.sky.base, base);
  // d) Weg zu v
  if (inD > 0) {
    const sh = prog(t, T.ab, 1.6); // Fußpunkt wandert um −w1
    const foot: V3 = [K.vu[0] - sh, K.vu[1] - sh, 0];
    ctx.setLineDash([10, 9]);
    ctx.strokeStyle = MATH.mist.base;
    ctx.lineWidth = 2.4;
    ctx.globalAlpha = a * 0.7 * prog(t, T.wegW + 1, 0.5);
    seg3(ctx, cam, O, K.v);
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    arr(foot, prog(t, T.weg + 0.3, 1.1), MATH.sky.base, inD, O, 0.075);
    arr([K.v[0] - foot[0], K.v[1] - foot[1], K.v[2]], prog(t, T.wegW, 1.1), MATH.coral.base, inD, foot, 0.075);
    dot(ctx, cam, K.v, MATH.mint.base, a * prog(t, T.wegW + 0.9, 0.4), 14, 0.8);
  }
  ctx.globalAlpha = 1;
};
