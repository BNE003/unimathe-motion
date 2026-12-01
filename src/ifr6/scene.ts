// FR-V6: Die Reihenfolge zählt. Leibniz-Sprünge auf der Zahlengeraden mit geschachtelten Intervallen um ln 2,
// dieselben Summanden als Karten in der Ordnung + + −, Riemanns Zickzack um das Ziel 2, und bei Σ (−1)^(k+1)/k²
// zwei endliche Haufen, deren Differenz in jeder Reihenfolge π²/12 bleibt.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {dotPx} from '../ilg/kitLogic';
import {label, linePx, XY} from '../img/kitSet';
import {chip} from '../igr/kitGroup';
import {axesN, card, CHALK, GF, gp, hline, hop, interval, KOR, LAV, lerpN, MINT, MIST, NL, nlp, numberLine, SKY, tube, withClip, YEL} from '../ifr/kitSeries';
import {pxPath} from '../ikz/kitComplex';
import {ALT, GREEDY, PI2, REORD_S, TARGET} from './math';
import {T} from './timeline';

export const C6: XY = [1330, 560];

/* ---------- Akt 1: Leibniz ---------- */
const NL1: NL = {o: [1330, 330], u: 800, x0: 0.6};
const G1: GF = {o: [960, 960 + 0.4 * 700], ux: 60, uy: 700};
const phaseLeibniz = (ctx: Ctx, t: number) => {
  const a = prog(t, T.eins - 0.2, 0.6) * (1 - prog(t, T.jetzt - 0.4, 0.5));
  if (a <= 0.005) return;
  numberLine(ctx, NL1, 0, 1.1, {alpha: a, ticks: [{v: 0, s: '0'}, {v: 0.5, s: '0,5'}, {v: 1, s: '1'}]});
  const n = prog(t, T.mit, 6.5) * 12;
  let x = 0;
  for (let k = 0; k < 12; k++) {
    const y = ALT[k];
    hop(ctx, NL1, x, y, {alpha: a, color: k % 2 ? LAV : SKY, up: k % 2 ? -1 : 1, draw: Math.min(1, n - k), h: 80 * 0.8 ** k + 8});
    if (n - k > 0.95) x = y;
  }
  if (n > 0.1) dotPx(ctx, nlp(NL1, x), 9, CHALK, a);
  // geschachtelte Intervalle
  for (let i = 0; i < 6; i++) {
    const k = prog(t, T.so + 0.6 * i, 0.5);
    interval(ctx, NL1, ALT[2 * i + 1], ALT[2 * i], {alpha: a * k, color: MINT, dy: 48 + 14 * i, h: 6});
  }
  const aL = a * prog(t, T.die, 0.6);
  linePx(ctx, nlp(NL1, Math.LN2, -100), nlp(NL1, Math.LN2, 190), {color: YEL, alpha: aL, width: 3, dash: [8, 6]});
  label(ctx, nlp(NL1, Math.LN2, -120), 'ln 2 ≈ 0,693', {size: 30, color: YEL, alpha: aL, weight: 800, mono: true});
  // Zickzack der Partialsummen
  const aP = a * prog(t, T.mit + 1.0, 0.6);
  axesN(ctx, G1, 13.6, [0.4, 1.08], {alpha: aP, base: 0.4, nt: [1, 4, 8, 12], yt: [{v: 1, s: '1'}, {v: 0.5, s: '0,5'}]});
  const pts = ALT.slice(0, 12).map((s, k) => gp(G1, k + 1, s));
  pxPath(ctx, pts, {alpha: aP, color: SKY, width: 3, draw: prog(t, T.mit + 1.0, 6.0)});
  hline(ctx, G1, Math.LN2, 0, 13.4, {alpha: aL, color: YEL});
  chip(ctx, [1560, 640], 'Fehler ≤ nächster Sprung', MINT, {alpha: a * prog(t, T.die + 2.6, 0.5), size: 24});
};

