// GW-V1: Nur die Nähe zählt. Das Loch bei (x² − 1)/(x − 1) mit Werten von beiden Seiten, drei Funktionen mit
// verschiedenem f(1) und gleichem Grenzwert (die Stelle wird abgedeckt), drei Folgen zur 1, die Falle sin(π/x).
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {arrowPx, label, linePx, STAGE, XY} from '../img/kitSet';
import {chip} from '../igr/kitGroup';
import {dotPx} from '../ilg/kitLogic';
import {axes, CHALK, fgraph, GF, gp, hole, KOR, LAV, lerpN, MINT, MIST, point, SKY, YEL} from '../igw/kitLimits';
import {f1, ONE, SEQ, ZS} from './math';
import {T} from './timeline';

export const C1: XY = [1370, 560];

/* ---------- Akt 1: das Loch ---------- */
const GA: GF = {o: [1030, 900], ux: 290, uy: 190};
const lin = (x: number) => x + 1;
const phaseHole = (ctx: Ctx, t: number) => {
  const a = prog(t, T.nimm - 0.2, 0.7) * (1 - prog(t, T.stopfen - 0.3, 0.5));
  if (a <= 0.005) return;
  axes(ctx, GA, [-0.4, 2.85], [-0.3, 3.75], {alpha: a, xt: [{v: 1, s: '1'}, {v: 2, s: '2'}], yt: [{v: 1, s: '1'}, {v: 3, s: '3'}]});
  label(ctx, [gp(GA, 0, 2)[0] - 14, gp(GA, 0, 2)[1]], '2', {size: 22, color: MIST, alpha: a * 0.9 * (1 - prog(t, T.beide, 0.4)), weight: 600, mono: true, align: 'right'});
  fgraph(ctx, GA, f1, -0.4, 2.75, {alpha: a, draw: prog(t, T.nimm + 0.4, 1.6), skip: (x) => Math.abs(x - 1) < 0.003});
  const aH = a * prog(t, T.beiEins, 0.5);
  linePx(ctx, gp(GA, 1, 0), gp(GA, 1, 2), {color: MIST, alpha: aH * 0.6, width: 2, dash: [6, 6]});
  linePx(ctx, gp(GA, 0, 2), gp(GA, 1, 2), {color: MIST, alpha: aH * 0.6, width: 2, dash: [6, 6]});
  hole(ctx, gp(GA, 1, 2), {alpha: aH, r: 12, glow: bump(t, T.beiEins + 0.6, 1.6) + bump(t, T.beide + 0.8, 1.6)});
  label(ctx, [gp(GA, 1, 2)[0] + 60, gp(GA, 1, 2)[1] + 50], '0/0', {size: 30, color: KOR, alpha: aH * (1 - prog(t, T.setz, 0.5)), weight: 800, mono: true});
  // Annäherung von links und rechts
  const sL = lerpN(0.3, 2.6, prog(t, T.setz + 1.0, 6.0));
  const sR = lerpN(0.3, 2.6, prog(t, T.rechts + 0.2, 3.4));
  const aL = a * prog(t, T.setz + 0.6, 0.5);
  const aR = a * prog(t, T.rechts, 0.5);
  [
    [1 - 10 ** -sL, aL],
    [1 + 10 ** -sR, aR],
  ].forEach(([x, al]) => {
    if (al <= 0.005) return;
    linePx(ctx, gp(GA, x, 0), gp(GA, x, lin(x)), {color: LAV, alpha: al * 0.7, width: 2.5, dash: [5, 5]});
    dotPx(ctx, gp(GA, x, 0), 8, LAV, al);
    dotPx(ctx, gp(GA, x, lin(x)), 10, LAV, al);
  });
  // Wertetabelle oben links
  const rows: [string, string, number][] = [
    ['0.9', '1.9', T.setz + 2.6],
    ['0.99', '1.99', T.setz + 4.6],
    ['1.01', '2.01', T.rechts + 1.6],
  ];
  const tx = 1170;
  const aT = a * prog(t, T.setz + 0.8, 0.5);
  label(ctx, [tx, 230], 'x', {size: 30, color: MIST, alpha: aT, italic: true, weight: 700});
  label(ctx, [tx + 170, 230], 'f(x)', {size: 30, color: MIST, alpha: aT, weight: 700, mono: true});
  linePx(ctx, [tx - 80, 256], [tx + 260, 256], {color: MIST, alpha: aT * 0.6, width: 2});
  linePx(ctx, [tx + 85, 210], [tx + 85, 420], {color: MIST, alpha: aT * 0.6, width: 2});
  rows.forEach(([x, y, at], i) => {
    const k = a * prog(t, at, 0.5);
    label(ctx, [tx, 290 + i * 50], x, {size: 30, color: LAV, alpha: k, weight: 800, mono: true});
    label(ctx, [tx + 170, 290 + i * 50], y, {size: 30, color: YEL, alpha: k, weight: 800, mono: true});
  });
  // beide Seiten → 2
  const aB = a * prog(t, T.beide, 0.6);
  arrowPx(ctx, gp(GA, 0.35, lin(0.35) + 0.32), gp(GA, 0.9, lin(0.9) + 0.28), {color: YEL, alpha: aB, width: 4, head: 16, draw: prog(t, T.beide, 0.8)});
  arrowPx(ctx, gp(GA, 1.65, lin(1.65) - 0.42), gp(GA, 1.1, lin(1.1) - 0.36), {color: YEL, alpha: aB, width: 4, head: 16, draw: prog(t, T.beide + 0.3, 0.8)});
  label(ctx, [gp(GA, 0, 2)[0] - 14, gp(GA, 0, 2)[1]], '2', {size: 32, color: YEL, alpha: aB, weight: 800, mono: true, align: 'right'});
  label(ctx, gp(GA, 2.35, lin(2.35) + 0.34), 'y = x + 1', {size: 30, color: SKY, alpha: a * prog(t, T.graph, 0.6), weight: 800, mono: true});
};

