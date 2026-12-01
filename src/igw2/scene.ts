// GW-V2: Der ε-δ-Kasten. Vom Schlauch der Folgen zum Kasten um (a, L), die Gerade 3x − 1 (δ = ε/3) neben einer
// flacheren Geraden, die Parabel x² bei 3 mit dem Rahmen δ ≤ 1 und dem Zoom auf δ = 1/7, der Sprung |x|/x.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {roleChip} from '../ilg/kitLogic';
import {chip} from '../igr/kitGroup';
import {dotPx} from '../ilg/kitLogic';
import {label, linePx, XY} from '../img/kitSet';
import {axesN, dots, tube, vline} from '../ifr/kitSeries';
import {axes, box, CHALK, deltaBand, epsBand, fgraph, GF, gfAt, gp, hole, KOR, LAV, lerpGF, lerpN, MINT, MIST, SKY, withClip, YEL} from '../igw/kitLimits';
import {A0, D7, DL, DR, f0, lin3, linF, sg, sq} from './math';
import {T} from './timeline';

export const C1: XY = [1380, 580];
const CLIP: [number, number, number, number] = [880, 150, 1880, 1010];

// Graphstück über [x0, x1] hervorheben
const piece = (ctx: Ctx, G: GF, f: (x: number) => number, x0: number, x1: number, alpha: number, color = MINT) => fgraph(ctx, G, f, x0, x1, {alpha, color, width: 7, N: 120});

/* ---------- Akt 0: vom Schlauch zum Kasten ---------- */
const GS: GF = {o: [940, 660], ux: 44, uy: 360};
const G0 = gfAt([1380, 590], A0, 3, 300, 190);
const phaseIntro = (ctx: Ctx, t: number) => {
  // Rückblick: Folge 1/n mit Schlauch und N
  const aS = prog(t, T.folgen - 0.2, 0.6) * (1 - prog(t, T.funk + 1.4, 0.7));
  if (aS > 0.005) {
    axesN(ctx, GS, 21, [-0.25, 1.1], {alpha: aS, nt: [5, 10, 15, 20]});
    tube(ctx, GS, 0, 0.15, 0, 20.6, {alpha: aS * prog(t, T.folgen + 1.2, 0.6)});
    vline(ctx, GS, 6.5, -0.2, 1.0, {alpha: aS * prog(t, T.folgen + 2.2, 0.6), color: YEL});
    label(ctx, gp(GS, 6.5, 1.06), 'N', {size: 30, color: YEL, alpha: aS * prog(t, T.folgen + 2.2, 0.6), italic: true, weight: 800});
    dots(ctx, GS, Array.from({length: 20}, (_, i) => 1 / (i + 1)), {alpha: aS, r: 7});
    label(ctx, [1380, 200], 'Folgen: ab N im Schlauch', {size: 30, color: MIST, alpha: aS, weight: 700});
  }
  const a = prog(t, T.funk + 1.0, 0.8) * (1 - prog(t, T.gerade - 0.3, 0.5));
  if (a <= 0.005) return;
  axes(ctx, G0, [1.0, 4.15], [1.2, 4.9], {alpha: a, y0: 1.2, xAt: 1.0, xt: [{v: A0, s: 'a'}], yt: [{v: 3, s: 'L'}]});
  // Spiel: ε 0,6 → 0,25, δ 0,45 → 0,2
  const sh = prog(t, T.kasten + 4.8, 1.8);
  const eps = lerpN(0.6, 0.25, sh) * prog(t, T.gegner + 0.5, 1.0);
  const d = lerpN(0.45, 0.2, prog(t, T.kasten + 5.4, 1.8)) * prog(t, T.du + 0.4, 1.0);
  const aE = a * prog(t, T.gegner, 0.5);
  const aD = a * prog(t, T.du, 0.5);
  epsBand(ctx, G0, 3, eps, 1.0, 4.1, {alpha: aE});
  deltaBand(ctx, G0, A0, d, 1.2, 4.85, {alpha: aD});
  fgraph(ctx, G0, f0, 1.0, 4.1, {alpha: a, draw: prog(t, T.funk + 1.2, 1.4), skip: (x) => Math.abs(x - A0) < 0.005});
  const aW = a * prog(t, T.gewinnst, 0.6);
  piece(ctx, G0, f0, A0 - d, A0 + d, aW * 0.9);
  const aK = a * prog(t, T.kasten, 0.6);
  box(ctx, G0, A0, d, 3, eps, {alpha: aK, walls: bump(t, T.kasten + 3.4, 1.8), lids: 0.4 + 0.6 * bump(t, T.kasten + 4.6, 1.4)});
  hole(ctx, gp(G0, A0, 3), {alpha: a * prog(t, T.funk + 2.0, 0.5), r: 9, glow: bump(t, T.stelle + 0.4, 1.6)});
  label(ctx, [gp(G0, 4.1, 3 + eps)[0] - 6, gp(G0, 4.1, 3 + eps)[1] - 22], 'ε', {size: 32, color: MINT, alpha: aE, weight: 800, italic: true, align: 'right'});
  label(ctx, [gp(G0, A0 + d, 4.85)[0] + 22, gp(G0, A0 + d, 4.85)[1] + 8], 'δ', {size: 32, color: LAV, alpha: aD, weight: 800, italic: true});
  roleChip(ctx, [1200, 190], 'gegner', {alpha: aE, active: 1, text: 'Gegner: ε'});
  roleChip(ctx, [1560, 190], 'du', {alpha: aD, active: 1, text: 'du: δ'});
};

