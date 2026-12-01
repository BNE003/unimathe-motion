// Bausteine der In-App-Videos zu „Komplexe Zahlen“ (KZ-V0 bis KZ-V6): Rechnen mit Paaren [re, im], die Gaußsche
// Zahlenebene mit Gitter, das sich unter einer Abbildung bewegt, Zeiger, Winkelbögen, Polygonzüge, Funktionsgraphen
// und das Bild eines Kreises unter einem Polynom. Farben wie in „Körper“: Lavendel dreht, Himmelblau streckt,
// Mint spiegelt, Gelb ist Ergebnis, Koralle ist Fehler.
import {Ctx} from '../ds/canvas3d/draw';
import {FONT} from '../ds/fonts';
import {clamp, prog} from '../ds/motion';
import {dotPx} from '../ilg/kitLogic';
import {arrowPx, label, linePx, XY} from '../img/kitSet';
import {CHALK, KOR, LAV, MINT, MIST, SKY, sm, YEL} from '../iri/kitRing';

export {CHALK, KOR, LAV, MINT, MIST, SKY, sm, YEL};

/* ---------- Rechnen ---------- */
export type C = [number, number];
export const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
export const sub = (a: C, b: C): C => [a[0] - b[0], a[1] - b[1]];
export const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
export const scl = (a: C, k: number): C => [a[0] * k, a[1] * k];
export const conj = (a: C): C => [a[0], -a[1]];
export const cabs = (a: C) => Math.hypot(a[0], a[1]);
export const carg = (a: C) => Math.atan2(a[1], a[0]);
export const polar = (r: number, th: number): C => [r * Math.cos(th), r * Math.sin(th)];
export const div = (a: C, b: C): C => scl(mul(a, conj(b)), 1 / (b[0] * b[0] + b[1] * b[1]));
export const cpow = (a: C, n: number): C => {
  let r: C = [1, 0];
  for (let k = 0; k < n; k++) r = mul(r, a);
  return r;
};
// w hoch p für reelles p in Polarform (für Überblendungen „ein Stück der Drehstreckung“), Winkel in (−π, π]
export const powT = (w: C, p: number, th = carg(w)): C => polar(cabs(w) ** p, th * p);
export const lerpC = (a: C, b: C, k: number): C => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
export const near = (a: C, b: C, e = 1e-9) => cabs(sub(a, b)) < e;
export const DEG = Math.PI / 180;

// Beschriftung wie „−1 + 2i“, „3 − 2i“, „2i“, „−i“
const num = (x: number) => {
  const r = Math.round(x * 1000) / 1000;
  const s = String(Math.abs(r)).replace('.', ',');
  return {neg: r < 0, s};
};
export const fmtC = (z: C) => {
  const a = num(z[0]);
  const b = num(z[1]);
  const bs = b.s === '1' ? 'i' : `${b.s}i`;
  if (b.s === '0') return `${a.neg ? '−' : ''}${a.s}`;
  if (a.s === '0') return `${b.neg ? '−' : ''}${bs}`;
  return `${a.neg ? '−' : ''}${a.s} ${b.neg ? '−' : '+'} ${bs}`;
};

/* ---------- Zahlenebene ---------- */
export type ZP = {o: XY; u: number};
export const zp = (P: ZP, z: C): XY => [P.o[0] + z[0] * P.u, P.o[1] - z[1] * P.u];
export type Box = {x0: number; x1: number; y0: number; y1: number};

