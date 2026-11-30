// RI-V2: Wenn die Uhr sich faltet. Jede Zeile der Tafel von ℤ/6 als Bewegung der Uhr: mal 2 wickelt das Band zweimal
// herum, mal 3 dreimal, mal 5 spiegelt. Kern von mal 2 = {0, 3}, Kürzen scheitert, Nullteiler aus frühen Wegen, ℤ/7 faltet nicht.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, life, prog} from '../ds/motion';
import {dotPx} from '../ilg/kitLogic';
import {label, linePx, XY} from '../img/kitSet';
import {chip, clockArc, clockFace, clockPath, clockPos, mod, walk} from '../igr/kitGroup';
import {bandPos, CHALK, KOR, LAV, MINT, MIST, mulArrow, pulse, SKY, sm, windBand, YEL} from '../iri/kitRing';
import {ROW} from './math';
import {T} from './timeline';

export const C2: XY = [1150, 540];
const R = 230;
const IX = 1480; // Spalte rechts

// Zeile der Tafel als Band „mal a: …“
const rowBand = (ctx: Ctx, y: number, a: number, n: number, shown: (k: number) => number, alpha: number) => {
  if (alpha <= 0.005) return;
  label(ctx, [IX, y], `mal ${a}:`, {size: 30, color: LAV, alpha, weight: 800, align: 'left'});
  ROW(n, a).forEach((v, k) => label(ctx, [IX + 120 + k * 36, y], String(v), {size: 30, color: v === 0 ? MINT : CHALK, alpha: alpha * shown(k), weight: 700, mono: true}));
};

/* ---------- Akt 1: mal 2 und das Band ---------- */
const AT2 = () => [T.jede + 0.6, T.e1 + 0.3, T.e1 + 1.5, T.drei + 0.3, T.vier + 0.2, T.vier + 1.3];
const phaseTwo = (ctx: Ctx, t: number) => {
  const a = prog(t, T.auf - 0.2, 0.6) * (1 - prog(t, T.m3 - 0.3, 0.5));
  if (a <= 0.005) return;
  const arrA = 1 - prog(t, T.band - 0.2, 0.6);
  const at = AT2();
  const landed = (j: number) => [0, 1, 2, 3, 4, 5].filter((k) => mod(2 * k, 6) === j && t > at[k] + 0.6).length;
  const wind = sm(prog(t, T.band + 1.0, 2.6, (x) => x));
  const col = sm(prog(t, T.fallen - 0.2, 1.4, (x) => x));
  if (arrA > 0.005) {
    clockFace(ctx, C2, R, 6, {
      alpha: a * arrA,
      dot: 12,
      size: 34,
      col: (k) => (landed(k) >= 2 ? KOR : landed(k) === 1 ? CHALK : MIST),
      dotA: (k) => (k % 2 === 1 && t > T.vier + 2 ? 0.45 : 1),
    });
    [0, 1, 2, 3, 4, 5].forEach((k) => mulArrow(ctx, C2, R, 6, k, 2, {alpha: a * arrA, draw: prog(t, at[k], 0.7), color: LAV, width: 4}));
    [0, 2, 4].forEach((j) => pulse(ctx, clockPos(C2, R, 6, j), KOR, a * arrA * (landed(j) >= 2 ? 0.5 + bump(t, at[mod(j / 2 + 3, 6)] + 0.6, 1.0) * 0.5 : 0), 24));
  }
  // das Band
  const bA = a * prog(t, T.band - 0.2, 0.6);
  if (bA > 0.005) {
    windBand(ctx, C2, R, 6, 2, wind, {alpha: bA, gap: 34, collapse: col, marks: false});
    for (let h = 0; h < 6; h++) {
      const th = (h / 6) * Math.PI * 2;
      const turn = Math.floor((2 * h) / 6);
      dotPx(ctx, bandPos(C2, R, 6, 2, wind, 34, col, th), 11, turn ? SKY : CHALK, bA);
      const q = bandPos(C2, R + 46 + 40 * turn * col, 6, 2, wind, 34, col, th);
      label(ctx, q, String(h), {size: 30, color: turn ? SKY : CHALK, alpha: bA, weight: 700, mono: true});
    }
    [0, 2, 4].forEach((j) => pulse(ctx, clockPos(C2, R, 6, j), KOR, bA * col * (0.4 + 0.6 * bump(t, T.fallen + 1.0 + j * 0.25, 1.2)), 26));
    label(ctx, [IX, 640], 'zweimal herumgewickelt', {size: 30, color: LAV, alpha: bA * prog(t, T.band + 1.4, 0.5), weight: 700, align: 'left'});
    label(ctx, [IX, 700], 'zwei Stunden auf einem Platz', {size: 28, color: KOR, alpha: bA * prog(t, T.fallen + 0.6, 0.5), weight: 700, align: 'left'});
  }
  rowBand(ctx, 300, 2, 6, (k) => prog(t, at[k] + 0.4, 0.4), a * prog(t, T.jede, 0.5));
  label(ctx, [IX, 360], 'Zeile 2 der Tafel', {size: 24, color: MIST, alpha: a * prog(t, T.jede + 0.4, 0.5), weight: 600, align: 'left'});
};

