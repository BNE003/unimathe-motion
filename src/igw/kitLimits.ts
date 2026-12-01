// Bausteine der In-App-Videos zu „Grenzwerte“ (GW-V0 bis GW-V6): Funktionsgraph mit Sprüngen und Polen,
// Loch und Punkt, ε-Streifen (Mint, waagerecht), δ-Streifen (Lavendel, senkrecht), der ε-δ-Kasten und die Lupe.
// Farben wie in „Folgen und Reihen“: Himmelblau Graphen, Mint ε und Abstände, Lavendel δ und Schranken,
// Gelb Grenzwerte und Löcher, Koralle Fallen.
import {Ctx, rgba} from '../ds/canvas3d/draw';
import {clamp} from '../ds/motion';
import {dotPx} from '../ilg/kitLogic';
import {arrowPx, label, linePx, STAGE, XY} from '../img/kitSet';
import {CHALK, GF, gp, KOR, LAV, MINT, MIST, SKY, YEL} from '../ifr/kitSeries';
import {pxPath} from '../ikz/kitComplex';

export {fmt, lerpN, withClip, hline, vline, tube, dots, life2, rich, sm} from '../ifr/kitSeries';
export {CHALK, gp, KOR, LAV, MINT, MIST, SKY, YEL, pxPath};
export type {GF, XY};

// Raster zwischen zwei Koordinatensystemen (für Zoom)
export const lerpGF = (A: GF, B: GF, k: number): GF => {
  const s = clamp(k);
  return {o: [A.o[0] + (B.o[0] - A.o[0]) * s, A.o[1] + (B.o[1] - A.o[1]) * s], ux: A.ux + (B.ux - A.ux) * s, uy: A.uy + (B.uy - A.uy) * s};
};
// Koordinatensystem, das den Punkt (x, y) auf das Pixel c legt
export const gfAt = (c: XY, x: number, y: number, ux: number, uy: number): GF => ({o: [c[0] - x * ux, c[1] + y * uy], ux, uy});
// Weltkoordinaten eines Pixels
export const gx = (G: GF, px: number) => (px - G.o[0]) / G.ux;

// Achsen mit Ticks; Beschriftung über Funktion (Komma, Minuszeichen)
export const axes = (
  ctx: Ctx,
  G: GF,
  xr: [number, number],
  yr: [number, number],
  o: {alpha: number; xt?: (number | {v: number; s: string})[]; yt?: (number | {v: number; s: string})[]; size?: number; xName?: string; yName?: string; y0?: number; xAt?: number},
) => {
  const {alpha, xt = [], yt = [], size = 22, xName = 'x', yName = '', y0 = 0, xAt = 0} = o;
  if (alpha <= 0.005) return;
  arrowPx(ctx, gp(G, xr[0], y0), gp(G, xr[1], y0), {color: MIST, alpha: alpha * 0.85, width: 2.5, head: 14});
  if (xr[0] <= xAt && xr[1] >= xAt) arrowPx(ctx, gp(G, xAt, yr[0]), gp(G, xAt, yr[1]), {color: MIST, alpha: alpha * 0.85, width: 2.5, head: 14});
  const e = gp(G, xr[1], y0);
  label(ctx, [e[0] - 4, e[1] + 30], xName, {size: size + 4, color: CHALK, alpha, italic: true, weight: 600});
  if (yName) {
    const q = gp(G, xAt, yr[1]);
    label(ctx, [q[0] + 26, q[1] + 6], yName, {size: size + 4, color: CHALK, alpha, italic: true, weight: 600, align: 'left'});
  }
  const txt = (v: number) => (v < 0 ? '−' : '') + String(Math.abs(v)).replace('.', ',');
  xt.forEach((t) => {
    const {v, s} = typeof t === 'number' ? {v: t, s: txt(t)} : t;
    const q = gp(G, v, y0);
    linePx(ctx, [q[0], q[1] - 6], [q[0], q[1] + 6], {color: MIST, alpha: alpha * 0.7, width: 2});
    label(ctx, [q[0], q[1] + 26], s, {size, color: MIST, alpha: alpha * 0.9, weight: 600, mono: true});
  });
  yt.forEach((t) => {
    const {v, s} = typeof t === 'number' ? {v: t, s: txt(t)} : t;
    const q = gp(G, xAt, v);
    linePx(ctx, [q[0] - 6, q[1]], [q[0] + 6, q[1]], {color: MIST, alpha: alpha * 0.7, width: 2});
    label(ctx, [q[0] - 14, q[1]], s, {size, color: MIST, alpha: alpha * 0.9, weight: 600, mono: true, align: 'right'});
  });
};

