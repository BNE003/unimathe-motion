// DR-V6: Mehr als eine Gerade. e^x mit Tangente, Parabel und Polynom dritten Grades bei 0, die Taylor-Polynome des
// Sinus mit ihrer Reichweite, Werte und Fehler bei x = 1, die Exponentialreihe als Grenzfall.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {chip} from '../igr/kitGroup';
import {label, linePx, XY} from '../img/kitSet';
import {axes, CHALK, fgraph, gfAt, gp, LAV, MINT, MIST, point, SKY, YEL} from '../igw/kitLimits';
import {E, T as TS} from './math';
import {T} from './timeline';

export const C1: XY = [1380, 580];

/* ---------- Akt 1: mehr als Wert und Steigung ---------- */
const G1 = gfAt([1380, 800], 0, 0, 230, 80);
const phaseCopy = (ctx: Ctx, t: number) => {
  const a = prog(t, T.tang - 0.2, 0.6) * (1 - prog(t, T.sinus - 0.3, 0.5));
  if (a <= 0.005) return;
  axes(ctx, G1, [-2.05, 2.1], [-1.2, 8.2], {alpha: a, xt: [-1, 1], yt: [1, 4]});
  fgraph(ctx, G1, Math.exp, -2, 2.05, {alpha: a, yr: [-1.2, 8]});
  const cs = [LAV, MINT, YEL];
  const at = [T.tang + 0.6, T.poly + 0.4, T.poly + 3.6];
  const names = ['Grad 1: Wert, Steigung', 'Grad 2: + Krümmung', 'Grad 3: + deren Änderung'];
  [1, 2, 3].forEach((n, i) => {
    const ai = a * prog(t, at[i], 0.6);
    fgraph(ctx, G1, E(n), -2, 2.05, {alpha: ai, color: cs[i], width: 3.5, yr: [-1.2, 8], dash: [10, 7]});
    label(ctx, [1000, 230 + 44 * i], names[i], {size: 26, color: cs[i], alpha: ai, weight: 800, align: 'left'});
  });
  point(ctx, gp(G1, 0, 1), {alpha: a, r: 9, color: CHALK});
  label(ctx, gp(G1, 1.75, 7.6), 'eˣ', {size: 30, color: SKY, alpha: a, weight: 800, mono: true});
};

/* ---------- Akt 2: der Sinus ---------- */
const G2 = gfAt([1380, 520], 0, 0, 92, 170);
const phaseSine = (ctx: Ctx, t: number) => {
  const a = prog(t, T.sinus - 0.1, 0.6) * (1 - prog(t, T.ehoch - 0.3, 0.5));
  if (a <= 0.005) return;
  axes(ctx, G2, [-5, 5.1], [-1.9, 1.9], {alpha: a, xt: [-4, -2, 2, 4], yt: [1, -1], size: 20});
  fgraph(ctx, G2, Math.sin, -5, 5, {alpha: a, width: 5});
  const cs = [LAV, MINT, YEL];
  const at = [T.daraus + 0.4, T.daraus + 2.4, T.daraus + 5.0];
  const ns = [1, 3, 5];
  const reach = [0.5, 1, 2];
  const bt = [T.gerade, T.dritt, T.dritt + 3.0];
  ns.forEach((n, i) => {
    const ai = a * prog(t, at[i], 0.6);
    fgraph(ctx, G2, TS(n), -5, 5, {alpha: ai, color: cs[i], width: 3.5, yr: [-1.9, 1.9], dash: [10, 7], N: 300});
    const ab = a * prog(t, bt[i], 0.5);
    const y = -2.25 - 0.25 * i;
    linePx(ctx, gp(G2, -reach[i], y), gp(G2, reach[i], y), {color: cs[i], alpha: ab, width: 8});
    label(ctx, [gp(G2, reach[i], y)[0] + 14, gp(G2, 0, y)[1]], `T${'₁₃₅'[i]} trägt bis ${String(reach[i]).replace('.', ',')}`, {size: 22, color: cs[i], alpha: ab, weight: 800, align: 'left'});
  });
  // Werte bei x = 1
  const aW = a * prog(t, T.beiX, 0.5);
  [Math.sin(1), 1, TS(3)(1), TS(5)(1)].forEach((v, i) => {
    const k = aW * prog(t, i === 0 ? T.beiX : T.liefert + 2.0 * (i - 1), 0.4);
    point(ctx, gp(G2, 1, v), {alpha: k, r: i === 0 ? 10 : 7, color: i === 0 ? SKY : cs[i - 1], glow: i === 0 ? bump(t, T.beiX + 0.4, 1.4) : 0});
  });
  linePx(ctx, gp(G2, 1, 0), gp(G2, 1, 1), {color: MIST, alpha: aW * 0.5, width: 2, dash: [6, 6]});
};

/* ---------- Akt 3: die Exponentialreihe ---------- */
const G3 = gfAt([1380, 830], 0, 0, 200, 72);
const COLS = [MIST, LAV, MINT, YEL, LAV, MINT, YEL, CHALK];
const phaseExp = (ctx: Ctx, t: number) => {
  const a = prog(t, T.ehoch - 0.1, 0.6) * (1 - prog(t, T.schluss + 0.4, 0.6) * 0.6);
  if (a <= 0.005) return;
  axes(ctx, G3, [-2.3, 2.35], [-1.5, 9.2], {alpha: a, xt: [-2, -1, 1, 2], yt: [1, 5]});
  const nMax = 7 * prog(t, T.tpoly, T.unendl - T.tpoly + 0.5);
  const n = Math.floor(nMax);
  for (let k = 0; k <= n; k++) {
    const ak = a * (k === n ? 1 : 0.28);
    fgraph(ctx, G3, E(k), -2.25, 2.3, {alpha: ak, color: COLS[k], width: k === n ? 4 : 2.5, yr: [-1.5, 9], dash: [10, 7], N: 200});
  }
  fgraph(ctx, G3, Math.exp, -2.25, 2.3, {alpha: a, width: 5, yr: [-1.5, 9]});
  label(ctx, [1000, 230], `n = ${n}`, {size: 32, color: COLS[n], alpha: a * prog(t, T.tpoly, 0.4), weight: 800, mono: true, align: 'left'});
  label(ctx, gp(G3, 1.9, 8.6), 'eˣ', {size: 30, color: SKY, alpha: a, weight: 800, mono: true});
  chip(ctx, [1380, 980], 'unendlich viele Summanden: die Funktion selbst', YEL, {alpha: a * prog(t, T.unendl, 0.5), size: 26});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseCopy(ctx, t);
  phaseSine(ctx, t);
  phaseExp(ctx, t);
};
