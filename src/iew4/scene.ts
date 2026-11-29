// EW-V4: (1, 0) wird in Eigenanteile zerlegt, jeder Anteil wird getrennt gestreckt, dann wieder zusammengesetzt.
// Mehrfach angewandt dreht der Pfeil zur Richtung (1, 1); das Fenster zoomt mit.
import {Ctx} from '../ds/canvas3d/draw';
import {clamp, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {arrow2, dot2, drawAxes2, drawGrid, I2, P2, seg2, Win, withClip} from '../ima/kit2d';
import {c1, c2, res} from './math';
import {sAt, T} from './timeline';

const OX = 1180;
const OY = 760;
const CLIP: [number, number, number, number] = [800, 160, 1850, 1040];
// Pixel je Einheit: so groß wie möglich, solange das Ergebnis ins Fenster passt
export const uAt = (t: number) => {
  const r = res(sAt(t));
  return Math.min(190, (CLIP[2] - OX - 200) / r[0], (OY - CLIP[1] - 70) / r[1]);
};
export const winAt = (t: number): Win => ({ox: OX, oy: OY, u: uAt(t), clip: CLIP});

const line = (ctx: Ctx, w: Win, d: P2, color: string, alpha: number) => {
  const k = 3000 / w.u;
  seg2(ctx, w, [-d[0] * k, -d[1] * k], [d[0] * k, d[1] * k], {color, alpha, width: 3, dash: [16, 12]});
};

export const drawScene = (ctx: Ctx, t: number) => {
  const on = prog(t, T.reveal, 0.8);
  const w = winAt(t);
  const s = sAt(t);
  const gridA = clamp((w.u - 25) / 60);
  withClip(ctx, w, () => {
    drawGrid(ctx, w, I2, {alpha: 0.14 * on * gridA, n: 24});
    drawAxes2(ctx, w, {alpha: 0.6 * on, x: [-380 / w.u, 670 / w.u], y: [-280 / w.u, 600 / w.u]});
    const L = on * prog(t, T.eigen, 0.8);
    line(ctx, w, [1, 1], MATH.sky.base, 0.75 * L);
    line(ctx, w, [-1, 1], MATH.mint.base, 0.75 * L);
    // Ausgangspfeil (1, 0)
    const x0 = on * prog(t, T.frage + 0.6, 0.6);
    arrow2(ctx, w, [0, 0], [1, 0], {color: MATH.chalk.base, alpha: x0 * (1 - 0.6 * prog(t, T.wirkt, 0.8)), width: 6, head: 22, glow: 0.2});
    // Eigenanteile
    const parts = on * prog(t, T.zerlegen + 1.0, 0.8);
    const a = c1(s);
    const r = res(s);
    if (parts > 0.005) {
      seg2(ctx, w, a, r, {color: MATH.chalk.base, alpha: 0.5 * parts, width: 2.5, dash: [8, 8]});
      seg2(ctx, w, c2, r, {color: MATH.chalk.base, alpha: 0.5 * parts, width: 2.5, dash: [8, 8]});
      arrow2(ctx, w, [0, 0], a, {color: MATH.sky.base, alpha: parts * prog(t, T.halb1, 0.6), width: 7, head: 24, glow: 0.4});
      arrow2(ctx, w, [0, 0], c2, {color: MATH.mint.base, alpha: parts * prog(t, T.halb2, 0.6), width: 7, head: 24, glow: 0.4});
    }
    // Ergebnis
    const ra = on * prog(t, T.zusammen, 0.6);
    arrow2(ctx, w, [0, 0], r, {color: MATH.yellow.base, alpha: ra, width: 8, head: 28, glow: 0.5});
    // Stationen (2, 1), (5, 4), (14, 13)
    const stops: [P2, number][] = [
      [[2, 1], T.zusammen + 0.4],
      [[5, 4], T.noch + 1.4],
      [[14, 13], T.noch + 2.9],
    ];
    for (const [p, at] of stops) dot2(ctx, w, p, MATH.yellow.base, on * life(t, at, T.k10 + 0.6, 0.4, 0.6) * 0.9, 9);
  });
};
