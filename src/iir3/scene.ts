// IR-V3: Die wachsende Fläche. Die rechte Grenze wandert, der neue Streifen ist fast f(x)·h, also A′ = f.
// Am Kosinus: Die Flächenfunktion steigt bis π/2 auf 1 und fällt bis π auf 0, sie ist der Sinus (Tangente unten mit
// Steigung = Höhe oben). +C: drei verschobene Stammfunktionen von x² mit gleichem F(2) − F(0) = 8/3.
// e^(−x²): die Flächenfunktion existiert, eine Formel nicht.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, life, prog} from '../ds/motion';
import {label, linePx, XY} from '../img/kitSet';
import {area, axes, bound, fgraph, fmt, gfAt, gp, KOR, LAV, lerpN, meter, MIST, point, rectW, SKY, span, YEL} from '../iir/kitIntegral';
import {A1, AG, CS, F, f1, gauss} from './math';
import {T} from './timeline';

export const C1: XY = [1380, 600];
const P = Math.PI;

/* ---------- Akt 1: der neue Streifen ---------- */
const G1 = gfAt([1380, 650], 2, 1, 200, 190);
const phaseGrow = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.lies - 0.3, 0.6));
  if (a <= 0.005) return;
  axes(ctx, G1, [0, 4.3], [0, 2.4], {alpha: a, xt: [], yt: [1, 2]});
  const X = lerpN(0.4, 2.0, prog(t, T.schieb + 0.6, T.wie - T.schieb - 0.6));
  area(ctx, G1, f1, 0, X, {alpha: a * prog(t, T.schieb, 0.6), fill: 0.36});
  fgraph(ctx, G1, f1, 0, 4.1, {alpha: a, draw: prog(t, T.reveal, 1.4)});
  label(ctx, gp(G1, 4.15, f1(4.1) + 0.15), 'f', {size: 32, color: SKY, alpha: a, weight: 800, italic: true});
  const h = lerpN(0.5, 0.06, prog(t, T.zuw + 1.2, 3.2));
  const aS = a * prog(t, T.rueckt, 0.6);
  area(ctx, G1, f1, X, X + h, {alpha: aS, pos: LAV, fill: 0.6});
  const aR = a * prog(t, T.fast, 0.6);
  rectW(ctx, G1, X, X + h, 0, f1(X), {alpha: aR, color: YEL, fill: 0, stroke: 1, width: 2.5, dash: [8, 6]});
  span(ctx, [gp(G1, X, 0)[0], gp(G1, 0, 0)[1] + 52], [gp(G1, X + h, 0)[0], gp(G1, 0, 0)[1] + 52], {alpha: aS * (h > 0.15 ? 1 : 0), color: LAV});
  label(ctx, [gp(G1, X + h / 2, 0)[0], gp(G1, 0, 0)[1] + 82], 'h', {size: 28, color: LAV, alpha: aS, weight: 800, italic: true});
  label(ctx, [gp(G1, X, 0)[0] - 16, gp(G1, 0, f1(X) / 2)[1]], 'f(x)', {size: 28, color: YEL, alpha: aR, weight: 800, mono: true, align: 'right'});
  bound(ctx, G1, X, 0, f1(X), {alpha: a * prog(t, T.schieb, 0.6), name: 'x'});
  meter(ctx, [1100, 270], 'A(x)', fmt(A1(X), 2), {alpha: a * prog(t, T.flfn, 0.6), w: 230, size: 36});
  meter(ctx, [1420, 270], 'Zuwachs / h', fmt((A1(X + h) - A1(X)) / h, 2), {alpha: aR * prog(t, T.zuw, 0.6), color: LAV, w: 260, size: 36});
  meter(ctx, [1720, 270], 'f(x)', fmt(f1(X), 2), {alpha: aR * prog(t, T.zuw, 0.6), color: SKY, w: 230, size: 36, glow: bump(t, T.abl, 1.2)});
};

