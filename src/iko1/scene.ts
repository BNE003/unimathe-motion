// KO-V1: Jeder Tippfehler fällt auf. Die Prüfziffer der ISBN-10 auf der Uhr mit elf Stunden, der Tippfehler 8 → 3,
// dieselbe Rechnung auf der Uhr mit zehn Stunden (mal 2 faltet), der Fleck an Stelle 4 und das X als zehnter Rest.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, life, prog} from '../ds/motion';
import {check, cross, label, XY} from '../img/kitSet';
import {chip, clockPos, mod} from '../igr/kitGroup';
import {mulArrow, pulse} from '../iri/kitRing';
import {boxPx, CHALK, clockRing, KOR, LAV, MINT, MIST, SKY, smudge, textW, YEL} from '../iko/kitField';
import {DIG, ERR, PROD} from './math';
import {T} from './timeline';

export const C1: XY = [1330, 540];
const DX0 = 920;
const DXS = 100;
const dx = (i: number) => DX0 + i * DXS;

// Karte mit der ISBN oben; das X eigens, damit es leuchten kann
const isbnCard = (ctx: Ctx, t: number, a: number, y: number, xGlow: number, err = 0) => {
  if (a <= 0.005) return;
  const pre = 'ISBN 3-8274-4764-';
  const s = 42;
  const w = textW(ctx, pre + 'X', s);
  const x0 = 1330 - w / 2;
  boxPx(ctx, x0 - 34, y - 46, x0 + w + 34, y + 46, MIST, a * 0.9, 0.06, 14);
  label(ctx, [x0, y], pre, {size: s, color: CHALK, alpha: a, weight: 800, mono: true, align: 'left'});
  const xx = x0 + textW(ctx, pre, s);
  label(ctx, [xx, y], 'X', {size: s, color: YEL, alpha: a, weight: 800, mono: true, align: 'left'});
  if (xGlow > 0.01) pulse(ctx, [xx + s * 0.3, y], YEL, a * xGlow, 34, 4);
  void err;
  void t;
};

