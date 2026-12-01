// DR-V2: Rechteck und Zahnräder. Die Probe (x·x)′ gegen 1·1, das Rechteck u·v mit zwei Streifen und dem Eckstück,
// Streckungen auf drei Zahlengeraden (×3, ×5 → ×15), sin 2x doppelt so steil, e^(x²) mit Tangente 2e bei 1.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {chip} from '../igr/kitGroup';
import {arrowPx, cross, label, linePx, XY} from '../img/kitSet';
import {axes, CHALK, fgraph, gfAt, gp, KOR, LAV, lerpN, MINT, MIST, point, SKY, YEL} from '../igw/kitLimits';
import {E2, F1, G1, U, V} from './math';
import {T} from './timeline';

export const C1: XY = [1380, 580];

/* ---------- Akt 1: die Probe ---------- */
const phaseProbe = (ctx: Ctx, t: number) => {
  const a = prog(t, T.warum - 0.2, 0.6) * (1 - prog(t, T.stell - 0.3, 0.5));
  if (a <= 0.005) return;
  label(ctx, [1380, 420], '(x · x)′ = (x²)′ = 2x', {size: 54, color: YEL, alpha: a * prog(t, T.probe, 0.5), weight: 800, mono: true});
  label(ctx, [1380, 600], '1 · 1 = 1', {size: 54, color: KOR, alpha: a * prog(t, T.produkt, 0.5), weight: 800, mono: true});
  label(ctx, [1380, 530], 'Produkt der Ableitungen', {size: 26, color: MIST, alpha: a * prog(t, T.produkt, 0.5), weight: 700});
  cross(ctx, [1600, 600], 50, KOR, a * prog(t, T.falsch, 0.3));
};

/* ---------- Akt 2: das Rechteck ---------- */
const K = 110;
const O: XY = [1020, 860];
const R = (x0: number, y0: number, x1: number, y1: number): [number, number, number, number] => [O[0] + x0 * K, O[1] - y1 * K, (x1 - x0) * K, (y1 - y0) * K];
const fillRect = (ctx: Ctx, r: [number, number, number, number], color: string, alpha: number, fill: number) => {
  if (alpha <= 0.005) return;
  ctx.globalAlpha = alpha * fill;
  ctx.fillStyle = color;
  ctx.fillRect(...r);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(...r);
  ctx.globalAlpha = 1;
};
const phaseRect = (ctx: Ctx, t: number) => {
  const a = prog(t, T.stell - 0.1, 0.6) * (1 - prog(t, T.ketten - 0.3, 0.5));
  if (a <= 0.005) return;
  const d = lerpN(0, 0.75, prog(t, T.wachsen, 1.2)) - lerpN(0, 0.6, prog(t, T.teilt + 1.0, 2.0));
  const du = d;
  const dv = 0.75 * d;
  fillRect(ctx, R(0, 0, U, V), SKY, a, 0.18);
  label(ctx, [O[0] + (U * K) / 2, O[1] + 30], 'u', {size: 32, color: SKY, alpha: a, italic: true, weight: 800});
  label(ctx, [O[0] - 26, O[1] - (V * K) / 2], 'v', {size: 32, color: SKY, alpha: a, italic: true, weight: 800});
  label(ctx, [O[0] + (U * K) / 2, O[1] - (V * K) / 2], 'Fläche u · v', {size: 30, color: SKY, alpha: a, weight: 800});
  const aG = a * prog(t, T.wachsen, 0.5);
  fillRect(ctx, R(U, 0, U + du, V), MINT, aG * prog(t, T.streifen, 0.5), 0.35);
  fillRect(ctx, R(0, V, U, V + dv), LAV, aG * prog(t, T.streifen2, 0.5), 0.35);
  fillRect(ctx, R(U, V, U + du, V + dv), KOR, aG * prog(t, T.ecke, 0.5), 0.5);
  const big = 1 - prog(t, T.teilt + 1.0, 1.0);
  label(ctx, [O[0] + (U + du) * K + 16, O[1] - (V * K) / 2], 'v · Δu', {size: 28, color: MINT, alpha: aG * prog(t, T.streifen, 0.5), weight: 800, mono: true, align: 'left'});
  label(ctx, [O[0] + (U * K) / 2, O[1] - (V + dv) * K - 22], 'u · Δv', {size: 28, color: LAV, alpha: aG * prog(t, T.streifen2, 0.5), weight: 800, mono: true});
  const cp: XY = [O[0] + (U + du) * K + 16, O[1] - (V + dv) * K - 22];
  label(ctx, cp, 'Δu · Δv', {size: 28, color: KOR, alpha: aG * prog(t, T.ecke, 0.5) * (0.6 + 0.4 * big), weight: 800, mono: true, align: 'left'});
  point(ctx, [O[0] + (U + du / 2) * K, O[1] - (V + dv / 2) * K], {alpha: a * bump(t, T.eck + 0.6, 1.6), r: 8, color: KOR, glow: bump(t, T.eck + 0.6, 1.6)});
  const aU = a * prog(t, T.genau + 1.0, 0.5);
  label(ctx, [cp[0], cp[1] - 40], '≈ u′ · v′ · Δx²', {size: 26, color: KOR, alpha: aU, weight: 800, mono: true, align: 'left'});
  chip(ctx, [1380, 200], 'der einzige Teil, der nicht zählt', KOR, {alpha: a * prog(t, T.genau + 2.4, 0.5), size: 28});
};

