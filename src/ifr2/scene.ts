// FR-V2: Unendlich gegen unendlich. Drei Brüche vom Typ ∞/∞ mit den Grenzwerten 3, 0, ∞; Balken, in denen die
// Splitter 2n und 5 neben n² verschwinden; der Streifen der Fläche 1 um ein Quadrat (Breite √(n+1) − √n) mit Lupe;
// (1 + 1/n)^n als Tauziehen und als Zinseszins über ein Jahr mit 1, 2, 12 und 365 Zinsterminen.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {arrowPx, label, linePx, XY} from '../img/kitSet';
import {chip} from '../igr/kitGroup';
import {CHALK, fmt, frac, GF, gp, hline, KOR, LAV, life2, MINT, MIST, SKY, YEL} from '../ifr/kitSeries';
import {gaxes, graph, pxPath} from '../ikz/kitComplex';
import {comp, q1, strip, ZN, ZV} from './math';
import {T} from './timeline';

export const C2: XY = [1330, 560];

/* ---------- Akt 1: drei Brüche ---------- */
const phaseThree = (ctx: Ctx, t: number) => {
  const a = prog(t, T.drei - 0.2, 0.6) * (1 - prog(t, T.imErsten - 0.4, 0.5));
  if (a <= 0.005) return;
  const F = [
    ['3n² + 2n', 'n² − 5', '3', T.erster],
    ['4n + 1', 'n² + 1', '0', T.zweiter],
    ['n³', '2n² + 1', '∞', T.dritter],
  ] as const;
  F.forEach(([num, den, res, at], i) => {
    const x = 1040 + i * 290;
    const ai = a * prog(t, T.drei + 0.4 * i, 0.5);
    frac(ctx, [x, 400], num, den, {alpha: ai, size: 34, color: SKY});
    label(ctx, [x, 485], '∞/∞', {size: 30, color: KOR, alpha: ai * prog(t, T.unendl + 0.3 * i, 0.4) * (1 - 0.6 * prog(t, at, 0.4)), weight: 800, mono: true});
    const ar = ai * prog(t, at, 0.5);
    arrowPx(ctx, [x, 515], [x, 605], {color: YEL, alpha: ar * 0.8, width: 3, head: 12});
    label(ctx, [x, 650], res, {size: 54, color: YEL, alpha: ar, weight: 800, mono: true});
  });
  chip(ctx, [1330, 820], 'keine Zahl, sondern ein Wettkampf', KOR, {alpha: a * prog(t, T.keine, 0.5), size: 32});
};

