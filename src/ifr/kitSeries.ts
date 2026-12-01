// Bausteine der In-App-Videos zu „Folgen und Reihen“ (FR-V0 bis FR-V6): Folgenplot über einer waagerechten n-Achse,
// ε-Schlauch, Treppe der Partialsummen, Balken mit Hüllkurve, Zahlengerade mit Sprüngen und geschachtelten Intervallen,
// Spinnwebdiagramm und Karten für Summanden. Farben: Himmelblau sind Folgenglieder und Summanden, Mint Schlauch und
// Abstände, Lavendel Schranken und Vergleichsreihen, Gelb Grenzwerte, Koralle Fallen.
import {Ctx, rgba} from '../ds/canvas3d/draw';
import {FONT} from '../ds/fonts';
import {clamp} from '../ds/motion';
import {dotPx} from '../ilg/kitLogic';
import {arrowPx, label, linePx, XY} from '../img/kitSet';
import {CHALK, GF, gp, KOR, LAV, life2, MINT, MIST, pxPath, rich, SKY, sm, YEL} from '../ikz/kitComplex';

export {CHALK, KOR, LAV, life2, MINT, MIST, rich, SKY, sm, YEL};
export type {GF};
export {gp};

// Zahl mit Komma, d Nachkommastellen
export const fmt = (x: number, d = 2) => {
  const s = x.toFixed(d).replace('.', ',');
  return s.startsWith('-') ? '−' + s.slice(1) : s;
};

/* ---------- Plotrahmen ---------- */
export type Rect = [number, number, number, number]; // x0, y0, x1, y1 in Pixeln
export const withClip = (ctx: Ctx, r: Rect, f: () => void) => {
  ctx.save();
  ctx.beginPath();
  ctx.rect(r[0], r[1], r[2] - r[0], r[3] - r[1]);
  ctx.clip();
  f();
  ctx.restore();
};

// Achsen eines Folgenplots: waagerechte n-Achse auf Höhe base, senkrechte Achse bei n = 0
export const axesN = (
  ctx: Ctx,
  G: GF,
  n1: number,
  yr: [number, number],
  o: {alpha: number; nt?: number[]; yt?: {v: number; s: string}[]; base?: number; name?: string; size?: number},
) => {
  const {alpha, nt = [], yt = [], base = 0, name = 'n', size = 22} = o;
  if (alpha <= 0.005) return;
  arrowPx(ctx, gp(G, 0, base), gp(G, n1, base), {color: MIST, alpha: alpha * 0.85, width: 2.5, head: 14});
  linePx(ctx, gp(G, 0, yr[0]), gp(G, 0, yr[1]), {color: MIST, alpha: alpha * 0.85, width: 2.5});
  const e = gp(G, n1, base);
  label(ctx, [e[0] + 4, e[1] + 28], name, {size: size + 4, color: CHALK, alpha, italic: true, weight: 600});
  nt.forEach((n) => {
    const q = gp(G, n, base);
    linePx(ctx, [q[0], q[1] - 5], [q[0], q[1] + 5], {color: MIST, alpha: alpha * 0.7, width: 2});
    label(ctx, [q[0], q[1] + 24], String(n), {size, color: MIST, alpha: alpha * 0.85, weight: 600, mono: true});
  });
  yt.forEach(({v, s}) => {
    const q = gp(G, 0, v);
    linePx(ctx, [q[0] - 6, q[1]], [q[0] + 6, q[1]], {color: MIST, alpha: alpha * 0.7, width: 2});
    label(ctx, [q[0] - 14, q[1]], s, {size, color: MIST, alpha: alpha * 0.85, weight: 600, mono: true, align: 'right'});
  });
};

// waagerechte Linie (Grenzwert, Decke) von n0 bis n1
export const hline = (ctx: Ctx, G: GF, v: number, n0: number, n1: number, o: {alpha: number; color?: string; width?: number; dash?: [number, number]; glow?: number}) => {
  const {alpha, color = YEL, width = 2.5, dash = [12, 9], glow} = o;
  if (alpha <= 0.005) return;
  linePx(ctx, gp(G, n0, v), gp(G, n1, v), {color, alpha, width, dash, glow});
};
// senkrechte Linie bei n (N-Marke)
export const vline = (ctx: Ctx, G: GF, n: number, y0: number, y1: number, o: {alpha: number; color?: string; width?: number; dash?: [number, number]}) => {
  const {alpha, color = YEL, width = 3, dash} = o;
  if (alpha <= 0.005) return;
  linePx(ctx, gp(G, n, y0), gp(G, n, y1), {color, alpha, width, dash});
};

