// DR-V5: Die Tangente als Werkzeug. √4,1 über die Tangente bei 4 (mit Lupe), Newton für x² − 2 ab 2,
// L'Hospital: sin x und x unter der Lupe zwei Geraden mit Steigung 1, die Falle (x + 1)/(x + 2).
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {chip} from '../igr/kitGroup';
import {cross, label, linePx, XY} from '../img/kitSet';
import {axes, fgraph, gfAt, gp, KOR, lens, LAV, MINT, MIST, point, SKY, YEL} from '../igw/kitLimits';
import {NEWTON} from './math';
import {T} from './timeline';

export const C1: XY = [1380, 580];

/* ---------- Akt 1: Näherung ---------- */
const G1 = gfAt([1400, 640], 4, 2, 180, 300);
const phaseLin = (ctx: Ctx, t: number) => {
  const a = prog(t, T.unter - 0.2, 0.6) * (1 - prog(t, T.zweite - 0.3, 0.5));
  if (a <= 0.005) return;
  axes(ctx, G1, [1.75, 6.95], [1.25, 3.0], {alpha: a, y0: 1.3, xAt: 1.8, xt: [{v: 4, s: '4'}, {v: 6, s: '6'}], yt: [{v: 2, s: '2'}]});
  fgraph(ctx, G1, Math.sqrt, 1.85, 6.9, {alpha: a, draw: prog(t, T.wurzel, 1.2)});
  const aT = a * prog(t, T.tang, 0.6);
  fgraph(ctx, G1, (x) => 2 + (x - 4) / 4, 1.85, 6.9, {alpha: aT, color: LAV, width: 3.5, N: 6});
  point(ctx, gp(G1, 4, 2), {alpha: a * prog(t, T.wurzel, 0.5), r: 9, color: YEL});
  label(ctx, gp(G1, 5.7, 2.75), 'Tangente, Steigung ¼', {size: 24, color: LAV, alpha: aT, weight: 800});
  label(ctx, gp(G1, 6.4, 2.38), '√x', {size: 28, color: SKY, alpha: a, weight: 800, mono: true});
  // Lupe auf das Stufendreieck
  const aL = a * prog(t, T.geht, 0.6);
  const c: XY = [1150, 330];
  const GZ = gfAt(c, 4.05, 2.0125, 1900, 2700);
  lens(ctx, c, 165, {alpha: aL, from: gp(G1, 4.05, 2.0125)}, () => {
    fgraph(ctx, GZ, (x) => 2 + (x - 4) / 4, 3.95, 4.15, {alpha: 1, color: LAV, width: 4, N: 4});
    fgraph(ctx, GZ, Math.sqrt, 3.95, 4.15, {alpha: 0.9, width: 2.5, N: 40, dash: [8, 6]});
    linePx(ctx, gp(GZ, 4, 2), gp(GZ, 4.1, 2), {color: MINT, alpha: prog(t, T.geht + 0.6, 0.4), width: 4});
    linePx(ctx, gp(GZ, 4.1, 2), gp(GZ, 4.1, 2.025), {color: MINT, alpha: prog(t, T.geht + 1.4, 0.4), width: 4});
    point(ctx, gp(GZ, 4.1, 2.025), {alpha: prog(t, T.naeh, 0.4), r: 7, color: YEL});
  });
  label(ctx, [c[0] + 190, c[1] + 60], '+0,1', {size: 24, color: MINT, alpha: aL * prog(t, T.geht + 0.6, 0.4), weight: 800, mono: true, align: 'left'});
  label(ctx, [c[0] + 190, c[1] + 10], '+0,025', {size: 24, color: MINT, alpha: aL * prog(t, T.geht + 1.4, 0.4), weight: 800, mono: true, align: 'left'});
  label(ctx, [c[0] + 190, c[1] - 50], '2,025 gegen 2,02485', {size: 24, color: YEL, alpha: aL * prog(t, T.naeh, 0.5), weight: 800, mono: true, align: 'left'});
};

