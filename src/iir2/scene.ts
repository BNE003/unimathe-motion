// IR-V2: Fläche mit Vorzeichen. Ein Aufzug fährt mit v = sin t hoch und wieder runter: Das Integral ist die Verschiebung
// (2, −2, zusammen 0), der Betrag die gefahrene Strecke 4. Das Aquarium: Die Fläche unter einem Sinusbogen setzt sich
// zum Rechteck der Höhe 2/π. Abschätzung von ∫₀¹ e^(−x²) zwischen 0,37 und 1.
import {Ctx, rgba} from '../ds/canvas3d/draw';
import {bump, life, prog} from '../ds/motion';
import {chip} from '../igr/kitGroup';
import {label, linePx, XY} from '../img/kitSet';
import {area, axes, CHALK, fgraph, fmt, gfAt, gp, LAV, lerpN, meter, MINT, MIST, point, rectW, SKY, strips, YEL} from '../iir/kitIntegral';
import {gauss, MEAN, XM} from './math';
import {T} from './timeline';

export const C1: XY = [1380, 600];
const P = Math.PI;

/* ---------- Akt 1: der Aufzug ---------- */
const G = gfAt([1460, 600], P, 0, 118, 160);
const SHAFT = 905;
const car = (ctx: Ctx, s: number, alpha: number) => {
  const yb = 860;
  const y = yb - s * 250;
  linePx(ctx, [SHAFT - 44, 300], [SHAFT - 44, 900], {color: MIST, alpha: alpha * 0.6, width: 2.5});
  linePx(ctx, [SHAFT + 44, 300], [SHAFT + 44, 900], {color: MIST, alpha: alpha * 0.6, width: 2.5});
  linePx(ctx, [SHAFT, 300], [SHAFT, y - 40], {color: MIST, alpha: alpha * 0.5, width: 2});
  ctx.globalAlpha = alpha;
  ctx.fillStyle = rgba('#081130', 0.95);
  ctx.strokeStyle = SKY;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(SHAFT - 34, y - 40, 68, 80, 8);
  ctx.fill();
  ctx.stroke();
  ctx.globalAlpha = 1;
  linePx(ctx, [SHAFT, y - 30], [SHAFT, y + 30], {color: SKY, alpha: alpha * 0.6, width: 2});
  label(ctx, [SHAFT, 925], 'bottom', {size: 20, color: MIST, alpha, weight: 700});
};
const phaseLift = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.mittel - 0.3, 0.6));
  if (a <= 0.005) return;
  axes(ctx, G, [0, 2 * P + 0.5], [-1.25, 1.3], {alpha: a, xt: [{v: P, s: 'π'}, {v: 2 * P, s: '2π'}], yt: [1, -1], xName: 't', yName: 'v'});
  // Vorschau-Fahrt, dann die Integral-Fahrt
  const pre = 2 * P * prog(t, T.auf + 0.4, T.unter - T.auf - 0.6, (x) => x);
  const tau = P * prog(t, T.von, T.vonpi - T.von, (x) => x) + P * prog(t, T.vonpi, T.ganze - T.vonpi + 0.3, (x) => x);
  const live = t >= T.von;
  const tt = live ? tau : pre;
  const flip = prog(t, T.gefahren, 1.6);
  const fl = (x: number) => (x <= P ? Math.sin(x) : lerpN(Math.sin(x), -Math.sin(x), flip));
  // Streifen, dann Fläche
  strips(ctx, G, Math.sin, 0, 2 * P, 16, {alpha: a * life(t, T.unter, T.von + 0.6, 0.6, 0.6), mode: 'm'});
  area(ctx, G, fl, 0, live ? tau : 0, {alpha: a, fill: 0.36});
  fgraph(ctx, G, Math.sin, 0, 2 * P, {alpha: a, draw: prog(t, T.auf, 1.6)});
  if (flip > 0.01) fgraph(ctx, G, (x) => -Math.sin(x), P, 2 * P, {alpha: a * flip * 0.6, color: MINT, width: 3, dash: [8, 7]});
  // Cursor
  const aC = a * prog(t, T.auf + 0.4, 0.4) * (1 - prog(t, T.wer, 0.5));
  linePx(ctx, gp(G, tt, -1.15), gp(G, tt, 1.15), {color: YEL, alpha: aC * 0.7, width: 2.5});
  point(ctx, gp(G, tt, Math.sin(tt)), {alpha: aC, r: 8});
  car(ctx, 1 - Math.cos(tt), a);
  label(ctx, gp(G, P / 2, 0.42), '+2', {size: 34, color: MINT, alpha: a * prog(t, T.von + 1.2, 0.5), weight: 800, mono: true});
  label(ctx, gp(G, 1.5 * P, -0.42), '−2', {size: 34, color: LAV, alpha: a * prog(t, T.vonpi + 1.2, 0.5) * (1 - flip), weight: 800, mono: true});
  label(ctx, gp(G, 1.5 * P, 0.42), '+2', {size: 34, color: MINT, alpha: a * flip, weight: 800, mono: true});
  const I = live ? 1 - Math.cos(tau) : 0;
  meter(ctx, [1250, 250], 'integral', fmt(Math.abs(I) < 0.005 ? 0 : I, 2), {alpha: a * prog(t, T.von, 0.5), w: 240, size: 36, glow: bump(t, T.ganze, 1.0)});
  meter(ctx, [1560, 250], 'travelled', '4', {alpha: a * prog(t, T.gefahren + 0.8, 0.5), color: MINT, w: 240, size: 36});
  const aW = a * prog(t, T.wer, 0.6);
  [0, P, 2 * P].forEach((x, i) => point(ctx, gp(G, x, 0), {alpha: aW * prog(t, T.wer + 1.0 + 0.3 * i, 0.4), r: 10, color: YEL, glow: bump(t, T.wer + 1.0 + 0.3 * i, 0.8)}));
  chip(ctx, [1440, 950], 'zeros  →  piece by piece  →  absolute values', YEL, {alpha: aW * prog(t, T.wer + 2.0, 0.5), size: 26});
};

