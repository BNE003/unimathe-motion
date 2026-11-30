// RI-V3: Wer sich umkehren lässt. Mal 5 lässt sich zurücknehmen, mal 2 nicht. Sechs Pfeile auf sechs Plätze: 0, Einheit
// oder Nullteiler. Auf der Zahlengeraden nicht. Einheiten von ℤ/12 = die vier Sterne, das Inverse auf dem Stern, die Tafel, ℤ/7.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, life, prog} from '../ds/motion';
import {dotPx} from '../ilg/kitLogic';
import {arrowPx, check, label, linePx, XY} from '../img/kitSet';
import {chip, clockFace, clockPath, clockPos, mod, table, walk} from '../igr/kitGroup';
import {axis, CHALK, KOR, LAV, MINT, MIST, mulArrow, NL, nx, pulse, SKY, YEL} from '../iri/kitRing';
import {PAIRS7, STAR7, UNITS, UTAB} from './math';
import {T} from './timeline';

export const C3: XY = [1300, 520];

/* ---------- Akt 1: mal 5 gegen mal 2 ---------- */
const CL: XY = [1010, 500];
const CR: XY = [1560, 500];
const RR = 165;
const phaseTwoClocks = (ctx: Ctx, t: number) => {
  const a = prog(t, T.m5 - 0.2, 0.6) * (1 - prog(t, T.uhr - 0.3, 0.5));
  if (a <= 0.005) return;
  // links: mal 5
  const one = prog(t, T.einheit + 0.4, 0.5);
  clockFace(ctx, CL, RR, 6, {alpha: a, dot: 10, size: 28, col: (k) => (k === 0 ? MINT : k === 1 && one > 0.5 ? YEL : CHALK), glow: (k) => (k === 1 ? bump(t, T.genuegt + 0.6, 1.6) : 0)});
  for (let k = 0; k < 6; k++) {
    mulArrow(ctx, CL, RR, 6, k, 5, {alpha: a, draw: prog(t, T.m5 + 0.4 + k * 0.12, 0.6), color: LAV, width: 3.5});
    mulArrow(ctx, CL, RR, 6, k, 5, {alpha: a * 0.9, draw: prog(t, T.ruck + 1.0 + k * 0.12, 0.6), color: SKY, width: 3, dash: [9, 7], rev: true});
  }
  label(ctx, [CL[0], CL[1] + RR + 90], 'mal 5', {size: 32, color: LAV, alpha: a, weight: 800});
  label(ctx, [CL[0], CL[1] + RR + 140], '5 · 5 = 25 = 1', {size: 30, color: YEL, alpha: a * prog(t, T.fxf, 0.5), weight: 800, mono: true});
  check(ctx, [CL[0] + 150, CL[1] - RR - 50], 44, YEL, a * prog(t, T.fxf + 0.8, 0.5), prog(t, T.fxf + 0.8, 0.6));
  // rechts: mal 2
  const b = a * prog(t, T.m2 - 0.2, 0.5);
  const hl2 = prog(t, T.bei2, 0.5);
  clockFace(ctx, CR, RR, 6, {alpha: b, dot: 10, size: 28, col: (k) => (k === 0 ? MINT : k === 2 && hl2 > 0.5 ? YEL : k === 1 && t > T.nie ? KOR : CHALK)});
  for (let k = 0; k < 6; k++) {
    const into2 = mod(2 * k, 6) === 2;
    mulArrow(ctx, CR, RR, 6, k, 2, {alpha: b * (hl2 > 0.5 && !into2 ? 0.3 : 1), draw: prog(t, T.m2 + 0.3 + k * 0.12, 0.6), color: hl2 > 0.5 && into2 ? YEL : LAV, width: 3.5});
  }
  const back = b * prog(t, T.wohin, 0.5);
  arrowPx(ctx, clockPos(CR, RR * 0.9, 6, 2), clockPos(CR, RR * 0.9, 6, 1), {color: KOR, alpha: back, width: 3, dash: [9, 7], bend: -40, draw: prog(t, T.wohin, 0.6)});
  arrowPx(ctx, clockPos(CR, RR * 0.9, 6, 2), clockPos(CR, RR * 0.9, 6, 4), {color: KOR, alpha: back, width: 3, dash: [9, 7], bend: -40, draw: prog(t, T.wohin + 0.3, 0.6)});
  label(ctx, [CR[0] + RR + 70, CR[1] + 10], '?', {size: 60, color: KOR, alpha: back, weight: 800});
  pulse(ctx, clockPos(CR, RR, 6, 1), KOR, b * prog(t, T.nie, 0.4) * (0.5 + 0.5 * bump(t, T.nie + 0.4, 1.2)), 22);
  label(ctx, [CR[0], CR[1] + RR + 90], 'mal 2', {size: 32, color: LAV, alpha: b, weight: 800});
  label(ctx, [CR[0], CR[1] + RR + 140], 'kein x mit 2x = 1', {size: 30, color: KOR, alpha: b * prog(t, T.nie + 0.4, 0.5), weight: 800});
  chip(ctx, [CL[0], CL[1] - RR - 110], 'Einheit', YEL, {alpha: a * prog(t, T.einheit + 0.8, 0.5), size: 32});
  chip(ctx, [CR[0], CR[1] - RR - 110], 'keine Einheit', KOR, {alpha: b * prog(t, T.einheit + 1.4, 0.5), size: 32});
};

