// GW-V3: Links, rechts, unendlich. Einseitige Grenzwerte am Sprung, Pole von 1/x (Schranke M, δ-Streifen) und 1/x²,
// der Schlauch um die Asymptote y = 1 von (x² + x)/(x² + 1) mit Schranken M, der Schnitt bei x = 1 und sin x / x.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {chip} from '../igr/kitGroup';
import {label, linePx, XY} from '../img/kitSet';
import {approach, axes, CHALK, deltaBand, fgraph, GF, gfAt, gp, hline, hole, KOR, LAV, lerpN, MINT, point, SKY, tube, vline, withClip, YEL} from '../igw/kitLimits';
import {g, inv, inv2, M1, M2, sg, sinc, XMAX, ZEROS} from './math';
import {T} from './timeline';

export const C1: XY = [1380, 580];
const CLIP: [number, number, number, number] = [880, 150, 1890, 1010];

/* ---------- Akt 1: einseitig ---------- */
const G1 = gfAt([1380, 590], 0, 0, 380, 230);
const phaseSide = (ctx: Ctx, t: number) => {
  const a = prog(t, T.betrag - 0.2, 0.6) * (1 - prog(t, T.eins - 0.3, 0.5));
  if (a <= 0.005) return;
  axes(ctx, G1, [-1.3, 1.32], [-1.6, 1.7], {alpha: a, xt: [], yt: []});
  fgraph(ctx, G1, sg, -1.28, 1.28, {alpha: a, skip: (x) => Math.abs(x) < 0.004, draw: prog(t, T.betrag + 0.3, 1.2)});
  hole(ctx, gp(G1, 0, 1), {alpha: a, r: 10, color: YEL, glow: bump(t, T.rechts + 0.6, 1.4)});
  hole(ctx, gp(G1, 0, -1), {alpha: a, r: 10, color: YEL, glow: bump(t, T.rechts + 2.2, 1.4)});
  const aR = a * prog(t, T.rechts, 0.5);
  approach(ctx, G1, 1.1, 0.08, 1.28, {alpha: aR, draw: prog(t, T.rechts, 0.9)});
  label(ctx, gp(G1, 0.6, 1.45), 'from the right: 1', {size: 28, color: LAV, alpha: aR, weight: 800});
  const aL = a * prog(t, T.rechts + 1.6, 0.5);
  approach(ctx, G1, -1.1, -0.08, -0.72, {alpha: aL, draw: prog(t, T.rechts + 1.6, 0.9)});
  label(ctx, gp(G1, -0.6, -0.5), 'from the left: −1', {size: 28, color: LAV, alpha: aL, weight: 800});
  chip(ctx, [1380, 960], 'two-sided only if both are equal', YEL, {alpha: a * prog(t, T.gew, 0.5), size: 28});
};

