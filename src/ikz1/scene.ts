// KZ-V1: Bombellis Umweg. Kurve x³ und Gerade 15x + 4 mit drei Schnittpunkten, die Formel von Cardano als Maschine
// (Probelauf x³ = 6x + 9, dann √−121), Bombellis i, die Probe (2 + i)³ = 2 + 11i, die Summe 4 und die Regeln für a + bi.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {check, label, linePx, XY} from '../img/kitSet';
import {chip} from '../igr/kitGroup';
import {dotPx} from '../ilg/kitLogic';
import {boxPx} from '../iko/kitField';
import {CHALK, GF, gaxes, gp, graph, KOR, LAV, life2, MINT, MIST, rich, SKY, YEL} from '../ikz/kitComplex';
import {f3, line, ROOTS} from './math';
import {T} from './timeline';

export const C1: XY = [1330, 560];
const G: GF = {o: [1330, 600], ux: 92, uy: 4.1};
const CX = 1330;

/* ---------- Graph mit drei Schnittpunkten ---------- */
const drawGraph = (ctx: Ctx, t: number, a: number, o: {four: number; left?: number; pulse?: number}) => {
  if (a <= 0.005) return;
  gaxes(ctx, G, [-4.8, 4.9], [-80, 86], {alpha: a, xt: [-4, -2, 2, 4], yt: [-60, 60]});
  graph(ctx, G, f3, -4.6, 4.6, {alpha: a, color: SKY, width: 4.5, draw: prog(t, T.kurve - 0.2, 1.4), yClip: [-82, 82]});
  graph(ctx, G, line, -4.6, 4.6, {alpha: a, color: LAV, width: 4.5, draw: prog(t, T.kurve + 1.2, 1.2)});
  label(ctx, gp(G, 3.4, 14), 'y = x³', {size: 28, color: SKY, alpha: a * prog(t, T.kurve + 0.6, 0.5), weight: 800, mono: true, align: 'left'});
  label(ctx, gp(G, -0.6, -44), 'y = 15x + 4', {size: 28, color: LAV, alpha: a * prog(t, T.kurve + 1.8, 0.5), weight: 800, mono: true});
  const pts = ROOTS.map((x) => gp(G, x, line(x)));
  const pin = prog(t, T.kurve + 2.4, 0.5);
  pts.forEach((p, k) => {
    const isFour = k === 0;
    const col = isFour ? (o.four > 0.5 ? YEL : CHALK) : (o.left ?? 0) > 0.5 ? YEL : CHALK;
    const glow = isFour ? 0.6 * o.four : (o.pulse ?? 0) + 0.6 * (o.left ?? 0);
    dotPx(ctx, p, 11, col, a * pin, glow);
    if (!isFour) label(ctx, [p[0] + (k === 1 ? -6 : 40), p[1] + (k === 1 ? 40 : -34)], (o.left ?? 0) > 0.5 ? (k === 1 ? '−2 − √3' : '−2 + √3') : '?', {size: 26, color: col, alpha: a * pin, weight: 800, mono: true});
  });
  label(ctx, [pts[0][0] + 24, pts[0][1] + 46], 'x = 4', {size: 30, color: YEL, alpha: a * o.four, weight: 800, mono: true, align: 'left'});
};

/* ---------- Akt 1: die Gleichung ---------- */
const phaseCurve = (ctx: Ctx, t: number) => {
  const a = prog(t, T.kurve - 0.3, 0.6) * (1 - prog(t, T.formel - 0.2, 0.5));
  drawGraph(ctx, t, a, {four: prog(t, T.vier, 0.5)});
  label(ctx, [CX, 190], '4³ = 64 = 15 · 4 + 4', {size: 32, color: YEL, alpha: a * prog(t, T.vier + 0.8, 0.5), weight: 800, mono: true});
};

