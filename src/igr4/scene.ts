// GR-V4: Verschobene Kopien. {0, 4, 8} wird um 1, 2, 3 verschoben, vier gleich große disjunkte Kopien füllen die Uhr.
// Gleich groß und gleich oder getrennt, daraus Lagrange. Nebenklassen in D₃, Folgerungen: ord(a) teilt |G|, ℤ/7.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, life, prog} from '../ds/motion';
import {frame} from '../ilg/kitLogic';
import {arrowPx, label, linePx, lerpXY, token, XY} from '../img/kitSet';
import {CHALK, clockFace, clockPath, clockPos, D3, KOR, LAV, MINT, MIST, plateFlat, poseOf, SKY, walk, YEL} from '../igr/kitGroup';
import {SIZE_COL} from '../igr3/scene';
import './math';
import {T} from './timeline';

export const C4: XY = [1300, 520];
const CA: XY = [1230, 520];
const RA = 210;
const COL = [YEL, SKY, LAV, CHALK];
const NAMES = ['H = {0, 4, 8}', '1 + H = {1, 5, 9}', '2 + H = {2, 6, 10}', '3 + H = {3, 7, 11}'];

/* ---------- Fragen ---------- */
const phaseQ = (ctx: Ctx, t: number) => {
  const a = prog(t, T.kann, 0.6) * (1 - prog(t, T.nimm - 0.3, 0.6));
  if (a <= 0.005) return;
  const q = [
    {s: 'ℤ/12: Untergruppe mit 5 Elementen?', at: T.kann},
    {s: 'D₃: Untergruppe mit 4 Elementen?', at: T.dreieck},
  ];
  q.forEach((c, i) => {
    const k = a * prog(t, c.at, 0.5);
    frame(ctx, [960, 360 + i * 170, 1780, 480 + i * 170], MIST, k, {width: 2.5, r: 20, fill: 0.06});
    label(ctx, [1330, 420 + i * 170], c.s, {size: 34, color: CHALK, alpha: k, weight: 700});
    label(ctx, [1730, 420 + i * 170], 'nein', {size: 30, color: KOR, alpha: a * prog(t, T.antwort + 0.6 + i * 0.4, 0.4), weight: 800, align: 'right'});
  });
};

/* ---------- Kopien auf der Uhr ---------- */
const phaseClock = (ctx: Ctx, t: number) => {
  const a = prog(t, T.nimm, 0.6) * (1 - prog(t, T.also + 0.4, 0.6));
  if (a <= 0.005) return;
  const placeAt = [T.nimm + 0.4, T.daraus, T.um2 + 0.2, T.um3 + 0.6];
  const placed = (g: number) => prog(t, placeAt[g] + (g ? 0.9 : 0), 0.4);
  const pulse1 = bump(t, T.um5 + 2.2, 1.6);
  clockFace(ctx, CA, RA, 12, {
    alpha: a,
    dot: 11,
    size: 30,
    col: (k) => (placed(k % 4) > 0.5 ? COL[k % 4] : MIST),
    glow: (k) => (k % 4 === 1 ? pulse1 : 0) + bump(t, T.zusammen + 0.4 + k * 0.12, 0.6) * 0.8,
  });
  // feste Kopien
  for (let g = 0; g < 4; g++) {
    const pts = [g, g + 4, g + 8, g];
    clockPath(ctx, CA, RA, 12, pts, {alpha: a * placed(g), color: COL[g], width: 4.5, fill: 0.05, glow: g === 1 ? pulse1 : 0});
  }
  // wandernde Kopie beim Verschieben um 1, 2, 3
  for (let g = 1; g < 4; g++) {
    const mv = prog(t, placeAt[g], 0.9);
    const vis = life(t, placeAt[g] - 0.1, placeAt[g] + 1.1, 0.2, 0.2);
    if (vis <= 0.005) continue;
    const o = g - 1 + mv;
    clockPath(ctx, CA, RA, 12, [o, o + 4, o + 8, o], {alpha: a * vis, color: COL[g], width: 4, dash: [10, 8]});
  }
  NAMES.forEach((n, g) => label(ctx, [1530, 300 + g * 62], n, {size: 30, color: COL[g], alpha: a * prog(t, placeAt[g] + (g ? 0.9 : 0.2), 0.5), weight: 700, mono: true, align: 'left'}));
  label(ctx, [1530, 580], '12 = 4 · 3', {size: 40, color: YEL, alpha: a * prog(t, T.zwoelf, 0.5), weight: 800, mono: true, align: 'left'});
  // 1. gleich groß: jeder Punkt hat seinen eigenen Pfeil
  const e1 = life(t, T.erstens + 0.6, T.zweitens, 0.4, 0.4);
  if (e1 > 0.005) {
    [0, 4, 8].forEach((k, i) => {
      const p = clockPos(CA, RA + 34, 12, k);
      const q = clockPos(CA, RA + 34, 12, k + 1);
      arrowPx(ctx, p, q, {color: YEL, alpha: a * e1, width: 4, head: 16, bend: -14, draw: prog(t, T.erstens + 0.9 + i * 0.25, 0.6)});
    });
    label(ctx, [1530, 680], 'gleich groß:', {size: 28, color: CHALK, alpha: a * e1, weight: 700, align: 'left'});
    label(ctx, [1530, 725], '|g + H| = |H|', {size: 32, color: YEL, alpha: a * e1, weight: 800, mono: true, align: 'left'});
  }
  // 2. gleich oder getrennt: Verschieben um 5 landet auf 1 + H
  const e2 = life(t, T.zweitens, T.also + 0.4, 0.4, 0.4);
  if (e2 > 0.005) {
    const mv = prog(t, T.um5 + 0.3, 1.8);
    const vis = life(t, T.um5 + 0.2, T.teilen + 2.0, 0.3, 0.4);
    const o = 5 * mv;
    clockPath(ctx, CA, RA, 12, [o, o + 4, o + 8, o], {alpha: a * vis, color: YEL, width: 5, dash: [12, 8]});
    label(ctx, [1530, 680], 'gleich oder getrennt:', {size: 28, color: CHALK, alpha: a * e2, weight: 700, align: 'left'});
    label(ctx, [1530, 725], '5 + H = 1 + H', {size: 32, color: SKY, alpha: a * e2 * prog(t, T.um5 + 2.2, 0.5), weight: 800, mono: true, align: 'left'});
    label(ctx, [1530, 790], 'ein gemeinsamer Punkt', {size: 26, color: YEL, alpha: a * e2 * prog(t, T.teilen + 0.4, 0.5), weight: 700, align: 'left'});
    label(ctx, [1530, 830], '⇒ dieselbe Kopie', {size: 26, color: YEL, alpha: a * e2 * prog(t, T.teilen + 1.2, 0.5), weight: 700, align: 'left'});
  }
};

