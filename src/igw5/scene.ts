// GW-V5: Kleine Winkel, große Zahlen. Taschenrechner, die drei Flächen am Einheitskreis (Dreieck, Sektor,
// Tangentendreieck) mit schrumpfendem Winkel, Grad gegen Bogenmaß, die Lupe auf sin und cos bei 0, der Wettlauf
// x¹⁰ gegen eˣ auf logarithmischer Skala.
import {Ctx, rgba} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {chip} from '../igr/kitGroup';
import {label, linePx, XY} from '../img/kitSet';
import {axes, CHALK, fgraph, gfAt, gp, KOR, lens, LAV, lerpN, MINT, MIST, point, pxPath, SKY, withClip, YEL} from '../igw/kitLimits';
import {L10, LE, XC} from './math';
import {T} from './timeline';

export const C1: XY = [1380, 580];
const CLIP: [number, number, number, number] = [880, 150, 1890, 1010];

/* ---------- Akt 1: Taschenrechner ---------- */
const phaseCalc = (ctx: Ctx, t: number) => {
  const a = prog(t, T.rechner - 0.2, 0.6) * (1 - prog(t, T.kreis - 0.3, 0.5));
  if (a <= 0.005) return;
  ctx.globalAlpha = a;
  ctx.fillStyle = rgba('#081130', 0.9);
  ctx.strokeStyle = MIST;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(1000, 360, 760, 330, 26);
  ctx.fill();
  ctx.stroke();
  ctx.globalAlpha = 1;
  label(ctx, [1380, 440], 'sin(0,1) / 0,1 = 0,99833', {size: 40, color: CHALK, alpha: a * prog(t, T.rechner + 1.2, 0.5), weight: 800, mono: true});
  label(ctx, [1380, 520], 'sin(0,01) / 0,01 = 0,99998', {size: 40, color: CHALK, alpha: a * prog(t, T.null01, 0.5), weight: 800, mono: true});
  label(ctx, [1380, 610], '→ 1 ?', {size: 48, color: YEL, alpha: a * prog(t, T.sieht, 0.5), weight: 800, mono: true});
  label(ctx, [1380, 320], 'Bogenmaß', {size: 26, color: MIST, alpha: a, weight: 700});
};

/* ---------- Akt 2: Einheitskreis ---------- */
const O: XY = [1000, 830];
const R = 560;
const P = (x: number, y: number): XY => [O[0] + R * x, O[1] - R * y];
const poly = (ctx: Ctx, pts: XY[], color: string, alpha: number, fill: number) => {
  if (alpha <= 0.005) return;
  ctx.globalAlpha = alpha * fill;
  ctx.fillStyle = color;
  ctx.beginPath();
  pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.globalAlpha = 1;
};
const phaseCircle = (ctx: Ctx, t: number) => {
  const a = prog(t, T.kreis - 0.1, 0.6) * (1 - prog(t, T.bedeutet - 0.3, 0.5));
  if (a <= 0.005) return;
  const x = lerpN(0.75, 0.14, prog(t, T.wenn + 0.3, 3.2));
  // Viertelkreis und Achsen
  linePx(ctx, O, [O[0] + R + 60, O[1]], {color: MIST, alpha: a * 0.8, width: 2.5});
  linePx(ctx, O, [O[0], O[1] - R - 40], {color: MIST, alpha: a * 0.8, width: 2.5});
  const arc: XY[] = Array.from({length: 61}, (_, i) => P(Math.cos((i / 60) * (Math.PI / 2)), Math.sin((i / 60) * (Math.PI / 2))));
  pxPath(ctx, arc, {alpha: a * 0.7, color: CHALK, width: 2.5});
  label(ctx, [O[0] + R, O[1] + 30], '1', {size: 26, color: MIST, alpha: a, weight: 700, mono: true});
  const A = P(1, 0);
  const Pt = P(Math.cos(x), Math.sin(x));
  const Tt = P(1, Math.tan(x));
  const sec: XY[] = [O, ...Array.from({length: 41}, (_, i) => P(Math.cos((i / 40) * x), Math.sin((i / 40) * x)))];
  poly(ctx, [O, A, Tt], LAV, a * prog(t, T.gross, 0.6), 0.16);
  poly(ctx, sec, MINT, a * prog(t, T.sektor, 0.6), 0.22);
  poly(ctx, [O, A, Pt], SKY, a * prog(t, T.dreieck, 0.6), 0.3);
  // Bogen x
  const bog: XY[] = Array.from({length: 41}, (_, i) => P(Math.cos((i / 40) * x), Math.sin((i / 40) * x)));
  pxPath(ctx, bog, {alpha: a * prog(t, T.kreis + 0.8, 0.6), color: YEL, width: 6});
  const mid = P(1.06 * Math.cos(x / 2), 1.06 * Math.sin(x / 2));
  label(ctx, [mid[0] + 20, mid[1]], 'x', {size: 34, color: YEL, alpha: a * prog(t, T.kreis + 0.8, 0.6), italic: true, weight: 800});
  point(ctx, Pt, {alpha: a, r: 8, color: CHALK});
  // Legende
  const leg: [string, string, number][] = [
    ['Dreieck:  sin x / 2', SKY, T.dreieck],
    ['Sektor:   x / 2', MINT, T.sektor],
    ['Tangente: tan x / 2', LAV, T.gross],
  ];
  leg.forEach(([s, c, at], i) => label(ctx, [96, 780 + 48 * i], s, {size: 28, color: c, alpha: a * prog(t, at, 0.5), weight: 800, mono: true, align: 'left'}));
  chip(ctx, [1560, 960], 'in Grad: π/180 ≈ 0,017', KOR, {alpha: a * prog(t, T.grad, 0.5), size: 28});
};

