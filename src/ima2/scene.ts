// MA-V2: Ein Gitter wird erst gestreckt (D), dann gedreht (R). Die Wege von e₁ und e₂ zeigen die Spalten von RD.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {arrow2, col, dot2, drawAxes2, drawGrid, I2, lerpM, M2, mul, mulM, P2, para2, px, rot, seg2, Win, withClip} from '../ima/kit2d';
import {D, N, P0, RD, Z} from './math';
import {T} from './timeline';

export const W2: Win = {ox: 1380, oy: 650, u: 130, clip: [990, 230, 1840, 1010]};
const Q4 = Math.PI / 2;

const twoStep = (kd: number, kr: number): M2 => mulM(rot(Q4 * kr), lerpM(I2, D, kd)); // erst D, dann R
const twoStepRev = (kr: number, kd: number): M2 => mulM(lerpM(I2, D, kd), rot(Q4 * kr)); // erst R, dann D

// Zustand des Gitters zu jedem Zeitpunkt
export const Mt = (t: number): M2 => {
  if (t < T.verfolgen) {
    const s = prog(t, T.dStreckt + 0.4, 1.0) - prog(t, T.dStreckt + 2.2, 0.9);
    const r = prog(t, T.rDreht + 0.4, 1.1) - prog(t, T.rDreht + 2.4, 1.0);
    return twoStep(s, r);
  }
  if (t < T.probe) return twoStep(prog(t, T.e1D + 0.3, 1.5), prog(t, T.e1R + 0.3, 2.0));
  if (t < T.allgemein) {
    if (t < T.dMacht) return lerpM(RD, I2, prog(t, T.probe + 0.2, 1.0));
    if (t < T.einSchritt) return twoStep(prog(t, T.dMacht + 0.2, 1.2), prog(t, T.rDrehtIhn + 0.2, 1.6));
    const one = prog(t, T.einSchritt + 1.0, 1.6);
    return one > 0 ? lerpM(I2, RD, one) : lerpM(RD, I2, prog(t, T.einSchritt, 0.8));
  }
  if (t < T.tauschen) return RD;
  if (t < T.nochEtwas) {
    if (t < T.rZuerst) return lerpM(RD, I2, prog(t, T.tauschen, 0.9));
    return twoStepRev(prog(t, T.rZuerst, 1.0), prog(t, T.dDanach + 0.1, 1.2));
  }
  if (t < T.erstes) return lerpM(twoStepRev(1, 1), I2, prog(t, T.nochEtwas, 1.0));
  if (t < T.zweites) return lerpM(I2, N, prog(t, T.erstes + 0.3, 1.8));
  if (t < T.also) return lerpM(N, Z, prog(t, T.zweites + 0.3, 1.5));
  return lerpM(Z, I2, prog(t, T.also, 1.2));
};

// Weg einer Pfeilspitze (für die Spuren): Abtasten der Zustände zwischen t0 und t
const trace = (p: P2, t0: number, t: number, n = 60): P2[] => {
  const pts: P2[] = [];
  for (let i = 0; i <= n; i++) pts.push(mul(Mt(t0 + ((t - t0) * i) / n), p));
  return pts;
};
const dashedPath = (ctx: Ctx, pts: P2[], color: string, alpha: number) => {
  if (alpha <= 0.005 || pts.length < 2) return;
  ctx.setLineDash([10, 9]);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  pts.forEach((q, i) => {
    const s = px(W2, q);
    if (i) ctx.lineTo(s[0], s[1]);
    else ctx.moveTo(s[0], s[1]);
  });
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
};

export const drawScene = (ctx: Ctx, t: number) => {
  const M = Mt(t);
  const on = prog(t, T.reveal, 0.8);
  withClip(ctx, W2, () => {
    drawGrid(ctx, W2, I2, {alpha: 0.1 * on, n: 10});
    drawGrid(ctx, W2, M, {alpha: 0.4 * on, n: 10, colA: MATH.sky.base, colB: MATH.coral.base, width: 1.5});
    drawAxes2(ctx, W2, {alpha: on, x: [-3.2, 3.4], y: [-3.2, 3.2]});
    // S5: Umriss von RD (hohes Rechteck) zum Vergleich
    const ghost = life(t, T.dDanach + 1.2, T.nochEtwas, 0.6, 0.6);
    if (ghost > 0) {
      ctx.setLineDash([12, 9]);
      para2(ctx, W2, [0, 0], col(RD, 0), col(RD, 1), MATH.lavender.base, 0, MATH.lavender.base, 0.9 * ghost, 3);
      ctx.setLineDash([]);
    }
    para2(ctx, W2, [0, 0], col(M, 0), col(M, 1), MATH.sky.base, 0.2 * on, MATH.sky.base, 0.6 * on, 2);
    // Spuren von e₁ und e₂ in S2/S3
    const tr = life(t, T.e1D, T.probe + 0.3, 0.3, 0.6);
    if (tr > 0) {
      const t1 = Math.min(t, T.probe);
      dashedPath(ctx, trace([1, 0], T.e1D, t1), MATH.sky.base, 0.85 * tr);
      dashedPath(ctx, trace([0, 1], T.e1D, t1), MATH.coral.base, 0.85 * tr * (1 + bump(t, T.e2R, 1.6)));
      dot2(ctx, W2, mul(D, [1, 0]), MATH.sky.base, 0.7 * tr * prog(t, T.e1R + 0.3, 0.5), 7);
    }
    // Basispfeile
    const e1end = col(M, 0);
    const e2end = col(M, 1);
    arrow2(ctx, W2, [0, 0], e2end, {color: MATH.coral.base, alpha: on, width: 7, head: 26, glow: 0.4 + bump(t, T.e2D, 1.4)});
    arrow2(ctx, W2, [0, 0], e1end, {color: MATH.sky.base, alpha: on, width: 7, head: 26, glow: 0.4 + bump(t, T.e1D, 1.4)});
    // Probepunkt (1, 1) in S3
    const pp = life(t, T.probe + 0.6, T.allgemein, 0.5, 0.6);
    if (pp > 0) {
      const tA = T.dMacht;
      const tB = Math.min(t, T.einSchritt);
      if (t > tA) dashedPath(ctx, trace(P0, tA, tB), '#FFFFFF', 0.6 * pp);
      const p = mul(M, P0);
      const done = t > T.einSchritt + 1.0 ? prog(t, T.einSchritt + 2.4, 0.4) : t > T.rDrehtIhn + 1.6 && t < T.einSchritt ? 1 : 0;
      dot2(ctx, W2, p, done > 0.5 ? MATH.mint.base : '#FFFFFF', pp, 11, 1 + 1.5 * bump(t, T.einSchritt + 2.4, 1.2));
    }
    // S6: N, Pfeile e₂ → e₁ und e₁ → 0
    const n6 = life(t, T.nDef, T.also, 0.6, 0.6);
    if (n6 > 0) dot2(ctx, W2, [0, 0], MATH.chalk.base, n6 * prog(t, T.zweites + 1.6, 0.4), 9, 1.5);
  });
  void seg2;
  void Z;
};
