// DR-V1: Was eine Tangente wirklich ist. Die Schulvorstellung „berührt in einem Punkt“ an x³ und an der Senkrechten
// durch den Scheitel widerlegt, Sekanten an x² bei 1 drehen sich in die Tangente, die Lupe macht die Parabel gerade,
// |x| behält seinen Knick.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {chip} from '../igr/kitGroup';
import {label, linePx, XY} from '../img/kitSet';
import {axes, fgraph, fmt, GF, gfAt, gp, KOR, lens, LAV, lerpN, MINT, MIST, point, SKY, YEL} from '../igw/kitLimits';
import {cube, secSlope, sq, tan3} from './math';
import {T} from './timeline';

export const C1: XY = [1380, 580];

/* ---------- Akt 1: die Schulvorstellung ---------- */
const GL = gfAt([1120, 600], -0.3, -2.3, 95, 34);
const GR = gfAt([1650, 640], 0, 1.4, 110, 100);
const phaseSchool = (ctx: Ctx, t: number) => {
  const a = prog(t, T.schule - 0.2, 0.6) * (1 - prog(t, T.was - 0.3, 0.5));
  if (a <= 0.005) return;
  const aC = a * prog(t, T.schule + 0.6, 0.5);
  chip(ctx, [1380, 200], 'berührt in genau einem Punkt', MIST, {alpha: aC, size: 28});
  const st = prog(t, T.weder, 0.5);
  if (st > 0.01) linePx(ctx, [1380 - 215, 216], [1380 - 215 + 430 * st, 184], {color: KOR, alpha: aC, width: 5});
  // links: x³ mit Tangente bei 1
  const aL = a * prog(t, T.tan3, 0.5);
  axes(ctx, GL, [-2.65, 2.05], [-8.7, 3.6], {alpha: aL, xt: [{v: -2, s: '−2'}, {v: 1, s: '1'}], yt: [], size: 20});
  fgraph(ctx, GL, cube, -2.1, 1.52, {alpha: aL, yr: [-8.7, 3.6]});
  fgraph(ctx, GL, tan3, -2.6, 1.85, {alpha: aL * prog(t, T.tan3 + 1.2, 0.6), color: LAV, width: 3.5, yr: [-8.7, 3.6], draw: prog(t, T.tan3 + 1.2, 1.0)});
  point(ctx, gp(GL, 1, 1), {alpha: aL, r: 9, color: YEL});
  const aX = aL * prog(t, T.tan3 + 3.0, 0.4);
  point(ctx, gp(GL, -2, -8), {alpha: aX, r: 11, color: KOR, glow: bump(t, T.tan3 + 3.2, 1.6)});
  label(ctx, [gp(GL, -2, -8)[0] + 22, gp(GL, -2, -8)[1] + 4], '(−2 | −8)', {size: 22, color: KOR, alpha: aX, weight: 800, mono: true, align: 'left'});
  label(ctx, [1120, 330], 'schneidet ein zweites Mal', {size: 26, color: KOR, alpha: aX, weight: 800});
  label(ctx, gp(GL, 1.45, 3.2), 'x³', {size: 26, color: SKY, alpha: aL, weight: 800, mono: true});
  // rechts: Senkrechte durch den Scheitel
  const aR = a * prog(t, T.senk, 0.5);
  axes(ctx, GR, [-2.05, 2.1], [-1.2, 4.3], {alpha: aR, xt: [], yt: [], size: 20});
  fgraph(ctx, GR, sq, -2, 2, {alpha: aR});
  linePx(ctx, gp(GR, 0, -1.1), gp(GR, 0, 4.1), {color: KOR, alpha: aR * prog(t, T.senk + 1.0, 0.5), width: 4});
  point(ctx, gp(GR, 0, 0), {alpha: aR, r: 9, color: YEL});
  const aT = aR * prog(t, T.senk + 3.2, 0.5);
  linePx(ctx, gp(GR, -2, 0), gp(GR, 2, 0), {color: LAV, alpha: aT, width: 4});
  label(ctx, gp(GR, 1.25, -0.4), 'Tangente', {size: 24, color: LAV, alpha: aT, weight: 800});
  label(ctx, [1650, 330], 'trifft einmal, keine Tangente', {size: 26, color: KOR, alpha: aR * prog(t, T.senk + 1.6, 0.5), weight: 800});
};

