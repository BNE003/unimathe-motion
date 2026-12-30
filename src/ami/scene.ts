// Die beiden Gebiete mit senkrechten (alt) und waagerechten Streifen (neu).
import {Ctx, glowStroke, rgba} from '../ds/canvas3d/draw';
import {V2} from '../ds/canvas3d/camera';
import {bump, easeOut, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {OUTRO, T} from './timeline';

type Map = (x: number, y: number) => V2;
const OA: V2 = [1310, 880];
const UA = 460;
const OB: V2 = [1340, 910];
const UB = 300;
export const pa: Map = (x, y) => [OA[0] + UA * x, OA[1] - UA * y];
export const pb: Map = (x, y) => [OB[0] + UB * x, OB[1] - UB * y];
export const ORIGIN: [number, number] = [1500, 610];
export const sceneA = (t: number) => life(t, T.lies, T.b - 0.1, 0.6, 0.5);
export const sceneB = (t: number) => life(t, T.zeichne - 0.2, OUTRO + 0.3, 0.6, 0.4);
export const Y0 = 0.74; // herausgehobener waagerechter Streifen in a)
const N = 15;

const path = (ctx: Ctx, pts: V2[]) => {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
};
const fill = (ctx: Ctx, pts: V2[], color: string, a: number) => {
  if (a <= 0) return;
  path(ctx, pts);
  ctx.closePath();
  ctx.fillStyle = rgba(color, a);
  ctx.globalAlpha = 1;
  ctx.fill();
};
const bar = (ctx: Ctx, a: V2, b: V2, color: string, o: number, w: number) => {
  if (o <= 0) return;
  ctx.strokeStyle = color;
  ctx.lineWidth = w;
  ctx.lineCap = 'butt';
  ctx.globalAlpha = o;
  path(ctx, [a, b]);
  ctx.stroke();
  ctx.globalAlpha = 1;
};
const dot = (ctx: Ctx, p: V2, color: string, a: number, r = 9) => {
  if (a <= 0) return;
  ctx.globalAlpha = a;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(p[0], p[1], r, 0, 7);
  ctx.fill();
  ctx.globalAlpha = 1;
};
const axes = (ctx: Ctx, P: Map, x: number, y: number, a: number) => {
  bar(ctx, P(-0.08, 0), P(x, 0), MATH.mist.base, 0.8 * a, 2.6);
  bar(ctx, P(0, -0.08), P(0, y), MATH.mist.base, 0.8 * a, 2.6);
};
const curve = (P: Map, k = 1): V2[] => Array.from({length: 81}, (_, i) => P(k * (i / 80) ** 2, Math.sqrt(k) * (i / 80)));

export const drawScene = (ctx: Ctx, t: number) => {
  const a = sceneA(t);
  if (a > 0) {
    axes(ctx, pa, 1.1, 1.12, a);
    const c = prog(t, T.yl + 0.2, 1.2);
    const top = prog(t, T.yl + 1.2, 0.9);
    const region = life(t, T.ueber, Infinity, 0.8) * a;
    fill(ctx, [...curve(pa), pa(0, 1)], MATH.sky.base, 0.2 * region);
    // typischer Fehler: Fläche unter der Kurve
    const wrong = life(t, T.viele + 0.2, T.dreh - 0.2, 0.5, 0.4) * a;
    fill(ctx, [...curve(pa), pa(1, 0)], MATH.chalk.base, 0.13 * wrong);
    // senkrechte Streifen
    const vo = life(t, T.senk - 0.6, T.dreh + 0.2, 0.3, 0.7) * a;
    for (let i = 0; i < N; i++) {
      const x = (i + 0.5) / N;
      const k = prog(t, T.senk - 0.6 + 0.1 * i, 0.7, easeOut);
      const y0 = Math.sqrt(x);
      bar(ctx, pa(x, y0), pa(x, y0 + (1 - y0) * k), MATH.lavender.base, 0.75 * vo, (UA / N) * 0.62);
    }
    // ein waagerechter Streifen, danach alle
    const all = prog(t, T.aussen, 0.5) * a;
    for (let i = 0; i < N; i++) {
      const y = (i + 0.5) / N;
      const k = prog(t, T.aussen + 0.1 * i, 0.7, easeOut);
      bar(ctx, pa(0, y), pa(y * y * k, y), MATH.coral.base, 0.5 * all, (UA / N) * 0.62);
    }
    const one = life(t, T.waag, T.b, 0.4, 0.4) * a;
    const len = Y0 * Y0 * (0.45 * prog(t, T.links, 1.2) + 0.55 * prog(t, T.er, 0.8));
    bar(ctx, pa(0, Y0), pa(len, Y0), MATH.coral.base, one, 18);
    if (c > 0) glowStroke(ctx, curve(pa, c), MATH.sky.base, a, 5);
    if (top > 0) glowStroke(ctx, [pa(0, 1), pa(1.06 * top, 1)], MATH.sky.base, a * 0.85, 4);
    dot(ctx, pa(0, Y0), MATH.coral.base, one * prog(t, T.links, 0.4), 11);
    dot(ctx, pa(len, Y0), MATH.coral.base, one * prog(t, T.er + 0.5, 0.4), 11 + 4 * bump(t, T.er + 0.6, 1.2) + 4 * bump(t, T.laenge, 1.4));
  }
  const b = sceneB(t);
  if (b > 0) {
    axes(ctx, pb, 1.55, 2.15, b);
    const region = life(t, T.ecken, Infinity, 0.8) * b;
    fill(ctx, [pb(0, 0), pb(1, 1), pb(0, 2)], MATH.sky.base, 0.2 * region);
    const vo = life(t, T.treff - 1.2, T.nun, 0.4, 0.6) * b;
    for (let i = 0; i < N; i++) {
      const x = (i + 0.5) / N;
      const k = prog(t, T.treff - 1.2 + 0.08 * i, 0.7, easeOut);
      bar(ctx, pb(x, x), pb(x, x + (2 - 2 * x) * k), MATH.lavender.base, 0.75 * vo, (UB / N) * 0.6);
    }
    const strips = (from: number, at: number, color: string, end: (y: number) => number) => {
      for (let i = 0; i < 11; i++) {
        const y = from + (i + 0.5) / 11;
        const k = prog(t, at + 0.09 * i, 0.7, easeOut);
        bar(ctx, pb(0, y), pb(end(y) * k, y), color, 0.75 * b * Math.min(1, k * 3), (UB / 11) * 0.62);
      }
    };
    strips(0, T.unten, MATH.coral.base, (y) => y);
    strips(1, T.oben, MATH.mint.base, (y) => 2 - y);
    // typischer Fehler: x = y auch oben
    const w = life(t, T.wer + 0.3, T.probe - 0.1, 0.4, 0.4) * b;
    bar(ctx, pb(0, 1.4), pb(1.4 * prog(t, T.wer + 0.5, 1.4), 1.4), MATH.chalk.base, w, 12);
    const l1 = prog(t, T.g1, 1);
    const l2 = prog(t, T.g2, 1);
    if (l1 > 0) glowStroke(ctx, [pb(0, 0), pb(1.35 * l1, 1.35 * l1)], MATH.sky.base, b, 5);
    if (l2 > 0) glowStroke(ctx, [pb(0, 2), pb(1.35 * l2, 2 - 1.35 * l2)], MATH.sky.base, b, 5);
    dot(ctx, pb(1, 1), MATH.yellow.base, b * prog(t, T.treff, 0.4), 11 + 4 * bump(t, T.treff, 1.2));
    const e = prog(t, T.ecken + 1.2, 0.5) * b;
    dot(ctx, pb(0, 0), MATH.yellow.base, e);
    dot(ctx, pb(0, 2), MATH.yellow.base, e);
  }
};
