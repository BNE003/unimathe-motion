// IR-V5: Das Rechteck rückwärts. ∫x·x = 1/3 gegen 1/2 · 1/2 = 1/4. Das Rechteck [0, e] × [0, 1] wird von ln x geteilt:
// unten die gesuchte Fläche (Mint), links die Fläche unter e^y (Lavendel, daneben als eigenes Bild) = e − 1, also
// ∫₁ᵉ ln x dx = 1. Danach zwei Wege für ∫x eˣ dx und das wiederkehrende Integral bei eˣ sin x.
import {Ctx, rgba} from '../ds/canvas3d/draw';
import {prog} from '../ds/motion';
import {chip} from '../igr/kitGroup';
import {arrowPx, check, cross, label, XY} from '../img/kitSet';
import {area, axes, CHALK, fgraph, gfAt, gp, KOR, LAV, MINT, polyPx, rectW, SKY, YEL} from '../iir/kitIntegral';
import {T} from './timeline';

export const C1: XY = [1380, 600];
const E = Math.E;

/* ---------- Akt 1: kein Produkt ---------- */
const PA = gfAt([1080, 640], 0.5, 0.5, 320, 320);
const PB = gfAt([1620, 640], 0.5, 0.5, 320, 320);
const phaseProd = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.zeichne - 0.3, 0.6));
  if (a <= 0.005) return;
  const aA = a * prog(t, T.xx, 0.6);
  axes(ctx, PA, [0, 1.2], [0, 1.2], {alpha: aA, xt: [1], yt: [1], size: 20});
  area(ctx, PA, (x) => x * x, 0, 1, {alpha: aA * prog(t, T.xx + 1.0, 0.6), fill: 0.38});
  fgraph(ctx, PA, (x) => x * x, 0, 1.08, {alpha: aA});
  label(ctx, gp(PA, 0.5, 1.32), '∫ x · x dx = 1/3', {size: 30, color: MINT, alpha: aA * prog(t, T.xx + 1.4, 0.6), weight: 800, mono: true});
  const aB = a * prog(t, T.viertel, 0.6);
  axes(ctx, PB, [0, 1.2], [0, 1.2], {alpha: aB, xt: [1], yt: [1], size: 20});
  area(ctx, PB, (x) => x, 0, 1, {alpha: aB, pos: LAV, fill: 0.38});
  fgraph(ctx, PB, (x) => x, 0, 1.08, {alpha: aB, N: 4});
  label(ctx, gp(PB, 0.68, 0.25), '1/2', {size: 30, color: LAV, alpha: aB, weight: 800, mono: true});
  label(ctx, gp(PB, 0.5, 1.32), '1/2 · 1/2 = 1/4', {size: 30, color: KOR, alpha: aB * prog(t, T.viertel + 1.2, 0.6), weight: 800, mono: true});
  label(ctx, [1350, 620], '≠', {size: 80, color: KOR, alpha: aB * prog(t, T.viertel + 1.8, 0.5), weight: 800});
};

