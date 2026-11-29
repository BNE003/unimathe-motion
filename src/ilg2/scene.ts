// LG-V2: „durch 4 teilbar ⇒ gerade“ an den Zahlen 1 bis 12. Die Zeile w f bleibt leer; deshalb muss die Implikation
// in den anderen Zeilen wahr sein. Im Mengenbild liegt A in B; Kontraposition, Umkehrung, Äquivalenz und Verneinung.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, glide, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {cross, label, lerpXY, token, XY} from '../img/kitSet';
import {badge, Box, Circle, fillField, frame, ring, sentenceCard, universe} from '../ilg/kitLogic';
import {A4, BINS, COL_IMP, EV, isPrime, U12} from './math';
import {T} from './timeline';

export const C2: XY = [1380, 620];
const YEL = MATH.yellow.base;
const SKY = MATH.sky.base;
const LAV = MATH.lavender.base;
const KOR = MATH.coral.base;
const MINT = MATH.mint.base;

/* ---------- Tafel mit Fächern ---------- */
const ROW_Y = [420, 540, 660, 780];
const HEAD_Y = 320;
const XA = 950;
const XB = 1030;
const BIN: [number, number] = [1090, 1690];
const XR = 1785;
const VALS: [string, string][] = [
  ['w', 'w'],
  ['w', 'f'],
  ['f', 'w'],
  ['f', 'f'],
];
const binOf = (n: number) => BINS.findIndex((b) => b.includes(n));
const binPos = (n: number): XY => {
  const r = binOf(n);
  const k = BINS[r].indexOf(n);
  return [BIN[0] + 60 + k * 92, ROW_Y[r]];
};
const startPos = (n: number): XY => [935 + (n - 1) * 80, 920];
const sortAt = (n: number) => {
  const r = binOf(n);
  const k = BINS[r].indexOf(n);
  return [T.vier, 0, T.zwei, T.ungerade][r] + 0.3 + k * 0.22;
};

/* ---------- Mengenbilder ---------- */
const U: Box = [900, 330, 1860, 960];
const B1: Circle = {c: [1420, 650], r: 280};
const A1s: Circle = {c: [1180, 650], r: 150};
const A1: Circle = {c: [1330, 650], r: 150};
// Gegenbeispiel prim ⇒ ungerade
const B3: Circle = {c: [1520, 650], r: 255};
const A3: Circle = {c: [1220, 650], r: 195};
const P2: Record<number, XY> = {
  4: [1268, 590],
  8: [1268, 710],
  12: [1300, 650],
  2: [1560, 545],
  6: [1610, 665],
  10: [1545, 785],
  1: [960, 410],
  3: [1100, 410],
  5: [960, 895],
  7: [1100, 900],
  9: [1795, 410],
  11: [1795, 900],
};
const P3: Record<number, XY> = {
  3: [1330, 590],
  5: [1385, 650],
  7: [1330, 712],
  11: [1295, 650],
  2: [1105, 650],
  1: [1625, 575],
  9: [1625, 735],
  4: [960, 410],
  6: [1690, 905],
  8: [1250, 905],
  10: [1795, 410],
  12: [1795, 900],
};
const lerpC = (a: Circle, b: Circle, k: number): Circle => ({c: lerpXY(a.c, b.c, k), r: a.r + (b.r - a.r) * k});

const phaseTable = (ctx: Ctx, t: number, tok: boolean) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.menge, 0.8));
  if (a <= 0.005) return;
  const g = a * prog(t, T.pruefen, 0.7);
  label(ctx, [XA, HEAD_Y], 'A', {size: 38, color: SKY, alpha: g, weight: 700, mono: true});
  label(ctx, [XB, HEAD_Y], 'B', {size: 38, color: LAV, alpha: g, weight: 700, mono: true});
  label(ctx, [XR, HEAD_Y], 'A ⇒ B', {size: 32, color: YEL, alpha: g * prog(t, T.halten, 0.6), weight: 700, mono: true});
  ROW_Y.forEach((y, r) => {
    const ra = g * prog(t, T.pruefen + 0.3 + r * 0.2, 0.5);
    label(ctx, [XA, y], VALS[r][0], {size: 36, color: VALS[r][0] === 'w' ? MINT : KOR, alpha: ra, weight: 700, mono: true});
    label(ctx, [XB, y], VALS[r][1], {size: 36, color: VALS[r][1] === 'w' ? MINT : KOR, alpha: ra, weight: 700, mono: true});
    const empty = r === 1;
    const warn = empty ? life(t, T.zeile, Infinity, 0.5) : 0;
    const pulse = empty ? bump(t, T.leer, 1.6) + bump(t, T.einzige, 1.6) : 0;
    frame(ctx, [BIN[0], y - 50, BIN[1], y + 50], empty && warn > 0.3 ? KOR : 'rgba(169,190,255,0.5)', ra * (0.7 + 0.3 * warn), {dash: empty ? [10, 8] : undefined, width: 2.5 + 2 * pulse, fill: 0.05 + 0.1 * pulse});
    if (empty) label(ctx, [(BIN[0] + BIN[1]) / 2, y], 'bricht den Satz', {size: 30, color: KOR, alpha: ra * prog(t, T.einzige + 0.6, 0.6), weight: 600});
    // Ergebnisspalte
    const hyp = r === 2 ? life(t, T.wuerden + 0.4, T.darum, 0.4, 0.3) : 0;
    const fin = prog(t, T.darum + 1.0 + r * 0.35, 0.4);
    if (hyp > 0.005) label(ctx, [XR, y], 'f ?', {size: 36, color: KOR, alpha: ra * hyp, weight: 700, mono: true});
    label(ctx, [XR, y], COL_IMP[r], {size: 38, color: COL_IMP[r] === 'w' ? MINT : KOR, alpha: ra * fin, weight: 700, mono: true});
  });
  if (!tok) return;
};