/* ---------- Akt 1: Geraden ---------- */
const G1 = gfAt([1380, 590], 2, 5, 770, 200);
const phaseLine = (ctx: Ctx, t: number) => {
  const a = prog(t, T.gerade - 0.1, 0.6) * (1 - prog(t, T.kurve - 0.3, 0.5));
  if (a <= 0.005) return;
  axes(ctx, G1, [1.4, 2.66], [3.25, 6.9], {alpha: a, y0: 3.25, xAt: 1.4, xt: [{v: 1.9, s: '1,9'}, {v: 2, s: '2'}, {v: 2.1, s: '2,1'}], yt: [{v: 4.7, s: '4,7'}, {v: 5, s: '5'}, {v: 5.3, s: '5,3'}]});
  const aE = a * prog(t, T.eps03, 0.6);
  epsBand(ctx, G1, 5, 0.3, 1.4, 2.62, {alpha: aE});
  deltaBand(ctx, G1, 2, 0.1, 3.25, 6.85, {alpha: aE * prog(t, T.eps03 + 1.0, 0.5)});
  // flachere Gerade mit breitem Kasten
  const aF = a * prog(t, T.flach, 0.6);
  deltaBand(ctx, G1, 2, 0.6, 3.25, 6.85, {alpha: aF * 0.6, fill: 0.05});
  fgraph(ctx, G1, linF, 1.4, 2.62, {alpha: aF, color: CHALK, width: 3.5, draw: prog(t, T.flach, 1.0)});
  box(ctx, G1, 2, 0.6, 5, 0.3, {alpha: aF * prog(t, T.flach + 0.8, 0.5)});
  label(ctx, gp(G1, 2.42, 5.55), 'δ = 0,6', {size: 26, color: CHALK, alpha: aF * prog(t, T.flach + 0.8, 0.5), weight: 800, mono: true});
  fgraph(ctx, G1, lin3, 1.4, 2.62, {alpha: a, draw: prog(t, T.gerade + 0.6, 1.4), skip: (x) => Math.abs(x - 2) < 0.002});
  piece(ctx, G1, lin3, 1.9, 2.1, aE * prog(t, T.eps03 + 1.6, 0.5));
  box(ctx, G1, 2, 0.1, 5, 0.3, {alpha: aE * prog(t, T.eps03 + 1.4, 0.5), walls: bump(t, T.eps03 + 2.0, 1.4)});
  label(ctx, gp(G1, 2.1 + 0.09, 6.1), 'δ = 0,1', {size: 26, color: SKY, alpha: aE * prog(t, T.eps03 + 1.4, 0.5), weight: 800, mono: true, align: 'left'});
  hole(ctx, gp(G1, 2, 5), {alpha: a * prog(t, T.gerade + 1.0, 0.5), r: 9});
  // Abstände: x = 2,3 → 0,3 und 0,9
  const aA = a * prog(t, T.abst5, 0.6) * (1 - prog(t, T.eps03 - 0.3, 0.5));
  const xs = 2.3;
  linePx(ctx, gp(G1, 2, 3.6), gp(G1, xs, 3.6), {color: LAV, alpha: aA, width: 5});
  label(ctx, gp(G1, 2.15, 3.85), '0,3', {size: 26, color: LAV, alpha: aA, weight: 800, mono: true});
  linePx(ctx, gp(G1, xs, 5), gp(G1, xs, lin3(xs)), {color: MINT, alpha: aA, width: 5});
  linePx(ctx, gp(G1, 1.4, 5), gp(G1, 2.62, 5), {color: YEL, alpha: aA * 0.6, width: 2, dash: [8, 7]});
  label(ctx, gp(G1, xs + 0.07, 5.45), '0,9', {size: 26, color: MINT, alpha: aA, weight: 800, mono: true});
  dotPx(ctx, gp(G1, xs, lin3(xs)), 9, SKY, aA);
  label(ctx, gp(G1, 2.5, 6.6), '3x − 1', {size: 28, color: SKY, alpha: a * prog(t, T.gerade + 1.0, 0.5), weight: 800, mono: true});
  chip(ctx, [1600, 880], 'steiler → schmaler', YEL, {alpha: a * prog(t, T.steil, 0.5), size: 28});
};

