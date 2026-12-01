// GW-V4: Null durch null ist ein Auftrag. Drei Brüche vom Typ 0/0 mit drei Ergebnissen, Kürzen bei (x² − 4)/(x − 2)
// (Zähler und Nenner verschwinden bei 2, das Loch, die abgedeckte Stelle), Erweitern bei (√(1 + x) − 1)/x mit x/2 als
// Vergleich, Einklemmen von x·sin(1/x) im Trichter ±|x| mit Lupe.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {chip} from '../igr/kitGroup';
import {label, linePx, STAGE, XY} from '../img/kitSet';
import {axes, CHALK, fgraph, GF, gfAt, gp, hole, KOR, lens, LAV, MINT, MIST, point, SKY, withClip, YEL} from '../igw/kitLimits';
import {h, P3, xs} from './math';
import {T} from './timeline';

export const C1: XY = [1380, 580];
const CLIP: [number, number, number, number] = [880, 150, 1890, 1010];

/* ---------- Akt 1: drei Brüche ---------- */
const PX = [1070, 1390, 1710];
const GP = (i: number): GF => ({o: [PX[i] - 120, 760], ux: 210, uy: 120});
const NAMES = ['x / x', 'x² / x', 'x / x²'];
const RES = ['1', '0', '∞'];
const NUM = ['0,1 / 0,1', '0,01 / 0,1', '0,1 / 0,01'];
const phaseThree = (ctx: Ctx, t: number) => {
  const a = prog(t, T.schau - 0.2, 0.6) * (1 - prog(t, T.w1 - 0.3, 0.5));
  if (a <= 0.005) return;
  PX.forEach((cx, i) => {
    const G = GP(i);
    const ai = a * prog(t, T.schau + 1.4 + 1.6 * i, 0.5);
    if (ai <= 0.005) return;
    withClip(ctx, [cx - 150, 260, cx + 150, 860], () => {
      axes(ctx, G, [-0.12, 1.25], [-0.2, 3.6], {alpha: ai, xt: [{v: 1, s: '1'}], yt: i === 0 ? [{v: 1, s: '1'}] : [], size: 20, xName: ''});
      fgraph(ctx, G, P3[i], 0.006, 1.2, {alpha: ai, yr: [-1, 3.7], width: 4});
    });
    if (i === 0) hole(ctx, gp(G, 0, 1), {alpha: ai, r: 8, glow: bump(t, T.erste + 0.3, 1.2)});
    if (i === 1) hole(ctx, gp(G, 0, 0), {alpha: ai, r: 8, glow: bump(t, T.erste + 1.6, 1.2)});
    label(ctx, [cx, 230], NAMES[i], {size: 32, color: SKY, alpha: ai, weight: 800, mono: true});
    const a0 = a * prog(t, T.alle, 0.5) * (1 - prog(t, T.erste + 1.3 * i, 0.4));
    label(ctx, [cx, 910], '0/0', {size: 34, color: KOR, alpha: a0, weight: 800, mono: true});
    const aR = a * prog(t, T.erste + 1.3 * i + 0.2, 0.5);
    label(ctx, [cx, 910], `→ ${RES[i]}`, {size: 36, color: YEL, alpha: aR, weight: 800, mono: true});
    label(ctx, [cx, 965], `x = 0,1: ${NUM[i]}`, {size: 22, color: MIST, alpha: a * prog(t, T.kommt + 0.4 * i, 0.5), weight: 700, mono: true});
  });
  chip(ctx, [1390, 175], 'wer verschwindet schneller?', YEL, {alpha: a * prog(t, T.kommt, 0.5) * (1 - prog(t, T.auftrag, 0.4)), size: 28});
  chip(ctx, [1390, 175], 'kein Ergebnis, sondern ein Auftrag', YEL, {alpha: a * prog(t, T.auftrag + 0.2, 0.5), size: 28});
};