/* ---------- Akt 3: die Lupe ---------- */
const GM = gfAt([1380, 400], 0, 0, 120, 120);
const LC: XY = [1380, 800];
const LR = 185;
const phaseLens = (ctx: Ctx, t: number) => {
  const a = prog(t, T.bedeutet - 0.1, 0.6) * (1 - prog(t, T.weit - 0.3, 0.5));
  if (a <= 0.005) return;
  const cq = prog(t, T.kos, 0.8);
  const f = (x: number) => (cq < 0.5 ? Math.sin(x) : Math.cos(x));
  const fa = a * (cq < 0.5 ? 1 - cq * 2 : (cq - 0.5) * 2);
  withClip(ctx, [880, 150, 1890, 600], () => {
    axes(ctx, GM, [-3.9, 3.95], [-1.4, 1.6], {alpha: a, xt: [-3, 3], yt: [1], size: 20});
    const aLine = a * prog(t, T.vergr, 0.6) * (1 - cq);
    fgraph(ctx, GM, (x) => x, -1.6, 1.6, {alpha: aLine, color: LAV, width: 3, dash: [9, 7]});
    const aOne = a * cq;
    fgraph(ctx, GM, () => 1, -3.9, 3.9, {alpha: aOne, color: LAV, width: 3, dash: [9, 7]});
    fgraph(ctx, GM, (x) => 1 - (x * x) / 2, -2.4, 2.4, {alpha: aOne * prog(t, T.schmiegt, 0.6), color: MINT, width: 3, dash: [9, 7]});
    fgraph(ctx, GM, f, -3.9, 3.9, {alpha: fa, width: 4.5});
  });
  label(ctx, [1820, 240], cq < 0.5 ? 'sin x' : 'cos x', {size: 32, color: SKY, alpha: fa, weight: 800, mono: true, align: 'right'});
  label(ctx, gp(GM, 1.35, 1.6), 'y = x', {size: 26, color: LAV, alpha: a * prog(t, T.vergr, 0.6) * (1 - cq), weight: 800, mono: true});
  label(ctx, gp(GM, 2.6, -0.75), '1 − x²/2', {size: 26, color: MINT, alpha: a * cq * prog(t, T.schmiegt, 0.6), weight: 800, mono: true});
  // Lupe
  const aL = a * prog(t, T.vergr + 0.4, 0.6);
  const zs = cq < 0.5 ? 4 ** (1 + 2 * prog(t, T.weiter + 0.4, 5.0)) : 3;
  const cy = cq < 0.5 ? 0 : 1;
  const GZ = gfAt(LC, 0, cy, 120 * zs, 120 * zs);
  const xr = LR / (120 * zs);
  lens(ctx, LC, LR, {alpha: aL, from: gp(GM, 0, cy)}, () => {
    if (cy === 0) linePx(ctx, gp(GZ, -xr, 0), gp(GZ, xr, 0), {color: MIST, alpha: 0.6, width: 2});
    linePx(ctx, gp(GZ, 0, cy - xr * 1.2), gp(GZ, 0, cy + xr * 1.2), {color: MIST, alpha: 0.6, width: 2});
    if (cq < 0.5) fgraph(ctx, GZ, (x) => x, -xr, xr, {alpha: 1 - cq * 2, color: LAV, width: 4, dash: [10, 8], N: 40});
    else {
      fgraph(ctx, GZ, () => 1, -xr, xr, {alpha: (cq - 0.5) * 2 * (1 - 0.6 * prog(t, T.schmiegt, 0.6)), color: LAV, width: 4, dash: [10, 8], N: 40});
      fgraph(ctx, GZ, (x) => 1 - (x * x) / 2, -xr, xr, {alpha: (cq - 0.5) * 2 * prog(t, T.schmiegt, 0.6), color: MINT, width: 6, N: 80});
    }
    fgraph(ctx, GZ, f, -xr, xr, {alpha: cq < 0.5 ? 1 - cq * 2 : (cq - 0.5) * 2, width: 3.5, N: 120});
  });
  label(ctx, [LC[0] + LR + 30, LC[1] - LR + 30], `×${Math.round(zs)}`, {size: 30, color: CHALK, alpha: aL, weight: 800, mono: true, align: 'left'});
};