const tokenAt = (t: number, n: number): {p: XY; col: string; al: number; glow: number} => {
  // Fächer
  const ks = prog(t, sortAt(n), 0.9, glide);
  let p = lerpXY(startPos(n), binPos(n), ks);
  const r = binOf(n);
  let col = ks > 0.5 ? [YEL, KOR, LAV, MATH.mist.base][r] : MATH.chalk.base;
  if (ks > 0.5 && r === 0) col = SKY;
  let glow = 0;
  if (n === 6 || n === 3) glow += bump(t, T.halten + (n === 3 ? 0.9 : 0.2), 1.6) + bump(t, T.wuerden + 0.6, 2.0);
  // Mengenbild
  const k2 = prog(t, T.menge + 0.2 + (n % 6) * 0.08, 1.2, glide);
  p = lerpXY(p, P2[n], k2);
  if (k2 > 0.5) col = A4(n) ? SKY : EV(n) ? LAV : MATH.mist.base;
  if (n === 7) glow += bump(t, T.nie, 2.2);
  if (n === 6) glow += bump(t, T.sechsW, 2.2);
  if (n === 6 && t > T.sechsW && t < T.hinr + 0.6) col = KOR;
  // Gegenbeispiel prim ⇒ ungerade
  const k3 = prog(t, T.bewohner + 0.4 + (n % 5) * 0.08, 1.3, glide);
  p = lerpXY(p, P3[n], k3);
  if (k3 > 0.5) col = isPrime(n) ? (n % 2 ? MINT : KOR) : n % 2 ? LAV : MATH.mist.base;
  if (n === 2) glow += life(t, T.bewohner + 2.4, Infinity, 0.6) * 0.8;
  // Äquivalenz: Marken treten zurück
  const dim = 1 - 0.75 * life(t, T.liegen + 0.2, T.vern + 0.3, 0.5, 0.5);
  return {p, col, al: dim, glow};
};