/* ---------- Akt 2 und 3: Sekanten und Lupe ---------- */
const G2 = gfAt([1380, 640], 0.95, 1.8, 360, 150);
const phaseSecant = (ctx: Ctx, t: number) => {
  const a = prog(t, T.was - 0.1, 0.6) * (1 - prog(t, T.betrag - 0.3, 0.5));
  if (a <= 0.005) return;
  axes(ctx, G2, [-0.45, 2.4], [-1.0, 4.8], {alpha: a, xt: [1, 2], yt: [1, 4]});
  fgraph(ctx, G2, sq, -0.45, 2.15, {alpha: a, yr: [-1, 4.7], draw: prog(t, T.nimm, 1.2)});
  const lh = lerpN(0, -1, prog(t, T.fuerH + 1.6, 2.6)) + lerpN(0, -2.5, prog(t, T.laesst, 3.0));
  const h = 10 ** lh;
  const m = secSlope(h);
  const aS = a * prog(t, T.sek, 0.5) * (1 - prog(t, T.zweites, 0.6));
  fgraph(ctx, G2, (x) => 1 + m * (x - 1), -0.45, 2.35, {alpha: aS, color: MINT, width: 3.5, yr: [-1, 4.8], N: 10});
  point(ctx, gp(G2, 1 + h, sq(1 + h)), {alpha: aS, r: 8, color: MINT});
  label(ctx, [1180, 220], `h = ${h > 0.995 ? '1' : h > 0.095 ? fmt(h, 1) : h > 0.0095 ? fmt(h, 2) : '→ 0'}   Steigung ${fmt(m, h > 0.095 ? 1 : h > 0.0095 ? 2 : 3)}`, {size: 30, color: MINT, alpha: aS, weight: 800, mono: true});
  const aT = a * prog(t, T.grenz, 0.6);
  fgraph(ctx, G2, (x) => 1 + 2 * (x - 1), -0.45, 2.35, {alpha: aT * (1 - 0.5 * prog(t, T.vergr, 0.6)), color: LAV, width: 4, yr: [-1, 4.8], N: 10});
  label(ctx, gp(G2, 1.62, 1.35), 'Tangente, Steigung 2', {size: 26, color: LAV, alpha: aT, weight: 800, align: 'left'});
  point(ctx, gp(G2, 1, 1), {alpha: a, r: 9, color: YEL});
  // Lupe
  const aL = a * prog(t, T.vergr, 0.6);
  const z = 10 ** (prog(t, T.vergr + 0.4, 2.2) + prog(t, T.zehn + 2.6, 2.4));
  const c: XY = [1120, 360];
  const GZ = gfAt(c, 1, 1, 360 * z, 150 * z);
  const xr = 170 / (360 * z);
  lens(ctx, c, 170, {alpha: aL, from: gp(G2, 1, 1)}, () => {
    fgraph(ctx, GZ, (x) => 1 + 2 * (x - 1), 1 - xr, 1 + xr, {alpha: 0.8, color: LAV, width: 3, N: 10, dash: [9, 8]});
    fgraph(ctx, GZ, sq, 1 - xr, 1 + xr, {alpha: 1, width: 4.5, N: 120});
  });
  label(ctx, [c[0] + 200, c[1] - 140], `×${Math.round(z)}`, {size: 32, color: YEL, alpha: aL, weight: 800, mono: true, align: 'left'});
};

/* ---------- Akt 4: der Knick ---------- */
const G4 = gfAt([1300, 700], 0, 0, 360, 360);
const phaseKink = (ctx: Ctx, t: number) => {
  const a = prog(t, T.betrag - 0.1, 0.6) * (1 - prog(t, T.schluss + 0.4, 0.6) * 0.6);
  if (a <= 0.005) return;
  axes(ctx, G4, [-1.15, 1.25], [-0.6, 1.4], {alpha: a, xt: [-1, 1], yt: [1]});
  const aS = a * prog(t, T.rechts, 0.6);
  fgraph(ctx, G4, (x) => x, -1.1, 1.2, {alpha: aS, color: MINT, width: 3, dash: [9, 7], yr: [-0.6, 1.35], N: 10});
  fgraph(ctx, G4, (x) => -x, -1.1, 1.2, {alpha: aS * prog(t, T.rechts + 1.6, 0.5), color: MINT, width: 3, dash: [9, 7], yr: [-0.6, 1.35], N: 10});
  label(ctx, gp(G4, 0.95, 0.72), 'Steigung 1', {size: 24, color: MINT, alpha: aS, weight: 800, align: 'left'});
  label(ctx, gp(G4, -1.05, 0.72), 'Steigung −1', {size: 24, color: MINT, alpha: aS * prog(t, T.rechts + 1.6, 0.5), weight: 800, align: 'left'});
  fgraph(ctx, G4, Math.abs, -1.1, 1.1, {alpha: a, draw: prog(t, T.betrag, 1.0)});
  point(ctx, gp(G4, 0, 0), {alpha: a, r: 9, color: YEL});
  const aL = a * prog(t, T.egal - 0.4, 0.6);
  const z = 10 ** (2 * prog(t, T.egal, 3.6));
  const c: XY = [1690, 330];
  const GZ = gfAt(c, 0, 0.15 / z, 360 * z, 360 * z);
  const xr = 160 / (360 * z);
  lens(ctx, c, 160, {alpha: aL, from: gp(G4, 0, 0)}, () => {
    fgraph(ctx, GZ, Math.abs, -xr, xr, {alpha: 1, width: 4.5, N: 40});
  });
  label(ctx, [c[0], c[1] - 190], `×${Math.round(z)}: immer noch ein Knick`, {size: 26, color: YEL, alpha: aL, weight: 800});
  chip(ctx, [1300, 960], 'stetig, aber nicht differenzierbar', KOR, {alpha: a * prog(t, T.stetig, 0.5) * (1 - prog(t, T.umg, 0.4)), size: 28});
  chip(ctx, [1300, 960], 'differenzierbar ⇒ stetig', YEL, {alpha: a * prog(t, T.umg + 0.2, 0.5), size: 28});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseSchool(ctx, t);
  phaseSecant(ctx, t);
  phaseKink(ctx, t);
};