/* ---------- Akt 2: kürzen ---------- */
const G2 = gfAt([1380, 610], 2, 3, 210, 105);
const phaseCancel = (ctx: Ctx, t: number) => {
  const a = prog(t, T.w1 - 0.1, 0.6) * (1 - prog(t, T.w2 - 0.3, 0.5));
  if (a <= 0.005) return;
  withClip(ctx, CLIP, () => {
    axes(ctx, G2, [-0.3, 4.4], [-1.0, 7.0], {alpha: a, xt: [{v: 2, s: '2'}, {v: 4, s: '4'}], yt: [{v: 4, s: '4'}]});
    // Zähler und Nenner verschwinden bei 2
    const aZ = a * prog(t, T.beide, 0.5) * (1 - prog(t, T.nach, 0.6));
    fgraph(ctx, G2, (x) => x * x - 4, -0.3, 4.3, {alpha: aZ, color: LAV, width: 3.5, dash: [10, 7], yr: [-1.2, 7.2]});
    fgraph(ctx, G2, (x) => x - 2, -0.3, 4.3, {alpha: aZ, color: MINT, width: 3.5, dash: [10, 7], yr: [-1.2, 7.2]});
    point(ctx, gp(G2, 2, 0), {alpha: aZ, r: 10, color: YEL, glow: bump(t, T.beide + 1.0, 1.6)});
    label(ctx, gp(G2, 3.05, 6.2), 'x² − 4', {size: 28, color: LAV, alpha: aZ, weight: 800, mono: true});
    label(ctx, gp(G2, 3.9, 1.35), 'x − 2', {size: 28, color: MINT, alpha: aZ, weight: 800, mono: true});
    // der Quotient: x + 2 mit Loch
    const aQ = a * prog(t, T.nach - 0.3, 0.6);
    fgraph(ctx, G2, (x) => x + 2, -0.3, 4.3, {alpha: aQ, draw: prog(t, T.nach - 0.3, 1.2), skip: (x) => Math.abs(x - 2) < 0.004});
    linePx(ctx, gp(G2, 2, 0), gp(G2, 2, 4), {color: MIST, alpha: aQ * 0.5, width: 2, dash: [6, 6]});
    linePx(ctx, gp(G2, 0, 4), gp(G2, 2, 4), {color: MIST, alpha: aQ * 0.5, width: 2, dash: [6, 6]});
    hole(ctx, gp(G2, 2, 4), {alpha: aQ, r: 11, glow: bump(t, T.nach + 1.6, 1.6)});
    label(ctx, gp(G2, 3.55, 6.15), 'x + 2', {size: 30, color: SKY, alpha: aQ, weight: 800, mono: true});
    // die Stelle 2 wird abgedeckt
    const cv = prog(t, T.erlaubt + 1.0, 0.8);
    if (cv > 0.005) {
      const p = gp(G2, 2 - 0.09, 7.0);
      const q = gp(G2, 2 + 0.09, -0.05);
      const hh = (q[1] - p[1]) * cv;
      ctx.globalAlpha = a;
      ctx.fillStyle = STAGE;
      ctx.fillRect(p[0], p[1], q[0] - p[0], hh);
      ctx.globalAlpha = 1;
      linePx(ctx, [p[0], p[1]], [p[0], p[1] + hh], {color: LAV, alpha: a * 0.9, width: 2.5, dash: [6, 5]});
      linePx(ctx, [q[0], p[1]], [q[0], p[1] + hh], {color: LAV, alpha: a * 0.9, width: 2.5, dash: [6, 5]});
    }
    label(ctx, gp(G2, 2.95, 0.6), 'x = 2 zählt nicht', {size: 26, color: LAV, alpha: a * prog(t, T.erlaubt + 1.6, 0.5), weight: 800});
  });
  chip(ctx, [1250, 200], 'Ringe: Nullstelle 2 → Faktor (x − 2)', CHALK, {alpha: a * prog(t, T.ringe, 0.5) * (1 - prog(t, T.erlaubt, 0.5)), size: 26});
  chip(ctx, [1250, 200], 'für x ≠ 2 ist (x − 2)/(x − 2) = 1', YEL, {alpha: a * prog(t, T.sonst, 0.5), size: 26});
};

/* ---------- Akt 3: erweitern ---------- */
const G3 = gfAt([1380, 620], 1.2, 0.55, 225, 600);
const phaseExpand = (ctx: Ctx, t: number) => {
  const a = prog(t, T.w2 - 0.1, 0.6) * (1 - prog(t, T.w3 - 0.3, 0.5));
  if (a <= 0.005) return;
  withClip(ctx, CLIP, () => {
    axes(ctx, G3, [-1.0, 3.45], [-0.2, 1.3], {alpha: a, xt: [-1, 1, 2, 3], yt: [{v: 0.5, s: '½'}, {v: 1, s: '1'}]});
    // Zähler √(1 + x) − 1 neben x/2
    const aN = a * prog(t, T.halb, 0.6);
    fgraph(ctx, G3, (x) => Math.sqrt(1 + x) - 1, -0.999, 3.4, {alpha: aN, color: LAV, width: 3.5, yr: [-0.3, 1.4]});
    fgraph(ctx, G3, (x) => x / 2, -0.6, 2.8, {alpha: aN, color: CHALK, width: 2.5, yr: [-0.3, 1.4], dash: [8, 7]});
    label(ctx, gp(G3, 3.0, 1.2), '√(1 + x) − 1', {size: 26, color: LAV, alpha: aN, weight: 800, mono: true});
    label(ctx, gp(G3, 1.85, 1.15), 'x / 2', {size: 26, color: CHALK, alpha: aN, weight: 800, mono: true, align: 'right'});
    fgraph(ctx, G3, h, -0.995, 3.4, {alpha: a, draw: prog(t, T.w2 + 0.4, 1.6), skip: (x) => Math.abs(x) < 0.003});
    hole(ctx, gp(G3, 0, 0.5), {alpha: a * prog(t, T.w2 + 1.0, 0.5), r: 10, glow: bump(t, T.bleibt + 2.4, 1.6)});
    linePx(ctx, gp(G3, 0, 0.5), gp(G3, 1.3, 0.5), {color: YEL, alpha: a * prog(t, T.bleibt + 2.0, 0.5) * 0.7, width: 2, dash: [8, 7]});
    label(ctx, gp(G3, 2.6, 0.47), '(√(1 + x) − 1) / x', {size: 26, color: SKY, alpha: a * prog(t, T.w2 + 1.0, 0.5), weight: 800, mono: true});
  });
  // Wertetabelle
  const rows = [
    ['0,1', '0,4881'],
    ['0,01', '0,4988'],
    ['0,001', '0,49988'],
  ];
  const tx = 1500;
  rows.forEach(([x, y], i) => {
    const k = a * prog(t, T.nichts + 0.6 * i, 0.5);
    label(ctx, [tx, 830 + 42 * i], `${x} → ${y}`, {size: 26, color: YEL, alpha: k, weight: 800, mono: true, align: 'left'});
  });
};

