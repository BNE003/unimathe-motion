// Graph von f mit der Lücke: heranrückende Punkte, Sekante, Tangente, beide Enden.
import {Ctx, glowStroke, rgba} from '../ds/canvas3d/draw';
import {V2} from '../ds/canvas3d/camera';
import {bump, easeInOut, lerp, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {f, secant, SLOPE} from './math';
import {OUTRO, T} from './timeline';

export const BOX = {x0: 1230, x1: 1824, y0: 250, y1: 860};
const O: V2 = [1530, 780];
// Pixel je Einheit: näher heran für die Sekante, weiter weg für die beiden Enden
export const unit = (t: number) => {
  const z = prog(t, T.dq, 2.2);
  const w = prog(t, T.c, 2.2);
  return Math.exp(lerp(lerp(Math.log(76), Math.log(118), z), Math.log(33), w));
};
export const toPx = (t: number, x: number, y: number): V2 => [O[0] + unit(t) * x, O[1] - unit(t) * y];
export const ORIGIN: [number, number] = [O[0], O[1] - 76];
export const sceneA = (t: number) => life(t, T.reveal, OUTRO + 0.3, 0.8, 0.4);
// zweiter Punkt der Sekante
export const hAt = (t: number) => 2.2 * (1 - prog(t, T.rueckt + 0.2, T.tang + 1 - T.rueckt, easeInOut));

const line = (ctx: Ctx, a: V2, b: V2) => {
  ctx.beginPath();
  ctx.moveTo(a[0], a[1]);
  ctx.lineTo(b[0], b[1]);
  ctx.stroke();
};
const dot = (ctx: Ctx, p: V2, color: string, a: number, r = 11, glow = 0.6) => {
  if (a <= 0) return;
  const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r * 3.4);
  g.addColorStop(0, rgba(color, 0.5 * glow * a));
  g.addColorStop(1, rgba(color, 0));
  ctx.globalAlpha = 1;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(p[0], p[1], r * 3.4, 0, 7);
  ctx.fill();
  ctx.globalAlpha = a;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(p[0], p[1], r, 0, 7);
  ctx.fill();
  ctx.globalAlpha = 1;
};

export const drawScene = (ctx: Ctx, t: number) => {
  const a = sceneA(t);
  if (a <= 0) return;
  const P = (x: number, y: number) => toPx(t, x, y);
  const u = unit(t);
  const xMin = (BOX.x0 - O[0]) / u;
  const xMax = (BOX.x1 - O[0]) / u;
  ctx.save();
  // Achsen
  ctx.strokeStyle = MATH.mist.base;
  ctx.lineWidth = 2.4;
  ctx.globalAlpha = 0.75 * a;
  line(ctx, [BOX.x0, O[1]], [BOX.x1, O[1]]);
  line(ctx, [O[0], BOX.y1], [O[0], BOX.y0]);
  ctx.beginPath();
  ctx.rect(BOX.x0, BOX.y0, BOX.x1 - BOX.x0, BOX.y1 - BOX.y0);
  ctx.clip();
  // Graph
  const g = prog(t, T.reveal + 0.5, 1.8);
  const pts: V2[] = [];
  const n = 260;
  for (let i = 0; i <= n * g; i++) {
    const x = xMin + ((xMax - xMin) * i) / n;
    pts.push(P(x, f(x)));
  }
  // y = −x: so verhält sich f am linken Ende
  const as = life(t, T.riesig + 0.6, T.merk, 0.6, 0.5) * a;
  if (as > 0) {
    ctx.setLineDash([12, 10]);
    ctx.strokeStyle = MATH.chalk.base;
    ctx.lineWidth = 3;
    ctx.globalAlpha = 0.6 * as;
    line(ctx, P(xMin, -xMin), P(0, 0));
    ctx.setLineDash([]);
  }
  if (pts.length > 1) glowStroke(ctx, pts, MATH.sky.base, a, 5);

  // Sekante, am Ende Tangente
  const sec = life(t, T.luecke, T.c, 0.6, 0.6) * a;
  if (sec > 0) {
    const h = hAt(t);
    const m = h > 0.02 ? secant(h) : SLOPE;
    const isT = h <= 0.02;
    const k = prog(t, T.zweiter, 0.9);
    const L = 6 * k;
    if (k > 0) glowStroke(ctx, [P(-L, 1 - m * L), P(L, 1 + m * L)], isT ? MATH.coral.base : MATH.lavender.base, sec * 0.9, 4 + 2 * bump(t, T.bEnd, 1.6));
    if (!isT) dot(ctx, P(h, f(h)), MATH.lavender.base, sec * prog(t, T.zweiter, 0.5));
  }
  // zwei Punkte laufen von beiden Seiten auf die Lücke zu
  const ap = life(t, T.grenz, T.setz, 0.4, 0.5) * a;
  if (ap > 0) {
    const d = 2.2 * (1 - prog(t, T.grenz + 0.3, 2.6, easeInOut)) + 0.17;
    for (const s of [1, -1]) dot(ctx, P(s * d, f(s * d)), MATH.sky.base, ap, 9);
  }
  // die beiden Enden
  const run = (at: number, out: number, to: number) => {
    const o = life(t, at, out, 0.4, 0.5) * a;
    const x = lerp(0, to, prog(t, at + 0.2, 3, easeInOut));
    dot(ctx, P(x, f(x)), MATH.sky.base, o);
  };
  run(T.plus, T.minus, xMax - 0.4);
  run(T.minus, T.merk, xMin + 0.4);
  ctx.restore();

  // Lücke: offener Kreis, später gefüllt
  const q = P(0, 1);
  const fill = prog(t, T.c1 + 0.2, 0.7);
  const r = 13;
  const go = a * prog(t, T.reveal + 1.4, 0.5);
  ctx.globalAlpha = go;
  ctx.fillStyle = '#0D1838';
  ctx.beginPath();
  ctx.arc(q[0], q[1], r, 0, 7);
  ctx.fill();
  ctx.strokeStyle = MATH.yellow.base;
  ctx.lineWidth = 5;
  ctx.stroke();
  dot(ctx, q, MATH.yellow.base, fill * a, r * fill, 0.6 + bump(t, T.zu, 1.4));
  ctx.globalAlpha = 1;
};
