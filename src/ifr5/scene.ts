// FR-V5: Vergleichen. Balken 1/k und 1/k², die Teleskop-Decke 1/(k(k − 1)) und die Treppe unter 2, Majorante und
// Minorante als Schemata, k/2^k unter einer geometrischen Hüllkurve, Quotienten gegen 1 bei 1/k und 1/k²,
// Σ 2^k/k! gegen e² neben (1 + 2/n)^n.
import {Ctx} from '../ds/canvas3d/draw';
import {prog} from '../ds/motion';
import {label, linePx, XY} from '../img/kitSet';
import {chip} from '../igr/kitGroup';
import {axesN, barsN, CHALK, dots, fmt, GF, gp, hline, KOR, LAV, MINT, MIST, rich, SKY, stairs, YEL} from '../ifr/kitSeries';
import {graph} from '../ikz/kitComplex';
import {BASEL, EN, EXP, EXPS, K12, KH, Q} from './math';
import {T} from './timeline';

export const C5: XY = [1330, 560];

/* ---------- Akt 1 und 2: zwei Reihen, die Teleskop-Decke ---------- */
const G1: GF = {o: [960, 900], ux: 70, uy: 560};
const phaseBars = (ctx: Ctx, t: number) => {
  const a = prog(t, T.eins - 0.2, 0.6) * (1 - prog(t, T.unter - 0.4, 0.5));
  if (a <= 0.005) return;
  axesN(ctx, G1, 12.8, [0, 1.1], {alpha: a, name: 'k', nt: [1, 4, 8, 12], yt: [{v: 1, s: '1'}, {v: 0.5, s: '½'}]});
  const d = 0.19;
  barsN(ctx, G1, K12.map((k) => 1 / k), {alpha: a * (1 - 0.6 * prog(t, T.abK, 0.6)), color: MIST, w: 0.32, n0: 1 - d, show: prog(t, T.eins, 1.4) * 12});
  barsN(ctx, G1, K12.map((k) => 1 / (k * k)), {alpha: a, color: SKY, w: 0.32, n0: 1 + d, show: prog(t, T.eins + 0.6, 1.4) * 12});
  label(ctx, gp(G1, 3.2, 0.5), '1/k', {size: 28, color: MIST, alpha: a * prog(t, T.eins, 0.6), weight: 800, mono: true});
  label(ctx, gp(G1, 2.6, 0.2), '1/k²', {size: 28, color: SKY, alpha: a * prog(t, T.eins + 0.6, 0.6), weight: 800, mono: true, align: 'left'});
  label(ctx, [1400, 230], 'Warum konvergiert die eine?', {size: 34, color: YEL, alpha: a * prog(t, T.warum, 0.6) * (1 - prog(t, T.abK, 0.5)), weight: 800});
  // Rahmen 1/(k(k − 1)) ab k = 2
  const aR = a * prog(t, T.abK + 0.6, 0.8);
  barsN(ctx, G1, K12.slice(1).map((k) => 1 / (k * (k - 1))), {alpha: aR, color: LAV, w: 0.42, n0: 2 + d, outline: true});
  label(ctx, gp(G1, 4.6, 0.34), '1/(k(k − 1))', {size: 26, color: LAV, alpha: aR, weight: 800, mono: true, align: 'left'});
  // Teleskop
  const aT = a * prog(t, T.zerfaellt + 0.4, 0.6);
  const c = prog(t, T.addiert + 1.6, 1.2);
  rich(
    ctx,
    [1390, 240],
    [
      {s: '(1 − ', color: CHALK},
      {s: '½', color: LAV, a: 1 - 0.35 * c, strike: c},
      {s: ') + (', color: CHALK},
      {s: '½', color: LAV, a: 1 - 0.35 * c, strike: c},
      {s: ' − ', color: CHALK},
      {s: '⅓', color: MINT, a: 1 - 0.35 * c, strike: c},
      {s: ') + (', color: CHALK},
      {s: '⅓', color: MINT, a: 1 - 0.35 * c, strike: c},
      {s: ' − ¼) + …', color: CHALK},
    ],
    {size: 30, alpha: aT},
  );
  label(ctx, [1390, 310], '= 1 − 1/n  <  1', {size: 34, color: YEL, alpha: aT * prog(t, T.uebrig, 0.5), weight: 800, mono: true});
};
const G2: GF = {o: [960, 900], ux: 70, uy: 330};
const phaseStairs = (ctx: Ctx, t: number) => {
  const a = prog(t, T.unter - 0.2, 0.6) * (1 - prog(t, T.major - 0.4, 0.5));
  if (a <= 0.005) return;
  axesN(ctx, G2, 12.8, [0, 2.2], {alpha: a, name: 'n', nt: [1, 4, 8, 12], yt: [{v: 1, s: '1'}, {v: 2, s: '2'}]});
  stairs(ctx, G2, BASEL, {alpha: a, color: SKY, width: 4, show: prog(t, T.unter, 2.4) * 12});
  label(ctx, gp(G2, 7, 0.95), 'Partialsummen von 1/k²', {size: 26, color: SKY, alpha: a, weight: 800});
  hline(ctx, G2, 2, 0, 12.8, {alpha: a * prog(t, T.unter + 1.4, 0.6), color: LAV, width: 3.5});
  label(ctx, gp(G2, 10.5, 2.12), 'Decke 2', {size: 28, color: LAV, alpha: a * prog(t, T.unter + 1.4, 0.6), weight: 800});
  chip(ctx, [1500, 470], 'wächst + Decke ⇒ konvergent', YEL, {alpha: a * prog(t, T.wachsen, 0.5), size: 28});
  const aE = a * prog(t, T.euler, 0.6);
  hline(ctx, G2, (Math.PI * Math.PI) / 6, 0, 12.8, {alpha: aE, color: YEL});
  label(ctx, gp(G2, 10.2, 1.645 - 0.17), 'π²/6 ≈ 1,645', {size: 28, color: YEL, alpha: aE, weight: 800, mono: true});
};

