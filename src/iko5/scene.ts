// KO-V5: Vier ja, sechs nie. ℤ/4 faltet; aus den Bits und α mit α² = α + 1 entsteht 𝔽₄, mal α dreht die drei Elemente
// außer 0 wie ein Dreieck. Ein endlicher Körper enthält 𝔽ₚ und hat pⁿ Elemente; sechs scheitert an 9 > 6 und an Lagrange.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {dotPx} from '../ilg/kitLogic';
import {arrowPx, label, linePx, token, XY} from '../img/kitSet';
import {chip, clockArc, clockPos} from '../igr/kitGroup';
import {mulArrow, pulse} from '../iri/kitRing';
import {boxPx, CHALK, clockRing, KOR, LAV, lerp2, MINT, MIST, plane, Plane, pp, SKY, sm, YEL} from '../iko/kitField';
import {NAME, NOT, SIZES} from './math';
import {T} from './timeline';

export const C5: XY = [1330, 560];

/* ---------- Akt 1: ℤ/4 ---------- */
const phaseZ4 = (ctx: Ctx, t: number) => {
  const a = prog(t, T.uhr4 - 0.2, 0.6) * (1 - prog(t, T.bauen - 0.4, 0.5));
  if (a <= 0.005) return;
  const f = prog(t, T.faltet, 0.5);
  clockRing(ctx, C5, 200, 4, {alpha: a, dot: 13, size: 36, rim: KOR, col: (k) => (f > 0.5 && (k === 0 || k === 2) ? KOR : CHALK)});
  for (let k = 0; k < 4; k++) mulArrow(ctx, C5, 200, 4, k, 2, {alpha: a * f, color: LAV, width: 4, draw: prog(t, T.faltet + k * 0.2, 0.6)});
  [0, 2].forEach((j) => pulse(ctx, clockPos(C5, 200, 4, j), KOR, a * f * (0.5 + 0.5 * bump(t, T.faltet + 1.4, 1.2)), 26));
  label(ctx, [C5[0], C5[1] + 330], '2 · 2 = 0', {size: 40, color: KOR, alpha: a * prog(t, T.faltet + 0.8, 0.5), weight: 800, mono: true});
  label(ctx, [C5[0], 200], 'ein Körper mit 4 Elementen?', {size: 34, color: YEL, alpha: a * prog(t, T.gibt, 0.5), weight: 800});
};

/* ---------- Akt 2: Zutaten ---------- */
const phaseParts = (ctx: Ctx, t: number) => {
  const a = prog(t, T.bauen - 0.2, 0.6) * (1 - prog(t, T.neue - 0.4, 0.5));
  if (a <= 0.005) return;
  const b = a * prog(t, T.bits, 0.5);
  token(ctx, [1180, 260], '0', {alpha: b, color: MINT, r: 40});
  token(ctx, [1300, 260], '1', {alpha: b, color: MINT, r: 40});
  chip(ctx, [1520, 260], '𝔽₂:  1 + 1 = 0', MINT, {alpha: b * prog(t, T.bits + 1.4, 0.5), size: 28});
  label(ctx, [1330, 420], 'x² + x + 1', {size: 48, color: CHALK, alpha: a * prog(t, T.gesucht + 0.8, 0.5), weight: 800, mono: true});
  label(ctx, [1330, 500], 'x = 0:  0 + 0 + 1 = 1 ≠ 0', {size: 30, color: SKY, alpha: a * prog(t, T.poly + 1.0, 0.5), weight: 700, mono: true});
  label(ctx, [1330, 550], 'x = 1:  1 + 1 + 1 = 1 ≠ 0', {size: 30, color: SKY, alpha: a * prog(t, T.poly + 2.6, 0.5), weight: 700, mono: true});
  token(ctx, [1330, 700], 'α', {alpha: a * prog(t, T.alpha + 0.8, 0.5), color: YEL, r: 48, glow: bump(t, T.alpha + 1.2, 1.6)});
  label(ctx, [1330, 810], 'α² = α + 1', {size: 44, color: YEL, alpha: a * prog(t, T.regel, 0.5), weight: 800, mono: true});
};