/* ---------- Akt 2: das Aquarium ---------- */
const G2 = gfAt([1400, 660], P / 2, 0.5, 220, 330);
const phaseTank = (ctx: Ctx, t: number) => {
  const a = prog(t, T.mittel, 0.7) * (1 - prog(t, T.dass - 0.3, 0.6));
  if (a <= 0.005) return;
  axes(ctx, G2, [-0.2, P + 0.5], [0, 1.25], {alpha: a * 0.8, xt: [{v: P, s: 'π'}], yt: [1], xAt: -0.2});
  const k = prog(t, T.setz, 4.2);
  const water = (x: number) => lerpN(Math.sin(x), MEAN, k);
  area(ctx, G2, water, 0, P, {alpha: a * prog(t, T.stell, 0.8), fill: 0.4});
  fgraph(ctx, G2, water, 0, P, {alpha: a * prog(t, T.stell, 0.8) * k, color: MINT, width: 3});
  // Wände
  const aW = a * prog(t, T.stell, 0.6);
  linePx(ctx, gp(G2, 0, 0), gp(G2, 0, 1.12), {color: CHALK, alpha: aW, width: 4});
  linePx(ctx, gp(G2, P, 0), gp(G2, P, 1.12), {color: CHALK, alpha: aW, width: 4});
  linePx(ctx, gp(G2, 0, 0), gp(G2, P, 0), {color: CHALK, alpha: aW, width: 4});
  fgraph(ctx, G2, Math.sin, 0, P, {alpha: a, draw: prog(t, T.mittel, 1.2)});
  const aM = a * prog(t, T.hoehe, 0.6);
  linePx(ctx, gp(G2, -0.1, MEAN), gp(G2, P + 0.15, MEAN), {color: YEL, alpha: aM, width: 3, dash: [12, 9]});
  label(ctx, gp(G2, P - 0.08, MEAN + 0.09), '2/π ≈ 0.64', {size: 30, color: YEL, alpha: aM, weight: 800, mono: true, align: 'right'});
  label(ctx, gp(G2, P / 2, 0.3), 'area 2', {size: 30, color: MINT, alpha: a * prog(t, T.berg + 2.0, 0.6), weight: 800});
  const aS = a * prog(t, T.stetig, 0.6);
  [XM, P - XM].forEach((x) => point(ctx, gp(G2, x, MEAN), {alpha: aS, r: 11, glow: bump(t, T.stetig + 0.6, 1.2)}));
};

/* ---------- Akt 3: Abschätzung ---------- */
const G3 = gfAt([1380, 650], 0.5, 0.5, 620, 400);
const phaseEst = (ctx: Ctx, t: number) => {
  const a = prog(t, T.dass, 0.7) * (1 - prog(t, T.schluss - 0.2, 0.6) * 0.6);
  if (a <= 0.005) return;
  axes(ctx, G3, [0, 1.3], [0, 1.22], {alpha: a, xt: [1], yt: [1]});
  const aL = a * prog(t, T.liegt + 2.0, 0.6);
  rectW(ctx, G3, 0, 1, 0, 1, {alpha: aL, color: LAV, fill: 0.08, stroke: 0.9, width: 3, dash: [10, 8]});
  rectW(ctx, G3, 0, 1, 0, Math.exp(-1), {alpha: aL * prog(t, T.liegt + 3.0, 0.6), color: LAV, fill: 0.22, stroke: 0.9, width: 3});
  area(ctx, G3, gauss, 0, 1, {alpha: a * prog(t, T.also, 0.8), fill: 0.38});
  fgraph(ctx, G3, gauss, 0, 1.25, {alpha: a, draw: prog(t, T.liegt - 0.4, 1.2)});
  label(ctx, gp(G3, 1.17, 0.95), 'e^(−x²)', {size: 28, color: SKY, alpha: a * prog(t, T.liegt, 0.6), weight: 800, mono: true});
  label(ctx, [gp(G3, 1, 0)[0] + 20, gp(G3, 0, Math.exp(-1))[1]], '0.37', {size: 28, color: LAV, alpha: aL * prog(t, T.liegt + 3.0, 0.6), weight: 800, mono: true, align: 'left'});
  meter(ctx, [1380, 270], 'integral', '≈ 0.747', {alpha: a * prog(t, T.ausr, 0.6), w: 260, size: 36});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseLift(ctx, t);
  phaseTank(ctx, t);
  phaseEst(ctx, t);
};
