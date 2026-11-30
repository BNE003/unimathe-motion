// Bausteine der In-App-Videos zu „Körper“ (KO-V0 bis KO-V5): Karten, Uhr mit eigenen Beschriftungen, Fleck,
// Gitterebene für erfundene Zahlen und kleine Rechenhilfen (Potenz und Inverses modulo p, Binomialkoeffizient).
// Uhr, Pfeilbündel und Farben kommen aus den Baukästen von „Gruppen“ und „Ringe“.
import {Ctx, rgba} from '../ds/canvas3d/draw';
import {FONT} from '../ds/fonts';
import {clamp} from '../ds/motion';
import {dotPx} from '../ilg/kitLogic';
import {arrowPx, label, linePx, XY} from '../img/kitSet';
import {clockPos, mod} from '../igr/kitGroup';
import {CHALK, KOR, LAV, MINT, MIST, SKY, sm, YEL} from '../iri/kitRing';

export {CHALK, KOR, LAV, MINT, MIST, SKY, sm, YEL};
export const INK = '#132452';

/* ---------- Rechnen ---------- */
export const powMod = (a: number, e: number, n: number) => {
  let r = 1 % n;
  let b = mod(a, n);
  let k = e;
  while (k > 0) {
    if (k & 1) r = (r * b) % n;
    b = (b * b) % n;
    k >>= 1;
  }
  return r;
};
export const invMod = (a: number, p: number) => {
  for (let x = 1; x < p; x++) if (mod(a * x, p) === 1) return x;
  return -1;
};
export const binom = (n: number, k: number) => {
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
};
// Potenzweg von a modulo p, beginnend bei a, endend bei der ersten 1
export const powWalk = (a: number, p: number) => {
  const out = [mod(a, p)];
  while (out[out.length - 1] !== 1) out.push(mod(out[out.length - 1] * a, p));
  return out;
};

/* ---------- Karte ---------- */
// Spielkarte mit großer Zahl, Mittelpunkt p
export const card = (ctx: Ctx, p: XY, text: string, o: {alpha: number; color?: string; w?: number; h?: number; size?: number; glow?: number; fill?: number}) => {
  const {alpha, color = CHALK, w = 96, h = 124, size = 54, glow = 0, fill = 1} = o;
  if (alpha <= 0.005) return;
  if (glow > 0.01) {
    ctx.globalAlpha = alpha * glow * 0.35;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(p[0] - w / 2 - 10, p[1] - h / 2 - 10, w + 20, h + 20, 20);
    ctx.fill();
  }
  ctx.globalAlpha = alpha * fill;
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.roundRect(p[0] - w / 2, p[1] - h / 2, w, h, 14);
  ctx.fill();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.globalAlpha = 1;
  label(ctx, p, text, {size, color, alpha, weight: 800, mono: true});
};

/* ---------- Uhr mit eigenen Beschriftungen ---------- */
export const clockRing = (
  ctx: Ctx,
  c: XY,
  R: number,
  n: number,
  o: {alpha: number; dot?: number; size?: number; col?: (k: number) => string; dotA?: (k: number) => number; glow?: (k: number) => number; text?: (k: number) => string; rim?: string},
) => {
  const {alpha, dot = 10, size = 28, col = () => CHALK, dotA = () => 1, glow = () => 0, text = (k) => String(k), rim} = o;
  if (alpha <= 0.005) return;
  ctx.globalAlpha = alpha * (rim ? 0.75 : 0.35);
  ctx.strokeStyle = rim ?? MIST;
  ctx.lineWidth = rim ? 3 : 2;
  ctx.beginPath();
  ctx.arc(c[0], c[1], R, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
  for (let k = 0; k < n; k++) {
    dotPx(ctx, clockPos(c, R, n, k), dot, col(k), alpha * dotA(k), glow(k));
    label(ctx, clockPos(c, R + size * 1.3, n, k), text(k), {size, color: col(k), alpha: alpha * dotA(k), weight: 700, mono: true});
  }
};
// Sehne zwischen zwei Stunden (Paar a · b = 1), Schleife bei a = b
export const chord = (ctx: Ctx, c: XY, R: number, n: number, a: number, b: number, o: {alpha: number; color?: string; width?: number; draw?: number}) => {
  const {alpha, color = YEL, width = 4, draw = 1} = o;
  if (alpha <= 0.005 || draw <= 0.005) return;
  if (a === b) {
    const q = clockPos(c, R - 30, n, a);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.arc(q[0], q[1], 15, 0, Math.PI * 2 * clamp(draw));
    ctx.stroke();
    ctx.globalAlpha = 1;
    return;
  }
  const p = clockPos(c, R * 0.94, n, a);
  const q = clockPos(c, R * 0.94, n, b);
  linePx(ctx, p, [p[0] + (q[0] - p[0]) * clamp(draw), p[1] + (q[1] - p[1]) * clamp(draw)], {color, alpha, width});
};

/* ---------- Fleck ---------- */
export const smudge = (ctx: Ctx, p: XY, r: number, alpha: number) => {
  if (alpha <= 0.005) return;
  ctx.globalAlpha = alpha * 0.92;
  ctx.fillStyle = '#3A4A78';
  ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const th = (i / 24) * Math.PI * 2;
    const rr = r * (1 + 0.16 * Math.sin(th * 3 + 1) + 0.1 * Math.cos(th * 5));
    const x = p[0] + rr * Math.cos(th) * 1.1;
    const y = p[1] + rr * Math.sin(th);
    if (i) ctx.lineTo(x, y);
    else ctx.moveTo(x, y);
  }
  ctx.fill();
  ctx.globalAlpha = 1;
};