// Gitter der Ebene. Mit map wird jede Gitterlinie durch die Abbildung geschickt (abgetastet).
export const zgrid = (
  ctx: Ctx,
  P: ZP,
  B: Box,
  o: {alpha: number; map?: (z: C) => C; color?: string; width?: number; step?: number; lineA?: number},
) => {
  const {alpha, map = (z: C) => z, color = MIST, width = 1.6, step = 1, lineA = 0.32} = o;
  if (alpha <= 0.005) return;
  const N = 28;
  const draw = (pts: C[]) => {
    ctx.beginPath();
    pts.forEach((z, i) => {
      const q = zp(P, map(z));
      if (i) ctx.lineTo(q[0], q[1]);
      else ctx.moveTo(q[0], q[1]);
    });
    ctx.stroke();
  };
  ctx.globalAlpha = alpha * lineA;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  for (let x = Math.ceil(B.x0 / step) * step; x <= B.x1 + 1e-9; x += step) {
    if (Math.abs(x) < 1e-9) continue;
    draw(Array.from({length: N + 1}, (_, i) => [x, B.y0 + ((B.y1 - B.y0) * i) / N] as C));
  }
  for (let y = Math.ceil(B.y0 / step) * step; y <= B.y1 + 1e-9; y += step) {
    if (Math.abs(y) < 1e-9) continue;
    draw(Array.from({length: N + 1}, (_, i) => [B.x0 + ((B.x1 - B.x0) * i) / N, y] as C));
  }
  // die Achsen der (abgebildeten) Ebene kräftiger
  ctx.globalAlpha = alpha * 0.75;
  ctx.lineWidth = width * 1.6;
  ctx.strokeStyle = SKY;
  draw(Array.from({length: N + 1}, (_, i) => [B.x0 + ((B.x1 - B.x0) * i) / N, 0] as C));
  ctx.strokeStyle = LAV;
  draw(Array.from({length: N + 1}, (_, i) => [0, B.y0 + ((B.y1 - B.y0) * i) / N] as C));
  ctx.globalAlpha = 1;
};
// feste Achsen mit Pfeilspitzen, Strichen und Zahlen
export const zaxes = (ctx: Ctx, P: ZP, B: Box, o: {alpha: number; ticks?: boolean; size?: number; names?: boolean; tickEvery?: number}) => {
  const {alpha, ticks = true, size = 22, names = true, tickEvery = 1} = o;
  if (alpha <= 0.005) return;
  arrowPx(ctx, zp(P, [B.x0 - 0.3, 0]), zp(P, [B.x1 + 0.5, 0]), {color: SKY, alpha: alpha * 0.85, width: 3, head: 16});
  arrowPx(ctx, zp(P, [0, B.y0 - 0.3]), zp(P, [0, B.y1 + 0.5]), {color: LAV, alpha: alpha * 0.85, width: 3, head: 16});
  if (names) {
    const r = zp(P, [B.x1 + 0.5, 0]);
    label(ctx, [r[0] - 6, r[1] + 34], 'reell', {size: 22, color: SKY, alpha, weight: 700, align: 'right'});
    const u = zp(P, [0, B.y1 + 0.5]);
    label(ctx, [u[0] + 16, u[1] + 6], 'imaginär', {size: 22, color: LAV, alpha, weight: 700, align: 'left'});
  }
  if (!ticks) return;
  for (let x = Math.ceil(B.x0); x <= B.x1; x += tickEvery) {
    if (!x) continue;
    const q = zp(P, [x, 0]);
    linePx(ctx, [q[0], q[1] - 7], [q[0], q[1] + 7], {color: MIST, alpha: alpha * 0.7, width: 2});
    label(ctx, [q[0], q[1] + 26], x < 0 ? `−${-x}` : String(x), {size, color: MIST, alpha: alpha * 0.85, weight: 600, mono: true});
  }
  for (let y = Math.ceil(B.y0); y <= B.y1; y += tickEvery) {
    if (!y) continue;
    const q = zp(P, [0, y]);
    linePx(ctx, [q[0] - 7, q[1]], [q[0] + 7, q[1]], {color: MIST, alpha: alpha * 0.7, width: 2});
    const s = y === 1 ? 'i' : y === -1 ? '−i' : `${y < 0 ? '−' : ''}${Math.abs(y)}i`;
    label(ctx, [q[0] - 14, q[1]], s, {size, color: MIST, alpha: alpha * 0.85, weight: 600, mono: true, align: 'right'});
  }
};
// Punkt mit Namen (Versatz in Pixeln)
export const zdot = (ctx: Ctx, P: ZP, z: C, name: string, o: {alpha: number; color?: string; r?: number; glow?: number; dx?: number; dy?: number; size?: number; align?: CanvasTextAlign}) => {
  const {alpha, color = YEL, r = 10, glow = 0, dx = 0, dy = -30, size = 28, align = 'center'} = o;
  if (alpha <= 0.005) return;
  const p = zp(P, z);
  dotPx(ctx, p, r, color, alpha, glow);
  if (name) label(ctx, [p[0] + dx, p[1] + dy], name, {size, color, alpha, weight: 800, mono: true, align});
};
// Zeiger vom Punkt a zum Punkt b (Standard: vom Ursprung)
export const zarrow = (ctx: Ctx, P: ZP, b: C, o: {alpha: number; color?: string; from?: C; width?: number; draw?: number; dash?: [number, number]; bend?: number; glow?: number; head?: number}) => {
  const {alpha, color = CHALK, from = [0, 0], width = 4.5, draw = 1, dash, bend = 0, glow = 0, head = 20} = o;
  if (cabs(sub(b, from)) * P.u < 3) return;
  arrowPx(ctx, zp(P, from), zp(P, b), {color, alpha, width, draw, dash, bend, glow, head});
};
// Winkelbogen um c (Ebene) mit Radius r (Pixel) von th0 nach th1 (Bogenmaß, gegen den Uhrzeigersinn positiv)
export const zarc = (
  ctx: Ctx,
  P: ZP,
  r: number,
  th0: number,
  th1: number,
  o: {alpha: number; color?: string; width?: number; draw?: number; text?: string; textR?: number; size?: number; c?: C; head?: boolean},
) => {
  const {alpha, color = LAV, width = 4, draw = 1, text, textR = r + 30, size = 24, c = [0, 0], head = false} = o;
  if (alpha <= 0.005 || draw <= 0.005 || Math.abs(th1 - th0) < 1e-4) return;
  const m = zp(P, c);
  const e = th0 + (th1 - th0) * clamp(draw);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(m[0], m[1], r, -th0, -e, th1 > th0);
  ctx.stroke();
  ctx.globalAlpha = 1;
  if (head) {
    const dir = th1 > th0 ? 1 : -1;
    const tip: XY = [m[0] + r * Math.cos(e), m[1] - r * Math.sin(e)];
    const back: XY = [m[0] + r * Math.cos(e - dir * 0.12), m[1] - r * Math.sin(e - dir * 0.12)];
    arrowPx(ctx, back, tip, {color, alpha, width, head: 14});
  }
  if (text) {
    const tm = (th0 + e) / 2;
    label(ctx, [m[0] + textR * Math.cos(tm), m[1] - textR * Math.sin(tm)], text, {size, color, alpha: alpha * clamp(draw * 2 - 1), weight: 800, mono: true});
  }
};
// Kreis um c mit Radius R (Ebeneneinheiten)
export const zcircle = (ctx: Ctx, P: ZP, R: number, o: {alpha: number; color?: string; width?: number; dash?: [number, number]; c?: C; draw?: number; fill?: number}) => {
  const {alpha, color = MIST, width = 2.5, dash, c = [0, 0], draw = 1, fill = 0} = o;
  if (alpha <= 0.005 || draw <= 0.005) return;
  const m = zp(P, c);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath();
  ctx.arc(m[0], m[1], R * P.u, 0, -Math.PI * 2 * clamp(draw), true);
  if (fill > 0) {
    ctx.globalAlpha = alpha * fill;
    ctx.fillStyle = color;
    ctx.fill();
    ctx.globalAlpha = alpha;
  }
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
};
// Polygonzug durch Ebenenpunkte, gezeichnet bis zum Anteil draw der Länge
export const zpath = (ctx: Ctx, P: ZP, pts: C[], o: {alpha: number; color?: string; width?: number; draw?: number; dash?: [number, number]; closed?: boolean; fill?: number}) => {
  const {alpha, color = CHALK, width = 3, draw = 1, dash, closed = false, fill = 0} = o;
  if (alpha <= 0.005 || draw <= 0.005 || pts.length < 2) return;
  const all = closed ? [...pts, pts[0]] : pts;
  const px = all.map((z) => zp(P, z));
  pxPath(ctx, px, {alpha, color, width, draw, dash, fill});
};
export const pxPath = (ctx: Ctx, px: XY[], o: {alpha: number; color?: string; width?: number; draw?: number; dash?: [number, number]; fill?: number}) => {
  const {alpha, color = CHALK, width = 3, draw = 1, dash, fill = 0} = o;
  if (alpha <= 0.005 || draw <= 0.005 || px.length < 2) return;
  const seg = px.slice(1).map((q, i) => Math.hypot(q[0] - px[i][0], q[1] - px[i][1]));
  const L = seg.reduce((s, v) => s + v, 0) * clamp(draw);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath();
  ctx.moveTo(px[0][0], px[0][1]);
  let acc = 0;
  for (let i = 0; i < seg.length; i++) {
    if (acc + seg[i] >= L) {
      const k = seg[i] > 0 ? (L - acc) / seg[i] : 0;
      ctx.lineTo(px[i][0] + (px[i + 1][0] - px[i][0]) * k, px[i][1] + (px[i + 1][1] - px[i][1]) * k);
      break;
    }
    ctx.lineTo(px[i + 1][0], px[i + 1][1]);
    acc += seg[i];
  }
  if (fill > 0 && draw >= 1) {
    ctx.globalAlpha = alpha * fill;
    ctx.fillStyle = color;
    ctx.fill();
    ctx.globalAlpha = alpha;
  }
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
};
// Spiegelachse (reelle Achse) als Mint-Band
export const mirrorAxis = (ctx: Ctx, P: ZP, x0: number, x1: number, alpha: number) => {
  if (alpha <= 0.005) return;
  linePx(ctx, zp(P, [x0, 0]), zp(P, [x1, 0]), {color: MINT, alpha: alpha * 0.9, width: 5, glow: 0.5});
};

