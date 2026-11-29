// MA-V4: Ein Gitter, das A verformt und wieder zurückspielt; danach Q, das die Ebene auf eine Gerade quetscht.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, easeOut, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {add, arrow2, col, dot2, drawAxes2, drawGrid, I2, lerpM, M2, mul, P2, para2, ring2, sc, seg2, Win, withClip} from '../ima/kit2d';
import {A, B, BOFF, BQ, preLine, PRE, Q, SOL} from './math';
import {T} from './timeline';

export const BIG: Win = {ox: 1100, oy: 900, u: 80, clip: [960, 250, 1840, 1010]};
export const SMALL_A: Win = {ox: 1080, oy: 800, u: 42, clip: [960, 470, 1390, 900]};
export const SMALL_Q: Win = {ox: 1520, oy: 800, u: 42, clip: [1410, 470, 1840, 900]};
export const INSET: Win = {ox: 170, oy: 930, u: 72, clip: [110, 690, 560, 990]};

// Verformungsgrad: A-Phase (vor und zurück) und Q-Phase (quetschen, lösen, wieder quetschen)
export const kA = (t: number) => prog(t, T.verformt + 0.2, 2.5) - prog(t, T.zieht, 3.0);
export const kQ = (t: number) => prog(t, T.quetscht + 0.2, 2.5) - prog(t, T.auf + 0.4, 1.6) + prog(t, T.unendlich - 0.2, 2.2);
export const phaseA = (t: number) => life(t, T.reveal, T.nicht + 0.2, 0.8, 0.8);
export const phaseQ = (t: number) => life(t, T.qSp - 0.3, T.beiA, 0.8, 0.8);
export const s7 = (t: number) => life(t, T.beiA + 0.2, Infinity, 0.9);
export const MA = (t: number): M2 => lerpM(I2, A, kA(t));
export const MQ = (t: number): M2 => lerpM(I2, Q, kQ(t));
// Rückwärtsweg des Punktes b: M(t)·x mit x = Lösung
export const bPos = (t: number): P2 => (t < T.zieht ? B : mul(MA(t), SOL));

const LAT: P2[] = [];
for (let i = -1; i <= 3; i++) for (let j = -1; j <= 3; j++) LAT.push([i, j]);