// Funktionsgraph mit Unterbrechungen: bricht ab, wo f nicht endlich ist, den Bereich yr verlässt
// oder springt (Sprung größer als jump Pixel zwischen Nachbarpunkten). draw zeichnet von links bis zum Anteil draw.
export const fgraph = (
  ctx: Ctx,
  G: GF,
  f: (x: number) => number,
  x0: number,
  x1: number,
  o: {alpha: number; color?: string; width?: number; draw?: number; N?: number; yr?: [number, number]; jump?: number; dash?: [number, number]; skip?: (x: number) => boolean},
) => {
  const {alpha, color = SKY, width = 4.5, draw = 1, N = 400, yr = [-1e6, 1e6], jump = 400, dash, skip} = o;
  if (alpha <= 0.005 || draw <= 0.005) return;
  const xe = x0 + (x1 - x0) * clamp(draw);
  const segs: XY[][] = [];
  let cur: XY[] = [];
  let prev: XY | null = null;
  for (let i = 0; i <= N; i++) {
    const x = x0 + ((xe - x0) * i) / N;
    const y = skip && skip(x) ? NaN : f(x);
    const okY = Number.isFinite(y) && y >= yr[0] && y <= yr[1];
    if (!okY) {
      if (Number.isFinite(y) && cur.length && prev) {
        // Rand des Bereichs noch erreichen
        const yc = Math.max(yr[0], Math.min(yr[1], y));
        cur.push(gp(G, x, yc));
      }
      if (cur.length > 1) segs.push(cur);
      cur = [];
      prev = null;
      continue;
    }
    const p = gp(G, x, y);
    if (prev && Math.abs(p[1] - prev[1]) > jump) {
      if (cur.length > 1) segs.push(cur);
      cur = [];
    }
    if (!cur.length && i > 0 && !prev) {
      // vom Rand her einsteigen
      const xp = x0 + ((xe - x0) * (i - 1)) / N;
      const yp = f(xp);
      if (Number.isFinite(yp) && !(skip && skip(xp))) cur.push(gp(G, xp, Math.max(yr[0], Math.min(yr[1], yp))));
    }
    cur.push(p);
    prev = p;
  }
  if (cur.length > 1) segs.push(cur);
  segs.forEach((s) => pxPath(ctx, s, {alpha, color, width, dash}));
};