/* ---------- Akt 3: 𝔽₄ ---------- */
const P5: Plane = {o: [980, 800], u: 230};
const CT: XY = [1600, 560];
const triPos = (i: number, rot: number): XY => clockPos(CT, 190, 3, i + rot);
const phaseF4 = (ctx: Ctx, t: number) => {
  const a = prog(t, T.neue - 0.2, 0.6) * (1 - prog(t, T.groesse - 0.4, 0.5));
  if (a <= 0.005) return;
  plane(ctx, P5, [0, 1], [0, 1], {alpha: a * prog(t, T.neue, 0.6), xName: '1', yName: 'α', dots: false});
  const grid: XY[] = [pp(P5, 0, 0), pp(P5, 1, 0), pp(P5, 0, 1), pp(P5, 1, 1)];
  const move = sm(prog(t, T.mult, 1.2, (x) => x));
  const rot = sm(prog(t, T.drehen + 0.4, 1.4, (x) => x)) + sm(prog(t, T.drehen + 2.4, 1.4, (x) => x));
  // Dreieckskanten
  const tri = a * move;
  for (let i = 0; i < 3; i++) linePx(ctx, triPos(i, rot), triPos((i + 1) % 3, rot), {color: MIST, alpha: tri * 0.35, width: 2});
  const steps: [number, number, number][] = [
    [0, 1, T.m1],
    [1, 2, T.m2],
    [2, 0, T.m3],
  ];
  steps.forEach(([i, j, at]) => {
    const k = a * prog(t, at, 0.5) * (1 - prog(t, T.drehen, 0.5));
    arrowPx(ctx, triPos(i, 0), triPos(j, 0), {color: LAV, alpha: k, width: 5, bend: -50, draw: prog(t, at + 0.2, 0.8)});
  });
  label(ctx, [CT[0], CT[1] + 300], 'mal α', {size: 30, color: LAV, alpha: a * prog(t, T.m1, 0.5), weight: 800});
  label(ctx, [CT[0], 200], 'α · α = α + 1,   α · (α + 1) = 1', {size: 28, color: LAV, alpha: a * prog(t, T.m3 + 1.0, 0.5), weight: 700, mono: true});
  NAME.forEach((s, e) => {
    const p = e === 0 ? grid[0] : lerp2(grid[e], triPos(e - 1, rot), move);
    const k = a * prog(t, T.vier + e * 0.5, 0.4);
    token(ctx, p, s, {alpha: k, color: e === 0 ? MINT : e === 1 ? CHALK : YEL, r: s.length > 1 ? 46 : 36, size: s.length > 1 ? 28 : 34});
  });
  // Addition
  const ad = a * prog(t, T.addiert, 0.5) * (1 - prog(t, T.mult - 0.2, 0.4));
  arrowPx(ctx, grid[2], grid[0], {color: SKY, alpha: ad, width: 4, bend: -60, draw: prog(t, T.addiert + 0.6, 0.7)});
  label(ctx, [P5.o[0] - 130, (grid[0][1] + grid[2][1]) / 2], '+ α', {size: 28, color: SKY, alpha: ad, weight: 800, mono: true});
  label(ctx, [1500, 420], 'α + α = 0', {size: 34, color: SKY, alpha: ad, weight: 800, mono: true});
  label(ctx, [1500, 480], 'bitweise addieren', {size: 26, color: MIST, alpha: ad, weight: 700});
  chip(ctx, [CT[0], CT[1] + 360], 'nichts fällt aufeinander', YEL, {alpha: a * prog(t, T.nichts, 0.5), size: 28});
  label(ctx, [CT[0], 140], '𝔽₄ ist ein Körper', {size: 36, color: YEL, alpha: a * prog(t, T.koerper, 0.5), weight: 800});
};

