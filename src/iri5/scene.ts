// RI-V5: Rechnen im Kleinen. Das Probequadrat für 1234 · 5678 modulo 9, die Quersumme aus dem Ziffernpolynom (10 ≡ 1),
// Rechenfehler und Zahlendreher, die Elferprobe (10 ≡ −1) und die Teilbarkeitsregeln als Einsetzen.
import {Ctx} from '../ds/canvas3d/draw';
import {FONT} from '../ds/fonts';
import {bump, prog} from '../ds/motion';
import {arrowPx, check, cross, label, linePx, XY} from '../img/kitSet';
import {chip} from '../igr/kitGroup';
import {CHALK, fmt, KOR, LAV, MINT, MIST, SKY, YEL} from '../iri/kitRing';
import {A, B, C, SWAP, WRONG} from './math';
import {T} from './timeline';

export const C5: XY = [1330, 520];

/* ---------- Akt 1: das Probequadrat ---------- */
const XA = 940;
const XB = 1170;
const XC = 1620;
const YT = 330;
const YB = 640;
const phaseSquare = (ctx: Ctx, t: number) => {
  const a = prog(t, T.stimmt - 0.2, 0.6) * (1 - prog(t, T.aber - 0.3, 0.5));
  if (a <= 0.005) return;
  const top = a * prog(t, T.stimmt, 0.5);
  label(ctx, [XA, YT], fmt(A), {size: 50, color: CHALK, alpha: top, weight: 800, mono: true});
  label(ctx, [(XA + XB) / 2, YT], '·', {size: 50, color: MIST, alpha: top, weight: 800});
  label(ctx, [XB, YT], fmt(B), {size: 50, color: CHALK, alpha: top, weight: 800, mono: true});
  label(ctx, [1360, YT], '=', {size: 50, color: MIST, alpha: top, weight: 800});
  label(ctx, [XC, YT], fmt(C), {size: 50, color: CHALK, alpha: top, weight: 800, mono: true});
  label(ctx, [XC + 190, YT], '?', {size: 56, color: KOR, alpha: top * (1 - prog(t, T.beide, 0.5)), weight: 800});
  label(ctx, [1360, 220], 'in ℤ', {size: 28, color: MIST, alpha: a * prog(t, T.schneller, 0.5), weight: 700});
  label(ctx, [1360, YB + 110], 'on the clock with 9 hours', {size: 28, color: MIST, alpha: a * prog(t, T.schneller + 0.8, 0.5), weight: 700});
  // Pfeile nach unten
  const down = (x: number, at: number, v: string, col: string) => {
    const k = a * prog(t, at, 0.5);
    arrowPx(ctx, [x, YT + 50], [x, YB - 50], {color: LAV, alpha: k, width: 4, head: 18, draw: prog(t, at, 0.7)});
    label(ctx, [x + 14, (YT + YB) / 2], 'mod 9', {size: 24, color: LAV, alpha: k, weight: 700, align: 'left'});
    label(ctx, [x, YB], v, {size: 56, color: col, alpha: a * prog(t, at + 0.6, 0.4), weight: 800, mono: true});
  };
  down(XA, T.r1, '1', CHALK);
  down(XB, T.r8 + 0.4, '8', CHALK);
  down(XC, T.und, '8', YEL);
  label(ctx, [(XA + XB) / 2, YB], '·', {size: 56, color: MIST, alpha: a * prog(t, T.exe, 0.4), weight: 800});
  label(ctx, [1360, YB], '= 8', {size: 56, color: YEL, alpha: a * prog(t, T.exe + 0.6, 0.4), weight: 800, mono: true});
  label(ctx, [1500, YB], '=', {size: 56, color: YEL, alpha: a * prog(t, T.beide, 0.4), weight: 800});
  check(ctx, [XC + 150, YB], 52, YEL, a * prog(t, T.beide + 0.4, 0.5), prog(t, T.beide + 0.4, 0.6));
  chip(ctx, [1330, 870], 'ring homomorphism:  + and · are taken along, 1 stays 1', LAV, {alpha: a * prog(t, T.so, 0.5), size: 26});
};

