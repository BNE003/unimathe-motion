// MG-V1: Eine Menge als Hülle mit Marken. Gehört x dazu? Reihenfolge und Wiederholung ändern nichts, ein Sieb
// beschreibt eine Menge durch eine Eigenschaft, ∅ ist eine leere Hülle und {∅} eine Hülle mit einer leeren Hülle darin.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, easeOut, glide, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {arrowPx, check, cross, hull, label, lerpXY, linePx, token, XY} from '../img/kitSet';
import {N20, passEven, passSmall, REAL_LABELS, REALS, SIEVED, SQUARES} from './math';
import {T} from './timeline';

export const C1: XY = [1380, 560];
const RA: XY = [300, 220];
const SLOT: XY[] = [
  [1250, 520],
  [1400, 650],
  [1535, 500],
];
const START: XY[] = [
  [980, 230],
  [1760, 900],
  [1820, 220],
];
// Nach dem Umordnen steht 3 links, 1 in der Mitte, 2 rechts
const SLOT2 = [1, 2, 0];
const arc = (a: XY, b: XY, k: number, h: number): XY => {
  const p = lerpXY(a, b, k);
  return [p[0], p[1] - h * Math.sin(Math.PI * k)];
};

const phaseA = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.eigenschaft, 0.7));
  if (a <= 0.005) return;
  const hA = a * prog(t, T.hier - 0.4, 0.8);
  const ok2 = prog(t, T.zwei + 0.3, 0.5);
  hull(ctx, C1, RA, {color: MATH.sky.base, alpha: hA, fill: 0.08, width: 3.5, glow: 0.6 * bump(t, T.zwei + 0.3, 1.4)});
  label(ctx, [C1[0] - RA[0] + 46, C1[1] - RA[1] + 46], 'A', {size: 44, color: MATH.sky.base, alpha: hA, weight: 700});
  const perm = prog(t, T.reihe + 0.8, 1.6);
  for (let i = 0; i < 3; i++) {
    const fly = prog(t, T.hier + 0.4 + i * 0.35, 1.3);
    const home = arc(SLOT[i], SLOT[SLOT2[i]], perm, i === 1 ? -60 : 60);
    const p = lerpXY(START[i], home, fly);
    const g = i === 1 ? bump(t, T.zwei + 0.2, 1.6) : 0;
    const merge = i === 0 || i === 2 ? bump(t, T.eins + 0.4, 1.0) : 0;
    token(ctx, p, String(i + 1), {alpha: a * prog(t, T.hier + 0.4 + i * 0.35, 0.4), color: i === 1 && ok2 > 0.5 && t < T.fuenf ? MATH.mint.base : MATH.chalk.base, glow: g + merge});
  }
  // Probe 5 prallt ab
  const f = life(t, T.fuenf, T.folgt + 0.4, 0.4, 0.5);
  if (f > 0.005) {
    const go = prog(t, T.fuenf, 0.9, easeOut);
    const back = prog(t, T.fuenf + 0.9, 0.7);
    const x = 1880 - 170 * go + 90 * back;
    token(ctx, [x, 560], '5', {alpha: a * f, color: back > 0.2 ? MATH.coral.base : MATH.chalk.base});
    cross(ctx, [x, 480], 30, MATH.coral.base, a * f * prog(t, T.fuenf + 1.0, 0.4));
  }
  check(ctx, [SLOT[1][0], SLOT[1][1] - 74], 34, MATH.mint.base, a * life(t, T.zwei + 0.4, T.fuenf, 0.3, 0.4), prog(t, T.zwei + 0.4, 0.5));
  // Doppelte Marken fliegen auf 1 und 3 und verschmelzen
  for (const [j, s, from] of [
    [0, '1', [1000, 900]],
    [2, '3', [1800, 900]],
  ] as [number, string, XY][]) {
    const k = prog(t, T.doppelt + 0.5 + (j ? 0.5 : 0), 1.4);
    const merged = prog(t, T.eins + 0.2 + (j ? 0.4 : 0), 0.5);
    if (k <= 0.005 || merged >= 0.999) continue;
    const target = SLOT[SLOT2[j]];
    const p = lerpXY(from, [target[0] + 44 * (1 - merged), target[1] + 30 * (1 - merged)], k);
    token(ctx, p, s, {alpha: a * (1 - merged), scale: 1 - 0.5 * merged, color: MATH.lavender.base});
  }
};

