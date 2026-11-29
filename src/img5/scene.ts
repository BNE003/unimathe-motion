// MG-V5: Relationen als Punktmengen in ℤ × ℤ. Kongruenz modulo 3 bildet Streifen; reflexiv, symmetrisch, transitiv
// im Bild; die Spalten ergeben drei Klassen. Gegenbeispiel „Abstand ≤ 1“, zum Schluss die Zahlengerade aufgewickelt.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, life, lerp, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {arrowPx, band, cross, hull, label, linePx, token, XY} from '../img/kitSet';
import {LE, mod3, N, NB, R3, TRANS, ZS} from './math';
import {T} from './timeline';

export const OX = 1370;
export const OY = 540;
export const U = 58;
export const gp = (a: number, b: number): XY => [OX + a * U, OY - b * U];
const ROW = 975;
const rowP = (n: number): XY => [OX + n * U, ROW];
export const CLS = [MATH.sky.base, MATH.mint.base, MATH.lavender.base];
const flip = (p: [number, number], k: number): [number, number] => {
  const m = (p[0] + p[1]) / 2;
  const n = ((p[0] - p[1]) / 2) * Math.cos(Math.PI * k);
  return [m + n, m - n];
};
const dotPx = (ctx: Ctx, p: XY, r: number, color: string, alpha: number) => {
  if (alpha <= 0.005) return;
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(p[0], p[1], r, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
};
const ringPx = (ctx: Ctx, p: XY, r: number, color: string, alpha: number) => {
  if (alpha <= 0.005) return;
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(p[0], p[1], r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
};

const phaseGrid = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.wickeln, 0.8));
  if (a <= 0.005) return;
  // Achsen und blasse Punkte
  linePx(ctx, gp(-N - 0.6, 0), gp(N + 0.6, 0), {color: MATH.mist.base, alpha: 0.6 * a, width: 2});
  linePx(ctx, gp(0, -N - 0.6), gp(0, N + 0.6), {color: MATH.mist.base, alpha: 0.6 * a, width: 2});
  label(ctx, gp(N + 0.9, -0.1), 'a', {size: 30, alpha: a, color: MATH.mist.base});
  label(ctx, gp(0.4, N + 0.8), 'b', {size: 30, alpha: a, color: MATH.mist.base});
  for (const x of ZS) for (const y of ZS) dotPx(ctx, gp(x, y), 3.5, MATH.mist.base, 0.45 * a);
  // = und ≤
  const eq = a * life(t, T.gleich, T.kleiner, 0.6, 0.4);
  const le = a * life(t, T.kleiner, T.drei, 0.6, 0.5);
  for (const x of ZS) for (const y of ZS) {
    if (x === y) dotPx(ctx, gp(x, y), 8, MATH.lavender.base, eq);
    if (LE(x, y)) dotPx(ctx, gp(x, y), 8, MATH.lavender.base, le * prog(t, T.kleiner + (y - x) * 0.05, 0.4));
  }
  // Streifen modulo 3
  const m = a * prog(t, T.drei + 1.0, 0.8) * (1 - prog(t, T.gegen, 0.7));
  const lines = a * life(t, T.streifen, T.spalte, 0.6, 0.6);
  for (let k = -4; k <= 4; k++) linePx(ctx, gp(-N - 0.4, -N - 0.4 + 3 * k), gp(N + 0.4, N + 0.4 + 3 * k), {color: MATH.mint.base, alpha: 0.35 * lines, width: 2, dash: [8, 8]});
  const col = prog(t, T.nurdrei + 0.4, 0.8);
  const refl = life(t, T.reflexiv, T.symm + 0.4, 0.5, 0.5);
  for (const x of ZS) for (const y of ZS) {
    if (!R3(x, y)) continue;
    const base = x === y && refl > 0.3 ? MATH.yellow.base : MATH.mint.base;
    const c = col > 0.5 ? CLS[mod3(x)] : base;
    dotPx(ctx, gp(x, y), 8.5, c, m * prog(t, T.drei + 1.0 + Math.abs(x - y) * 0.06, 0.4));
    if (x === y) dotPx(ctx, gp(x, y), 12, MATH.yellow.base, 0.35 * m * bump(t, T.reflexiv + 0.3, 1.6));
  }
  // Symmetrisch: Kopie an der Diagonalen umklappen
  const sy = a * life(t, T.symm + 0.6, T.nicht, 0.4, 0.5);
  if (sy > 0.005) {
    const k = prog(t, T.symm + 0.8, 1.8);
    for (const x of ZS) for (const y of ZS) if (R3(x, y) && x !== y) dotPx(ctx, gp(...flip([x, y], k)), 6, MATH.yellow.base, 0.7 * sy);
    linePx(ctx, gp(-N - 0.5, -N - 0.5), gp(N + 0.5, N + 0.5), {color: MATH.yellow.base, alpha: 0.6 * sy, width: 2.5, dash: [12, 8]});
  }
  const ns = a * life(t, T.nicht + 0.2, T.trans, 0.4, 0.5);
  if (ns > 0.005) {
    const k = prog(t, T.nicht + 0.4, 1.4);
    for (const x of ZS) for (const y of ZS) if (LE(x, y) && x !== y && y - x <= 4) dotPx(ctx, gp(...flip([x, y], k)), 6, MATH.coral.base, 0.75 * ns);
  }
  // Transitiv: Sprünge −5 → −2 → 4, dann direkt −5 → 4
  const tr = a * life(t, T.trans + 0.6, T.spalte, 0.5, 0.5);
  if (tr > 0.005) {
    const [p, q, r] = TRANS;
    const hop = (u: number, v: number, at: number, color: string) => {
      const A = rowP(u);
      const B = rowP(v);
      arrowPx(ctx, [A[0], A[1] - 26], [B[0], B[1] - 26], {color, alpha: tr, width: 4, head: 16, bend: -0.32 * Math.abs(B[0] - A[0]), draw: prog(t, at, 0.8)});
    };
    hop(p, q, T.trans + 0.8, MATH.mint.base);
    hop(q, r, T.trans + 2.0, MATH.mint.base);
    hop(p, r, T.trans + 3.6, MATH.yellow.base);
    ringPx(ctx, gp(p, q), 15, MATH.mint.base, tr * prog(t, T.trans + 1.4, 0.4));
    ringPx(ctx, gp(q, r), 15, MATH.mint.base, tr * prog(t, T.trans + 2.6, 0.4));
    ringPx(ctx, gp(p, r), 15 + 6 * bump(t, T.trans + 4.2, 1.2), MATH.yellow.base, tr * prog(t, T.trans + 4.2, 0.4));
  }
  // Spalten über 0 und 3
  const c0 = a * life(t, T.null - 0.6, T.nurdrei + 0.4, 0.5, 0.5);
  const c3 = a * life(t, T.dreiS, T.nurdrei + 0.4, 0.5, 0.5);
  for (const [x, s] of [
    [0, c0],
    [3, c3],
  ] as [number, number][]) {
    const p = gp(x, 0);
    band(ctx, p[0] - 22, gp(0, N + 0.5)[1], p[0] + 22, gp(0, -N - 0.5)[1], MATH.sky.base, 0.2 * s);
  }
  // Gegenbeispiel: Band |a − b| ≤ 1
  const nb = a * prog(t, T.nachbar, 0.8);
  for (const x of ZS) for (const y of ZS) if (NB(x, y)) dotPx(ctx, gp(x, y), 8, MATH.coral.base, nb * prog(t, T.nachbar + Math.abs(x + y) * 0.03, 0.4));
};