/* ---------- Akt 2: die Formel von Cardano ---------- */
const BX: [number, number, number, number] = [830, 210, 1830, 900];
const phaseCardano = (ctx: Ctx, t: number) => {
  const a = prog(t, T.formel - 0.2, 0.6) * (1 - prog(t, T.verlangt - 0.3, 0.5));
  if (a <= 0.005) return;
  const shake = 9 * bump(t, T.ausger + 0.6, 0.9) * Math.sin(t * 60);
  const aBox = a * (1 - prog(t, T.bomb - 0.2, 0.5));
  ctx.save();
  ctx.translate(shake, 0);
  boxPx(ctx, BX[0], BX[1], BX[2], BX[3], t > T.ausger ? KOR : SKY, aBox, 0.05, 22);
  label(ctx, [CX, 260], 'Formel von Cardano für  x³ = px + q', {size: 30, color: SKY, alpha: aBox, weight: 800});
  label(ctx, [CX, 330], 'x = ∛(q/2 + √D) + ∛(q/2 − √D)', {size: 32, color: CHALK, alpha: aBox, weight: 800, mono: true});
  label(ctx, [CX, 385], 'D = (q/2)² − (p/3)³', {size: 28, color: MIST, alpha: aBox, weight: 700, mono: true});
  // Probelauf
  const a6 = aBox * life2(t, T.bei6 - 0.2, T.unsere + 0.4, 0.5, 0.5);
  label(ctx, [CX, 490], 'x³ = 6x + 9:   D = 20,25 − 8 = 12,25', {size: 28, color: CHALK, alpha: a6, weight: 700, mono: true});
  label(ctx, [CX, 560], 'x = ∛8 + ∛1 = 2 + 1 = 3', {size: 32, color: CHALK, alpha: a6 * prog(t, T.bei6 + 1.6, 0.5), weight: 800, mono: true});
  check(ctx, [CX + 330, 560], 40, YEL, a6 * prog(t, T.bei6 + 2.6, 0.4), prog(t, T.bei6 + 2.6, 0.6));
  label(ctx, [CX, 630], '27 = 18 + 9', {size: 24, color: MIST, alpha: a6 * prog(t, T.bei6 + 2.6, 0.4), weight: 700, mono: true});
  // Bombellis Gleichung
  const a15 = aBox * prog(t, T.unsere, 0.5);
  label(ctx, [CX, 490], 'x³ = 15x + 4:   D = 4 − 125 = −121', {size: 28, color: CHALK, alpha: a15, weight: 700, mono: true});
  const aR = a15 * prog(t, T.unsere + 1.0, 0.5);
  rich(ctx, [CX, 580], [{s: 'x = ∛(2 + '}, {s: '√−121', color: KOR}, {s: ') + ∛(2 − '}, {s: '√−121', color: KOR}, {s: ')'}], {size: 32, alpha: aR});
  label(ctx, [CX, 670], 'Quadrat negativ?  unmöglich', {size: 28, color: KOR, alpha: a15 * prog(t, T.keine, 0.5), weight: 800});
  chip(ctx, [CX, 790], 'drei reelle Lösungen – und die Formel versagt', KOR, {alpha: a15 * prog(t, T.ausger, 0.5), size: 28});
  ctx.restore();
  // Bombellis Mut
  const aB = a * prog(t, T.bomb, 0.6);
  label(ctx, [CX, 290], '√−121 = 11 · √−1', {size: 48, color: CHALK, alpha: aB * prog(t, T.elf, 0.5), weight: 800, mono: true});
  label(ctx, [CX, 420], '√−1 = i', {size: 64, color: LAV, alpha: aB * prog(t, T.heute, 0.5), weight: 800, mono: true});
  label(ctx, [CX, 520], 'i² = −1', {size: 64, color: LAV, alpha: aB * prog(t, T.heute + 1.4, 0.5), weight: 800, mono: true});
  label(ctx, [CX, 630], 'sonst rechnet man wie gewohnt', {size: 32, color: MIST, alpha: aB * prog(t, T.sonst, 0.5), weight: 700});
  label(ctx, [CX, 770], 'x = ∛(2 + 11i) + ∛(2 − 11i)', {size: 40, color: YEL, alpha: aB * prog(t, T.sonst + 1.2, 0.6), weight: 800, mono: true});
};

/* ---------- Akt 3: die Probe ---------- */
const phaseProbe = (ctx: Ctx, t: number) => {
  const a = prog(t, T.verlangt - 0.3, 0.6) * (1 - prog(t, T.addiert - 0.3, 0.5));
  if (a <= 0.005) return;
  label(ctx, [CX, 210], '∛(2 + 11i) = ?', {size: 40, color: CHALK, alpha: a, weight: 800, mono: true});
  label(ctx, [CX, 280], 'Versuch:  2 + i', {size: 38, color: YEL, alpha: a * prog(t, T.probiert, 0.5), weight: 800, mono: true});
  const r1 = a * prog(t, T.quadrat, 0.5);
  label(ctx, [CX, 390], '(2 + i)² = 4 + 4i + i²', {size: 38, color: CHALK, alpha: r1, weight: 800, mono: true});
  const sw = prog(t, T.also34 - 0.6, 0.6);
  label(ctx, [CX + 300, 440], 'i² = −1', {size: 28, color: LAV, alpha: r1 * bump(t, T.also34 - 0.3, 1.6), weight: 800, mono: true});
  label(ctx, [CX, 480], '= 3 + 4i', {size: 38, color: CHALK, alpha: r1 * sw, weight: 800, mono: true});
  const r2 = a * prog(t, T.nochmal, 0.5);
  label(ctx, [CX, 590], '(3 + 4i)(2 + i) = 6 + 3i + 8i + 4i²', {size: 36, color: CHALK, alpha: r2, weight: 800, mono: true});
  label(ctx, [CX, 680], '= 2 + 11i', {size: 42, color: YEL, alpha: r2 * prog(t, T.also211, 0.5), weight: 800, mono: true});
  check(ctx, [CX + 190, 680], 44, YEL, r2 * prog(t, T.passt, 0.4), prog(t, T.passt, 0.6));
  label(ctx, [CX, 800], '(2 − i)³ = 2 − 11i', {size: 38, color: MINT, alpha: a * prog(t, T.genauso, 0.5), weight: 800, mono: true});
};

