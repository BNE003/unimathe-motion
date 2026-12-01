// DR-V4: Irgendwann genau 120. Weg-Zeit-Graph einer Fahrt mit Tacho, Sekante 120 km/h, parallel verschobene Gerade
// berührt bei t = 0,25, Abschnittskontrolle, |x| auf [−1, 2] ohne passende Tangente, F + C mit parallelen Tangenten.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {chip} from '../igr/kitGroup';
import {dotPx} from '../ilg/kitLogic';
import {label, linePx, XY} from '../img/kitSet';
import {axes, CHALK, fgraph, GF, gfAt, gp, KOR, LAV, lerpN, MINT, MIST, point, pxPath, SKY, YEL} from '../igw/kitLimits';
import {C0, s, v} from './math';
import {T} from './timeline';

export const C1: XY = [1380, 580];

const tacho = (ctx: Ctx, c: XY, R: number, speed: number, alpha: number, hit: number) => {
  if (alpha <= 0.005) return;
  const arc: XY[] = Array.from({length: 41}, (_, i) => {
    const a = Math.PI + (i / 40) * Math.PI;
    return [c[0] + R * Math.cos(a), c[1] + R * Math.sin(a)];
  });
  pxPath(ctx, arc, {alpha, color: MIST, width: 4});
  [0, 60, 120, 180, 240].forEach((k) => {
    const a = Math.PI + (k / 240) * Math.PI;
    linePx(ctx, [c[0] + (R - 10) * Math.cos(a), c[1] + (R - 10) * Math.sin(a)], [c[0] + R * Math.cos(a), c[1] + R * Math.sin(a)], {color: MIST, alpha, width: 3});
    label(ctx, [c[0] + (R + 26) * Math.cos(a), c[1] + (R + 22) * Math.sin(a)], String(k), {size: 18, color: k === 120 ? YEL : MIST, alpha, weight: 700, mono: true});
  });
  const a = Math.PI + (Math.max(0, Math.min(240, speed)) / 240) * Math.PI;
  linePx(ctx, c, [c[0] + (R - 14) * Math.cos(a), c[1] + (R - 14) * Math.sin(a)], {color: hit > 0.5 ? YEL : CHALK, alpha, width: 5});
  dotPx(ctx, c, 7, CHALK, alpha);
  label(ctx, [c[0], c[1] + 30], `${Math.round(speed)} km/h`, {size: 26, color: hit > 0.5 ? YEL : CHALK, alpha, weight: 800, mono: true});
};

/* ---------- Akt 1: die Fahrt ---------- */
const G1: GF = {o: [980, 920], ux: 820, uy: 5.6};
const phaseTrip = (ctx: Ctx, t: number) => {
  const a = prog(t, T.du - 0.2, 0.6) * (1 - prog(t, T.auf - 0.3, 0.5));
  if (a <= 0.005) return;
  axes(ctx, G1, [0, 1.06], [0, 135], {alpha: a, xt: [{v: 0.5, s: '30 min'}, {v: 1, s: '1 h'}], yt: [{v: 60, s: '60'}, {v: 120, s: '120 km'}], xName: 't', size: 20});
  const dr = prog(t, T.zeichne, 2.0);
  fgraph(ctx, G1, s, 0, 1, {alpha: a * prog(t, T.zeichne, 0.4), draw: dr, N: 200});
  // Tacho: erst eine Fahrt, dann auf t = 0,25
  const run = prog(t, T.mal, T.zeichne - T.mal + 2.0);
  const tc = t < T.dort ? run : lerpN(1, 0.25, prog(t, T.dort, 1.2));
  const hit = prog(t, T.dort + 1.2, 0.2);
  tacho(ctx, [1160, 330], 100, v(tc), a * prog(t, T.mal - 0.4, 0.5), hit);
  point(ctx, gp(G1, tc, s(tc)), {alpha: a * dr * (1 - hit), r: 9, color: CHALK});
  // Sekante
  const aS = a * prog(t, T.sek, 0.6);
  linePx(ctx, gp(G1, 0, 0), gp(G1, 1, 120), {color: MINT, alpha: aS, width: 4});
  label(ctx, gp(G1, 0.62, 92), 'Sekante: 120 km/h', {size: 26, color: MINT, alpha: aS, weight: 800, align: 'right'});
  // parallele Gerade
  const c = lerpN(-48, C0, prog(t, T.versch + 0.4, 3.0));
  const aP = a * prog(t, T.versch, 0.5);
  fgraph(ctx, G1, (x) => 120 * x + c, Math.max(0, -c / 120), 1.02, {alpha: aP, color: LAV, width: 4, N: 10, yr: [0, 135]});
  const aT = a * prog(t, T.dort, 0.5);
  point(ctx, gp(G1, 0.25, s(0.25)), {alpha: aT, r: 12, color: YEL, glow: bump(t, T.dort + 0.4, 1.8)});
  label(ctx, [gp(G1, 0.25, 0)[0] + 26, gp(G1, 0, s(0.25))[1] + 30], 'Tangente parallel: genau 120', {size: 24, color: LAV, alpha: aT, weight: 800, align: 'left'});
};

