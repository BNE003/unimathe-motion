// FR-V3: Die Lücke bei Wurzel zwei. Herons Rechteck mit Fläche 2 wird zum Quadrat, die Längen fallen über den
// steigenden Breiten, die Intervalle [Breite, Länge] schachteln sich auf der Zahlengeraden um ein Loch in ℚ,
// Spinnwebdiagramm zu x ↦ (x + 2/x)/2 und die Falle x ↦ x² mit den Kandidaten 0 und 1.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, prog} from '../ds/motion';
import {dotPx} from '../ilg/kitLogic';
import {label, linePx, XY} from '../img/kitSet';
import {chip} from '../igr/kitGroup';
import {axesN, CHALK, cobweb, dots, GF, gp, hline, interval, KOR, LAV, life2, MINT, MIST, NL, nlp, rich, SKY, withClip, YEL} from '../ifr/kitSeries';
import {graph} from '../ikz/kitComplex';
import {B, heron, HF, IV, L} from './math';
import {T} from './timeline';

export const C3: XY = [1330, 560];

/* ---------- Akt 1: Herons Rechteck ---------- */
const lenAt = (t: number) => {
  let x = L[0];
  x += (L[1] - L[0]) * prog(t, T.nimm + 0.6, 1.4);
  x += (L[2] - L[1]) * prog(t, T.wieder + 0.3, 1.2);
  x += (L[3] - L[2]) * prog(t, T.fuenfh + 0.6, 1.2);
  return x;
};
const ROWS = [
  ['2', ''],
  ['1,', '5'],
  ['1,41', '666…'],
  ['1,41421', '5686…'],
  ['1,41421356237', '47…'],
];
const phaseRect = (ctx: Ctx, t: number) => {
  const a = prog(t, T.heron - 0.2, 0.6) * (1 - prog(t, T.konv - 0.4, 0.5));
  if (a <= 0.005) return;
  const U = 230;
  const o: XY = [1000, 760];
  const Lx = lenAt(t);
  const Bx = 2 / Lx;
  const aR = a * prog(t, T.beginne, 0.6);
  ctx.globalAlpha = aR * 0.22;
  ctx.fillStyle = SKY;
  ctx.fillRect(o[0], o[1] - Bx * U, Lx * U, Bx * U);
  ctx.globalAlpha = 1;
  linePx(ctx, [o[0], o[1]], [o[0] + Lx * U, o[1]], {color: SKY, alpha: aR, width: 5});
  linePx(ctx, [o[0], o[1]], [o[0], o[1] - Bx * U], {color: LAV, alpha: aR, width: 5});
  linePx(ctx, [o[0], o[1] - Bx * U], [o[0] + Lx * U, o[1] - Bx * U], {color: CHALK, alpha: aR * 0.5, width: 2});
  linePx(ctx, [o[0] + Lx * U, o[1]], [o[0] + Lx * U, o[1] - Bx * U], {color: CHALK, alpha: aR * 0.5, width: 2});
  label(ctx, [o[0] + (Lx * U) / 2, o[1] - (Bx * U) / 2], 'Fläche 2', {size: 32, color: CHALK, alpha: aR, weight: 800});
  // Seitenbeschriftung als Bruch, sobald der Schritt fertig ist
  const k = [L[0], L[1], L[2], L[3]].findIndex((v) => Math.abs(v - Lx) < 1e-3);
  const fr = (i: number) => (i < 0 ? '' : i === 0 ? '2' : `${HF[i][0]}/${HF[i][1]}`);
  const frB = (i: number) => (i < 0 ? '' : ['1', '4/3', '24/17', '816/577'][i]);
  label(ctx, [o[0] + (Lx * U) / 2, o[1] + 36], `Länge ${fr(k)}`, {size: 28, color: SKY, alpha: aR * (k >= 0 ? 1 : 0.0), weight: 800, mono: true});
  label(ctx, [o[0] - 18, o[1] - (Bx * U) / 2], `Breite ${frB(k)}`, {size: 26, color: LAV, alpha: aR * (k >= 0 ? 1 : 0), weight: 800, mono: true, align: 'right'});
  // gestricheltes Zielquadrat
  const s = Math.SQRT2 * U;
  linePx(ctx, [o[0], o[1] - s], [o[0] + s, o[1] - s], {color: YEL, alpha: aR * prog(t, T.quadratM, 0.6) * 0.6, width: 2, dash: [8, 8]});
  linePx(ctx, [o[0] + s, o[1]], [o[0] + s, o[1] - s], {color: YEL, alpha: aR * prog(t, T.quadratM, 0.6) * 0.6, width: 2, dash: [8, 8]});
  label(ctx, [o[0] + s / 2, o[1] - s - 24], 'Quadrat: Seite √2', {size: 24, color: YEL, alpha: aR * prog(t, T.quadratM, 0.6) * 0.8, weight: 700});
  // Tabelle der Längen
  const aT = a * prog(t, T.nimm, 0.6);
  const shown = [1, prog(t, T.nimm + 1.2, 0.4), prog(t, T.wieder + 1.0, 0.4), prog(t, T.fuenfh + 1.4, 0.4), prog(t, T.stellen + 1.6, 0.4)];
  const hl = prog(t, T.stellen, 0.6);
  ROWS.forEach(([good, rest], i) => {
    const y = 300 + i * 70;
    rich(ctx, [1520, y], [{s: good, color: i > 1 && hl > 0.3 ? YEL : CHALK}, {s: rest, color: CHALK, a: 0.75}], {size: 28, alpha: aT * shown[i], align: 'left'});
    label(ctx, [1500, y], `a${'₁₂₃₄₅'[i]}`, {size: 26, color: MIST, alpha: aT * shown[i], weight: 700, mono: true, align: 'right'});
  });
  label(ctx, [1520, 300 + 5 * 70 + 10], '√2 = 1,41421356237…', {size: 26, color: MIST, alpha: aT * hl, weight: 700, mono: true, align: 'left'});
  ['0', '2', '5', '11'].forEach((d, i) => label(ctx, [1880, 370 + i * 70], d, {size: 26, color: YEL, alpha: aT * hl * prog(t, T.stellen + 1.6 + 0.3 * i, 0.4), weight: 800, mono: true, align: 'right'}));
};

