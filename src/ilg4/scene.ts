// LG-V4: Konvergenz gegen 0 als Spiel. Der Gegner legt einen ε-Schlauch, du antwortest mit N. 1/n gewinnt immer;
// 0, 1, 0, 1, … verliert: Nach dem Verneinen wählt der Widerleger ε = ½ und findet hinter jedem N eine Eins.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, glide, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {check, label, linePx, XY} from '../img/kitSet';
import {dotPx, roleChip} from '../ilg/kitLogic';
import {a as seqA, b as seqB, EPS1, EPS2, N1, N2} from './math';
import {T} from './timeline';

export const C4: XY = [1420, 640];
const KOR = MATH.coral.base;
const MINT = MATH.mint.base;
const BOX: [number, number, number, number] = [1000, 340, 1860, 990];
const OX = 1020;
const UX = 39;
const OY = 815;
const UY = 400;
const px = (n: number, v: number): XY => [OX + n * UX, OY - v * UY];
const NMAX = 21;

// ε im Zeitverlauf
const epsAt = (t: number) => {
  let e = EPS1 * prog(t, T.waehlt + 0.4, 1.2);
  e += (EPS2 - EPS1) * prog(t, T.enger + 0.3, 1.2);
  e += (0.025 - EPS2) * prog(t, T.egal + 0.4, 1.6);
  return e;
};
const epsA = (t: number) => life(t, T.waehlt + 0.2, T.andere, 0.5, 0.6);
// N im Zeitverlauf (als Kommazahl für die Bewegung)
const NAt = (t: number) => {
  let N = 1 + 2 * prog(t, T.jetzt + 0.4, 1.0);
  N += (N1 - 3) * prog(t, T.mitN4 + 0.2, 0.8);
  N += (N2 - N1) * prog(t, T.elf + 0.3, 1.2);
  N += (NMAX + 1 - N2) * prog(t, T.egal + 1.0, 2.0);
  return N;
};
const NA = (t: number) => life(t, T.jetzt + 0.2, T.andere, 0.5, 0.6);
// Widerlegung: ε = ½, N = 5, dann 12
const NBAt = (t: number) => 5 + 7 * prog(t, T.welches + 2.4, 1.0);
const NBA = (t: number) => life(t, T.welches, Infinity, 0.5);

const drawBand = (ctx: Ctx, eps: number, alpha: number, color: string) => {
  if (alpha <= 0.005 || eps <= 0) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(BOX[0], BOX[1], BOX[2] - BOX[0], BOX[3] - BOX[1]);
  ctx.clip();
  const y0 = OY - eps * UY;
  const y1 = OY + eps * UY;
  ctx.globalAlpha = alpha * 0.16;
  ctx.fillStyle = color;
  ctx.fillRect(OX, y0, NMAX * UX + 30, y1 - y0);
  ctx.restore();
  linePx(ctx, [OX, OY - eps * UY], [OX + NMAX * UX + 30, OY - eps * UY], {color, alpha: alpha * 0.8, width: 2.5, dash: [10, 8]});
  if (OY + eps * UY < BOX[3]) linePx(ctx, [OX, OY + eps * UY], [OX + NMAX * UX + 30, OY + eps * UY], {color, alpha: alpha * 0.8, width: 2.5, dash: [10, 8]});
};