/* ---------- Akt 2: sechs Pfeile, sechs Plätze ---------- */
const CP: XY = [1060, 520];
const BOX = [
  {name: '0', col: MINT, items: ['0']},
  {name: 'Einheit', col: YEL, items: ['1', '5']},
  {name: 'Nullteiler', col: KOR, items: ['2', '3', '4']},
];
const NLZ: NL = {ox: 1000, y: 600, u: 76};
const phasePigeon = (ctx: Ctx, t: number) => {
  const a = prog(t, T.uhr - 0.2, 0.5) * (1 - prog(t, T.welche - 0.3, 0.5));
  if (a <= 0.005) return;
  const c1 = a * (1 - prog(t, T.gerade - 0.3, 0.5));
  if (c1 > 0.005) {
    const at = (k: number) => T.sechs + 0.6 + k * 0.45;
    const hit = (j: number) => [0, 1, 2, 3, 4, 5].some((k) => mod(5 * k, 6) === j && t > at(k) + 0.5);
    clockFace(ctx, CP, 190, 6, {alpha: c1, dot: 11, size: 30, col: (k) => (hit(k) ? (k === 1 ? YEL : CHALK) : MIST), glow: (k) => (k === 1 ? bump(t, T.faellt + 1.4, 1.6) : 0)});
    for (let k = 0; k < 6; k++) mulArrow(ctx, CP, 190, 6, k, 5, {alpha: c1, draw: prog(t, at(k), 0.5), color: LAV, width: 3.5});
    const free = 6 - [0, 1, 2, 3, 4, 5].filter((j) => hit(j)).length;
    label(ctx, [CP[0], CP[1] + 300], `freie Plätze: ${free}`, {size: 32, color: free ? CHALK : YEL, alpha: c1 * prog(t, T.sechs, 0.5), weight: 800, mono: true});
    BOX.forEach((bx, i) => {
      const x = 1440 + i * 170;
      const k = c1 * prog(t, T.deshalb + 0.4 + i * 0.5, 0.5);
      if (k <= 0.005) return;
      ctx.globalAlpha = k * 0.12;
      ctx.fillStyle = bx.col;
      ctx.beginPath();
      ctx.roundRect(x - 75, 300, 150, 380, 18);
      ctx.fill();
      ctx.globalAlpha = k;
      ctx.strokeStyle = bx.col;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.globalAlpha = 1;
      label(ctx, [x, 340], bx.name, {size: 24, color: bx.col, alpha: k, weight: 800});
      bx.items.forEach((s, j) => label(ctx, [x, 420 + j * 80], s, {size: 44, color: CHALK, alpha: k * prog(t, T.deshalb + 1.0 + i * 0.5 + j * 0.2, 0.4), weight: 800, mono: true}));
    });
  }
  // Zahlengerade
  const c2 = a * prog(t, T.gerade, 0.5);
  if (c2 > 0.005) {
    axis(ctx, NLZ, 0, 10, {alpha: c2, size: 28, col: (v) => (v % 2 ? KOR : CHALK), labelA: (v) => (v % 2 && t > T.m2z + 2 ? 1 : 0.8)});
    for (let v = 0; v <= 5; v++) {
      const p: XY = [nx(NLZ, v), NLZ.y];
      const q: XY = [nx(NLZ, 2 * v), NLZ.y];
      dotPx(ctx, p, 9, CHALK, c2);
      if (v > 0) arrowPx(ctx, [p[0], p[1] - 14], [q[0], q[1] - 14], {color: LAV, alpha: c2, width: 3.5, head: 16, bend: -(q[0] - p[0]) * 0.35, draw: prog(t, T.m2z + 0.2 + v * 0.25, 0.6)});
    }
    for (let v = 1; v <= 9; v += 2) pulse(ctx, [nx(NLZ, v), NLZ.y], KOR, c2 * prog(t, T.m2z + 2.4, 0.5), 16, 3);
    label(ctx, [nx(NLZ, 5), 360], 'nichts fällt aufeinander', {size: 30, color: YEL, alpha: c2 * prog(t, T.m2z + 1.2, 0.5), weight: 700});
    label(ctx, [nx(NLZ, 5), 760], 'ungerade Zahlen: nie getroffen', {size: 30, color: KOR, alpha: c2 * prog(t, T.m2z + 2.4, 0.5), weight: 700});
    chip(ctx, [nx(NLZ, 5), 850], '2 in ℤ: weder Einheit noch Nullteiler', MIST, {alpha: c2 * prog(t, T.zwei, 0.5), size: 28});
  }
};

