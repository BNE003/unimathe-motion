// IN-V1: Die Kette. Beispiele (Punktquadrate), Karten A(1) … A(8) mit Pfeilen, die Kaskade, ohne Anfang (n = n + 1),
// ohne einen Pfeil (Euler bei 39 → 40) und die kleinste falsche Karte als Widerspruchsbeweis.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, life, prog} from '../ds/motion';
import {frame, truthTable} from '../ilg/kitLogic';
import {label, XY} from '../img/kitSet';
import {chainArrow, chainCard, chainLayout, CHALK, dotGrid, KOR, MINT, MIST, pill, Slot, YEL} from '../iin/kitInduction';
import {EULER} from './math';
import {T} from './timeline';

export const C1: XY = [1400, 580];

/* ---------- Beispiele ---------- */
const SQX = [1010, 1115, 1255, 1430, 1640];
const phaseSquares = (ctx: Ctx, t: number) => {
  const a = prog(t, T.eins, 0.5) * (1 - prog(t, T.kette - 0.6, 0.6));
  if (a <= 0.005) return;
  const at = [T.eins, T.s2, T.s3, T.s4, T.s5];
  const S = 30;
  for (let m = 1; m <= 5; m++) {
    const k = prog(t, at[m - 1], 0.6);
    const c: XY = [SQX[m - 1], 470 - ((m - 1) * S) / 2];
    dotGrid(ctx, c, m, m, S, () => MINT, () => a * k, {r: 11, glow: () => bump(t, T.summe + 0.3 * m, 1.0)});
    label(ctx, [SQX[m - 1], 530], String(m * m), {size: 34, color: CHALK, alpha: a * k, weight: 700, mono: true});
  }
  const cards = chainLayout(8, {x0: 975, y: 680, w0: 98, gap0: 14});
  cards.forEach((sl, i) => {
    const sure = i < 5;
    const ap = sure ? prog(t, at[i] + 0.3, 0.5) : prog(t, T.jedenfalls + i * 0.2 - 1.0, 0.5);
    chainCard(ctx, sl, `A(${i + 1})`, {alpha: a * ap, state: sure ? prog(t, T.summe + 0.3 * (i + 1), 0.4) : 0, size: 28});
    if (!sure) label(ctx, [sl.c[0], sl.c[1] - 62], '?', {size: 38, color: MIST, alpha: a * ap, weight: 700});
  });
  pill(ctx, [1415, 860], 'n² + n + 41:  40 hits, then 41 · 41', KOR, {alpha: a * prog(t, T.euler, 0.6), size: 28});
};

/* ---------- die Kette ---------- */
const CH: Slot[] = chainLayout(6, {x0: 985, y: 520, w0: 130, gap0: 58, shrink: 0.9});
const LAST = CH.length - 1;
const dots = (ctx: Ctx, a: number) => {
  const l = CH[LAST];
  for (let k = 0; k < 3; k++) label(ctx, [l.c[0] + l.w / 2 + 22 + k * 12, l.c[1]], '·', {size: 34, color: MIST, alpha: a * (1 - k * 0.25), weight: 700});
};
// Kaskade: Karte i kippt zur Zeit t0 + f(i)
const casc = (i: number, t0: number) => t0 + 2.6 * (1 - 0.8 ** i);

const phaseChain = (ctx: Ctx, t: number) => {
  const a = prog(t, T.kette, 0.6) * (1 - prog(t, T.nimm - 0.2, 0.6));
  if (a <= 0.005) return;
  CH.forEach((sl, i) => {
    const ap = prog(t, T.kette + 0.6 + i * 0.3, 0.5);
    const st = i === 0 ? prog(t, T.anfang + 0.5, 0.5) : prog(t, casc(i, T.dann + 0.6), 0.35);
    chainCard(ctx, sl, `A(${i + 1})`, {alpha: a * ap, state: st, size: 34, glow: i === 0 ? bump(t, T.anfang + 0.6, 1.4) : 0});
    if (i < LAST) {
      const ok = prog(t, T.schritt + 0.5 + i * 0.12, 0.4);
      const hi = i === 2 ? life(t, T.versprechen, T.nimm, 0.4, 0.4) : 0;
      chainArrow(ctx, sl, CH[i + 1], {alpha: a, ok, draw: prog(t, T.zwischen + 0.4 + i * 0.22, 0.5), glow: bump(t, T.schritt + 0.6, 1.4) * 0.8 + hi});
    }
  });
  dots(ctx, a * prog(t, T.kette + 3.2, 0.6));
  // Pfeil als Versprechen: Fuß und Spitze beschriften
  const v = a * life(t, T.sagtnicht, T.nimm, 0.5, 0.4);
  label(ctx, [CH[2].c[0], CH[2].c[1] + 72], 'if this one …', {size: 24, color: MIST, alpha: v, weight: 600});
  label(ctx, [CH[3].c[0], CH[3].c[1] + 72], '… then the next', {size: 24, color: MINT, alpha: v * prog(t, T.fallsja + 1.0, 0.5), weight: 600});
};

