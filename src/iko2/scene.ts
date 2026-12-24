// KO-V2: Mischen und multiplizieren. Mal 3 mischt die Karten 1 bis 6 in 𝔽₇, das Produkt beweist 3⁶ = 1 (Fermat),
// das Inverse 3⁵ = 5, die Potenzwege von 3, 2 und 6 auf der Uhr und Fermat als Primzahltest für 15.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, prog} from '../ds/motion';
import {arrowPx, label, XY} from '../img/kitSet';
import {chip, clockPath, clockPos} from '../igr/kitGroup';
import {card, CHALK, chord, clockRing, KOR, LAV, lerp2, MINT, MIST, SKY, sm, YEL} from '../iko/kitField';
import {CARDS, MUL3} from './math';
import {T} from './timeline';

export const C2: XY = [1330, 560];
const cx = (i: number) => 980 + i * 140;
const YT = 300;
const YB = 590;

/* ---------- Akt 1 und 2: Karten mischen, Produkt ---------- */
const phaseCards = (ctx: Ctx, t: number) => {
  const a = prog(t, T.auf - 0.2, 0.6) * (1 - prog(t, T.klappt - 0.4, 0.5));
  if (a <= 0.005) return;
  label(ctx, [1330, 190], 'clock with 7 hours, all except 0', {size: 28, color: MIST, alpha: a * (1 - prog(t, T.prod - 0.4, 0.4)), weight: 700});
  CARDS.forEach((k, i) => card(ctx, [cx(i), YT], String(k), {alpha: a * prog(t, T.auf + i * 0.15, 0.4)}));
  // sortieren und zurück
  const sort = sm(prog(t, T.amende, 1.0, (x) => x)) * (1 - sm(prog(t, T.kennst + 2.0, 1.0, (x) => x)));
  MUL3.forEach((v, i) => {
    const at = T.aus1 + i * 0.75;
    const show = prog(t, at + 0.3, 0.4);
    arrowPx(ctx, [cx(i), YT + 74], [cx(i), YB - 78], {color: LAV, alpha: a * 0.8 * (1 - sort) * (1 - prog(t, T.daraus, 0.5)), width: 3.5, head: 16, draw: prog(t, at, 0.5)});
    label(ctx, [cx(i) + 30, (YT + YB) / 2], '·3', {size: 24, color: LAV, alpha: a * prog(t, at, 0.4) * (1 - sort) * (1 - prog(t, T.daraus, 0.5)), weight: 700, mono: true, align: 'left'});
    const q = lerp2([cx(i), YB], [cx(v - 1), YB], sort);
    const p: XY = [q[0], q[1] - Math.sin(Math.PI * sort) * 70 * Math.sign(v - 1 - i)];
    card(ctx, p, String(v), {alpha: a * show, color: sort > 0.5 ? MINT : CHALK, glow: bump(t, T.amende + 1.0, 1.4) * 0.6});
    label(ctx, [p[0], YB - 92], `3·${CARDS[i]}`, {size: 24, color: LAV, alpha: a * prog(t, T.aber + i * 0.15, 0.4), weight: 700, mono: true});
  });
  chip(ctx, [1330, 450], 'the same cards', MINT, {alpha: a * sort, size: 26});
  chip(ctx, [1330, 760], 'times 3 only shuffles', LAV, {alpha: a * prog(t, T.mischt, 0.5) * (1 - prog(t, T.daraus, 0.5)), size: 30});
  // Produkt
  label(ctx, [1330, 190], '1 · 2 · 3 · 4 · 5 · 6 = 720 = 6', {size: 34, color: CHALK, alpha: a * prog(t, T.prod, 0.5), weight: 800, mono: true});
  label(ctx, [1330, 720], 'product is 6 as well', {size: 30, color: MINT, alpha: a * prog(t, T.gemischt, 0.5) * (1 - prog(t, T.zusammen - 0.3, 0.4)), weight: 700});
  label(ctx, [1330, 720], '(3·1)(3·2)···(3·6) = 3⁶ · 720', {size: 34, color: LAV, alpha: a * prog(t, T.zusammen, 0.5), weight: 800, mono: true});
  const div = prog(t, T.teilen, 0.6);
  label(ctx, [1330, 800], '3⁶ · 6 = 6', {size: 40, color: CHALK, alpha: a * prog(t, T.d6m6, 0.5) * (1 - div), weight: 800, mono: true});
  label(ctx, [1330, 800], '3⁶ = 1', {size: 48, color: YEL, alpha: a * div, weight: 800, mono: true});
  label(ctx, [1330, 870], '729 = 104 · 7 + 1', {size: 30, color: MIST, alpha: a * prog(t, T.tats, 0.5), weight: 700, mono: true});
};

