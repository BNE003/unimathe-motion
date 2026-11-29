// DE-V1: Das Gitter unter A = (a | b); dann dreht sich b, die vorzeichenbehaftete Fläche geht durch null ins Negative.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {arrow2, drawAxes2, drawGrid, I2, lerpM, M2, mul, P2, para2, px, Win, withClip} from '../ima/kit2d';
import {a, A, bAt, b0, detAB, TH0, TH1} from './math';
import {T} from './timeline';

export const W1: Win = {ox: 1150, oy: 760, u: 92, clip: [920, 200, 1840, 1010]};
// Drehwinkel der zweiten Spalte
export const thAt = (t: number) => {
  const go0 = prog(t, T.kleiner - 0.6, Math.max(1.5, T.nullL + 0.8 - (T.kleiner - 0.6)));
  const go1 = prog(t, T.weiter, 2.6);
  const back = prog(t, T.nullDet, 1.6);
  const ret = prog(t, T.betrag, 1.6);
  let th = TH0 * go0 + (TH1 - TH0) * go1;
  th = th + (TH0 - th) * back;
  return th * (1 - ret);
};
export const bNow = (t: number): P2 => (t < T.dreh ? b0 : bAt(thAt(t)));
export const Mt = (t: number): M2 => {
  if (t < T.dreh) return lerpM(I2, A, prog(t, T.para, 2.2));
  const b = bNow(t);
  return [
    [a[0], b[0]],
    [a[1], b[1]],
  ];
};

const arc = (ctx: Ctx, w: Win, from: number, to: number, r: number, color: string, alpha: number) => {
  if (alpha <= 0.005) return;
  const o = px(w, [0, 0]);
  const R = r * w.u;
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(o[0], o[1], R, -from, -to, to > from);
  ctx.stroke();
  // Pfeilspitze am Ende
  const ex = o[0] + R * Math.cos(-to);
  const ey = o[1] + R * Math.sin(-to);
  const dir = to > from ? -1 : 1;
  const tx = -Math.sin(-to) * dir;
  const ty = Math.cos(-to) * dir;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(ex + tx * 14, ey + ty * 14);
  ctx.lineTo(ex - ty * 8, ey + tx * 8);
  ctx.lineTo(ex + ty * 8, ey - tx * 8);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
};

export const drawScene = (ctx: Ctx, t: number) => {
  const on = prog(t, T.reveal, 0.8);
  const M = Mt(t);
  const b = [M[0][1], M[1][1]] as P2;
  const d = detAB(b);
  withClip(ctx, W1, () => {
    drawGrid(ctx, W1, I2, {alpha: 0.12 * on, n: 12});
    drawGrid(ctx, W1, M, {alpha: 0.4 * on, n: 12, colA: MATH.sky.base, colB: MATH.coral.base, width: 1.5});
    drawAxes2(ctx, W1, {alpha: 0.7 * on, x: [-2.8, 7.4], y: [-2.6, 5.8]});
    // Parallelogramm (Bild des Einheitsquadrats), negatives Vorzeichen in Koralle
    const neg = t > T.dreh && d < 0;
    para2(ctx, W1, [0, 0], [M[0][0], M[1][0]], b, neg ? MATH.coral.base : MATH.sky.base, 0.28 * on, neg ? MATH.coral.base : MATH.sky.base, 0.9 * on, 2.5);
    // Kästchen und Figur (S2)
    const cells = life(t, T.kaestchen, T.dreh, 0.6, 0.6);
    if (cells > 0) {
      for (const [i, j] of [
        [2, 1],
        [-1, 1],
        [1, -2],
      ])
        para2(ctx, W1, mul(M, [i, j]), [M[0][0], M[1][0]], b, MATH.mint.base, 0.22 * cells, MATH.mint.base, 0.8 * cells, 2);
    }
    const fig = life(t, T.figur, T.dreh, 0.6, 0.6);
    if (fig > 0) {
      const L: P2[] = [
        [-2, -1],
        [0, -1],
        [0, 0],
        [-1, 0],
        [-1, 1],
        [-2, 1],
      ];
      const s = L.map((q) => px(W1, mul(M, q)));
      ctx.beginPath();
      s.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.globalAlpha = 0.3 * fig;
      ctx.fillStyle = MATH.lavender.base;
      ctx.fill();
      ctx.globalAlpha = fig;
      ctx.strokeStyle = MATH.lavender.base;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    // Spalten
    arrow2(ctx, W1, [0, 0], [M[0][1], M[1][1]], {color: MATH.coral.base, alpha: on, width: 7, head: 26, glow: 0.4 + bump(t, T.dreh, 1.6)});
    arrow2(ctx, W1, [0, 0], [M[0][0], M[1][0]], {color: MATH.sky.base, alpha: on, width: 7, head: 26, glow: 0.4});
    // Orientierung: Bogen von a nach b
    const ori = life(t, T.minus, T.nullDet, 0.6, 0.6);
    if (ori > 0) {
      const wa = Math.atan2(a[1], a[0]);
      const wb = Math.atan2(b[1], b[0]);
      arc(ctx, W1, wa, Math.atan2(b0[1], b0[0]), 2.1, MATH.mint.base, 0.8 * ori * life(t, T.vorher, T.jetzt + 0.5, 0.5, 0.6));
      arc(ctx, W1, wa, wb, 2.1, MATH.coral.base, ori * prog(t, T.jetzt, 0.6));
    }
  });
};
