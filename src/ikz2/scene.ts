// KZ-V2: Die Vierteldrehung. Zahlengerade unter mal 2, mal −1 und mal i, die Gaußsche Zahlenebene, Addieren als
// Verschieben, mal i dreht das ganze Gitter, die Potenzen von i im Quadrat, das Produkt (2 + 3i)(1 − i) = z − iz.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {label, XY} from '../img/kitSet';
import {chip} from '../igr/kitGroup';
import {dotPx} from '../ilg/kitLogic';
import {add, C, CHALK, LAV, life2, MINT, MIST, mul, polar, powT, rich, scl, SKY, YEL, zarc, zarrow, zaxes, zcircle, zdot, zgrid, zp, ZP, zpath} from '../ikz/kitComplex';
import {I, IZ, MIZ, W1, Z, Z1} from './math';
import {T} from './timeline';

export const C2: XY = [1330, 560];
const CX = 1330;
const HALF = Math.PI;
const QUARTER = Math.PI / 2;

/* ---------- Akt 1: drei Bewegungen der Zahlengeraden ---------- */
const P1: ZP = {o: [1330, 600], u: 92};
const phaseLine = (ctx: Ctx, t: number) => {
  const a = prog(t, T.mal2 - 0.3, 0.6) * (1 - prog(t, T.soWird + 0.6, 0.6));
  if (a <= 0.005) return;
  const s = prog(t, T.mal2 + 0.4, 1.0) * (1 - prog(t, T.mal2 + 2.4, 0.8));
  const th1 = HALF * prog(t, T.minus + 0.6, 1.3) * (1 - prog(t, T.undI - 0.7, 0.7));
  const two = (QUARTER * prog(t, T.zweimal + 0.4, 1.0) + QUARTER * prog(t, T.zweimal + 2.0, 1.0)) * (1 - prog(t, T.vierteld - 0.8, 0.7));
  const th3 = QUARTER * prog(t, T.vierteld + 0.3, 1.3);
  const th = th1 + two + th3;
  const grid = prog(t, T.soWird, 1.0);
  // Geisterbild der waagerechten Geraden
  zpath(ctx, P1, [[-3.6, 0], [3.6, 0]], {alpha: a * 0.25 * Math.min(1, th * 3), color: MIST, width: 2});
  zpath(ctx, P1, [polar(-3.6 * (1 + s), th), polar(3.6 * (1 + s), th)], {alpha: a * (1 - grid), color: th3 > 0.5 ? LAV : SKY, width: 3});
  for (let v = -3; v <= 3; v++) {
    const z = polar(v * (1 + s), th);
    const col = v === 1 ? YEL : v === 2 && th1 > 0.01 ? MINT : CHALK;
    dotPx(ctx, zp(P1, z), v === 0 ? 8 : 10, col, a * (v === 0 ? 0.8 : 1), v === 1 ? bump(t, T.dort, 1.6) : 0);
    const off = polar(0.42, th - QUARTER);
    const name = th3 > 0.6 ? (v === 0 ? '0' : v === 1 ? 'i' : v === -1 ? '−i' : `${v < 0 ? '−' : ''}${Math.abs(v)}i`) : v < 0 ? `−${-v * (1 + s)}` : String(v * (1 + s));
    const sh = s > 0.02 && s < 0.98 ? 0 : 1;
    label(ctx, zp(P1, add(z, off)), name, {size: 24, color: col, alpha: a * sh * (1 - grid * 0.9), weight: 700, mono: true});
  }
  label(ctx, [CX, 330], 'mal 2: strecken', {size: 32, color: SKY, alpha: a * life2(t, T.mal2 + 0.2, T.minus, 0.4, 0.4), weight: 800});
  label(ctx, [CX, 330], 'mal (−1): halbe Drehung', {size: 32, color: MINT, alpha: a * life2(t, T.minus + 0.2, T.undI, 0.4, 0.4), weight: 800});
  // zwei Vierteldrehungen
  const aQ = a * life2(t, T.zweimal, T.vierteld - 0.2, 0.4, 0.5);
  zarc(ctx, P1, 70, 0, Math.min(two, QUARTER), {alpha: aQ, text: '90°', draw: 1, textR: 110});
  zarc(ctx, P1, 70, QUARTER, Math.max(QUARTER, two), {alpha: aQ, text: '90°', draw: 1, textR: 110});
  label(ctx, [CX, 330], 'i · i = −1', {size: 40, color: LAV, alpha: aQ, weight: 800, mono: true});
  const aV = a * prog(t, T.vierteld, 0.5) * (1 - grid);
  zarc(ctx, P1, 70, 0, th3, {alpha: aV, text: '90°', textR: 112, head: true});
  label(ctx, [CX + 300, 250], 'mal i: Vierteldrehung', {size: 32, color: LAV, alpha: aV, weight: 800});
};

