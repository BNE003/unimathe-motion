// KZ-V4: Drehen und strecken. Polarform von 1 + i, die Falle mit dem Arkustangens, mal z schickt das Einheitsquadrat
// auf ein gedrehtes, gestrecktes Quadrat (und das ganze Gitter folgt), Längen mal und Winkel plus, die
// Additionstheoreme als Geschenk und der Weg (1 + iπ/n)^n zur −1.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {cross, label, XY} from '../img/kitSet';
import {chip} from '../igr/kitGroup';
import {C, CHALK, DEG, KOR, LAV, life2, MINT, MIST, mul, polar, powT, SKY, YEL, zarc, zarrow, zaxes, zcircle, zdot, zgrid, zp, ZP, zpath} from '../ikz/kitComplex';
import {eulerPath, NS, W, Z, ZW} from './math';
import {T} from './timeline';

export const C4: XY = [1330, 560];
const CX = 1330;

/* ---------- Akt 1 und 2: Länge, Winkel, die Falle ---------- */
const P1: ZP = {o: [1330, 610], u: 190};
const B1 = {x0: -2, x1: 2, y0: -1.6, y1: 1.6};
const phasePolar = (ctx: Ctx, t: number) => {
  const a = prog(t, T.einen - 0.3, 0.6) * (1 - prog(t, T.malZ - 0.3, 0.5));
  if (a <= 0.005) return;
  zgrid(ctx, P1, B1, {alpha: a});
  zaxes(ctx, P1, B1, {alpha: a, names: false});
  zarrow(ctx, P1, Z, {alpha: a, color: CHALK, width: 5});
  zdot(ctx, P1, Z, '1 + i', {alpha: a, color: CHALK, dx: 44, dy: -20});
  const aK = a * life2(t, T.koord, T.oder + 1.0, 0.4, 0.5);
  zpath(ctx, P1, [[0, 0], [1, 0]], {alpha: aK, color: SKY, width: 6});
  zpath(ctx, P1, [[1, 0], Z], {alpha: aK, color: LAV, width: 6});
  label(ctx, zp(P1, [0.5, -0.17]), 'a = 1', {size: 26, color: SKY, alpha: aK, weight: 800, mono: true});
  label(ctx, zp(P1, [1.28, 0.5]), 'b = 1', {size: 26, color: LAV, alpha: aK, weight: 800, mono: true});
  const aL = a * prog(t, T.oder + 0.8, 0.5);
  zpath(ctx, P1, [[0, 0], Z], {alpha: aL, color: SKY, width: 7});
  label(ctx, zp(P1, [0.32, 0.62]), '√2', {size: 32, color: SKY, alpha: aL, weight: 800, mono: true});
  zarc(ctx, P1, 90, 0, 45 * DEG, {alpha: a * prog(t, T.oder + 2.4, 0.4), draw: prog(t, T.oder + 2.4, 0.8), text: '45°', textR: 128});
  label(ctx, [CX, 190], '1 + i = √2 · (cos 45° + i sin 45°)', {size: 32, color: CHALK, alpha: a * prog(t, T.polar, 0.5) * (1 - prog(t, T.falle, 0.4)), weight: 800, mono: true});
  // die Falle
  const aF = a * prog(t, T.minus, 0.5);
  zarrow(ctx, P1, [-1, -1], {alpha: aF, color: KOR, width: 5});
  zdot(ctx, P1, [-1, -1], '−1 − i', {alpha: aF, color: KOR, dx: -20, dy: 36});
  label(ctx, [CX, 190], 'b / a = 1 bei beiden', {size: 32, color: CHALK, alpha: aF * (1 - prog(t, T.arcus, 0.4)), weight: 800});
  label(ctx, [CX, 190], 'arctan 1 = 45° bei beiden?', {size: 32, color: KOR, alpha: aF * prog(t, T.arcus, 0.4), weight: 800, mono: true});
  cross(ctx, [CX + 270, 190], 40, KOR, aF * prog(t, T.skizze, 0.4));
  zarc(ctx, P1, 60, 0, 225 * DEG, {alpha: aF * prog(t, T.skizze + 0.6, 0.4), draw: prog(t, T.skizze + 0.6, 1.4), color: YEL, text: '225°', textR: 92, head: true});
  chip(ctx, [CX, 1000], 'Skizze! links unten: 225°', YEL, {alpha: aF * prog(t, T.skizze + 2.0, 0.5), size: 28});
};

