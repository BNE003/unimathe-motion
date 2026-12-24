// KZ-V5: Wurzeln im Kreis. Die Spirale (1 + i)^k bis 16, die Lösungen von z³ = 1 als Dreieck, n-Ecke, z³ = 8i und
// Bombellis Rechnung zu Ende: drei Kubikwurzeln von 2 + 11i, ihre Spiegelbilder und die drei Paarsummen.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {label, XY} from '../img/kitSet';
import {chip} from '../igr/kitGroup';
import {dotPx} from '../ilg/kitLogic';
import {add, CHALK, DEG, GF, gp, graph, LAV, life2, MINT, MIST, polar, SKY, YEL, zarc, zarrow, zaxes, zcircle, zdot, zgrid, zp, ZP, zpath} from '../ikz/kitComplex';
import {f3, line} from '../ikz1/math';
import {CUBE, CUBEBAR, R8I, ROOTS, SPIRAL, unity} from './math';
import {lerp2} from '../iko/kitField';
import {T} from './timeline';

export const C5: XY = [1330, 560];
const CX = 1330;

/* ---------- Akt 1: die Spirale ---------- */
const phaseSpiral = (ctx: Ctx, t: number) => {
  const a = prog(t, T.multi - 0.3, 0.6) * (1 - prog(t, T.rueck - 0.3, 0.5));
  if (a <= 0.005) return;
  const z = prog(t, T.k3, 3.0);
  const P: ZP = {o: lerp2([1330, 640], [1080, 400], z), u: 150 + (44 - 150) * z};
  const B = {x0: -5, x1: 16.5, y0: -8.6, y1: 2.6};
  ctx.save();
  ctx.beginPath();
  ctx.rect(800, 140, 1080, 860);
  ctx.clip();
  zgrid(ctx, P, B, {alpha: a * 0.8, step: z > 0.5 ? 2 : 1});
  zaxes(ctx, P, B, {alpha: a, names: false, ticks: false});
  const times = [T.nimm, T.nimm, T.k2, T.k3, T.k4, T.weiter + 0.4, T.weiter + 0.9, T.weiter + 1.4, T.weiter + 1.9];
  const shown = times.map((tt) => prog(t, tt, 0.5));
  for (let k = 1; k <= 8; k++) {
    const s = shown[k];
    if (s <= 0.005) continue;
    zarrow(ctx, P, SPIRAL[k], {alpha: a * s * (k === 8 ? 1 : 0.55 + 0.45 * (1 - prog(t, times[k + 1] ?? 1e9, 0.5))), color: k === 8 ? YEL : CHALK, width: k === 8 ? 6 : 3.5, head: 14});
    if (k > 1) zpath(ctx, P, [SPIRAL[k - 1], SPIRAL[k]], {alpha: a * s, color: LAV, width: 3, draw: s, dash: [8, 6]});
    const nm = ['', '1 + i', '2i', '−2 + 2i', '−4', '−4 − 4i', '−8i', '8 − 8i', '16'][k];
    const off: XY = [[0, 0], [30, -24], [26, -20], [-30, -24], [-34, 0], [-40, 22], [-34, 22], [30, 26], [0, 34]][k] as XY;
    label(ctx, [zp(P, SPIRAL[k])[0] + off[0], zp(P, SPIRAL[k])[1] + off[1]], nm, {size: 24, color: k === 8 ? YEL : CHALK, alpha: a * s, weight: 800, mono: true, align: off[0] > 0 ? 'left' : off[0] < 0 ? 'right' : 'center'});
  }
  ctx.restore();
  label(ctx, [CX, 190], 'every step:  +45°,  length times √2', {size: 30, color: LAV, alpha: a * life2(t, T.jede, T.hoch8, 0.5, 0.4), weight: 800, mono: true});
  label(ctx, [CX, 190], '(1 + i)⁸ = 16', {size: 40, color: YEL, alpha: a * prog(t, T.hoch8, 0.5), weight: 800, mono: true});
  label(ctx, [CX, 940], 'length  √2⁸ = 16      angle  8 · 45° = 360°', {size: 30, color: CHALK, alpha: a * prog(t, T.ohne, 0.5), weight: 800, mono: true});
};