const phaseSets = (ctx: Ctx, t: number) => {
  const a = prog(t, T.menge, 0.8);
  if (a <= 0.005) return;
  universe(ctx, U, a, 'Zahlen 1 bis 12');
  const slide = prog(t, T.kreis, 1.6);
  const eq = life(t, T.liegen + 0.4, T.vern + 0.2, 1.2, 0.8);
  const k3 = prog(t, T.bewohner + 0.4, 1.3);
  let cA = lerpC(A1s, A1, slide);
  cA = lerpC(cA, B1, eq);
  cA = lerpC(cA, A3, k3);
  const cB = lerpC(B1, B3, k3);
  // Feld A ohne B
  const hole = (1 - k3) * life(t, T.menge + 0.6, T.ablesen, 0.6, 0.5);
  fillField(ctx, U, [cA, cB], [true, false], KOR, a * 0.32 * hole);
  const hole3 = life(t, T.bewohner + 1.6, Infinity, 0.6);
  fillField(ctx, U, [cA, cB], [true, false], KOR, a * 0.3 * hole3);
  // Kontraposition: außerhalb von B
  const out = life(t, T.ausserhalb + 0.3, T.umkehr, 0.6, 0.5);
  fillField(ctx, U, [cA, cB], [null, false], MATH.mist.base, a * 0.3 * out);
  ring(ctx, cB, LAV, a, {glow: bump(t, T.notw, 1.8) + 0.8 * bump(t, T.aequi, 1.8)});
  ring(ctx, cA, SKY, a, {glow: bump(t, T.teil, 1.8) + bump(t, T.hinr, 1.8) + 0.8 * bump(t, T.aequi, 1.8)});
  // Beschriftungen
  const l1 = a * (1 - prog(t, T.liegen, 0.4)) * (1 - k3) + a * life(t, T.vern, T.bewohner + 0.4, 0.4, 0.3);
  const l2 = a * life(t, T.liegen + 0.4, T.vern, 0.5, 0.3);
  const l3 = a * prog(t, T.bewohner + 1.0, 0.6);
  label(ctx, [cA.c[0], cA.c[1] - cA.r - 30], 'A: durch 4 teilbar', {size: 28, color: SKY, alpha: l1, weight: 700});
  label(ctx, [cB.c[0] + 120, cB.c[1] - cB.r - 2], 'B: gerade', {size: 28, color: LAV, alpha: l1, weight: 700});
  label(ctx, [1020, 600], 'A: n gerade', {size: 28, color: SKY, alpha: l2, weight: 700});
  label(ctx, [1020, 645], 'B: n² gerade', {size: 28, color: LAV, alpha: l2, weight: 700});
  label(ctx, [cA.c[0] - 40, cA.c[1] - cA.r - 28], 'A: prim', {size: 28, color: SKY, alpha: l3, weight: 700});
  label(ctx, [cB.c[0] + 90, cB.c[1] - cB.r - 4], 'B: ungerade', {size: 28, color: LAV, alpha: l3, weight: 700});
  // A ohne B: leer
  const lh = a * life(t, T.menge + 1.4, T.ablesen, 0.5, 0.4) * (1 - k3);
  label(ctx, [cA.c[0] - 70, cA.c[1] + cA.r + 36], 'A ohne B: leer', {size: 28, color: KOR, alpha: lh, weight: 600});
  // hinreichend / notwendig
  const hn = a * life(t, T.hinr + 0.4, T.liegen, 0.5, 0.4);
  label(ctx, [A1.c[0], A1.c[1] + A1.r + 30], 'hinreichend', {size: 28, color: SKY, alpha: hn, weight: 700});
  const nn = a * life(t, T.notw, T.liegen, 0.5, 0.4);
  label(ctx, [B1.c[0] + 150, B1.c[1] + B1.r - 10], 'notwendig', {size: 28, color: LAV, alpha: nn, weight: 700});
  // Äquivalenz: beide Seitenfelder leer
  label(ctx, [1020, 700], 'beide gleich', {size: 28, color: YEL, alpha: a * life(t, T.aequi - 0.6, T.vern, 0.5, 0.3), weight: 700});
  // A und nicht B
  label(ctx, [1060, 882], 'A und nicht B', {size: 28, color: KOR, alpha: a * prog(t, T.bewohner + 1.8, 0.6), weight: 700});
  // Umkehrung: Kreuz an der 6
  cross(ctx, [P2[6][0] + 46, P2[6][1] - 44], 26, KOR, a * life(t, T.sechsW + 0.4, T.hinr + 0.6, 0.4, 0.4));
};

const phaseTokens = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal + 0.4, 0.8);
  if (a <= 0.005) return;
  U12.forEach((n) => {
    const {p, col, al, glow} = tokenAt(t, n);
    token(ctx, p, String(n), {alpha: a * al * prog(t, T.reveal + 0.4 + n * 0.05, 0.4), color: col, r: 30, glow});
    const s = sortAt(n);
    badge(ctx, [p[0] - 20, p[1] - 50], A4(n) ? 'w' : 'f', a * life(t, s - 0.1, s + 1.3, 0.25, 0.4), 15);
    badge(ctx, [p[0] + 20, p[1] - 50], EV(n) ? 'w' : 'f', a * life(t, s - 0.1, s + 1.3, 0.25, 0.4), 15);
  });
};

export const drawScene = (ctx: Ctx, t: number) => {
  const card = prog(t, T.satz, 0.6) * (1 - prog(t, T.menge, 0.6));
  const st = life(t, T.wahr, T.wuerden + 0.4, 0.5, 0.3) - life(t, T.wuerden + 0.4, T.darum + 0.6, 0.3, 0.4) + life(t, T.darum + 1.2, Infinity, 0.5);
  sentenceCard(ctx, [1380, 210], 'Durch 4 teilbar  ⇒  gerade', {alpha: card, state: 0.8 * st, size: 34});
  label(ctx, [1380, 270], 'Satz falsch?', {size: 28, color: KOR, alpha: card * life(t, T.wuerden + 0.5, T.darum + 0.6, 0.4, 0.4), weight: 700});
  phaseTable(ctx, t, true);
  phaseSets(ctx, t);
  phaseTokens(ctx, t);
};
