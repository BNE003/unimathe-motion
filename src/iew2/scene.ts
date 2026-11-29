// EW-V2: λ läuft von 0 bis 4. Links das Gitter unter A − λI, rechts det(A − λI) als Parabel.
// Bei λ = 1 und λ = 3 klappt die Ebene zusammen, und genau die Eigenrichtung fällt auf den Nullpunkt.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {arrow2, det, drawAxes2, drawGrid, I2, mul, P2, para2, ring2, seg2, Win, withClip} from '../ima/kit2d';
import {chi, shifted} from './math';
import {lamAt, T} from './timeline';

export const W2: Win = {ox: 1040, oy: 600, u: 105, clip: [730, 160, 1350, 1040]};
// Graph: λ ∈ [−0,2; 4,4] → x ∈ [1430, 1860], det ∈ [−1,6; 3,6] → y ∈ [930, 250]
export const G = {x0: 1430, x1: 1860, y0: 930, y1: 250, l0: -0.2, l1: 4.4, d0: -1.6, d1: 3.6};
export const gx = (l: number) => G.x0 + ((l - G.l0) / (G.l1 - G.l0)) * (G.x1 - G.x0);
export const gy = (d: number) => G.y0 + ((d - G.d0) / (G.d1 - G.d0)) * (G.y1 - G.y0);
const E = 0.72; // Länge der gezeigten Eigenpfeile (Vielfaches von (±1, 1))

export const graphOn = (t: number) => prog(t, T.rechts, 0.8);
export const arrowsOn = (t: number) => prog(t, T.wachsen, 0.8);

const line = (ctx: Ctx, d: P2, color: string, alpha: number) => {
  seg2(ctx, W2, [-d[0] * 6, -d[1] * 6], [d[0] * 6, d[1] * 6], {color, alpha, width: 3, dash: [16, 12]});
};

export const drawScene = (ctx: Ctx, t: number) => {
  const on = prog(t, T.reveal, 0.8);
  const l = lamAt(t);
  const M = shifted(l);
  const d = det(M);
  withClip(ctx, W2, () => {
    drawGrid(ctx, W2, I2, {alpha: 0.1 * on, n: 8});
    drawGrid(ctx, W2, M, {alpha: 0.38 * on, n: 8, colA: MATH.lavender.base, colB: MATH.lavender.base, width: 1.5});
    drawAxes2(ctx, W2, {alpha: 0.6 * on, x: [-3, 3], y: [-4.2, 4.2]});
    const neg = d < -1e-6;
    const c = neg ? MATH.coral.base : MATH.lavender.base;
    para2(ctx, W2, [0, 0], [M[0][0], M[1][0]], [M[0][1], M[1][1]], c, 0.3 * on, c, 0.9 * on, 2.5);
    // Eigenrichtungen und ihre Bilder unter A − λI
    const a = arrowsOn(t);
    const mintLine = a * (life(t, T.eins - 0.6, T.danach + 1.0, 0.6, 0.8) + prog(t, T.kern, 0.8));
    const skyLine = a * (life(t, T.drei - 0.2, T.parabel, 0.6, 0.8) + prog(t, T.kern + 0.6, 0.8));
    line(ctx, [-1, 1], MATH.mint.base, 0.9 * clamp(mintLine));
    line(ctx, [1, 1], MATH.sky.base, 0.9 * clamp(skyLine));
    const bm = mul(M, [-E, E]);
    const bs = mul(M, [E, E]);
    arrow2(ctx, W2, [0, 0], bm, {color: MATH.mint.base, alpha: a, width: 7, head: 24, glow: 0.4});
    arrow2(ctx, W2, [0, 0], bs, {color: MATH.sky.base, alpha: a * prog(t, T.danach, 0.8), width: 7, head: 24, glow: 0.4});
    // Ring, wenn eine Richtung auf den Nullpunkt fällt
    const r1 = bump(t, T.eins + 0.4, 1.8);
    const r3 = bump(t, T.drei + 0.6, 1.8);
    ring2(ctx, W2, [0, 0], MATH.mint.base, r1, 16 + 26 * r1, 4);
    ring2(ctx, W2, [0, 0], MATH.sky.base, r3, 16 + 26 * r3, 4);
  });
  // Graph
  const g = graphOn(t);
  if (g <= 0.005) return;
  ctx.globalAlpha = 0.85 * g;
  ctx.strokeStyle = MATH.mist.base;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(gx(G.l0), gy(0));
  ctx.lineTo(gx(G.l1), gy(0));
  ctx.moveTo(gx(0), gy(G.d0));
  ctx.lineTo(gx(0), gy(G.d1));
  ctx.stroke();
  ctx.lineWidth = 2;
  for (let k = 1; k <= 4; k++) {
    ctx.beginPath();
    ctx.moveTo(gx(k), gy(0) - 8);
    ctx.lineTo(gx(k), gy(0) + 8);
    ctx.stroke();
  }
  for (const k of [-1, 1, 2, 3]) {
    ctx.beginPath();
    ctx.moveTo(gx(0) - 8, gy(k));
    ctx.lineTo(gx(0) + 8, gy(k));
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // Kurve bis zum aktuellen λ (λ wächst nur, nach der Vorschau)
  const lMax = t < T.schauen ? 0 : l;
  if (lMax > 0.005) {
    const n = Math.ceil(lMax * 60);
    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
      const x = (lMax * i) / n;
      const p = [gx(x), gy(chi(x))];
      if (i) ctx.lineTo(p[0], p[1]);
      else ctx.moveTo(p[0], p[1]);
    }
    ctx.globalAlpha = g;
    ctx.strokeStyle = MATH.yellow.base;
    ctx.lineWidth = 5;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  // Nullstellen
  for (const [z, col, at] of [
    [1, MATH.mint.base, T.eins + 0.4],
    [3, MATH.sky.base, T.drei + 0.6],
  ] as [number, string, number][]) {
    const k = prog(t, at, 0.5) * g;
    if (k <= 0.005) continue;
    ctx.globalAlpha = k;
    ctx.strokeStyle = col;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(gx(z), gy(0), 14 + 8 * bump(t, T.nullst + (z === 3 ? 0.8 : 0), 1.4), 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  // aktueller Punkt
  if (t >= T.schauen) {
    ctx.globalAlpha = g;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(gx(l), gy(chi(l)), 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
};
