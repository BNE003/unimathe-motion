// LG-V1: Eine Aussageform sortiert die Zahlen 1 bis 12; zwei Aussageformen ergeben vier Felder = vier Zeilen der
// Wahrheitstafel. ¬, ∧, ∨ als Färben, De Morgan am selben Bild, bei drei Aussagen die Ecken des Würfels.
import {Cam, CamP, makeCam, V3} from '../ds/canvas3d/camera';
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, glide, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {label, lerpXY, linePx, token, XY} from '../img/kitSet';
import {badge, Box, Circle, fillField, FIELDS2, FIELDS3, ring, sentenceCard, TCol, truthTable, universe} from '../ilg/kitLogic';
import {COL_AND, COL_NAND, COL_NOT_A, COL_NOTOR, COL_OR, F3, isA, isB, U12} from './math';
import {T} from './timeline';

export const C1: XY = [1380, 600];
const ROW = (i: number): XY => [935 + i * 80, 400];
// eine Aussageform: Kreis A links, Rest rechts
const CA1: Circle = {c: [1170, 720], r: 200};
const ONE_A = [2, 4, 6, 8, 10, 12];
const ONE_N = [1, 3, 5, 7, 9, 11];
const grid6 = (c: XY, i: number): XY => [c[0] + ((i % 3) - 1) * 92, c[1] + (Math.floor(i / 3) - 0.5) * 110];
const pos1 = (n: number): XY => (isA(n) ? grid6(CA1.c, ONE_A.indexOf(n)) : grid6([1640, 720], ONE_N.indexOf(n)));
// zwei Aussageformen: vier Felder
export const U: Box = [900, 380, 1860, 960];
export const CA: Circle = {c: [1265, 660], r: 215};
export const CB: Circle = {c: [1495, 660], r: 215};
const FIELD_POS: Record<number, XY> = {
  6: [1380, 610],
  12: [1380, 710],
  2: [1125, 600],
  4: [1210, 560],
  8: [1125, 720],
  10: [1210, 770],
  3: [1610, 610],
  9: [1610, 715],
  1: [965, 445],
  5: [1795, 445],
  7: [965, 895],
  11: [1795, 895],
};
const fieldOf = (n: number) => (isA(n) ? (isB(n) ? 0 : 1) : isB(n) ? 2 : 3);
const ringCol = (f: number) => [MATH.chalk.base, MATH.sky.base, MATH.lavender.base, MATH.mist.base][f];
const YEL = MATH.yellow.base;
const rowT = (r: number) => [T.ww, T.wf, T.fw, T.ff][r];

// Färbezustand je Feld (0 … 1)
const fieldFill = (t: number, f: number) => {
  const [a, b] = FIELDS2[f];
  let s = 0;
  // Vorstellen der Felder
  const intro = [T.beide, T.nurA, T.nurB, T.keine][f];
  s = Math.max(s, 0.6 * bump(t, intro, 1.6));
  // Zeile ↔ Feld
  s = Math.max(s, 0.8 * life(t, rowT(f), rowT(f) + 0.9, 0.2, 0.4));
  // Färben
  if (!a) s = Math.max(s, life(t, T.nicht + 0.5, T.und, 0.5, 0.4));
  if (a && b) s = Math.max(s, life(t, T.und + 0.5, T.oder, 0.5, 0.4));
  if (a || b) s = Math.max(s, life(t, T.oder + 0.5, T.morgan, 0.5, 0.4));
  if (!(a && b)) s = Math.max(s, life(t, T.nichtund + 0.6, T.drei, 0.5, 0.5));
  return s;
};