/* ---------- Akt 2: Newton ---------- */
const G2 = gfAt([1380, 650], 1.6, 0.8, 560, 150);
const f = (x: number) => x * x - 2;
const phaseNewton = (ctx: Ctx, t: number) => {
  const a = prog(t, T.zweite - 0.1, 0.6) * (1 - prog(t, T.dritte - 0.3, 0.5));
  if (a <= 0.005) return;
  axes(ctx, G2, [0.85, 2.42], [-0.8, 3.3], {alpha: a, xAt: 0.9, xt: [{v: 1, s: '1'}, {v: 1.5, s: '1,5'}, {v: 2, s: '2'}], yt: [{v: 2, s: '2'}]});
  fgraph(ctx, G2, f, 0.92, 2.32, {alpha: a, draw: prog(t, T.newton, 1.0)});
  point(ctx, gp(G2, Math.SQRT2, 0), {alpha: a * 0.6, r: 6, color: MIST});
  // Schritte: 0 → 1 mit „legt … springt“, dann 2, 3
  const at = [T.newton + 1.0, T.vonDort + 0.6, T.fuerX + 3.0];
  for (let k = 0; k < 3; k++) {
    const x0 = NEWTON[k];
    const x1 = NEWTON[k + 1];
    const ak = a * prog(t, at[k], 0.4);
    if (ak <= 0.005) continue;
    linePx(ctx, gp(G2, x0, 0), gp(G2, x0, f(x0)), {color: MIST, alpha: ak * 0.7, width: 2, dash: [6, 6]});
    point(ctx, gp(G2, x0, f(x0)), {alpha: ak, r: 8, color: SKY});
    const d = prog(t, at[k] + 0.3, 1.0);
    const xe = x0 + (x1 - x0) * d;
    linePx(ctx, gp(G2, x0, f(x0)), gp(G2, xe, f(x0) + 2 * x0 * (xe - x0)), {color: LAV, alpha: ak, width: 3.5});
    point(ctx, gp(G2, x1, 0), {alpha: ak * prog(t, at[k] + 1.3, 0.3), r: 8, color: YEL, glow: bump(t, at[k] + 1.3, 1.2)});
  }
  const rows = ['x₀ = 2', 'x₁ = 1,5', 'x₂ = 1,41667', 'x₃ = 1,414216'];
  const rt = [T.newton + 0.6, T.fuerX + 0.6, T.fuerX + 3.0, T.fuerX + 6.0];
  rows.forEach((r, i) => label(ctx, [1050, 220 + 44 * i], r, {size: 28, color: YEL, alpha: a * prog(t, rt[i], 0.4), weight: 800, mono: true, align: 'left'}));
  label(ctx, [1050, 220 + 44 * 4 + 10], '√2 = 1,414214', {size: 24, color: MIST, alpha: a * prog(t, T.heron, 0.4), weight: 700, mono: true, align: 'left'});
  chip(ctx, [1500, 960], 'fast waagerechte Tangente → weit hinaus', KOR, {alpha: a * prog(t, T.vorsicht, 0.5), size: 26});
};

/* ---------- Akt 3 und 4: L'Hospital ---------- */
const G3 = gfAt([1300, 640], 0, 0, 300, 300);
const phaseHospital = (ctx: Ctx, t: number) => {
  const a = prog(t, T.dritte - 0.1, 0.6) * (1 - prog(t, T.schluss + 0.4, 0.6) * 0.6);
  if (a <= 0.005) return;
  const q = prog(t, T.beiX, 0.8);
  axes(ctx, G3, [-1.3, 1.85], [-1.2, 1.4], {alpha: a, xt: [-1, 1], yt: [1]});
  const aA = a * (1 - q);
  fgraph(ctx, G3, Math.sin, -1.3, 1.8, {alpha: aA, color: SKY});
  fgraph(ctx, G3, (x) => x, -1.2, 1.4, {alpha: aA, color: LAV, width: 3.5, N: 4});
  label(ctx, gp(G3, 1.62, 1.12), 'sin x', {size: 26, color: SKY, alpha: aA, weight: 800, mono: true});
  label(ctx, gp(G3, 1.2, 1.32), 'x', {size: 26, color: LAV, alpha: aA, weight: 800, mono: true});
  point(ctx, gp(G3, 0, 0), {alpha: aA, r: 9, color: YEL});
  const aL = aA * prog(t, T.lupe2, 0.6);
  const c: XY = [1690, 340];
  const GZ = gfAt(c, 0, 0, 3000, 3000);
  lens(ctx, c, 150, {alpha: aL, from: gp(G3, 0, 0)}, () => {
    fgraph(ctx, GZ, (x) => x, -0.06, 0.06, {alpha: 1, color: LAV, width: 6, N: 4});
    fgraph(ctx, GZ, Math.sin, -0.06, 0.06, {alpha: 1, color: SKY, width: 3, N: 20});
  });
  label(ctx, [c[0], c[1] + 185], 'zwei Geraden, Steigung 1 und 1', {size: 24, color: MIST, alpha: aL, weight: 800});
  chip(ctx, [1300, 960], 'Quotient ≈ Verhältnis der Steigungen', YEL, {alpha: aA * prog(t, T.quot, 0.5), size: 26});
  // Falle
  const aB = a * q;
  fgraph(ctx, G3, (x) => x + 1, -1.3, 0.4, {alpha: aB, color: SKY, width: 4, N: 4});
  fgraph(ctx, G3, (x) => x + 2, -1.3, -0.6, {alpha: aB, color: LAV, width: 4, N: 4});
  point(ctx, gp(G3, 0, 1), {alpha: aB, r: 9, color: SKY});
  label(ctx, gp(G3, 0.62, 1.32), 'x + 1', {size: 26, color: SKY, alpha: aB, weight: 800, mono: true});
  label(ctx, gp(G3, -0.95, 1.32), 'x + 2', {size: 26, color: LAV, alpha: aB, weight: 800, mono: true});
  label(ctx, [1660, 420], 'bei 0: 1/2', {size: 34, color: YEL, alpha: aB * prog(t, T.beiX + 1.6, 0.5), weight: 800, mono: true});
  label(ctx, [1660, 520], 'abgeleitet: 1/1 = 1', {size: 30, color: KOR, alpha: aB * prog(t, T.trotz, 0.5), weight: 800, mono: true});
  cross(ctx, [1840, 520], 30, KOR, aB * prog(t, T.trotz + 1.4, 0.4));
  chip(ctx, [1300, 960], 'gehen nicht durch 0: kein 0/0', KOR, {alpha: aB * prog(t, T.falsch, 0.5), size: 26});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseLin(ctx, t);
  phaseNewton(ctx, t);
  phaseHospital(ctx, t);
};