/* ---------- Akt 2: fallend und beschränkt ---------- */
const GM: GF = {o: [960, 1300], ux: 150, uy: 500};
const phaseMono = (ctx: Ctx, t: number) => {
  const a = prog(t, T.konv - 0.2, 0.6) * (1 - prog(t, T.vorsicht - 0.4, 0.5));
  if (a <= 0.005) return;
  axesN(ctx, GM, 5.6, [0.9, 2.15], {alpha: a, base: 0.9, nt: [1, 2, 3, 4, 5], yt: [{v: 1, s: '1'}, {v: 2, s: '2'}]});
  dots(ctx, GM, L.slice(0, 5), {alpha: a, r: 11, show: prog(t, T.neue, 1.4) * 5});
  dots(ctx, GM, B.slice(0, 5), {alpha: a * prog(t, T.bleibt, 0.6), r: 11, color: LAV, show: prog(t, T.bleibt, 1.4) * 5});
  label(ctx, gp(GM, 1.25, 2.02), 'Länge', {size: 26, color: SKY, alpha: a * prog(t, T.neue, 0.6), weight: 800, align: 'left'});
  label(ctx, gp(GM, 1.25, 1.08), 'Breite', {size: 26, color: LAV, alpha: a * prog(t, T.bleibt, 0.6), weight: 800, align: 'left'});
  const aU = a * prog(t, T.faellt + 1.2, 0.6);
  hline(ctx, GM, 1, 0, 5.6, {alpha: aU, color: LAV, width: 3});
  chip(ctx, [1560, 760], 'nach unten beschränkt', LAV, {alpha: aU, size: 26});
  chip(ctx, [1500, 330], 'fällt', SKY, {alpha: a * prog(t, T.faellt, 0.5), size: 28});
  const aK = a * prog(t, T.sieK, 0.6);
  hline(ctx, GM, Math.SQRT2, 0, 5.6, {alpha: aK, color: YEL});
  label(ctx, gp(GM, 5.35, Math.SQRT2 + 0.07), '?', {size: 40, color: YEL, alpha: aK, weight: 800});
  chip(ctx, [1330, 960], 'monoton + beschränkt ⇒ konvergent', YEL, {alpha: aK, size: 28});
};