/* ---------- Akt 4: nicht ℤ/4 ---------- */
const phaseCompare = (ctx: Ctx, t: number) => {
  const a = prog(t, T.groesse - 0.2, 0.6) * (1 - prog(t, T.wieviele - 0.4, 0.5));
  if (a <= 0.005) return;
  const L: XY = [1080, 560];
  const d = prog(t, T.dort, 2.4, (x) => x);
  clockRing(ctx, L, 160, 4, {alpha: a, dot: 12, size: 30, rim: KOR, col: (k) => (k === 0 ? MINT : CHALK)});
  for (let k = 0; k < 4; k++) clockArc(ctx, L, 160, 4, k, 1, {alpha: a, color: KOR, draw: Math.min(1, Math.max(0, d * 4 - k)), off: 40, width: 4});
  label(ctx, [L[0], L[1] - 280], 'ℤ/4: vier Einsen bis 0', {size: 30, color: KOR, alpha: a, weight: 800});
  const R0: XY = [1600, 640];
  const R1: XY = [1600, 420];
  token(ctx, R0, '0', {alpha: a, color: MINT, r: 40});
  token(ctx, R1, '1', {alpha: a, color: CHALK, r: 40});
  arrowPx(ctx, [R0[0] + 30, R0[1] - 50], [R1[0] + 30, R1[1] + 50], {color: SKY, alpha: a, width: 4, bend: -40, draw: prog(t, T.dort + 0.3, 0.6)});
  arrowPx(ctx, [R1[0] - 30, R1[1] + 50], [R0[0] - 30, R0[1] - 50], {color: SKY, alpha: a, width: 4, bend: -40, draw: prog(t, T.dort + 1.0, 0.6)});
  label(ctx, [1600, 280], '𝔽₄: zwei Einsen bis 0', {size: 30, color: MINT, alpha: a, weight: 800});
  label(ctx, [1330, 900], 'Charakteristik 4 gibt es nicht', {size: 32, color: KOR, alpha: a * prog(t, T.char4, 0.5), weight: 800});
};

/* ---------- Akt 5: pⁿ ---------- */
const phaseCount = (ctx: Ctx, t: number) => {
  const a = prog(t, T.wieviele - 0.2, 0.6) * (1 - prog(t, T.sechs - 0.4, 0.5));
  if (a <= 0.005) return;
  boxPx(ctx, 930, 220, 1730, 900, MIST, a * 0.7, 0.04, 28);
  label(ctx, [970, 260], 'K', {size: 40, color: CHALK, alpha: a, weight: 800, align: 'left'});
  const g = prog(t, T.dann, 0.8);
  const q = (x: number, y: number): XY => [1150 + x * 200, 760 - y * 200];
  const fp = a * prog(t, T.seine + 0.6, 0.5);
  boxPx(ctx, 1080, 700, 1620, 820, MINT, fp, 0.08, 20);
  label(ctx, [1660, 760], '𝔽ₚ', {size: 32, color: MINT, alpha: fp, weight: 800, align: 'left'});
  for (let x = 0; x < 3; x++) dotPx(ctx, q(x, 0), 14, MINT, fp);
  const al = a * prog(t, T.nimm, 0.5);
  dotPx(ctx, q(0, 1), 14, YEL, al, 0.6);
  label(ctx, [q(0, 1)[0] - 50, q(0, 1)[1]], 'α', {size: 32, color: YEL, alpha: al, weight: 800});
  for (let x = 0; x < 3; x++)
    for (let y = 1; y < 3; y++) if (!(x === 0 && y === 1)) dotPx(ctx, q(x, y), 14, SKY, a * prog(t, T.dann + (x + y) * 0.2, 0.4));
  label(ctx, [1330, 300], 'x + y·α:  p · p verschiedene', {size: 30, color: SKY, alpha: a * g, weight: 800, mono: true});
  label(ctx, [1330, 960], '|K| = pⁿ', {size: 44, color: YEL, alpha: a * prog(t, T.koord + 1.0, 0.5), weight: 800, mono: true});
};