/* ---------- Akt 3: mal z dreht und streckt die ganze Ebene ---------- */
const P3: ZP = {o: [1330, 620], u: 118};
const phaseMap = (ctx: Ctx, t: number) => {
  const a = prog(t, T.malZ - 0.3, 0.6) * (1 - prog(t, T.regel - 0.3, 0.5));
  if (a <= 0.005) return;
  const B = {x0: -3, x1: 3, y0: -2.5, y1: 2.5};
  const p = prog(t, T.schickt + 0.6, 2.6);
  const pg = prog(t, T.weil + 0.6, 2.6);
  const mq = (z: C) => mul(powT(Z, p), z);
  const mg = (z: C) => mul(powT(Z, pg), z);
  zgrid(ctx, P3, B, {alpha: a * (pg > 0.01 ? 0.35 : 1)});
  if (pg > 0.01) zgrid(ctx, P3, {x0: -2, x1: 2, y0: -2, y1: 2}, {alpha: a, map: mg});
  zaxes(ctx, P3, B, {alpha: a * 0.6, names: false, ticks: false});
  const sq: C[] = [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  ];
  zpath(ctx, P3, sq.map(mq), {alpha: a * prog(t, T.malZ + 0.4, 0.5), color: SKY, width: 4, closed: true, fill: 0.18});
  zarrow(ctx, P3, mq([1, 0]), {alpha: a * prog(t, T.malZ + 0.4, 0.5), color: CHALK, width: 5});
  zarrow(ctx, P3, mq([0, 1]), {alpha: a * prog(t, T.malZ + 0.4, 0.5), color: LAV, width: 5});
  zdot(ctx, P3, mq([1, 0]), p > 0.98 ? 'z = 1 + i' : p < 0.02 ? '1' : '', {alpha: a, color: CHALK, dx: 22, dy: -4, align: 'left'});
  zdot(ctx, P3, mq([0, 1]), p > 0.98 ? 'iz = −1 + i' : p < 0.02 ? 'i' : '', {alpha: a, color: LAV, dx: -22, dy: -4, align: 'right'});
  zarc(ctx, P3, 70, 0, 45 * DEG * p, {alpha: a * prog(t, T.quadrat, 0.4), text: '45°', textR: 104});
  label(ctx, [CX, 180], '1 ↦ z,   i ↦ iz', {size: 34, color: CHALK, alpha: a * prog(t, T.schickt, 0.5) * (1 - prog(t, T.quadrat, 0.4)), weight: 800, mono: true});
  label(ctx, [CX, 180], 'Quadrat: Seite √2, gedreht um 45°', {size: 32, color: SKY, alpha: a * prog(t, T.quadrat, 0.4), weight: 800});
  chip(ctx, [CX, 1000], 'mal z: drehen um den Winkel, strecken um die Länge', YEL, {alpha: a * prog(t, T.dreht, 0.5), size: 28});
};