// Tafel der Implikation (wie LG-V2)
const phaseTable = (ctx: Ctx, t: number) => {
  const a = prog(t, T.versprechen + 0.6, 0.6) * (1 - prog(t, T.ebenso - 0.2, 0.6));
  if (a <= 0.005) return;
  truthTable(
    ctx,
    1240,
    660,
    [
      {head: 'A(n)', vals: ['w', 'w', 'f', 'f'], alpha: 1},
      {head: 'A(n+1)', vals: ['w', 'f', 'w', 'f'], alpha: 1},
      {head: '⇒', vals: ['w', 'f', 'w', 'w'], alpha: 1, color: YEL},
    ],
    {alpha: a, rh: 52, cw: [130, 150, 110], size: 28, rowHi: (r) => (r === 3 ? life(t, T.ff, T.ebenso, 0.4, 0.4) : r === 0 ? life(t, T.fallsja + 0.6, T.deshalb + 0.6, 0.4, 0.4) : 0)},
  );
};

/* ---------- ohne Anfang: n = n + 1 ---------- */
const phaseNoStart = (ctx: Ctx, t: number) => {
  const a = prog(t, T.nimm, 0.6) * (1 - prog(t, T.ebenso - 0.2, 0.6));
  if (a <= 0.005) return;
  CH.forEach((sl, i) => {
    const ap = prog(t, T.nimm + 0.3 + i * 0.15, 0.5);
    const st = -prog(t, T.keine + 0.3 + i * 0.12, 0.4);
    chainCard(ctx, sl, `${i + 1} = ${i + 2}`, {alpha: a * ap, state: st, size: 34});
    if (i < LAST) {
      chainArrow(ctx, sl, CH[i + 1], {alpha: a * ap, ok: prog(t, T.jeder + 0.6 + i * 0.15, 0.4), glow: bump(t, T.ff + 0.6, 1.6) * 0.8});
      const m: XY = [(sl.c[0] + sl.w / 2 + CH[i + 1].c[0] - CH[i + 1].w / 2) / 2, sl.c[1] - 40 * sl.s];
      label(ctx, m, '+1', {size: 22 * sl.s + 4, color: MINT, alpha: a * prog(t, T.jeder + 1.4 + i * 0.1, 0.4), weight: 700});
    }
  });
  dots(ctx, a);
  label(ctx, [1410, 420], 'no start: nothing falls', {size: 34, color: KOR, alpha: a * prog(t, T.keine + 1.6, 0.6), weight: 700});
};

/* ---------- ohne einen Pfeil: Euler ---------- */
const TW = 100;
const TH = 54;
const tileAt = (n: number): XY => [1000 + TW / 2 + (n % 7) * (TW + 26), 260 + TH / 2 + Math.floor(n / 7) * (TH + 18)];
const phaseEuler = (ctx: Ctx, t: number) => {
  const a = prog(t, T.ebenso + 0.2, 0.6) * (1 - prog(t, T.warum - 0.2, 0.6));
  if (a <= 0.005) return;
  const brk = prog(t, T.gebrochen + 1.0, 0.6);
  EULER.forEach((v, n) => {
    const p = tileAt(n);
    const al = a * prog(t, T.ebenso + 0.4 + n * 0.05, 0.3);
    const last = n === 40;
    const st = last ? brk : prog(t, T.bei39 + n * 0.04, 0.3);
    const col = last ? (brk > 0.5 ? KOR : MIST) : st > 0.5 ? MINT : MIST;
    frame(ctx, [p[0] - TW / 2, p[1] - TH / 2, p[0] + TW / 2, p[1] + TH / 2], col, al, {fill: 0.14, width: last ? 3 : 2, r: 10});
    label(ctx, [p[0], p[1] - 10], `n = ${n}`, {size: 16, color: MIST, alpha: al, weight: 500});
    label(ctx, [p[0], p[1] + 11], last && brk > 0.5 ? '41 · 41' : String(v), {size: 21, color: col, alpha: al, weight: 700, mono: true});
    if (n % 7 !== 6 && n < 40) {
      const q = tileAt(n + 1);
      const isB = n === 39;
      const sA: Slot = {c: p, s: 0.6, w: TW + 4};
      const sB: Slot = {c: q, s: 0.6, w: TW + 4};
      chainArrow(ctx, sA, sB, {alpha: al, ok: isB ? 0 : st, broken: isB ? brk : 0, glow: isB ? bump(t, T.gebrochen + 1.2, 1.6) : 0});
    }
  });
  label(ctx, [1428, 760], 'one arrow missing: the chain breaks', {size: 34, color: KOR, alpha: a * prog(t, T.einziger, 0.6), weight: 700});
};