// Sieb: 1 bis 20 fallen durch „gerade“ und „< 10“
const ROW_Y = 250;
const S1 = 470;
const S2 = 680;
const BOT: XY = [1380, 890];
const rowX = (i: number) => 905 + i * 49;
const endX = (n: number) => BOT[0] - 180 + SIEVED.indexOf(n) * 120;
const phaseB = (ctx: Ctx, t: number) => {
  const a = prog(t, T.eigenschaft + 0.3, 0.7) * (1 - prog(t, T.entstehen, 0.6));
  if (a <= 0.005) return;
  const sv = prog(t, T.sieb + 0.4, 0.8);
  for (const [y, s, d] of [
    [S1, 'gerade', 0],
    [S2, '< 10', 0.3],
  ] as [number, string, number][]) {
    const k = sv * prog(t, T.sieb + 0.4 + d, 0.8);
    linePx(ctx, [880, y], [880 + 970 * k, y], {color: MATH.lavender.base, alpha: a * 0.9, width: 4, dash: [6, 10]});
    label(ctx, [1846, y + 34], s, {size: 30, color: MATH.lavender.base, alpha: a * k, align: 'right', mono: true, weight: 500});
  }
  const hb = a * prog(t, T.bleiben + 0.8, 0.8);
  hull(ctx, BOT, [300, 80], {color: MATH.mint.base, alpha: hb, fill: 0.08, glow: 0.5 * bump(t, T.bleiben + 2.2, 1.6)});
  N20.forEach((n, i) => {
    const t0 = T.laufen + i * 0.06;
    const k1 = prog(t, t0, 0.8, (x) => glide(x));
    const e = passEven(n);
    const s = passSmall(n);
    const k2 = e ? prog(t, t0 + 0.9, 0.7) : 0;
    const k3 = e && s ? prog(t, t0 + 1.7, 0.9) : 0;
    let y = ROW_Y + (S1 - 28 - ROW_Y) * k1;
    if (e) y += (S2 - S1) * k2;
    let x = rowX(i);
    if (e && s) {
      y += (BOT[1] - (S2 - 28)) * k3;
      x += (endX(n) - x) * k3;
    }
    const stopped = (!e && k1 > 0.98) || (e && !s && k2 > 0.98);
    const col = stopped ? MATH.coral.base : e && s && k3 > 0.98 ? MATH.mint.base : MATH.chalk.base;
    const al = stopped ? 0.45 : 1;
    const big = 1 + 0.35 * k3;
    token(ctx, [x, y], String(n), {alpha: a * prog(t, T.eigenschaft + 0.6 + i * 0.03, 0.4) * al, r: 20, color: col, size: 20, scale: big, glow: e && s ? bump(t, T.bleiben + 2.2 + SIEVED.indexOf(n) * 0.5, 1.0) : 0});
  });
};

// n ↦ n²
const phaseQ = (ctx: Ctx, t: number) => {
  const a = prog(t, T.entstehen + 0.3, 0.7) * (1 - prog(t, T.nichts, 0.6));
  if (a <= 0.005) return;
  label(ctx, [965, 380], 'n', {size: 40, alpha: a, color: MATH.sky.base});
  label(ctx, [965, 700], 'n²', {size: 40, alpha: a * prog(t, T.quadrat, 0.6), color: MATH.yellow.base});
  [1, 2, 3, 4].forEach((n, i) => {
    const x = 1080 + i * 190;
    token(ctx, [x, 380], String(n), {alpha: a * prog(t, T.entstehen + 0.4 + i * 0.15, 0.4), color: MATH.sky.base});
    const k = prog(t, T.quadrat + 0.4 + i * 0.5, 0.8);
    arrowPx(ctx, [x, 425], [x, 650], {color: MATH.yellow.base, alpha: a, draw: k, width: 4});
    token(ctx, [x, 700], String(SQUARES[i]), {alpha: a * prog(t, T.quadrat + 1.0 + i * 0.5, 0.4), color: MATH.yellow.base});
  });
  label(ctx, [1080 + 4 * 190, 380], '…', {size: 48, alpha: a * prog(t, T.entstehen + 1.0, 0.4)});
  label(ctx, [1080 + 4 * 190, 700], '…', {size: 48, alpha: a * prog(t, T.quadrat + 3.0, 0.4)});
};