/* ---------- Akt 2: Abschnittskontrolle ---------- */
const phaseSection = (ctx: Ctx, t: number) => {
  const a = prog(t, T.auf - 0.1, 0.6) * (1 - prog(t, T.braucht - 0.3, 0.5));
  if (a <= 0.005) return;
  const y = 520;
  linePx(ctx, [940, y - 40], [1840, y - 40], {color: MIST, alpha: a * 0.7, width: 3});
  linePx(ctx, [940, y + 40], [1840, y + 40], {color: MIST, alpha: a * 0.7, width: 3});
  linePx(ctx, [940, y], [1840, y], {color: MIST, alpha: a * 0.4, width: 2, dash: [18, 14]});
  [[1020, '12:00'], [1760, '12:04']].forEach(([x, s0]) => {
    linePx(ctx, [x as number, y - 70], [x as number, y + 70], {color: LAV, alpha: a, width: 5});
    label(ctx, [x as number, y - 100], s0 as string, {size: 28, color: LAV, alpha: a * prog(t, T.gemessen, 0.5), weight: 800, mono: true});
  });
  label(ctx, [1390, y + 100], '10 km', {size: 30, color: CHALK, alpha: a, weight: 800, mono: true});
  const k = prog(t, T.auf + 0.6, 5.0);
  dotPx(ctx, [lerpN(1020, 1760, k), y], 14, SKY, a);
  chip(ctx, [1390, 720], 'Ø 150 km/h', MINT, {alpha: a * prog(t, T.zehn, 0.5), size: 30});
  chip(ctx, [1390, 800], 'also irgendwann genau 150', YEL, {alpha: a * prog(t, T.also, 0.5), size: 30});
};

/* ---------- Akt 3: ohne Knick geht es schief ---------- */
const G3 = gfAt([1380, 720], 0.5, 1, 300, 280);
const phaseKink = (ctx: Ctx, t: number) => {
  const a = prog(t, T.braucht - 0.1, 0.6) * (1 - prog(t, T.wichtig - 0.3, 0.5));
  if (a <= 0.005) return;
  axes(ctx, G3, [-1.1, 2.15], [-0.15, 2.3], {alpha: a, xt: [-1, 1, 2], yt: [1, 2]});
  fgraph(ctx, G3, Math.abs, -1, 2, {alpha: a, draw: prog(t, T.betrag, 1.0)});
  const aS = a * prog(t, T.betrag + 1.0, 0.5);
  linePx(ctx, gp(G3, -1, 1), gp(G3, 2, 2), {color: MINT, alpha: aS, width: 4});
  label(ctx, gp(G3, 0.5, 1.75), 'mittlere Steigung 1/3', {size: 26, color: MINT, alpha: aS, weight: 800});
  const c = lerpN(-0.6, 0.0, prog(t, T.betrag + 2.0, 2.4));
  fgraph(ctx, G3, (x) => x / 3 + c, -1.05, 2.1, {alpha: aS * prog(t, T.betrag + 2.0, 0.5), color: LAV, width: 3, dash: [9, 7], N: 6, yr: [-0.15, 2.3]});
  label(ctx, gp(G3, -0.55, 0.2), 'Steigung −1', {size: 24, color: KOR, alpha: a * prog(t, T.betrag + 4.6, 0.5), weight: 800});
  label(ctx, gp(G3, 1.55, 1.15), 'Steigung 1', {size: 24, color: KOR, alpha: a * prog(t, T.betrag + 4.6, 0.5), weight: 800});
  point(ctx, gp(G3, 0, 0), {alpha: a * prog(t, T.betrag + 4.0, 0.5), r: 10, color: KOR, glow: bump(t, T.betrag + 4.2, 1.4)});
};

/* ---------- Akt 4: f′ = 0 ⇒ konstant, F + C ---------- */
const G4 = gfAt([1380, 600], 0, 0, 220, 95);
const F = (x: number) => 0.3 * x ** 3 - x;
const F1 = (x: number) => 0.9 * x * x - 1;
const phaseConst = (ctx: Ctx, t: number) => {
  const a = prog(t, T.wichtig - 0.1, 0.6) * (1 - prog(t, T.schluss + 0.4, 0.6) * 0.6);
  if (a <= 0.005) return;
  axes(ctx, G4, [-2.1, 2.15], [-4.2, 4.4], {alpha: a, xt: [], yt: []});
  const k = prog(t, T.daraus, 0.8);
  // f′ = 0: Waagerechte mit flachen Tangenten
  const aC = a * (1 - k);
  fgraph(ctx, G4, () => 2, -2, 2, {alpha: aC});
  [-1.5, -0.5, 0.5, 1.5].forEach((x) => linePx(ctx, gp(G4, x - 0.25, 2), gp(G4, x + 0.25, 2), {color: LAV, alpha: aC * prog(t, T.istAbl + 0.6, 0.5), width: 5}));
  label(ctx, gp(G4, 0, 2.7), 'f′ = 0 überall → konstant', {size: 26, color: LAV, alpha: aC * prog(t, T.istAbl + 0.6, 0.5), weight: 800});
  // F + C
  const Cs = [-2.4, -0.8, 0.8, 2.4];
  Cs.forEach((C, i) => {
    const ai = a * prog(t, T.daraus + 0.3 * i, 0.5);
    fgraph(ctx, G4, (x) => F(x) + C, -2.05, 2.05, {alpha: ai, color: i === 1 ? SKY : CHALK, width: i === 1 ? 4.5 : 3, yr: [-4.2, 4.4]});
    const x0 = 1.3;
    const m = F1(x0);
    const d = 0.3;
    linePx(ctx, gp(G4, x0 - d, F(x0) + C - m * d), gp(G4, x0 + d, F(x0) + C + m * d), {color: LAV, alpha: ai * prog(t, T.daraus + 2.0, 0.5), width: 4});
  });
  chip(ctx, [1380, 960], 'gleiche Ableitung → Unterschied nur + C', YEL, {alpha: a * prog(t, T.plusC, 0.5), size: 28});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseTrip(ctx, t);
  phaseSection(ctx, t);
  phaseKink(ctx, t);
  phaseConst(ctx, t);
};