/* ---------- Akt 2: drei Funktionen, die Stelle zugehalten ---------- */
const PX = [1060, 1385, 1710];
const GP = (i: number): GF => ({o: [PX[i] - 105, 800], ux: 105, uy: 72});
const phaseThree = (ctx: Ctx, t: number) => {
  const a = prog(t, T.stopfen - 0.1, 0.6) * (1 - prog(t, T.naehe - 0.3, 0.5));
  if (a <= 0.005) return;
  const titles = ['hole', 'f(1) = 2', 'f(1) = 5'];
  const cover = prog(t, T.zu + 0.2, 0.9);
  PX.forEach((cx, i) => {
    const G = GP(i);
    const ai = a * prog(t, T.stopfen + 0.3 + 0.9 * i, 0.5);
    axes(ctx, G, [-0.3, 2.4], [-0.2, 6.2], {alpha: ai, xt: [{v: 1, s: '1'}], yt: i === 0 ? [{v: 2, s: '2'}, {v: 5, s: '5'}] : [], size: 20, xName: ''});
    fgraph(ctx, G, lin, -0.3, 2.3, {alpha: ai, width: 4});
    hole(ctx, gp(G, 1, 2), {alpha: ai, r: 9});
    if (i === 1) point(ctx, gp(G, 1, 2), {alpha: ai * prog(t, T.stopfen + 1.6, 0.4), r: 9, color: YEL});
    if (i === 2) {
      const aP = ai * prog(t, T.stopfen + 2.6, 0.4);
      linePx(ctx, gp(G, 1, 2.2), gp(G, 1, 4.8), {color: KOR, alpha: aP * 0.5, width: 2, dash: [5, 5]});
      point(ctx, gp(G, 1, 5), {alpha: aP, r: 10, color: KOR, glow: bump(t, T.stopfen + 2.8, 1.4)});
    }
    label(ctx, [cx, 290], titles[i], {size: 28, color: i === 2 ? KOR : i === 1 ? YEL : CHALK, alpha: ai, weight: 800, mono: i > 0});
    // Grenzwert 2 bei allen
    const aL = a * prog(t, T.ihr + 0.5 * i, 0.5);
    label(ctx, [cx, 900], 'lim = 2', {size: 30, color: YEL, alpha: aL, weight: 800, mono: true});
    // die Stelle wird abgedeckt
    if (cover > 0.005) {
      const p = gp(G, 1 - 0.13, 6.1);
      const q = gp(G, 1 + 0.13, -0.05);
      const h = (q[1] - p[1]) * cover;
      ctx.globalAlpha = a;
      ctx.fillStyle = STAGE;
      ctx.fillRect(p[0], p[1], q[0] - p[0], h);
      ctx.globalAlpha = 1;
      linePx(ctx, [p[0], p[1]], [p[0], p[1] + h], {color: LAV, alpha: a * 0.9, width: 2.5, dash: [6, 5]});
      linePx(ctx, [q[0], p[1]], [q[0], p[1] + h], {color: LAV, alpha: a * 0.9, width: 2.5, dash: [6, 5]});
    }
  });
  label(ctx, [1385, 960], 'the point x = 1 doesn’t count', {size: 28, color: LAV, alpha: a * prog(t, T.zu + 0.9, 0.5), weight: 800});
  chip(ctx, [1385, 200], 'only the neighbourhood counts', YEL, {alpha: a * prog(t, T.denn + 0.8, 0.5), size: 30});
};