// Loch: offener Kreis; Punkt: gefüllter Kreis
export const hole = (ctx: Ctx, p: XY, o: {alpha: number; color?: string; r?: number; glow?: number}) => {
  const {alpha, color = YEL, r = 10, glow = 0} = o;
  if (alpha <= 0.005) return;
  if (glow > 0.01) dotPx(ctx, p, r, color, alpha * 0.5, glow);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = STAGE;
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(p[0], p[1], r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.globalAlpha = 1;
};
export const point = (ctx: Ctx, p: XY, o: {alpha: number; color?: string; r?: number; glow?: number}) => {
  const {alpha, color = YEL, r = 10, glow = 0} = o;
  dotPx(ctx, p, r, color, alpha, glow);
};

// ε-Streifen (waagerecht um L) und δ-Streifen (senkrecht um a)
export const epsBand = (ctx: Ctx, G: GF, L: number, eps: number, x0: number, x1: number, o: {alpha: number; color?: string; fill?: number}) => {
  const {alpha, color = MINT, fill = 0.13} = o;
  if (alpha <= 0.005 || eps <= 0) return;
  const a = gp(G, x0, L + eps);
  const b = gp(G, x1, L - eps);
  ctx.globalAlpha = alpha * fill;
  ctx.fillStyle = color;
  ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  ctx.globalAlpha = 1;
  linePx(ctx, [a[0], a[1]], [b[0], a[1]], {color, alpha: alpha * 0.85, width: 2.5, dash: [10, 8]});
  linePx(ctx, [a[0], b[1]], [b[0], b[1]], {color, alpha: alpha * 0.85, width: 2.5, dash: [10, 8]});
};
export const deltaBand = (ctx: Ctx, G: GF, a: number, d: number, y0: number, y1: number, o: {alpha: number; color?: string; fill?: number; dl?: number}) => {
  const {alpha, color = LAV, fill = 0.13} = o;
  const dl = o.dl ?? d;
  if (alpha <= 0.005 || d <= 0) return;
  const p = gp(G, a - dl, y1);
  const q = gp(G, a + d, y0);
  ctx.globalAlpha = alpha * fill;
  ctx.fillStyle = color;
  ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]);
  ctx.globalAlpha = 1;
  linePx(ctx, [p[0], p[1]], [p[0], q[1]], {color, alpha: alpha * 0.85, width: 2.5, dash: [10, 8]});
  linePx(ctx, [q[0], p[1]], [q[0], q[1]], {color, alpha: alpha * 0.85, width: 2.5, dash: [10, 8]});
};
// Der Kasten: Seitenwände (Mint, leuchtend), Deckel und Boden (Koralle gestrichelt)
export const box = (ctx: Ctx, G: GF, a: number, d: number, L: number, eps: number, o: {alpha: number; walls?: number; lids?: number; dl?: number}) => {
  const {alpha, walls = 0, lids = 1} = o;
  const dl = o.dl ?? d;
  if (alpha <= 0.005) return;
  const p = gp(G, a - dl, L + eps);
  const q = gp(G, a + d, L - eps);
  linePx(ctx, [p[0], p[1]], [q[0], p[1]], {color: KOR, alpha: alpha * lids, width: 3.5, dash: [8, 7]});
  linePx(ctx, [p[0], q[1]], [q[0], q[1]], {color: KOR, alpha: alpha * lids, width: 3.5, dash: [8, 7]});
  linePx(ctx, [p[0], p[1]], [p[0], q[1]], {color: MINT, alpha, width: 4.5, glow: walls});
  linePx(ctx, [q[0], p[1]], [q[0], q[1]], {color: MINT, alpha, width: 4.5, glow: walls});
};

// Lupe: kreisförmiger Ausschnitt mit Hintergrund; inner zeichnet den vergrößerten Inhalt
export const lens = (ctx: Ctx, c: XY, R: number, o: {alpha: number; from?: XY; color?: string}, inner: () => void) => {
  const {alpha, from, color = CHALK} = o;
  if (alpha <= 0.005) return;
  if (from) {
    const dx = c[0] - from[0];
    const dy = c[1] - from[1];
    const L = Math.hypot(dx, dy) || 1;
    linePx(ctx, from, [c[0] - (dx / L) * R, c[1] - (dy / L) * R], {color, alpha: alpha * 0.45, width: 2, dash: [6, 6]});
    ctx.globalAlpha = alpha * 0.7;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(from[0], from[1], 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.arc(c[0], c[1], R, 0, Math.PI * 2);
  ctx.fillStyle = rgba('#081130', 0.96);
  ctx.fill();
  ctx.clip();
  ctx.globalAlpha = 1;
  inner();
  ctx.restore();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(c[0], c[1], R, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
};

// Pfeil entlang der x-Achse zu einer Stelle (Annäherung)
export const approach = (ctx: Ctx, G: GF, from: number, to: number, y: number, o: {alpha: number; color?: string; draw?: number}) => {
  const {alpha, color = LAV, draw = 1} = o;
  arrowPx(ctx, gp(G, from, y), gp(G, to, y), {color, alpha, width: 4, head: 16, draw});
};

// Prüfliste mit Häkchen oder Kreuz
export const sgn = (x: number) => (x > 0 ? 1 : x < 0 ? -1 : 0);