/* ---------- Akt 4: die Summe ---------- */
const phaseSum = (ctx: Ctx, t: number) => {
  const a = prog(t, T.addiert - 0.3, 0.6) * (1 - prog(t, T.soEnt - 0.3, 0.5));
  if (a <= 0.005) return;
  const h = prog(t, T.heben, 0.8);
  rich(ctx, [CX, 200], [{s: '(2 + '}, {s: 'i', color: LAV, a: 1 - 0.6 * h, strike: h}, {s: ') + (2 − '}, {s: 'i', color: LAV, a: 1 - 0.6 * h, strike: h}, {s: ')'}, {s: ' = 4', color: YEL, a: prog(t, T.heben + 1.0, 0.5)}], {size: 40, alpha: a});
  const g = a * prog(t, T.genau - 0.4, 0.6);
  drawGraph(ctx, t + 100, g, {four: prog(t, T.genau, 0.5)});
};

/* ---------- Akt 5: die Regeln ---------- */
const phaseRules = (ctx: Ctx, t: number) => {
  const a = prog(t, T.soEnt - 0.2, 0.6) * (1 - prog(t, T.undDie - 0.3, 0.5));
  if (a <= 0.005) return;
  rich(ctx, [CX, 330], [{s: 'z = '}, {s: 'a', color: SKY}, {s: ' + '}, {s: 'b', color: LAV}, {s: 'i'}], {size: 72, alpha: a});
  const aR = a * prog(t, T.aHeisst, 0.5);
  linePx(ctx, [CX - 22, 380], [CX - 22, 430], {color: SKY, alpha: aR, width: 3});
  label(ctx, [CX - 60, 460], 'Realteil', {size: 28, color: SKY, alpha: aR, weight: 800});
  label(ctx, [CX - 60, 500], 'Re z = a', {size: 26, color: SKY, alpha: aR, weight: 700, mono: true});
  const aI = a * prog(t, T.aHeisst + 1.2, 0.5);
  linePx(ctx, [CX + 151, 380], [CX + 151, 430], {color: LAV, alpha: aI, width: 3});
  label(ctx, [CX + 190, 460], 'Imaginärteil', {size: 28, color: LAV, alpha: aI, weight: 800});
  label(ctx, [CX + 190, 500], 'Im z = b', {size: 26, color: LAV, alpha: aI, weight: 700, mono: true});
  const aV = a * prog(t, T.vorsicht, 0.5);
  rich(ctx, [CX + 190, 550], [{s: 'nicht '}, {s: 'Im z = bi', strike: prog(t, T.vorsicht + 1.2, 0.4)}], {size: 26, alpha: aV, color: KOR});
  label(ctx, [CX, 660], '(a + bi) + (c + di) = (a + c) + (b + d)i', {size: 32, color: CHALK, alpha: a * prog(t, T.teil, 0.5), weight: 800, mono: true});
  label(ctx, [CX, 750], 'mal: ausmultiplizieren,  i² → −1', {size: 32, color: CHALK, alpha: a * prog(t, T.multi, 0.5), weight: 800, mono: true});
};

/* ---------- Akt 6: Ausblick ---------- */
const phaseOutlook = (ctx: Ctx, t: number) => {
  const a = prog(t, T.undDie - 0.3, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  drawGraph(ctx, t + 100, a, {four: 1, left: 0, pulse: bump(t, T.undDie + 1.0, 1.6) + bump(t, T.fuenft, 1.6)});
  chip(ctx, [CX, 190], 'die anderen beiden: Video 5', LAV, {alpha: a * prog(t, T.fuenft, 0.5), size: 28});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseCurve(ctx, t);
  phaseCardano(ctx, t);
  phaseProbe(ctx, t);
  phaseSum(ctx, t);
  phaseRules(ctx, t);
  phaseOutlook(ctx, t);
};
