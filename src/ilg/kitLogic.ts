// Bausteine der In-App-Videos zu „Logik“ (LG-V0 bis LG-V5): Venn-Felder mit einzeln füllbaren Feldern,
// Wahrheitstafeln, Satzkarten, Spielchips und Punktbilder. Alles auf der Canvas-Bühne, damit auch die Vorschaufenster
// im Intro vollständig sind. Hüllen, Marken, Text und Pfeile kommen aus src/img/kitSet.ts.
import {Ctx, glowStroke, rgba} from '../ds/canvas3d/draw';
import {FONT} from '../ds/fonts';
import {clamp} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {label, XY} from '../img/kitSet';

export type Circle = {c: XY; r: number};
export type Box = [number, number, number, number]; // x0, y0, x1, y1

const circlePath = (k: Circle) => {
  const p = new Path2D();
  p.arc(k.c[0], k.c[1], k.r, 0, Math.PI * 2);
  return p;
};

// Ein Feld des Venn-Diagramms füllen: inside[i] = true (in Kreis i), false (außerhalb), null (egal)
export const fillField = (ctx: Ctx, U: Box, cs: Circle[], inside: (boolean | null)[], color: string, alpha: number) => {
  if (alpha <= 0.005) return;
  ctx.save();
  const u = new Path2D();
  u.roundRect(U[0], U[1], U[2] - U[0], U[3] - U[1], 28);
  ctx.clip(u);
  cs.forEach((k, i) => {
    if (inside[i] === true) ctx.clip(circlePath(k));
    if (inside[i] === false) {
      const q = new Path2D();
      q.rect(U[0] - 10, U[1] - 10, U[2] - U[0] + 20, U[3] - U[1] + 20);
      q.arc(k.c[0], k.c[1], k.r, 0, Math.PI * 2);
      ctx.clip(q, 'evenodd');
    }
  });
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.fillRect(U[0], U[1], U[2] - U[0], U[3] - U[1]);
  ctx.restore();
  ctx.globalAlpha = 1;
};

// Felder als Bitmuster: bei zwei Kreisen [inA, inB]
export type Field = boolean[];
export const FIELDS2: Field[] = [
  [true, true],
  [true, false],
  [false, true],
  [false, false],
];
export const FIELDS3: Field[] = [];
for (const a of [true, false]) for (const b of [true, false]) for (const c of [true, false]) FIELDS3.push([a, b, c]);

// Rahmen (Grundmenge) und Kreisränder
export const universe = (ctx: Ctx, U: Box, alpha: number, name?: string) => {
  if (alpha <= 0.005) return;
  ctx.globalAlpha = alpha * 0.55;
  ctx.strokeStyle = MATH.mist.base;
  ctx.lineWidth = 2.5;
  ctx.setLineDash([10, 10]);
  ctx.beginPath();
  ctx.roundRect(U[0], U[1], U[2] - U[0], U[3] - U[1], 28);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
  if (name) label(ctx, [U[0] + 26, U[1] + 30], name, {size: 26, align: 'left', color: MATH.mist.base, alpha, weight: 500});
};
export const ring = (ctx: Ctx, k: Circle, color: string, alpha: number, o: {width?: number; glow?: number; fill?: number} = {}) => {
  const {width = 3.5, glow = 0, fill = 0.06} = o;
  if (alpha <= 0.005 || k.r < 1) return;
  if (fill > 0) {
    ctx.globalAlpha = alpha * fill;
    ctx.fillStyle = color;
    ctx.fill(circlePath(k));
  }
  if (glow > 0) {
    const pts: XY[] = [];
    for (let i = 0; i <= 72; i++) pts.push([k.c[0] + k.r * Math.cos((i / 72) * Math.PI * 2), k.c[1] + k.r * Math.sin((i / 72) * Math.PI * 2)]);
    glowStroke(ctx, pts, color, glow * alpha * 0.5, width * 1.6);
  }
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke(circlePath(k));
  ctx.globalAlpha = 1;
};

