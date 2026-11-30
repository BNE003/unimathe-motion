// IN-V4: Wer schneller wächst. Balkenpaare 2^n und n² für n = 1 … 7, die Zuwächse beim Schritt 5 → 6, die
// Hilfsungleichung als Punktbild, die Kette (Schritt ab 3, Anfang ab 5) und Bernoulli am Graphen mit Gegenbeispiel.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, life, prog} from '../ds/motion';
import {dotPx} from '../ilg/kitLogic';
import {label, linePx, XY} from '../img/kitSet';
import {bar, chainArrow, chainCard, chainLayout, CHALK, KOR, LAV, MINT, MIST, SKY, Slot, YEL} from '../iin/kitInduction';
import {bern, PAIRS} from './math';
import {T} from './timeline';

export const C4: XY = [1400, 580];

/* ---------- Balkenpaare ---------- */
const BASE = 740;
const PX = 2.6; // Pixel je Einheit
const px = (n: number) => 1040 + (n - 1) * 128;
const revealAt = (n: number) => (n === 1 ? T.eins : n === 2 || n === 4 ? T.gleich + (n === 4 ? 1.2 : 0.2) : n === 3 ? T.drei : n === 5 ? T.ab5 + 0.6 : n === 6 ? T.sechs : T.sechs + 1.6);
const CH7: Slot[] = chainLayout(7, {x0: 990, y: 900, w0: 88, gap0: 42});
const phaseBars = (ctx: Ctx, t: number) => {
  const a = prog(t, T.beh, 0.6) * (1 - prog(t, T.wie - 0.2, 0.6));
  if (a <= 0.005) return;
  label(ctx, [1000, 300], '2ⁿ', {size: 34, color: YEL, alpha: a, weight: 800, align: 'left'});
  label(ctx, [1070, 300], 'n²', {size: 34, color: LAV, alpha: a, weight: 800, align: 'left'});
  linePx(ctx, [990, BASE], [1860, BASE], {color: MIST, alpha: a * 0.7, width: 2});
  PAIRS.forEach(({n, l, r}) => {
    const k = prog(t, revealAt(n), 0.7);
    const x = px(n);
    bar(ctx, x - 24, BASE, 40, l * PX * k, YEL, a * prog(t, revealAt(n), 0.3));
    bar(ctx, x + 24, BASE, 40, r * PX * k, LAV, a * prog(t, revealAt(n), 0.3));
    const va = a * prog(t, revealAt(n) + 0.5, 0.4);
    label(ctx, [x - 24, BASE - l * PX - 22], String(l), {size: 22, color: YEL, alpha: va, weight: 700, mono: true});
    label(ctx, [x + 24, BASE - r * PX - 22], String(r), {size: 22, color: LAV, alpha: va, weight: 700, mono: true});
    label(ctx, [x, BASE + 28], `n = ${n}`, {size: 22, color: MIST, alpha: va, weight: 600});
    const res = l > r ? 'w' : l === r ? '=' : 'f';
    label(ctx, [x, BASE + 62], res === '=' ? 'gleich' : res, {size: res === '=' ? 22 : 30, color: res === 'w' ? MINT : KOR, alpha: va, weight: 700, mono: res !== '='});
  });
  // Kette beginnt bei 5
  const ca = a * prog(t, T.gilt, 0.6);
  CH7.forEach((sl, i) => {
    const n = i + 1;
    chainCard(ctx, sl, `A(${n})`, {alpha: ca, state: n >= 5 ? prog(t, T.gilt + 0.6 + (n - 5) * 0.3, 0.4) : 0, dim: n < 5 ? 1 : 0, size: 26, glow: n === 5 ? bump(t, T.gilt + 0.7, 1.4) : 0});
    if (i < 6) chainArrow(ctx, sl, CH7[i + 1], {alpha: ca * (n >= 5 ? 1 : 0.35), ok: n >= 5 ? 1 : 0});
  });
};