/* ---------- Akt 2: Parabel ---------- */
const GO = gfAt([1380, 640], 3, 10, 400, 46);
const GD = gfAt([1380, 590], 3, 9, 2000, 270);
const phaseCurve = (ctx: Ctx, t: number) => {
  const a = prog(t, T.kurve - 0.1, 0.6) * (1 - prog(t, T.sprung - 0.3, 0.5));
  if (a <= 0.005) return;
  const z = prog(t, T.reicht - 0.2, 1.8);
  const G = lerpGF(GO, GD, z);
  withClip(ctx, CLIP, () => {
    axes(ctx, GO, [1.8, 4.3], [2, 18.2], {alpha: a * (1 - z), y0: 2, xAt: 1.85, xt: [2, 3, 4], yt: [{v: 9, s: '9'}, {v: 16, s: '16'}]});
    // Rahmen δ ≤ 1
    const aR = a * prog(t, T.trick + 0.6, 0.6) * (1 - prog(t, T.reicht, 0.8));
    deltaBand(ctx, G, 3, 1, 2, 17.5, {alpha: aR, fill: 0.08});
    label(ctx, gp(G, 3, 18.3), 'x + 3 < 7 im ganzen Rahmen', {size: 28, color: LAV, alpha: aR * prog(t, T.liegt + 1.4, 0.5), weight: 800, mono: true});
    // ε-Streifen und Kasten nach dem Zoom
    const aE = a * prog(t, T.eps1, 0.6);
    epsBand(ctx, G, 9, 1, 1.5, 4.5, {alpha: aE});
    fgraph(ctx, G, sq, 1.8, 4.3, {alpha: a, draw: prog(t, T.kurve + 0.4, 1.4), skip: (x) => Math.abs(x - 3) < 0.0015});
    const aK = a * prog(t, T.eps1 + 0.9, 0.5);
    deltaBand(ctx, G, 3, D7, 7.2, 10.8, {alpha: aK});
    piece(ctx, G, sq, 3 - D7, 3 + D7, aK);
    box(ctx, G, 3, D7, 9, 1, {alpha: aK, walls: bump(t, T.eps1 + 1.6, 1.4)});
    // exakte Wände
    const aX = a * prog(t, T.wand, 0.5);
    vline(ctx, G, 3 + DR, 7.4, 10.6, {alpha: aX, color: CHALK, width: 2.5, dash: [7, 6]});
    vline(ctx, G, 3 - DL, 7.4, 10.6, {alpha: aX * prog(t, T.wand + 1.6, 0.5), color: CHALK, width: 2.5, dash: [7, 6]});
    hole(ctx, gp(G, 3, 9), {alpha: a * prog(t, T.kurve + 1.0, 0.5), r: 9});
  });
  const aX = a * prog(t, T.wand, 0.5) * z;
  const yb = gp(GD, 0, 7.75)[1];
  label(ctx, [gp(GD, 3 + DR, 0)[0] + 6, yb], '0,162', {size: 26, color: CHALK, alpha: aX, weight: 800, mono: true, align: 'left'});
  label(ctx, [gp(GD, 3 - DL, 0)[0] - 6, yb], '0,172', {size: 26, color: CHALK, alpha: aX * prog(t, T.wand + 1.6, 0.5), weight: 800, mono: true, align: 'right'});
  label(ctx, [gp(GD, 3, 0)[0], gp(GD, 0, 10.32)[1]], 'δ = 1/7 ≈ 0,143', {size: 26, color: LAV, alpha: a * prog(t, T.eps1 + 1.2, 0.5) * z, weight: 800, mono: true});
  label(ctx, [gp(GD, 2.79, 0)[0], gp(GD, 0, 9)[1] - 22], 'L = 9', {size: 26, color: YEL, alpha: a * z * prog(t, T.eps1, 0.5), weight: 800, mono: true});
  chip(ctx, [1380, 960], 'vorsichtig, aber es funktioniert', YEL, {alpha: a * prog(t, T.siebtel, 0.5), size: 28});
};

