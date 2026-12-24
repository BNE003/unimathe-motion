// DR-V3: Die Ableitung lesen. Ein Steigungsmesser fährt über x³ − 3x und zeichnet darunter f′, Vorzeichen und
// Extrema, die Falle x³, die zweite Ableitung als Lenkrad (Rechtskurve, Linkskurve, Wendepunkt) und die Falle x⁴.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {chip} from '../igr/kitGroup';
import {label, linePx, XY} from '../img/kitSet';
import {axes, CHALK, fgraph, fmt, GF, gp, KOR, LAV, lerpN, MINT, point, SKY, YEL} from '../igw/kitLimits';
import {f, f1, f2} from './math';
import {T} from './timeline';

export const C1: XY = [1380, 560];
const GF0: GF = {o: [1380, 360], ux: 200, uy: 60};
const GD: GF = {o: [1380, 830], ux: 200, uy: 38};
const YR: [number, number] = [-3.3, 3.3];
const YD: [number, number] = [-3.6, 4.6];

const tangent = (ctx: Ctx, g: (x: number) => number, s: number, x: number, alpha: number) => {
  const d = 0.38 / Math.sqrt(1 + (s * GF0.uy / GF0.ux) ** 2);
  linePx(ctx, gp(GF0, x - d, g(x) - s * d), gp(GF0, x + d, g(x) + s * d), {color: LAV, alpha, width: 4});
};

/* ---------- Akt 1: Steigungsmesser, Extrema, Falle x³ ---------- */
const phaseRead = (ctx: Ctx, t: number) => {
  const a = prog(t, T.fahr - 0.2, 0.6) * (1 - prog(t, T.zweite - 0.3, 0.5));
  if (a <= 0.005) return;
  const k3 = prog(t, T.x3 - 0.2, 0.8);
  const g = (x: number) => lerpN(f(x), x ** 3, k3);
  const g1 = (x: number) => lerpN(f1(x), 3 * x * x, k3);
  axes(ctx, GF0, [-2.3, 2.35], [-3.4, 3.5], {alpha: a, xt: [-1, 1], yt: [2, -2], yName: 'f', size: 20});
  axes(ctx, GD, [-2.3, 2.35], [-3.6, 4.8], {alpha: a * prog(t, T.links, 0.5), xt: [-1, 1], yt: [-3, 3], yName: 'f′', size: 20});
  fgraph(ctx, GF0, g, -2.25, 2.25, {alpha: a, yr: YR});
  // Steigungsmesser
  const xm = lerpN(-2.0, 2.0, prog(t, T.fahr + 0.8, T.traegt - T.fahr + 1.0));
  const aM = a * prog(t, T.fahr + 0.6, 0.5) * (1 - prog(t, T.wo, 0.5));
  tangent(ctx, g, g1(xm), xm, aM);
  point(ctx, gp(GF0, xm, g(xm)), {alpha: aM, r: 9, color: YEL});
  label(ctx, [gp(GF0, xm, 0)[0], Math.max(180, gp(GF0, xm, g(xm))[1] - 44)], fmt(g1(xm), 1), {size: 28, color: YEL, alpha: aM, weight: 800, mono: true});
  const dr = (xm + 2.25) / 4.5;
  fgraph(ctx, GD, g1, -2.25, 2.25, {alpha: a * prog(t, T.links, 0.5), color: MINT, yr: YD, draw: Math.max(dr, prog(t, T.traegt + 1.5, 0.5))});
  if (g1(xm) < YD[1]) point(ctx, gp(GD, xm, g1(xm)), {alpha: aM, r: 8, color: YEL});
  label(ctx, gp(GD, 1.85, 3.9), k3 > 0.5 ? 'f′ = 3x²' : 'f′ = 3x² − 3', {size: 26, color: MINT, alpha: a * prog(t, T.traegt, 0.5), weight: 800, mono: true, align: 'right'});
  // Vorzeichen
  const aV = a * prog(t, T.wo, 0.5) * (1 - k3);
  [[-1.75, '+', MINT, 'rises'], [0, '−', KOR, 'falls'], [1.75, '+', MINT, 'rises']].forEach(([x, s, c, w]) => {
    label(ctx, gp(GD, x as number, -2.6), s as string, {size: 40, color: c as string, alpha: aV, weight: 800, mono: true});
    label(ctx, gp(GF0, x as number, -3.0), w as string, {size: 24, color: c as string, alpha: aV, weight: 800});
  });
  // Extrema
  const aH = a * prog(t, T.mEins + 1.0, 0.5) * (1 - k3);
  point(ctx, gp(GF0, -1, 2), {alpha: aH, r: 11, color: YEL, glow: bump(t, T.mEins + 1.2, 1.4)});
  label(ctx, [gp(GF0, -1, 2)[0], gp(GF0, -1, 2)[1] - 32], 'max', {size: 28, color: YEL, alpha: aH, weight: 800});
  const aT = a * prog(t, T.tief, 0.5) * (1 - k3);
  point(ctx, gp(GF0, 1, -2), {alpha: aT, r: 11, color: YEL, glow: bump(t, T.tief + 0.2, 1.4)});
  label(ctx, [gp(GF0, 1, -2)[0], gp(GF0, 1, -2)[1] + 34], 'min', {size: 28, color: YEL, alpha: aT, weight: 800});
  [-1, 1].forEach((x) => point(ctx, gp(GD, x, 0), {alpha: aH, r: 8, color: YEL}));
  // Falle x³
  const aX = a * k3;
  tangent(ctx, g, 0, 0, aX * prog(t, T.x3 + 1.0, 0.5));
  point(ctx, gp(GF0, 0, 0), {alpha: aX, r: 10, color: KOR});
  point(ctx, gp(GD, 0, 0), {alpha: aX * prog(t, T.abl3, 0.5), r: 9, color: KOR, glow: bump(t, T.abl3 + 1.0, 1.4)});
  label(ctx, gp(GF0, 0.95, 2.6), 'x³', {size: 30, color: SKY, alpha: aX, weight: 800, mono: true});
  chip(ctx, [1650, 600], 'no sign change, no extremum', KOR, {alpha: a * prog(t, T.ohne, 0.5), size: 24});
};