/* ---------- Akt 3: die Lücke ---------- */
const MID = IV.map(([x, y]) => (x + y) / 2);
const WID = [1.4, ...IV.slice(1).map(([x, y]) => (y - x) * 1.9)];
const viewAt = (t: number) => {
  const z = [1, 2, 3].reduce((s, k) => s + prog(t, T.schacht + 1.5 * k + 0.4, 1.2), 0);
  const i = Math.min(2, Math.floor(z));
  const f = z - i;
  const w = Math.exp(Math.log(WID[i]) * (1 - f) + Math.log(WID[i + 1]) * f);
  const c = MID[i] * (1 - f) + MID[i + 1] * f;
  return {w, c};
};
const phaseGap = (ctx: Ctx, t: number) => {
  const a = prog(t, T.vorsicht - 0.2, 0.6) * (1 - prog(t, T.jetzt - 0.4, 0.5));
  if (a <= 0.005) return;
  const {w, c} = viewAt(t);
  const Lw = 900;
  const NLv: NL = {o: [1330, 600], u: Lw / w, x0: c};
  const x0 = c - w / 2;
  const x1 = c + w / 2;
  ctx.save();
  ctx.beginPath();
  ctx.rect(1330 - Lw / 2 - 10, 300, Lw + 20, 500);
  ctx.clip();
  linePx(ctx, nlp(NLv, x0), nlp(NLv, x1), {color: MIST, alpha: a * 0.9, width: 3});
  // Bruchpunkte in zwei Dichten, weich überblendet
  const aD = a * prog(t, T.vorsicht + 0.6, 0.8);
  const lev = Math.log2(60 / w);
  const k0 = Math.floor(lev);
  [k0, k0 + 1].forEach((k, j) => {
    const D = 2 ** k;
    const al = j === 0 ? 1 : lev - k0;
    for (let p = Math.ceil(x0 * D); p <= Math.floor(x1 * D); p++) dotPx(ctx, nlp(NLv, p / D), 4.2, MIST, aD * al);
  });
  label(ctx, [1330 - Lw / 2 + 10, 520], 'Brüche', {size: 24, color: MIST, alpha: aD, weight: 700, align: 'left'});
  // Intervalle
  IV.forEach(([lo, hi], i) => {
    const k = prog(t, T.schacht + 1.5 * i, 0.6);
    if (k <= 0.01) return;
    interval(ctx, NLv, lo, hi, {alpha: a * k, color: MINT, h: 22 - i * 2});
    const lab = (v: number, s: string, side: number) => {
      const q = nlp(NLv, v);
      if (q[0] < 1330 - Lw / 2 - 40 || q[0] > 1330 + Lw / 2 + 40) return;
      label(ctx, [q[0], q[1] + side * (54 + 0 * i)], s, {size: 24, color: i === 3 ? MINT : CHALK, alpha: a * k * (i >= Math.floor(viewLevel(t)) ? 1 : 0.4), weight: 800, mono: true});
    };
    const fr = (j: number) => (j === 0 ? '2' : `${HF[j][0]}/${HF[j][1]}`);
    const frB = ['1', '4/3', '24/17', '816/577'][i];
    lab(lo, frB, 1);
    lab(hi, fr(i), -1);
  });
  // das Loch
  const aH = a * prog(t, T.amEnde + 1.6, 0.6);
  const fillY = prog(t, T.reell, 0.8);
  const q = nlp(NLv, Math.SQRT2);
  ctx.restore();
  ctx.globalAlpha = aH;
  ctx.strokeStyle = fillY > 0.5 ? YEL : KOR;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(q[0], q[1], 13, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
  dotPx(ctx, q, 10, YEL, aH * fillY, bump(t, T.reell + 0.4, 1.8));
  label(ctx, [q[0], 420], fillY > 0.5 ? 'in ℝ: √2' : '√2 ∉ ℚ', {size: 34, color: fillY > 0.5 ? YEL : KOR, alpha: aH, weight: 800});
  chip(ctx, [1330, 880], 'Vollständigkeit: ℝ hat keine Löcher', YEL, {alpha: a * prog(t, T.voll, 0.5), size: 30});
};
const viewLevel = (t: number) => [1, 2, 3].reduce((s, k) => s + prog(t, T.schacht + 1.5 * k + 0.4, 1.2), 0);

/* ---------- Akt 4 und 5: Spinnwebdiagramme ---------- */
const GC: GF = {o: [980, 900], ux: 320, uy: 320};
const phaseCobweb = (ctx: Ctx, t: number) => {
  const a = prog(t, T.jetzt - 0.2, 0.6) * (1 - prog(t, T.reihen - 0.4, 0.5));
  if (a <= 0.005) return;
  axesN(ctx, GC, 2.6, [0, 2.35], {alpha: a, name: 'x', nt: [1, 2], yt: [{v: 1, s: '1'}, {v: 2, s: '2'}]});
  graph(ctx, GC, (x) => x, 0, 2.3, {alpha: a * 0.7, color: MIST, width: 2.5});
  graph(ctx, GC, heron, 0.62, 2.5, {alpha: a, color: SKY, width: 4, yClip: [0, 2.4]});
  label(ctx, gp(GC, 0.82, 2.1), 'y = (x + 2/x)/2', {size: 26, color: SKY, alpha: a, weight: 800, mono: true});
  label(ctx, gp(GC, 2.32, 2.2), 'y = x', {size: 24, color: MIST, alpha: a, weight: 700, mono: true});
  cobweb(ctx, GC, heron, 2, prog(t, T.wenn, 3.6) * 3, {alpha: a, color: YEL});
  const aF = a * prog(t, T.imBild, 0.6);
  const p = gp(GC, Math.SQRT2, Math.SQRT2);
  dotPx(ctx, p, 11, YEL, aF, bump(t, T.imBild + 0.3, 1.8));
  label(ctx, [p[0] + 26, p[1] + 36], '√2', {size: 32, color: YEL, alpha: aF, weight: 800, align: 'left'});
};
const GS: GF = {o: [1060, 900], ux: 150, uy: 150};
const phaseTrap = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reihen - 0.2, 0.6) * (1 - prog(t, T.schluss + 0.6, 0.6) * 0.55);
  if (a <= 0.005) return;
  axesN(ctx, GS, 4.9, [0, 5], {alpha: a, name: 'x', nt: [1, 2, 3, 4], yt: [{v: 1, s: '1'}, {v: 4, s: '4'}]});
  graph(ctx, GS, (x) => x, 0, 4.7, {alpha: a * 0.7, color: MIST, width: 2.5});
  graph(ctx, GS, (x) => x * x, 0, 2.2, {alpha: a * prog(t, T.nimmV, 0.6), color: SKY, width: 4, yClip: [0, 4.9]});
  label(ctx, gp(GS, 1.0, 3.2), 'y = x²', {size: 28, color: SKY, alpha: a * prog(t, T.nimmV, 0.6), weight: 800, mono: true});
  const aC = a * prog(t, T.dieselbe + 1.0, 0.6);
  [0, 1].forEach((v) => {
    const q = gp(GS, v, v);
    dotPx(ctx, q, 10, LAV, aC, bump(t, T.dieselbe + 1.4, 1.6));
    label(ctx, [q[0] + 30, q[1] - 26], String(v), {size: 28, color: LAV, alpha: aC, weight: 800, mono: true});
  });
  label(ctx, gp(GS, 0.5, 2.0), 'Kandidaten', {size: 26, color: LAV, alpha: aC, weight: 800});
  withClip(ctx, [900, 130, 1890, 1000], () => cobweb(ctx, GS, (x) => x * x, 2, prog(t, T.aberF, 2.4) * 2.4, {alpha: a, color: KOR, yMax: 40}));
  label(ctx, [1180, 230], '2, 4, 16, 256, …', {size: 36, color: KOR, alpha: a * prog(t, T.aberF + 0.4, 0.6), weight: 800, mono: true});
  chip(ctx, [1440, 990], 'erst Konvergenz zeigen, dann Fixpunkt', YEL, {alpha: a * prog(t, T.fix, 0.5), size: 28});
  void clamp;
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseRect(ctx, t);
  phaseMono(ctx, t);
  phaseGap(ctx, t);
  phaseCobweb(ctx, t);
  phaseTrap(ctx, t);
};
