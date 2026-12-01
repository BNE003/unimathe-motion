// KZ-V6: Jedes Polynom zerfällt. Die schwebende Parabel und ihr Spiegelpaar −1 ± 2i, ein wachsender Kreis und sein
// Bild unter p(z) = z³ + z² + 3z − 5 (Umlaufzahl 0, 1, 3), Abspalten der Nullstelle 1 und die Vierteldrehung aus
// „Eigenwerte“ mit dem Eigenwert i.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, prog} from '../ds/motion';
import {label, linePx, XY} from '../img/kitSet';
import {chip} from '../igr/kitGroup';
import {dotPx} from '../ilg/kitLogic';
import {C, cabs, carg, CHALK, circleImage, GF, gaxes, gp, graph, KOR, LAV, life2, MINT, mirrorAxis, MIST, mul, polar, polyEval, sm, SKY, winding, YEL, zarrow, zaxes, zcircle, zdot, zgrid, zp, ZP, zpath} from '../ikz/kitComplex';
import {PC, ZEROS} from './math';
import {T} from './timeline';

export const C6: XY = [1330, 560];
const CX = 1330;

/* ---------- Akt 1 und 2: die schwebende Parabel, das Spiegelpaar ---------- */
const G1: GF = {o: [1440, 820], ux: 115, uy: 48};
const P1: ZP = {o: [1400, 600], u: 125};
const phaseParabola = (ctx: Ctx, t: number) => {
  const a = prog(t, T.parabel - 0.3, 0.6) * (1 - prog(t, T.frage - 0.3, 0.5));
  if (a <= 0.005) return;
  const aG = a * (1 - prog(t, T.komplex + 1.2, 0.8));
  gaxes(ctx, G1, [-4, 2.2], [-1, 12.5], {alpha: aG, xt: [-3, -2, -1, 1], yt: [4, 8]});
  graph(ctx, G1, (x) => x * x + 2 * x + 5, -3.6, 1.6, {alpha: aG, color: SKY, width: 5, draw: prog(t, T.parabel, 1.4)});
  label(ctx, gp(G1, -1, 12), 'y = x² + 2x + 5', {size: 30, color: SKY, alpha: aG * prog(t, T.parabel + 1.0, 0.5), weight: 800, mono: true});
  chip(ctx, [CX + 100, 900], 'keine reelle Nullstelle', KOR, {alpha: aG * prog(t, T.keine, 0.5), size: 28});
  label(ctx, [CX, 190], 'x = −1 ± √−4', {size: 36, color: CHALK, alpha: a * prog(t, T.formel, 0.5) * (1 - prog(t, T.komplex + 1.0, 0.4)), weight: 800, mono: true});
  label(ctx, [CX, 190], 'x = −1 ± 2i', {size: 38, color: YEL, alpha: a * prog(t, T.komplex + 1.0, 0.5), weight: 800, mono: true});
  // komplexe Ebene
  const aP = a * prog(t, T.komplex + 1.2, 0.8);
  const B = {x0: -3, x1: 2, y0: -2.6, y1: 2.6};
  zgrid(ctx, P1, B, {alpha: aP});
  zaxes(ctx, P1, B, {alpha: aP, names: false});
  zdot(ctx, P1, [-1, 2], '−1 + 2i', {alpha: aP * prog(t, T.null, 0.5), color: YEL, r: 12, dx: -24, dy: -4, glow: 0.5, align: 'right'});
  zdot(ctx, P1, [-1, -2], '−1 − 2i', {alpha: aP * prog(t, T.null + 1.6, 0.5), color: YEL, r: 12, dx: -24, dy: 4, glow: 0.5, align: 'right'});
  const aM = aP * prog(t, T.beiden, 0.5);
  mirrorAxis(ctx, P1, -3, 2.3, aM);
  zpath(ctx, P1, [[-1, 2], [-1, -2]], {alpha: aM, color: MINT, width: 2.5, dash: [8, 8]});
  chip(ctx, [CX, 990], 'reelle Koeffizienten: mit z ist auch das Spiegelbild Nullstelle', MINT, {alpha: aP * prog(t, T.hat, 0.5), size: 26});
};