/* ---------- Lagrange: die Kopien als Spalten ---------- */
const phaseLagrange = (ctx: Ctx, t: number) => {
  const a = prog(t, T.also, 0.5) * (1 - prog(t, T.beim - 0.3, 0.6));
  if (a <= 0.005) return;
  const mv = prog(t, T.also + 0.3, 1.4);
  for (let k = 0; k < 12; k++) {
    const g = k % 4;
    const r = Math.floor(k / 4);
    const to: XY = [1020 + g * 200, 380 + r * 110];
    const p = lerpXY(clockPos(CA, RA, 12, k), to, mv);
    token(ctx, p, String(k), {alpha: a, color: COL[g], r: 34, size: 30});
  }
  for (let g = 0; g < 4; g++) {
    label(ctx, [1020 + g * 200, 290], ['H', '1 + H', '2 + H', '3 + H'][g], {size: 30, color: COL[g], alpha: a * prog(t, T.also + 1.6, 0.5), weight: 800, mono: true});
    frame(ctx, [1020 + g * 200 - 70, 325, 1020 + g * 200 + 70, 655], COL[g], a * prog(t, T.also + 1.8 + g * 0.15, 0.5), {width: 2.5, r: 22});
  }
  label(ctx, [1320, 740], '|G| = Anzahl der Kopien · |H|', {size: 36, color: CHALK, alpha: a * prog(t, T.groesse, 0.5), weight: 700, mono: true});
  label(ctx, [1320, 800], '12 = 4 · 3', {size: 36, color: YEL, alpha: a * prog(t, T.groesse + 2.0, 0.5), weight: 800, mono: true});
  label(ctx, [1320, 880], '5 teilt 12 nicht: keine Untergruppe mit 5 Elementen', {size: 28, color: KOR, alpha: a * prog(t, T.deshalb + 1.6, 0.5), weight: 700});
  label(ctx, [1320, 940], 'Nebenklassen', {size: 30, color: YEL, alpha: a * prog(t, T.neben, 0.5), weight: 800});
};