// Kein x besteht x² = −1: übrig bleibt die leere Menge
const LY = 300;
const lx = (v: number) => 1370 + v * 140;
const phaseE = (ctx: Ctx, t: number) => {
  const a = prog(t, T.nichts + 0.3, 0.7) * (1 - prog(t, T.vorsicht, 0.6));
  if (a <= 0.005) return;
  linePx(ctx, [900, LY], [1840, LY], {color: MATH.mist.base, alpha: a * 0.9, width: 3});
  for (let k = -3; k <= 3; k++) linePx(ctx, [lx(k), LY - 10], [lx(k), LY + 10], {color: MATH.mist.base, alpha: a * 0.9, width: 2.5});
  label(ctx, [1840, LY - 34], 'ℝ', {size: 34, alpha: a, color: MATH.mist.base, align: 'right'});
  const sv = prog(t, T.nichts + 0.8, 0.8);
  linePx(ctx, [880, 560], [880 + 970 * sv, 560], {color: MATH.lavender.base, alpha: a * 0.9, width: 4, dash: [6, 10]});
  label(ctx, [1846, 594], 'x² = −1', {size: 30, alpha: a * sv, color: MATH.lavender.base, align: 'right', mono: true, weight: 500});
  REALS.forEach((v, i) => {
    const t0 = T.keine + 0.3 + i * 0.16;
    const k = prog(t, t0, 0.8);
    const stop = k > 0.98;
    token(ctx, [lx(v), LY + (532 - LY) * k], REAL_LABELS[i], {alpha: a * prog(t, T.nichts + 0.6 + i * 0.05, 0.4) * (stop ? 0.5 : 1), r: 28, size: 24, color: stop ? MATH.coral.base : MATH.chalk.base});
  });
  const e = a * prog(t, T.leer, 0.8);
  hull(ctx, [1370, 830], [220, 110], {color: MATH.mint.base, alpha: e, fill: 0.06, glow: 0.4 * bump(t, T.leer + 0.4, 1.6)});
  label(ctx, [1660, 830], '∅', {size: 56, alpha: e, color: MATH.mint.base, weight: 500});
};

// ∅ gegen {∅}
export const SMALL: XY = [1060, 600];
export const BIG: XY = [1540, 600];
const phaseD = (ctx: Ctx, t: number) => {
  const a = prog(t, T.vorsicht + 0.2, 0.7) * (1 - prog(t, T.gleich, 0.6));
  if (a <= 0.005) return;
  hull(ctx, SMALL, [130, 100], {color: MATH.mist.base, alpha: a * prog(t, T.vorsicht + 0.2, 0.6), fill: 0.05});
  label(ctx, [SMALL[0], SMALL[1] + 150], '∅', {size: 46, alpha: a, color: MATH.mist.base, weight: 500});
  const b = a * prog(t, T.vorsicht + 0.8, 0.7);
  hull(ctx, BIG, [270, 210], {color: MATH.sky.base, alpha: b, fill: 0.07, width: 3.5});
  const inner = prog(t, T.etwas + 0.8, 0.6);
  hull(ctx, BIG, [110, 80], {color: inner > 0.5 ? MATH.mint.base : MATH.mist.base, alpha: a * prog(t, T.enthaelt, 0.7), fill: 0.08 + 0.1 * inner, glow: bump(t, T.etwas + 0.8, 1.6)});
  label(ctx, [BIG[0], BIG[1] + 260], '{∅}', {size: 46, alpha: b, color: MATH.sky.base, weight: 500});
  check(ctx, [BIG[0] + 160, BIG[1] - 110], 40, MATH.mint.base, a * prog(t, T.genau, 0.4), prog(t, T.genau, 0.6));
  label(ctx, [SMALL[0], SMALL[1] + 205], '0 Elemente', {size: 30, alpha: a * prog(t, T.hat, 0.6), color: MATH.mist.base, weight: 500});
  label(ctx, [BIG[0], BIG[1] + 315], '1 Element', {size: 30, alpha: a * prog(t, T.hat, 0.6), color: MATH.mint.base, weight: 600});
};

// Gleichheit: dieselben Antworten
const phaseG = (ctx: Ctx, t: number) => {
  const a = prog(t, T.gleich + 0.3, 0.7);
  if (a <= 0.005) return;
  const g = bump(t, T.mehr - 0.6, 1.8);
  for (const [c, order] of [
    [[1250, 600], ['1', '2', '3']],
    [[1690, 600], ['3', '1', '2']],
  ] as [XY, string[]][]) {
    hull(ctx, c, [170, 140], {color: MATH.sky.base, alpha: a, fill: 0.07, glow: g});
    order.forEach((s, i) => token(ctx, [c[0] - 80 + i * 80, c[1] + (i === 1 ? 40 : -30)], s, {alpha: a * prog(t, T.gleich + 0.5 + i * 0.15, 0.4), color: g > 0.3 ? MATH.mint.base : MATH.chalk.base}));
  }
  label(ctx, [1470, 600], '=', {size: 72, alpha: a * prog(t, T.gleich + 1.4, 0.5), weight: 500});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseA(ctx, t);
  phaseB(ctx, t);
  phaseQ(ctx, t);
  phaseE(ctx, t);
  phaseD(ctx, t);
  phaseG(ctx, t);
};