/* ---------- Akt 1: Prüfsumme und Tippfehler ---------- */
const phaseSum = (ctx: Ctx, t: number) => {
  const a = prog(t, T.auf - 0.2, 0.6) * (1 - prog(t, T.zehn - 0.4, 0.5));
  if (a <= 0.005) return;
  isbnCard(ctx, t, a, 200, 0.4 + 0.6 * bump(t, T.merk + 0.6, 1.6) + (t > T.ist ? bump(t, T.ist + 1.0, 1.6) : 0));
  const row = a * prog(t, T.wie, 0.8);
  const swap = prog(t, T.statt + 0.4, 0.6);
  DIG.forEach((d, i) => {
    const isErr = i === 1;
    const wA = row * prog(t, T.man + 0.6 + i * 0.35, 0.4);
    label(ctx, [dx(i), 320], `·${i + 1}`, {size: 26, color: LAV, alpha: wA, weight: 700, mono: true});
    if (isErr && swap > 0.01) {
      label(ctx, [dx(i), 390], String(d), {size: 52, color: CHALK, alpha: row * (1 - swap), weight: 800, mono: true});
      label(ctx, [dx(i), 390], String(ERR[i]), {size: 52, color: KOR, alpha: row * swap, weight: 800, mono: true});
      label(ctx, [dx(i), 460], String(PROD[i]), {size: 30, color: MIST, alpha: wA * (1 - swap), weight: 700, mono: true});
      label(ctx, [dx(i), 460], String((i + 1) * ERR[i]), {size: 30, color: KOR, alpha: wA * swap, weight: 700, mono: true});
    } else {
      label(ctx, [dx(i), 390], String(d), {size: 52, color: CHALK, alpha: row, weight: 800, mono: true});
      label(ctx, [dx(i), 460], String(PROD[i]), {size: 30, color: MIST, alpha: wA, weight: 700, mono: true});
    }
  });
  label(ctx, [dx(0) - 70, 460], '=', {size: 30, color: MIST, alpha: row * prog(t, T.man + 2, 0.4), weight: 700});
  // Summe und Uhr
  const sA = a * prog(t, T.summe, 0.5);
  label(ctx, [900, 600], 'Sum', {size: 30, color: MIST, alpha: sA, weight: 700, align: 'left'});
  label(ctx, [1040, 600], '230', {size: 46, color: CHALK, alpha: sA * (1 - swap), weight: 800, mono: true, align: 'left'});
  label(ctx, [1040, 600], '220', {size: 46, color: KOR, alpha: sA * swap, weight: 800, mono: true, align: 'left'});
  label(ctx, [900, 680], '230 = 20 · 11 + 10', {size: 32, color: YEL, alpha: a * prog(t, T.landet, 0.5) * (1 - swap), weight: 700, mono: true, align: 'left'});
  label(ctx, [900, 680], '2 · (3 − 8) = −10', {size: 32, color: KOR, alpha: a * prog(t, T.kleiner + 0.4, 0.5), weight: 700, mono: true, align: 'left'});
  label(ctx, [900, 740], '220 = 20 · 11 + 0', {size: 32, color: KOR, alpha: a * prog(t, T.jetzt, 0.5), weight: 700, mono: true, align: 'left'});
  const C: XY = [1580, 790];
  const cA = a * prog(t, T.landet - 1.4, 0.6);
  const on = (k: number) => (k === 10 ? t > T.landet + 0.3 && t < T.jetzt + 0.3 : k === 0 ? t > T.jetzt + 0.3 : false);
  clockRing(ctx, C, 140, 11, {alpha: cA, dot: 8, size: 24, col: (k) => (on(k) ? (k === 0 ? KOR : YEL) : MIST), glow: (k) => (on(k) ? 1 : 0)});
  label(ctx, [C[0], C[1]], 'mod 11', {size: 26, color: MIST, alpha: cA, weight: 700});
  label(ctx, [900, 740], 'remainder 10 → check digit X', {size: 32, color: YEL, alpha: a * prog(t, T.ist, 0.5) * (1 - prog(t, T.jetzt - 0.6, 0.5)), weight: 700, align: 'left'});
  cross(ctx, [C[0] + 230, C[1] - 120], 40, KOR, a * prog(t, T.passt, 0.4));
  label(ctx, [C[0] + 230, C[1] - 60], 'doesn’t match', {size: 24, color: KOR, alpha: a * prog(t, T.passt, 0.4), weight: 700});
};