/* ---------- Akt 2: Quersumme aus dem Ziffernpolynom ---------- */
const phaseDigits = (ctx: Ctx, t: number) => {
  const a = prog(t, T.aber - 0.2, 0.6) * (1 - prog(t, T.haette - 0.3, 0.5));
  if (a <= 0.005) return;
  label(ctx, [1330, 250], 'digit polynomial x³ + 2x² + 3x + 4 at x = 10', {size: 30, color: MIST, alpha: a * prog(t, T.ausd + 0.8, 0.5), weight: 700});
  const parts = [
    ['1 · ', '10³'],
    [' + 2 · ', '10²'],
    [' + 3 · ', '10'],
    [' + 4', ''],
  ];
  const x0 = 860;
  label(ctx, [x0, 360], '1234 =', {size: 44, color: CHALK, alpha: a * prog(t, T.aber + 0.4, 0.5), weight: 800, mono: true, align: 'left'});
  const ten = prog(t, T.jede + 0.3, 0.8);
  let x = x0 + 180;
  parts.forEach(([c, p], i) => {
    const k = a * prog(t, T.aber + 0.8 + i * 0.4, 0.4);
    label(ctx, [x, 360], c, {size: 44, color: CHALK, alpha: k, weight: 800, mono: true, align: 'left'});
    ctx.font = `800 44px "${FONT.mono}"`;
    x += ctx.measureText(c).width;
    if (p) {
      label(ctx, [x, 360], p, {size: 44, color: SKY, alpha: k * (1 - ten), weight: 800, mono: true, align: 'left'});
      label(ctx, [x, 360], '1', {size: 44, color: MINT, alpha: k * ten, weight: 800, mono: true, align: 'left'});
      ctx.font = `800 44px "${FONT.mono}"`;
      x += ctx.measureText(p).width;
    }
  });
  chip(ctx, [1330, 480], '10 = 9 + 1  ≡  1', MINT, {alpha: a * prog(t, T.auf9 + 0.6, 0.5), size: 34});
  label(ctx, [1330, 600], '1234  ≡  1 + 2 + 3 + 4 = 10  ≡  1', {size: 44, color: YEL, alpha: a * prog(t, T.jede + 1.6, 0.5), weight: 800, mono: true});
  label(ctx, [1330, 720], 'remainder of the number = remainder of the digit sum', {size: 36, color: YEL, alpha: a * prog(t, T.derR, 0.5), weight: 800});
  label(ctx, [1330, 800], 'casting out nines = digit polynomial at x = 1', {size: 30, color: MINT, alpha: a * prog(t, T.derR + 2.0, 0.5), weight: 700});
};

/* ---------- Akt 3: Rechenfehler und Zahlendreher ---------- */
const ROWS = [
  {n: C, at: () => T.haette - 0.2, ok: true, note: 'right', col: YEL},
  {n: WRONG, at: () => T.haette + 0.6, ok: false, note: 'definitely wrong', col: KOR},
  {n: SWAP, at: () => T.vorsicht + 1.6, ok: true, note: 'swapped digits: still wrong', col: KOR},
];
const phaseErrors = (ctx: Ctx, t: number) => {
  const a = prog(t, T.haette - 0.2, 0.6) * (1 - prog(t, T.hier - 0.3, 0.5));
  if (a <= 0.005) return;
  label(ctx, [1330, 240], 'The test requires remainder 1 · 8 = 8', {size: 32, color: MIST, alpha: a, weight: 700});
  label(ctx, [1130, 320], 'digit sum', {size: 24, color: MIST, alpha: a, weight: 700});
  label(ctx, [1300, 320], 'remainder', {size: 24, color: MIST, alpha: a, weight: 700});
  ROWS.forEach((r, i) => {
    const y = 410 + i * 120;
    const k = a * prog(t, r.at(), 0.5);
    const qsum = String(r.n)
      .split('')
      .reduce((s, d) => s + Number(d), 0);
    label(ctx, [830, y], fmt(r.n), {size: 46, color: CHALK, alpha: k, weight: 800, mono: true, align: 'left'});
    label(ctx, [1130, y], String(qsum), {size: 42, color: CHALK, alpha: k * prog(t, r.at() + 0.6, 0.4), weight: 800, mono: true});
    label(ctx, [1300, y], String(qsum % 9), {size: 46, color: qsum % 9 === 8 ? YEL : KOR, alpha: k * prog(t, r.at() + 1.2, 0.4), weight: 800, mono: true});
    const mk = k * prog(t, i === 1 ? T.sieben : r.at() + 1.6, 0.4);
    if (r.ok) check(ctx, [1400, y], 40, YEL, mk, prog(t, i === 1 ? T.sieben : r.at() + 1.6, 0.5));
    else cross(ctx, [1400, y], 34, KOR, mk);
    const nk = k * prog(t, i === 0 ? r.at() + 2.0 : i === 1 ? T.diese : T.dreher + 0.8, 0.5);
    label(ctx, [1460, y], r.note, {size: 28, color: r.col, alpha: nk, weight: 700, align: 'left'});
    if (i === 2) linePx(ctx, [820, y], [1050, y], {color: KOR, alpha: nk, width: 4});
  });
  // die vertauschten Ziffern
  label(ctx, [940, 690], '0 and 6 swapped', {size: 24, color: KOR, alpha: a * prog(t, T.vorsicht + 2.2, 0.5) * (0.6 + 0.4 * bump(t, T.vorsicht + 2.4, 1.2)), weight: 700});
};