// Zahlenreihe unten; am Ende auf einen Kreis gewickelt
const RC: XY = [1370, 560];
const RAD = 230;
const phaseRow = (ctx: Ctx, t: number) => {
  const a = prog(t, T.drei + 0.4, 0.8);
  if (a <= 0.005) return;
  const colored = prog(t, T.null, 0.6);
  const all3 = prog(t, T.nurdrei + 0.4, 0.8);
  const w = prog(t, T.wickeln + 0.6, 3.0);
  const settle = prog(t, T.punkt, 1.2);
  const circ = prog(t, T.wickeln + 0.4, 0.8);
  if (circ > 0.005) {
    ctx.globalAlpha = 0.6 * circ;
    ctx.strokeStyle = MATH.mist.base;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(RC[0], RC[1], RAD, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  // Gegenbeispiel: Bögen und überlappende Gruppen
  const nb = life(t, T.nulleins, T.wickeln, 0.5, 0.5);
  if (nb > 0.005) {
    const hop = (u: number, v: number, at: number, color: string) =>
      arrowPx(ctx, [rowP(u)[0], ROW - 26], [rowP(v)[0], ROW - 26], {color, alpha: nb, width: 4, head: 14, bend: -26, draw: prog(t, at, 0.6)});
    hop(0, 1, T.nulleins + 0.3, MATH.mint.base);
    hop(1, 2, T.nulleins + 1.4, MATH.mint.base);
    const bad = prog(t, T.nulleins + 2.8, 0.6);
    arrowPx(ctx, [rowP(0)[0], ROW - 30], [rowP(2)[0], ROW - 30], {color: MATH.coral.base, alpha: nb * bad, width: 4, head: 14, bend: -60, dash: [8, 7]});
    cross(ctx, [rowP(1)[0], ROW - 92], 26, MATH.coral.base, nb * prog(t, T.nulleins + 3.4, 0.4));
    const ov = life(t, T.ueber, T.wickeln, 0.6, 0.5);
    hull(ctx, [rowP(1)[0], ROW - 4], [U * 1.5, 34], {color: MATH.sky.base, alpha: ov, fill: 0.08});
    hull(ctx, [rowP(2)[0], ROW + 4], [U * 1.5, 34], {color: MATH.lavender.base, alpha: ov, fill: 0.08});
  }
  ZS.forEach((n) => {
    const c = mod3(n);
    const inCol0 = c === 0 ? colored * (1 - all3) : 0;
    const color = all3 > 0.5 ? CLS[c] : inCol0 > 0.5 ? MATH.sky.base : MATH.chalk.base;
    const th = -Math.PI / 2 + (2 * Math.PI * n) / 3;
    const wind = Math.floor((n + 1) / 3);
    const rr = RAD + 34 * wind * (1 - settle);
    const circleP: XY = [RC[0] + rr * Math.cos(th), RC[1] + rr * Math.sin(th)];
    const kk = clamp((w - Math.abs(n) * 0.04) / 0.76);
    const p: XY = [lerp(rowP(n)[0], circleP[0], kk), lerp(rowP(n)[1], circleP[1], kk)];
    token(ctx, p, String(n).replace('-', '−'), {alpha: a * prog(t, T.drei + 0.4 + (n + N) * 0.04, 0.4) * (1 - 0.6 * settle * (n === c ? 0 : 1)), r: 21, size: 19, color, glow: c === 0 ? 0.5 * bump(t, T.null, 1.4) : 0});
  });
  // Klassen als Punkte auf dem Kreis
  const cp = prog(t, T.punkt + 1.0, 0.6);
  [0, 1, 2].forEach((c) => {
    const th = -Math.PI / 2 + (2 * Math.PI * c) / 3;
    const q: XY = [RC[0] + RAD * Math.cos(th), RC[1] + RAD * Math.sin(th)];
    const out: XY = [RC[0] + (RAD + 78) * Math.cos(th), RC[1] + (RAD + 78) * Math.sin(th)];
    token(ctx, q, `[${c}]`, {alpha: cp, r: 38, size: 28, color: CLS[c], glow: 0.6 * bump(t, T.punkt + 1.0, 1.4)});
    label(ctx, out, ['…, −3, 0, 3, …', '…, −2, 1, 4, …', '…, −1, 2, 5, …'][c], {size: 24, alpha: cp * prog(t, T.punkt + 1.8 + c * 0.3, 0.5), color: CLS[c], weight: 600, align: c === 0 ? 'center' : c === 1 ? 'left' : 'right'});
  });
  label(ctx, RC, 'ℤ/3ℤ', {size: 48, alpha: prog(t, T.objekte, 0.6), color: MATH.chalk.base, weight: 700});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseGrid(ctx, t);
  phaseRow(ctx, t);
};