/* ---------- Akt 3 und 4: der wachsende Kreis ---------- */
const PL: ZP = {o: [1060, 600], u: 92};
const RO: XY = [1650, 600];
const comp = (w: C): XY => {
  const r = cabs(w);
  const s = (230 * r) / (r + 4);
  const th = carg(w);
  return [RO[0] + s * Math.cos(th), RO[1] - s * Math.sin(th)];
};
const radiusAt = (t: number) => {
  let R = 0.3;
  R += (3 - 0.3) * sm(clamp((t - (T.gross - 0.4)) / 1.2)) * (1 - sm(clamp((t - T.laesst) / 1.0)));
  R += (1 - 0.3) * sm(clamp((t - (T.laesst + 1.0)) / (T.moment + 0.6 - T.laesst - 1.0)));
  R += (3 - 1) * sm(clamp((t - (T.dort + 2.2)) / (T.abspalt - 0.6 - T.dort - 2.2)));
  return R;
};
const phaseCircle = (ctx: Ctx, t: number) => {
  const a = prog(t, T.nimm - 0.3, 0.6) * (1 - prog(t, T.erinnerst - 0.3, 0.5));
  if (a <= 0.005) return;
  const R = radiusAt(t);
  const B = {x0: -3.2, x1: 3.2, y0: -3.2, y1: 3.2};
  zgrid(ctx, PL, B, {alpha: a * 0.7});
  zaxes(ctx, PL, B, {alpha: a, names: false, ticks: false});
  label(ctx, [PL.o[0], 175], 'z läuft auf einem Kreis', {size: 28, color: SKY, alpha: a * prog(t, T.lass, 0.5), weight: 800});
  label(ctx, [RO[0], 175], 'Bild p(z), gestaucht', {size: 28, color: YEL, alpha: a * prog(t, T.lass, 0.5), weight: 800});
  label(ctx, [CX, 1000], 'p(z) = z³ + z² + 3z − 5', {size: 30, color: CHALK, alpha: a * prog(t, T.nimm, 0.5) * (1 - prog(t, T.abspalt, 0.5)), weight: 800, mono: true});
  const aRun = a * prog(t, T.lass, 0.5) * (1 - prog(t, T.abspalt - 0.2, 0.5));
  // rechte Ebene: Achsen und die Null
  linePx(ctx, [RO[0] - 240, RO[1]], [RO[0] + 240, RO[1]], {color: SKY, alpha: aRun * 0.6, width: 2});
  linePx(ctx, [RO[0], RO[1] - 240], [RO[0], RO[1] + 240], {color: LAV, alpha: aRun * 0.6, width: 2});
  const hit = bump(t, T.moment + 0.6, 2.4) + bump(t, T.dort + 3.2, 1.2);
  dotPx(ctx, RO, 11, hit > 0.05 ? YEL : CHALK, aRun, hit);
  label(ctx, [RO[0] + 20, RO[1] + 24], '0', {size: 24, color: CHALK, alpha: aRun, weight: 800, mono: true, align: 'left'});
  dotPx(ctx, comp([-5, 0]), 6, MIST, aRun * 0.8);
  label(ctx, [comp([-5, 0])[0], comp([-5, 0])[1] + 26], '−5', {size: 22, color: MIST, alpha: aRun, weight: 700, mono: true});
  // Kreis und Bildkurve
  zcircle(ctx, PL, R, {alpha: aRun, color: SKY, width: 3.5});
  const img = circleImage(PC, R, 540);
  const pts = img.map(comp);
  ctx.globalAlpha = aRun;
  ctx.strokeStyle = YEL;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  ctx.stroke();
  ctx.globalAlpha = 1;
  const th = (t - T.lass) * 1.3;
  const z = polar(R, th);
  zdot(ctx, PL, z, '', {alpha: aRun, color: SKY, r: 9});
  dotPx(ctx, comp(polyEval(PC, z)), 9, YEL, aRun);
  const n = winding(img);
  label(ctx, [RO[0], 900], `Umrundungen der 0:  ${n}`, {size: 30, color: n ? YEL : CHALK, alpha: aRun, weight: 800, mono: true});
  label(ctx, [PL.o[0], 900], `Radius ${R.toFixed(2).replace('.', ',')}`, {size: 26, color: SKY, alpha: aRun, weight: 800, mono: true});
  // die Nullstelle bei z = 1
  zdot(ctx, PL, [1, 0], 'p(1) = 0', {alpha: a * prog(t, T.dort, 0.5), color: YEL, r: 12, dx: 30, dy: -34, glow: bump(t, T.dort + 0.4, 1.8), align: 'left'});
  // Abspalten: alle drei Nullstellen
  const aZ = a * prog(t, T.uebrig + 1.6, 0.6);
  ZEROS.slice(1).forEach((w, k) => zdot(ctx, PL, w, k ? '−1 − 2i' : '−1 + 2i', {alpha: aZ, color: YEL, r: 12, dx: 0, dy: k ? 36 : -34, glow: 0.5}));
  chip(ctx, [RO[0], 600], 'Grad 3: drei Nullstellen', YEL, {alpha: a * prog(t, T.zerfaellt, 0.5), size: 30});
};