/* ---------- Akt 2 und 3: die Ebene, Addieren ---------- */
const P2: ZP = {o: [1330, 590], u: 100};
const B2 = {x0: -4, x1: 4, y0: -3, y1: 3};
const phasePlane = (ctx: Ctx, t: number) => {
  const a = prog(t, T.soWird, 1.0) * (1 - prog(t, T.malI - 0.3, 0.5));
  if (a <= 0.005) return;
  zgrid(ctx, P2, B2, {alpha: a});
  zaxes(ctx, P2, B2, {alpha: a, names: t > T.waag});
  const aP = a * life2(t, T.punkt, T.addieren, 0.5, 0.4);
  zdot(ctx, P2, Z1, '2 + i', {alpha: aP, color: CHALK, dx: 46, dy: -16});
  zdot(ctx, P2, W1, '1 + 2i', {alpha: aP * prog(t, T.punkt + 1.2, 0.5), color: CHALK, dx: 50, dy: -16});
  zpath(ctx, P2, [[2, 0], Z1, [0, 1]], {alpha: aP * prog(t, T.punkt + 1.6, 0.5), color: MIST, width: 2, dash: [6, 8]});
  label(ctx, [CX, 165], 'a + bi  ↔  Punkt (a, b)', {size: 32, color: CHALK, alpha: aP, weight: 800, mono: true});
  chip(ctx, [CX, 165], 'Gaußsche Zahlenebene', SKY, {alpha: a * life2(t, T.gauss, T.addieren, 0.5, 0.4), size: 30});
  // Addieren
  const aA = a * prog(t, T.addieren - 0.2, 0.5);
  zarrow(ctx, P2, Z1, {alpha: aA, color: CHALK, draw: prog(t, T.summe, 0.6)});
  zarrow(ctx, P2, W1, {alpha: aA * (1 - 0.6 * prog(t, T.haengt, 0.6)), color: SKY, draw: prog(t, T.summe + 0.8, 0.6)});
  const k = prog(t, T.haengt, 1.0);
  zarrow(ctx, P2, add(scl(Z1, k), W1), {alpha: aA * prog(t, T.haengt, 0.3), color: SKY, from: scl(Z1, k)});
  zdot(ctx, P2, [3, 3], '3 + 3i', {alpha: aA * prog(t, T.haengt + 1.0, 0.5), color: YEL, glow: 0.6, dx: 54, dy: -14});
  zdot(ctx, P2, Z1, '2 + i', {alpha: aA, color: CHALK, dx: 46, dy: 18});
  zdot(ctx, P2, W1, '1 + 2i', {alpha: aA * prog(t, T.summe + 0.8, 0.4), color: SKY, dx: -54, dy: -10});
  label(ctx, [CX, 165], '(2 + i) + (1 + 2i) = 3 + 3i', {size: 32, color: CHALK, alpha: aA * prog(t, T.summe, 0.5), weight: 800, mono: true});
};

