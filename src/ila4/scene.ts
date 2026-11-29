// LA-V4: dieselbe Abbildung A im gewohnten Gitter und im Gitter aus b₁ = (1, 1), b₂ = (1, −1).
import {Ctx} from '../ds/canvas3d/draw';
import {bump, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {add, arrow2, col, dot2, drawAxes2, drawGrid, I2, lerpM, M2, mul, mulM, para2, sc, seg2, Win, withClip} from '../ima/kit2d';
import {A, Tm} from './math';
import {T} from './timeline';

export const W4: Win = {ox: 1180, oy: 760, u: 66, clip: [920, 200, 1840, 1010]};
const B1: [number, number] = [1, 1];
const B2: [number, number] = [1, -1];

export const kAt = (t: number) => {
  if (t < T.brille) return prog(t, T.gewohnt, 2.2);
  if (t < T.erstaunlich) return 1 - prog(t, T.brille, 1.0);
  if (t < T.bsp) return prog(t, T.erstaunlich + 0.3, 2.6);
  return prog(t, T.schickt, 2.2) + (1 - prog(t, T.bsp, 0.8)) * (t < T.schickt ? 1 : 0);
};
export const Mt = (t: number): M2 => lerpM(I2, A, Math.min(1, kAt(t)));
export const stdPhase = (t: number) => 1 - prog(t, T.brille, 1.0);
export const bPhase = (t: number) => prog(t, T.brille + 0.4, 1.0);

export const drawScene = (ctx: Ctx, t: number) => {
  const on = prog(t, T.reveal, 0.8);
  const M = Mt(t);
  const sp = stdPhase(t) * on;
  const bp = bPhase(t) * on;
  withClip(ctx, W4, () => {
    drawGrid(ctx, W4, I2, {alpha: 0.1 * on, n: 14});
    drawAxes2(ctx, W4, {alpha: 0.7 * on, x: [-4, 10.5], y: [-3.8, 8.6]});
    // gewohntes Gitter unter A
    if (sp > 0) {
      drawGrid(ctx, W4, M, {alpha: 0.42 * sp, n: 12, colA: MATH.sky.base, colB: MATH.coral.base, width: 1.5});
      para2(ctx, W4, [0, 0], col(M, 0), col(M, 1), MATH.sky.base, 0.18 * sp, MATH.sky.base, 0.6 * sp, 2);
      arrow2(ctx, W4, [0, 0], col(M, 0), {color: MATH.sky.base, alpha: sp, width: 7, head: 26, glow: 0.4});
      arrow2(ctx, W4, [0, 0], col(M, 1), {color: MATH.coral.base, alpha: sp, width: 7, head: 26, glow: 0.4});
    }
    // Gitter aus b₁, b₂ unter A
    if (bp > 0) {
      drawGrid(ctx, W4, mulM(M, Tm), {alpha: 0.5 * bp, n: 10, colA: MATH.sky.base, colB: MATH.coral.base, width: 1.6});
      const l1 = life(t, T.lb1, T.koord + 2, 0.5, 0.8);
      const l2 = life(t, T.lb2, T.koord + 2, 0.5, 0.8);
      seg2(ctx, W4, sc(B1, -6), sc(B1, 10), {color: MATH.sky.base, alpha: 0.8 * l1, width: 3, glow: true});
      seg2(ctx, W4, sc(B2, -6), sc(B2, 6), {color: MATH.coral.base, alpha: 0.8 * l2, width: 3, glow: true});
      const showB = bp * (1 - life(t, T.bsp, Infinity, 0.6));
      arrow2(ctx, W4, [0, 0], mul(M, B1), {color: MATH.sky.base, alpha: showB, width: 7, head: 26, glow: 0.4 + bump(t, T.lb1, 1.6)});
      arrow2(ctx, W4, [0, 0], mul(M, B2), {color: MATH.coral.base, alpha: showB, width: 7, head: 26, glow: 0.4 + bump(t, T.lb2, 1.6)});
    }
    // Beispiel: (2, 1)_B
    const ex = life(t, T.bsp, Infinity, 0.6);
    if (ex > 0) {
      const p0 = mul(M, sc(B1, 2));
      arrow2(ctx, W4, [0, 0], p0, {color: MATH.sky.base, alpha: ex, width: 5, head: 20, dash: [12, 8]});
      arrow2(ctx, W4, p0, add(p0, mul(M, B2)), {color: MATH.coral.base, alpha: ex, width: 5, head: 20, dash: [12, 8]});
      dot2(ctx, W4, mul(M, [3, 1]), MATH.mint.base, ex, 11, 1 + 1.5 * bump(t, T.inB, 1.6));
    }
  });
};