/* ---------- Akt 3 und 4: Fermat, Inverses, Wege ---------- */
const R = 210;
const phaseClock = (ctx: Ctx, t: number) => {
  const a = prog(t, T.klappt - 0.2, 0.6) * (1 - prog(t, T.test - 0.3, 0.5));
  if (a <= 0.005) return;
  const walk3 = prog(t, T.mal3 + 0.2, 4.0, (x) => x);
  const w2 = prog(t, T.mal2 + 0.3, 1.6, (x) => x);
  const w6 = prog(t, T.mal6 + 0.3, 1.0, (x) => x);
  const inv = t > T.inv3 && t < T.ablaufen;
  const station = t > T.nach6 + 0.8;
  clockRing(ctx, C2, R, 7, {
    alpha: a,
    dot: 12,
    size: 32,
    col: (k) => (k === 0 ? MIST : k === 1 && t > T.apm1 ? MINT : (inv && (k === 3 || k === 5)) || (station && k === 5) ? YEL : CHALK),
    dotA: (k) => (k === 0 ? 0.35 : 1),
    glow: (k) => (k === 5 && (inv || station) ? 0.8 : 0),
  });
  label(ctx, C2, 'a⁶ = 1', {size: 46, color: YEL, alpha: a * prog(t, T.apm1, 0.5) * (1 - prog(t, T.liefert, 0.5)), weight: 800, mono: true});
  chord(ctx, C2, R, 7, 3, 5, {alpha: a * prog(t, T.wirklich, 0.4) * (1 - prog(t, T.ablaufen, 0.4)), color: YEL, width: 5, draw: prog(t, T.wirklich, 0.7)});
  label(ctx, C2, '3⁵ = 243 = 5', {size: 36, color: YEL, alpha: a * prog(t, T.d243, 0.5) * (1 - prog(t, T.ablaufen, 0.4)), weight: 800, mono: true});
  label(ctx, [C2[0], C2[1] + 50], '3 · 5 = 15 = 1', {size: 30, color: MINT, alpha: a * prog(t, T.wirklich + 0.6, 0.5) * (1 - prog(t, T.ablaufen, 0.4)), weight: 700, mono: true});
  // Wege
  const fade3 = 1 - 0.65 * prog(t, T.mal2, 0.5);
  clockPath(ctx, C2, R, 7, [1, 3, 2, 6, 4, 5, 1], {alpha: a * fade3, color: LAV, draw: walk3, width: 5});
  const n3 = Math.min(6, Math.floor(walk3 * 6 + 0.001));
  label(ctx, [C2[0] + R + 170, C2[1] - 150], `times 3: ${n3} steps`, {size: 28, color: LAV, alpha: a * prog(t, T.mal3, 0.4), weight: 700, mono: true});
  label(ctx, clockPos(C2, R + 95, 7, 5), 'inverse', {size: 24, color: YEL, alpha: a * prog(t, T.nach6 + 0.8, 0.5) * (1 - prog(t, T.mal2, 0.5)), weight: 700});
  clockPath(ctx, C2, R, 7, [1, 2, 4, 1], {alpha: a, color: SKY, draw: w2, width: 5, fill: 0.08 * w2});
  label(ctx, [C2[0] + R + 170, C2[1] - 90], 'times 2: 3 steps', {size: 28, color: SKY, alpha: a * prog(t, T.mal2, 0.4), weight: 700, mono: true});
  clockPath(ctx, C2, R, 7, [1, 6, 1], {alpha: a, color: MINT, draw: w6, width: 6});
  label(ctx, [C2[0] + R + 170, C2[1] - 30], 'times 6: 2 steps', {size: 28, color: MINT, alpha: a * prog(t, T.mal6, 0.4), weight: 700, mono: true});
  chip(ctx, [C2[0] + R + 170, C2[1] + 60], '6, 3, 2 divide 6', YEL, {alpha: a * prog(t, T.laengen + 0.8, 0.5), size: 28});
};

/* ---------- Akt 5: Primzahltest ---------- */
const phaseTest = (ctx: Ctx, t: number) => {
  const a = prog(t, T.test - 0.2, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  const hit = t > T.uhr15 + 1.6;
  clockRing(ctx, C2, 200, 15, {alpha: a * prog(t, T.f15, 0.5), dot: 9, size: 24, rim: KOR, col: (k) => (hit && k === 4 ? KOR : hit && k === 1 ? MIST : CHALK), glow: (k) => (hit && k === 4 ? bump(t, T.uhr15 + 1.8, 1.4) + 0.4 : 0)});
  label(ctx, C2, '2¹⁴ = ?', {size: 40, color: CHALK, alpha: a * prog(t, T.uhr15, 0.5) * (1 - prog(t, T.uhr15 + 1.6, 0.4)), weight: 800, mono: true});
  label(ctx, C2, '2¹⁴ = 4', {size: 40, color: KOR, alpha: a * prog(t, T.uhr15 + 1.6, 0.4), weight: 800, mono: true});
  label(ctx, [C2[0], C2[1] + R + 110], '16 384 = 1092 · 15 + 4', {size: 32, color: MIST, alpha: a * prog(t, T.uhr15 + 2.2, 0.5), weight: 700, mono: true});
  label(ctx, [C2[0], 200], '≠ 1  ⇒  15 is not a prime number', {size: 34, color: KOR, alpha: a * prog(t, T.keine, 0.5), weight: 800});
  void clamp;
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseCards(ctx, t);
  phaseClock(ctx, t);
  phaseTest(ctx, t);
};