/* ---------- die kleinste falsche Karte ---------- */
const FALSE = [3, 5];
const phaseSmallest = (ctx: Ctx, t: number) => {
  const a = prog(t, T.warum, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  const back = prog(t, T.keinef + 0.3, 0.6);
  const repaired = prog(t, T.keinef + 0.3, 0.6);
  CH.forEach((sl, i) => {
    const ap = prog(t, T.warum + 0.2 + i * 0.1, 0.5);
    const isF = FALSE.includes(i);
    const fall = isF ? prog(t, T.angen + 0.8 + FALSE.indexOf(i) * 0.3, 0.4) : 0;
    const st = isF ? -fall * (1 - back) + back : 1;
    const glow = (i === 0 ? bump(t, T.erste + 0.3, 1.6) : 0) + (i === 2 ? life(t, T.vorg + 0.3, T.wid, 0.4, 0.4) : 0);
    const ring = i === 3 ? life(t, T.kleinste + 0.8, T.keinef + 0.4, 0.4, 0.4) : 0;
    chainCard(ctx, sl, `A(${i + 1})`, {alpha: a * ap, state: st, size: 34, glow, ring});
    if (i < LAST) {
      const isB = i === 2;
      const brk = isB ? prog(t, T.pfeilvom + 1.0, 0.6) * (1 - repaired) : 0;
      chainArrow(ctx, sl, CH[i + 1], {alpha: a * ap, ok: 1, broken: brk, glow: bump(t, T.aber + 0.2, 1.6) * 0.8});
    }
  });
  dots(ctx, a);
  const lm = a * life(t, T.kleinste + 1.0, T.keinef + 0.4, 0.4, 0.4);
  label(ctx, [CH[3].c[0], CH[3].c[1] + 76], 'A(m)', {size: 28, color: YEL, alpha: lm, weight: 700, italic: true});
  label(ctx, [CH[3].c[0], CH[3].c[1] + 110], 'smallest false one', {size: 22, color: YEL, alpha: lm, weight: 600});
  const lv = a * life(t, T.vorg + 0.6, T.keinef + 0.4, 0.4, 0.4);
  label(ctx, [CH[2].c[0], CH[2].c[1] + 76], 'A(m − 1)', {size: 28, color: MINT, alpha: lv, weight: 700, italic: true});
  label(ctx, [CH[2].c[0], CH[2].c[1] + 110], 'true', {size: 22, color: MINT, alpha: lv, weight: 600});
  const m: XY = [(CH[2].c[0] + CH[3].c[0]) / 2, CH[2].c[1] - 76];
  label(ctx, m, 't ⇒ f', {size: 30, color: KOR, alpha: a * life(t, T.pfeilvom + 1.2, T.keinef + 0.4, 0.4, 0.4), weight: 700, mono: true});
  label(ctx, [1410, 760], 'contradiction', {size: 46, color: KOR, alpha: a * life(t, T.wid, T.keinef + 0.6, 0.3, 0.5) * (0.75 + 0.25 * clamp(bump(t, T.wid + 0.2, 0.8))), weight: 800});
  label(ctx, [1410, 760], 'no false card', {size: 40, color: MINT, alpha: a * prog(t, T.keinef + 0.8, 0.6), weight: 700});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseSquares(ctx, t);
  phaseChain(ctx, t);
  phaseTable(ctx, t);
  phaseNoStart(ctx, t);
  phaseEuler(ctx, t);
  phaseSmallest(ctx, t);
};