/* ---------- Akt 2: der stärkste Term gewinnt ---------- */
const nAt = (t: number) => 10 ** (1 + 2 * prog(t, T.tausend - 1.2, 2.2));
const bar = (ctx: Ctx, x: number, y: number, w: number, h: number, color: string, alpha: number, fill = 0.5) => {
  if (alpha <= 0.005 || w <= 0) return;
  ctx.globalAlpha = alpha * fill;
  ctx.fillStyle = color;
  ctx.fillRect(x, y - h / 2, w, h);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y - h / 2, w, h);
  ctx.globalAlpha = 1;
};
const phaseBars = (ctx: Ctx, t: number) => {
  const a = prog(t, T.imErsten - 0.2, 0.6) * (1 - prog(t, T.minus - 0.4, 0.5));
  if (a <= 0.005) return;
  const n = nAt(t);
  const U = 220; // Breite von n²
  const X0 = 930;
  const aB = a * prog(t, T.imErsten + 0.6, 0.6);
  label(ctx, [X0, 330], 'Zähler  3n² + 2n', {size: 28, color: SKY, alpha: aB, weight: 800, mono: true, align: 'left'});
  label(ctx, [X0, 520], 'Nenner  n² − 5', {size: 28, color: SKY, alpha: aB, weight: 800, mono: true, align: 'left'});
  for (let k = 0; k < 3; k++) {
    bar(ctx, X0 + k * U, 400, U - 4, 64, SKY, aB);
    label(ctx, [X0 + k * U + U / 2, 400], 'n²', {size: 28, color: CHALK, alpha: aB, weight: 800, mono: true});
  }
  const sl = (2 * n) / (n * n) * U;
  bar(ctx, X0 + 3 * U, 400, Math.max(sl, 1.2), 64, MIST, aB, 0.7);
  label(ctx, [X0 + 3 * U + Math.max(sl, 2) + 14, 400], '2n', {size: 26, color: MIST, alpha: aB, weight: 800, mono: true, align: 'left'});
  const cut = (5 / (n * n)) * U;
  bar(ctx, X0, 590, U - cut, 64, SKY, aB);
  label(ctx, [X0 + U / 2, 590], 'n²', {size: 28, color: CHALK, alpha: aB, weight: 800, mono: true});
  bar(ctx, X0 + U - cut, 590, Math.max(cut, 1.2), 64, KOR, aB * 0.9, 0.25);
  label(ctx, [X0 + U + 14, 590], '− 5', {size: 26, color: KOR, alpha: aB, weight: 800, mono: true, align: 'left'});
  // Zähler n und Quotient
  const aN = a * prog(t, T.zehn, 0.5);
  const nr = n < 14 ? 10 : n > 700 ? 1000 : Math.round(n);
  label(ctx, [1700, 330], `n = ${nr.toLocaleString('de-DE')}`, {size: 34, color: CHALK, alpha: aN, weight: 800, mono: true});
  label(ctx, [1700, 500], fmt(q1(nr), 3), {size: 52, color: YEL, alpha: aN, weight: 800, mono: true});
  label(ctx, [1700, 556], 'Quotient', {size: 24, color: MIST, alpha: aN, weight: 700});
  chip(ctx, [1330, 700], 'der stärkste Term gewinnt', YEL, {alpha: a * prog(t, T.staerkste, 0.5), size: 30});
  // Umformung
  const aU = a * prog(t, T.darum + 0.8, 0.6);
  frac(ctx, [1120, 870], '3n² + 2n', 'n² − 5', {alpha: aU, size: 32, color: SKY});
  label(ctx, [1260, 870], '=', {size: 36, color: CHALK, alpha: aU * prog(t, T.oben, 0.5), weight: 800, mono: true});
  frac(ctx, [1420, 870], '3 + 2/n', '1 − 5/n²', {alpha: aU * prog(t, T.oben, 0.5), size: 32, color: SKY});
  label(ctx, [1600, 870], '→ 3', {size: 40, color: YEL, alpha: aU * prog(t, T.bruch, 0.5), weight: 800, mono: true});
  label(ctx, [1420, 975], '2/n → 0,  5/n² → 0', {size: 24, color: MIST, alpha: aU * prog(t, T.oben + 3.0, 0.5), weight: 700, mono: true});
};

