// MG-V4: Punkte je Zeile zählen (injektiv, surjektiv, bijektiv). x² mit drei Fenstern, Beweise im Gitter,
// Spiegeln an der Diagonalen ergibt die Umkehrabbildung.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, easeOut, life, lerp, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {arrowPx, band, label, linePx, token} from '../img/kitSet';
import {drawAxes2, drawGrid, I2, px, Win, withClip} from '../ima/kit2d';
import {BS, F, rowCount} from '../img3/math';
import {curve, dotW, drawFiniteGrid, gy, pcurve} from '../img3/scene';
import {flip, hitsPos, hitsR, lin, sq} from './math';
import {T} from './timeline';

/* ---------- endliches Gitter ---------- */
const phaseFinite = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.parabel, 0.7));
  if (a <= 0.005) return;
  const coll = life(t, T.zwei + 0.4, T.surj, 0.5, 0.5);
  const empty = life(t, T.surj + 0.4, T.bij + 0.5, 0.5, 0.5);
  band(ctx, 1060, gy(2) - 34, 1700, gy(2) + 34, MATH.coral.base, 0.16 * a * coll);
  for (const b of [1, 3]) band(ctx, 1060, gy(b) - 34, 1700, gy(b) + 34, MATH.mist.base, 0.16 * a * empty);
  drawFiniteGrid(ctx, a, {k: 1, pts: () => 1, grid: 1, colors: (x) => (F[x] === 2 && coll > 0.3 ? MATH.coral.base : MATH.yellow.base)});
  BS.forEach((b, i) => {
    const n = rowCount(b);
    const col = n === 2 ? MATH.coral.base : n === 0 ? MATH.mist.base : MATH.mint.base;
    token(ctx, [1760, gy(b)], String(n), {alpha: a * prog(t, T.zeilen + 0.6 + i * 0.35, 0.4), r: 24, size: 24, color: col, glow: n === 2 ? bump(t, T.zwei + 0.4, 1.4) : n === 0 ? bump(t, T.surj + 0.4, 1.4) : 0});
  });
  label(ctx, [1760, 230], 'pro Zeile', {size: 24, alpha: a * prog(t, T.zeilen + 0.4, 0.5), color: MATH.mist.base, mono: true, weight: 500});
  label(ctx, [1590, gy(2) - 52], 'Kollision', {size: 28, alpha: a * coll, color: MATH.coral.base, weight: 600});
  label(ctx, [1590, gy(3) - 52], 'nicht getroffen', {size: 28, alpha: a * empty, color: MATH.mist.base, weight: 600});
};

/* ---------- x² mit drei Fenstern ---------- */
export const W4: Win = {ox: 1360, oy: 600, u: 115, clip: [880, 150, 1850, 1010]};
const XL = -2.6;
const XR = 3.9;
const YB = -3.5;
const YT = 3.9;
// Höhe der waagerechten Linie
const yAt = (t: number) => {
  if (t < T.hoehe1) return lerp(-2.6, 3.2, prog(t, T.parabel + 1.4, 3.6));
  if (t < T.hoeheM) return lerp(3.2, 1, prog(t, T.hoehe1, 0.7));
  if (t < T.ziel) return lerp(1, -1, prog(t, T.hoeheM, 0.7));
  if (t < T.defi) return lerp(0.15, 3.3, prog(t, T.leeren, 2.6));
  return lerp(0.15, 3.3, prog(t, T.genau - 0.4, 2.6));
};
const hline = (ctx: Ctx, y: number, a: number, n: number, ok: boolean) => {
  if (a <= 0.005) return;
  const l = px(W4, [XL - 1, y]);
  const r = px(W4, [XR + 1, y]);
  linePx(ctx, l, r, {color: MATH.lavender.base, alpha: 0.85 * a, width: 3});
  token(ctx, [1800, l[1]], String(n), {alpha: a, r: 24, size: 24, color: ok ? MATH.mint.base : MATH.coral.base});
};
const shade = (ctx: Ctx, x0: number, y0: number, x1: number, y1: number, a: number) => {
  if (a <= 0.005) return;
  ctx.globalAlpha = 0.72 * a;
  ctx.fillStyle = '#081024';
  ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  ctx.globalAlpha = 1;
};