/* ---------- Akt 2: zehn gegen elf Stunden ---------- */
const CA: XY = [1060, 620];
const CB: XY = [1600, 620];
const RR = 165;
const phaseTwoClocks = (ctx: Ctx, t: number) => {
  const a = prog(t, T.zehn - 0.3, 0.6) * (1 - prog(t, T.umgekehrt - 0.4, 0.5));
  if (a <= 0.005) return;
  const fold = prog(t, T.faltet, 0.5);
  const mix = prog(t, T.elf, 0.5);
  // Uhr mit zehn Stunden
  clockRing(ctx, CB, RR, 10, {alpha: a, dot: 9, size: 26, rim: KOR, col: (k) => (fold > 0.5 ? (k === 6 ? KOR : k === 3 || k === 8 ? KOR : MIST) : k === 0 ? YEL : MIST), glow: (k) => (fold > 0.5 && k === 6 ? bump(t, T.faltet + 1.2, 1.4) : 0)});
  label(ctx, [CB[0], CB[1] - RR - 90], 'clock with 10 hours', {size: 28, color: KOR, alpha: a, weight: 700});
  label(ctx, [CB[0], CB[1] + RR + 80], '230 → 0,  220 → 0', {size: 28, color: CHALK, alpha: a * prog(t, T.dort, 0.5) * (1 - fold), weight: 700, mono: true});
  check(ctx, [CB[0], CB[1]], 50, MIST, a * prog(t, T.dort + 1.0, 0.5) * (1 - fold), prog(t, T.dort + 1.0, 0.6));
  label(ctx, [CB[0], CB[1] + RR + 130], 'error missed', {size: 26, color: KOR, alpha: a * prog(t, T.dort + 1.4, 0.5) * (1 - fold), weight: 700});
  for (let k = 0; k < 10; k++) {
    const hl = k === 3 || k === 8;
    mulArrow(ctx, CB, RR, 10, k, 2, {alpha: a * fold * (hl ? 1 : 0.3), color: hl ? KOR : LAV, width: hl ? 5 : 3, draw: prog(t, T.faltet + 0.2 + (hl ? 0.6 : 0), 0.6)});
  }
  pulse(ctx, clockPos(CB, RR, 10, 6), KOR, a * fold * (0.5 + 0.5 * bump(t, T.faltet + 1.4, 1.2)), 24);
  label(ctx, [CB[0], CB[1] + RR + 80], '2 · 3 = 2 · 8 = 6', {size: 28, color: KOR, alpha: a * fold, weight: 700, mono: true});
  chip(ctx, [CB[0], CB[1] + RR + 140], '2 is a zero divisor', KOR, {alpha: a * prog(t, T.nullt, 0.5), size: 26});
  // Uhr mit elf Stunden
  clockRing(ctx, CA, RR, 11, {alpha: a, dot: 9, size: 26, col: (k) => (mix > 0.5 ? CHALK : k === 10 ? YEL : k === 0 ? KOR : MIST)});
  label(ctx, [CA[0], CA[1] - RR - 90], 'clock with 11 hours', {size: 28, color: YEL, alpha: a, weight: 700});
  label(ctx, [CA[0], CA[1] + RR + 80], '230 → 10,  220 → 0', {size: 28, color: CHALK, alpha: a * (1 - mix), weight: 700, mono: true});
  for (let k = 0; k < 11; k++) mulArrow(ctx, CA, RR, 11, k, 2, {alpha: a * mix, color: LAV, width: 3.5, draw: prog(t, T.elf + 0.2 + k * 0.06, 0.6)});
  chip(ctx, [CA[0], CA[1] + RR + 80], 'times 2 only shuffles', LAV, {alpha: a * prog(t, T.elf + 1.2, 0.5), size: 26});
  chip(ctx, [CA[0], CA[1] + RR + 140], 'field', YEL, {alpha: a * prog(t, T.koerper, 0.5), size: 26});
};

/* ---------- Akt 3: der Fleck ---------- */
const CF: XY = [1600, 720];
const phaseSmudge = (ctx: Ctx, t: number) => {
  const a = prog(t, T.umgekehrt - 0.2, 0.6) * (1 - prog(t, T.zwei - 0.3, 0.5));
  if (a <= 0.005) return;
  const found = prog(t, T.war, 0.6);
  DIG.forEach((d, i) => {
    label(ctx, [dx(i), 230], `·${i + 1}`, {size: 26, color: LAV, alpha: a, weight: 700, mono: true});
    if (i === 3) {
      label(ctx, [dx(i), 300], '7', {size: 52, color: YEL, alpha: a * found, weight: 800, mono: true});
      smudge(ctx, [dx(i), 300], 34, a * prog(t, T.fleck, 0.6) * (1 - found));
      label(ctx, [dx(i), 370], '4x', {size: 30, color: SKY, alpha: a * prog(t, T.uebrig, 0.5), weight: 700, mono: true});
    } else {
      label(ctx, [dx(i), 300], String(d), {size: 52, color: CHALK, alpha: a, weight: 800, mono: true});
      label(ctx, [dx(i), 370], String(PROD[i]), {size: 30, color: MIST, alpha: a * prog(t, T.uebrig, 0.5), weight: 700, mono: true});
    }
  });
  label(ctx, [900, 470], 'rest: 202 = 18 · 11 + 4', {size: 32, color: CHALK, alpha: a * prog(t, T.uebrig + 0.4, 0.5), weight: 700, mono: true, align: 'left'});
  label(ctx, [900, 550], '4x + 4 = 10', {size: 36, color: CHALK, alpha: a * prog(t, T.also4, 0.5), weight: 800, mono: true, align: 'left'});
  label(ctx, [900, 610], '4x = 6', {size: 36, color: SKY, alpha: a * prog(t, T.also4 + 1.6, 0.5), weight: 800, mono: true, align: 'left'});
  label(ctx, [900, 690], '4 · 3 = 12 = 1', {size: 32, color: MINT, alpha: a * prog(t, T.zurueck + 0.8, 0.5), weight: 700, mono: true, align: 'left'});
  label(ctx, [900, 770], 'x = 3 · 6 = 18 = 7', {size: 36, color: YEL, alpha: a * prog(t, T.x, 0.5), weight: 800, mono: true, align: 'left'});
  label(ctx, [900, 840], 'exactly one solution', {size: 28, color: YEL, alpha: a * found, weight: 700, align: 'left'});
  // Uhr: mal 4 und zurück mit mal 3
  const cA = a * prog(t, T.zurueck - 0.4, 0.5);
  clockRing(ctx, CF, 150, 11, {alpha: cA, dot: 8, size: 24, col: (k) => (k === 6 && t > T.x ? SKY : k === 7 && t > T.x + 1 ? YEL : MIST), glow: (k) => (k === 7 && t > T.x + 1 ? 1 : 0)});
  for (let k = 0; k < 11; k++) mulArrow(ctx, CF, 150, 11, k, 4, {alpha: cA * (1 - prog(t, T.x - 0.4, 0.5)) * 0.8, color: LAV, width: 3, draw: prog(t, T.zurueck + k * 0.05, 0.5)});
  mulArrow(ctx, CF, 150, 11, 6, 3, {alpha: a * prog(t, T.x, 0.4), color: YEL, width: 5, draw: prog(t, T.x + 0.2, 0.8), dash: [10, 7]});
  label(ctx, [CF[0], CF[1] - 230], 'times 4, back with times 3', {size: 26, color: LAV, alpha: cA, weight: 700});
};