/* ---------- Akt 4: mal i dreht die Ebene ---------- */
const F: C[][] = [
  [
    [1.8, 0.62],
    [1.8, 1.42],
    [2.32, 1.42],
  ],
  [
    [1.8, 1.04],
    [2.18, 1.04],
  ],
];
const phaseRotate = (ctx: Ctx, t: number) => {
  const a = prog(t, T.malI - 0.3, 0.6) * (1 - prog(t, T.dreht - 0.3, 0.5));
  if (a <= 0.005) return;
  const p = prog(t, T.malI + 0.6, 2.4);
  const w = powT(I, p);
  const map = (z: C) => mul(w, z);
  zgrid(ctx, P2, B2, {alpha: a * 0.4});
  zgrid(ctx, P2, {x0: -3, x1: 3, y0: -3, y1: 3}, {alpha: a, map});
  F.forEach((f) => zpath(ctx, P2, f.map(map), {alpha: a, color: YEL, width: 5}));
  zarrow(ctx, P2, map(Z1), {alpha: a, color: CHALK});
  zarc(ctx, P2, 150, Math.atan2(1, 2), Math.atan2(1, 2) + p * QUARTER, {alpha: a * prog(t, T.malI + 0.6, 0.4), text: p > 0.9 ? '90°' : '', textR: 185});
  zdot(ctx, P2, map(Z1), p > 0.98 ? '−1 + 2i' : p < 0.02 ? '2 + i' : '', {alpha: a, color: CHALK, dx: p > 0.5 ? -70 : 50, dy: -14});
  label(ctx, [CX, 165], 'i (2 + i) = 2i + i² = −1 + 2i', {size: 32, color: CHALK, alpha: a * prog(t, T.aus, 0.5), weight: 800, mono: true});
  label(ctx, [CX, 950], '(a, b)  ↦  (−b, a)', {size: 34, color: LAV, alpha: a * prog(t, T.punkt21, 0.5), weight: 800, mono: true});
  chip(ctx, [CX + 330, 950], 'gegen den Uhrzeigersinn', LAV, {alpha: a * prog(t, T.jeder + 1.2, 0.5), size: 26});
};

/* ---------- Akt 5: die Potenzen von i ---------- */
const P5: ZP = {o: [1330, 580], u: 230};
const SQ: C[] = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];
const SQN = ['1', 'i', '−1', '−i'];
const phasePowers = (ctx: Ctx, t: number) => {
  const a = prog(t, T.dreht - 0.3, 0.6) * (1 - prog(t, T.allg - 0.3, 0.5));
  if (a <= 0.005) return;
  zaxes(ctx, P5, {x0: -1.4, x1: 1.4, y0: -1.4, y1: 1.4}, {alpha: a * 0.7, ticks: false, names: false});
  zcircle(ctx, P5, 1, {alpha: a * 0.5, color: MIST, width: 2});
  // Zeiger läuft viermal eine Vierteldrehung weiter
  const steps = [0, 1, 2, 3].map((k) => prog(t, T.dreht + 0.6 + k * 0.8, 0.6)).reduce((s, v) => s + v, 0);
  const back = prog(t, T.hoch + 0.6, 0.6);
  const toM1 = prog(t, T.rest, 0.8) * 2;
  const th = QUARTER * (steps * (1 - back) + toM1);
  const inv = prog(t, T.durch, 0.8);
  const thF = th * (1 - inv) + -QUARTER * inv;
  zpath(ctx, P5, SQ, {alpha: a, color: YEL, width: 3.5, closed: true, draw: Math.min(1, steps / 4) * (1 - 0.0)});
  SQ.forEach((z, k) => zdot(ctx, P5, z, SQN[k], {alpha: a * prog(t, T.dreht + 0.4 + k * 0.8, 0.4), color: CHALK, dx: z[0] * 48 + (z[1] ? 30 : 0), dy: -z[1] * 44 + (z[0] ? -26 : 0), glow: k === 2 ? bump(t, T.rest + 0.9, 1.6) : k === 3 ? bump(t, T.durch + 0.9, 1.6) : 0}));
  zarrow(ctx, P5, polar(1, thF), {alpha: a, color: LAV, width: 5});
  chip(ctx, [CX, 190], 'Uhr mit vier Stunden:  i⁴ = 1', LAV, {alpha: a * prog(t, T.uhr, 0.5), size: 28});
  label(ctx, [CX, 960], '2026 = 4 · 506 + 2', {size: 32, color: CHALK, alpha: a * life2(t, T.hoch + 0.4, T.rest + 0.5, 0.5, 0.4), weight: 800, mono: true});
  label(ctx, [CX, 960], 'i²⁰²⁶ = i² = −1', {size: 32, color: YEL, alpha: a * life2(t, T.rest + 0.6, T.durch, 0.5, 0.4), weight: 800, mono: true});
  zarc(ctx, P5, 120, 0, -QUARTER, {alpha: a * prog(t, T.durch, 0.4), color: MINT, draw: prog(t, T.durch, 0.8), head: true});
  label(ctx, [CX, 960], '1 / i = −i:  ein Schritt zurück', {size: 32, color: MINT, alpha: a * prog(t, T.durch + 0.6, 0.5), weight: 800, mono: true});
};

