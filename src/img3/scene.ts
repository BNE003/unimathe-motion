// MG-V3: Pfeildiagramm → Gitter A × B (jeder Pfeil wird ein Punkt). Abbildung heißt: genau ein Punkt pro Spalte.
// Danach dasselbe für Graphen über ℝ (x², 1/x, liegende Parabel) und Bild bzw. Urbild über Spalten und Zeilen.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, easeOut, life, lerp, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {arrowPx, band, hull, label, lerpXY, linePx, token, XY} from '../img/kitSet';
import {drawAxes2, drawGrid, I2, px, Win, withClip} from '../ima/kit2d';
import {AS, BS, F, rowCount} from './math';
import {T} from './timeline';

/* ---------- endliche Abbildung ---------- */
export const colA = (a: number): XY => [1080, 330 + (a - 1) * 150];
export const colB = (b: number): XY => [1620, 255 + (b - 1) * 150];
export const gx = (a: number) => 1120 + (a - 1) * 170;
export const gy = (b: number) => 860 - (b - 1) * 140;
export const axA = (a: number): XY => [gx(a), 965];
export const axB = (b: number): XY => [990, gy(b)];
export const morphAt = (t: number) => prog(t, T.drehen + 0.3, 2.2);
export const pointAt = (t: number, a: number) => prog(t, T.punkt + 0.3 + (a - 1) * 0.35, 0.9);

