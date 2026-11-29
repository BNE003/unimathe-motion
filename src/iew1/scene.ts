// EW-V1: Ein Pfeil v läuft im Kreis, A v läuft mit. Wo das Bild den Pfeil einholt, liegt eine Eigenrichtung.
// Zum Schluss die Drehung um 90°: Das Bild steht immer im rechten Winkel davor.
import {Ctx} from '../ds/canvas3d/draw';
import {clamp, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {arrow2, drawAxes2, drawGrid, I2, M2, mul, P2, px, seg2, Win, withClip} from '../ima/kit2d';
import {A, dirOf, R90, turn} from './math';
import {T} from './timeline';

export const W1: Win = {ox: 1380, oy: 600, u: 140, clip: [900, 150, 1860, 1040]};
const lin = (x: number) => x;
const TAU = Math.PI * 2;
const D = Math.PI / 180;

// Winkel des umlaufenden Pfeils (Welt A)
export const thA = (t: number) => {
  const a = prog(t, T.kreis + 1.5, T.holt - 0.4 - (T.kreis + 1.5), lin) * TAU;
  const b = prog(t, T.holt + 0.4, T.r11 + 0.6 - (T.holt + 0.4)) * 45 * D;
  const c = prog(t, T.r_11 - 0.6, 2.0) * 90 * D;
  const d = prog(t, T.gegen + 0.3, 4.0) * 180 * D;
  const e = prog(t, T.formel, 1.8) * 90 * D;
  return a + b + c + d + e;
};
// Fortschritt der Ellipsenspur (Bogenmaß)
const traceA = (t: number) => (t < T.holt ? Math.min(thA(t), TAU) : TAU);
// Winkel in der Welt der Drehung
export const thR = (t: number) => 45 * D + prog(t, T.dreh + 0.3, T.fazit - 1.0 - (T.dreh + 0.3), lin) * TAU;

export const worldA = (t: number) => prog(t, T.reveal, 0.8) * clamp(1 - prog(t, T.nicht, 0.7) + prog(t, T.fazit, 0.8));
export const worldR = (t: number) => life(t, T.nicht + 0.5, T.fazit, 0.7, 0.7);

const circle = (ctx: Ctx, w: Win, M: M2, upTo: number, color: string, alpha: number, width: number, dash?: [number, number]) => {
  if (alpha <= 0.005 || upTo <= 0) return;
  const n = Math.max(2, Math.ceil((upTo / TAU) * 180));
  ctx.beginPath();
  for (let i = 0; i <= n; i++) {
    const p = px(w, mul(M, dirOf((upTo * i) / n)));
    if (i) ctx.lineTo(p[0], p[1]);
    else ctx.moveTo(p[0], p[1]);
  }
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  if (dash) ctx.setLineDash(dash);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
};

// Bogen von Winkel a nach b um den Ursprung (Weltwinkel)
const arc = (ctx: Ctx, w: Win, a: number, b: number, r: number, color: string, alpha: number) => {
  if (alpha <= 0.005 || Math.abs(b - a) < 0.01) return;
  const o = px(w, [0, 0]);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(o[0], o[1], r * w.u, -a, -b, b > a);
  ctx.stroke();
  ctx.globalAlpha = 1;
};

const line = (ctx: Ctx, w: Win, d: P2, color: string, alpha: number) => {
  const k = 6 / Math.hypot(d[0], d[1]);
  seg2(ctx, w, [-d[0] * k, -d[1] * k], [d[0] * k, d[1] * k], {color, alpha, width: 3, dash: [16, 12]});
};

const pair = (ctx: Ctx, w: Win, M: M2, th: number, alpha: number, eig: boolean) => {
  const v = dirOf(th);
  const Mv = mul(M, v);
  const tr = turn(M, th);
  const hit = eig ? clamp(1 - Math.abs(tr) / 0.06) : 0;
  // Winkel zwischen v und Mv
  arc(ctx, w, th, th + tr, 0.62, MATH.coral.base, alpha * (1 - hit) * 0.95);
  arrow2(ctx, w, [0, 0], Mv, {color: MATH.yellow.base, alpha, width: 8, head: 28, glow: 0.35 + 0.9 * hit});
  arrow2(ctx, w, [0, 0], v, {color: MATH.chalk.base, alpha, width: 6, head: 22, glow: 0.2});
};

export const drawScene = (ctx: Ctx, t: number) => {
  const a = worldA(t);
  const r = worldR(t);
  withClip(ctx, W1, () => {
    const g = Math.max(a, r);
    drawGrid(ctx, W1, I2, {alpha: 0.14 * g, n: 8});
    drawAxes2(ctx, W1, {alpha: 0.7 * g, x: [-3.4, 3.4], y: [-3.1, 3.2]});
    if (a > 0.005) {
      const k = prog(t, T.matrix + 1.2, 0.8);
      circle(ctx, W1, I2, TAU, MATH.chalk.base, 0.35 * a * k, 2, [8, 9]);
      // Eigengeraden
      const L1 = a * life(t, T.r11 + 0.3, Infinity, 0.6);
      const L2 = a * life(t, T.r_11 + 0.8, Infinity, 0.6);
      line(ctx, W1, [1, 1], MATH.sky.base, 0.85 * L1);
      line(ctx, W1, [-1, 1], MATH.mint.base, 0.85 * L2);
      // Ellipse aus den Bildspitzen
      const axes = prog(t, T.achsen, 1.0);
      circle(ctx, W1, A, traceA(t), MATH.yellow.base, a * (0.55 + 0.35 * axes) * prog(t, T.kreis + 1.5, 0.6), 2.6 + 1.6 * axes);
      if (axes > 0) {
        const s = Math.SQRT1_2;
        seg2(ctx, W1, [-3 * s, -3 * s], [3 * s, 3 * s], {color: MATH.sky.base, alpha: 0.9 * a * axes, width: 6});
        seg2(ctx, W1, [s, -s], [-s, s], {color: MATH.mint.base, alpha: 0.9 * a * axes, width: 6});
      }
      pair(ctx, W1, A, thA(t), a * prog(t, T.kreis, 0.8), true);
    }
    if (r > 0.005) {
      circle(ctx, W1, I2, TAU, MATH.chalk.base, 0.35 * r, 2, [8, 9]);
      const th = thR(t);
      // rechter Winkel als kleines Quadrat
      const v = dirOf(th);
      const n = dirOf(th + Math.PI / 2);
      const q = 0.32;
      const pts: P2[] = [
        [v[0] * q, v[1] * q],
        [v[0] * q + n[0] * q, v[1] * q + n[1] * q],
        [n[0] * q, n[1] * q],
      ];
      const s = pts.map((p) => px(W1, p));
      ctx.globalAlpha = r;
      ctx.strokeStyle = MATH.coral.base;
      ctx.lineWidth = 4;
      ctx.beginPath();
      s.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
      ctx.globalAlpha = 1;
      pair(ctx, W1, R90, th, r, false);
    }
  });
};