/* ---------- Akt 2: Umordnen ---------- */
const POS = ['1', '⅓', '⅕', '1/7', '1/9', '1/11'];
const NEG = ['½', '¼', '⅙', '⅛'];
const G2: GF = {o: [960, 960 + 0.75 * 1100], ux: 22, uy: 1100};
const phaseReorder = (ctx: Ctx, t: number) => {
  const a = prog(t, T.jetzt - 0.2, 0.6) * (1 - prog(t, T.noch - 0.4, 0.5));
  if (a <= 0.005) return;
  const m = prog(t, T.einsP - 0.6, 1.8);
  // Zielplätze: + + − + + − + + − …
  const slot = (i: number): XY => [960 + i * 96, 240];
  POS.forEach((s, i) => {
    const from: XY = [960 + i * 110, 210];
    const g = Math.floor(i / 2);
    const to = slot(g * 3 + (i % 2));
    card(ctx, [lerpN(from[0], to[0], m), lerpN(from[1], to[1], m)], `+${s}`, SKY, {alpha: a * prog(t, T.jetzt + 0.2 * i, 0.4), w: 84, size: 24});
  });
  NEG.forEach((s, i) => {
    const from: XY = [1015 + i * 110, 300];
    const to = slot(i * 3 + 2);
    const show = i < 3 ? 1 : 1 - m;
    card(ctx, [lerpN(from[0], to[0], m), lerpN(from[1], to[1], m)], `−${s}`, LAV, {alpha: a * show * prog(t, T.jetzt + 0.2 * i + 0.6, 0.4), w: 84, size: 24});
  });
  label(ctx, [1840, 240], '…', {size: 34, color: CHALK, alpha: a * m, weight: 800});
  label(ctx, [1330, 330], 'keiner fehlt, keiner doppelt', {size: 26, color: MINT, alpha: a * prog(t, T.fehlt, 0.5), weight: 800});
  // Partialsummen
  const aP = a * prog(t, T.fehlt + 1.0, 0.6);
  axesN(ctx, G2, 40.5, [0.75, 1.12], {alpha: aP, base: 0.75, nt: [3, 12, 24, 36], yt: [{v: 1, s: '1'}]});
  const pts = REORD_S.slice(0, 39).map((s, i) => gp(G2, i + 1, s));
  pxPath(ctx, pts, {alpha: aP, color: SKY, width: 3, draw: prog(t, T.fehlt + 1.0, 5.0)});
  const aY = a * prog(t, T.trotz + 1.0, 0.6);
  hline(ctx, G2, 1.5 * Math.LN2, 0, 40.5, {alpha: aY, color: YEL});
  label(ctx, gp(G2, 33, 1.5 * Math.LN2 + 0.04), '3/2 · ln 2 ≈ 1,040', {size: 28, color: YEL, alpha: aY, weight: 800, mono: true});
  label(ctx, gp(G2, 33, 0.79), 'vorher: ln 2 ≈ 0,693', {size: 24, color: MIST, alpha: aY, weight: 700, mono: true});
  chip(ctx, [1330, 400], 'Hier nicht.', KOR, {alpha: a * prog(t, T.hier, 0.4), size: 30});
};

/* ---------- Akt 3: Riemann ---------- */
const G3: GF = {o: [960, 960 + 0.9 * 480], ux: 5.4, uy: 480};
const xm = (i: number) => 160 * Math.sqrt(i / 160); // gestauchte Achse: die ersten Summanden breiter
const phaseRiemann = (ctx: Ctx, t: number) => {
  const a = prog(t, T.noch - 0.2, 0.6) * (1 - prog(t, T.bei - 0.4, 0.5));
  if (a <= 0.005) return;
  label(ctx, [1180, 210], '1 + ⅓ + ⅕ + … = ∞', {size: 30, color: SKY, alpha: a * prog(t, T.pos, 0.6), weight: 800, mono: true});
  label(ctx, [1600, 210], '½ + ¼ + ⅙ + … = ∞', {size: 30, color: LAV, alpha: a * prog(t, T.neg, 0.6), weight: 800, mono: true});
  label(ctx, [1180, 255], '≥ ½ · harmonisch', {size: 22, color: MIST, alpha: a * prog(t, T.pos + 2.0, 0.6), weight: 700});
  const aP = a * prog(t, T.waehle, 0.6);
  withClip(ctx, [900, 280, 1880, 1000], () => {
    axesN(ctx, G3, 165, [0.9, 2.2], {alpha: aP, base: 0.9, name: 'Summanden', nt: [], yt: [{v: 1, s: '1'}, {v: 2, s: '2'}]});
    const eps = lerpN(0.25, 0.04, prog(t, T.weil, 4.0));
    tube(ctx, G3, TARGET, eps, 0, 163, {alpha: aP * prog(t, T.weil, 0.6)});
    hline(ctx, G3, TARGET, 0, 163, {alpha: aP, color: YEL, width: 3});
    // Fortschritt: erst acht positive langsam, dann der Rest
    let shown = 8 * prog(t, T.nimm, 3.0);
    shown += 1 * prog(t, T.dann, 0.8);
    shown += 151 * prog(t, T.dann + 1.2, 8.0);
    const n = Math.max(1, Math.floor(shown));
    const pts: XY[] = [gp(G3, 0, 0.9)];
    let x = 0;
    for (let i = 0; i < n; i++) {
      pts.push(gp(G3, xm(x), GREEDY[i].s));
      x += 1;
      pts.push(gp(G3, xm(x), GREEDY[i].s));
    }
    pxPath(ctx, pts.slice(1), {alpha: aP, color: SKY, width: 2.6});
  });
  label(ctx, gp(G3, 20, 2.12), 'Ziel 2', {size: 28, color: YEL, alpha: aP, weight: 800});
  label(ctx, gp(G3, 70, 1.5), '8 positive: 2,02', {size: 26, color: SKY, alpha: a * prog(t, T.acht, 0.5), weight: 800, mono: true});
  label(ctx, gp(G3, 70, 1.4), '− ½: 1,52', {size: 26, color: LAV, alpha: a * prog(t, T.dann + 0.6, 0.5), weight: 800, mono: true});
  chip(ctx, [1560, 560], 'jeder Wert: −1, π, …', YEL, {alpha: a * prog(t, T.genauso, 0.5), size: 28});
};