/* ---------- Akt 6: sechs ---------- */
const sx = (i: number) => 1000 + i * 110;
const phaseSix = (ctx: Ctx, t: number) => {
  const a = prog(t, T.sechs - 0.2, 0.6) * (1 - prog(t, T.d256 - 0.4, 0.5));
  if (a <= 0.005) return;
  for (let i = 0; i < 6; i++) boxPx(ctx, sx(i) - 45, 330, sx(i) + 45, 420, CHALK, a, 0.05, 12);
  label(ctx, [1270, 270], '6 Elemente', {size: 30, color: CHALK, alpha: a, weight: 800});
  label(ctx, [1270, 500], 'Charakteristik 2 oder 3', {size: 30, color: MIST, alpha: a * prog(t, T.muesste, 0.5), weight: 700});
  const a3 = a * prog(t, T.bei3, 0.5) * (1 - prog(t, T.bei2 - 0.3, 0.4));
  for (let i = 0; i < 9; i++) dotPx(ctx, [sx(i), 375], 16, i < 6 ? SKY : KOR, a3 * prog(t, T.bei3 + i * 0.12, 0.3));
  label(ctx, [sx(7), 470], '9 > 6', {size: 34, color: KOR, alpha: a3, weight: 800, mono: true});
  const a2 = a * prog(t, T.bei2, 0.5);
  for (let i = 0; i < 4; i++) dotPx(ctx, [sx(i), 375], 16, SKY, a2);
  boxPx(ctx, sx(0) - 55, 320, sx(3) + 55, 430, SKY, a2 * prog(t, T.bei2 + 1.0, 0.5), 0.08, 16);
  boxPx(ctx, sx(4) - 55, 320, sx(7) + 55, 430, KOR, a2 * prog(t, T.lagrange, 0.5), 0.08, 16);
  label(ctx, [sx(7) + 120, 375], '?', {size: 40, color: KOR, alpha: a2 * prog(t, T.lagrange, 0.5), weight: 800});
  label(ctx, [1270, 600], 'Untergruppe mit 4 Elementen: 4 teilt nicht 6', {size: 30, color: KOR, alpha: a2 * prog(t, T.lagrange, 0.5), weight: 800});
  label(ctx, [1270, 720], 'kein Körper mit 6 Elementen', {size: 40, color: KOR, alpha: a * prog(t, T.keinen, 0.5), weight: 800});
};

/* ---------- Akt 7: die Liste ---------- */
const phaseList = (ctx: Ctx, t: number) => {
  const a = prog(t, T.keinen + 1.6, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  const all = [...SIZES, ...NOT].sort((x, y) => x - y);
  all.forEach((n, i) => {
    const p: XY = [980 + (i % 8) * 100, 820 + Math.floor(i / 8) * 80];
    const yes = SIZES.includes(n);
    const k = a * prog(t, T.keinen + 1.6 + i * 0.08, 0.3);
    label(ctx, p, String(n), {size: 34, color: yes ? YEL : KOR, alpha: k, weight: 800, mono: true});
    if (!yes) linePx(ctx, [p[0] - 24, p[1] + 14], [p[0] + 24, p[1] - 14], {color: KOR, alpha: k, width: 3});
  });
  chip(ctx, [1330, 560], '256 = 2⁸: Verschlüsselung im Internet', SKY, {alpha: a * prog(t, T.d256, 0.5), size: 30});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseZ4(ctx, t);
  phaseParts(ctx, t);
  phaseF4(ctx, t);
  phaseCompare(ctx, t);
  phaseCount(ctx, t);
  phaseSix(ctx, t);
  phaseList(ctx, t);
};
