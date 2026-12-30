// Bild rechts: Zahlenstrahl mit Mitte, Radius und Rändern, darunter Vergleich (rechter Rand) und Teilsummen (linker Rand).
import {Ctx, glowStroke, rgba} from '../ds/canvas3d/draw';
import {bump, clamp, easeOut, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {HI, LEFT, LIMIT, LO, minor, RAD, right, X0} from './math';
import {OUTRO, T} from './timeline';

export const NY = 520; // Höhe des Zahlenstrahls
export const px = (x: number) => 1075 + (x + 5.2) * 100;
export const ORIGIN: [number, number] = [px(X0), NY];
export const sN = (t: number) => life(t, T.null, OUTRO + 0.3, 0.7, 0.4);

// Vergleich 1/(2k+1) mit 1/(3k), k = 1..8
export const BY = 900;
export const BH = 760;
export const bx = (k: number) => 1130 + (k - 1) * 86;
export const sR = (t: number) => life(t, T.gr, T.li - 0.2, 0.6, 0.4);
// Teilsummen am linken Rand
export const lx = (n: number) => 1130 + n * 46;
export const ly = (s: number) => 890 - (s - 0.6) * 640;
export const sL = (t: number) => life(t, T.liV, T.ber - 0.1, 0.6, 0.4);

const line = (ctx: Ctx, x0: number, y0: number, x1: number, y1: number, c: string, w: number, a: number) => {
  ctx.globalAlpha = a;
  ctx.strokeStyle = c;
  ctx.lineWidth = w;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
  ctx.globalAlpha = 1;
};
const disc = (ctx: Ctx, x: number, y: number, r: number, c: string, a: number, glow = 0) => {
  if (a <= 0) return;
  if (glow > 0) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 4);
    g.addColorStop(0, rgba(c, 0.5 * glow * a));
    g.addColorStop(1, rgba(c, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 4, 0, 7);
    ctx.fill();
  }
  ctx.globalAlpha = a;
  ctx.fillStyle = c;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 7);
  ctx.fill();
  ctx.globalAlpha = 1;
};
const hollow = (ctx: Ctx, x: number, y: number, r: number, c: string, a: number) => {
  if (a <= 0) return;
  disc(ctx, x, y, r, '#0E1A3C', a);
  ctx.globalAlpha = a;
  ctx.strokeStyle = c;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 7);
  ctx.stroke();
  ctx.globalAlpha = 1;
};

export const drawScene = (ctx: Ctx, t: number) => {
  const a = sN(t);
  if (a > 0) {
    line(ctx, px(-5.2), NY, px(2.2), NY, MATH.mist.base, 3, a);
    for (let x = -5; x <= 2; x++) line(ctx, px(x), NY - 9, px(x), NY + 9, MATH.mist.base, 2.5, 0.8 * a);
    // außerhalb divergent
    const o = prog(t, T.auss, 0.8);
    if (o > 0) {
      glowStroke(ctx, [[px(LO), NY], [px(LO) - 118 * o, NY]], MATH.coral.base, 0.75 * a, 6);
      glowStroke(ctx, [[px(HI), NY], [px(HI) + 118 * o, NY]], MATH.coral.base, 0.75 * a, 6);
    }
    const g = prog(t, T.dazw, 1);
    if (g > 0) glowStroke(ctx, [[px(X0 - RAD * g), NY], [px(X0 + RAD * g), NY]], MATH.mint.base, a, 8);
    // Radius nach links und rechts
    const ra = life(t, T.links - 0.8, T.re, 0.3, 0.6) * a;
    for (const [s, at] of [[-1, T.links - 0.6], [1, T.rechts - 0.2]] as const) {
      const k = prog(t, at, 1);
      if (k > 0 && ra > 0) {
        const x1 = px(X0 + s * RAD * k);
        line(ctx, px(X0), NY - 62, x1, NY - 62, MATH.sky.base, 4, ra);
        ctx.globalAlpha = ra;
        ctx.fillStyle = MATH.sky.base;
        ctx.beginPath();
        ctx.moveTo(x1 + s * 4, NY - 62);
        ctx.lineTo(x1 - s * 18, NY - 73);
        ctx.lineTo(x1 - s * 18, NY - 51);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
    disc(ctx, px(X0), NY, 12, MATH.lavender.base, a * prog(t, T.nullE, 0.5), 0.6);
    // Ränder: erst offen (Kreis in Weiß), dann entschieden
    const rIn = prog(t, T.nicht, 0.5);
    const lIn = prog(t, T.konE, 0.5);
    const pulse = (at: number) => 14 + 5 * bump(t, at, 1.2);
    hollow(ctx, px(LO), NY, pulse(T.li), MATH.chalk.base, a * prog(t, T.l4, 0.4) * (1 - lIn));
    hollow(ctx, px(HI), NY, pulse(T.re), MATH.chalk.base, a * prog(t, T.l1, 0.4) * (1 - rIn));
    hollow(ctx, px(HI), NY, 14, MATH.coral.base, a * rIn);
    disc(ctx, px(LO), NY, 15, MATH.mint.base, a * lIn, 0.8);
  }
  const r = sR(t);
  if (r > 0) {
    line(ctx, 1090, BY, 1800, BY, MATH.mist.base, 2.5, r);
    for (let k = 1; k <= 8; k++) {
      const g1 = prog(t, T.gr + 0.3 + 0.1 * k, 0.7, easeOut);
      const g2 = prog(t, T.unsE + 0.1 * k, 0.7, easeOut);
      ctx.globalAlpha = 0.9 * r;
      ctx.fillStyle = MATH.chalk.base;
      const h1 = right(k) * BH * g1;
      ctx.fillRect(bx(k) - 30, BY - h1, 28, h1);
      const h2 = minor(k) * BH * g2;
      ctx.fillStyle = MATH.coral.base;
      ctx.fillRect(bx(k) + 2, BY - h2, 28, h2);
    }
    ctx.globalAlpha = 1;
  }
  const l = sL(t);
  if (l > 0) {
    const n = clamp((t - T.liV - 0.4) / (T.gn + 1.2 - T.liV)) * (LEFT.length - 1);
    ctx.setLineDash([12, 12]);
    line(ctx, 1110, ly(LIMIT), 1800, ly(LIMIT), MATH.mint.base, 3, 0.9 * l * prog(t, T.gn + 0.6, 0.6));
    ctx.setLineDash([]);
    const pts: [number, number][] = [];
    for (let i = 0; i <= Math.floor(n); i++) pts.push([lx(i), ly(LEFT[i])]);
    const f = n - Math.floor(n);
    if (f > 0) {
      const i = Math.floor(n);
      pts.push([lx(i + f), ly(LEFT[i] + (LEFT[i + 1] - LEFT[i]) * f)]);
    }
    glowStroke(ctx, pts, MATH.chalk.base, 0.45 * l, 3);
    for (let i = 0; i <= Math.floor(n); i++) disc(ctx, lx(i), ly(LEFT[i]), 8, MATH.chalk.base, l);
  }
};