/* ---------- Akt 3: jede Folge ---------- */
const SEQC = [LAV, MINT, CHALK];
const phaseSeq = (ctx: Ctx, t: number) => {
  const a = prog(t, T.naehe - 0.1, 0.6) * (1 - prog(t, T.warum - 0.3, 0.5));
  if (a <= 0.005) return;
  axes(ctx, GA, [-0.4, 2.85], [-0.3, 3.75], {alpha: a, xt: [{v: 1, s: '1'}, {v: 2, s: '2'}], yt: [{v: 1, s: '1'}, {v: 2, s: '2'}, {v: 3, s: '3'}]});
  fgraph(ctx, GA, f1, -0.4, 2.75, {alpha: a, skip: (x) => Math.abs(x - 1) < 0.003});
  const starts = [T.lauf + 0.8, T.lauf + 1.8, T.lauf + 3.0];
  const names = ['from the left', 'from the right', 'jumping'];
  SEQ.forEach((s, j) => {
    const aj = a * prog(t, starts[j], 0.5);
    if (aj <= 0.005) return;
    const show = prog(t, starts[j], 4.5) * 18;
    const dy = 34 + 30 * j;
    for (let n = 2; n < 20; n++) {
      const k = Math.min(1, Math.max(0, show - (n - 2)));
      if (k <= 0.01) continue;
      const x = s(n);
      const ax = gp(GA, x, 0);
      dotPx(ctx, [ax[0], ax[1] + dy], 6, SEQC[j], aj * k);
      dotPx(ctx, gp(GA, x, lin(x)), 7.5, SEQC[j], aj * k * 0.9);
    }
    label(ctx, [gp(GA, -0.4, 0)[0] + 6, gp(GA, 0, 0)[1] + dy], names[j], {size: 22, color: SEQC[j], alpha: aj, weight: 800, align: 'left'});
  });
  const aH = a * prog(t, T.wenn, 0.5);
  hole(ctx, gp(GA, 1, 2), {alpha: a, r: 12, glow: bump(t, T.wenn + 0.6, 1.8)});
  label(ctx, [gp(GA, 1, 2)[0] + 40, gp(GA, 1, 2)[1] - 120], 'f(xₙ) → 2', {size: 32, color: YEL, alpha: aH, weight: 800, mono: true, align: 'left'});
  linePx(ctx, [gp(GA, 1, 2)[0] + 34, gp(GA, 1, 2)[1] - 100], [gp(GA, 1, 2)[0] + 10, gp(GA, 1, 2)[1] - 18], {color: YEL, alpha: aH * 0.7, width: 2});
  chip(ctx, [1420, 220], 'every sequence, never onto 1 itself', YEL, {alpha: a * prog(t, T.jedes, 0.5), size: 28});
};