// ε-Schlauch um v, von n0 bis n1
export const tube = (ctx: Ctx, G: GF, v: number, eps: number, n0: number, n1: number, o: {alpha: number; color?: string; fill?: number}) => {
  const {alpha, color = MINT, fill = 0.15} = o;
  if (alpha <= 0.005 || eps <= 0) return;
  const a = gp(G, n0, v + eps);
  const b = gp(G, n1, v - eps);
  ctx.globalAlpha = alpha * fill;
  ctx.fillStyle = color;
  ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  ctx.globalAlpha = 1;
  linePx(ctx, [a[0], a[1]], [b[0], a[1]], {color, alpha: alpha * 0.85, width: 2.5, dash: [10, 8]});
  linePx(ctx, [a[0], b[1]], [b[0], b[1]], {color, alpha: alpha * 0.85, width: 2.5, dash: [10, 8]});
};

// Folgenglieder als Punkte: vals[0] gehört zu n = n0. show: wie viele sichtbar (Kommazahl blendet das nächste ein)
export const dots = (
  ctx: Ctx,
  G: GF,
  vals: number[],
  o: {alpha: number; color?: string | ((n: number, v: number) => string); r?: number; n0?: number; show?: number; glow?: (n: number) => number; alphaOf?: (n: number) => number},
) => {
  const {alpha, color = SKY, r = 8, n0 = 1, show = Infinity, glow, alphaOf} = o;
  if (alpha <= 0.005) return;
  vals.forEach((v, i) => {
    const k = clamp(show - i);
    if (k <= 0.005) return;
    const n = n0 + i;
    const c = typeof color === 'function' ? color(n, v) : color;
    dotPx(ctx, gp(G, n, v), r, c, alpha * k * (alphaOf ? alphaOf(n) : 1), glow ? glow(n) : 0);
  });
};

// Treppe der Partialsummen: Stufe k liegt auf Höhe sums[k] von n0 + k bis n0 + k + 1
export const stairs = (ctx: Ctx, G: GF, sums: number[], o: {alpha: number; color?: string; width?: number; n0?: number; show?: number; start?: number}) => {
  const {alpha, color = SKY, width = 3.5, n0 = 1, show = Infinity, start = 0} = o;
  if (alpha <= 0.005) return;
  const pts: XY[] = [gp(G, n0, start)];
  sums.forEach((s, k) => {
    const f = clamp(show - k);
    if (f <= 0) return;
    const prev = pts[pts.length - 1];
    const up = gp(G, n0 + k, s);
    pts.push([prev[0], prev[1] + (up[1] - prev[1]) * Math.min(1, f * 2)]);
    if (f > 0.5) pts.push([up[0] + (gp(G, n0 + k + 1, s)[0] - up[0]) * (f - 0.5) * 2, up[1]]);
  });
  pxPath(ctx, pts, {alpha, color, width});
};

// Balken der Summanden (Breite w in n-Einheiten), mit optionalem Rahmen statt Füllung
export const barsN = (
  ctx: Ctx,
  G: GF,
  vals: number[],
  o: {alpha: number; color?: string; w?: number; n0?: number; show?: number; fill?: number; outline?: boolean; base?: number; colorOf?: (n: number) => string},
) => {
  const {alpha, color = SKY, w = 0.62, n0 = 1, show = Infinity, fill = 0.55, outline = false, base = 0, colorOf} = o;
  if (alpha <= 0.005) return;
  vals.forEach((v, i) => {
    const k = clamp(show - i);
    if (k <= 0.005) return;
    const n = n0 + i;
    const c = colorOf ? colorOf(n) : color;
    const a = gp(G, n - w / 2, base + (v - base) * sm(k));
    const b = gp(G, n + w / 2, base);
    const y0 = Math.min(a[1], b[1]);
    const h = Math.abs(b[1] - a[1]);
    ctx.globalAlpha = alpha * (outline ? 0.06 : fill);
    ctx.fillStyle = c;
    ctx.fillRect(a[0], y0, b[0] - a[0], h);
    ctx.globalAlpha = alpha * (outline ? 0.95 : 0.9);
    ctx.strokeStyle = c;
    ctx.lineWidth = outline ? 2.5 : 2;
    if (outline) ctx.setLineDash([8, 6]);
    ctx.strokeRect(a[0], y0, b[0] - a[0], h);
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
  });
};

