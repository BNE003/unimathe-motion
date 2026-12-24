// KZ-V3: Spiegeln und teilen. z = 1 + 2i und sein Spiegelbild, Summe und Produkt reell, Pythagoras, z² gegen z z̄,
// Abstände und der Kreis |z − 1| = 2, die Division (5 + i)/(1 − i) als Zurücknehmen der Multiplikation aus V2.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {label, XY} from '../img/kitSet';
import {chip} from '../igr/kitGroup';
import {add, barLabel, C, carg, CHALK, KOR, LAV, life2, MINT, mirrorAxis, MIST, mul, polar, powT, scl, SKY, YEL, zarc, zarrow, zaxes, zcircle, zdot, zgrid, zp, ZP, zpath} from '../ikz/kitComplex';
import {WA, Z, Z2, ZA, ZB} from './math';
import {T} from './timeline';

export const C3: XY = [1330, 560];
const CX = 1330;
const PHI = carg(Z);

/* ---------- Akt 1 und 2: Spiegelbild, Summe, Produkt, Pythagoras ---------- */
const P1: ZP = {o: [1060, 600], u: 112};
const B1 = {x0: -1, x1: 6, y0: -3, y1: 3};
const phaseMirror = (ctx: Ctx, t: number) => {
  const a = prog(t, T.spiegle - 0.3, 0.6) * (1 - prog(t, T.fehler - 0.3, 0.5));
  if (a <= 0.005) return;
  zgrid(ctx, P1, B1, {alpha: a});
  zaxes(ctx, P1, B1, {alpha: a, names: false});
  mirrorAxis(ctx, P1, -1, 6.3, a * life2(t, T.spiegle + 0.6, T.ergaenzen, 0.6, 0.6));
  const aZ = a * (1 - prog(t, T.betrag - 0.2, 0.4));
  zarrow(ctx, P1, Z, {alpha: aZ, color: CHALK});
  zdot(ctx, P1, Z, 'z = 1 + 2i', {alpha: aZ, color: CHALK, dx: 80, dy: -14});
  const m = prog(t, T.entsteht - 0.4, 1.2);
  const zb: C = [1, 2 - 4 * m];
  zpath(ctx, P1, [Z, ZB], {alpha: aZ * life2(t, T.entsteht - 0.4, T.ergaenzen, 0.4, 0.4), color: MINT, width: 2, dash: [6, 8]});
  zarrow(ctx, P1, zb, {alpha: aZ * prog(t, T.entsteht - 0.4, 0.3) * (1 - 0.4 * prog(t, T.summe, 0.4)), color: MINT});
  zdot(ctx, P1, zb, '', {alpha: aZ * prog(t, T.entsteht - 0.4, 0.3), color: MINT});
  barLabel(ctx, [zp(P1, ZB)[0] + 44, zp(P1, ZB)[1] + 6], 'z', {alpha: aZ * prog(t, T.entsteht + 0.6, 0.4), size: 30});
  label(ctx, [zp(P1, ZB)[0] + 120, zp(P1, ZB)[1] + 6], '= 1 − 2i', {size: 28, color: MINT, alpha: aZ * prog(t, T.entsteht + 0.6, 0.4), weight: 800, mono: true});
  zarc(ctx, P1, 60, 0, PHI, {alpha: aZ * life2(t, T.real, T.summe, 0.4, 0.4), text: '+φ', textR: 92});
  zarc(ctx, P1, 60, 0, -PHI, {alpha: aZ * life2(t, T.real, T.summe, 0.4, 0.4), color: MINT, text: '−φ', textR: 92});
  // Summe
  const aS = aZ * life2(t, T.summe, T.produkt, 0.4, 0.4);
  const k = prog(t, T.summe + 0.4, 1.0);
  zarrow(ctx, P1, add(scl(Z, k), ZB), {alpha: aS, color: MINT, from: scl(Z, k)});
  zdot(ctx, P1, [2, 0], 'sum 2', {alpha: aS * prog(t, T.summe + 1.4, 0.4), color: YEL, dy: 40, glow: 0.5});
  // Produkt: z wird um −φ gedreht und um √5 gestreckt
  const aP = aZ * life2(t, T.produkt, T.allg, 0.4, 0.4);
  const p = prog(t, T.produkt + 1.4, 2.4);
  const zp1 = mul(Z, powT(ZB, p, -PHI));
  zarrow(ctx, P1, zp1, {alpha: aP, color: YEL, width: 5});
  zarc(ctx, P1, 90, PHI, carg(zp1), {alpha: aP * prog(t, T.produkt + 1.4, 0.3), color: MINT, text: p > 0.9 ? '−φ' : '', textR: 124});
  zdot(ctx, P1, [5, 0], 'product 5', {alpha: aP * prog(t, T.fuenf, 0.4), color: YEL, dy: 40, glow: 0.6});
  label(ctx, [CX, 180], '(1 + 2i)(1 − 2i) = 1 − 4i² = 5', {size: 32, color: CHALK, alpha: aP * prog(t, T.produkt + 1.0, 0.5), weight: 800, mono: true});
  // Pythagoras
  const aT = a * life2(t, T.allg, T.fehler, 0.4, 0.4);
  zpath(ctx, P1, [[0, 0], [1, 0]], {alpha: aT * prog(t, T.pyth, 0.5) * (1 - prog(t, T.bei34 - 0.2, 0.4)), color: SKY, width: 6});
  zpath(ctx, P1, [[1, 0], Z], {alpha: aT * prog(t, T.pyth + 0.5, 0.5) * (1 - prog(t, T.bei34 - 0.2, 0.4)), color: LAV, width: 6});
  zpath(ctx, P1, [[0, 0], Z], {alpha: aT * prog(t, T.pyth + 1.0, 0.5) * (1 - prog(t, T.bei34 - 0.2, 0.4)), color: YEL, width: 6});
  label(ctx, zp(P1, [0.5, -0.32]), 'a = 1', {size: 26, color: SKY, alpha: aT * prog(t, T.pyth, 0.5) * (1 - prog(t, T.bei34 - 0.2, 0.4)), weight: 800, mono: true});
  label(ctx, zp(P1, [1.55, 1]), 'b = 2', {size: 26, color: LAV, alpha: aT * prog(t, T.pyth + 0.5, 0.5) * (1 - prog(t, T.bei34 - 0.2, 0.4)), weight: 800, mono: true});
  label(ctx, zp(P1, [0.05, 1.25]), '|z| = √5', {size: 28, color: YEL, alpha: aT * prog(t, T.betrag, 0.5) * (1 - prog(t, T.bei34 - 0.2, 0.4)), weight: 800, mono: true});
  label(ctx, [CX, 180], '(a + bi)(a − bi) = a² + b² = |z|²', {size: 32, color: CHALK, alpha: aT * prog(t, T.allg + 0.4, 0.5), weight: 800, mono: true});
  // |3 + 4i| = 5
  label(ctx, [CX, 250], '|3 + 4i| = √(9 + 16) = 5', {size: 32, color: YEL, alpha: aT * prog(t, T.bei34, 0.5), weight: 800, mono: true});
};