/* ---------- Akt 4: die Elferprobe ---------- */
const phaseEleven = (ctx: Ctx, t: number) => {
  const a = prog(t, T.hier - 0.2, 0.6) * (1 - prog(t, T.daher - 0.3, 0.5));
  if (a <= 0.005) return;
  chip(ctx, [1330, 240], '10 = 11 − 1  ≡  −1', SKY, {alpha: a * prog(t, T.dort + 0.4, 0.5), size: 34});
  label(ctx, [1330, 330], '1234 ≡ 4 − 3 + 2 − 1 = 2      5678 ≡ 8 − 7 + 6 − 5 = 2', {size: 30, color: CHALK, alpha: a * prog(t, T.aus + 1.0, 0.5), weight: 700, mono: true});
  label(ctx, [1330, 390], 'The test requires remainder 2 · 2 = 4', {size: 30, color: MIST, alpha: a * prog(t, T.aus + 2.4, 0.5), weight: 700});
  const rows = [
    {n: C, s: '2 − 5 + 6 − 6 + 0 − 0 + 7 = 4', ok: true, at: T.richtige},
    {n: SWAP, s: '2 − 5 + 6 − 0 + 6 − 0 + 7 = 16 ≡ 5', ok: false, at: T.faellt},
  ];
  rows.forEach((r, i) => {
    const y = 500 + i * 130;
    const k = a * prog(t, r.at - 0.6, 0.5);
    label(ctx, [840, y], fmt(r.n), {size: 42, color: CHALK, alpha: k, weight: 800, mono: true, align: 'left'});
    label(ctx, [1100, y], r.s, {size: 30, color: r.ok ? YEL : KOR, alpha: k * prog(t, r.at - 0.2, 0.5), weight: 800, mono: true, align: 'left'});
    if (r.ok) check(ctx, [1780, y], 40, YEL, k * prog(t, r.at + 0.6, 0.4), prog(t, r.at + 0.6, 0.5));
    else cross(ctx, [1800, y], 34, KOR, k * prog(t, r.at + 0.8, 0.4));
  });
  label(ctx, [1330, 800], 'Casting out elevens finds the swapped digits.', {size: 32, color: YEL, alpha: a * prog(t, T.faellt + 1.0, 0.5), weight: 800});
};

/* ---------- Akt 5: Teilbarkeitsregeln ---------- */
const CARDS = [
  {n: 'by 9', r: 'digit sum', x: 'x = 1', col: MINT},
  {n: 'by 3', r: 'digit sum', x: 'x = 1', col: MINT},
  {n: 'by 11', r: 'alternating digit sum', x: 'x = −1', col: SKY},
];
const phaseRules = (ctx: Ctx, t: number) => {
  const a = prog(t, T.daher - 0.2, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  label(ctx, [1330, 260], 'substituting into the digit polynomial', {size: 38, color: YEL, alpha: a * prog(t, T.jedeR, 0.5), weight: 800});
  CARDS.forEach((c, i) => {
    const x = 960 + i * 370;
    const k = a * prog(t, T.eine + i * 1.6, 0.5);
    if (k <= 0.005) return;
    ctx.globalAlpha = k * 0.1;
    ctx.fillStyle = c.col;
    ctx.beginPath();
    ctx.roundRect(x - 165, 360, 330, 300, 20);
    ctx.fill();
    ctx.globalAlpha = k;
    ctx.strokeStyle = c.col;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.globalAlpha = 1;
    label(ctx, [x, 420], c.n, {size: 36, color: CHALK, alpha: k, weight: 800});
    label(ctx, [x, 500], c.r, {size: i === 2 ? 24 : 30, color: c.col, alpha: k, weight: 700});
    label(ctx, [x, 600], c.x, {size: 40, color: c.col, alpha: a * prog(t, T.jedeR + 1.0 + i * 0.5, 0.5), weight: 800, mono: true});
  });
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseSquare(ctx, t);
  phaseDigits(ctx, t);
  phaseErrors(ctx, t);
  phaseEleven(ctx, t);
  phaseRules(ctx, t);
};
