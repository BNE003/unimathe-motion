// DE-V4: Gitter unter B, dann unter A·B; Inverse, Verdopplung und ein schräges Kästchen.
import {Ctx} from '../ds/canvas3d/draw';
import {life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {arrow2, col, drawAxes2, drawGrid, I2, lerpM, M2, mul, para2, Win, withClip} from '../ima/kit2d';
import {A, AB, AINV, B, TWO} from './math';
import {T} from './timeline';

export const W4: Win = {ox: 1250, oy: 780, u: 105, clip: [920, 200, 1840, 1010]};
export const Mt = (t: number): M2 => {
  if (t < T.aS) return lerpM(I2, B, prog(t, T.bQ + 0.4, 2.0));
  if (t < T.mehr) return lerpM(B, AB, prog(t, T.aS + 0.4, 2.0));
  if (t < T.falle) return t < T.inverse ? lerpM(AB, I2, prog(t, T.mehr, 1.0)) : lerpM(I2, AINV, prog(t, T.inverse + 0.6, 1.6));
  if (t < T.gitter) return t < T.beide ? lerpM(AINV, I2, prog(t, T.falle, 0.8)) : lerpM(I2, TWO, prog(t, T.beide + 0.6, 1.6));
  return lerpM(TWO, A, prog(t, T.gitter, 1.4));
};

export const drawScene = (ctx: Ctx, t: number) => {
  const on = prog(t, T.reveal, 0.8);
  const M = Mt(t);
  withClip(ctx, W4, () => {
    drawGrid(ctx, W4, I2, {alpha: 0.12 * on, n: 12});
    drawGrid(ctx, W4, M, {alpha: 0.4 * on, n: 12, colA: MATH.sky.base, colB: MATH.coral.base, width: 1.5});
    drawAxes2(ctx, W4, {alpha: 0.7 * on, x: [-3.2, 5.6], y: [-2, 7.4]});
    para2(ctx, W4, [0, 0], col(M, 0), col(M, 1), MATH.sky.base, 0.26 * on, MATH.sky.base, 0.9 * on, 2.5);
    // schräges Kästchen (S6): gleicher Faktor
    const sk = life(t, T.gitter + 0.6, T.merke + 2, 0.6, 0.6);
    if (sk > 0) para2(ctx, W4, mul(M, [-1, 2]), mul(M, [1, 1]), mul(M, [0, 1]), MATH.mint.base, 0.25 * sk, MATH.mint.base, 0.9 * sk, 2.5);
    arrow2(ctx, W4, [0, 0], col(M, 1), {color: MATH.coral.base, alpha: on, width: 7, head: 26, glow: 0.4});
    arrow2(ctx, W4, [0, 0], col(M, 0), {color: MATH.sky.base, alpha: on, width: 7, head: 26, glow: 0.4});
  });
};