/* ---------- Akt 2: mal 3 und mal 5 ---------- */
const phaseThreeFive = (ctx: Ctx, t: number) => {
  const a = prog(t, T.m3 - 0.2, 0.5) * (1 - prog(t, T.schauen - 0.3, 0.5));
  if (a <= 0.005) return;
  const a3 = life(t, T.m3 - 0.2, T.m5, 0.5, 0.4);
  const wind = sm(prog(t, T.m3 + 0.3, 2.0, (x) => x));
  const col = sm(prog(t, T.m3 + 2.4, 1.0, (x) => x));
  if (a3 > 0.005) {
    windBand(ctx, C2, R, 6, 3, wind, {alpha: a * a3, gap: 26, collapse: col, marks: false});
    for (let h = 0; h < 6; h++) {
      const th = (h / 6) * Math.PI * 2;
      const turn = Math.floor((3 * h) / 6);
      const c = [CHALK, SKY, LAV][turn];
      dotPx(ctx, bandPos(C2, R, 6, 3, wind, 26, col, th), 11, c, a * a3);
      label(ctx, bandPos(C2, R + 46 + 36 * turn * col, 6, 3, wind, 26, col, th), String(h), {size: 28, color: c, alpha: a * a3, weight: 700, mono: true});
    }
    rowBand(ctx, 300, 3, 6, () => 1, a * a3);
    label(ctx, [IX, 640], 'übrig: 0 und 3', {size: 30, color: KOR, alpha: a * a3 * prog(t, T.m3 + 3.0, 0.5), weight: 700, align: 'left'});
  }
  const a5 = prog(t, T.m5, 0.5);
  if (a5 > 0.005) {
    clockFace(ctx, C2, R, 6, {alpha: a * a5, dot: 12, size: 34, col: (k) => (k === 0 ? MINT : CHALK)});
    [0, 1, 2, 3, 4, 5].forEach((k) => mulArrow(ctx, C2, R, 6, k, 5, {alpha: a * a5, draw: prog(t, T.m5 + 0.4 + k * 0.2, 0.6), color: LAV, width: 4}));
    linePx(ctx, [C2[0], C2[1] - R - 70], [C2[0], C2[1] + R + 70], {color: CHALK, alpha: a * a5 * 0.6 * prog(t, T.spiegelt, 0.5), width: 2.5, dash: [10, 8]});
    rowBand(ctx, 300, 5, 6, () => 1, a * a5);
    label(ctx, [IX, 640], 'nichts fällt aufeinander', {size: 30, color: YEL, alpha: a * a5 * prog(t, T.m5 + 1.8, 0.5), weight: 700, align: 'left'});
    chip(ctx, [IX + 110, 730], '5 = −1: spiegeln', LAV, {alpha: a * a5 * prog(t, T.spiegelt + 1.2, 0.5), size: 30});
  }
};

