// LG-V3: Quantoren als Spiel. Bei ∀ wählt der Gegner, bei ∃ du. Im Gitter Schlösser × Schlüssel heißt ∀x∃y
// „jede Spalte hat einen Punkt“, ∃y∀x „eine Zeile ist voll“. Über ℝ: y > x. Verneinen: eine leere Spalte.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {arrowPx, band, check, cross, label, lerpXY, linePx, token, XY} from '../img/kitSet';
import {dotPx, roleChip} from '../ilg/kitLogic';
import {DIAG, ROW_B} from './math';
import {T} from './timeline';

export const C3: XY = [1380, 600];
const KOR = MATH.coral.base;
const MINT = MATH.mint.base;
const YEL = MATH.yellow.base;
const gx = (i: number) => 1170 + i * 135;
const gy = (j: number) => 770 - j * 125;
const KEYS = ['a', 'b', 'c', 'd'];

/* ---------- Rollen ---------- */
const phaseRoles = (ctx: Ctx, t: number) => {
  // Einführung groß in der Mitte
  const intro = prog(t, T.spiel, 0.6) * (1 - prog(t, T.hier, 0.6));
  roleChip(ctx, [1380, 470], 'gegner', {alpha: intro * prog(t, T.gegner, 0.5), active: 1, size: 44, text: 'für alle: Gegner wählt'});
  roleChip(ctx, [1380, 600], 'du', {alpha: intro * prog(t, T.gegner + 1.4, 0.5), active: 1, size: 44, text: 'es gibt: du wählst'});
  const ord = intro * prog(t, T.reihen + 0.6, 0.6);
  arrowPx(ctx, [1080, 740], [1680, 740], {color: MATH.mist.base, alpha: ord, width: 3, draw: prog(t, T.reihen + 0.6, 1.2)});
  label(ctx, [1380, 790], 'gewählt wird von links nach rechts', {size: 28, color: MATH.mist.base, alpha: ord, weight: 500});

  // Zugfolge oben: Reihenfolge je nach Phase
  const a = prog(t, T.zujedem, 0.6) * (1 - prog(t, T.reell - 0.3, 0.5)) + life(t, T.tauscht, Infinity, 0.6);
  if (a <= 0.005) return;
  const P1: XY = [1190, 215];
  const P2: XY = [1570, 215];
  // 0: Gegner zuerst (∀x∃y), 1: du zuerst (∃y∀x), 2: Verneinung (du wählst das Schloss)
  const sw = prog(t, T.tausch + 0.3, 1.0) * (1 - prog(t, T.vern - 0.6, 0.5));
  const neg = prog(t, T.tauscht + 0.3, 1.0);
  const g = lerpXY(P1, P2, sw);
  const d = lerpXY(P2, P1, sw);
  const turn1 = (t > T.zeigt && t < T.zeigt + 1.6) || (t > T.sucht && t < T.keine) ? 1 : 0;
  const turn2 = (t > T.zeigt + 1.6 && t < T.gelingt + 3) || (t > T.zuerst && t < T.sucht) ? 1 : 0;
  const ga = a * (1 - neg);
  roleChip(ctx, g, 'gegner', {alpha: ga, active: Math.max(turn1, 0.3), size: 30, text: 'Gegner: Schloss'});
  roleChip(ctx, d, 'du', {alpha: ga, active: Math.max(turn2, 0.3), size: 30, text: 'du: Schlüssel'});
  arrowPx(ctx, [1365, 215], [1400, 215], {color: MATH.mist.base, alpha: a * 0.8, width: 3, head: 14});
  roleChip(ctx, P1, 'du', {alpha: a * neg, active: 1, size: 30, text: 'du: Schloss'});
  roleChip(ctx, P2, 'gegner', {alpha: a * neg, active: 0.4, size: 30, text: 'Gegner: Schlüssel'});
};