const phaseFields = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.drei, 0.8));
  if (a <= 0.005) return;
  const two = prog(t, T.zweite + 0.4, 1.4);
  // Satzkarten
  const cardA: XY = lerpXY([1380, 250], [1160, 250], two);
  const wA = sentenceCard(ctx, cardA, 'n ist gerade', {alpha: a * prog(t, T.satz, 0.6), state: 0.8 * life(t, T.erste, T.zweite, 0.4, 0.5), size: 32});
  label(ctx, [cardA[0] - (wA ?? 300) / 2 - 34, cardA[1]], 'A', {size: 40, color: MATH.sky.base, alpha: a * prog(t, T.satz, 0.6), weight: 700});
  const cb = a * prog(t, T.zweite + 0.8, 0.6);
  const wB = sentenceCard(ctx, [1615, 250], 'n durch 3 teilbar', {alpha: cb, size: 32});
  label(ctx, [1615 - (wB ?? 300) / 2 - 34, 250], 'B', {size: 40, color: MATH.lavender.base, alpha: cb, weight: 700});
  // Grundmenge und Kreise
  const one = a * prog(t, T.setzen + 0.2, 0.7) * (1 - two);
  ring(ctx, CA1, MATH.sky.base, one, {glow: bump(t, T.erste, 1.8)});
  label(ctx, [CA1.c[0], CA1.c[1] + CA1.r + 40], 'Wahrheitsmenge', {size: 28, color: MATH.sky.base, alpha: one * prog(t, T.erste, 0.6), weight: 600});
  const cA: Circle = {c: lerpXY(CA1.c, CA.c, two), r: CA1.r + (CA.r - CA1.r) * two};
  const ua = a * two;
  universe(ctx, U, ua, 'Zahlen 1 bis 12');
  for (let f = 0; f < 4; f++) fillField(ctx, U, [CA, CB], FIELDS2[f], YEL, ua * 0.3 * fieldFill(t, f));
  // De Morgan: ¬A und ¬B einzeln, halbtransparent
  const dm = ua * life(t, T.nichtoder + 0.3, T.gleich + 0.6, 0.6, 0.6);
  fillField(ctx, U, [CA, CB], [false, null], MATH.sky.base, dm * 0.22 * prog(t, T.nichtoder + 0.3, 0.6));
  fillField(ctx, U, [CA, CB], [null, false], MATH.lavender.base, dm * 0.22 * prog(t, T.nichtoder + 1.4, 0.6));
  if (two > 0.005) ring(ctx, cA, MATH.sky.base, a, {glow: 0.5 * bump(t, T.nicht, 1.4)});
  ring(ctx, CB, MATH.lavender.base, ua);
  label(ctx, [CA.c[0] - 150, CA.c[1] - 200], 'A', {size: 40, color: MATH.sky.base, alpha: ua, weight: 700});
  label(ctx, [CB.c[0] + 150, CB.c[1] - 200], 'B', {size: 40, color: MATH.lavender.base, alpha: ua, weight: 700});
  // Marken
  U12.forEach((n, i) => {
    const t0 = T.setzen + 0.3 + i * 0.22;
    const k1 = prog(t, t0 + 0.35, 0.9, glide);
    const k2 = prog(t, T.vier + 0.1 + i * 0.05, 1.3, glide);
    const p = lerpXY(lerpXY(ROW(i), pos1(n), k1), FIELD_POS[n], k2);
    const f = fieldOf(n);
    const c1 = k1 > 0.5 ? (isA(n) ? MATH.sky.base : MATH.mist.base) : MATH.chalk.base;
    const col = k2 > 0.5 ? ringCol(f) : c1;
    const g = (n === 6 ? bump(t, T.sechsB, 2.0) : 0) + 0.7 * bump(t, [T.beide, T.nurA, T.nurB, T.keine][f] + 0.2, 1.4) * (k2 > 0.5 ? 1 : 0);
    token(ctx, p, String(n), {alpha: a * prog(t, T.reveal + 0.4 + i * 0.05, 0.4), color: col, r: 30, glow: g});
    const bb = life(t, t0, t0 + 1.1, 0.25, 0.4);
    badge(ctx, [p[0], p[1] - 52], isA(n) ? 'w' : 'f', a * bb, 18);
  });
};