/* ---------- Akt 3: |z|² ist nicht z² ---------- */
const P3: ZP = {o: [1330, 720], u: 82};
const phaseConfuse = (ctx: Ctx, t: number) => {
  const a = prog(t, T.fehler - 0.3, 0.6) * (1 - prog(t, T.mitB - 0.3, 0.5));
  if (a <= 0.005) return;
  const B = {x0: -6, x1: 6, y0: -1, y1: 6};
  zgrid(ctx, P3, B, {alpha: a * 0.7});
  zaxes(ctx, P3, B, {alpha: a, names: false, tickEvery: 1, size: 18});
  zpath(ctx, P3, Array.from({length: 61}, (_, k) => polar(5, ((-12 + (204 * k) / 60) * Math.PI) / 180)), {alpha: a * prog(t, T.laenge, 0.6), color: SKY, width: 3, dash: [10, 10], draw: prog(t, T.laenge, 1.2)});
  zarrow(ctx, P3, Z, {alpha: a, color: CHALK});
  zdot(ctx, P3, Z, 'z', {alpha: a, color: CHALK, dx: 26, dy: -16});
  zarrow(ctx, P3, Z2, {alpha: a * prog(t, T.zq, 0.5), color: KOR, width: 5, draw: prog(t, T.zq, 0.8)});
  zdot(ctx, P3, Z2, 'z² = −3 + 4i', {alpha: a * prog(t, T.zq + 0.6, 0.4), color: KOR, dx: -20, dy: -34});
  zarrow(ctx, P3, [5, 0], {alpha: a * prog(t, T.fehler + 1.2, 0.5), color: MINT, width: 5});
  zdot(ctx, P3, [5, 0], '', {alpha: a * prog(t, T.fehler + 1.2, 0.5), color: MINT});
  label(ctx, [zp(P3, [5, 0])[0], zp(P3, [5, 0])[1] - 40], '|z|² = 5', {size: 28, color: MINT, alpha: a * prog(t, T.fehler + 1.2, 0.5), weight: 800, mono: true});
  label(ctx, [CX, 180], 'same length 5, different direction', {size: 32, color: CHALK, alpha: a * prog(t, T.laenge, 0.5), weight: 800});
  chip(ctx, [CX, 250], 'number times mirror image: always positive real', MINT, {alpha: a * prog(t, T.zzq, 0.5), size: 26});
};

