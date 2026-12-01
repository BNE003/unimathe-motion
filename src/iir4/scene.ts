// IR-V4: Die gedehnte Achse. Kettenregel rückwärts an 2x·cos(x²) mit Flächenfunktion sin(x²). Dann zwei Panels:
// links 2x·e^(x²) über der x-Achse, rechts e^u über der u-Achse; zwei Streifen wandern hinüber, ihre Breite wird um 2x
// gedehnt, ihre Fläche bleibt. Zum Schluss wandern die Grenzen 0, 1, 2 auf 1, 2, 5.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, life, prog} from '../ds/motion';
import {arrowPx, label, linePx, XY} from '../img/kitSet';
import {area, axes, CHALK, fgraph, gfAt, gp, LAV, lerpN, MINT, MIST, point, polyPx, SKY, strike, YEL} from '../iir/kitIntegral';
import {fu, fx, STRIPS, stripArea} from './math';
import {T} from './timeline';

export const C1: XY = [1380, 600];

/* ---------- Akt 1: Kettenregel rückwärts ---------- */
const G0 = gfAt([1380, 640], 1, 0, 380, 92);
const g0 = (x: number) => 2 * x * Math.cos(x * x);
const phaseChain = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.aber + 1.6, 0.6));
  if (a <= 0.005) return;
  axes(ctx, G0, [0, 2.3], [-3.6, 2.2], {alpha: a, xt: [1, 2], yt: [1, -1], size: 20});
  const aS = a * prog(t, T.kette + 1.0, 0.6);
  fgraph(ctx, G0, (x) => Math.sin(x * x), 0, 2.1, {alpha: aS, color: YEL, width: 4, draw: prog(t, T.kette + 1.0, 1.4)});
  label(ctx, gp(G0, 2.2, Math.sin(2.1 * 2.1) + 0.35), 'sin(x²)', {size: 26, color: YEL, alpha: aS, weight: 800, mono: true});
  const aF = a * prog(t, T.kette + 3.0, 0.6);
  const X = 2.1 * prog(t, T.rueck + 0.4, 6.0, (x) => x);
  area(ctx, G0, g0, 0, X, {alpha: a * prog(t, T.rueck, 0.5), fill: 0.32});
  fgraph(ctx, G0, g0, 0, 2.1, {alpha: aF, draw: prog(t, T.kette + 3.0, 1.4), N: 300});
  label(ctx, gp(G0, 0.62, 1.55), '2x · cos(x²)', {size: 26, color: SKY, alpha: aF, weight: 800, mono: true});
  point(ctx, gp(G0, X, Math.sin(X * X)), {alpha: a * life(t, T.rueck + 0.4, T.aber, 0.4, 0.4), r: 9});
  label(ctx, [1380, 960], 'Fläche unter 2x · cos(x²) = sin(x²)', {size: 28, color: YEL, alpha: a * prog(t, T.rueck + 4.0, 0.6), weight: 800});
};

/* ---------- Akt 2 und 3: zwei Achsen ---------- */
const GX = gfAt([930, 860], 0, 0, 380, 72);
const GU = gfAt([1460, 860], 0, 0, 380, 72);
const M = 24;
// Streifen [a, b]: k = 0 links über x, k = 1 rechts über u
const stripPoly = (s: [number, number], k: number): XY[] => {
  const top: XY[] = [];
  const bot: XY[] = [];
  for (let i = 0; i <= M; i++) {
    const x = s[0] + ((s[1] - s[0]) * i) / M;
    const L = gp(GX, x, fx(x));
    const R = gp(GU, x * x, fu(x * x));
    const Lb = gp(GX, x, 0);
    const Rb = gp(GU, x * x, 0);
    top.push([lerpN(L[0], R[0], k), lerpN(L[1], R[1], k)]);
    bot.push([lerpN(Lb[0], Rb[0], k), lerpN(Lb[1], Rb[1], k)]);
  }
  return [...top, ...bot.reverse()];
};
const phaseAxes = (ctx: Ctx, t: number) => {
  const a = prog(t, T.aber + 1.0, 0.8) * (1 - prog(t, T.grenz - 0.2, 0.6));
  if (a <= 0.005) return;
  const dim = 1 - 0.55 * prog(t, T.keine, 0.8);
  axes(ctx, GX, [0, 1.15], [0, 5.9], {alpha: a * dim, xt: [1], yt: [1, 5], size: 20, xName: 'x'});
  axes(ctx, GU, [0, 1.15], [0, 5.9], {alpha: a * dim, xt: [1], yt: [1], size: 20, xName: 'u'});
  const aW = a * dim * prog(t, T.jeder + 0.6, 1.0);
  area(ctx, GX, fx, 0, 1, {alpha: aW, fill: 0.26});
  area(ctx, GU, fu, 0, 1, {alpha: aW, fill: 0.26});
  fgraph(ctx, GX, fx, 0, 1.05, {alpha: a * dim * prog(t, T.nimm, 0.6), draw: prog(t, T.nimm, 1.2)});
  fgraph(ctx, GU, fu, 0, 1.05, {alpha: a * dim * prog(t, T.setze, 0.6), draw: prog(t, T.setze, 1.2)});
  label(ctx, gp(GX, 0.55, 5.2), '2x · e^(x²)', {size: 26, color: SKY, alpha: a * dim * prog(t, T.nimm, 0.6), weight: 800, mono: true});
  label(ctx, gp(GU, 0.5, 3.4), 'e^u', {size: 28, color: SKY, alpha: a * dim * prog(t, T.setze, 0.6), weight: 800, mono: true});
  STRIPS.forEach((s, i) => {
    const at = T.streifen + 1.0 + 1.6 * i;
    const aS = a * dim * prog(t, at - 0.6, 0.5);
    const k = prog(t, at, 2.2);
    polyPx(ctx, stripPoly(s, 0), {alpha: aS * 0.55, color: LAV, fill: 0.45, stroke: 0.8, width: 2});
    polyPx(ctx, stripPoly(s, k), {alpha: aS, color: LAV, fill: 0.7, stroke: 1, width: 2.5});
    const area3 = stripArea(s).toFixed(3).replace('.', ',');
    const aA = a * dim * prog(t, T.links + 1.0 + 0.4 * i, 0.6);
    label(ctx, [gp(GX, (s[0] + s[1]) / 2, 0)[0], gp(GX, 0, fx(s[1]))[1] - 26], area3, {size: 24, color: YEL, alpha: aA, weight: 800, mono: true});
    label(ctx, [gp(GU, (s[0] ** 2 + s[1] ** 2) / 2, 0)[0] + (i === 0 ? 34 : 0), gp(GU, 0, fu(s[1] ** 2))[1] - 26], area3, {size: 24, color: YEL, alpha: aA, weight: 800, mono: true});
    const aB = a * dim * prog(t, T.breite + 0.8 + 0.8 * i, 0.6);
    label(ctx, [gp(GU, (s[0] ** 2 + s[1] ** 2) / 2, 0)[0], gp(GU, 0, 0)[1] + 62], i === 0 ? '× 0,5' : '× 1,7', {size: 26, color: LAV, alpha: aB, weight: 800, mono: true});
  });
  const aE = a * dim * prog(t, T.das + 2.0, 0.6);
  label(ctx, gp(GX, 0.42, 2.0), 'e − 1', {size: 32, color: YEL, alpha: aE, weight: 800, mono: true});
  label(ctx, gp(GU, 0.36, 0.5), 'e − 1', {size: 32, color: YEL, alpha: aE, weight: 800, mono: true});
  label(ctx, [1195, 300], 'gleiche Fläche', {size: 30, color: YEL, alpha: a * dim * prog(t, T.jeder, 0.6), weight: 800});
};