/* ---------- Akt 4: Längen mal, Winkel plus ---------- */
const P4: ZP = {o: [1400, 760], u: 175};
const phaseRule = (ctx: Ctx, t: number) => {
  const a = prog(t, T.regel - 0.3, 0.6) * (1 - prog(t, T.nebenbei - 0.3, 0.5));
  if (a <= 0.005) return;
  const B = {x0: -2, x1: 2, y0: -0.6, y1: 3};
  zgrid(ctx, P4, B, {alpha: a, step: 0.5, lineA: 0.22});
  zaxes(ctx, P4, B, {alpha: a, names: false});
  const aZ = a * prog(t, T.z1, 0.5);
  zarrow(ctx, P4, Z, {alpha: aZ, color: CHALK, width: 5});
  zdot(ctx, P4, Z, 'z: √2, 45°', {alpha: aZ, color: CHALK, dx: 86, dy: 0});
  zarc(ctx, P4, 60, 0, 45 * DEG, {alpha: aZ, color: LAV, draw: prog(t, T.z1 + 0.6, 0.6)});
  const aW = a * prog(t, T.w1, 0.5);
  zarrow(ctx, P4, W, {alpha: aW, color: SKY, width: 5});
  zdot(ctx, P4, W, 'w: 2, 60°', {alpha: aW, color: SKY, dx: 76, dy: -10});
  zarc(ctx, P4, 84, 0, 60 * DEG, {alpha: aW * (1 - prog(t, T.prod, 0.4)), color: SKY, draw: prog(t, T.w1 + 0.6, 0.6)});
  const aP = a * prog(t, T.prod, 0.5);
  zarc(ctx, P4, 60, 45 * DEG, 105 * DEG, {alpha: aP, color: MINT, draw: prog(t, T.prod + 0.4, 0.8), text: '+60°', textR: 96});
  zarc(ctx, P4, 118, 0, 105 * DEG, {alpha: aP * prog(t, T.prod + 1.4, 0.4), color: YEL, text: '105°', textR: 150, draw: prog(t, T.prod + 1.4, 0.8)});
  zarrow(ctx, P4, ZW, {alpha: aP * prog(t, T.prod + 1.0, 0.4), color: YEL, width: 6, draw: prog(t, T.prod + 1.0, 0.8)});
  zdot(ctx, P4, ZW, 'zw: 2√2, 105°', {alpha: aP * prog(t, T.prod + 1.6, 0.4), color: YEL, dx: -10, dy: -36, glow: bump(t, T.ausm + 1.0, 1.6)});
  label(ctx, [CX, 180], 'Längen mal:  √2 · 2 = 2√2      Winkel plus:  45° + 60° = 105°', {size: 28, color: CHALK, alpha: a * prog(t, T.beim, 0.5), weight: 800, mono: true});
  label(ctx, [CX, 1000], '(1 + i)(1 + √3 i) = (1 − √3) + (1 + √3)i ≈ −0,73 + 2,73i', {size: 28, color: YEL, alpha: a * prog(t, T.ausm, 0.5), weight: 800, mono: true});
};

/* ---------- Akt 5: die Additionstheoreme ---------- */
const P5: ZP = {o: [1330, 700], u: 300};
const AL = 25 * DEG;
const BE = 50 * DEG;
const phaseTheorem = (ctx: Ctx, t: number) => {
  const a = prog(t, T.nebenbei - 0.3, 0.6) * (1 - prog(t, T.winkelAdd - 0.3, 0.5));
  if (a <= 0.005) return;
  zaxes(ctx, P5, {x0: -1.3, x1: 1.3, y0: -0.4, y1: 1.3}, {alpha: a * 0.7, ticks: false, names: false});
  zpath(ctx, P5, Array.from({length: 61}, (_, k) => polar(1, (Math.PI * k) / 60)), {alpha: a * 0.5, color: MIST, width: 2});
  const aA = a * prog(t, T.zwei, 0.5);
  zarrow(ctx, P5, polar(1, AL), {alpha: aA, color: CHALK, width: 5});
  zarc(ctx, P5, 90, 0, AL, {alpha: aA, color: LAV, text: 'α', textR: 120});
  zarrow(ctx, P5, polar(1, BE), {alpha: aA * prog(t, T.zwei + 0.8, 0.5), color: SKY, width: 5});
  zarc(ctx, P5, 150, 0, BE, {alpha: aA * prog(t, T.zwei + 0.8, 0.5), color: SKY, text: 'β', textR: 180});
  const aP = a * prog(t, T.zwei + 2.2, 0.5);
  const pr = polar(1, AL + BE);
  zarrow(ctx, P5, pr, {alpha: aP, color: YEL, width: 6, draw: prog(t, T.zwei + 2.2, 0.8)});
  zarc(ctx, P5, 220, 0, AL + BE, {alpha: aP, color: YEL, text: 'α + β', textR: 262, draw: prog(t, T.zwei + 2.2, 0.8)});
  const aR = a * prog(t, T.real, 0.5);
  zpath(ctx, P5, [[0, 0], [pr[0], 0]], {alpha: aR, color: SKY, width: 7});
  zpath(ctx, P5, [[pr[0], 0], pr], {alpha: aR * prog(t, T.real + 1.6, 0.5), color: LAV, width: 7});
  label(ctx, [zp(P5, [pr[0] / 2, 0])[0], zp(P5, [0, 0])[1] + 40], 'Realteil: cos(α + β)', {size: 26, color: SKY, alpha: aR, weight: 800});
  label(ctx, [zp(P5, pr)[0] + 24, zp(P5, pr)[1] - 30], 'Imaginärteil: sin(α + β)', {size: 26, color: LAV, alpha: aR * prog(t, T.real + 1.6, 0.5), weight: 800, align: 'left'});
};