/* ---------- Akt 4: der Wettlauf ---------- */
const G4 = {o: [960, 900] as XY, ux: 14.5, uy: 26};
const phaseRace = (ctx: Ctx, t: number) => {
  const a = prog(t, T.weit - 0.1, 0.6) * (1 - prog(t, T.schluss + 0.4, 0.6) * 0.6);
  if (a <= 0.005) return;
  axes(ctx, G4, [0, 61], [0, 27], {alpha: a, xt: [10, 20, 30, 40, 50, 60], yt: [{v: 10, s: '10¹⁰'}, {v: 20, s: '10²⁰'}], yName: 'log'});
  const dr = prog(t, T.weit + 0.6, 2.0);
  fgraph(ctx, G4, L10, 1, 60, {alpha: a, draw: dr, color: SKY});
  fgraph(ctx, G4, LE, 0, 60, {alpha: a, draw: dr, color: YEL});
  label(ctx, gp(G4, 55, L10(55) - 1.6), 'x¹⁰', {size: 30, color: SKY, alpha: a * dr, weight: 800, mono: true});
  label(ctx, gp(G4, 55, LE(55) + 1.8), 'eˣ', {size: 30, color: YEL, alpha: a * dr, weight: 800, mono: true});
  // x = 10
  const aZ = a * prog(t, T.zehn, 0.5);
  linePx(ctx, gp(G4, 10, 0), gp(G4, 10, 10), {color: MIST, alpha: aZ * 0.6, width: 2, dash: [6, 6]});
  point(ctx, gp(G4, 10, 10), {alpha: aZ, r: 9, color: SKY});
  point(ctx, gp(G4, 10, LE(10)), {alpha: aZ, r: 9, color: YEL});
  label(ctx, [gp(G4, 10, 10)[0] - 16, gp(G4, 10, 10)[1] - 26], '10 000 000 000', {size: 24, color: SKY, alpha: aZ, weight: 800, mono: true, align: 'left'});
  label(ctx, [gp(G4, 10, LE(10))[0] + 18, gp(G4, 10, LE(10))[1] + 22], '22 026', {size: 24, color: YEL, alpha: aZ * prog(t, T.zehn + 2.4, 0.5), weight: 800, mono: true, align: 'left'});
  // Überholen
  const aU = a * prog(t, T.ueberholt + 0.8, 0.5);
  point(ctx, gp(G4, XC, L10(XC)), {alpha: aU, r: 12, color: CHALK, glow: bump(t, T.ueberholt + 1.2, 1.8)});
  label(ctx, [gp(G4, XC, 0)[0] - 70, gp(G4, XC, L10(XC))[1] - 45], 'x ≈ 35,8', {size: 28, color: CHALK, alpha: aU, weight: 800, mono: true});
  linePx(ctx, gp(G4, XC, 0), gp(G4, XC, L10(XC)), {color: MIST, alpha: aU * 0.6, width: 2, dash: [6, 6]});
  chip(ctx, [1260, 230], 'wer früh führt, gewinnt nicht', YEL, {alpha: a * prog(t, T.frueh, 0.5), size: 28});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseCalc(ctx, t);
  phaseCircle(ctx, t);
  phaseLens(ctx, t);
  phaseRace(ctx, t);
};