/* ---------- Zuwächse ---------- */
const PX2 = 5.6;
const phaseGrowth = (ctx: Ctx, t: number) => {
  const a = prog(t, T.wie, 0.6) * (1 - prog(t, T.kette - 0.2, 0.6));
  if (a <= 0.005) return;
  const B = 860;
  const xl = 1090;
  const xr = 1250;
  const gl = prog(t, T.links + 0.4, 1.0);
  const gr = prog(t, T.rechts + 1.0, 1.0);
  linePx(ctx, [1000, B], [1360, B], {color: MIST, alpha: a * 0.7, width: 2});
  bar(ctx, xl, B, 64, 32 * PX2, YEL, a);
  bar(ctx, xl, B - 32 * PX2, 64, 32 * PX2 * gl, SKY, a * prog(t, T.links + 0.4, 0.3), {glow: 1});
  bar(ctx, xr, B, 64, 25 * PX2, LAV, a);
  bar(ctx, xr, B - 25 * PX2, 64, 11 * PX2 * gr, MINT, a * prog(t, T.rechts + 1.0, 0.3));
  label(ctx, [xl, B + 30], '2⁵ = 32', {size: 24, color: YEL, alpha: a, weight: 700});
  label(ctx, [xr, B + 30], '5² = 25', {size: 24, color: LAV, alpha: a, weight: 700});
  label(ctx, [xl, B - 64 * PX2 * 1 - 26 + 32 * PX2 * (1 - gl)], '+ 32', {size: 28, color: SKY, alpha: a * gl, weight: 800});
  label(ctx, [xr, B - 36 * PX2 - 26], '+ 11', {size: 28, color: MINT, alpha: a * gr, weight: 800});
  label(ctx, [xl + 80, B - 64 * PX2 + 14], '64', {size: 24, color: CHALK, alpha: a * gl, weight: 700, mono: true, align: 'left'});
  label(ctx, [xr + 44, B - 36 * PX2 + 14], '36', {size: 24, color: CHALK, alpha: a * gr, weight: 700, mono: true, align: 'left'});
  label(ctx, [1170, 300], 'Schritt von 5 zu 6', {size: 28, color: MIST, alpha: a, weight: 600});
  // Hilfsungleichung als Punktbild: Quadrat 3 × 3 gegen Winkel 2·3 + 1
  const q = a * prog(t, T.quad, 0.6);
  const S = 40;
  const qc: XY = [1560, 520];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) dotPx(ctx, [qc[0] + (i - 1) * S, qc[1] + (j - 1) * S], 11, SKY, q);
  label(ctx, [qc[0], qc[1] + 2 * S + 6], 'n² = 9', {size: 26, color: SKY, alpha: q, weight: 700});
  const lc: XY = [1740, 540];
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++) {
      const inL = i === 3 || j === 0;
      if (inL) dotPx(ctx, [lc[0] + (i - 1.5) * S, lc[1] + (j - 1.5) * S], 11, LAV, q);
    }
  label(ctx, [lc[0], qc[1] + 2 * S + 6], '2n + 1 = 7', {size: 26, color: LAV, alpha: q, weight: 700});
  label(ctx, [1650, 700], 'n = 3:  9 ≥ 7', {size: 30, color: MINT, alpha: q * prog(t, T.quad + 1.2, 0.5), weight: 700});
  label(ctx, [1650, 750], 'n = 2:  4 < 5', {size: 26, color: KOR, alpha: q * prog(t, T.quad + 2.2, 0.5), weight: 600});
  label(ctx, [1650, 380], 'n² ≥ 2n + 1 ?', {size: 32, color: CHALK, alpha: a * prog(t, T.bleibt, 0.6), weight: 700});
};

/* ---------- Kette: Schritt ab 3, Anfang ab 5 ---------- */
const CHK: Slot[] = chainLayout(7, {x0: 990, y: 660, w0: 88, gap0: 42});
const phaseChain = (ctx: Ctx, t: number) => {
  const a = prog(t, T.kette, 0.6) * (1 - prog(t, T.bern - 0.2, 0.6));
  if (a <= 0.005) return;
  const w = prog(t, T.uebr, 0.6);
  const truth = [1, -1, -1, -1, 1, 1, 1];
  CHK.forEach((sl, i) => {
    const n = i + 1;
    chainCard(ctx, sl, `A(${n})`, {alpha: a * prog(t, T.kette + i * 0.08, 0.4), state: truth[i] * (n >= 5 ? 1 : w), size: 26, glow: n === 5 ? bump(t, T.uebr + 2.0, 1.4) : 0});
    if (i < 6) chainArrow(ctx, sl, CHK[i + 1], {alpha: a, ok: n >= 3 ? prog(t, T.uebr + 0.3, 0.6) : 0, glow: n >= 3 ? bump(t, T.uebr + 0.6, 1.4) * 0.8 : 0});
  });
  label(ctx, [(CHK[2].c[0] + CHK[6].c[0]) / 2, 580], 'Schritt gilt ab 3', {size: 28, color: MINT, alpha: a * prog(t, T.uebr + 0.6, 0.5), weight: 700});
  label(ctx, [CHK[4].c[0], 760], 'erster wahrer Anfang', {size: 26, color: YEL, alpha: a * prog(t, T.uebr + 2.0, 0.5), weight: 700});
};