/* ---------- Gitterebene ---------- */
// Ebene der Zahlen a + b·w mit Ursprung o, Einheit u; Achse „1“ waagerecht, Achse w senkrecht (nach oben)
export type Plane = {o: XY; u: number; ux?: number};
export const pp = (P: Plane, a: number, b: number): XY => [P.o[0] + a * (P.ux ?? P.u), P.o[1] - b * P.u];
export const plane = (
  ctx: Ctx,
  P: Plane,
  ar: [number, number],
  br: [number, number],
  o: {alpha: number; xName?: string; yName?: string; yNameA?: number; dots?: boolean; dotA?: number},
) => {
  const {alpha, xName = '1', yName = '√2', yNameA = 1, dots = true, dotA = 0.5} = o;
  if (alpha <= 0.005) return;
  arrowPx(ctx, pp(P, ar[0] - 0.5, 0), pp(P, ar[1] + 0.6, 0), {color: SKY, alpha: alpha * 0.8, width: 3, head: 16});
  arrowPx(ctx, pp(P, 0, br[0] - 0.5), pp(P, 0, br[1] + 0.6), {color: LAV, alpha: alpha * 0.8, width: 3, head: 16});
  label(ctx, [pp(P, ar[1] + 0.6, 0)[0] + 10, pp(P, 0, 0)[1] + 34], xName, {size: 30, color: SKY, alpha, weight: 800, align: 'left'});
  label(ctx, [pp(P, 0, 0)[0] + 22, pp(P, 0, br[1] + 0.6)[1]], yName, {size: 30, color: LAV, alpha: alpha * yNameA, weight: 800, align: 'left'});
  if (dots)
    for (let a = ar[0]; a <= ar[1]; a++)
      for (let b = br[0]; b <= br[1]; b++) dotPx(ctx, pp(P, a, b), 4, MIST, alpha * dotA);
};
// Punkt der Ebene mit Namen
export const ppDot = (ctx: Ctx, P: Plane, a: number, b: number, name: string, o: {alpha: number; color?: string; r?: number; glow?: number; dx?: number; dy?: number; size?: number}) => {
  const {alpha, color = YEL, r = 11, glow = 0, dx = 0, dy = -32, size = 28} = o;
  if (alpha <= 0.005) return;
  const p = pp(P, a, b);
  dotPx(ctx, p, r, color, alpha, glow);
  if (name) label(ctx, [p[0] + dx, p[1] + dy], name, {size, color, alpha, weight: 800, mono: true});
};

/* ---------- Text mit Breite ---------- */
export const textW = (ctx: Ctx, s: string, size: number, mono = true, weight = 800) => {
  ctx.font = `${weight} ${size}px "${mono ? FONT.mono : FONT.body}"`;
  return ctx.measureText(s).width;
};
// Rahmen um einen Bereich (z. B. korallen für „kein Körper“)
export const boxPx = (ctx: Ctx, x0: number, y0: number, x1: number, y1: number, color: string, alpha: number, fill = 0.08, r = 16) => {
  if (alpha <= 0.005) return;
  ctx.globalAlpha = alpha;
  ctx.fillStyle = rgba(color, fill);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(x0, y0, x1 - x0, y1 - y0, r);
  ctx.fill();
  ctx.stroke();
  ctx.globalAlpha = 1;
};
export const lerp2 = (a: XY, b: XY, k: number): XY => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