/* ---------- Gitter ---------- */
const pointsAlpha = (t: number, x: number, y: number) => {
  const diag = x === y ? prog(t, T.punkt + 0.6 + x * 0.25, 0.4) : 0;
  const rowB = y === 1 && x !== 1 ? prog(t, T.general + 0.8 + x * 0.3, 0.4) * (1 - prog(t, T.vern - 0.4, 0.5)) : 0;
  let v = Math.max(diag, rowB);
  if (x === 2 && y === 2) v *= 1 - prog(t, T.nichtjede - 0.4, 0.8);
  return v;
};
const phaseGrid = (ctx: Ctx, t: number) => {
  const a = prog(t, T.hier, 0.8) * (1 - prog(t, T.reell, 0.7)) + life(t, T.vern, Infinity, 0.7);
  if (a <= 0.005) return;
  // Bänder: Spalten und Zeilen
  const col = (i: number) =>
    (i === 2 ? life(t, T.zeigt + 0.2, T.gelingt, 0.4, 0.4) : 0) +
    [0, 3, 1].map((c, k) => (c === i ? life(t, T.gelingt + 0.6 + k * 0.8, T.gelingt + 1.4 + k * 0.8, 0.3, 0.3) : 0)).reduce((s, v) => s + v, 0) +
    life(t, T.mitihr + 0.4 + i * 0.6, T.mitihr + 1.2 + i * 0.6, 0.3, 0.3);
  for (let i = 0; i < 4; i++) band(ctx, gx(i) - 52, gy(3) - 62, gx(i) + 52, gy(0) + 62, MATH.sky.base, a * 0.16 * clamp(col(i)));
  const row = (j: number) =>
    (j === 1 ? life(t, T.zuerst + 0.6, T.keine, 0.4, 0.4) : 0) +
    [0, 1, 2, 3].map((r) => (r === j ? life(t, T.keine + 0.3 + r * 0.6, T.keine + 1.0 + r * 0.6, 0.3, 0.3) : 0)).reduce((s, v) => s + v, 0) +
    (j === 1 ? life(t, T.general + 0.4, T.aus, 0.5, 0.5) : 0);
  for (let j = 0; j < 4; j++) band(ctx, gx(0) - 62, gy(j) - 52, gx(3) + 62, gy(j) + 52, MINT, a * 0.14 * clamp(row(j)));
  // leere Spalte
  const empty = a * prog(t, T.nichtjede + 0.4, 0.6);
  band(ctx, gx(2) - 52, gy(3) - 62, gx(2) + 52, gy(0) + 62, KOR, 0.2 * empty);
  label(ctx, [gx(2), gy(3) - 95], 'leere Spalte', {size: 28, color: KOR, alpha: empty, weight: 700});
  // Gitterpunkte und Achsen
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++) {
      ctx.globalAlpha = a * 0.45;
      ctx.fillStyle = MATH.mist.base;
      ctx.beginPath();
      ctx.arc(gx(i), gy(j), 5, 0, Math.PI * 2);
      ctx.fill();
    }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 4; i++) token(ctx, [gx(i), gy(0) + 110], String(i + 1), {alpha: a * prog(t, T.hier + 0.3 + i * 0.12, 0.4), color: MATH.sky.base, r: 28});
  for (let j = 0; j < 4; j++) token(ctx, [gx(0) - 120, gy(j)], KEYS[j], {alpha: a * prog(t, T.hier + 0.9 + j * 0.12, 0.4), color: MATH.lavender.base, r: 28});
  label(ctx, [gx(1.5), gy(0) + 175], 'Schlösser', {size: 28, color: MATH.sky.base, alpha: a * prog(t, T.hier + 0.6, 0.5), weight: 600});
  label(ctx, [gx(0) - 120, gy(3) - 80], 'Schlüssel', {size: 28, color: MATH.lavender.base, alpha: a * prog(t, T.hier + 1.2, 0.5), weight: 600});
  // Punkte „passt“
  const pts: [number, number][] = [...DIAG, ...ROW_B];
  pts.forEach(([x, y]) => {
    const v = a * pointsAlpha(t, x, y);
    const hit =
      (x === 2 && y === 2 ? bump(t, T.zeigt + 1.6, 1.6) : 0) +
      [0, 3, 1].map((c, k) => (c === x && y === x ? bump(t, T.gelingt + 0.7 + k * 0.8, 1.0) : 0)).reduce((s, w) => s + w, 0) +
      (y === 1 ? bump(t, T.mitihr + 0.4 + x * 0.6, 1.0) : 0);
    dotPx(ctx, [gx(x), gy(y)], 17, y === 1 && x !== 1 ? YEL : MINT, v, hit);
  });
  // Gegner findet Lücken in den Zeilen
  for (let j = 0; j < 4; j++) {
    const gapX = j === 0 ? 1 : 0;
    const at = j === 1 ? T.sucht + 0.6 : T.keine + 0.4 + j * 0.6;
    const c = a * life(t, at, T.dieselben + 1.0, 0.3, 0.5);
    cross(ctx, [gx(gapX), gy(j)], 26, KOR, c);
  }
  check(ctx, [gx(3) + 100, gy(3) - 60], 38, MINT, a * life(t, T.gelingt + 2.8, T.tausch, 0.3, 0.4), prog(t, T.gelingt + 2.8, 0.5));
  check(ctx, [gx(3) + 110, gy(1)], 38, MINT, a * life(t, T.general + 2.2, T.reell, 0.3, 0.4), prog(t, T.general + 2.2, 0.5));
};