/* ---------- Akt 3: der Kern ---------- */
const phaseKernel = (ctx: Ctx, t: number) => {
  const a = prog(t, T.schauen - 0.2, 0.5) * (1 - prog(t, T.woher - 0.3, 0.5));
  if (a <= 0.005) return;
  const kA = prog(t, T.schauen + 1.2, 0.6);
  const s4 = prog(t, T.folgen, 0.5);
  const inKer = (k: number) => k === 0 || k === 3;
  const kurz = (k: number) => k === 1 || k === 4;
  const diff = prog(t, T.hier, 0.5);
  clockFace(ctx, C2, R, 6, {
    alpha: a,
    dot: 12,
    size: 34,
    col: (k) => (s4 > 0.5 ? (kurz(k) || k === 2 ? YEL : inKer(k) && diff > 0.5 && k === 3 ? MINT : MIST) : inKer(k) && kA > 0.5 ? MINT : MIST),
    glow: (k) => (k === 3 ? bump(t, T.zm3 + 0.4, 1.6) + (diff > 0.5 ? bump(t, T.hier + 2.6, 1.6) : 0) : 0),
  });
  [0, 1, 2, 3, 4, 5].forEach((k) => {
    const hl = s4 > 0.5 ? kurz(k) : inKer(k) && kA > 0.5;
    const c = s4 > 0.5 ? (hl ? YEL : LAV) : hl ? MINT : LAV;
    mulArrow(ctx, C2, R, 6, k, 2, {alpha: a * (hl ? 1 : 0.3), color: c, width: hl ? 5 : 3.5});
  });
  rowBand(ctx, 300, 2, 6, () => 1, a);
  const kk = a * (1 - s4);
  label(ctx, [IX, 420], 'Kern von mal 2:', {size: 30, color: MIST, alpha: kk * kA, weight: 700, align: 'left'});
  label(ctx, [IX, 470], '{0, 3}', {size: 40, color: MINT, alpha: kk * kA, weight: 800, mono: true, align: 'left'});
  label(ctx, [IX, 550], '2 · 3 = 0', {size: 38, color: YEL, alpha: kk * prog(t, T.zm3, 0.5), weight: 800, mono: true, align: 'left'});
  label(ctx, [IX, 610], 'Nullteiler: 2 und 3', {size: 30, color: KOR, alpha: kk * prog(t, T.solche + 0.6, 0.5), weight: 700, align: 'left'});
  label(ctx, [IX, 690], 'Kern von mal 3: {0, 2, 4}', {size: 26, color: MIST, alpha: kk * prog(t, T.kern + 1.2, 0.5), weight: 600, align: 'left', mono: true});
  label(ctx, [IX, 735], 'Kern von mal 5: {0}', {size: 26, color: MIST, alpha: kk * prog(t, T.kern + 1.8, 0.5), weight: 600, align: 'left', mono: true});
  // Kürzen
  label(ctx, [IX, 430], '2 · 1 = 2 · 4', {size: 38, color: YEL, alpha: a * s4 * prog(t, T.zm1, 0.5), weight: 800, mono: true, align: 'left'});
  label(ctx, [IX, 495], 'aber 1 ≠ 4', {size: 34, color: KOR, alpha: a * s4 * prog(t, T.kuerzen, 0.5), weight: 800, align: 'left'});
  clockArc(ctx, C2, R, 6, 1, 3, {alpha: a * diff, color: SKY, draw: prog(t, T.hier + 0.3, 1.2), off: 70, width: 4, dash: [10, 8]});
  label(ctx, [IX, 590], '4 − 1 = 3 liegt im Kern', {size: 30, color: MINT, alpha: a * prog(t, T.hier + 1.4, 0.5), weight: 700, align: 'left'});
};