/* ---------- Akt 5: die Vierteldrehung hat den Eigenwert i ---------- */
const P6: ZP = {o: [1330, 640], u: 230};
const phaseEigen = (ctx: Ctx, t: number) => {
  const a = prog(t, T.erinnerst - 0.3, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  zaxes(ctx, P6, {x0: -1.4, x1: 1.4, y0: -1.3, y1: 1.3}, {alpha: a * 0.7, ticks: false, names: false});
  zcircle(ctx, P6, 1, {alpha: a * 0.4, color: MIST, width: 2});
  const th = 0.4 + 0.45 * (t - T.erinnerst);
  const v = polar(1, th);
  const av = mul([0, 1], v);
  zarrow(ctx, P6, v, {alpha: a, color: CHALK, width: 5});
  zarrow(ctx, P6, av, {alpha: a, color: LAV, width: 5});
  label(ctx, zp(P6, polar(1.16, th)), 'v', {size: 30, color: CHALK, alpha: a, weight: 800, mono: true});
  label(ctx, zp(P6, polar(1.16, th + Math.PI / 2)), 'Rv', {size: 30, color: LAV, alpha: a, weight: 800, mono: true});
  const s = 0.14;
  zpath(ctx, P6, [polar(s, th), add2(polar(s, th), polar(s, th + Math.PI / 2)), polar(s, th + Math.PI / 2)], {alpha: a, color: MIST, width: 2.5});
  label(ctx, [CX, 190], 'Rv steht immer senkrecht auf v', {size: 30, color: CHALK, alpha: a * prog(t, T.hatte, 0.5) * (1 - prog(t, T.inC, 0.4)), weight: 800});
  label(ctx, [CX, 190], 'Rv = i · v:  Eigenwert i', {size: 36, color: YEL, alpha: a * prog(t, T.inC, 0.5), weight: 800, mono: true});
  chip(ctx, [CX, 1000], 'der Eigenwert i ist die Vierteldrehung selbst', LAV, {alpha: a * prog(t, T.eigen, 0.5), size: 28});
};
const add2 = (p: C, q: C): C => [p[0] + q[0], p[1] + q[1]];

export const drawScene = (ctx: Ctx, t: number) => {
  phaseParabola(ctx, t);
  phaseCircle(ctx, t);
  phaseEigen(ctx, t);
};