/* ---------- Akt 2 und 3: Einheitswurzeln ---------- */
const P2: ZP = {o: [1330, 600], u: 270};
const phaseUnity = (ctx: Ctx, t: number) => {
  const a = prog(t, T.rueck - 0.3, 0.6) * (1 - prog(t, T.auch - 0.3, 0.5));
  if (a <= 0.005) return;
  zaxes(ctx, P2, {x0: -1.35, x1: 1.35, y0: -1.35, y1: 1.35}, {alpha: a * 0.7, ticks: false, names: false});
  zcircle(ctx, P2, 1, {alpha: a * prog(t, T.laenge, 0.6), color: SKY, width: 3});
  label(ctx, [CX, 190], 'z³ = 1', {size: 40, color: CHALK, alpha: a * life2(t, T.welche, T.soGeht, 0.5, 0.4), weight: 800, mono: true});
  const tri = unity(3);
  // Nullgrad: die 1 selbst
  zdot(ctx, P2, tri[0], '1', {alpha: a * prog(t, T.null, 0.5) * (1 - prog(t, T.soGeht, 0.5)), color: YEL, dx: 34, dy: -18});
  // 120°: Zeiger verdreifacht seinen Winkel
  const r120 = prog(t, T.h120 + 1.0, 2.4);
  const a120 = a * life2(t, T.h120, T.h240, 0.5, 0.4);
  zarrow(ctx, P2, polar(1, (120 + 240 * r120) * DEG), {alpha: a120, color: LAV, width: 5});
  zarc(ctx, P2, 70, 0, (120 + 240 * r120) * DEG, {alpha: a120, color: LAV, text: `${Math.round(120 + 240 * r120)}°`, textR: 108});
  zdot(ctx, P2, tri[1], '120°', {alpha: a * prog(t, T.h120 + 0.4, 0.5) * (1 - prog(t, T.soGeht, 0.5)), color: YEL, dx: -20, dy: -34});
  // 240°: zweimal herum
  const r240 = prog(t, T.h240 + 1.0, 2.4);
  const a240 = a * life2(t, T.h240, T.drei, 0.5, 0.4);
  zarrow(ctx, P2, polar(1, (240 + 480 * r240) * DEG), {alpha: a240, color: LAV, width: 5});
  zarc(ctx, P2, 70, 0, (240 + 480 * r240) * DEG, {alpha: a240, color: LAV, text: `${Math.round(240 + 480 * r240)}°`, textR: 108});
  zdot(ctx, P2, tri[2], '240°', {alpha: a * prog(t, T.h240 + 0.4, 0.5) * (1 - prog(t, T.soGeht, 0.5)), color: YEL, dx: -20, dy: 34});
  zpath(ctx, P2, tri, {alpha: a * prog(t, T.drei, 0.5) * (1 - prog(t, T.soGeht, 0.5)), color: YEL, width: 4, closed: true, draw: prog(t, T.drei, 1.0)});
  label(ctx, [CX, 990], '−1/2 ± (√3/2) i', {size: 30, color: YEL, alpha: a * prog(t, T.drei + 1.0, 0.5) * (1 - prog(t, T.soGeht, 0.5)), weight: 800, mono: true});
  // n-Ecke
  const polys: [number, number, number][] = [
    [5, T.soGeht, T.genauN],
    [6, T.genauN, T.vier],
    [4, T.vier, T.auch + 1],
  ];
  polys.forEach(([n, at, out]) => {
    const an = a * life2(t, at, out, 0.5, 0.5);
    if (an <= 0.005) return;
    const pts = unity(n);
    zpath(ctx, P2, pts, {alpha: an, color: YEL, width: 4, closed: true, draw: prog(t, at, 1.0)});
    pts.forEach((z) => zdot(ctx, P2, z, '', {alpha: an, color: YEL, r: 9}));
    label(ctx, [CX, 190], `z${'⁰¹²³⁴⁵⁶'[n]} = 1:  ${n} solutions`, {size: 36, color: CHALK, alpha: an, weight: 800, mono: true});
    if (n === 4) ['1', 'i', '−1', '−i'].forEach((s, k) => label(ctx, zp(P2, polar(1.18, (k * Math.PI) / 2)), s, {size: 30, color: CHALK, alpha: an, weight: 800, mono: true}));
  });
};

/* ---------- Akt 4: z³ = 8i ---------- */
const P4: ZP = {o: [1330, 760], u: 58};
const phase8i = (ctx: Ctx, t: number) => {
  const a = prog(t, T.auch - 0.3, 0.6) * (1 - prog(t, T.damit - 0.3, 0.5));
  if (a <= 0.005) return;
  const B = {x0: -5, x1: 5, y0: -3, y1: 8.4};
  zgrid(ctx, P4, B, {alpha: a * 0.7});
  zaxes(ctx, P4, B, {alpha: a, names: false, ticks: false});
  zarrow(ctx, P4, [0, 8], {alpha: a * prog(t, T.z38, 0.5), color: CHALK, width: 4});
  zdot(ctx, P4, [0, 8], '8i: length 8, angle 90°', {alpha: a * prog(t, T.z38, 0.5), color: CHALK, dx: 26, dy: 0, align: 'left'});
  zcircle(ctx, P4, 2, {alpha: a * prog(t, T.laenge2, 0.5), color: SKY, width: 3, draw: prog(t, T.laenge2, 1.0)});
  label(ctx, zp(P4, [2.3, -1.6]), 'radius 2', {size: 24, color: SKY, alpha: a * prog(t, T.laenge2 + 0.6, 0.5), weight: 800, align: 'left'});
  zarc(ctx, P4, 80, 0, 30 * DEG, {alpha: a * prog(t, T.winkel + 1.2, 0.5), color: LAV, text: '30°', textR: 112, draw: prog(t, T.winkel + 1.2, 0.6)});
  const at = [T.winkel + 1.6, T.schritte + 0.8, T.schritte + 1.8];
  R8I.forEach((z, k) => {
    const s = prog(t, at[k], 0.5);
    zarrow(ctx, P4, z, {alpha: a * s, color: YEL, width: 5});
    zdot(ctx, P4, z, ['√3 + i', '−√3 + i', '−2i'][k], {alpha: a * s, color: YEL, dx: [70, -74, 50][k], dy: [-10, -10, 10][k], glow: k === 2 ? bump(t, T.eine + 0.6, 1.6) : 0});
  });
  zpath(ctx, P4, R8I, {alpha: a * prog(t, T.schritte + 2.4, 0.5), color: YEL, width: 3, closed: true, dash: [8, 6]});
  label(ctx, [CX, 190], '(−2i)³ = −8 · i³ = 8i', {size: 34, color: YEL, alpha: a * prog(t, T.tats, 0.5), weight: 800, mono: true});
};