/* ---------- Akt 3: der Streifen um das Quadrat ---------- */
const phaseStrip = (ctx: Ctx, t: number) => {
  const a = prog(t, T.minus - 0.2, 0.6) * (1 - prog(t, T.dritte3 - 0.4, 0.5));
  if (a <= 0.005) return;
  // ∞ − ∞ vor dem Quadrat
  const aI = a * life2(t, T.minus, T.quadrat, 0.5, 0.5);
  label(ctx, [1330, 380], '∞ − ∞', {size: 84, color: KOR, alpha: aI, weight: 800, mono: true});
  label(ctx, [1330, 520], '√(n + 1) → ∞     √n → ∞', {size: 34, color: SKY, alpha: aI * prog(t, T.wurzel, 0.5), weight: 800, mono: true});
  label(ctx, [1330, 620], 'Differenz?', {size: 40, color: YEL, alpha: aI * prog(t, T.wurzel + 3.2, 0.5), weight: 800});
  const big = prog(t, T.zehnT, 0.8);
  const side = big > 0.5 ? 100 : 10;
  const S = 400;
  const o: XY = [960, 720]; // linke untere Ecke
  const aQ = a * prog(t, T.quadrat, 0.6);
  ctx.globalAlpha = aQ * 0.35;
  ctx.fillStyle = SKY;
  ctx.fillRect(o[0], o[1] - S, S, S);
  ctx.globalAlpha = 1;
  linePx(ctx, [o[0], o[1] - S], [o[0] + S, o[1] - S], {color: SKY, alpha: aQ, width: 2.5});
  linePx(ctx, [o[0] + S, o[1] - S], [o[0] + S, o[1]], {color: SKY, alpha: aQ, width: 2.5});
  linePx(ctx, [o[0], o[1]], [o[0] + S, o[1]], {color: SKY, alpha: aQ, width: 2.5});
  linePx(ctx, [o[0], o[1]], [o[0], o[1] - S], {color: SKY, alpha: aQ, width: 2.5});
  label(ctx, [o[0] + S / 2, o[1] - S / 2 - 20], `Fläche ${side === 10 ? '100' : '10 000'}`, {size: 32, color: CHALK, alpha: aQ, weight: 800});
  label(ctx, [o[0] + S / 2, o[1] + 34], `Seite ${side}`, {size: 28, color: SKY, alpha: aQ, weight: 800, mono: true});
  // L-Streifen (sichtbar verbreitert)
  const aS = a * prog(t, T.soll + 0.6, 0.6);
  const w = 6;
  ctx.globalAlpha = aS * 0.9;
  ctx.fillStyle = MINT;
  ctx.fillRect(o[0], o[1] - S - w, S + w, w);
  ctx.fillRect(o[0] + S, o[1] - S - w, w, S + w);
  ctx.globalAlpha = 1;
  label(ctx, [o[0] + S + 30, o[1] - S - 30], 'Fläche 1', {size: 28, color: MINT, alpha: aS, weight: 800, align: 'left'});
  label(ctx, [o[0] + S / 2, o[1] - S - 40], `Länge ≈ ${2 * side}`, {size: 26, color: MINT, alpha: aS * prog(t, T.laenge, 0.5), weight: 800, mono: true});
  // Lupe auf die Ecke
  const aL = a * prog(t, T.laenge + 1.2, 0.6);
  const L: XY = [1620, 430];
  const R = 190;
  if (aL > 0.005) {
    linePx(ctx, [o[0] + S, o[1] - S], [L[0] - R * 0.7, L[1] + R * 0.7], {color: MIST, alpha: aL * 0.6, width: 2, dash: [6, 6]});
    ctx.save();
    ctx.beginPath();
    ctx.arc(L[0], L[1], R, 0, Math.PI * 2);
    ctx.clip();
    ctx.globalAlpha = aL * 0.35;
    ctx.fillStyle = SKY;
    ctx.fillRect(L[0] - R, L[1] - 20, R, R + 20); // Ecke des Quadrats unten links der Lupe
    const d = strip(side) * 800; // 1 Einheit = 800 px in der Lupe
    ctx.globalAlpha = aL * 0.9;
    ctx.fillStyle = MINT;
    ctx.fillRect(L[0] - R, L[1] - 20 - d, R + d, d);
    ctx.fillRect(L[0], L[1] - 20 - d, d, R + 20 + d);
    ctx.restore();
    ctx.globalAlpha = aL;
    ctx.strokeStyle = CHALK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(L[0], L[1], R, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  const aW = a * prog(t, T.genau - 0.6, 0.6);
  label(ctx, [L[0], L[1] + R + 44], side === 10 ? 'Breite ≈ 1/20' : 'Breite ≈ 1/200', {size: 32, color: MINT, alpha: aW, weight: 800, mono: true});
  label(ctx, [L[0], L[1] + R + 90], `√${side === 10 ? '101' : '10 001'} − ${side} = ${fmt(strip(side), side === 10 ? 4 : 5)}`, {size: 26, color: MIST, alpha: aW, weight: 700, mono: true});
  chip(ctx, [1330, 950], 'Differenz → 0', YEL, {alpha: a * prog(t, T.diff, 0.5), size: 30});
  void bump;
};

/* ---------- Akt 4: 1 hoch unendlich ---------- */
const GZ: GF = {o: [980, 900], ux: 700, uy: 200};
const stepPath = (n: number): XY[] => {
  const pts: XY[] = [gp(GZ, 0, 1)];
  for (let k = 1; k <= n; k++) {
    const v0 = (1 + 1 / n) ** (k - 1);
    const v1 = (1 + 1 / n) ** k;
    pts.push(gp(GZ, k / n, v0), gp(GZ, k / n, v1));
  }
  return pts;
};
const phaseOne = (ctx: Ctx, t: number) => {
  const a = prog(t, T.dritte3 - 0.2, 0.6) * (1 - prog(t, T.schluss + 0.6, 0.6) * 0.55);
  if (a <= 0.005) return;
  // Tauziehen
  const aT = a * life2(t, T.dritte3 + 0.4, T.euro + 0.4, 0.5, 0.5);
  label(ctx, [1330, 470], '(1 + 1/n)ⁿ', {size: 64, color: CHALK, alpha: aT, weight: 800, mono: true});
  const kB = prog(t, T.basis, 0.6);
  arrowPx(ctx, [1180, 560], [1180, 720], {color: LAV, alpha: aT * kB, width: 4, head: 16});
  label(ctx, [1180, 770], 'Basis → 1', {size: 30, color: LAV, alpha: aT * kB, weight: 800});
  label(ctx, [1180, 815], '1 hoch irgendwas ist 1', {size: 22, color: MIST, alpha: aT * kB, weight: 700});
  const kE = prog(t, T.expo, 0.6);
  arrowPx(ctx, [1500, 380], [1500, 230], {color: KOR, alpha: aT * kE, width: 4, head: 16});
  label(ctx, [1500, 190], 'Exponent → ∞', {size: 30, color: KOR, alpha: aT * kE, weight: 800});
  label(ctx, [1330, 600], 'wer gewinnt?', {size: 30, color: YEL, alpha: aT * prog(t, T.wer, 0.4), weight: 800});
  // Zinseszins
  const aZ = a * prog(t, T.euro + 0.2, 0.6);
  gaxes(ctx, GZ, [0, 1.12], [0, 3.1], {alpha: aZ, xt: [1], yt: [1, 2, 3]});
  label(ctx, gp(GZ, 0.5, -0.3), 'ein Jahr', {size: 24, color: MIST, alpha: aZ, weight: 700});
  label(ctx, gp(GZ, 0.03, 3.05), 'Euro', {size: 24, color: MIST, alpha: aZ, weight: 700, align: 'left'});
  const ats = [T.einmal, T.halb, T.monat, T.taeglich];
  ZN.forEach((n, i) => {
    const k = prog(t, ats[i], 1.0);
    if (k <= 0.01) return;
    const later = prog(t, (ats[i + 1] ?? 1e9), 0.5);
    const col = [MIST, LAV, SKY, MINT][i];
    pxPath(ctx, stepPath(n), {alpha: aZ * (1 - 0.6 * later), color: col, width: 3.5, draw: k});
    label(ctx, [gp(GZ, 1, 0)[0] + 24, gp(GZ, 1, ZV[i])[1] + [0, 0, 14, -14][i]], `${fmt(ZV[i])} €  (${n}×)`, {size: 24, color: col, alpha: aZ * prog(t, ats[i] + 0.8, 0.4), weight: 800, mono: true, align: 'left'});
  });
  const aE = aZ * prog(t, T.euler, 0.6);
  hline(ctx, GZ, Math.E, 0, 1.12, {alpha: aE, color: YEL, width: 3});
  label(ctx, gp(GZ, 0.32, Math.E + 0.16), 'e ≈ 2,718', {size: 32, color: YEL, alpha: aE, weight: 800, mono: true});
  graph(ctx, GZ, (x) => Math.exp(x), 0, 1, {alpha: aE * 0.5, color: YEL, width: 2});
  void comp;
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseThree(ctx, t);
  phaseBars(ctx, t);
  phaseStrip(ctx, t);
  phaseOne(ctx, t);
};