/* ---------- Akt 2 und 3: das Rechteck ---------- */
const G = gfAt([1150, 690], 1.36, 0.5, 260, 330);
const GI = gfAt([1735, 855], 0.5, 0, 240, 115);
const leftRegion = (): XY[] => {
  const pts: XY[] = [gp(G, 0, 0), gp(G, 1, 0)];
  for (let i = 0; i <= 60; i++) {
    const x = 1 + ((E - 1) * i) / 60;
    pts.push(gp(G, x, Math.log(x)));
  }
  pts.push(gp(G, 0, 1));
  return pts;
};
const phaseRect = (ctx: Ctx, t: number) => {
  const a = prog(t, T.zeichne, 0.7) * (1 - prog(t, T.kunst - 0.3, 0.6));
  if (a <= 0.005) return;
  axes(ctx, G, [0, E + 0.35], [0, 1.3], {alpha: a, xt: [1, {v: E, s: 'e'}], yt: [1], size: 22, yName: 'y'});
  const aR = a * prog(t, T.rechteck, 0.6);
  rectW(ctx, G, 0, E, 0, 1, {alpha: aR, color: CHALK, fill: 0.04, stroke: 0.9, width: 3});
  label(ctx, gp(G, E / 2, 1.13), 'Rechteck: Fläche e', {size: 28, color: CHALK, alpha: aR * (1 - prog(t, T.das, 0.5)), weight: 800});
  label(ctx, gp(G, E / 2, 1.13), '[x · ln x] von 1 bis e = e', {size: 28, color: CHALK, alpha: a * prog(t, T.das + 0.6, 0.5), weight: 800, mono: true});
  const aM = a * prog(t, T.teilt + 1.0, 0.6);
  area(ctx, G, Math.log, 1, E, {alpha: aM, fill: 0.45});
  const aL = a * prog(t, T.teilt + 2.6, 0.6);
  polyPx(ctx, leftRegion(), {alpha: aL, color: LAV, fill: 0.4});
  fgraph(ctx, G, Math.log, 0.55, E + 0.2, {alpha: a, draw: prog(t, T.zeichne + 0.4, 1.4), yr: [-0.05, 1.25]});
  label(ctx, gp(G, 1.62, 0.66), 'ln x', {size: 28, color: SKY, alpha: a, weight: 800, mono: true});
  point2(ctx, gp(G, E, 1), a * prog(t, T.rechteck, 0.6));
  // Beschriftung der Teile
  label(ctx, gp(G, 2.15, 0.28), t < T.das ? '?' : '∫ ln x dx', {size: t < T.das ? 44 : 26, color: MINT, alpha: aM * (1 - prog(t, T.bleibt, 0.4)) + aM * prog(t, T.das + 0.4, 0.5), weight: 800, mono: true});
  label(ctx, gp(G, 2.15, 0.28), '= 1', {size: 44, color: YEL, alpha: a * prog(t, T.bleibt + 2.0, 0.6) * (1 - prog(t, T.das, 0.4)), weight: 800, mono: true});
  label(ctx, gp(G, 0.7, 0.62), t < T.das ? 'e − 1' : '∫ x · (1/x) dx', {size: 26, color: LAV, alpha: aL * prog(t, T.yachse + 3.0, 0.6), weight: 800, mono: true});
  // Seitenbild: e^y über der y-Achse
  const aI = a * prog(t, T.yachse, 0.7);
  axes(ctx, GI, [0, 1.25], [0, 3.05], {alpha: aI, xt: [1], yt: [1, {v: E, s: 'e'}], size: 20, xName: 'y'});
  area(ctx, GI, Math.exp, 0, 1, {alpha: aI * prog(t, T.yachse + 1.4, 0.6), pos: LAV, fill: 0.4});
  fgraph(ctx, GI, Math.exp, 0, 1.12, {alpha: aI, draw: prog(t, T.yachse + 0.4, 1.0)});
  label(ctx, gp(GI, 0.95, 3.0), 'e^y', {size: 26, color: SKY, alpha: aI, weight: 800, mono: true});
  label(ctx, gp(GI, 0.5, 0.75), 'e − 1', {size: 28, color: YEL, alpha: aI * prog(t, T.yachse + 3.0, 0.6), weight: 800, mono: true});
  arrowPx(ctx, gp(G, 0.5, 0.85), [gp(GI, 0.1, 1.6)[0], gp(GI, 0, 1.6)[1]], {color: LAV, alpha: aI * 0.8, width: 3, head: 14, bend: -40, dash: [8, 7], draw: prog(t, T.yachse + 0.2, 1.0)});
};
const point2 = (ctx: Ctx, p: XY, alpha: number) => {
  if (alpha <= 0.005) return;
  ctx.globalAlpha = alpha;
  ctx.fillStyle = YEL;
  ctx.beginPath();
  ctx.arc(p[0], p[1], 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  label(ctx, [p[0] - 16, p[1] - 22], '(e | 1)', {size: 22, color: YEL, alpha, weight: 800, mono: true, align: 'right'});
};

/* ---------- Akt 4 und 5: die Wahl, die Gleichung ---------- */
export const CARD_A: [number, number, number, number] = [830, 250, 1860, 470];
export const CARD_B: [number, number, number, number] = [830, 540, 1860, 760];
const card = (ctx: Ctx, r: [number, number, number, number], color: string, alpha: number) => {
  if (alpha <= 0.005) return;
  ctx.globalAlpha = alpha;
  ctx.fillStyle = rgba('#081130', 0.85);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(r[0], r[1], r[2] - r[0], r[3] - r[1], 18);
  ctx.fill();
  ctx.stroke();
  ctx.globalAlpha = 1;
};
const phaseChoice = (ctx: Ctx, t: number) => {
  const a = prog(t, T.kunst, 0.6) * (1 - prog(t, T.manch - 0.3, 0.6));
  if (a > 0.005) {
    const aA = a * prog(t, T.beim, 0.6);
    card(ctx, CARD_A, MINT, aA);
    check(ctx, [CARD_A[2] - 55, CARD_A[3] - 50], 30, MINT, aA * prog(t, T.eins + 1.6, 0.5), prog(t, T.eins + 1.6, 0.6));
    const aB = a * prog(t, T.anders, 0.6);
    card(ctx, CARD_B, KOR, aB);
    cross(ctx, [CARD_B[2] - 55, CARD_B[3] - 50], 26, KOR, aB * prog(t, T.anders + 3.2, 0.5));
    label(ctx, [1345, 870], 'u soll beim Ableiten einfacher werden.', {size: 30, color: YEL, alpha: a * prog(t, T.regel, 0.6), weight: 800});
  }
  const b = prog(t, T.manch, 0.6) * (1 - prog(t, T.schluss - 0.2, 0.6) * 0.6);
  if (b > 0.005) {
    card(ctx, [830, 250, 1860, 640], LAV, b);
    // Schleife
    const c: XY = [1345, 760];
    ctx.globalAlpha = b * prog(t, T.manch + 2.0, 0.6);
    ctx.strokeStyle = LAV;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(c[0], c[1], 46, -Math.PI * 0.9, Math.PI * 0.6);
    ctx.stroke();
    ctx.globalAlpha = 1;
    chip(ctx, [1345, 880], 'kein Kreis, sondern eine Gleichung', YEL, {alpha: b * prog(t, T.kreis, 0.6), size: 28});
  }
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseProd(ctx, t);
  phaseRect(ctx, t);
  phaseChoice(ctx, t);
};