/* ---------- Akt 5: Bombelli zu Ende ---------- */
const P5: ZP = {o: [1180, 620], u: 100};
const G5: GF = {o: [1720, 330], ux: 27, uy: 1.25};
const phaseBombelli = (ctx: Ctx, t: number) => {
  const a = prog(t, T.damit - 0.3, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  const B = {x0: -4, x1: 4.6, y0: -2.6, y1: 2.6};
  zgrid(ctx, P5, B, {alpha: a * 0.8});
  zaxes(ctx, P5, B, {alpha: a, names: false, size: 18});
  const aU = a * prog(t, T.kubik + 1.0, 0.5);
  const show = (k: number) => prog(t, T.kubik + 1.0 + k * 1.2, 0.5);
  CUBE.forEach((u, k) => {
    zarrow(ctx, P5, u, {alpha: aU * show(k), color: YEL, width: 4.5});
    zdot(ctx, P5, u, k === 0 ? '2 + i' : '', {alpha: aU * show(k), color: YEL, dx: 40, dy: -16});
  });
  zpath(ctx, P5, CUBE, {alpha: aU * show(2), color: YEL, width: 2.5, closed: true, dash: [8, 6]});
  zarc(ctx, P5, 60, Math.atan2(1, 2), Math.atan2(1, 2) + 120 * DEG, {alpha: aU * show(1) * (1 - prog(t, T.ebenso, 0.5)), text: '120°', textR: 92});
  const aB = a * prog(t, T.ebenso, 0.5);
  CUBEBAR.forEach((u) => zarrow(ctx, P5, u, {alpha: aB, color: MINT, width: 4.5}));
  zpath(ctx, P5, CUBEBAR, {alpha: aB, color: MINT, width: 2.5, closed: true, dash: [8, 6]});
  zdot(ctx, P5, CUBEBAR[0], '2 − i', {alpha: aB, color: MINT, dx: 40, dy: 16});
  // Paarsummen
  const k0 = prog(t, T.addiert + 0.6, 1.4);
  CUBE.forEach((u, k) => {
    const ub = CUBEBAR[k];
    const s = prog(t, T.addiert + 0.6 + k * 0.5, 1.2);
    zarrow(ctx, P5, add(add([0, 0], [u[0] * s, u[1] * s]), ub), {alpha: a * prog(t, T.addiert + 0.6 + k * 0.5, 0.3) * k0, color: MINT, width: 3, from: [u[0] * s, u[1] * s], dash: [6, 6]});
    const x = 2 * u[0];
    zdot(ctx, P5, [x, 0], ['4', '−2 − √3', '−2 + √3'][k], {alpha: a * prog(t, T.heraus + k * 0.9, 0.5), color: YEL, r: 12, glow: bump(t, T.genau + 0.4, 1.8), dx: 0, dy: k === 2 ? -34 : 36});
  });
  label(ctx, [CX - 140, 190], 'root + mirror image = 2 · real part', {size: 32, color: CHALK, alpha: a * prog(t, T.addiert, 0.5), weight: 800, mono: true});
  // Einschub: Graph aus V1
  const aG = a * prog(t, T.genau - 0.4, 0.6);
  if (aG > 0.005) {
    ctx.globalAlpha = aG * 0.85;
    ctx.fillStyle = '#0D1A40';
    ctx.beginPath();
    ctx.roundRect(1580, 200, 290, 260, 16);
    ctx.fill();
    ctx.globalAlpha = 1;
    graph(ctx, G5, f3, -4.6, 4.6, {alpha: aG, color: SKY, width: 3, yClip: [-82, 82]});
    graph(ctx, G5, line, -4.6, 4.6, {alpha: aG, color: LAV, width: 3});
    ROOTS.forEach((x) => dotPx(ctx, gp(G5, x, line(x)), 7, YEL, aG, 0.8));
    label(ctx, [1725, 435], 'Video 1', {size: 22, color: MIST, alpha: aG, weight: 700});
  }
  chip(ctx, [CX, 1000], 'the three intersections from video 1', YEL, {alpha: a * prog(t, T.genau, 0.5), size: 28});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseSpiral(ctx, t);
  phaseUnity(ctx, t);
  phase8i(ctx, t);
  phaseBombelli(ctx, t);
};
