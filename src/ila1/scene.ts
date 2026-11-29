// LA-V1: Ein Gitter unter einer linearen Abbildung (f), einer Verschiebung (g) und einer Biegung (h).
import {Ctx} from '../ds/canvas3d/draw';
import {bump, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {add, arrow2, dot2, drawAxes2, L2, P2, ring2, sc, seg2, Win, withClip} from '../ima/kit2d';
import {drawWarpGrid, Map2} from '../ila/warp';
import {f, g, h, U, V} from './math';
import {T} from './timeline';

export const W1: Win = {ox: 1180, oy: 760, u: 110, clip: [920, 200, 1840, 1010]};
const id: Map2 = (p) => p;
const mix = (a: Map2, b: Map2, k: number): Map2 => (p) => L2(a(p), b(p), k);

// aktuelle Abbildung
export const mapAt = (t: number): Map2 => {
  if (t < T.gitter) return mix(id, f, prog(t, T.nach, 2.2));
  if (t < T.shift) return f;
  if (t < T.biege) {
    const back = prog(t, T.shift, 0.9);
    if (back < 1) return mix(f, id, back);
    return mix(id, g, prog(t, T.wandert, 1.8));
  }
  if (t < T.bild) {
    const back = prog(t, T.biege, 0.9);
    if (back < 1) return mix(g, id, back);
    return mix(id, h, prog(t, T.spalte + 0.3, 2.2));
  }
  return mix(h, f, prog(t, T.bild, 1.6));
};

export const drawScene = (ctx: Ctx, t: number) => {
  const on = prog(t, T.reveal, 0.8);
  const m = mapAt(t);
  withClip(ctx, W1, () => {
    drawWarpGrid(ctx, W1, id, {alpha: 0.1 * on, n: 10});
    drawWarpGrid(ctx, W1, m, {alpha: 0.42 * on, n: 10, colA: MATH.sky.base, colB: MATH.coral.base, width: 1.5});
    drawAxes2(ctx, W1, {alpha: 0.7 * on, x: [-2.6, 6.4], y: [-2.4, 5.4]});
    // Ursprung: fest (f, h) oder verschoben (g)
    const o = m([0, 0]);
    const oGlow = bump(t, T.ursprung, 1.6) + bump(t, T.nichtLin, 1.6) + bump(t, T.krumm, 1.6);
    dot2(ctx, W1, o, '#FFFFFF', on * prog(t, T.gitter, 0.6), 9, 0.8 + 1.6 * oGlow);
    const ghost0 = life(t, T.wandert + 0.4, T.biege, 0.5, 0.5);
    ring2(ctx, W1, [0, 0], MATH.mist.base, ghost0, 14, 3.5);

    // S2: Parallelogramm aus u und v, unter f
    const pA = life(t, T.uv, T.gitter + 0.8, 0.6, 0.6);
    if (pA > 0) {
      const mu = m(U);
      const mv = m(V);
      const muv = m(add(U, V));
      const sides = prog(t, T.para, 0.8);
      seg2(ctx, W1, mu, muv, {color: MATH.coral.base, alpha: 0.6 * pA * sides, width: 2.5, dash: [10, 8]});
      seg2(ctx, W1, mv, muv, {color: MATH.sky.base, alpha: 0.6 * pA * sides, width: 2.5, dash: [10, 8]});
      arrow2(ctx, W1, [0, 0], muv, {color: MATH.mint.base, alpha: pA * prog(t, T.para + 1.2, 0.8), width: 5, head: 22, glow: 0.3 + bump(t, T.diag, 1.6)});
      arrow2(ctx, W1, [0, 0], mu, {color: MATH.sky.base, alpha: pA, width: 6, head: 24, glow: 0.4});
      arrow2(ctx, W1, [0, 0], mv, {color: MATH.coral.base, alpha: pA, width: 6, head: 24, glow: 0.4});
      // beide Wege: f(u) + f(v) angehängt
      const both = life(t, T.beide, T.gitter + 0.8, 0.5, 0.6);
      if (both > 0) {
        arrow2(ctx, W1, mu, add(mu, sc(f(V), prog(t, T.beide + 0.3, 1.0))), {color: MATH.coral.base, alpha: both, width: 4, head: 20, dash: [12, 8]});
        ring2(ctx, W1, [4, 2], MATH.mint.base, both * prog(t, T.beide + 1.2, 0.5), 18 + 4 * bump(t, T.beide + 1.3, 1.2), 4);
      }
    }
    // S5: h(2u) und 2h(u)
    const hA = life(t, T.vorher - 0.2, T.bild + 0.6, 0.6, 0.6);
    if (hA > 0) {
      arrow2(ctx, W1, [0, 0], h(U), {color: MATH.sky.base, alpha: hA, width: 6, head: 22, glow: 0.4});
      const pre = prog(t, T.vorher + 0.4, 1.0);
      if (pre > 0) {
        dot2(ctx, W1, h([2, 0]), MATH.mint.base, hA * pre, 10, 1.2);
        seg2(ctx, W1, [2, 0], h([2, 0]), {color: MATH.mint.base, alpha: 0.6 * hA * pre, width: 2.5, dash: [8, 7]});
      }
      const post = prog(t, T.danach + 0.4, 1.0);
      if (post > 0) arrow2(ctx, W1, [0, 0], L2(h(U), sc(h(U), 2), post), {color: MATH.sky.base, alpha: 0.8 * hA, width: 4, head: 20, dash: [12, 8]});
      if (post > 0.95) ring2(ctx, W1, sc(h(U), 2), MATH.sky.base, hA, 16, 4);
    }
    // S6: Basispfeile
    const eA = life(t, T.wer, Infinity, 0.6);
    arrow2(ctx, W1, [0, 0], m([1, 0]), {color: MATH.sky.base, alpha: eA, width: 7, head: 26, glow: 0.4});
    arrow2(ctx, W1, [0, 0], m([0, 1]), {color: MATH.coral.base, alpha: eA, width: 7, head: 26, glow: 0.4});
  });
  void ((p: P2) => p);
};