// Wahrheitstafel links
const TX = 124;
const TY = 240;
const RH = 74;
const phaseTable = (ctx: Ctx, t: number) => {
  const a = prog(t, T.zeilen, 0.7) * (1 - prog(t, T.drei, 0.6));
  if (a <= 0.005) return;
  const AB: TCol[] = [
    {head: 'A', vals: ['w', 'w', 'f', 'f'], color: MATH.sky.base, alpha: 1},
    {head: 'B', vals: ['w', 'f', 'w', 'f'], color: MATH.lavender.base, alpha: 1},
  ];
  const stag = (at: number) => (r: number) => prog(t, at + r * 0.25, 0.4);
  const s3 = life(t, T.faerben, T.morgan, 0.4, 0.4);
  const c1 = s3 * life(t, T.nicht + 0.4, T.und, 0.4, 0.3);
  const c2 = s3 * life(t, T.und + 0.4, T.oder, 0.4, 0.3);
  const c3 = s3 * life(t, T.oder + 0.4, Infinity, 0.4, 0.3);
  const s4 = prog(t, T.morgan, 0.5);
  const d1 = s4 * prog(t, T.nichtund + 0.4, 0.5);
  const d2 = s4 * prog(t, T.nichtoder + 0.4, 0.5);
  const same = bump(t, T.gleich, 1.8);
  const rowHi = (r: number) => life(t, rowT(r), rowT(r) + 0.9, 0.2, 0.4);
  const cols: TCol[] = [
    ...AB,
    {head: '¬A', vals: COL_NOT_A, color: YEL, alpha: c1 * (1 - s4), valAlpha: stag(T.nicht + 0.6)},
  ];
  truthTable(ctx, TX, TY, cols, {alpha: a, cw: [120, 120, 250], rowHi, rh: RH, size: 36});
  truthTable(ctx, TX, TY, [...AB.map((c) => ({...c, alpha: 0})), {head: 'A ∧ B', vals: COL_AND, color: YEL, alpha: c2 * (1 - s4), valAlpha: stag(T.und + 0.6)}], {alpha: a, cw: [120, 120, 250], rh: RH, size: 36});
  truthTable(ctx, TX, TY, [...AB.map((c) => ({...c, alpha: 0})), {head: 'A ∨ B', vals: COL_OR, color: YEL, alpha: c3 * (1 - s4), valAlpha: stag(T.oder + 0.6)}], {alpha: a, cw: [120, 120, 250], rh: RH, size: 36});
  truthTable(
    ctx,
    TX,
    TY,
    [
      ...AB.map((c) => ({...c, alpha: 0})),
      {head: '¬(A ∧ B)', vals: COL_NAND, color: YEL, alpha: d1, valAlpha: stag(T.nichtund + 0.6), glow: same},
      {head: '¬A ∨ ¬B', vals: COL_NOTOR, color: YEL, alpha: d2, valAlpha: stag(T.nichtoder + 0.8), glow: same},
    ],
    {alpha: a, cw: [120, 120, 240, 240], rh: RH, size: 36},
  );
};

/* ---------- drei Aussagen: Felder und Würfel ---------- */
const C3: Circle[] = [
  {c: [1290, 560], r: 175},
  {c: [1470, 560], r: 175},
  {c: [1380, 715], r: 175},
];
const U3: Box = [960, 330, 1800, 940];
const COLS3 = [MATH.sky.base, MATH.lavender.base, MATH.mint.base];
const phaseThree = (ctx: Ctx, t: number) => {
  const a = prog(t, T.drei + 0.3, 0.7) * (1 - prog(t, T.ecke - 0.2, 0.7));
  if (a <= 0.005) return;
  universe(ctx, U3, a);
  FIELDS3.forEach((f, i) => fillField(ctx, U3, C3, f, YEL, a * 0.35 * bump(t, T.drei + 1.2 + i * 0.32, 0.9)));
  C3.forEach((k, i) => ring(ctx, k, COLS3[i], a));
  label(ctx, [C3[0].c[0] - 150, C3[0].c[1] - 150], 'A', {size: 40, color: COLS3[0], alpha: a, weight: 700});
  label(ctx, [C3[1].c[0] + 150, C3[1].c[1] - 150], 'B', {size: 40, color: COLS3[1], alpha: a, weight: 700});
  label(ctx, [C3[2].c[0] + 190, C3[2].c[1] + 120], 'C', {size: 40, color: COLS3[2], alpha: a, weight: 700});
};