const phaseParabola = (ctx: Ctx, t: number) => {
  const a = prog(t, T.parabel, 0.8);
  if (a <= 0.005) return;
  const o = px(W4, [0, 0]);
  const cutY = prog(t, T.ziel + 0.4, 0.9) * (1 - prog(t, T.surjz - 0.6, 0.6));
  const cutX = prog(t, T.defi + 0.4, 0.9) * (1 - prog(t, T.surjz - 0.6, 0.6));
  const parA = a * (1 - prog(t, T.surjz, 0.6)) + prog(t, T.spiegel, 0.8);
  const leftA = 1 - 0.85 * prog(t, T.defi + 0.4, 0.9) * (1 - prog(t, T.surjz - 0.6, 0.6)) - (t > T.spiegel ? 1 : 0);
  withClip(ctx, W4, () => {
    drawGrid(ctx, W4, I2, {alpha: 0.08 * a, n: 8});
    drawAxes2(ctx, W4, {alpha: 0.7 * a, x: [XL, XR], y: [YB, YT]});
    // Fenster: Zielmenge [0, ∞) und Definitionsmenge [0, ∞)
    shade(ctx, 880, o[1] + 2, 1850, 1010, cutY);
    shade(ctx, 880, 150, o[0] - 2, o[1] + 2, cutX);
    if (t < T.spiegel) {
      curve(ctx, W4, sq, 0, 1.97, {color: MATH.yellow.base, alpha: clamp(parA), draw: prog(t, T.parabel, 1.0)});
      curve(ctx, W4, sq, 0, -1.97, {color: MATH.yellow.base, alpha: clamp(parA) * clamp(leftA), draw: prog(t, T.parabel, 1.0)});
    }
    // waagerechte Linie mit Zähler
    const sw = a * (life(t, T.parabel + 1.4, T.fenster, 0.4, 0.5) + life(t, T.leeren, T.defi, 0.4, 0.4) + life(t, T.genau - 0.4, T.formel + 2.5, 0.4, 0.5));
    if (sw > 0.005) {
      const y = yAt(t);
      const pos = t > T.defi;
      const n = pos ? hitsPos(y) : hitsR(Math.abs(y) < 0.01 ? 0 : y);
      const ok = pos ? n === 1 : t > T.ziel ? n >= 1 : n === 1;
      hline(ctx, y, clamp(sw), n, ok);
      if (y >= 0) {
        dotW(ctx, W4, [Math.sqrt(y), y], ok ? MATH.yellow.base : MATH.coral.base, clamp(sw), 12);
        if (!pos) dotW(ctx, W4, [-Math.sqrt(y), y], ok ? MATH.yellow.base : MATH.coral.base, clamp(sw), 12);
      }
    }
    // Beweis injektiv: zwei Punkte in derselben Zeile liegen in derselben Spalte
    const inj = life(t, T.injz + 0.4, T.surjz - 0.4, 0.6, 0.5);
    if (inj > 0.005) {
      const x1 = 1.2;
      const x2 = lerp(1.85, x1, prog(t, T.injz + 2.2, 2.4));
      const y1 = sq(x1);
      linePx(ctx, px(W4, [XL, y1]), px(W4, [XR, y1]), {color: MATH.lavender.base, alpha: 0.7 * inj, width: 3, dash: [10, 8]});
      linePx(ctx, px(W4, [x1, YB]), px(W4, [x1, YT]), {color: MATH.sky.base, alpha: 0.5 * inj * prog(t, T.aus, 0.6), width: 3, dash: [10, 8]});
      dotW(ctx, W4, [x1, y1], MATH.yellow.base, inj, 13);
      dotW(ctx, W4, [x2, sq(x2)], MATH.sky.base, inj, 11);
      label(ctx, px(W4, [x1, -0.35]), 'x₁', {size: 30, alpha: inj, color: MATH.yellow.base});
      label(ctx, px(W4, [x2, -0.35 - 0.35 * (1 - clamp(Math.abs(x2 - x1) * 3))]), 'x₂', {size: 30, alpha: inj, color: MATH.sky.base});
    }
    // Beweis surjektiv: Gerade 2x + 3, Zeile y = 1 → x = −1
    const su = life(t, T.surjz + 0.2, T.spiegel, 0.6, 0.6);
    if (su > 0.005) {
      curve(ctx, W4, lin, -3.25, 0.45, {color: MATH.yellow.base, alpha: su, draw: prog(t, T.surjz + 0.2, 1.0)});
      const r = prog(t, T.surjz + 1.6, 1.0, easeOut);
      arrowPx(ctx, px(W4, [XR, 1]), px(W4, [lerp(XR, -1, r), 1]), {color: MATH.lavender.base, alpha: su, width: 3.5, dash: [10, 8], head: 16});
      dotW(ctx, W4, [-1, 1], MATH.yellow.base, su * prog(t, T.surjz + 2.5, 0.4), 13);
      arrowPx(ctx, px(W4, [-1, 1]), px(W4, [-1, 0]), {color: MATH.sky.base, alpha: su, draw: prog(t, T.zweix + 1.0, 0.8), width: 3.5, dash: [9, 7], head: 16});
      const q = px(W4, [-1, 0]);
      ctx.globalAlpha = su * prog(t, T.zweix + 1.8, 0.4);
      ctx.strokeStyle = MATH.yellow.base;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(q[0], q[1], 17 + 6 * bump(t, T.zweix + 1.8, 1.2), 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
      label(ctx, px(W4, [-1, -0.45]), 'x = −1', {size: 28, alpha: su * prog(t, T.zweix + 2.0, 0.5), color: MATH.yellow.base});
      label(ctx, px(W4, [3.2, 1.35]), 'y = 1', {size: 28, alpha: su * prog(t, T.surjz + 1.6, 0.5), color: MATH.lavender.base});
    }
    // Spiegeln an der Diagonalen
    const sp = prog(t, T.spiegel, 0.8);
    if (sp > 0.005) {
      linePx(ctx, px(W4, [-3, -3]), px(W4, [3.9, 3.9]), {color: MATH.mist.base, alpha: 0.8 * sp, width: 2.5, dash: [12, 10]});
      const k = prog(t, T.werden, 2.2);
      pcurve(ctx, W4, (s) => flip([s, sq(s)], k), 0, 1.97, {color: MATH.yellow.base, alpha: sp});
      // f₁ mit ganzer Parabel: das Spiegelbild hat Spalten mit zwei Punkten
      const bad = life(t, T.nur + 0.4, T.umkehr + 0.6, 0.6, 0.6);
      if (bad > 0.005) {
        const kb = prog(t, T.nur + 0.4, 1.8);
        pcurve(ctx, W4, (s) => flip([s, sq(s)], kb), 0, -1.97, {color: MATH.coral.base, alpha: bad});
        const vl = prog(t, T.nur + 2.4, 0.5) * bad;
        linePx(ctx, px(W4, [1, YB]), px(W4, [1, YT]), {color: MATH.coral.base, alpha: 0.7 * vl, width: 3});
        dotW(ctx, W4, [1, 1], MATH.coral.base, vl, 12);
        dotW(ctx, W4, [1, -1], MATH.coral.base, vl, 12);
        token(ctx, [px(W4, [1, 0])[0], 200], '2', {alpha: vl, r: 24, size: 24, color: MATH.coral.base});
      }
      label(ctx, px(W4, [3.3, 2.25]), '√x', {size: 40, alpha: prog(t, T.wurzel, 0.6), color: MATH.yellow.base, weight: 700});
      label(ctx, px(W4, [3.3, 3.75]), 'y = x', {size: 28, alpha: sp, color: MATH.mist.base, weight: 500});
    }
  });
  label(ctx, px(W4, [XR - 0.15, -0.35]), 'x', {size: 30, alpha: a, color: MATH.mist.base});
  label(ctx, px(W4, [0.3, YT - 0.2]), 'y', {size: 30, alpha: a, color: MATH.mist.base});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseFinite(ctx, t);
  phaseParabola(ctx, t);
};
