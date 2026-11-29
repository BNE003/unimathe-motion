// DE-V2: das Parallelogramm zweier Spalten unter den drei Regeln; zwei Scherungen machen es zum Rechteck.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {arrow2, drawAxes2, drawGrid, I2, L2, P2, para2, seg2, Win, withClip} from '../ima/kit2d';
import {A0, A1, B0, B1, det2} from './math';
import {T} from './timeline';

export const W2: Win = {ox: 1150, oy: 800, u: 110, clip: [920, 200, 1840, 1010]};
export const colsAt = (t: number): [P2, P2] => {
  let a: P2 = [1, 0];
  let b: P2 = [0, 1];
  a = L2(a, [2, 0], prog(t, T.zwei + 0.6, 1.2));
  b = L2(b, [1.5, 1], prog(t, T.schieb + 1.0, 1.6));
  b = L2(b, [1, 0], prog(t, T.drittens + 0.5, 1.4));
  if (t >= T.vertausch) {
    const back = prog(t, T.vertausch, 0.6);
    b = L2(b, [0, 1], back);
    const k = prog(t, T.vertausch + 0.8, 1.6);
    const a2 = L2([2, 0], [0, 1], k);
    const b2 = L2(b, [2, 0], k);
    a = a2;
    b = b2;
  }
  if (t >= T.rechnen) {
    const k = prog(t, T.rechnen, 1.2);
    a = L2(a, A0, k);
    b = L2(b, B0, k);
  }
  b = L2(b, B1, prog(t, T.schiebe + 1.0, 2.0));
  a = L2(a, A1, prog(t, T.erste + 0.8, 2.0));
  return [a, b];
};

export const drawScene = (ctx: Ctx, t: number) => {
  const on = prog(t, T.reveal, 0.8);
  const [a, b] = colsAt(t);
  const d = det2(a, b);
  withClip(ctx, W2, () => {
    drawGrid(ctx, W2, I2, {alpha: 0.16 * on, n: 12});
    drawAxes2(ctx, W2, {alpha: 0.7 * on, x: [-2.2, 6.4], y: [-2, 5.6]});
    // Schiebeweg der Scherungen
    seg2(ctx, W2, B0, B1, {color: MATH.coral.base, alpha: 0.6 * life(t, T.schiebe + 0.6, T.senkrecht + 2, 0.5, 0.6), width: 2.5, dash: [10, 8]});
    seg2(ctx, W2, A0, A1, {color: MATH.sky.base, alpha: 0.6 * life(t, T.erste + 0.4, T.flaeche + 2, 0.5, 0.6), width: 2.5, dash: [10, 8]});
    const neg = d < -1e-6;
    para2(ctx, W2, [0, 0], a, b, neg ? MATH.coral.base : MATH.sky.base, 0.28 * on, neg ? MATH.coral.base : MATH.sky.base, 0.9 * on, 2.5);
    arrow2(ctx, W2, [0, 0], b, {color: MATH.coral.base, alpha: on, width: 7, head: 26, glow: 0.4 + bump(t, T.schiebe + 1.0, 2.0)});
    arrow2(ctx, W2, [0, 0], a, {color: MATH.sky.base, alpha: on, width: 7, head: 26, glow: 0.4 + bump(t, T.erste + 0.8, 2.0)});
  });
};