/* ---------- Funktionsgraph ---------- */
// Koordinatensystem mit getrennten Einheiten (ux waagerecht, uy senkrecht)
export type GF = {o: XY; ux: number; uy: number};
export const gp = (G: GF, x: number, y: number): XY => [G.o[0] + x * G.ux, G.o[1] - y * G.uy];
export const graph = (ctx: Ctx, G: GF, f: (x: number) => number, x0: number, x1: number, o: {alpha: number; color?: string; width?: number; draw?: number; yClip?: [number, number]}) => {
  const {alpha, color = CHALK, width = 4, draw = 1, yClip = [-1e9, 1e9]} = o;
  if (alpha <= 0.005 || draw <= 0.005) return;
  const N = 120;
  const pts: XY[] = [];
  for (let i = 0; i <= N; i++) {
    const x = x0 + ((x1 - x0) * i) / N;
    const y = f(x);
    if (y < yClip[0] || y > yClip[1]) {
      if (pts.length) break;
      continue;
    }
    pts.push(gp(G, x, y));
  }
  pxPath(ctx, pts, {alpha, color, width, draw});
};
export const gaxes = (ctx: Ctx, G: GF, xr: [number, number], yr: [number, number], o: {alpha: number; xt?: number[]; yt?: number[]; size?: number}) => {
  const {alpha, xt = [], yt = [], size = 20} = o;
  if (alpha <= 0.005) return;
  arrowPx(ctx, gp(G, xr[0], 0), gp(G, xr[1], 0), {color: MIST, alpha: alpha * 0.8, width: 2.5, head: 14});
  arrowPx(ctx, gp(G, 0, yr[0]), gp(G, 0, yr[1]), {color: MIST, alpha: alpha * 0.8, width: 2.5, head: 14});
  xt.forEach((x) => {
    const q = gp(G, x, 0);
    linePx(ctx, [q[0], q[1] - 6], [q[0], q[1] + 6], {color: MIST, alpha: alpha * 0.7, width: 2});
    label(ctx, [q[0], q[1] + 24], x < 0 ? `−${-x}` : String(x), {size, color: MIST, alpha: alpha * 0.8, weight: 600, mono: true});
  });
  yt.forEach((y) => {
    const q = gp(G, 0, y);
    linePx(ctx, [q[0] - 6, q[1]], [q[0] + 6, q[1]], {color: MIST, alpha: alpha * 0.7, width: 2});
    label(ctx, [q[0] - 12, q[1]], y < 0 ? `−${-y}` : String(y), {size, color: MIST, alpha: alpha * 0.8, weight: 600, mono: true, align: 'right'});
  });
};