/* ---------- Akt 3: Einheiten von ℤ/12 ---------- */
const CU: XY = [1150, 530];
const RU = 220;
const phaseStars = (ctx: Ctx, t: number) => {
  const a = prog(t, T.welche - 0.2, 0.5) * (1 - prog(t, T.inv - 0.3, 0.5));
  if (a <= 0.005) return;
  const s8 = life(t, T.trifft, T.einh, 0.5, 0.4);
  const st = prog(t, T.einh, 0.4);
  clockFace(ctx, CU, RU, 12, {alpha: a, dot: 9, size: 26, col: (k) => (k === 0 ? MINT : st > 0.5 && UNITS.includes(k) ? YEL : s8 > 0.5 && k % 4 === 0 ? SKY : k === 1 && s8 > 0.5 && t > T.eins1 ? KOR : MIST)});
  clockPath(ctx, CU, RU, 12, walk(12, 8), {alpha: a * s8, color: SKY, draw: prog(t, T.trifft + 0.4, 1.6), width: 4, fill: 0.08});
  label(ctx, [1560, 330], 'mal 8 trifft 0, 4, 8', {size: 30, color: SKY, alpha: a * s8 * prog(t, T.trifft + 1.0, 0.5), weight: 700, align: 'left'});
  label(ctx, [1560, 390], 'Vielfache von ggT(8, 12) = 4', {size: 28, color: CHALK, alpha: a * s8 * prog(t, T.vielf + 0.6, 0.5), weight: 600, align: 'left'});
  label(ctx, [1560, 450], 'die 1 fehlt', {size: 30, color: KOR, alpha: a * s8 * prog(t, T.eins1 + 0.4, 0.5), weight: 800, align: 'left'});
  UNITS.forEach((u, i) => {
    const at = T.einh + 0.8 + i * 0.7;
    clockPath(ctx, CU, RU, 12, walk(12, u), {alpha: a * st * 0.8, color: YEL, draw: prog(t, at, 1.4, (x) => x), width: 2.5});
    chip(ctx, [1600 + (i % 2) * 140, 600 + Math.floor(i / 2) * 80], String(u), YEL, {alpha: a * prog(t, at, 0.4), size: 32});
  });
  const sw = prog(t, T.was, 0.6);
  label(ctx, [1670, 360], 'Erzeuger von (ℤ/12, +)', {size: 30, color: MIST, alpha: a * st * (1 - sw), weight: 700});
  label(ctx, [1670, 360], 'Einheiten von (ℤ/12, ·)', {size: 32, color: YEL, alpha: a * st * sw, weight: 800});
  label(ctx, [1670, 420], 'ggT(a, 12) = 1', {size: 30, color: CHALK, alpha: a * st, weight: 700, mono: true});
};