/* ---------- Akt 4: die Grenzen wandern ---------- */
const XL = {y: 430, x0: 1000, u: 330}; // x-Achse 0 … 2
const UL = {y: 720, x0: 960, u: 160}; // u-Achse 0 … 5
const px = (L: {y: number; x0: number; u: number}, v: number): XY => [L.x0 + v * L.u, L.y];
const phaseBounds = (ctx: Ctx, t: number) => {
  const a = prog(t, T.grenz, 0.7) * (1 - prog(t, T.schluss - 0.2, 0.6) * 0.6);
  if (a <= 0.005) return;
  arrowPx(ctx, px(XL, -0.1), px(XL, 2.3), {color: MIST, alpha: a * 0.85, width: 2.5, head: 14});
  arrowPx(ctx, px(UL, -0.1), px(UL, 5.5), {color: MIST, alpha: a * 0.85, width: 2.5, head: 14});
  label(ctx, [px(XL, 2.3)[0] + 26, XL.y], 'x', {size: 30, color: CHALK, alpha: a, italic: true, weight: 600});
  label(ctx, [px(UL, 5.5)[0] + 26, UL.y], 'u', {size: 30, color: CHALK, alpha: a, italic: true, weight: 600});
  [0, 1, 2].forEach((v) => {
    linePx(ctx, [px(XL, v)[0], XL.y - 7], [px(XL, v)[0], XL.y + 7], {color: MIST, alpha: a, width: 2});
    label(ctx, [px(XL, v)[0], XL.y - 30], String(v), {size: 24, color: MIST, alpha: a, weight: 600, mono: true});
  });
  [0, 1, 2, 3, 4, 5].forEach((v) => {
    linePx(ctx, [px(UL, v)[0], UL.y - 7], [px(UL, v)[0], UL.y + 7], {color: MIST, alpha: a, width: 2});
    label(ctx, [px(UL, v)[0], UL.y + 32], String(v), {size: 24, color: MIST, alpha: a, weight: 600, mono: true});
  });
  // Intervall [0, 2] auf der x-Achse, [1, 5] auf der u-Achse
  linePx(ctx, px(XL, 0), px(XL, 2), {color: SKY, alpha: a * prog(t, T.beim, 0.6), width: 7});
  const aU = a * prog(t, T.lauft, 0.6);
  linePx(ctx, px(UL, 1), px(UL, 1 + 4 * prog(t, T.lauft + 0.4, 1.6)), {color: MINT, alpha: aU, width: 7});
  [0, 1, 2].forEach((v, i) => {
    const aA = a * prog(t, T.lauft + 0.2 + 0.5 * i, 0.5);
    arrowPx(ctx, [px(XL, v)[0], XL.y + 14], [px(UL, v * v + 1)[0], UL.y - 16], {color: YEL, alpha: aA, width: 3, head: 14, bend: -20, draw: prog(t, T.lauft + 0.2 + 0.5 * i, 0.9)});
    point(ctx, px(UL, v * v + 1), {alpha: aA, r: 9, glow: bump(t, T.lauft + 1.0 + 0.5 * i, 0.8)});
  });
  label(ctx, [1195, (XL.y + UL.y) / 2], 'u = x² + 1', {size: 30, color: YEL, alpha: aU, weight: 800, mono: true});
  label(ctx, [1380, 870], '∫ u³ du von 1 bis 5 = 156', {size: 34, color: MINT, alpha: a * prog(t, T.hund, 0.6), weight: 800, mono: true});
  strike(ctx, [1380, 950], '[u⁴/4] von 0 bis 2 = 4', {alpha: a * prog(t, T.wer2, 0.6), size: 30, draw: prog(t, T.falsch, 0.8)});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseChain(ctx, t);
  phaseAxes(ctx, t);
  phaseBounds(ctx, t);
};