/* ---------- Akt 4: woher ---------- */
const C12: XY = [1650, 560];
const phaseWhere = (ctx: Ctx, t: number) => {
  const a = prog(t, T.woher - 0.2, 0.5) * (1 - prog(t, T.sieben - 0.3, 0.5));
  if (a <= 0.005) return;
  const d = prog(t, T.schritte + 0.3, 2.4, (x) => x);
  clockFace(ctx, C2, R, 6, {alpha: a, dot: 12, size: 34, col: (k) => (k === 0 ? MINT : k % 2 === 0 ? YEL : MIST)});
  clockPath(ctx, C2, R, 6, walk(6, 2), {alpha: a, color: YEL, draw: d, width: 5, fill: 0.1 * prog(t, T.schritte + 2.8, 0.5)});
  const n = Math.min(3, Math.floor(d * 3 + 0.001));
  label(ctx, C2, String(n), {size: 80, color: YEL, alpha: a * (n > 0 ? 1 : 0) * (1 - prog(t, T.gilt, 0.4)), weight: 800, mono: true});
  label(ctx, [C2[0], C2[1] + R + 110], '3 · 2 = 6 = 0', {size: 38, color: YEL, alpha: a * prog(t, T.schritte + 2.6, 0.5), weight: 800, mono: true});
  // Uhr mit zwölf Stunden
  const g = a * prog(t, T.gilt, 0.5);
  if (g > 0.005) {
    const d8 = prog(t, T.gilt + 0.6, 2.0, (x) => x);
    clockFace(ctx, C12, 120, 12, {alpha: g, dot: 6, size: 20, col: (k) => (k === 0 ? MINT : k % 4 === 0 ? YEL : MIST)});
    clockPath(ctx, C12, 120, 12, walk(12, 8), {alpha: g, color: YEL, draw: d8, width: 4});
    label(ctx, [C12[0], C12[1] + 200], '3 · 8 = 24 = 0', {size: 30, color: YEL, alpha: g * prog(t, T.gilt + 2.4, 0.5), weight: 800, mono: true});
  }
  label(ctx, [1420, 190], 'Weg kehrt vor der vollen Runde zur 0 zurück', {size: 28, color: CHALK, alpha: a * prog(t, T.kehrt, 0.5), weight: 700});
  label(ctx, [1420, 240], '⇒ Nullteiler, Partner = Zahl der Schritte', {size: 28, color: KOR, alpha: a * prog(t, T.kehrt + 2.0, 0.5), weight: 700});
};

/* ---------- Akt 5: ℤ/7 ---------- */
const phaseSeven = (ctx: Ctx, t: number) => {
  const a = prog(t, T.sieben - 0.2, 0.5) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  const seq = [2, 3, 6];
  const t0 = T.sieben + 0.8;
  const slot = Math.min(2, Math.max(0, Math.floor((t - t0) / 2.6)));
  const fa = seq[slot];
  const ts = t0 + slot * 2.6;
  clockFace(ctx, C2, R, 7, {alpha: a, dot: 12, size: 32, col: (k) => (k === 0 ? MINT : CHALK)});
  for (let k = 0; k < 7; k++) mulArrow(ctx, C2, R, 7, k, fa, {alpha: a * life(t, ts, slot === 2 ? 1e9 : ts + 2.6, 0.3, 0.3), draw: prog(t, ts + k * 0.08, 0.6), color: LAV, width: 4});
  label(ctx, [IX, 300], `mal ${fa}: alle verschieden`, {size: 30, color: LAV, alpha: a * prog(t, t0, 0.4), weight: 800, align: 'left'});
  label(ctx, [IX, 370], `gefaltet: 0 von 6`, {size: 30, color: YEL, alpha: a * prog(t, T.jedeM, 0.5), weight: 700, align: 'left', mono: true});
  const ia = a * prog(t, T.integ, 0.5);
  label(ctx, [IX, 500], 'Integritätsring', {size: 36, color: YEL, alpha: ia, weight: 800, align: 'left'});
  ['ℤ/7', 'ℤ', 'ℝ[x]'].forEach((s, i) => chip(ctx, [IX + 50 + i * 120, 580], s, CHALK, {alpha: a * prog(t, (i === 0 ? T.integ : T.ganzen) + i * 0.4, 0.5), size: 30}));
  void clamp;
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseTwo(ctx, t);
  phaseThreeFive(ctx, t);
  phaseKernel(ctx, t);
  phaseWhere(ctx, t);
  phaseSeven(ctx, t);
};