/* ---------- Bernoulli ---------- */
const GX0 = 1000;
const GX1 = 1840;
const GY0 = 260;
const GY1 = 900;
const XMIN = -4.6;
const XMAX = 1.4;
const YMIN = -30;
const YMAX = 14;
const gx = (x: number) => GX0 + ((x - XMIN) / (XMAX - XMIN)) * (GX1 - GX0);
const gy = (y: number) => GY1 - ((y - YMIN) / (YMAX - YMIN)) * (GY1 - GY0);
const curve = (ctx: Ctx, f: (x: number) => number, color: string, alpha: number, draw: number, width = 4) => {
  if (alpha <= 0.005 || draw <= 0.005) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(GX0, GY0, GX1 - GX0, GY1 - GY0);
  ctx.clip();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  const N = 240;
  for (let i = 0; i <= N * draw; i++) {
    const x = XMIN + ((XMAX - XMIN) * i) / N;
    const p: XY = [gx(x), gy(f(x))];
    if (i === 0) ctx.moveTo(p[0], p[1]);
    else ctx.lineTo(p[0], p[1]);
  }
  ctx.stroke();
  ctx.restore();
  ctx.globalAlpha = 1;
};
const phaseBernoulli = (ctx: Ctx, t: number) => {
  const a = prog(t, T.bern + 0.2, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  // erlaubter Bereich x ≥ −1
  const sh = a * prog(t, T.bern + 3.0, 0.8);
  ctx.globalAlpha = sh * 0.08;
  ctx.fillStyle = MINT;
  ctx.fillRect(gx(-1), GY0, GX1 - gx(-1), GY1 - GY0);
  ctx.globalAlpha = 1;
  label(ctx, [gx(-1) + 12, GY0 + 24], 'x ≥ −1', {size: 26, color: MINT, alpha: sh, weight: 700, align: 'left'});
  // Achsen
  linePx(ctx, [GX0, gy(0)], [GX1, gy(0)], {color: MIST, alpha: a * 0.8, width: 2});
  linePx(ctx, [gx(0), GY0], [gx(0), GY1], {color: MIST, alpha: a * 0.8, width: 2});
  for (const x of [-4, -3, -2, -1, 1]) label(ctx, [gx(x), gy(0) + 24], String(x).replace('-', '−'), {size: 20, color: MIST, alpha: a, weight: 500, mono: true});
  for (const y of [-20, -10, 10]) label(ctx, [gx(0) - 14, gy(y)], String(y).replace('-', '−'), {size: 20, color: MIST, alpha: a, weight: 500, mono: true, align: 'right'});
  curve(ctx, (x) => bern(x, 3), SKY, a, prog(t, T.bern + 1.0, 1.6));
  curve(ctx, (x) => 1 + 3 * x, LAV, a, prog(t, T.bild, 1.2), 3.5);
  label(ctx, [gx(1.15), gy(12) - 6], '(1 + x)³', {size: 26, color: SKY, alpha: a * prog(t, T.bern + 2.2, 0.5), weight: 700, align: 'right'});
  label(ctx, [gx(1.3), gy(5.5)], '1 + 3x', {size: 26, color: LAV, alpha: a * prog(t, T.bild + 1.0, 0.5), weight: 700, align: 'right'});
  dotPx(ctx, [gx(0), gy(1)], 8, YEL, a * prog(t, T.bild + 1.4, 0.4), bump(t, T.bild + 1.6, 1.4));
  // Gegenbeispiel bei x = −4
  const g = a * prog(t, T.fuer3, 0.6);
  linePx(ctx, [gx(-4), gy(0)], [gx(-4), gy(-27)], {color: KOR, alpha: g * 0.8, width: 2, dash: [6, 6]});
  dotPx(ctx, [gx(-4), gy(-27)], 10, SKY, g, bump(t, T.fuer3 + 1.6, 1.4));
  dotPx(ctx, [gx(-4), gy(-11)], 10, LAV, g, bump(t, T.fuer3 + 2.6, 1.4));
  label(ctx, [gx(-4) + 22, gy(-27)], '−27', {size: 26, color: KOR, alpha: g * prog(t, T.fuer3 + 1.6, 0.4), weight: 700, align: 'left', mono: true});
  label(ctx, [gx(-4) + 22, gy(-11)], '−11', {size: 26, color: LAV, alpha: g * prog(t, T.fuer3 + 2.6, 0.4), weight: 700, align: 'left', mono: true});
  label(ctx, [gx(-2.6), gy(-19)], 'Kurve unter der Geraden', {size: 24, color: KOR, alpha: g * prog(t, T.fuer3 + 3.2, 0.5) * clamp(1), weight: 700, align: 'left'});
  // Hinweis Vorzeichen
  label(ctx, [gx(-2.8), GY0 + 24], '1 + x < 0', {size: 26, color: KOR, alpha: a * life(t, T.erlaubt + 1.0, T.ausm, 0.5, 0.5), weight: 700});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseBars(ctx, t);
  phaseGrowth(ctx, t);
  phaseChain(ctx, t);
  phaseBernoulli(ctx, t);
};