/* ---------- Akt 4: zwei Seiten und das X ---------- */
const phaseSides = (ctx: Ctx, t: number) => {
  const a = prog(t, T.zwei - 0.2, 0.5) * (1 - prog(t, T.preis - 0.3, 0.5));
  if (a <= 0.005) return;
  const box = (x: number, at: number, h1: string, h2: string, col: string) => {
    const k = a * prog(t, at, 0.6);
    boxPx(ctx, x - 230, 330, x + 230, 700, col, k, 0.07, 22);
    label(ctx, [x, 420], h1, {size: 30, color: col, alpha: k, weight: 800});
    label(ctx, [x, 520], '⇓', {size: 40, color: MIST, alpha: k, weight: 700});
    label(ctx, [x, 610], h2, {size: 30, color: CHALK, alpha: k * prog(t, at + 1.4, 0.5), weight: 700});
  };
  box(1080, T.nichts, 'nothing falls together', 'every error is noticed', LAV);
  box(1600, T.trifft, 'everything is hit', 'ax = b has a solution', SKY);
  label(ctx, [1080, 760], 'injective', {size: 26, color: MIST, alpha: a * prog(t, T.nichts + 1.0, 0.5), weight: 700});
  label(ctx, [1600, 760], 'surjective', {size: 26, color: MIST, alpha: a * prog(t, T.trifft + 1.0, 0.5), weight: 700});
};
const phaseX = (ctx: Ctx, t: number) => {
  const a = prog(t, T.preis - 0.2, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  isbnCard(ctx, t, a, 200, 0.4 + 0.6 * bump(t, T.rest10 + 0.6, 1.6));
  const C: XY = [1330, 640];
  clockRing(ctx, C, 210, 11, {alpha: a * prog(t, T.reste - 0.4, 0.6), dot: 11, size: 34, text: (k) => (k === 10 ? 'X' : String(k)), col: (k) => (k === 10 ? YEL : CHALK), glow: (k) => (k === 10 ? bump(t, T.rest10 + 0.4, 1.6) : 0)});
  label(ctx, C, 'eleven remainders', {size: 32, color: CHALK, alpha: a * prog(t, T.reste + 0.6, 0.5), weight: 800});
  label(ctx, [C[0], C[1] + 44], 'ten digits', {size: 28, color: MIST, alpha: a * prog(t, T.reste + 1.4, 0.5), weight: 700});
  void mod;
  void life;
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseSum(ctx, t);
  phaseTwoClocks(ctx, t);
  phaseSmudge(ctx, t);
  phaseSides(ctx, t);
  phaseX(ctx, t);
};