/* ---------- Akt 3: Majorante und Minorante ---------- */
const GA: GF = {o: [960, 820], ux: 34, uy: 380};
const GB: GF = {o: [1430, 820], ux: 34, uy: 380};
const phaseMajor = (ctx: Ctx, t: number) => {
  const a = prog(t, T.major - 0.2, 0.6) * (1 - prog(t, T.beste - 0.4, 0.5));
  if (a <= 0.005) return;
  const ks = K12;
  const aA = a * prog(t, T.major + 0.2, 0.6);
  axesN(ctx, GA, 12.8, [0, 1.1], {alpha: aA, name: 'k'});
  barsN(ctx, GA, ks.map((k) => 1 / (k * k + 1)), {alpha: aA, color: SKY, w: 0.5});
  barsN(ctx, GA, ks.map((k) => 1 / (k * k)), {alpha: aA, color: LAV, w: 0.7, outline: true});
  label(ctx, [1180, 900], 'unter konvergent', {size: 28, color: LAV, alpha: aA, weight: 800});
  label(ctx, [1180, 945], '⇒ konvergent', {size: 30, color: YEL, alpha: aA, weight: 800});
  const aB = a * prog(t, T.umgek, 0.6);
  axesN(ctx, GB, 12.8, [0, 1.1], {alpha: aB, name: 'k'});
  barsN(ctx, GB, ks.map((k) => 1 / Math.sqrt(k)), {alpha: aB, color: SKY, w: 0.5, show: prog(t, T.wurzel, 1.2) * 12});
  barsN(ctx, GB, ks.map((k) => 1 / k), {alpha: aB, color: LAV, w: 0.7, outline: true});
  label(ctx, [1650, 900], 'über divergent', {size: 28, color: LAV, alpha: aB, weight: 800});
  label(ctx, [1650, 945], '⇒ divergent', {size: 30, color: KOR, alpha: aB, weight: 800});
  label(ctx, gp(GA, 5, 0.85), 'Σ 1/(k² + 1)', {size: 26, color: SKY, alpha: aA, weight: 800, mono: true});
  label(ctx, gp(GB, 6.5, 0.85), 'Σ 1/√k', {size: 26, color: SKY, alpha: aB * prog(t, T.wurzel, 0.6), weight: 800, mono: true});
};