/* ---------- Akt 2 und 3: das Lenkrad, x⁴ ---------- */
const phaseBend = (ctx: Ctx, t: number) => {
  const a = prog(t, T.zweite - 0.1, 0.6) * (1 - prog(t, T.schluss + 0.4, 0.6) * 0.6);
  if (a <= 0.005) return;
  const k4 = prog(t, T.x4 - 0.2, 0.8);
  const g = (x: number) => lerpN(f(x), x ** 4, k4);
  const g2 = (x: number) => lerpN(f2(x), 12 * x * x, k4);
  axes(ctx, GF0, [-2.3, 2.35], [-3.4, 3.5], {alpha: a, xt: [-1, 1], yt: [2, -2], yName: 'f', size: 20});
  axes(ctx, GD, [-2.3, 2.35], [-3.6, 4.8], {alpha: a, xt: [-1, 1], yt: [-3, 3], yName: 'f″', size: 20});
  // Bereiche
  const aR = a * prog(t, T.neg, 0.5) * (1 - k4);
  const tint = (x0: number, x1: number, c: string, al: number) => {
    const p = gp(GF0, x0, 3.3);
    const q = gp(GF0, x1, -3.3);
    ctx.globalAlpha = al * 0.08;
    ctx.fillStyle = c;
    ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]);
    ctx.globalAlpha = 1;
  };
  tint(-2.25, 0, KOR, aR);
  tint(0, 2.25, MINT, a * prog(t, T.pos, 0.5) * (1 - k4));
  label(ctx, gp(GF0, -1.15, -2.9), 'right-hand bend (roof)', {size: 24, color: KOR, alpha: aR, weight: 800});
  label(ctx, gp(GF0, 1.15, 2.9), 'left-hand bend (bowl)', {size: 24, color: MINT, alpha: a * prog(t, T.pos, 0.5) * (1 - k4), weight: 800});
  fgraph(ctx, GF0, g, -2.25, 2.25, {alpha: a, yr: YR});
  fgraph(ctx, GD, g2, -2.25, 2.25, {alpha: a * prog(t, T.zweite + 0.6, 0.6), color: LAV, yr: YD});
  label(ctx, gp(GD, 1.85, 3.9), k4 > 0.5 ? 'f″ = 12x²' : 'f″ = 6x', {size: 26, color: LAV, alpha: a * prog(t, T.zweite + 0.6, 0.5), weight: 800, mono: true, align: 'right'});
  // Fahrrad mit Lenkrad
  const xb = lerpN(-1.9, 1.9, prog(t, T.fahrrad + 1.0, T.urspr - T.fahrrad + 1.0));
  const aB = a * prog(t, T.fahrrad, 0.5) * (1 - prog(t, T.x4 - 0.4, 0.4));
  const p = gp(GF0, xb, g(xb));
  point(ctx, p, {alpha: aB, r: 10, color: YEL});
  const c: XY = [p[0], p[1] - 70];
  const turn = Math.max(-1, Math.min(1, g2(xb) / 6));
  ctx.globalAlpha = aB;
  ctx.strokeStyle = CHALK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(c[0], c[1], 22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
  const ang = -Math.PI / 2 - turn * 0.9;
  linePx(ctx, c, [c[0] + 22 * Math.cos(ang), c[1] + 22 * Math.sin(ang)], {color: YEL, alpha: aB, width: 4});
  label(ctx, [c[0], c[1] - 40], Math.abs(g2(xb)) < 0.6 ? 'straight ahead' : g2(xb) > 0 ? 'left' : 'right', {size: 22, color: YEL, alpha: aB, weight: 800});
  if (g2(xb) < YD[1] && g2(xb) > YD[0]) point(ctx, gp(GD, xb, g2(xb)), {alpha: aB, r: 8, color: YEL});
  // Wendepunkt
  const aW = a * prog(t, T.urspr + 1.4, 0.5) * (1 - k4);
  point(ctx, gp(GF0, 0, 0), {alpha: aW, r: 11, color: YEL, glow: bump(t, T.urspr + 1.6, 1.6)});
  label(ctx, [gp(GF0, 0, 0)[0] + 20, gp(GF0, 0, 0)[1] + 32], 'inflection point', {size: 24, color: YEL, alpha: aW, weight: 800, align: 'left'});
  // x⁴
  const aX = a * k4;
  point(ctx, gp(GD, 0, 0), {alpha: aX, r: 9, color: KOR, glow: bump(t, T.x4 + 1.4, 1.4)});
  label(ctx, gp(GF0, 1.1, 2.6), 'x⁴', {size: 30, color: SKY, alpha: aX, weight: 800, mono: true});
  chip(ctx, [1650, 600], 'f″(0) = 0, but no inflection point', KOR, {alpha: aX * prog(t, T.x4 + 2.0, 0.5), size: 24});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseRead(ctx, t);
  phaseBend(ctx, t);
};