const CAM: CamP = {th: 20, ph: 296, tg: [0.5, 0.5, 0.5], D: 14, u: 380, cx: 1400, cy: 600};
const camAt = (t: number): Cam => makeCam({...CAM, ph: CAM.ph + 26 * clamp((t - T.ecke) / 22)});
const CORN: V3[] = [];
for (let i = 0; i < 8; i++) CORN.push([i & 1, (i >> 1) & 1, (i >> 2) & 1]);
const EDG: [number, number][] = [];
for (let i = 0; i < 8; i++) for (const b of [1, 2, 4]) if (!(i & b)) EDG.push([i, i | b]);
const wfLabel = (c: V3) => `(${c.map((v) => (v ? 'w' : 'f')).join(', ')})`;
const phaseCube = (ctx: Ctx, t: number) => {
  const a = prog(t, T.ecke, 0.9);
  if (a <= 0.005) return;
  const cam = camAt(t);
  const tips: V3[] = [
    [1.5, 0, 0],
    [0, 1.5, 0],
    [0, 0, 1.5],
  ];
  tips.forEach((tip, j) => {
    const g = a * prog(t, T.ecke + 0.3 + j * 0.25, 0.6);
    linePx(ctx, cam.p([0, 0, 0]), cam.p(tip), {color: COLS3[j], alpha: 0.55 * g, width: 3});
    label(ctx, cam.p(tip.map((v) => v * 1.1) as V3), 'ABC'[j], {size: 38, color: COLS3[j], alpha: g, weight: 700});
  });
  EDG.forEach(([i, j]) => linePx(ctx, cam.p(CORN[i]), cam.p(CORN[j]), {color: MATH.mist.base, alpha: a * 0.55, width: 2.5}));
  const ctr = cam.p([0.5, 0.5, 0.5]);
  const hot = prog(t, T.formel + 0.4, 0.6);
  CORN.forEach((c, i) => {
    const al = a * prog(t, T.ecke + 0.6 + i * 0.12, 0.5);
    const p = cam.p(c);
    const key = c.join('');
    const isF = F3.includes(key);
    const sel = key === '101' ? life(t, T.wfw, T.formel + 0.4, 0.4, 0.5) : 0;
    const col = isF && hot > 0.5 ? YEL : sel > 0.3 ? MATH.mint.base : MATH.chalk.base;
    token(ctx, p, '', {alpha: al, r: 11, color: col, ring: 0, glow: isF ? hot * 0.8 : sel});
    ctx.globalAlpha = al;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(p[0], p[1], 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    let dx = p[0] - ctr[0];
    let dy = p[1] - ctr[1];
    const L = Math.hypot(dx, dy) || 1;
    dx /= L;
    dy /= L;
    // Ecken im Inneren des Umrisses: Beschriftung rechts daneben
    if (L < 120) {
      dx = 1.25;
      dy = -0.4;
    }
    label(ctx, [p[0] + dx * 70, p[1] + dy * 36], wfLabel(c), {size: 24, alpha: al * (0.75 + 0.25 * Math.max(sel, isF ? hot : 0)), color: col, weight: 600, mono: true});
    if (sel > 0.005) label(ctx, [p[0] + dx * 70, p[1] + dy * 36 + 32], '(1, 0, 1)', {size: 24, alpha: al * sel, color: MATH.mint.base, weight: 600, mono: true});
  });
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseFields(ctx, t);
  phaseTable(ctx, t);
  phaseThree(ctx, t);
  phaseCube(ctx, t);
};
