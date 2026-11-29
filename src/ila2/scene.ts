// LA-V2: Das schräge Gitter aus b₁, b₂ wandert unter f mit; jeder Punkt behält seine Gitterkoordinaten.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {add, arrow2, dot2, drawAxes2, drawGrid, I2, lerpM, M2, mul, mulM, sc, seg2, Win, withClip} from '../ima/kit2d';
import {B1, B2, Bmat, F, FB1, FB2} from './math';
import {T} from './timeline';

export const W2: Win = {ox: 1250, oy: 690, u: 92, clip: [920, 200, 1840, 1010]};
export const kMap = (t: number) => prog(t, T.linear + 0.2, 2.6);
export const Mt = (t: number): M2 => lerpM(I2, F, kMap(t));

export const drawScene = (ctx: Ctx, t: number) => {
  const on = prog(t, T.reveal, 0.8);
  const M = Mt(t);
  const m = (p: [number, number]) => mul(M, p);
  withClip(ctx, W2, () => {
    drawGrid(ctx, W2, I2, {alpha: 0.12 * on, n: 12});
    drawAxes2(ctx, W2, {alpha: 0.7 * on, x: [-3.4, 6.4], y: [-3.4, 5.4]});
    // schräges Gitter aus b₁, b₂ (wandert mit)
    const gA = Math.max(0.25 * prog(t, T.b2 + 1.0, 1.0), prog(t, T.schraeg, 0.8) * (0.55 + 0.25 * bump(t, T.wandert, 2.0)));
    drawGrid(ctx, W2, mulM(M, Bmat), {alpha: gA * on, n: 8, colA: MATH.sky.base, colB: MATH.coral.base, width: 1.6});
    // Ziel-Bilder f(b₁), f(b₂) als gestrichelte Vorschau
    const ghost = life(t, T.b1 + 1.6, T.linear + 1.0, 0.6, 0.6);
    arrow2(ctx, W2, [0, 0], FB1, {color: MATH.sky.base, alpha: 0.6 * ghost, width: 4, head: 20, dash: [12, 9]});
    arrow2(ctx, W2, [0, 0], FB2, {color: MATH.coral.base, alpha: 0.6 * ghost * prog(t, T.b2 + 1.6, 0.6), width: 4, head: 20, dash: [12, 9]});
    // b₁, b₂ (bzw. ihre Bilder)
    arrow2(ctx, W2, [0, 0], m(B1), {color: MATH.sky.base, alpha: on * prog(t, T.b1, 0.7), width: 7, head: 26, glow: 0.4});
    arrow2(ctx, W2, [0, 0], m(B2), {color: MATH.coral.base, alpha: on * prog(t, T.b2, 0.7), width: 7, head: 26, glow: 0.4});
    // v = 2b₁ + b₂ als Schritte im schrägen Gitter
    const vA = life(t, T.v, T.matrix + 0.5, 0.6, 0.6);
    if (vA > 0) {
      const s1 = prog(t, T.bauen + 0.4, 0.8);
      const s2 = prog(t, T.bauen + 1.3, 0.8);
      const s3 = prog(t, T.bauen + 2.2, 0.8);
      if (s1 > 0) arrow2(ctx, W2, [0, 0], m(sc(B1, s1)), {color: MATH.sky.base, alpha: vA, width: 5, head: 20, dash: [12, 8]});
      if (s2 > 0) arrow2(ctx, W2, m(B1), m(add(B1, sc(B1, s2))), {color: MATH.sky.base, alpha: vA, width: 5, head: 20, dash: [12, 8]});
      if (s3 > 0) arrow2(ctx, W2, m(sc(B1, 2)), m(add(sc(B1, 2), sc(B2, s3))), {color: MATH.coral.base, alpha: vA, width: 5, head: 20, dash: [12, 8]});
      dot2(ctx, W2, m([3, 1]), MATH.mint.base, vA * prog(t, T.v, 0.6), 11, 1 + 1.6 * bump(t, T.landet + 1.0, 1.6));
    }
    // Bilder von e₁ und e₂
    const e1 = life(t, T.e1, T.frei + 0.5, 0.6, 0.6);
    const e2 = life(t, T.e2, T.frei + 0.5, 0.6, 0.6);
    if (e1 > 0) {
      seg2(ctx, W2, [0, 0], sc(m(B1), 0.5), {color: MATH.sky.base, alpha: 0.7 * e1, width: 3, dash: [8, 7]});
      seg2(ctx, W2, sc(m(B1), 0.5), add(sc(m(B1), 0.5), sc(m(B2), 0.5)), {color: MATH.coral.base, alpha: 0.7 * e1, width: 3, dash: [8, 7]});
      arrow2(ctx, W2, [0, 0], m([1, 0]), {color: MATH.chalk.base, alpha: e1 * prog(t, T.e1 + 1.8, 0.7), width: 6, head: 22, glow: 0.4});
    }
    if (e2 > 0) {
      seg2(ctx, W2, [0, 0], sc(m(B1), 0.5), {color: MATH.sky.base, alpha: 0.7 * e2, width: 3, dash: [8, 7]});
      seg2(ctx, W2, sc(m(B1), 0.5), add(sc(m(B1), 0.5), sc(m(B2), -0.5)), {color: MATH.coral.base, alpha: 0.7 * e2, width: 3, dash: [8, 7]});
      arrow2(ctx, W2, [0, 0], m([0, 1]), {color: MATH.chalk.base, alpha: e2 * prog(t, T.e2 + 1.8, 0.7), width: 6, head: 22, glow: 0.4});
    }
  });
};