/* ---------- D₃ ---------- */
const GX = [1110, 1390, 1670];
const GY = [400, 680];
const at6 = (i: number): XY => [GX[i % 3], GY[i < 3 ? 0 : 1]];
const PAIR_IDX = [
  [0, 3],
  [1, 5],
  [2, 4],
];
const PAIR_COL = [YEL, SKY, MINT];
const phaseD3 = (ctx: Ctx, t: number) => {
  const a = prog(t, T.beim, 0.6) * (1 - prog(t, T.folgt - 0.3, 0.6));
  if (a <= 0.005) return;
  const sA = life(t, T.dreh, T.nicht, 0.4, 0.4);
  const sB = prog(t, T.nicht + 0.4, 0.5);
  D3.forEach((d, i) => {
    const c = at6(i);
    const pi = PAIR_IDX.findIndex((p) => p.includes(i));
    const ring = sB * prog(t, T.nicht + 0.8 + pi * 1.0, 0.5);
    plateFlat(ctx, c, 86, poseOf(d.p), {alpha: a * prog(t, T.beim + 0.2 + i * 0.12, 0.5), ring: PAIR_COL[pi], ringA: ring});
    label(ctx, [c[0], c[1] + 104], d.name, {size: 28, color: d.side > 0 ? SKY : LAV, alpha: a, weight: 800, italic: true});
  });
  frame(ctx, [960, 290, 1820, 530], YEL, a * sA, {width: 3, r: 22});
  frame(ctx, [960, 570, 1820, 810], LAV, a * sA * prog(t, T.einzige, 0.5), {width: 3, r: 22});
  label(ctx, [940, 410], 'N', {size: 34, color: YEL, alpha: a * sA, weight: 800, align: 'right', italic: true});
  label(ctx, [940, 690], 'Kopie', {size: 26, color: LAV, alpha: a * sA * prog(t, T.einzige, 0.5), weight: 700, align: 'right'});
  label(ctx, [1390, 880], '6 = 2 · 3', {size: 36, color: YEL, alpha: a * sA * prog(t, T.sechs23, 0.5), weight: 800, mono: true});
  // Paare {e, s}, {r, sr²}, {r², sr}
  PAIR_IDX.forEach((p, k) => {
    const s = sB * prog(t, T.nicht + 0.8 + k * 1.0, 0.5);
    linePx(ctx, at6(p[0]), at6(p[1]), {color: PAIR_COL[k], alpha: a * s * 0.8, width: 3, dash: [10, 8]});
  });
  label(ctx, [1390, 880], '6 = 3 · 2', {size: 36, color: YEL, alpha: a * sB * prog(t, T.sechs32, 0.5), weight: 800, mono: true});
  label(ctx, [1390, 945], '4 teilt 6 nicht: keine Untergruppe mit 4 Elementen', {size: 28, color: KOR, alpha: a * prog(t, T.vierE + 0.6, 0.5), weight: 700});
};

/* ---------- Folgerungen ---------- */
const SUBS = [0, 6, 4, 3, 2, 1];
const C7: XY = [1400, 720];
const STAR_COL = [SKY, LAV, MINT, YEL, CHALK, SKY];
const phaseCons = (ctx: Ctx, t: number) => {
  const a = prog(t, T.folgt, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  const top = 1 - 0.6 * prog(t, T.prim, 0.6);
  SUBS.forEach((s, i) => {
    const c: XY = [1000 + i * 160, 360];
    const pts = walk(12, s);
    const col = SIZE_COL[pts.length - 1];
    const k = a * top * prog(t, T.folgt + 0.4 + i * 0.2, 0.5);
    clockFace(ctx, c, 52, 12, {alpha: k, dot: 4, labels: false, col: (q) => (pts.includes(q) ? col : MIST)});
    clockPath(ctx, c, 52, 12, pts, {alpha: k, color: col, width: 3, fill: 0.12});
    label(ctx, [c[0], 448], String(pts.length - 1), {size: 32, color: col, alpha: k * prog(t, T.weg, 0.5), weight: 800, mono: true});
  });
  label(ctx, [1400, 500], 'Weglängen teilen 12', {size: 28, color: YEL, alpha: a * top * prog(t, T.weg + 1.0, 0.5), weight: 700});
  // ℤ/7: jeder Weg ein Stern durch alle Punkte
  const p = a * prog(t, T.prim, 0.6);
  if (p > 0.005) {
    clockFace(ctx, C7, 140, 7, {alpha: p, dot: 8, size: 26, col: (k) => (k === 0 ? MINT : CHALK)});
    for (let s = 1; s <= 6; s++) {
      const d = prog(t, T.prim + 1.0 + (s - 1) * 0.8, 0.9);
      clockPath(ctx, C7, 140, 7, walk(7, s), {alpha: p * 0.75, color: STAR_COL[s - 1], width: 3, draw: d});
    }
    label(ctx, [1400, 950], '|G| = 7: jedes Element außer 0 erzeugt alles', {size: 28, color: YEL, alpha: a * prog(t, T.zykl, 0.5), weight: 700});
  }
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseQ(ctx, t);
  phaseClock(ctx, t);
  phaseLagrange(ctx, t);
  phaseD3(ctx, t);
  phaseCons(ctx, t);
};