/* ---------- Akt 4: die Taschenrechner-Falle ---------- */
const GD: GF = {o: [950, 600], ux: 880, uy: 250};
const g1s = (x: number) => Math.sin(Math.PI / x);
const phaseTrap = (ctx: Ctx, t: number) => {
  const a = prog(t, T.warum - 0.1, 0.6) * (1 - prog(t, T.schluss + 0.6, 0.6) * 0.6);
  if (a <= 0.005) return;
  axes(ctx, GD, [-0.02, 1.07], [-1.3, 1.45], {alpha: a, xt: [{v: 0.5, s: '0.5'}, {v: 1, s: '1'}], yt: [1, -1]});
  const dr = prog(t, T.warum + 0.6, 2.4);
  // dichte Schwingung nahe 0
  const xc = 0.04;
  const aG = a * dr;
  if (aG > 0.005) {
    const p = gp(GD, 0.003, 1);
    const q = gp(GD, xc, -1);
    ctx.globalAlpha = aG * 0.32 * prog(t, T.warum + 1.6, 1.0);
    ctx.fillStyle = SKY;
    ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]);
    ctx.globalAlpha = 1;
  }
  fgraph(ctx, GD, g1s, 1.05, xc, {alpha: aG, N: 4000, width: 3.5, draw: dr});
  // Nullstellen 1/n, darunter 0,1
  const aZ = a * prog(t, T.rechner, 0.5);
  ZS.forEach((x, i) => {
    const k = prog(t, T.rechner + 0.3 + 0.15 * i, 0.4);
    point(ctx, gp(GD, x, 0), {alpha: aZ * k, r: x === 0.1 ? 11 : 8, color: YEL, glow: x === 0.1 ? bump(t, T.rechner + 1.2, 1.4) : 0});
  });
  label(ctx, [gp(GD, 0.1, 0)[0], gp(GD, 0.1, 0)[1] + 40], '0.1', {size: 24, color: YEL, alpha: aZ, weight: 800, mono: true});
  // Stellen 2/5, 2/9, … mit Wert 1
  const aO = a * prog(t, T.stellen, 0.5);
  ONE.forEach((x, i) => {
    const k = prog(t, T.stellen + 0.6 * i, 0.4);
    point(ctx, gp(GD, x, 1), {alpha: aO * k, r: 10, color: KOR, glow: bump(t, T.auch + 0.8, 1.6)});
  });
  label(ctx, [gp(GD, 0.4, 1)[0], gp(GD, 0.4, 1)[1] - 34], '2/5', {size: 24, color: KOR, alpha: aO, weight: 800, mono: true});
  label(ctx, [gp(GD, 2 / 9, 1)[0], gp(GD, 2 / 9, 1)[1] - 34], '2/9', {size: 24, color: KOR, alpha: aO * prog(t, T.stellen + 0.6, 0.4), weight: 800, mono: true});
  // zwei Wege, zwei Ziele
  const aW = a * prog(t, T.zweiWege, 0.5);
  arrowPx(ctx, gp(GD, 0.62, -0.17), gp(GD, 0.02, -0.17), {color: YEL, alpha: aW, width: 4.5, head: 18, draw: prog(t, T.zweiWege, 1.0)});
  arrowPx(ctx, gp(GD, 0.62, 1.32), gp(GD, 0.02, 1.32), {color: KOR, alpha: aW, width: 4.5, head: 18, draw: prog(t, T.zweiWege + 0.4, 1.0)});
  label(ctx, gp(GD, 0.72, -0.17), 'target 0', {size: 28, color: YEL, alpha: aW, weight: 800, align: 'left'});
  label(ctx, gp(GD, 0.72, 1.32), 'target 1', {size: 28, color: KOR, alpha: aW, weight: 800, align: 'left'});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseHole(ctx, t);
  phaseThree(ctx, t);
  phaseSeq(ctx, t);
  phaseTrap(ctx, t);
};
