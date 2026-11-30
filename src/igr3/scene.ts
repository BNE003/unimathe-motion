// GR-V3: Schritte auf der Uhr. Von 0 aus mit fester Schrittweite: Dreieck, Strecke, Quadrat, Sechseck, der Stern der Fünf.
// Ordnung = 12 / ggT, Erzeuger 1, 5, 7, 11, jeder Weg eine Untergruppe, zum Vergleich die Ordnungen in D₃.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, life, prog} from '../ds/motion';
import {label, XY} from '../img/kitSet';
import {CHALK, clockFace, clockPath, clockPos, D3, gcd, KOR, LAV, MINT, MIST, plateFlat, poseOf, SKY, walk, YEL} from '../igr/kitGroup';
import {ORD12, ORD_D3} from './math';
import {T} from './timeline';

export const C3: XY = [1300, 520];
export const SIZE_COL: Record<number, string> = {1: MIST, 2: LAV, 3: YEL, 4: SKY, 6: MINT, 12: CHALK};

// Läufer auf dem Weg pts bei Fortschritt d (0..1)
const along = (c: XY, R: number, n: number, pts: number[], d: number): XY => {
  const segs = pts.length - 1;
  const x = clamp(d) * segs;
  const i = Math.min(segs - 1, Math.floor(x));
  const k = x - i;
  const p = clockPos(c, R, n, pts[i]);
  const q = clockPos(c, R, n, pts[i + 1]);
  return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
};
const runner = (ctx: Ctx, p: XY, color: string, alpha: number) => {
  if (alpha <= 0.005) return;
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(p[0], p[1], 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
};

/* ---------- Akt 1: die Wege ---------- */
const CA: XY = [1250, 530];
const RA = 220;
type Run = {a: number; at: () => number; dur: number; col: string; lab: string; y: number};
const RUNS: Run[] = [
  {a: 4, at: () => T.mit4 + 0.6, dur: 3.2, col: YEL, lab: 'ord(4) = 3', y: 300},
  {a: 6, at: () => T.s6 + 0.2, dur: 1.3, col: LAV, lab: 'ord(6) = 2', y: 360},
  {a: 3, at: () => T.s3 + 0.3, dur: 1.8, col: SKY, lab: 'ord(3) = 4', y: 420},
  {a: 2, at: () => T.s2 + 0.3, dur: 2.0, col: MINT, lab: 'ord(2) = 6', y: 480},
];
const phaseWalks = (ctx: Ctx, t: number) => {
  const a = prog(t, T.wir, 0.6) * (1 - prog(t, T.wieweit - 0.3, 0.6));
  if (a <= 0.005) return;
  const d5 = prog(t, T.fuenf - 0.3, T.erst12 + 1.6 - T.fuenf, (x) => x);
  const star = walk(12, 5);
  const visited = (k: number) => {
    const i = star.indexOf(k);
    return i >= 0 && d5 * 12 >= (k === 0 ? 12 : i) - 0.02;
  };
  const glowStar = bump(t, T.stern + 0.2, 1.8);
  clockFace(ctx, CA, RA, 12, {
    alpha: a,
    dot: 10,
    size: 30,
    col: (k) => (t > T.fuenf - 0.3 && visited(k) ? CHALK : k === 0 ? MINT : MIST),
    glow: (k) => (t > T.fuenf - 0.3 && visited(k) ? 0.4 + glowStar : 0),
  });
  const dim = 1 - 0.75 * prog(t, T.s5, 0.6);
  RUNS.forEach((r) => {
    const d = prog(t, r.at(), r.dur, (x) => x);
    const pts = walk(12, r.a);
    clockPath(ctx, CA, RA, 12, pts, {alpha: a * dim, color: r.col, draw: d, width: 5, fill: r.a === 6 ? 0 : 0.1 * prog(t, r.at() + r.dur, 0.5)});
    const run = life(t, r.at() - 0.3, r.at() + r.dur + 0.4, 0.3, 0.3);
    runner(ctx, along(CA, RA, 12, pts, d), r.col, a * run);
    label(ctx, [1560, r.y], r.lab, {size: 32, color: r.col, alpha: a * dim * prog(t, r.a === 4 ? T.vier3 : r.at() + r.dur * 0.6, 0.5), weight: 800, mono: true, align: 'left'});
  });
  // Zähler in der Mitte beim Weg der Vier
  const c4 = life(t, T.mit4 + 0.6, T.zahl + 1.2, 0.3, 0.4);
  const n4 = Math.min(3, Math.floor(prog(t, T.mit4 + 0.6, 3.2, (x) => x) * 3 + 0.001));
  label(ctx, CA, String(n4), {size: 72, color: YEL, alpha: a * c4 * (n4 > 0 ? 1 : 0), weight: 800, mono: true});
  // der Stern
  clockPath(ctx, CA, RA, 12, star, {alpha: a, color: CHALK, draw: d5, width: 4, glow: glowStar});
  runner(ctx, along(CA, RA, 12, star, d5), CHALK, a * life(t, T.fuenf - 0.5, T.erst12 + 2.0, 0.3, 0.3));
  const n5 = Math.min(12, Math.floor(d5 * 12 + 0.001));
  label(ctx, CA, String(n5), {size: 72, color: CHALK, alpha: a * life(t, T.fuenf, T.stern, 0.3, 0.4) * (n5 > 0 ? 1 : 0), weight: 800, mono: true});
  label(ctx, [1560, 600], 'ord(5) = 12', {size: 34, color: CHALK, alpha: a * prog(t, T.erst12 + 1.4, 0.5), weight: 800, mono: true, align: 'left'});
  label(ctx, [1560, 660], 'erzeugt alles', {size: 30, color: YEL, alpha: a * prog(t, T.erzeugt, 0.5), weight: 700, align: 'left'});
};

/* ---------- Akt 2: der ggT ---------- */
const CB: XY = [1190, 420];
const RB = 150;
const phaseGcd = (ctx: Ctx, t: number) => {
  const a = prog(t, T.wieweit, 0.6) * (1 - prog(t, T.jeder - 0.3, 0.6));
  if (a <= 0.005) return;
  const s8 = life(t, T.acht, T.neun, 0.4, 0.4);
  const s9 = life(t, T.neun, T.ganze, 0.4, 0.4);
  const mul = prog(t, T.vielf, 0.5);
  clockFace(ctx, CB, RB, 12, {
    alpha: a,
    dot: 8,
    size: 24,
    col: (k) => (s9 > 0.5 && mul > 0.5 && k % 3 === 0 ? SKY : s8 > 0.5 && k % 4 === 0 ? YEL : MIST),
    glow: (k) => (s9 > 0.5 && k % 3 === 0 ? bump(t, T.vielf + 0.2 + (k / 3) * 0.25, 0.9) : 0),
  });
  if (s8 > 0.005) {
    clockPath(ctx, CB, RB, 12, walk(12, 4), {alpha: a * s8 * 0.35, color: YEL, width: 3, dash: [8, 8]});
    const d = prog(t, T.acht + 1.2, 2.2, (x) => x);
    clockPath(ctx, CB, RB, 12, walk(12, 8), {alpha: a * s8, color: YEL, draw: d, width: 5});
    runner(ctx, along(CB, RB, 12, walk(12, 8), d), YEL, a * s8 * life(t, T.acht + 1.0, T.acht + 3.8, 0.3, 0.3));
    label(ctx, [1440, 330], 'ggT(8, 12) = 4', {size: 30, color: YEL, alpha: a * s8 * prog(t, T.acht + 0.4, 0.5), weight: 700, mono: true, align: 'left'});
    label(ctx, [1440, 390], 'Weg: 0, 8, 4', {size: 28, color: CHALK, alpha: a * s8 * prog(t, T.acht + 3.0, 0.5), weight: 600, mono: true, align: 'left'});
  }
  if (s9 > 0.005) {
    const d = prog(t, T.neun + 0.8, 2.4, (x) => x);
    clockPath(ctx, CB, RB, 12, walk(12, 9), {alpha: a * s9, color: SKY, draw: d, width: 5});
    runner(ctx, along(CB, RB, 12, walk(12, 9), d), SKY, a * s9 * life(t, T.neun + 0.6, T.neun + 3.6, 0.3, 0.3));
    label(ctx, [1440, 330], 'ggT(9, 12) = 3', {size: 30, color: SKY, alpha: a * s9 * prog(t, T.neun + 0.4, 0.5), weight: 700, mono: true, align: 'left'});
    label(ctx, [1440, 390], 'Vielfache von 3', {size: 28, color: CHALK, alpha: a * s9 * prog(t, T.vielf, 0.5), weight: 600, align: 'left'});
    label(ctx, [1440, 450], '12 : 3 = 4 Punkte', {size: 28, color: SKY, alpha: a * s9 * prog(t, T.ordn, 0.5), weight: 700, mono: true, align: 'left'});
  }
  // Leiste aller Schrittweiten
  const x0 = 920;
  const cw = 80;
  const st = prog(t, T.ordn + 0.4, 0.5);
  label(ctx, [x0 - 16, 740], 'a', {size: 28, color: MIST, alpha: a * st, weight: 700, align: 'right', italic: true});
  label(ctx, [x0 - 16, 810], 'ord', {size: 26, color: MIST, alpha: a * st, weight: 700, align: 'right'});
  for (let k = 0; k < 12; k++) {
    const o = ORD12[k];
    const c = SIZE_COL[o];
    const ka = a * prog(t, T.ordn + 0.6 + k * 0.14, 0.4);
    const x = x0 + k * cw + cw / 2;
    const gen = o === 12 ? prog(t, T.eins + [1, 5, 7, 11].indexOf(k) * 0.5, 0.4) : 0;
    ctx.globalAlpha = ka * (0.12 + 0.2 * gen);
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.roundRect(x - cw / 2 + 4, 708, cw - 8, 140, 10);
    ctx.fill();
    if (gen > 0.005) {
      ctx.globalAlpha = ka * gen;
      ctx.strokeStyle = YEL;
      ctx.lineWidth = 4;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    label(ctx, [x, 740], String(k), {size: 30, color: CHALK, alpha: ka, weight: 700, mono: true});
    label(ctx, [x, 810], String(o), {size: 30, color: c, alpha: ka, weight: 800, mono: true});
  }
  label(ctx, [x0 + 6 * cw, 900], 'Erzeuger: ggT(a, 12) = 1', {size: 30, color: YEL, alpha: a * prog(t, T.ganze + 0.6, 0.5), weight: 700});
};

/* ---------- Akt 3: Untergruppen ---------- */
const SUBS = [0, 6, 4, 3, 2, 1];
const phaseSubs = (ctx: Ctx, t: number) => {
  const a = prog(t, T.jeder, 0.6) * (1 - prog(t, T.beim - 0.3, 0.6));
  if (a <= 0.005) return;
  SUBS.forEach((s, i) => {
    const c: XY = [990 + i * 165, 540];
    const pts = walk(12, s);
    const size = pts.length - 1;
    const col = SIZE_COL[size];
    const k = a * prog(t, T.jeder + 0.3 + i * 0.3, 0.5);
    const hl = i === 2 ? bump(t, T.zweiP + 0.4, 3.2) : 0;
    clockFace(ctx, c, 58, 12, {alpha: k, dot: 4.5, labels: false, col: (q) => (pts.includes(q) ? col : MIST), dotA: (q) => (pts.includes(q) ? 1 : 0.5), glow: (q) => (pts.includes(q) ? hl : 0)});
    clockPath(ctx, c, 58, 12, pts, {alpha: k, color: col, width: 3.5, fill: 0.12, draw: prog(t, T.jeder + 0.5 + i * 0.3, 0.8)});
    label(ctx, [c[0], 410], String(size), {size: 44, color: col, alpha: a * prog(t, T.groessen + 0.4 + i * 0.55, 0.4), weight: 800, mono: true});
  });
  const x3 = 990 + 2 * 165;
  label(ctx, [x3, 660], '4 + 8 = 0', {size: 28, color: YEL, alpha: a * life(t, T.zweiP + 0.8, T.groessen, 0.4, 0.4), weight: 700, mono: true});
  label(ctx, [x3, 705], 'zurück: −4 = 8', {size: 26, color: YEL, alpha: a * life(t, T.zweiP + 3.2, T.groessen, 0.4, 0.4), weight: 600, mono: true});
  label(ctx, [1400, 300], 'Untergruppen von ℤ/12', {size: 34, color: CHALK, alpha: a * prog(t, T.solche, 0.5), weight: 700});
  label(ctx, [1400, 780], 'lauter Teiler von 12', {size: 38, color: YEL, alpha: a * prog(t, T.lauter, 0.5), weight: 800});
  label(ctx, [1400, 860], 'Zufall?', {size: 34, color: MIST, alpha: a * prog(t, T.zufall, 0.5), weight: 700});
};

/* ---------- Akt 4: D₃ ---------- */
const phaseD3 = (ctx: Ctx, t: number) => {
  const a = prog(t, T.beim, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  D3.forEach((d, i) => {
    const c: XY = [990 + i * 165, 500];
    const k = a * prog(t, T.beim + 0.3 + i * 0.15, 0.5);
    plateFlat(ctx, c, 66, poseOf(d.p), {alpha: k, size: 20});
    label(ctx, [c[0], 600], d.name, {size: 30, color: d.side > 0 ? SKY : LAV, alpha: k, weight: 800, italic: true});
    const o = ORD_D3[i];
    label(ctx, [c[0], 670], `ord ${o}`, {size: 28, color: SIZE_COL[o], alpha: a * prog(t, (o === 3 || o === 1 ? T.dreh : T.dreh + 2.0) + 0.3, 0.5), weight: 800, mono: true});
  });
  label(ctx, [1400, 800], 'keine Ordnung 6: nicht zyklisch', {size: 34, color: KOR, alpha: a * prog(t, T.kein, 0.5), weight: 800});
  void gcd;
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseWalks(ctx, t);
  phaseGcd(ctx, t);
  phaseSubs(ctx, t);
  phaseD3(ctx, t);
};