/* ---------- Akt 2: Pole ---------- */
const G2 = gfAt([1380, 590], 0, 0, 380, 33);
const phasePole = (ctx: Ctx, t: number) => {
  const a = prog(t, T.eins - 0.1, 0.6) * (1 - prog(t, T.jetzt - 0.3, 0.5));
  if (a <= 0.005) return;
  withClip(ctx, CLIP, () => {
    axes(ctx, G2, [-1.3, 1.32], [-12.5, 12.8], {alpha: a, xt: [{v: 0.1, s: '0.1'}, {v: 1, s: '1'}], yt: [{v: 10, s: '10'}, {v: -10, s: '−10'}]});
    const q = prog(t, T.quadrat + 0.2, 1.0);
    // Schranke M mit δ-Streifen rechts von 0
    const aM = a * prog(t, T.hoehe, 0.6) * (1 - q);
    const M = lerpN(3, 9, prog(t, T.hoehe + 1.4, 3.0));
    deltaBand(ctx, G2, 0.5 / M, 0.5 / M, -12.5, 12.6, {alpha: aM});
    hline(ctx, G2, M, -1.3, 1.3, {alpha: aM, color: YEL, width: 3});
    label(ctx, gp(G2, 1.12, M + 1.0), 'M', {size: 30, color: YEL, alpha: aM, italic: true, weight: 800});
    fgraph(ctx, G2, inv, 0.002, 1 / M, {alpha: aM, color: MINT, width: 7, yr: [-13, 13]});
    // 1/x (rechter Ast zuerst), dann 1/x²
    const aR = a * prog(t, T.eins, 0.6) * (1 - q);
    fgraph(ctx, G2, inv, 1.3, 0.004, {alpha: aR, yr: [-13, 13], draw: prog(t, T.kommt, 1.6)});
    fgraph(ctx, G2, inv, -1.3, -0.004, {alpha: a * prog(t, T.links, 0.6) * (1 - q), yr: [-13, 13]});
    fgraph(ctx, G2, inv2, -1.3, -0.004, {alpha: a * q, yr: [-13, 13], color: SKY});
    fgraph(ctx, G2, inv2, 0.004, 1.3, {alpha: a * q, yr: [-13, 13], color: SKY});
    const aZ = a * prog(t, T.zehn, 0.5) * (1 - q);
    point(ctx, gp(G2, 0.1, 10), {alpha: aZ, r: 9, color: YEL});
    label(ctx, [gp(G2, 0.1, 10)[0] + 18, gp(G2, 0.1, 10)[1]], '0.1 → 10', {size: 26, color: YEL, alpha: aZ, weight: 800, mono: true, align: 'left'});
    label(ctx, [gp(G2, 0.05, 12)[0] + 18, 196], '0.001 → 1000 ↑', {size: 26, color: YEL, alpha: a * prog(t, T.zehn + 1.4, 0.5) * (1 - q), weight: 800, mono: true, align: 'left'});
  });
  const q = prog(t, T.quadrat + 0.2, 1.0);
  label(ctx, [1700, 470], q > 0.5 ? '1/x²' : '1/x', {size: 34, color: SKY, alpha: a * prog(t, T.eins, 0.5), weight: 800, mono: true});
  const aU = a * prog(t, T.schreibt, 0.5) * (1 - q);
  label(ctx, [1700, 215], '+∞', {size: 34, color: YEL, alpha: aU, weight: 800, mono: true});
  label(ctx, [1200, 960], '−∞', {size: 34, color: YEL, alpha: a * prog(t, T.links + 0.6, 0.5) * (1 - q), weight: 800, mono: true});
  const aQ = a * q;
  label(ctx, [1200, 220], '+∞', {size: 34, color: YEL, alpha: aQ * prog(t, T.quadrat + 1.4, 0.5), weight: 800, mono: true});
  label(ctx, [1560, 220], '+∞', {size: 34, color: YEL, alpha: aQ * prog(t, T.quadrat + 1.4, 0.5), weight: 800, mono: true});
  // Vorzeichenprobe
  const aV = a * prog(t, T.vorz, 0.5);
  [-0.45, 0.45].forEach((x) => {
    point(ctx, gp(G2, x, inv2(x)), {alpha: aV, r: 9, color: LAV, glow: bump(t, T.vorz + 0.8, 1.4)});
    label(ctx, [gp(G2, x, 0)[0] + (x > 0 ? 34 : -34), gp(G2, 0, inv2(x))[1]], '> 0', {size: 26, color: LAV, alpha: aV, weight: 800, mono: true});
  });
  chip(ctx, [1380, 960], 'test: plug in x = ±0.001', LAV, {alpha: aV, size: 28});
};