// Gitter mit Achsenmarken, Punkten und (optional) Pfeilen auf dem Weg dorthin. Auch von MG-V4 benutzt.
export const drawFiniteGrid = (ctx: Ctx, a: number, o: {k: number; pts: (a: number) => number; grid: number; colors?: (a: number) => string; hullA?: number; arrowA?: (a: number) => number}) => {
  const {k, pts, grid, colors} = o;
  if (a <= 0.005) return;
  const hA = o.hullA ?? 1;
  hull(ctx, lerpXY([1080, 555], [1375, 965], k), lerpXY([90, 300], [330, 58], k), {color: MATH.sky.base, alpha: a * hA, fill: 0.06});
  hull(ctx, lerpXY([1620, 555], [990, 580], k), lerpXY([90, 370], [58, 350], k), {color: MATH.lavender.base, alpha: a * hA, fill: 0.06});
  label(ctx, lerpXY([1080, 210], [1760, 965], k), 'A', {size: 40, color: MATH.sky.base, alpha: a, weight: 700});
  label(ctx, lerpXY([1620, 140], [990, 190], k), 'B', {size: 40, color: MATH.lavender.base, alpha: a, weight: 700});
  if (grid > 0.005) for (const x of AS) for (const y of BS) {
    ctx.globalAlpha = a * grid * 0.5;
    ctx.fillStyle = MATH.mist.base;
    ctx.beginPath();
    ctx.arc(gx(x), gy(y), 6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  for (const x of AS) {
    const P = lerpXY(colA(x), axA(x), k);
    const Q = lerpXY(colB(F[x]), axB(F[x]), k);
    const c = pts(x);
    const dot: XY = [gx(x), gy(F[x])];
    const col = colors ? colors(x) : MATH.yellow.base;
    const aa = a * (o.arrowA ? o.arrowA(x) : 1);
    const P2: XY = [P[0] + 34 * (1 - k) * (1 - c), P[1] - 34 * k * (1 - c)];
    const Q2: XY = [Q[0] - 34 * (1 - k) * (1 - c) + 34 * k * (1 - c), Q[1]];
    if (c < 0.97) arrowPx(ctx, lerpXY(P2, dot, c), lerpXY(Q2, dot, c), {color: col, alpha: aa, width: 4, head: 18});
    else {
      ctx.globalAlpha = aa;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(dot[0], dot[1], 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }
  AS.forEach((x) => token(ctx, lerpXY(colA(x), axA(x), k), String(x), {alpha: a, color: MATH.sky.base, r: 30}));
  BS.forEach((y) => token(ctx, lerpXY(colB(y), axB(y), k), String(y), {alpha: a, color: MATH.lavender.base, r: 30}));
};

const phaseFinite = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.unendlich, 0.7));
  if (a <= 0.005) return;
  const k = morphAt(t);
  // Gegenbeispiele: Pfeil von 3 fehlt, von 4 gehen zwei aus
  const miss = life(t, T.fehlt + 0.3, T.zwei, 0.5, 0.4);
  const extra = life(t, T.zwei + 0.4, T.rechts, 0.5, 0.4);
  const draw = (x: number) => prog(t, T.def + 1.0 + (x - 1) * 0.4, 0.7);
  const colors = (x: number) => (x === 3 && miss > 0.3) || (x === 4 && extra > 0.3) ? MATH.coral.base : MATH.yellow.base;
  // Pfeile zeichnen sich zu Beginn ein; danach übernimmt drawFiniteGrid
  if (t < T.def + 3.0) {
    hull(ctx, [1080, 555], [90, 300], {color: MATH.sky.base, alpha: a, fill: 0.06});
    hull(ctx, [1620, 555], [90, 370], {color: MATH.lavender.base, alpha: a, fill: 0.06});
    label(ctx, [1080, 210], 'A', {size: 40, color: MATH.sky.base, alpha: a, weight: 700});
    label(ctx, [1620, 140], 'B', {size: 40, color: MATH.lavender.base, alpha: a, weight: 700});
    for (const x of AS) arrowPx(ctx, [colA(x)[0] + 34, colA(x)[1]], [colB(F[x])[0] - 34, colB(F[x])[1]], {color: MATH.yellow.base, alpha: a, width: 4, draw: draw(x)});
    AS.forEach((x) => token(ctx, colA(x), String(x), {alpha: a * prog(t, T.reveal + 0.4 + x * 0.1, 0.4), color: MATH.sky.base, r: 30}));
    BS.forEach((y) => token(ctx, colB(y), String(y), {alpha: a * prog(t, T.reveal + 0.6 + y * 0.1, 0.4), color: MATH.lavender.base, r: 30}));
    return;
  }
  drawFiniteGrid(ctx, a, {k, pts: (x) => pointAt(t, x), grid: prog(t, T.gitter, 0.8), colors, hullA: 1, arrowA: (x) => (x === 3 ? 1 - miss : 1)});
  if (miss > 0.01) token(ctx, colA(3), '3', {alpha: a * miss, color: MATH.coral.base, r: 30, glow: 0.4});
  if (extra > 0.01) {
    arrowPx(ctx, [colA(4)[0] + 34, colA(4)[1]], [colB(1)[0] - 34, colB(1)[1]], {color: MATH.coral.base, alpha: a * extra, width: 4, draw: prog(t, T.zwei + 0.4, 0.7), bend: -40});
    token(ctx, colA(4), '4', {alpha: a * extra, color: MATH.coral.base, r: 30, glow: 0.4});
  }
  // Treffer rechts
  const hits = a * life(t, T.getroffen, T.drehen, 0.5, 0.4);
  BS.forEach((y) => {
    const n = rowCount(y);
    label(ctx, [colB(y)[0] + 86, colB(y)[1]], `${n}×`, {size: 30, alpha: hits * prog(t, T.getroffen + (y === 2 ? 0 : y === 1 || y === 3 ? 1.2 : 2.0), 0.4), color: n === 2 ? MATH.yellow.base : n === 0 ? MATH.mist.base : MATH.chalk.base, align: 'left', mono: true, weight: 600});
  });
  // Punkt (1, 2) beschriften
  label(ctx, [gx(1) + 70, gy(2) - 30], '(1, 2)', {size: 30, alpha: a * life(t, T.einszwei + 0.6, T.regel + 1.0, 0.5, 0.4), color: MATH.yellow.base, weight: 600});
  // Spalten einzeln: genau ein Punkt
  AS.forEach((x) => {
    const at = T.regel + 1.2 + (x - 1) * 0.9;
    const s = a * life(t, at, at + 1.1, 0.3, 0.5);
    band(ctx, gx(x) - 46, 250, gx(x) + 46, 905, MATH.sky.base, 0.16 * s);
    token(ctx, [gx(x), 220], '1', {alpha: a * prog(t, at, 0.4), r: 22, color: MATH.mint.base, size: 22});
  });
};

/* ---------- Graphen über ℝ ---------- */
export const W3: Win = {ox: 1180, oy: 640, u: 110, clip: [880, 150, 1850, 1010]};
export const curve = (ctx: Ctx, w: Win, f: (x: number) => number, x0: number, x1: number, o: {color: string; alpha: number; width?: number; draw?: number; glow?: number}) => {
  const {color, alpha, width = 5, draw = 1} = o;
  if (alpha <= 0.005 || draw <= 0.005) return;
  const n = 160;
  const xe = lerp(x0, x1, clamp(draw));
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i <= n; i++) {
    const x = lerp(x0, xe, i / n);
    const p = px(w, [x, f(x)]);
    if (i) ctx.lineTo(p[0], p[1]);
    else ctx.moveTo(p[0], p[1]);
  }
  ctx.stroke();
  ctx.globalAlpha = 1;
};
// Kurve als Parameterkurve (für die liegende Parabel)
export const pcurve = (ctx: Ctx, w: Win, g: (s: number) => [number, number], s0: number, s1: number, o: {color: string; alpha: number; width?: number; draw?: number}) => {
  const {color, alpha, width = 5, draw = 1} = o;
  if (alpha <= 0.005 || draw <= 0.005) return;
  const n = 160;
  const se = lerp(s0, s1, clamp(draw));
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i <= n; i++) {
    const p = px(w, g(lerp(s0, se, i / n)));
    if (i) ctx.lineTo(p[0], p[1]);
    else ctx.moveTo(p[0], p[1]);
  }
  ctx.stroke();
  ctx.globalAlpha = 1;
};
export const dotW = (ctx: Ctx, w: Win, p: [number, number], color: string, alpha: number, r = 11) => {
  if (alpha <= 0.005) return;
  const s = px(w, p);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(s[0], s[1], r, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
};
const vline = (ctx: Ctx, x: number, a: number, n: number | null, color = MATH.sky.base) => {
  if (a <= 0.005) return;
  const top = px(W3, [x, 4.4]);
  const bot = px(W3, [x, -3.2]);
  linePx(ctx, top, bot, {color, alpha: 0.85 * a, width: 3});
  if (n !== null) token(ctx, [top[0], top[1] + 30], String(n), {alpha: a, r: 24, size: 24, color: n === 1 ? MATH.mint.base : MATH.coral.base});
};
const sweep = (t: number, at: number, dur: number, x0: number, x1: number) => lerp(x0, x1, prog(t, at, dur));
const sq = (x: number) => x * x;

const phaseReal = (ctx: Ctx, t: number) => {
  const a = prog(t, T.unendlich + 0.2, 0.8);
  if (a <= 0.005) return;
  withClip(ctx, W3, () => {
    drawGrid(ctx, W3, I2, {alpha: 0.08 * a, n: 8});
    drawAxes2(ctx, W3, {alpha: 0.7 * a, x: [-2.6, 6.0], y: [-3.2, 4.4]});
    // Parabel (am Anfang und wieder für Bild und Urbild)
    const par = a * (life(t, T.parabel - 0.2, T.hyper, 0.4, 0.6) + prog(t, T.bild, 0.8));
    curve(ctx, W3, sq, -2.1, 2.1, {color: MATH.yellow.base, alpha: clamp(par), draw: t < T.hyper ? prog(t, T.parabel, 1.4) : 1});
    // Senkrechte Linie über der Parabel
    const s1 = a * life(t, T.parabel + 1.6, T.hyper - 0.2, 0.4, 0.4);
    if (s1 > 0.005) {
      const x = sweep(t, T.parabel + 1.6, 4.0, -1.9, 1.9);
      vline(ctx, x, s1, 1);
      dotW(ctx, W3, [x, sq(x)], MATH.yellow.base, s1, 12);
    }
    // 1/x
    const hy = a * life(t, T.hyper, T.liegend, 0.6, 0.6);
    curve(ctx, W3, (x) => 1 / x, -2.6, -0.3, {color: MATH.yellow.base, alpha: hy, draw: prog(t, T.hyper, 0.9)});
    curve(ctx, W3, (x) => 1 / x, 0.225, 6, {color: MATH.yellow.base, alpha: hy, draw: prog(t, T.hyper + 0.5, 1.2)});
    const s2 = a * life(t, T.hyper + 1.0, T.liegend - 0.2, 0.4, 0.4);
    if (s2 > 0.005) {
      const x = sweep(t, T.hyper + 1.0, 2.2, -1.8, 0);
      vline(ctx, x, s2, Math.abs(x) < 0.02 ? 0 : 1, Math.abs(x) < 0.02 ? MATH.coral.base : MATH.sky.base);
      if (Math.abs(x) > 0.02) dotW(ctx, W3, [x, 1 / x], MATH.yellow.base, s2, 12);
    }
    const gone = a * life(t, T.null + 0.4, T.liegend, 0.5, 0.5);
    const p0 = px(W3, [0, 0]);
    band(ctx, p0[0] - 7, 150, p0[0] + 7, 1010, MATH.coral.base, 0.35 * gone);
    // liegende Parabel y² = x
    const lp = a * life(t, T.liegend, T.bild, 0.6, 0.6);
    const low = 1 - prog(t, T.obere + 0.4, 0.8);
    pcurve(ctx, W3, (s) => [s * s, s], 0, 2.1, {color: MATH.yellow.base, alpha: lp, draw: prog(t, T.liegend + 0.2, 1.0)});
    pcurve(ctx, W3, (s) => [s * s, s], 0, -2.1, {color: low > 0.5 ? MATH.yellow.base : MATH.coral.base, alpha: lp * (0.25 + 0.75 * low), draw: prog(t, T.liegend + 0.2, 1.0)});
    const s3 = a * life(t, T.liegend + 1.4, T.bild, 0.4, 0.5);
    if (s3 > 0.005) {
      const x = sweep(t, T.liegend + 1.4, 2.2, 0.6, 4);
      const two = x > 3.98 && low > 0.5;
      vline(ctx, x, s3, two ? 2 : low > 0.5 ? 2 : 1, two ? MATH.coral.base : MATH.sky.base);
      dotW(ctx, W3, [x, Math.sqrt(x)], two ? MATH.coral.base : MATH.yellow.base, s3, 12);
      dotW(ctx, W3, [x, -Math.sqrt(x)], two ? MATH.coral.base : MATH.yellow.base, s3 * (0.25 + 0.75 * low), 12);
    }
    // Bild: Spalten −2, 1, 2 → Zeilen 1, 4
    const bi = a * life(t, T.spalten, T.urbild, 0.5, 0.5);
    if (bi > 0.005) {
      [-2, 1, 2].forEach((x, i) => {
        const at = T.spalten + 0.4 + i * 0.4;
        const c = prog(t, at, 0.5);
        const p = px(W3, [x, 0]);
        band(ctx, p[0] - 16, 150, p[0] + 16, 1010, MATH.sky.base, 0.18 * bi * c);
        dotW(ctx, W3, [x, sq(x)], MATH.sky.base, bi * c, 13);
        const pr = prog(t, at + 1.6, 0.8, easeOut);
        arrowPx(ctx, px(W3, [x, sq(x)]), px(W3, [0, sq(x)]), {color: MATH.sky.base, alpha: bi, draw: pr, width: 3.5, dash: [9, 7], head: 16});
      });
      for (const y of [1, 4]) {
        const r = prog(t, T.spalten + 2.8, 0.5);
        const p = px(W3, [0, y]);
        ctx.globalAlpha = bi * r;
        ctx.strokeStyle = MATH.yellow.base;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(p[0], p[1], 17 + 6 * bump(t, T.spalten + 2.8, 1.2), 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
    // Urbild: Zeile 4 → Spalten −2, 2; Zeile −1 → leer
    const ub = a * life(t, T.urbild, T.fazit, 0.5, 0.5);
    if (ub > 0.005) {
      const r4 = life(t, T.urbild + 0.6, T.minus, 0.5, 0.5);
      const p4 = px(W3, [0, 4]);
      band(ctx, 880, p4[1] - 16, 1850, p4[1] + 16, MATH.lavender.base, 0.2 * ub * r4);
      [-2, 2].forEach((x, i) => {
        dotW(ctx, W3, [x, 4], MATH.lavender.base, ub * r4 * prog(t, T.urbild + 1.6 + i * 0.3, 0.4), 13);
        arrowPx(ctx, px(W3, [x, 4]), px(W3, [x, 0]), {color: MATH.lavender.base, alpha: ub * r4, draw: prog(t, T.urbild + 2.4 + i * 0.3, 0.8, easeOut), width: 3.5, dash: [9, 7], head: 16});
        const q = px(W3, [x, 0]);
        ctx.globalAlpha = ub * r4 * prog(t, T.vier, 0.5);
        ctx.strokeStyle = MATH.yellow.base;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(q[0], q[1], 17 + 6 * bump(t, T.vier, 1.2), 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      });
      const rm = life(t, T.minus, T.fazit, 0.5, 0.5);
      const pm = px(W3, [0, -1]);
      band(ctx, 880, pm[1] - 16, 1850, pm[1] + 16, MATH.lavender.base, 0.2 * ub * rm);
      label(ctx, [1800, pm[1] - 40], 'kein Punkt', {size: 28, alpha: ub * rm * prog(t, T.minus + 1.0, 0.5), color: MATH.lavender.base, align: 'right', weight: 600});
    }
  });
  // Achsenbeschriftung
  label(ctx, px(W3, [5.8, -0.35]), 'x', {size: 30, alpha: a, color: MATH.mist.base});
  label(ctx, px(W3, [0.3, 4.25]), 'y', {size: 30, alpha: a, color: MATH.mist.base});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseFinite(ctx, t);
  phaseReal(ctx, t);
};