/* ---------- Text mit Querstrich ---------- */
// „z̄“: Buchstabe mit Strich darüber (Kombinationszeichen sind in der Schrift unsicher)
export const barLabel = (ctx: Ctx, p: XY, s: string, o: {size?: number; color?: string; alpha: number}) => {
  const {size = 30, color = MINT, alpha} = o;
  if (alpha <= 0.005) return;
  label(ctx, p, s, {size, color, alpha, weight: 800, mono: true});
  const w = ctx.measureText(s).width;
  linePx(ctx, [p[0] - w / 2 + 2, p[1] - size * 0.62], [p[0] + w / 2 - 2, p[1] - size * 0.62], {color, alpha, width: Math.max(2, size * 0.08)});
};

/* ---------- Bild eines Kreises unter einem Polynom ---------- */
export const polyEval = (cs: number[], z: C): C => cs.reduce<C>((acc, c) => add(mul(acc, z), [c, 0]), [0, 0]); // Koeffizienten vom höchsten Grad an
export const circleImage = (cs: number[], R: number, N = 360): C[] => Array.from({length: N + 1}, (_, k) => polyEval(cs, polar(R, (2 * Math.PI * k) / N)));
// Umlaufzahl um 0 eines geschlossenen Zugs
export const winding = (pts: C[]) => {
  let s = 0;
  for (let i = 1; i < pts.length; i++) {
    let d = carg(pts[i]) - carg(pts[i - 1]);
    d = ((d + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    s += d;
  }
  return Math.round(s / (2 * Math.PI));
};
// Zahlenpaar zu Prüfzwecken runden
export const rc = (z: C, k = 6): C => [Math.round(z[0] * 10 ** k) / 10 ** k + 0, Math.round(z[1] * 10 ** k) / 10 ** k + 0];
export const life2 = (t: number, at: number, out: number, i = 0.4, o = 0.4) => prog(t, at, i) * (1 - prog(t, out - o, o));

/* ---------- Formel aus farbigen Stücken ---------- */
// Stücke nebeneinander, als Ganzes zentriert an p (Monoschrift). Jedes Stück mit eigener Farbe und Deckkraft.
export type Seg = {s: string; color?: string; a?: number; strike?: number};
export const rich = (ctx: Ctx, p: XY, segs: Seg[], o: {size?: number; alpha: number; color?: string; weight?: number; align?: 'center' | 'left'}) => {
  const {size = 32, alpha, color = CHALK, weight = 800, align = 'center'} = o;
  if (alpha <= 0.005) return;
  ctx.font = `${weight} ${size}px "${FONT.mono}"`;
  const ws = segs.map((g) => ctx.measureText(g.s).width);
  const W = ws.reduce((s, v) => s + v, 0);
  let x = align === 'center' ? p[0] - W / 2 : p[0];
  segs.forEach((g, i) => {
    label(ctx, [x, p[1]], g.s, {size, color: g.color ?? color, alpha: alpha * (g.a ?? 1), weight, mono: true, align: 'left'});
    if (g.strike) {
      const t = g.s.trimStart().length ? g.s.length - g.s.trimStart().length : 0;
      const x0 = x + (ws[i] * t) / Math.max(1, g.s.length);
      linePx(ctx, [x0, p[1] + size * 0.32], [x0 + ws[i] - (ws[i] * t) / Math.max(1, g.s.length), p[1] - size * 0.32], {color: KOR, alpha: alpha * g.strike, width: Math.max(3, size * 0.1)});
    }
    x += ws[i];
  });
};