/* ---------- Akt 4: einklemmen ---------- */
const GA = gfAt([1380, 590], 0, 0, 900, 300);
const R = 780 / 300;
const phaseSqueeze = (ctx: Ctx, t: number) => {
  const a = prog(t, T.w3 - 0.1, 0.6) * (1 - prog(t, T.schluss + 0.4, 0.6) * 0.6);
  if (a <= 0.005) return;
  const k = prog(t, T.malx, 1.6);
  const amp = (x: number) => 1 - k + k * Math.abs(x) * R;
  const disp = (x: number) => Math.sin(1 / x) * amp(x);
  withClip(ctx, CLIP, () => {
    axes(ctx, GA, [-0.53, 0.55], [-1.35, 1.4], {alpha: a, xt: [{v: -0.5, s: '−0,5'}, {v: 0.5, s: '0,5'}], yt: k < 0.5 ? [{v: 1, s: '1'}, {v: -1, s: '−1'}] : []});
    const aB = a * prog(t, T.aber, 0.6);
    fgraph(ctx, GA, amp, -0.52, 0.52, {alpha: aB, color: LAV, width: 3.5, dash: [10, 7]});
    fgraph(ctx, GA, (x) => -amp(x), -0.52, 0.52, {alpha: aB, color: LAV, width: 3.5, dash: [10, 7]});
    fgraph(ctx, GA, disp, -0.52, -0.004, {alpha: a, N: 3000, width: 3, draw: prog(t, T.w3 + 0.3, 1.4)});
    fgraph(ctx, GA, disp, 0.004, 0.52, {alpha: a, N: 3000, width: 3, draw: prog(t, T.w3 + 0.3, 1.4)});
    point(ctx, gp(GA, 0, 0), {alpha: a * prog(t, T.null, 0.5), r: 11, color: YEL, glow: bump(t, T.null + 0.4, 1.6)});
  });
  label(ctx, gp(GA, 0.36, k > 0.5 ? 0.3 * R + 0.12 : 1.15), k > 0.5 ? '|x|' : '1', {size: 30, color: LAV, alpha: a * prog(t, T.aber, 0.6), weight: 800, mono: true});
  label(ctx, gp(GA, 0.36, k > 0.5 ? -0.3 * R - 0.15 : -1.18), k > 0.5 ? '−|x|' : '−1', {size: 30, color: LAV, alpha: a * prog(t, T.aber, 0.6), weight: 800, mono: true});
  // Lupe um 0
  const aL = a * prog(t, T.trichter, 0.6) * (1 - prog(t, T.produkt, 0.6));
  const zc: XY = [1690, 330];
  const GZ = gfAt(zc, 0, 0, 900 * 7, 780 * 7);
  lens(ctx, zc, 150, {alpha: aL, from: gp(GA, 0, 0)}, () => {
    linePx(ctx, gp(GZ, -0.03, 0), gp(GZ, 0.03, 0), {color: MIST, alpha: 0.7, width: 2});
    fgraph(ctx, GZ, (x) => Math.abs(x), -0.03, 0.03, {alpha: 1, color: LAV, width: 3, dash: [8, 6], N: 60});
    fgraph(ctx, GZ, (x) => -Math.abs(x), -0.03, 0.03, {alpha: 1, color: LAV, width: 3, dash: [8, 6], N: 60});
    fgraph(ctx, GZ, xs, -0.03, -0.0008, {alpha: 1, width: 2.5, N: 2500});
    fgraph(ctx, GZ, xs, 0.0008, 0.03, {alpha: 1, width: 2.5, N: 2500});
  });
  // verbotener Produktsatz
  const aP = a * prog(t, T.produkt, 0.5);
  label(ctx, [1180, 945], 'lim x · lim sin(1/x)', {size: 28, color: KOR, alpha: aP, weight: 800, mono: true});
  const st = prog(t, T.produkt + 0.6, 0.5);
  if (st > 0.01) linePx(ctx, [1010, 960], [1010 + 340 * st, 930], {color: KOR, alpha: aP, width: 4});
  label(ctx, [1180, 990], 'existiert nicht', {size: 24, color: KOR, alpha: aP * prog(t, T.produkt + 1.0, 0.5), weight: 800});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseThree(ctx, t);
  phaseCancel(ctx, t);
  phaseExpand(ctx, t);
  phaseSqueeze(ctx, t);
};