/* ---------- Wahrheitstafel ---------- */
export type TCol = {head: string; vals: string[]; color?: string; alpha: number; glow?: number; valAlpha?: (r: number) => number};
// Tafel mit Spalten links oben bei (x, y); Zeilenhöhe rh, Spaltenbreiten cw (eine je Spalte oder gemeinsam)
export const truthTable = (
  ctx: Ctx,
  x: number,
  y: number,
  cols: TCol[],
  o: {rh?: number; cw?: number | number[]; alpha: number; rowHi?: (r: number) => number; sep?: number; size?: number; rows?: number},
) => {
  const {rh = 66, cw = 120, alpha, rowHi, sep = 2, size = 32} = o;
  if (alpha <= 0.005) return;
  const rows = o.rows ?? Math.max(...cols.map((c) => c.vals.length));
  const W = (i: number) => (Array.isArray(cw) ? cw[i] : cw);
  const X = (i: number) => x + cols.slice(0, i).reduce((s, _, j) => s + W(j), 0);
  const total = X(cols.length);
  // Zeilenmarkierungen
  for (let r = 0; r < rows; r++) {
    const h = rowHi ? rowHi(r) : 0;
    if (h > 0.005) {
      ctx.globalAlpha = alpha * h * 0.22;
      ctx.fillStyle = MATH.yellow.base;
      ctx.beginPath();
      ctx.roundRect(x - 10, y + rh * (r + 1) + 4, total - x + 20, rh - 8, 12);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }
  // Kopflinie und Trennstrich
  const vis = cols.filter((c) => c.alpha > 0.005).length;
  if (vis) {
    const last = cols.reduce((m, c, i) => (c.alpha > 0.005 ? i : m), 0);
    ctx.globalAlpha = alpha * 0.7;
    ctx.strokeStyle = MATH.mist.base;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 8, y + rh * 0.98);
    ctx.lineTo(X(last + 1) + 8, y + rh * 0.98);
    ctx.stroke();
    if (sep > 0 && cols.length > sep && cols[sep].alpha > 0.005) {
      ctx.beginPath();
      ctx.moveTo(X(sep), y + 8);
      ctx.lineTo(X(sep), y + rh * (rows + 1) - 6);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  cols.forEach((c, i) => {
    if (c.alpha <= 0.005) return;
    const cx = X(i) + W(i) / 2;
    const g = c.glow ?? 0;
    if (g > 0.005) {
      ctx.globalAlpha = alpha * c.alpha * g * 0.18;
      ctx.fillStyle = c.color ?? MATH.chalk.base;
      ctx.beginPath();
      ctx.roundRect(X(i) + 6, y + 4, W(i) - 12, rh * (rows + 1) - 8, 14);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    label(ctx, [cx, y + rh / 2], c.head, {size: size * 0.92, color: c.color ?? MATH.chalk.base, alpha: alpha * c.alpha, weight: 700, mono: true});
    c.vals.forEach((v, r) => {
      const va = c.valAlpha ? c.valAlpha(r) : 1;
      label(ctx, [cx, y + rh * (r + 1.5)], v, {size, color: v === 'w' ? MATH.mint.base : v === 'f' ? MATH.coral.base : MATH.chalk.base, alpha: alpha * c.alpha * va, weight: 700, mono: true});
    });
  });
};

/* ---------- Satzkarte ---------- */
// Karte mit Text; state 0 = offen, > 0 wahr (mint), < 0 falsch (koralle), Betrag = Stärke
export const sentenceCard = (ctx: Ctx, c: XY, text: string, o: {alpha: number; state?: number; w?: number; size?: number; tilt?: number; glow?: number}) => {
  const {alpha, state = 0, size = 34, tilt = 0, glow = 0} = o;
  if (alpha <= 0.005) return;
  ctx.font = `600 ${size}px "${FONT.body}"`;
  const w = o.w ?? ctx.measureText(text).width + 70;
  const h = size * 2.1;
  const col = state > 0 ? MATH.mint.base : state < 0 ? MATH.coral.base : MATH.mist.base;
  const s = clamp(Math.abs(state));
  ctx.save();
  ctx.translate(c[0], c[1]);
  ctx.rotate(tilt);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#14275A';
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, 18);
  ctx.fill();
  if (s > 0.005) {
    ctx.globalAlpha = alpha * s * 0.16;
    ctx.fillStyle = col;
    ctx.fill();
  }
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = s > 0.3 ? col : 'rgba(169,190,255,0.45)';
  ctx.lineWidth = 3;
  ctx.stroke();
  if (glow > 0.005) {
    ctx.globalAlpha = alpha * glow * 0.5;
    ctx.lineWidth = 9;
    ctx.stroke();
  }
  ctx.restore();
  ctx.save();
  ctx.translate(c[0], c[1]);
  ctx.rotate(tilt);
  label(ctx, [0, 0], text, {size, alpha, color: MATH.chalk.base});
  ctx.restore();
  return w;
};
// kleines Abzeichen w / f
export const badge = (ctx: Ctx, p: XY, v: 'w' | 'f', alpha: number, r = 24) => {
  if (alpha <= 0.005) return;
  const col = v === 'w' ? MATH.mint.base : MATH.coral.base;
  ctx.globalAlpha = alpha;
  ctx.fillStyle = rgba(col, 0.22);
  ctx.strokeStyle = col;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(p[0], p[1], r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.globalAlpha = 1;
  label(ctx, p, v, {size: r * 1.2, color: col, alpha, weight: 700, mono: true});
};

/* ---------- Spielchips ---------- */
export const roleChip = (ctx: Ctx, p: XY, who: 'gegner' | 'du', o: {alpha: number; active?: number; size?: number; text?: string}) => {
  const {alpha, active = 0, size = 28} = o;
  if (alpha <= 0.005) return;
  const col = who === 'gegner' ? MATH.coral.base : MATH.mint.base;
  const text = o.text ?? (who === 'gegner' ? 'opponent' : 'you');
  ctx.font = `700 ${size}px "${FONT.body}"`;
  const w = ctx.measureText(text).width + size * 1.4;
  const h = size * 1.7;
  ctx.globalAlpha = alpha * (0.45 + 0.55 * active);
  ctx.fillStyle = rgba(col, 0.14 + 0.2 * active);
  ctx.strokeStyle = col;
  ctx.lineWidth = 2.5 + 1.5 * active;
  ctx.beginPath();
  ctx.roundRect(p[0] - w / 2, p[1] - h / 2, w, h, h / 2);
  ctx.fill();
  ctx.stroke();
  ctx.globalAlpha = 1;
  label(ctx, p, text, {size, color: col, alpha: alpha * (0.55 + 0.45 * active), weight: 700});
};

/* ---------- Punktbilder ---------- */
// Punkt mit Farbe
export const dotPx = (ctx: Ctx, p: XY, r: number, color: string, alpha: number, glow = 0) => {
  if (alpha <= 0.005) return;
  if (glow > 0.005) {
    ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r * 3);
    g.addColorStop(0, rgba(color, 0.55 * glow * alpha));
    g.addColorStop(1, rgba(color, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(p[0], p[1], r * 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
  }
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(p[0], p[1], r, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
};
// gestrichelter Rahmen um ein Rechteck
export const frame = (ctx: Ctx, b: Box, color: string, alpha: number, o: {width?: number; dash?: [number, number]; r?: number; fill?: number} = {}) => {
  const {width = 3, dash, r = 14, fill = 0} = o;
  if (alpha <= 0.005) return;
  ctx.beginPath();
  ctx.roundRect(b[0], b[1], b[2] - b[0], b[3] - b[1], r);
  if (fill > 0) {
    ctx.globalAlpha = alpha * fill;
    ctx.fillStyle = color;
    ctx.fill();
  }
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  if (dash) ctx.setLineDash(dash);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
};

// Wahrheitswerte zweier Aussagen in der Reihenfolge der Tafel (w w, w f, f w, f f)
export const ROWS2: [boolean, boolean][] = [
  [true, true],
  [true, false],
  [false, true],
  [false, false],
];
export const wf = (b: boolean) => (b ? 'w' : 'f');
export const colOf = (f: (a: boolean, b: boolean) => boolean) => ROWS2.map(([a, b]) => wf(f(a, b)));