const phasePlot = (ctx: Ctx, t: number) => {
  const al = prog(t, T.einsn, 0.8);
  if (al <= 0.005) return;
  // Achsen
  linePx(ctx, [OX, OY], [OX + NMAX * UX + 40, OY], {color: MATH.mist.base, alpha: al * 0.9, width: 2.5});
  linePx(ctx, [OX, BOX[3] - 10], [OX, BOX[1] + 10], {color: MATH.mist.base, alpha: al * 0.9, width: 2.5});
  label(ctx, [OX + NMAX * UX + 40, OY + 30], 'n', {size: 30, color: MATH.chalk.base, alpha: al, italic: true});
  label(ctx, [OX - 28, OY - UY], '1', {size: 26, color: MATH.mist.base, alpha: al, mono: true, weight: 500});
  label(ctx, [OX - 28, OY], '0', {size: 26, color: MATH.mist.base, alpha: al, mono: true, weight: 500});
  linePx(ctx, [OX - 8, OY - UY], [OX + 8, OY - UY], {color: MATH.mist.base, alpha: al, width: 2});
  for (const n of [5, 10, 15, 20]) label(ctx, [OX + n * UX, OY + 30], String(n), {size: 24, color: MATH.mist.base, alpha: al, mono: true, weight: 500});
  // Schlauch: erst Gegner (koralle), in der Widerlegung du (mint)
  const e = epsAt(t);
  drawBand(ctx, e, al * epsA(t), KOR);
  if (epsA(t) > 0.05) label(ctx, [OX + NMAX * UX + 20, OY - e * UY - 24], `ε = ${t < T.enger + 1.0 ? '0.3' : t < T.egal + 0.6 ? '0.1' : '…'}`, {size: 28, color: KOR, alpha: al * epsA(t) * (e > 0.05 ? 1 : 0), align: 'right', weight: 700});
  const eB = 0.5 * prog(t, T.wer + 0.6, 1.0);
  const bA = life(t, T.wer + 0.4, Infinity, 0.5);
  drawBand(ctx, eB, al * bA, MINT);
  if (bA > 0.05) label(ctx, [OX + NMAX * UX + 20, OY - eB * UY - 24], 'ε = ½', {size: 28, color: MINT, alpha: al * bA, align: 'right', weight: 700});
  // N-Linie
  const N = NAt(t);
  const nl = al * NA(t);
  if (nl > 0.005 && N <= NMAX + 0.5) {
    linePx(ctx, [OX + (N - 0.5) * UX, BOX[1] + 20], [OX + (N - 0.5) * UX, BOX[3] - 20], {color: MINT, alpha: nl, width: 4});
    label(ctx, [OX + (N - 0.5) * UX + 12, BOX[3] - 40], `N = ${Math.round(N)}`, {size: 28, color: MINT, alpha: nl, align: 'left', weight: 700});
  }
  const NB = NBAt(t);
  const nb = al * NBA(t);
  if (nb > 0.005) {
    linePx(ctx, [OX + (NB - 0.5) * UX, BOX[1] + 20], [OX + (NB - 0.5) * UX, BOX[3] - 20], {color: KOR, alpha: nb, width: 4});
    label(ctx, [OX + (NB - 0.5) * UX + 12, BOX[3] - 40], `N = ${Math.round(NB)}`, {size: 28, color: KOR, alpha: nb, align: 'left', weight: 700});
  }
  // Folgenglieder: 1/n, dann 0, 1, 0, 1, …
  const mo = prog(t, T.andere + 0.4, 1.4, glide);
  for (let n = 1; n <= NMAX - 1; n++) {
    const v = seqA(n) + (seqB(n) - seqA(n)) * mo;
    const p = px(n, v);
    const show = al * prog(t, T.einsn + 0.3 + n * 0.06, 0.3);
    let col = MATH.chalk.base;
    let glow = 0;
    if (mo < 0.5 && nl > 0.3 && n >= Math.round(N)) col = Math.abs(v) < epsAt(t) ? MINT : KOR;
    if (mo < 0.5 && nl > 0.3 && n < Math.round(N)) col = MATH.mist.base;
    if (n === 3 && t > T.jetzt + 1.2 && t < T.mitN4 + 0.4) glow = 1;
    if (mo > 0.5 && nb > 0.3 && n >= Math.round(NB)) col = Math.abs(v) >= 0.5 ? KOR : MATH.mist.base;
    const hot = (n === 6 ? life(t, T.dahinter, T.welches + 2.6, 0.3, 0.4) : 0) + (n === 12 ? life(t, T.welches + 3.4, Infinity, 0.3) : 0);
    if (mo > 0.5 && hot > 0.01) glow = hot;
    dotPx(ctx, p, 10, col, show, glow);
  }
  // Häkchen der beiden Runden
  check(ctx, [BOX[2] - 60, BOX[1] + 110], 40, MINT, al * life(t, T.viertel, T.enger, 0.3, 0.3), prog(t, T.viertel, 0.5));
  check(ctx, [BOX[2] - 60, BOX[1] + 110], 40, MINT, al * life(t, T.elf + 1.6, T.egal, 0.3, 0.3), prog(t, T.elf + 1.6, 0.5));
  label(ctx, [px(6, 1)[0] + 6, px(6, 1)[1] - 34], 'n = 6', {size: 26, color: KOR, alpha: al * life(t, T.dahinter + 0.3, T.welches + 2.6, 0.3, 0.3), weight: 700});
  label(ctx, [px(12, 1)[0] + 6, px(12, 1)[1] - 34], 'n = 12', {size: 26, color: KOR, alpha: al * life(t, T.welches + 3.6, Infinity, 0.3), weight: 700});
};

// Zugfolge unter der Formel
const CH: XY[] = [
  [215, 318],
  [465, 318],
  [715, 318],
];
const phaseChips = (ctx: Ctx, t: number) => {
  const a = prog(t, T.drei + 0.6, 0.6);
  if (a <= 0.005) return;
  const neg = prog(t, T.rollen, 0.8);
  const act = (i: number) =>
    [
      bump(t, T.waehlt + 0.3, 2.2) + bump(t, T.enger + 0.3, 2.0),
      bump(t, T.jetzt + 0.3, 2.2) + bump(t, T.elf, 2.0),
      bump(t, T.viertel - 0.6, 2.0),
    ][i];
  const actB = (i: number) => [bump(t, T.wer + 0.4, 2.4), bump(t, T.welches, 2.2) + bump(t, T.welches + 2.4, 1.6), bump(t, T.dahinter, 2.2)][i];
  const txt = ['ε', 'N', 'n ≥ N'];
  for (let i = 0; i < 3; i++) {
    const who1 = i === 1 ? 'du' : 'gegner';
    const who2 = i === 1 ? 'gegner' : 'du';
    roleChip(ctx, CH[i], who1, {alpha: a * (1 - neg), active: 0.35 + 0.65 * clamp(act(i)), size: 28, text: `${who1 === 'du' ? 'You' : 'Opponent'}: ${txt[i]}`});
    roleChip(ctx, CH[i], who2, {alpha: a * neg, active: 0.35 + 0.65 * clamp(actB(i)), size: 28, text: `${who2 === 'du' ? 'You' : 'Opponent'}: ${txt[i]}`});
  }
};

export const drawScene = (ctx: Ctx, t: number) => {
  phasePlot(ctx, t);
  phaseChips(ctx, t);
};
