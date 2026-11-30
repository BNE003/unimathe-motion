// IN-V5: Wo die Kette reißt. Der Pferde-Fehlbeweis mit fünf Marken, der Schritt von einem zu zwei Pferden (leere
// Schnittmenge, erster Pfeil gebrochen), starke Induktion mit Bögen von den Faktoren und die drei Kontrollfragen.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, life, prog} from '../ds/motion';
import {check, hull, label, lerpXY, token, XY} from '../img/kitSet';
import {chainArc, chainArrow, chainCard, chainLayout, CHALK, KOR, LAV, MINT, MIST, SKY, Slot, YEL} from '../iin/kitInduction';
import {PRIMES, SPLIT} from './math';
import {T} from './timeline';

export const C5: XY = [1400, 580];

/* ---------- fünf Pferde ---------- */
const HX = (i: number) => 1080 + i * 160;
const HY = 540;
const phaseHorses = (ctx: Ctx, t: number) => {
  const a = prog(t, T.genauer, 0.6) * (1 - prog(t, T.pruefen - 0.2, 0.6));
  if (a <= 0.005) return;
  const five = prog(t, T.schritt + 0.4, 0.8);
  const gL = prog(t, T.ohneL + 0.6, 0.6);
  const gR = prog(t, T.ohneE + 0.6, 0.6);
  // Anfang: ein einzelnes Pferd
  const one = life(t, T.anfang, T.schritt + 0.6, 0.5, 0.5);
  if (one > 0.005) {
    hull(ctx, [1400, HY], [80, 80], {color: MINT, alpha: a * one, fill: 0.08});
    token(ctx, [1400, HY], '1', {alpha: a * one, r: 46, color: YEL});
    label(ctx, [1400, HY + 130], 'n = 1: eine Farbe', {size: 30, color: MINT, alpha: a * one * prog(t, T.anfang + 1.0, 0.5), weight: 700});
  }
  // Gruppen
  hull(ctx, [(HX(0) + HX(3)) / 2, HY - 6], [300, 92], {color: SKY, alpha: a * five * gL, fill: 0.07, width: 3.5});
  hull(ctx, [(HX(1) + HX(4)) / 2, HY + 6], [300, 104], {color: LAV, alpha: a * five * gR, fill: 0.07, width: 3.5});
  for (let i = 0; i < 5; i++) {
    const p = lerpXY([1400, HY], [HX(i), HY], five);
    const yellow = i < 4 ? gL : gR;
    const col = yellow > 0.5 ? YEL : CHALK;
    const glow = i >= 1 && i <= 3 ? bump(t, T.mitte + 0.4, 2.0) : 0;
    token(ctx, p, String(i + 1), {alpha: a * (i === 0 ? 1 : five), r: 46, color: col, glow});
  }
  label(ctx, [(HX(0) + HX(3)) / 2, HY - 140], 'ohne das letzte', {size: 26, color: SKY, alpha: a * gL, weight: 700});
  label(ctx, [(HX(1) + HX(4)) / 2, HY + 150], 'ohne das erste', {size: 26, color: LAV, alpha: a * gR, weight: 700});
  label(ctx, [HX(2), HY - 190], 'Mitte: in beiden Gruppen', {size: 28, color: YEL, alpha: a * prog(t, T.mitte + 0.6, 0.5), weight: 700});
  label(ctx, [1400, 860], 'Also alle fünf gleichfarbig?', {size: 34, color: CHALK, alpha: a * prog(t, T.stimmt, 0.6), weight: 700});
  label(ctx, [1400, 920], 'Natürlich nicht.', {size: 34, color: KOR, alpha: a * prog(t, T.natuerlich, 0.5), weight: 800});
};

/* ---------- zwei Pferde: Schnitt leer ---------- */
const KS: Slot[] = chainLayout(5, {x0: 1000, y: 850, w0: 120, gap0: 62});
const phaseTwo = (ctx: Ctx, t: number) => {
  const a = prog(t, T.pruefen, 0.6) * (1 - prog(t, T.manchmal - 0.2, 0.6));
  if (a <= 0.005) return;
  const g = prog(t, T.ohneZ + 0.4, 0.6);
  const p1: XY = [1260, 450];
  const p2: XY = [1560, 450];
  hull(ctx, p1, [86, 86], {color: SKY, alpha: a * g, fill: 0.08, width: 3.5});
  hull(ctx, p2, [86, 86], {color: LAV, alpha: a * prog(t, T.ohneZ + 1.4, 0.6), fill: 0.08, width: 3.5});
  const col = prog(t, T.leer - 1.2, 0.5);
  token(ctx, p1, '1', {alpha: a, r: 48, color: col > 0.5 ? YEL : CHALK});
  token(ctx, p2, '2', {alpha: a, r: 48, color: col > 0.5 ? MINT : CHALK});
  const e = a * prog(t, T.leer + 0.6, 0.6);
  label(ctx, [1410, 450], '∩', {size: 54, color: KOR, alpha: e, weight: 700});
  label(ctx, [1410, 600], 'Schnittmenge leer', {size: 32, color: KOR, alpha: e, weight: 700});
  label(ctx, [1410, 650], 'kein Pferd in der Mitte', {size: 26, color: KOR, alpha: a * prog(t, T.keinP + 0.4, 0.6), weight: 600});
  // Kette: erster Pfeil gebrochen
  const ca = a * prog(t, T.pfeil, 0.6);
  const brk = prog(t, T.pfeil + 1.2, 0.6);
  KS.forEach((sl, i) => {
    chainCard(ctx, sl, `A(${i + 1})`, {alpha: ca, state: i === 0 ? 1 : -prog(t, T.reisst + 0.3 + i * 0.15, 0.4), size: 30});
    if (i < 4) chainArrow(ctx, sl, KS[i + 1], {alpha: ca, ok: i === 0 ? 0 : 1, broken: i === 0 ? brk : 0, glow: i === 0 ? bump(t, T.pfeil + 1.4, 1.4) : 0});
  });
  label(ctx, [(KS[0].c[0] + KS[1].c[0]) / 2, 760], 'gebrochen', {size: 26, color: KOR, alpha: ca * brk, weight: 700});
  label(ctx, [(KS[2].c[0] + KS[4].c[0]) / 2, 760], 'ab 2 greift das Argument', {size: 24, color: MINT, alpha: ca * prog(t, T.pfeil + 2.4, 0.5), weight: 600});
};