/* ---------- Akt 4: das Inverse auf dem Stern ---------- */
const phaseInverse = (ctx: Ctx, t: number) => {
  const a = prog(t, T.inv - 0.2, 0.5) * (1 - prog(t, T.gruppe - 0.3, 0.5));
  if (a <= 0.005) return;
  const d = prog(t, T.mit7 + 0.2, 4.2, (x) => x);
  const steps = Math.min(7, Math.floor(d * 7 + 0.001));
  clockFace(ctx, CU, RU, 12, {alpha: a, dot: 9, size: 26, col: (k) => (k === 1 && steps === 7 ? YEL : k === 0 ? MINT : STAR7.slice(1, steps + 1).includes(k) ? CHALK : MIST), glow: (k) => (k === 1 ? bump(t, T.mit7 + 4.6, 1.8) : 0)});
  clockPath(ctx, CU, RU, 12, STAR7, {alpha: a, color: YEL, draw: d, width: 4});
  const p = (() => {
    const x = d * 7;
    const i = Math.min(6, Math.floor(x));
    const k = x - i;
    const P = clockPos(CU, RU, 12, STAR7[i]);
    const Q = clockPos(CU, RU, 12, STAR7[i + 1]);
    return [P[0] + (Q[0] - P[0]) * k, P[1] + (Q[1] - P[1]) * k] as XY;
  })();
  dotPx(ctx, p, 15, YEL, a * life(t, T.mit7, T.mit7 + 5.0, 0.3, 0.4));
  label(ctx, [1600, 330], `Schritte: ${steps}`, {size: 32, color: CHALK, alpha: a * prog(t, T.mit7, 0.5), weight: 800, mono: true, align: 'left'});
  label(ctx, [1600, 390], `Runden: ${Math.floor((7 * steps) / 12)}`, {size: 32, color: SKY, alpha: a * prog(t, T.mit7, 0.5), weight: 800, mono: true, align: 'left'});
  label(ctx, [1600, 490], '7 · 7 = 49', {size: 36, color: YEL, alpha: a * prog(t, T.sxs, 0.5), weight: 800, mono: true, align: 'left'});
  label(ctx, [1600, 545], '   = 4 · 12 + 1', {size: 36, color: YEL, alpha: a * prog(t, T.sxs + 1.2, 0.5), weight: 800, mono: true, align: 'left'});
  label(ctx, [1600, 640], 'Bézout: 7 · 7 − 4 · 12 = 1', {size: 28, color: MIST, alpha: a * prog(t, T.sxs + 2.6, 0.5), weight: 700, mono: true, align: 'left'});
  label(ctx, [1600, 730], 'große Uhren:', {size: 28, color: LAV, alpha: a * prog(t, T.gross, 0.5), weight: 700, align: 'left'});
  label(ctx, [1600, 772], 'euklidischer Algorithmus', {size: 28, color: LAV, alpha: a * prog(t, T.gross + 0.3, 0.5), weight: 700, align: 'left'});
};

/* ---------- Akt 5: die Einheitengruppe und ℤ/7 ---------- */
const C7: XY = [1180, 520];
const phaseGroup = (ctx: Ctx, t: number) => {
  const a = prog(t, T.gruppe - 0.2, 0.5) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  const g = a * (1 - prog(t, T.u7 - 0.3, 0.5));
  const H = UNITS.map(String);
  table(ctx, 1020, 230, 104, '·', H, UTAB.map((r) => r.map(String)), {
    alpha: g,
    fill: (i, j) => (UTAB[i][j] === 1 ? MINT : null),
    cellA: (i, j) => prog(t, T.gruppe + 0.4 + (i * 4 + j) * 0.08, 0.4),
    size: 40,
  });
  label(ctx, [1270, 820], 'jedes Produkt wieder eine Einheit', {size: 30, color: YEL, alpha: g * prog(t, T.gruppe + 2.0, 0.5), weight: 700});
  chip(ctx, [1270, 900], '(ab)⁻¹ = b⁻¹a⁻¹  wie Socken und Schuhe', LAV, {alpha: g * prog(t, T.zwei2 + 1.4, 0.5), size: 28});
  // ℤ/7
  const s = a * prog(t, T.u7, 0.5);
  if (s <= 0.005) return;
  clockFace(ctx, C7, 220, 7, {alpha: s, dot: 11, size: 30, col: (k) => (k === 0 ? MINT : YEL)});
  PAIRS7.forEach(([x, y], i) => {
    const k = s * prog(t, T.u7 + 0.8 + i * 0.6, 0.5);
    if (x === y) {
      const q = clockPos(C7, 220 - 34, 7, x);
      ctx.globalAlpha = k;
      ctx.strokeStyle = YEL;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(q[0], q[1], 16, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    } else linePx(ctx, clockPos(C7, 206, 7, x), clockPos(C7, 206, 7, y), {color: YEL, alpha: k, width: 4});
    label(ctx, [1560, 330 + i * 64], `${x} · ${y} = ${x * y}${x * y >= 7 ? ` = ${mod(x * y, 7)}` : ''}`, {size: 32, color: CHALK, alpha: k, weight: 700, mono: true, align: 'left'});
  });
  label(ctx, [1560, 640], 'alle außer 0 umkehrbar', {size: 30, color: YEL, alpha: s * prog(t, T.teilen, 0.5), weight: 700, align: 'left'});
  chip(ctx, [1640, 730], 'Körper', YEL, {alpha: s * prog(t, T.koerper, 0.5), size: 34});
  void clamp;
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseTwoClocks(ctx, t);
  phasePigeon(ctx, t);
  phaseStars(ctx, t);
  phaseInverse(ctx, t);
  phaseGroup(ctx, t);
};