/* ---------- über ℝ: y > x ---------- */
const OX = 1380;
const OY = 640;
const UU = 70;
const P = (x: number, y: number): XY => [OX + x * UU, OY - y * UU];
const phaseReal = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reell, 0.8) * (1 - prog(t, T.vern - 0.2, 0.6));
  if (a <= 0.005) return;
  const X0 = -6;
  const X1 = 6;
  const Y0 = -4.5;
  const Y1 = 4.5;
  // Gebiet y > x
  const f = a * prog(t, T.ygx, 0.8);
  ctx.save();
  ctx.beginPath();
  ctx.rect(P(X0, Y1)[0], P(X0, Y1)[1], (X1 - X0) * UU, (Y1 - Y0) * UU);
  ctx.clip();
  ctx.globalAlpha = f * 0.22;
  ctx.fillStyle = MATH.lavender.base;
  ctx.beginPath();
  ctx.moveTo(...P(X0, X0));
  ctx.lineTo(...P(Y1, Y1));
  ctx.lineTo(...P(X0, Y1));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.globalAlpha = 1;
  // Achsen
  linePx(ctx, P(X0, 0), P(X1, 0), {color: MATH.mist.base, alpha: a * 0.8, width: 2.5});
  linePx(ctx, P(0, Y0), P(0, Y1), {color: MATH.mist.base, alpha: a * 0.8, width: 2.5});
  label(ctx, [P(X1, 0)[0] - 10, P(X1, 0)[1] + 30], 'x', {size: 30, color: MATH.sky.base, alpha: a, italic: true});
  label(ctx, [P(0, Y1)[0] + 26, P(0, Y1)[1] + 14], 'y', {size: 30, color: MATH.lavender.base, alpha: a, italic: true});
  linePx(ctx, P(-4.5, -4.5), P(4.5, 4.5), {color: MATH.lavender.base, alpha: f * 0.9, width: 3, dash: [10, 8]});
  label(ctx, [P(-2.6, 2.4)[0], P(-2.6, 2.4)[1]], 'y > x', {size: 36, color: MATH.lavender.base, alpha: f, weight: 700, italic: true});
  // senkrechte Linie bei x = 2
  const v = a * life(t, T.senk, T.waag, 0.5, 0.5);
  const up = prog(t, T.senk + 0.3, 1.6);
  linePx(ctx, P(2, Y0), P(2, Y0 + (Y1 - Y0) * up), {color: MATH.sky.base, alpha: v, width: 4});
  dotPx(ctx, P(2, 3), 12, YEL, v * prog(t, T.senk + 1.6, 0.4), bump(t, T.senk + 1.8, 1.4));
  label(ctx, [P(2, 3)[0] + 100, P(2, 3)[1] - 26], 'y = x + 1', {size: 28, color: YEL, alpha: v * prog(t, T.senk + 2.0, 0.5), weight: 700});
  // Sweep: jede senkrechte Linie trifft das Gebiet
  const sweep = life(t, T.senk + 3.2, T.waag, 0.4, 0.4);
  if (sweep > 0.005) {
    const xs = -5 + 10 * prog(t, T.senk + 3.2, 2.4);
    linePx(ctx, P(xs, Y0), P(xs, Y1), {color: MATH.sky.base, alpha: a * sweep * 0.6, width: 3});
    dotPx(ctx, P(xs, Math.min(Y1 - 0.2, xs + 1)), 10, YEL, a * sweep);
  }
  // waagerechte Linie bei y = 3 verlässt das Gebiet bei x = 3
  const h = a * prog(t, T.waag, 0.5);
  const right = prog(t, T.waag + 0.4, 1.8);
  linePx(ctx, P(X0, 3), P(X0 + (X1 - X0) * right, 3), {color: MINT, alpha: h, width: 4});
  const out = prog(t, T.waag + 1.8, 0.5);
  linePx(ctx, P(3, 3), P(X0 + (X1 - X0) * right, 3), {color: KOR, alpha: h * out, width: 5});
  dotPx(ctx, P(4, 3), 12, KOR, h * prog(t, T.waag + 2.2, 0.4), bump(t, T.waag + 2.4, 1.4));
  label(ctx, [P(4, 3)[0] + 10, P(4, 3)[1] - 34], '(4, 3): y < x', {size: 28, color: KOR, alpha: h * prog(t, T.waag + 2.6, 0.5), weight: 700});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseRoles(ctx, t);
  phaseGrid(ctx, t);
  phaseReal(ctx, t);
};