/* ---------- Zahlengerade ---------- */
export type NL = {o: XY; u: number; x0: number}; // Pixel von Wert x: o + (x − x0)·u
export const nlp = (L: NL, x: number, dy = 0): XY => [L.o[0] + (x - L.x0) * L.u, L.o[1] + dy];
export const numberLine = (ctx: Ctx, L: NL, a: number, b: number, o: {alpha: number; ticks?: {v: number; s: string}[]; size?: number; color?: string}) => {
  const {alpha, ticks = [], size = 22, color = MIST} = o;
  if (alpha <= 0.005) return;
  linePx(ctx, nlp(L, a), nlp(L, b), {color, alpha: alpha * 0.9, width: 3});
  ticks.forEach(({v, s}) => {
    const q = nlp(L, v);
    linePx(ctx, [q[0], q[1] - 8], [q[0], q[1] + 8], {color, alpha: alpha * 0.8, width: 2});
    label(ctx, [q[0], q[1] + 28], s, {size, color, alpha: alpha * 0.9, weight: 600, mono: true});
  });
};
// Sprung als Bogen von x zu y über (up = 1) oder unter (up = −1) der Linie
export const hop = (ctx: Ctx, L: NL, x: number, y: number, o: {alpha: number; color?: string; up?: number; h?: number; draw?: number; width?: number}) => {
  const {alpha, color = SKY, up = 1, h, draw = 1, width = 3} = o;
  if (alpha <= 0.005 || draw <= 0.005) return;
  const a = nlp(L, x);
  const b = nlp(L, y);
  const H = (h ?? Math.min(90, Math.abs(b[0] - a[0]) * 0.45 + 6)) * up;
  const pts: XY[] = [];
  for (let i = 0; i <= 30; i++) {
    const s = i / 30;
    pts.push([a[0] + (b[0] - a[0]) * s, a[1] - H * 4 * s * (1 - s)]);
  }
  pxPath(ctx, pts, {alpha, color, width, draw});
};
// Intervall als Klammer über der Linie
export const interval = (ctx: Ctx, L: NL, a: number, b: number, o: {alpha: number; color?: string; dy?: number; h?: number; fill?: number}) => {
  const {alpha, color = MINT, dy = 0, h = 16, fill = 0.18} = o;
  if (alpha <= 0.005) return;
  const p = nlp(L, a, dy);
  const q = nlp(L, b, dy);
  ctx.globalAlpha = alpha * fill;
  ctx.fillStyle = color;
  ctx.fillRect(p[0], p[1] - h, q[0] - p[0], 2 * h);
  ctx.globalAlpha = 1;
  linePx(ctx, [p[0], p[1] - h], [p[0], p[1] + h], {color, alpha, width: 3});
  linePx(ctx, [q[0], q[1] - h], [q[0], q[1] + h], {color, alpha, width: 3});
};

/* ---------- Spinnwebdiagramm ---------- */
// Zickzack x0 → (x0, f x0) → (f x0, f x0) → … ; steps darf Kommazahl sein
export const cobweb = (ctx: Ctx, G: GF, f: (x: number) => number, x0: number, steps: number, o: {alpha: number; color?: string; width?: number; yMax?: number}) => {
  const {alpha, color = YEL, width = 3, yMax = 1e9} = o;
  if (alpha <= 0.005 || steps <= 0) return;
  const pts: XY[] = [gp(G, x0, 0)];
  let x = x0;
  for (let k = 0; k < Math.ceil(steps); k++) {
    const y = Math.min(f(x), yMax);
    const part = clamp(steps - k);
    const p1 = gp(G, x, y);
    const last = pts[pts.length - 1];
    const k1 = Math.min(1, part * 2);
    pts.push([last[0] + (p1[0] - last[0]) * k1, last[1] + (p1[1] - last[1]) * k1]);
    if (part > 0.5) {
      const p2 = gp(G, Math.min(y, yMax), y);
      const k2 = (part - 0.5) * 2;
      pts.push([p1[0] + (p2[0] - p1[0]) * k2, p1[1]]);
    }
    if (f(x) > yMax) break;
    x = f(x);
  }
  pxPath(ctx, pts, {alpha, color, width});
};

/* ---------- Karten ---------- */
export const card = (ctx: Ctx, c: XY, text: string, color: string, o: {alpha: number; w?: number; h?: number; size?: number; glow?: number}) => {
  const {alpha, w = 78, h = 58, size = 26, glow = 0} = o;
  if (alpha <= 0.005) return;
  if (glow > 0.01) dotPx(ctx, c, w * 0.42, color, alpha * 0.4, glow);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = rgba(color, 0.16);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(c[0] - w / 2, c[1] - h / 2, w, h, 10);
  ctx.fill();
  ctx.stroke();
  ctx.globalAlpha = 1;
  label(ctx, c, text, {size, color, alpha, weight: 800, mono: true});
};

// Bruch auf der Canvas: Zähler über Strich über Nenner (Monoschrift), zentriert an p
export const frac = (ctx: Ctx, p: XY, num: string, den: string, o: {alpha: number; color?: string; size?: number}) => {
  const {alpha, color = CHALK, size = 28} = o;
  if (alpha <= 0.005) return;
  ctx.font = `800 ${size}px "${FONT.mono}"`;
  const w = Math.max(ctx.measureText(num).width, ctx.measureText(den).width) + size * 0.3;
  label(ctx, [p[0], p[1] - size * 0.62], num, {size, color, alpha, weight: 800, mono: true});
  label(ctx, [p[0], p[1] + size * 0.66], den, {size, color, alpha, weight: 800, mono: true});
  linePx(ctx, [p[0] - w / 2, p[1]], [p[0] + w / 2, p[1]], {color, alpha, width: Math.max(2, size * 0.08)});
};

// kurzer gelber Puls (für Treffer)
export const pulse = (ctx: Ctx, p: XY, k: number, color = YEL) => {
  if (k <= 0.01) return;
  ctx.globalAlpha = (1 - k) * 0.7;
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(p[0], p[1], 14 + 46 * k, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
};
export const lerpN = (a: number, b: number, k: number) => a + (b - a) * clamp(k);