/* ---------- Akt 6: woher das e kommt ---------- */
const P6: ZP = {o: [1420, 770], u: 168};
const phaseEuler = (ctx: Ctx, t: number) => {
  const a = prog(t, T.winkelAdd - 0.3, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  const B = {x0: -3, x1: 2, y0: -1, y1: 3.2};
  zgrid(ctx, P6, B, {alpha: a, lineA: 0.2});
  zaxes(ctx, P6, B, {alpha: a, names: false});
  zcircle(ctx, P6, 1, {alpha: a, color: MIST, width: 2.5});
  // Zeiger e^{iφ}, φ läuft
  const aE = a * life2(t, T.darum, T.setze, 0.5, 0.5);
  const ph = (0.3 + 1.6 * Math.sin((t - T.darum) * 0.8) ** 2) * prog(t, T.darum, 0.6);
  zarrow(ctx, P6, polar(1, ph), {alpha: aE, color: YEL, width: 5});
  zarc(ctx, P6, 46, 0, ph, {alpha: aE, color: LAV, text: 'φ', textR: 70});
  label(ctx, [zp(P6, polar(1.35, ph))[0], zp(P6, polar(1.35, ph))[1]], 'e^(iφ)', {size: 28, color: YEL, alpha: aE, weight: 800, mono: true});
  // Polygonzüge
  const starts = [T.jeder - 0.6, T.er + 0.4, T.nSolche, T.nSolche + 2.6];
  NS.forEach((n, i) => {
    const on = prog(t, starts[i], 0.4) * (i < NS.length - 1 ? 1 - prog(t, starts[i + 1], 0.6) * 0.75 : 1);
    if (on <= 0.005) return;
    const pts = eulerPath(n);
    const col = i === NS.length - 1 ? YEL : [KOR, LAV, SKY][i];
    zpath(ctx, P6, pts, {alpha: a * on, color: col, width: i === 3 ? 4 : 3.5, draw: prog(t, starts[i], 1.4)});
    if (n <= 8) pts.forEach((z) => zdot(ctx, P6, z, '', {alpha: a * on * prog(t, starts[i], 1.4), color: col, r: 6}));
    const e = pts[n];
    label(ctx, [zp(P6, e)[0] - 16, zp(P6, e)[1] - 26], `n = ${n}`, {size: 24, color: col, alpha: a * on * prog(t, starts[i] + 1.2, 0.4), weight: 800, mono: true, align: 'right'});
  });
  label(ctx, [CX, 180], '(1 + iπ/n)^n', {size: 34, color: CHALK, alpha: a * prog(t, T.setze, 0.5), weight: 800, mono: true});
  zdot(ctx, P6, [-1, 0], '−1', {alpha: a * prog(t, T.endet, 0.5), color: YEL, r: 12, glow: bump(t, T.endet + 0.6, 1.8), dx: 0, dy: 36});
  // halbe Drehung als Rückblende
  zarc(ctx, P6, 205, 0, Math.PI * prog(t, T.eiPi + 1.2, 1.2), {alpha: a * prog(t, T.eiPi + 1.2, 0.4), color: MINT, width: 4, head: true, text: 'halbe Drehung', textR: 250});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phasePolar(ctx, t);
  phaseMap(ctx, t);
  phaseRule(ctx, t);
  phaseTheorem(ctx, t);
  phaseEuler(ctx, t);
};