export const drawScene = (ctx: Ctx, t: number) => {
  const pa = phaseA(t);
  const pq = phaseQ(t);
  const p7 = s7(t);

  /* ---------- A-Phase ---------- */
  if (pa > 0) {
    const M = MA(t);
    withClip(ctx, BIG, () => {
      drawGrid(ctx, BIG, I2, {alpha: 0.1 * pa, n: 14});
      drawGrid(ctx, BIG, M, {alpha: 0.42 * pa, n: 14, colA: MATH.sky.base, colB: MATH.coral.base, width: 1.5});
      drawAxes2(ctx, BIG, {alpha: pa, x: [-1.8, 9.2], y: [-1.6, 8.4]});
      para2(ctx, BIG, [0, 0], col(M, 0), col(M, 1), MATH.sky.base, 0.16 * pa);
      // Stufenpfeile 1,6·a₁ + 1,8·a₂ im verformten Gitter
      const st = life(t, T.stufen, T.rueck + 0.4, 0.6, 0.5);
      const g1 = prog(t, T.stufen + 0.3, 1.4, easeOut);
      const g2 = prog(t, T.zweite + 0.2, 1.4, easeOut);
      const s1 = sc(col(A, 0), SOL[0]);
      if (st > 0 && g1 > 0) arrow2(ctx, BIG, [0, 0], sc(s1, g1), {color: MATH.sky.base, alpha: st, width: 5, head: 20, dash: [12, 8]});
      if (st > 0 && g2 > 0) arrow2(ctx, BIG, s1, add(s1, sc(col(A, 1), SOL[1] * g2)), {color: MATH.coral.base, alpha: st, width: 5, head: 20, dash: [12, 8]});
      // Spalten e₁ → a₁, e₂ → a₂
      arrow2(ctx, BIG, [0, 0], col(M, 0), {color: MATH.sky.base, alpha: pa * prog(t, T.reveal + 0.6, 0.8), width: 7, head: 26, glow: 0.5});
      arrow2(ctx, BIG, [0, 0], col(M, 1), {color: MATH.coral.base, alpha: pa * prog(t, T.reveal + 0.6, 0.8), width: 7, head: 26, glow: 0.5});
      // b und sein Rückweg
      const bA = prog(t, T.welcher, 0.6) * pa;
      const arrive = prog(t, T.ankommt + 0.6, 0.8);
      const p = bPos(t);
      dot2(ctx, BIG, p, MATH.mint.base, bA * (1 - arrive), 12, 1 + 1.5 * bump(t, T.welcher, 1.4));
      dot2(ctx, BIG, p, '#FFFFFF', bA * arrive, 12, 1 + 2 * bump(t, T.ankommt + 0.8, 1.6));
    });
    // kleines Bild aus MA-V1: zwei Geraden, gleicher Schnittpunkt
    const ins = life(t, T.dieselben, T.rueck + 0.8, 0.6, 0.6) + life(t, T.ankommt + 0.9, T.inverse + 0.4, 0.5, 0.6);
    if (ins > 0)
      withClip(ctx, INSET, () => {
        drawGrid(ctx, INSET, I2, {alpha: 0.15 * ins, n: 6});
        drawAxes2(ctx, INSET, {alpha: ins, x: [-0.6, 5], y: [-0.6, 3.6]});
        seg2(ctx, INSET, [-1, 7], [4, -3], {color: MATH.chalk.base, alpha: 0.9 * ins, width: 3});
        seg2(ctx, INSET, [-5, 4], [10, -1], {color: MATH.lavender.base, alpha: 0.95 * ins, width: 3});
        dot2(ctx, INSET, SOL, '#FFFFFF', ins, 8, 1.2);
      });
  }

  /* ---------- Q-Phase ---------- */
  if (pq > 0) {
    const M = MQ(t);
    const k = kQ(t);
    withClip(ctx, BIG, () => {
      drawGrid(ctx, BIG, I2, {alpha: 0.1 * pq, n: 14});
      drawGrid(ctx, BIG, M, {alpha: 0.42 * pq * (1 - 0.6 * k), n: 14, colA: MATH.sky.base, colB: MATH.coral.base, width: 1.5});
      drawAxes2(ctx, BIG, {alpha: pq, x: [-1.8, 9.2], y: [-1.6, 8.4]});
      // Bildgerade span((1, 2))
      const img = Math.max(prog(t, T.quetscht + 2.0, 0.8), 0) * pq;
      seg2(ctx, BIG, [-3, -6], [5, 10], {color: MATH.lavender.base, alpha: img * (0.5 + 0.5 * k), width: 4, glow: true});
      // Gitterpunkte fliegen auf die Gerade
      const lat = life(t, T.quetscht, T.auf + 0.3, 0.5, 0.6);
      if (lat > 0) LAT.forEach((p) => dot2(ctx, BIG, mul(M, p), MATH.chalk.base, 0.75 * lat, 5));
      para2(ctx, BIG, [0, 0], col(M, 0), col(M, 1), MATH.sky.base, 0.16 * pq * (1 - k));
      // Spalten (1, 2) und (2, 4) zeigen in dieselbe Richtung
      const cA = pq * prog(t, T.qSp + 0.4, 0.8) * (1 - life(t, T.auf + 0.4, T.unendlich, 0.4, 0.6));
      arrow2(ctx, BIG, [0, 0], col(Q, 1), {color: MATH.coral.base, alpha: cA, width: 7, head: 26, glow: 0.4});
      arrow2(ctx, BIG, [0, 0], col(Q, 0), {color: MATH.sky.base, alpha: cA, width: 7, head: 26, glow: 0.4 + bump(t, T.doppelt, 1.6)});
      // Bilder von e₁, e₂ wandern mit dem Gitter auf die Spalten
      const eA = pq * (1 - k) * prog(t, T.qSp + 0.4, 0.8);
      arrow2(ctx, BIG, [0, 0], col(M, 0), {color: MATH.sky.base, alpha: 0.7 * eA, width: 4, head: 18});
      arrow2(ctx, BIG, [0, 0], col(M, 1), {color: MATH.coral.base, alpha: 0.7 * eA, width: 4, head: 18});
      // (a) b neben der Geraden: hohler Ring
      const off = life(t, T.neben, T.auf, 0.6, 0.6);
      ring2(ctx, BIG, BOFF, MATH.mist.base, off, 16 + 4 * bump(t, T.keine, 1.4), 4.5);
      // (b) b auf der Geraden, Urbilder
      const onA = prog(t, T.auf, 0.6) * pq;
      const pre = life(t, T.punkte, T.beiA, 0.5, 0.6);
      const line = life(t, T.gerade, T.beiA, 0.6, 0.6);
      if (line > 0) {
        const a = mul(M, preLine(-1.4));
        const b = mul(M, preLine(2.4));
        seg2(ctx, BIG, a, b, {color: MATH.chalk.base, alpha: 0.9 * line, width: 3.5, dash: [12, 9]});
        for (let s = -1; s <= 2.01; s += 0.5) dot2(ctx, BIG, mul(M, preLine(s)), MATH.chalk.base, 0.8 * line, 6);
      }
      PRE.forEach((p, i) => dot2(ctx, BIG, mul(M, p), i ? MATH.coral.base : MATH.sky.base, pre, 10, 1 + bump(t, T.punkte + i * 0.9, 1.2)));
      dot2(ctx, BIG, BQ, MATH.mint.base, onA, 12, 1 + 1.5 * bump(t, T.auf, 1.4) + 1.5 * bump(t, T.unendlich + 1.8, 1.4));
      // S6: zwei Rückwege, aber nur einer kann gelten
      const back = life(t, T.woher, T.beiA, 0.6, 0.6);
      if (back > 0) {
        PRE.forEach((p, i) => {
          dot2(ctx, BIG, p, i ? MATH.coral.base : MATH.sky.base, 0.6 * back, 9);
          arrow2(ctx, BIG, BQ, p, {color: i ? MATH.coral.base : MATH.sky.base, alpha: back * prog(t, T.woher + 0.4 + i * 0.6, 0.8), width: 4, head: 18, dash: [10, 8]});
        });
      }
    });
  }

  /* ---------- S7: A und Q nebeneinander ---------- */
  if (p7 > 0) {
    withClip(ctx, SMALL_A, () => {
      drawGrid(ctx, SMALL_A, A, {alpha: 0.5 * p7, n: 10, colA: MATH.sky.base, colB: MATH.coral.base, width: 1.3});
      drawAxes2(ctx, SMALL_A, {alpha: p7, x: [-2, 7], y: [-2, 7]});
      para2(ctx, SMALL_A, [0, 0], col(A, 0), col(A, 1), MATH.sky.base, 0.25 * p7, MATH.sky.base, 0.8 * p7, 2);
    });
    withClip(ctx, SMALL_Q, () => {
      drawAxes2(ctx, SMALL_Q, {alpha: p7, x: [-2, 7], y: [-2, 7]});
      seg2(ctx, SMALL_Q, [-3, -6], [5, 10], {color: MATH.lavender.base, alpha: p7, width: 4, glow: true});
    });
  }
};