/* ---------- Akt 4: Quotientenkriterium ---------- */
const G4: GF = {o: [960, 880], ux: 70, uy: 980};
const FRQ = ['1', '¾', '⅔', '⅝', '⅗', '7/12', '4/7'];
const phaseRatio = (ctx: Ctx, t: number) => {
  const a = prog(t, T.beste - 0.2, 0.6) * (1 - prog(t, T.beiK - 0.4, 0.5));
  if (a <= 0.005) return;
  axesN(ctx, G4, 12.8, [0, 0.58], {alpha: a, name: 'k', nt: [1, 3, 6, 9, 12], yt: [{v: 0.5, s: '½'}]});
  barsN(ctx, G4, KH, {alpha: a, color: SKY, w: 0.6, show: prog(t, T.nimm, 1.6) * 12});
  label(ctx, gp(G4, 6.5, 0.45), 'k / 2ᵏ', {size: 32, color: SKY, alpha: a * prog(t, T.nimm, 0.6), weight: 800, mono: true});
  FRQ.forEach((s, i) => {
    const k = prog(t, T.quot + 0.7 * i, 0.4);
    const p = gp(G4, i + 1.5, Math.max(KH[i], KH[i + 1]) + 0.06);
    label(ctx, p, `·${s}`, {size: 24, color: MINT, alpha: a * k, weight: 800, mono: true});
  });
  label(ctx, gp(G4, 9.5, 0.3), 'Quotient → ½', {size: 28, color: MINT, alpha: a * prog(t, T.quot + 5.0, 0.6), weight: 800});
  const aH = a * prog(t, T.abDritten, 0.8);
  graph(ctx, G4, (x) => KH[2] * (2 / 3) ** (x - 3), 3, 12.6, {alpha: aH, color: LAV, width: 3.5, draw: prog(t, T.abDritten, 1.4)});
  label(ctx, gp(G4, 5.6, 0.25), 'geometrisch, q = ⅔', {size: 26, color: LAV, alpha: aH, weight: 800, align: 'left'});
  chip(ctx, [1400, 230], 'Σ k/2ᵏ = 2', YEL, {alpha: a * prog(t, T.liegt + 1.4, 0.5), size: 32});
};

/* ---------- Akt 5: blind bei 1 ---------- */
const G5: GF = {o: [960, 880], ux: 42, uy: 560};
const phaseBlind = (ctx: Ctx, t: number) => {
  const a = prog(t, T.beiK - 0.2, 0.6) * (1 - prog(t, T.ganz - 0.4, 0.5));
  if (a <= 0.005) return;
  const ks = Array.from({length: 20}, (_, i) => i + 1);
  axesN(ctx, G5, 21, [0, 1.15], {alpha: a, name: 'k', nt: [5, 10, 15, 20], yt: [{v: 1, s: '1'}, {v: 0.5, s: '½'}]});
  hline(ctx, G5, 1, 0, 21, {alpha: a, color: YEL});
  dots(ctx, G5, ks.map((k) => k / (k + 1)), {alpha: a, color: MIST, r: 8, show: prog(t, T.beiK, 1.6) * 20});
  dots(ctx, G5, ks.map((k) => (k / (k + 1)) ** 2), {alpha: a, color: SKY, r: 8, show: prog(t, T.beiK + 0.8, 1.6) * 20});
  label(ctx, gp(G5, 2.2, 0.62), '1/k', {size: 28, color: MIST, alpha: a, weight: 800, mono: true});
  label(ctx, gp(G5, 1.6, 0.14), '1/k²', {size: 28, color: SKY, alpha: a, weight: 800, mono: true});
  label(ctx, gp(G5, 14, 0.62), 'Σ 1/k divergiert', {size: 28, color: KOR, alpha: a * prog(t, T.eineD, 0.5), weight: 800});
  label(ctx, gp(G5, 14, 0.48), 'Σ 1/k² konvergiert', {size: 28, color: YEL, alpha: a * prog(t, T.eineD + 1.0, 0.5), weight: 800});
  chip(ctx, [1400, 230], 'Quotient → 1: keine Aussage', KOR, {alpha: a * prog(t, T.blind, 0.5), size: 30});
};