/* ---------- Akt 3: Sprung ---------- */
const G3 = gfAt([1380, 590], 0, 0, 380, 230);
const phaseJump = (ctx: Ctx, t: number) => {
  const a = prog(t, T.sprung - 0.1, 0.6) * (1 - prog(t, T.schluss + 0.4, 0.6) * 0.6);
  if (a <= 0.005) return;
  axes(ctx, G3, [-1.3, 1.32], [-1.75, 1.85], {alpha: a, xt: [], yt: [1, -1]});
  const sw = prog(t, T.anderes + 0.3, 1.0);
  const L = lerpN(1, 0, sw);
  const aE = a * prog(t, T.behaupt + 0.8, 0.6);
  epsBand(ctx, G3, L, 0.5, -1.28, 1.28, {alpha: aE});
  label(ctx, gp(G3, 1.05, L + 0.68), sw > 0.5 ? 'L = 0?' : 'L = 1?', {size: 28, color: YEL, alpha: aE, weight: 800, mono: true});
  const d = 0.8 * 0.3 ** (prog(t, T.egal, 3.4) * 2.0) * prog(t, T.behaupt + 1.6, 0.8);
  const aK = a * prog(t, T.behaupt + 1.6, 0.5);
  deltaBand(ctx, G3, 0, d, -1.7, 1.75, {alpha: aK});
  fgraph(ctx, G3, sg, -1.28, 1.28, {alpha: a, skip: (x) => Math.abs(x) < 0.004, draw: prog(t, T.betrag, 1.2)});
  // Ausbrüche
  const aB = aK * prog(t, T.links, 0.5);
  piece(ctx, G3, sg, -d, -0.004, aB, KOR);
  piece(ctx, G3, sg, 0.004, d, aK * sw, KOR);
  piece(ctx, G3, sg, 0.004, d, aK * (1 - sw) * prog(t, T.behaupt + 2.2, 0.5), MINT);
  box(ctx, G3, 0, d, L, 0.5, {alpha: aK, lids: 0.6});
  const fl = bump(t, T.links + 0.5, 1.6) + bump(t, T.egal + 1.6, 1.4);
  if (fl > 0.01) dotPx(ctx, gp(G3, -d / 2, L - 0.5), 14, KOR, aK, fl);
  hole(ctx, gp(G3, 0, 1), {alpha: a * prog(t, T.betrag + 0.8, 0.5), r: 9, color: SKY});
  hole(ctx, gp(G3, 0, -1), {alpha: a * prog(t, T.betrag + 0.8, 0.5), r: 9, color: SKY});
  label(ctx, gp(G3, -0.75, -1.35), 'bricht durch den Boden', {size: 26, color: KOR, alpha: aB * (1 - sw), weight: 800});
  chip(ctx, [1380, 960], 'kein L gewinnt', KOR, {alpha: a * prog(t, T.anderes + 1.2, 0.5), size: 28});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseIntro(ctx, t);
  phaseLine(ctx, t);
  phaseCurve(ctx, t);
  phaseJump(ctx, t);
};