/* ---------- Akt 3 und 4: im Unendlichen, die Asymptote ---------- */
const G3: GF = {o: [1125, 760], ux: 24.5, uy: 300};
const phaseInf = (ctx: Ctx, t: number) => {
  const a = prog(t, T.jetzt - 0.1, 0.6) * (1 - prog(t, T.sinus - 0.3, 0.5));
  if (a <= 0.005) return;
  axes(ctx, G3, [-10, 30.4], [-0.45, 1.6], {alpha: a, xt: [-10, 10, 20, 30], yt: [{v: 1, s: '1'}]});
  const aA = a * prog(t, T.naehert, 0.6);
  hline(ctx, G3, 1, -10, 30, {alpha: aA, color: YEL, width: 3});
  // Schlauch ab M
  const k = prog(t, T.jedem + 1.2, 1.6);
  const eps = lerpN(0.1, 0.05, k);
  const M = lerpN(M1, M2, k);
  const aT = a * prog(t, T.schlauch + 1.0, 0.6) * (1 - prog(t, T.oft, 0.6));
  tube(ctx, G3, 1, eps, M, 30, {alpha: aT});
  vline(ctx, G3, M, 0, 1.5, {alpha: aT, color: YEL, width: 3});
  label(ctx, gp(G3, M, 1.56), 'M', {size: 30, color: YEL, alpha: aT, italic: true, weight: 800});
  label(ctx, gp(G3, 27, 1 + eps + 0.08), k > 0.5 ? 'ε = 0.05' : 'ε = 0.1', {size: 24, color: MINT, alpha: aT, weight: 800, mono: true});
  fgraph(ctx, G3, g, -10, 30, {alpha: a, draw: prog(t, T.nimm + 0.4, 2.0), N: 600});
  fgraph(ctx, G3, g, M, 30, {alpha: aT, color: MINT, width: 6});
  label(ctx, gp(G3, 25, 0.62), '(x² + x)/(x² + 1)', {size: 28, color: SKY, alpha: a * prog(t, T.nimm, 0.6), weight: 800, mono: true});
  // Schnitt bei x = 1
  const aS = a * prog(t, T.rechne + 1.0, 0.5);
  point(ctx, gp(G3, 1, 1), {alpha: aS, r: 11, color: YEL, glow: bump(t, T.rechne + 1.4, 1.8)});
  label(ctx, [gp(G3, 1, 1)[0] + 24, gp(G3, 1, 1)[1] + 46], 'g(1) = 1', {size: 28, color: YEL, alpha: aS, weight: 800, mono: true, align: 'left'});
  const aX = a * prog(t, T.schneidet + 0.8, 0.5);
  point(ctx, gp(G3, XMAX, g(XMAX)), {alpha: aX, r: 8, color: SKY});
  label(ctx, [gp(G3, XMAX, g(XMAX))[0] + 16, gp(G3, XMAX, g(XMAX))[1] - 30], '1.21', {size: 26, color: SKY, alpha: aX, weight: 800, mono: true, align: 'left'});
  chip(ctx, [1500, 220], 'meets the asymptote', YEL, {alpha: a * prog(t, T.schneidet, 0.5), size: 28});
};
const G4: GF = {o: [920, 760], ux: 23.8, uy: 400};
const phaseSinc = (ctx: Ctx, t: number) => {
  const a = prog(t, T.sinus - 0.1, 0.6) * (1 - prog(t, T.schluss + 0.4, 0.6) * 0.6);
  if (a <= 0.005) return;
  axes(ctx, G4, [0, 41], [-0.35, 1.25], {alpha: a, xt: [10, 20, 30, 40], yt: [{v: 1, s: '1'}]});
  hline(ctx, G4, 0, 0, 40.5, {alpha: a * prog(t, T.sinus + 0.6, 0.5), color: YEL, width: 3.5});
  fgraph(ctx, G4, sinc, 0.01, 40.5, {alpha: a, draw: prog(t, T.sinus + 0.2, 2.2), N: 800});
  hole(ctx, gp(G4, 0, 1), {alpha: a, r: 8, color: SKY});
  ZEROS.forEach((x, i) => {
    const k = prog(t, T.sinus + 1.2 + 0.22 * i, 0.3);
    point(ctx, gp(G4, x, 0), {alpha: a * k, r: 8, color: YEL, glow: bump(t, T.sinus + 1.2 + 0.22 * i, 0.8)});
  });
  label(ctx, gp(G4, 26, 0.55), 'sin x / x', {size: 30, color: SKY, alpha: a * prog(t, T.sinus, 0.5), weight: 800, mono: true});
  const aC = a * prog(t, T.asym, 0.5);
  chip(ctx, [1500, 220], 'never touches the asymptote', CHALK, {alpha: aC, size: 28});
  const st = prog(t, T.asym + 0.6, 0.5);
  if (st > 0.01) linePx(ctx, [1500 - 190, 236], [1500 - 190 + 380 * st, 204], {color: KOR, alpha: aC, width: 5});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseSide(ctx, t);
  phasePole(ctx, t);
  phaseInf(ctx, t);
  phaseSinc(ctx, t);
};