/* ---------- Akt 6: Fakultäten, e² ---------- */
const G6: GF = {o: [980, 900], ux: 72, uy: 78};
const phaseExp = (ctx: Ctx, t: number) => {
  const a = prog(t, T.ganz - 0.2, 0.6) * (1 - prog(t, T.schluss + 0.6, 0.6) * 0.55);
  if (a <= 0.005) return;
  axesN(ctx, G6, 11.6, [0, 8.4], {alpha: a, name: 'k', nt: [], yt: [{v: 2, s: '2'}, {v: 5, s: '5'}, {v: 7, s: '7'}]});
  barsN(ctx, G6, EXP, {alpha: a, color: MIST, w: 0.5, n0: 0.5, show: prog(t, T.ganz, 1.6) * 11});
  label(ctx, gp(G6, 4.2, 1.6), '2ᵏ / k!', {size: 28, color: MIST, alpha: a, weight: 800, mono: true, align: 'left'});
  label(ctx, gp(G6, 7.6, 4.6), 'Quotient 2/(k + 1) → 0', {size: 26, color: MINT, alpha: a * prog(t, T.quot2, 0.6), weight: 800});
  stairs(ctx, G6, EXPS, {alpha: a * prog(t, T.parts, 0.5), color: SKY, width: 4, n0: 0, show: prog(t, T.parts, 6.0) * 11});
  ['1', '3', '5', '6,33', '7'].forEach((s, i) => label(ctx, gp(G6, i + 0.5, EXPS[i] + 0.32), s, {size: 22, color: SKY, alpha: a * prog(t, T.parts + 1.0 * i + 0.4, 0.4), weight: 800, mono: true}));
  const aE = a * prog(t, T.eQ, 0.6);
  hline(ctx, G6, Math.E ** 2, 0, 11.4, {alpha: aE, color: YEL, width: 3});
  label(ctx, gp(G6, 9.4, Math.E ** 2 + 0.42), 'e² ≈ 7,389', {size: 32, color: YEL, alpha: aE, weight: 800, mono: true});
  const aN = a * prog(t, T.eQ + 2.0, 0.6);
  label(ctx, [1580, 640], '(1 + 2/n)ⁿ', {size: 30, color: LAV, alpha: aN, weight: 800, mono: true});
  EN.forEach((v, i) => label(ctx, [1580, 690 + 42 * i], `n = ${[10, 100, 1000][i]}:  ${fmt(v)}`, {size: 26, color: LAV, alpha: aN * prog(t, T.eQ + 2.4 + 0.5 * i, 0.4), weight: 800, mono: true}));
  chip(ctx, [1400, 200], 'zwei Wege, dieselbe Zahl', YEL, {alpha: a * prog(t, T.zwei, 0.5), size: 30});
  void linePx;
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseBars(ctx, t);
  phaseStairs(ctx, t);
  phaseMajor(ctx, t);
  phaseRatio(ctx, t);
  phaseBlind(ctx, t);
  phaseExp(ctx, t);
};
void Q;