/* ---------- Akt 3: Streckungen ---------- */
const LY = [330, 570, 810];
const phaseChain = (ctx: Ctx, t: number) => {
  const a = prog(t, T.ketten - 0.1, 0.6) * (1 - prog(t, T.sinus - 0.3, 0.5));
  if (a <= 0.005) return;
  const names = ['x', 'g(x)', 'f(g(x))'];
  const lens = [24, 24 * G1, 24 * G1 * F1];
  const at = [T.ketten, T.ketten + 1.4, T.danach];
  const cols = [CHALK, MINT, LAV];
  LY.forEach((y, i) => {
    const ai = a * prog(t, at[i], 0.5);
    linePx(ctx, [940, y], [1840, y], {color: MIST, alpha: ai * 0.8, width: 3});
    label(ctx, [930, y], names[i], {size: 28, color: cols[i], alpha: ai, weight: 800, mono: true, align: 'right'});
    const w = lens[i] * prog(t, at[i] + 0.3, 0.8);
    linePx(ctx, [1380 - w / 2, y], [1380 + w / 2, y], {color: cols[i], alpha: ai, width: 12});
    if (i > 0) {
      const p = lens[i - 1] / 2;
      arrowPx(ctx, [1380 - p, LY[i - 1] + 14], [1380 - w / 2, y - 14], {color: cols[i], alpha: ai * 0.7, width: 2.5, head: 12, dash: [6, 6]});
      arrowPx(ctx, [1380 + p, LY[i - 1] + 14], [1380 + w / 2, y - 14], {color: cols[i], alpha: ai * 0.7, width: 2.5, head: 12, dash: [6, 6]});
      label(ctx, [1600, (LY[i - 1] + y) / 2], i === 1 ? `× g′(x) = ${G1}` : `× f′(g(x)) = ${F1}`, {size: 28, color: cols[i], alpha: ai, weight: 800, mono: true, align: 'left'});
    }
  });
  label(ctx, [1380, LY[0] - 40], 'kleines Stück', {size: 24, color: MIST, alpha: a * prog(t, T.ketten, 0.5), weight: 700});
  chip(ctx, [1380, 960], `zusammen × ${G1} · ${F1} = ${G1 * F1}`, YEL, {alpha: a * prog(t, T.zwei, 0.5), size: 30});
};

/* ---------- Akt 4: zwei Beispiele ---------- */
const GS = gfAt([920, 360], 0, 0, 146, 115);
const GE = gfAt([1380, 990], 0, 0, 300, 52);
const phaseExamples = (ctx: Ctx, t: number) => {
  const a = prog(t, T.sinus - 0.1, 0.6) * (1 - prog(t, T.schluss + 0.4, 0.6) * 0.6);
  if (a <= 0.005) return;
  axes(ctx, GS, [0, 6.45], [-1.2, 1.3], {alpha: a, xt: [{v: Math.PI, s: 'π'}, {v: 2 * Math.PI, s: '2π'}], yt: [1, -1], size: 20});
  fgraph(ctx, GS, Math.sin, 0, 6.3, {alpha: a * 0.6, color: MIST, width: 3});
  fgraph(ctx, GS, (x) => Math.sin(2 * x), 0, 6.3, {alpha: a * prog(t, T.innere, 0.6), draw: prog(t, T.innere, 1.6), N: 300});
  const aT = a * prog(t, T.abl, 0.5);
  fgraph(ctx, GS, (x) => x, 0, 1.15, {alpha: aT, color: MIST, width: 3, dash: [8, 6], N: 4});
  fgraph(ctx, GS, (x) => 2 * x, 0, 0.62, {alpha: aT, color: LAV, width: 4, N: 4});
  label(ctx, gp(GS, 1.2, 1.25), 'sin x: Steigung 1', {size: 22, color: MIST, alpha: aT, weight: 800, align: 'left'});
  label(ctx, gp(GS, 0.7, 1.58), 'sin 2x: Steigung 2', {size: 22, color: LAV, alpha: aT, weight: 800, align: 'left'});
  // e^(x²)
  const aE = a * prog(t, T.ehoch, 0.5);
  axes(ctx, GE, [-1.45, 1.55], [0, 8], {alpha: aE, xt: [-1, 1], yt: [{v: Math.E, s: 'e'}], size: 20});
  fgraph(ctx, GE, (x) => Math.exp(x * x), -1.4, 1.42, {alpha: aE, yr: [0, 7.6], draw: prog(t, T.ehoch, 1.2)});
  const aW = aE * prog(t, T.beiX, 0.5);
  fgraph(ctx, GE, (x) => Math.E + Math.E * (x - 1), 0.1, 1.55, {alpha: aW * prog(t, T.beiX + 3.6, 0.5), color: KOR, width: 3, dash: [8, 6], N: 4, yr: [0, 8]});
  fgraph(ctx, GE, (x) => Math.E + E2 * (x - 1), 0.55, 1.5, {alpha: aW, color: LAV, width: 4, N: 4, yr: [0, 8]});
  point(ctx, gp(GE, 1, Math.E), {alpha: aE, r: 9, color: YEL});
  label(ctx, gp(GE, 0.15, 6.8), 'Steigung 2e ≈ 5,4', {size: 24, color: LAV, alpha: aW, weight: 800, align: 'left'});
  label(ctx, gp(GE, 0.15, 5.9), 'Steigung e: falsch', {size: 24, color: KOR, alpha: aW * prog(t, T.beiX + 3.6, 0.5), weight: 800, align: 'left'});
  label(ctx, gp(GE, -1.05, 6.2), 'e^(x²)', {size: 26, color: SKY, alpha: aE, weight: 800, mono: true});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseProbe(ctx, t);
  phaseRect(ctx, t);
  phaseChain(ctx, t);
  phaseExamples(ctx, t);
};