/* ---------- Akt 4: zwei endliche Haufen ---------- */
const phaseAbs = (ctx: Ctx, t: number) => {
  const a = prog(t, T.bei - 0.2, 0.6) * (1 - prog(t, T.schluss + 0.6, 0.6) * 0.55);
  if (a <= 0.005) return;
  const base = 860;
  const U = 420;
  const tower = (x: number, odd: boolean, color: string, at: number) => {
    let y = base;
    for (let j = 0; j < 30; j++) {
      const k = odd ? 2 * j + 1 : 2 * j + 2;
      const h = U / (k * k);
      const show = prog(t, at + 0.25 * Math.min(j, 8), 0.4);
      if (show <= 0.01) break;
      ctx.globalAlpha = a * show * (0.35 + 0.25 * (j % 2));
      ctx.fillStyle = color;
      ctx.fillRect(x - 70, y - h, 140, h);
      ctx.globalAlpha = a * show;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x - 70, y - h, 140, h);
      ctx.globalAlpha = 1;
      y -= h;
    }
  };
  linePx(ctx, [1000, base], [1660, base], {color: MIST, alpha: a, width: 2.5});
  tower(1150, true, SKY, T.posE);
  tower(1450, false, LAV, T.posE + 1.6);
  const aV = a * prog(t, T.posE + 1.2, 0.5);
  label(ctx, [1150, base - (U * PI2) / 8 - 34], 'π²/8 ≈ 1,234', {size: 26, color: SKY, alpha: aV, weight: 800, mono: true});
  label(ctx, [1450, base - (U * PI2) / 24 - 34], 'π²/24 ≈ 0,411', {size: 26, color: LAV, alpha: a * prog(t, T.posE + 2.8, 0.5), weight: 800, mono: true});
  label(ctx, [1150, base + 34], '1 + 1/9 + 1/25 + …', {size: 22, color: SKY, alpha: aV, weight: 700, mono: true});
  label(ctx, [1450, base + 34], '¼ + 1/16 + 1/36 + …', {size: 22, color: LAV, alpha: aV, weight: 700, mono: true});
  const aD = a * prog(t, T.inWel, 0.6);
  label(ctx, [1720, 520], 'Differenz', {size: 26, color: MIST, alpha: aD, weight: 700});
  label(ctx, [1720, 570], 'π²/12 ≈ 0,822', {size: 32, color: YEL, alpha: aD, weight: 800, mono: true, });
  label(ctx, [1720, 615], 'in jeder Reihenfolge', {size: 22, color: MIST, alpha: aD, weight: 700});
  chip(ctx, [1330, 220], 'absolut konvergent: Reihenfolge egal', YEL, {alpha: a * prog(t, T.abs, 0.5), size: 30});
  void bump;
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseLeibniz(ctx, t);
  phaseReorder(ctx, t);
  phaseRiemann(ctx, t);
  phaseAbs(ctx, t);
};
