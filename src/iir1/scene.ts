// IR-V1: Vom Tacho zur Strecke. Rechteck und Dreieck im t-v-Diagramm, dann x² auf [0, 2] mit Unter- und Obersummen,
// die überstehenden Kappen gleiten zu einer Säule der Höhe 4 und der Breite Δx, beide Summen treffen sich bei 8/3.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, life, prog} from '../ds/motion';
import {label, XY} from '../img/kitSet';
import {area, axes, fgraph, fmt, gfAt, gp, KOR, meter, MINT, polyPx, rectW, SKY, span, sqr, strips, YEL} from '../iir/kitIntegral';
import {low, up} from './math';
import {T} from './timeline';

export const C1: XY = [1380, 600];

/* ---------- Akt 1: Rechteck, Dreieck, Kurve ---------- */
const G1 = gfAt([1380, 650], 5, 10, 82, 17);
const phaseCar = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.zerlege - 0.2, 0.6));
  if (a <= 0.005) return;
  axes(ctx, G1, [0, 11], [0, 22.5], {alpha: a, xt: [5, 10], yt: [10, 20], xName: 't', yName: 'v'});
  const aR = a * life(t, T.auto, T.drei, 0.6, 0.5);
  rectW(ctx, G1, 0, 10, 0, 20, {alpha: aR * prog(t, T.zwei, 0.8), color: MINT});
  fgraph(ctx, G1, () => 20, 0, 10, {alpha: aR, N: 4, draw: prog(t, T.auto, 1.2)});
  label(ctx, gp(G1, 5, 10), '20 · 10 = 200 m', {size: 34, color: YEL, alpha: aR * prog(t, T.zwei + 0.4, 0.5), weight: 800, mono: true});
  const aD = a * life(t, T.drei, T.krumm, 0.6, 0.5);
  polyPx(ctx, [gp(G1, 0, 0), gp(G1, 10, 20), gp(G1, 10, 0)], {alpha: aD * prog(t, T.drei + 1.6, 0.8), color: MINT});
  fgraph(ctx, G1, (x) => 2 * x, 0, 10, {alpha: aD, N: 4, draw: prog(t, T.drei + 0.2, 1.4)});
  label(ctx, gp(G1, 7, 5), '½ · 10 · 20 = 100 m', {size: 32, color: YEL, alpha: aD * prog(t, T.drei + 2.4, 0.5), weight: 800, mono: true});
  const aK = a * prog(t, T.krumm, 0.6);
  area(ctx, G1, (x) => 0.2 * x * x, 0, 10, {alpha: aK * prog(t, T.krumm + 1.0, 0.8)});
  fgraph(ctx, G1, (x) => 0.2 * x * x, 0, 10, {alpha: aK, draw: prog(t, T.krumm, 1.2)});
  label(ctx, gp(G1, 7.6, 4), '?', {size: 70, color: YEL, alpha: aK * prog(t, T.krumm + 1.2, 0.5), weight: 800});
};