/* ---------- Akt 4: Abstände und der Kreis ---------- */
const P4: ZP = {o: [1130, 640], u: 92};
const phaseDist = (ctx: Ctx, t: number) => {
  const a = prog(t, T.mitB - 0.3, 0.6) * (1 - prog(t, T.teilen - 0.3, 0.5));
  if (a <= 0.005) return;
  const B = {x0: -2, x1: 6, y0: -3, y1: 4};
  zgrid(ctx, P4, B, {alpha: a});
  zaxes(ctx, P4, B, {alpha: a, names: false, size: 20});
  const aD = a * life2(t, T.zw - 0.3, T.kreis + 0.2, 0.4, 0.4);
  zdot(ctx, P4, ZA, 'z', {alpha: aD, color: CHALK, dx: 24, dy: -20});
  zdot(ctx, P4, WA, 'w', {alpha: aD, color: CHALK, dx: 24, dy: 20});
  zpath(ctx, P4, [WA, ZA], {alpha: aD, color: SKY, width: 5, draw: prog(t, T.zw + 0.6, 0.8)});
  label(ctx, zp(P4, [1.6, 1.6]), '|z − w| = 5', {size: 28, color: SKY, alpha: aD * prog(t, T.zw + 1.2, 0.4), weight: 800, mono: true});
  const aK = a * prog(t, T.kreis, 0.5);
  const d = prog(t, T.kreis + 0.6, 2.2);
  zcircle(ctx, P4, 2, {alpha: aK, color: YEL, width: 4, c: [1, 0], draw: d});
  const q = add([1, 0], polar(2, d * 2 * Math.PI));
  zpath(ctx, P4, [[1, 0], q], {alpha: aK, color: MIST, width: 2.5, dash: [6, 6]});
  zdot(ctx, P4, q, '', {alpha: aK, color: YEL, r: 9});
  zdot(ctx, P4, [1, 0], '1', {alpha: aK, color: CHALK, r: 7, dy: 30});
  label(ctx, [CX, 180], '|z − 1| = 2:  a circle around 1 with radius 2', {size: 30, color: YEL, alpha: aK * prog(t, T.kreis + 1.0, 0.5), weight: 800, mono: true});
};

/* ---------- Akt 6: Teilen nimmt die Multiplikation zurück ---------- */
const P6: ZP = {o: [1120, 730], u: 84};
const phaseUndo = (ctx: Ctx, t: number) => {
  const a = prog(t, T.geom - 0.3, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  const B = {x0: -1, x1: 8, y0: -1, y1: 6.5};
  zgrid(ctx, P6, B, {alpha: a});
  zaxes(ctx, P6, B, {alpha: a, names: false, size: 18});
  const s1 = prog(t, T.malMinus + 0.3, 2.0);
  const s2 = prog(t, T.malPlus + 0.3, 2.0);
  const s3 = prog(t, T.durch2 + 0.3, 1.6);
  let w: C = mul([2, 3], powT([1, -1], s1, -Math.PI / 4));
  w = mul(w, powT([1, 1], s2, Math.PI / 4));
  w = scl(w, 1 - 0.5 * s3);
  zdot(ctx, P6, [2, 3], '2 + 3i', {alpha: a * 0.6, color: MIST, dx: -64, dy: -6});
  zdot(ctx, P6, [5, 1], '5 + i', {alpha: a * prog(t, T.malMinus + 2.2, 0.4) * 0.8, color: MIST, dx: 0, dy: 34});
  zdot(ctx, P6, [4, 6], '4 + 6i', {alpha: a * prog(t, T.malPlus + 2.2, 0.4) * 0.8, color: MIST, dx: 64, dy: -6});
  zarrow(ctx, P6, w, {alpha: a, color: s3 > 0.98 ? YEL : CHALK, width: 5});
  zdot(ctx, P6, w, '', {alpha: a, color: s3 > 0.98 ? YEL : CHALK, glow: bump(t, T.durch2 + 2.0, 1.6)});
  const r0 = 130;
  zarc(ctx, P6, r0, carg([2, 3]), carg([2, 3]) - (Math.PI / 4) * s1, {alpha: a * life2(t, T.malMinus, T.malPlus + 2.4, 0.4, 0.4), color: LAV, text: '−45°', textR: r0 + 36});
  zarc(ctx, P6, r0 + 60, carg([5, 1]), carg([5, 1]) + (Math.PI / 4) * s2, {alpha: a * life2(t, T.malPlus, T.durch2 + 2.0, 0.4, 0.4), color: MINT, text: '+45°', textR: r0 + 96});
  label(ctx, [CX, 900], 'times (1 − i): −45°, length times √2', {size: 28, color: LAV, alpha: a * prog(t, T.malMinus, 0.5), weight: 800, mono: true});
  label(ctx, [CX, 948], 'times (1 + i): +45°, length times √2', {size: 28, color: MINT, alpha: a * prog(t, T.malPlus, 0.5), weight: 800, mono: true});
  label(ctx, [CX, 996], 'by 2: both stretches taken back', {size: 28, color: YEL, alpha: a * prog(t, T.durch2, 0.5), weight: 800, mono: true});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseMirror(ctx, t);
  phaseConfuse(ctx, t);
  phaseDist(ctx, t);
  phaseUndo(ctx, t);
};