/* ---------- Akt 6: Pfeil und Vierteldrehung ---------- */
const P6: ZP = {o: [1200, 600], u: 104};
const B6 = {x0: -3, x1: 5, y0: -2, y1: 3};
const phaseProduct = (ctx: Ctx, t: number) => {
  const a = prog(t, T.allg - 0.3, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  zgrid(ctx, P6, B6, {alpha: a});
  zaxes(ctx, P6, B6, {alpha: a, names: false});
  const aZ = a * prog(t, T.nimm, 0.5);
  zarrow(ctx, P6, Z, {alpha: aZ, color: CHALK, draw: prog(t, T.nimm, 0.6)});
  zdot(ctx, P6, Z, 'z = 2 + 3i', {alpha: aZ, color: CHALK, dx: 0, dy: -30});
  const aI = a * prog(t, T.ausm + 1.0, 0.5);
  zarrow(ctx, P6, IZ, {alpha: aI * (1 - 0.5 * prog(t, T.zweite + 1.6, 0.5)), color: LAV, dash: [10, 8], draw: prog(t, T.ausm + 1.0, 0.6)});
  zdot(ctx, P6, IZ, 'iz', {alpha: aI, color: LAV, dx: -30, dy: -26});
  zarc(ctx, P6, 70, Math.atan2(3, 2), Math.atan2(3, 2) + QUARTER, {alpha: aI, text: '90°', textR: 102, draw: prog(t, T.ausm + 1.0, 0.8)});
  const aM = a * prog(t, T.zweite + 1.2, 0.5);
  zarrow(ctx, P6, MIZ, {alpha: aM * (1 - prog(t, T.zusammen + 0.4, 0.4)), color: LAV, draw: prog(t, T.zweite + 1.2, 0.6)});
  zdot(ctx, P6, MIZ, '−iz', {alpha: aM * (1 - prog(t, T.zusammen + 0.4, 0.4)), color: LAV, dx: 40, dy: 22});
  const k = prog(t, T.zusammen, 1.0);
  zarrow(ctx, P6, add(scl(Z, k), MIZ), {alpha: aM * prog(t, T.zusammen, 0.2), color: LAV, from: scl(Z, k)});
  zdot(ctx, P6, [5, 1], '5 + i', {alpha: a * prog(t, T.zusammen + 1.0, 0.5), color: YEL, glow: 0.7, dx: 10, dy: 36});
  zarrow(ctx, P6, [5, 1], {alpha: a * prog(t, T.zusammen + 1.0, 0.5), color: YEL, draw: prog(t, T.zusammen + 1.0, 0.6)});
  rich(ctx, [CX, 150], [{s: '(2 + 3i)(1 − i) = '}, {s: 'z', color: CHALK}, {s: ' − '}, {s: 'i·z', color: LAV}, {s: ' = 5 + i', color: YEL, a: prog(t, T.zusammen + 1.0, 0.5)}], {size: 32, alpha: a * prog(t, T.ausm, 0.5)});
  zarc(ctx, P6, 250, Math.atan2(3, 2), Math.atan2(1, 5), {alpha: a * prog(t, T.heraus, 0.5), color: MIST, draw: prog(t, T.heraus, 1.0), head: true, width: 3});
  chip(ctx, [CX + 330, 960], 'gedreht und gestreckt: Video 4', SKY, {alpha: a * prog(t, T.heraus + 0.8, 0.5), size: 26});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseLine(ctx, t);
  phasePlane(ctx, t);
  phaseRotate(ctx, t);
  phasePowers(ctx, t);
  phaseProduct(ctx, t);
};