/* ---------- Akt 2 bis 4: Streifen, Säule, Grenzwert ---------- */
const G2 = gfAt([1330, 650], 1, 2, 370, 95);
const XC = 2.12; // linke Kante der Säule
const caps = (ctx: Ctx, n: number, alpha: number, shift: (k: number) => number) => {
  const dx = 2 / n;
  for (let k = 0; k < n; k++) {
    const x0 = k * dx;
    const s = shift(k);
    const xl = x0 + (XC - x0) * s;
    rectW(ctx, G2, xl, xl + dx, sqr(x0), sqr(x0 + dx), {alpha, color: KOR, fill: 0.42, stroke: 0.9, width: n > 20 ? 1 : 2});
  }
};
const phaseStrips = (ctx: Ctx, t: number) => {
  const a = prog(t, T.zerlege, 0.8);
  if (a <= 0.005) return;
  const aG = a * (1 - 0.0 * prog(t, T.grenz, 1));
  axes(ctx, G2, [0, 2.5], [0, 4.6], {alpha: aG, xt: [1, 2], yt: [1, 4]});
  // Phase Untersummen (n = 4, 8, 16), dann Obersummen (4, 8), dann die Säule (8, 16, 32, 64)
  const L4 = life(t, T.jedem, T.acht, 0.5, 0.4);
  const L8 = life(t, T.acht, T.sechz, 0.4, 0.4);
  const L16 = life(t, T.sechz, T.rechts, 0.4, 0.4);
  strips(ctx, G2, sqr, 0, 2, 4, {alpha: a * L4, show: 4 * prog(t, T.jedem + 0.3, 2.5)});
  strips(ctx, G2, sqr, 0, 2, 8, {alpha: a * L8});
  strips(ctx, G2, sqr, 0, 2, 16, {alpha: a * L16});
  const U4 = life(t, T.rechts, T.r8, 0.5, 0.4);
  strips(ctx, G2, sqr, 0, 2, 4, {alpha: a * U4});
  caps(ctx, 4, a * U4 * prog(t, T.rechts + 0.8, 0.8), () => 0);
  const end = T.grenz + 0.6;
  const S8 = life(t, T.r8, T.halb, 0.5, 0.4);
  strips(ctx, G2, sqr, 0, 2, 8, {alpha: a * S8});
  caps(ctx, 8, a * S8, (k) => prog(t, T.schieb + 0.6 + 0.18 * k, 1.3));
  const S16 = life(t, T.halb, T.halb + 1.8, 0.4, 0.4);
  const S32 = life(t, T.halb + 1.8, T.klemm + 0.6, 0.4, 0.4);
  const S64 = life(t, T.klemm + 0.6, end + 0.8, 0.4, 0.8);
  [
    [16, S16],
    [32, S32],
    [64, S64],
  ].forEach(([n, s]) => {
    strips(ctx, G2, sqr, 0, 2, n, {alpha: a * s});
    caps(ctx, n, a * s * (1 - prog(t, T.grenz, 0.8)), () => 1);
  });
  // glatte Fläche ab dem Grenzwert
  area(ctx, G2, sqr, 0, 2, {alpha: a * prog(t, T.grenz, 1.2), fill: 0.38});
  fgraph(ctx, G2, sqr, 0, 2.1, {alpha: a, draw: prog(t, T.zerlege + 0.4, 1.4)});
  label(ctx, gp(G2, 2.18, 4.35), 'x²', {size: 30, color: SKY, alpha: a * prog(t, T.probier, 0.6) * (1 - prog(t, T.schieb, 0.5)), weight: 800, mono: true});

  // Maße an der Säule
  const nNow = t < T.halb ? 8 : t < T.halb + 1.8 ? 16 : t < T.klemm + 0.6 ? 32 : 64;
  const dx = 2 / nNow;
  const aS = a * prog(t, T.saeule, 0.6) * (1 - prog(t, T.grenz, 0.6));
  span(ctx, [gp(G2, XC + dx, 0)[0] + 22, gp(G2, 0, 0)[1]], [gp(G2, XC + dx, 0)[0] + 22, gp(G2, 0, 4)[1]], {alpha: aS, color: KOR});
  label(ctx, [gp(G2, XC + dx, 0)[0] + 46, gp(G2, 0, 2)[1]], '4', {size: 32, color: KOR, alpha: aS, weight: 800, mono: true, align: 'left'});
  label(ctx, [gp(G2, XC + dx / 2, 0)[0], gp(G2, 0, 0)[1] + 34], 'Δx', {size: 26, color: KOR, alpha: aS, weight: 800, mono: true});
  const aLu = a * prog(t, T.halb - 0.2, 0.6) * (1 - prog(t, T.grenz, 0.6));
  const GAP: Record<number, string> = {8: '4 · 0,25 = 1', 16: '4 · 0,125 = 0,5', 32: '4 · 0,0625 = 0,25', 64: '4 · 0,03125 = 0,125'};
  label(ctx, [1330, 965], `Lücke = ${GAP[nNow]}`, {size: 32, color: KOR, alpha: aLu, weight: 800, mono: true});

  // Zähler
  const nLow = t < T.acht ? 4 : t < T.sechz ? 8 : t < T.rechts ? 16 : t < T.r8 ? 4 : nNow;
  const aU = a * prog(t, T.summe, 0.5) * (1 - prog(t, T.grenz, 0.6));
  meter(ctx, [1000, 290], `Untersumme · n = ${nLow}`, fmt(low(nLow), 2), {alpha: aU, color: MINT, w: 260, size: 34, glow: bump(t, T.acht, 0.8) + bump(t, T.sechz, 0.8)});
  const aO = a * prog(t, T.rechts + 0.6, 0.5) * (1 - prog(t, T.grenz, 0.6));
  meter(ctx, [1660, 290], `Obersumme · n = ${nLow}`, fmt(up(nLow), 2), {alpha: aO, color: KOR, w: 260, size: 34, glow: bump(t, T.r8, 0.8)});
  const aI = a * prog(t, T.acht3, 0.6);
  meter(ctx, [1330, 290], 'Grenzwert', '8/3 ≈ 2,67', {alpha: aI, color: YEL, w: 260, size: 34, glow: bump(t, T.acht3 + 0.3, 1.0)});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseCar(ctx, t);
  phaseStrips(ctx, t);
};