/* ---------- Akt 2: Kosinus und Sinus ---------- */
const GT = gfAt([1360, 400], 1.6, 0, 230, 140);
const GB = gfAt([1360, 840], 1.6, 0.5, 230, 200);
const phaseCos = (ctx: Ctx, t: number) => {
  const a = prog(t, T.lies, 0.7) * (1 - prog(t, T.daraus - 0.3, 0.6));
  if (a <= 0.005) return;
  const X = (P / 2) * prog(t, T.solange, T.pihalb - T.solange + 0.3, (x) => x) + (P / 2) * prog(t, T.danach, T.diese - T.danach, (x) => x);
  axes(ctx, GT, [0, P + 0.45], [-1.2, 1.25], {alpha: a, xt: [{v: P / 2, s: 'π/2'}, {v: P, s: 'π'}], yt: [1, -1], size: 20});
  axes(ctx, GB, [0, P + 0.45], [0, 1.3], {alpha: a, xt: [{v: P / 2, s: 'π/2'}, {v: P, s: 'π'}], yt: [1], size: 20, yName: 'A'});
  area(ctx, GT, Math.cos, 0, X, {alpha: a, fill: 0.38});
  fgraph(ctx, GT, Math.cos, 0, P + 0.3, {alpha: a, draw: prog(t, T.lies, 1.2)});
  label(ctx, gp(GT, P + 0.42, Math.cos(P + 0.3) + 0.25), 'cos', {size: 28, color: SKY, alpha: a, weight: 800, mono: true});
  bound(ctx, GT, X, 0, Math.cos(X), {alpha: a * prog(t, T.solange, 0.4)});
  fgraph(ctx, GB, Math.sin, 0, Math.max(X, 0.001), {alpha: a * prog(t, T.solange, 0.4), color: YEL, width: 4.5});
  point(ctx, gp(GB, X, Math.sin(X)), {alpha: a * prog(t, T.solange, 0.4), r: 9});
  // Tangente unten: Steigung = Höhe oben
  const aT = a * prog(t, T.kein, 0.6);
  const d = 0.45;
  linePx(ctx, gp(GB, X - d, Math.sin(X) - d * Math.cos(X)), gp(GB, X + d, Math.sin(X) + d * Math.cos(X)), {color: LAV, alpha: aT, width: 4});
  label(ctx, [1360, 590], 'Steigung unten = Höhe oben', {size: 28, color: LAV, alpha: aT, weight: 800});
  const aM = a * prog(t, T.pihalb, 0.6);
  linePx(ctx, gp(GT, P / 2, 1.15), gp(GB, P / 2, 0), {color: MIST, alpha: aM * 0.6, width: 2, dash: [8, 8]});
  label(ctx, gp(GB, P / 2, 1.18), 'Maximum 1', {size: 26, color: YEL, alpha: aM, weight: 800});
  label(ctx, gp(GB, 2.75, 0.95), 'A(x) = sin x', {size: 30, color: YEL, alpha: a * prog(t, T.diese, 0.6), weight: 800, mono: true});
};

/* ---------- Akt 3: +C hebt sich weg ---------- */
const G3 = gfAt([1300, 650], 1.1, 2.1, 330, 105);
const phaseC = (ctx: Ctx, t: number) => {
  const a = prog(t, T.daraus, 0.7) * (1 - prog(t, T.eine - 0.3, 0.6));
  if (a <= 0.005) return;
  axes(ctx, G3, [0, 2.6], [0, 4.6], {alpha: a, xt: [1, 2], yt: [1, 2, 3, 4]});
  CS.forEach((c, i) => {
    const aI = a * prog(t, (i === 0 ? T.jede : T.zwei) + 0.5 * i, 0.6);
    fgraph(ctx, G3, (x) => F(x, c), 0, 2.12, {alpha: aI, color: i === 0 ? SKY : MIST, width: i === 0 ? 4.5 : 3.5});
    label(ctx, gp(G3, 2.2, F(2.12, c)), i === 0 ? 'x³/3' : `x³/3 + ${fmt(c, 1)}`, {size: 22, color: i === 0 ? SKY : MIST, alpha: aI, weight: 700, mono: true, align: 'left'});
    const aD = a * prog(t, T.diff + 0.5 * i, 0.6);
    linePx(ctx, gp(G3, 0, F(0, c)), gp(G3, 2 - 0.12 * i, F(0, c)), {color: MIST, alpha: aD * 0.6, width: 2, dash: [6, 6]});
    span(ctx, gp(G3, 2 - 0.12 * i, F(0, c)), gp(G3, 2 - 0.12 * i, F(2, c)), {alpha: aD, color: YEL});
  });
  label(ctx, gp(G3, 1.45, 3.9), 'immer 8/3', {size: 30, color: YEL, alpha: a * prog(t, T.diff + 1.8, 0.6), weight: 800});
  label(ctx, [1300, 960], 'F(2) − F(0): Die Konstante hebt sich weg.', {size: 28, color: YEL, alpha: a * prog(t, T.also, 0.6), weight: 800});
};

/* ---------- Akt 4: e^(−x²) ---------- */
const G4 = gfAt([1380, 610], 0, 0, 175, 250);
const phaseGauss = (ctx: Ctx, t: number) => {
  const a = prog(t, T.eine, 0.7) * (1 - prog(t, T.schluss - 0.2, 0.6) * 0.6);
  if (a <= 0.005) return;
  axes(ctx, G4, [-2.6, 2.75], [-1.05, 1.35], {alpha: a, xt: [-2, -1, 1, 2], yt: [1], size: 20});
  area(ctx, G4, gauss, 0, 2.5 * prog(t, T.eine + 0.6, 2.4), {alpha: a, fill: 0.3});
  fgraph(ctx, G4, gauss, -2.5, 2.5, {alpha: a, draw: prog(t, T.eine, 1.2)});
  fgraph(ctx, G4, AG, -2.5, 2.5, {alpha: a * prog(t, T.eine + 1.4, 0.6), color: YEL, width: 4.5, draw: prog(t, T.eine + 1.4, 2.0), N: 160});
  label(ctx, gp(G4, -1.3, 0.55), 'e^(−x²)', {size: 28, color: SKY, alpha: a, weight: 800, mono: true});
  label(ctx, gp(G4, 1.75, 1.08), 'Flächenfunktion', {size: 28, color: YEL, alpha: a * prog(t, T.eine + 2.4, 0.6), weight: 800});
  label(ctx, [1380, 960], 'Stammfunktion: ja.  Formel: nein.', {size: 30, color: KOR, alpha: a * prog(t, T.bei, 0.6), weight: 800});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseGrow(ctx, t);
  phaseCos(ctx, t);
  phaseC(ctx, t);
  phaseGauss(ctx, t);
};