/* ---------- starke Induktion ---------- */
const NS: Slot[] = chainLayout(11, {x0: 990, y: 780, w0: 66, gap0: 16});
const slot = (n: number) => NS[n - 2];
const resolveAt = (n: number) => {
  if (PRIMES.includes(n)) return T.prod + 0.8 + PRIMES.indexOf(n) * 0.3;
  if (n === 12) return T.also;
  return T.prod + 2.6 + [4, 6, 8, 9, 10].indexOf(n) * 0.35;
};
const phaseStrong = (ctx: Ctx, t: number) => {
  const a = prog(t, T.manchmal, 0.6) * (1 - prog(t, T.fragen - 0.2, 0.6));
  if (a <= 0.005) return;
  for (let n = 2; n <= 12; n++) {
    const sl = slot(n);
    const st = prog(t, resolveAt(n), 0.4);
    chainCard(ctx, sl, String(n), {alpha: a * prog(t, T.manchmal + 0.2 + (n - 2) * 0.06, 0.4), state: st, size: 30, glow: n === 12 ? bump(t, T.also + 0.2, 1.6) : 0});
    if (PRIMES.includes(n)) label(ctx, [sl.c[0], sl.c[1] + 58], '★', {size: 22, color: MINT, alpha: a * st, weight: 700});
  }
  // Bögen der zusammengesetzten Zahlen
  for (const [ns, [f1, f2]] of Object.entries(SPLIT)) {
    const n = Number(ns);
    const at = n === 12 ? T.aber + 1.0 : resolveAt(n) - 0.5;
    const d = prog(t, at, 0.6);
    const fade = n === 12 ? 1 : 1 - 0.6 * prog(t, T.elf, 0.6);
    chainArc(ctx, slot(f1), slot(n), {alpha: a * fade * (n === 12 ? 1 : 0.8), color: n === 12 ? SKY : MIST, draw: d, lift: 40, curve: 0.42, width: n === 12 ? 4.5 : 2.5});
    if (f2 !== f1) chainArc(ctx, slot(f2), slot(n), {alpha: a * fade * (n === 12 ? 1 : 0.8), color: n === 12 ? LAV : MIST, draw: prog(t, at + 0.3, 0.6), lift: 40, curve: 0.42, width: n === 12 ? 4.5 : 2.5});
  }
  // die Elf hilft nicht
  const e = life(t, T.elf + 0.2, T.aber + 0.4, 0.4, 0.6);
  if (e > 0.005) chainArc(ctx, slot(11), slot(12), {alpha: a * e, color: KOR, draw: prog(t, T.elf + 0.2, 0.5), lift: 40, curve: 0.42, width: 4});
  label(ctx, [slot(11).c[0] - 10, 650], 'nützt nichts', {size: 26, color: KOR, alpha: a * e, weight: 700});
  label(ctx, [1410, 880], '12 = 3 · 4 = 3 · 2 · 2', {size: 36, color: YEL, alpha: a * prog(t, T.also + 0.4, 0.6), weight: 800, mono: true});
  label(ctx, [1410, 940], 'starke Induktion: alle früheren Karten dürfen helfen', {size: 26, color: MINT, alpha: a * prog(t, T.stark + 0.4, 0.6), weight: 700});
  label(ctx, [1410, 330], 'Primzahl: braucht keine Hilfe', {size: 26, color: MINT, alpha: a * prog(t, T.prim, 0.6), weight: 700});
};

/* ---------- drei Fragen ---------- */
const QS = ['Stimmt der Anfang?', 'Gilt der Schritt für jedes n, auch das kleinste?', 'Wird die Voraussetzung wirklich benutzt?'];
const phaseQuestions = (ctx: Ctx, t: number) => {
  const a = prog(t, T.fragen, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  const at = [T.q1, T.q2, T.q3];
  QS.forEach((q, i) => {
    const y = 420 + i * 130;
    const k = prog(t, at[i], 0.5);
    label(ctx, [1040, y], `${i + 1}`, {size: 40, color: YEL, alpha: a * k, weight: 800});
    label(ctx, [1090, y], q, {size: 28, color: CHALK, alpha: a * k, weight: 600, align: 'left'});
    check(ctx, [1830, y], 34, MINT, a * prog(t, at[i] + 1.0, 0.4), clamp((t - at[i] - 1.0) / 0.5));
  });
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseHorses(ctx, t);
  phaseTwo(ctx, t);
  phaseStrong(ctx, t);
  phaseQuestions(ctx, t);
};
