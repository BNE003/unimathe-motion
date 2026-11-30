// Bausteine der In-App-Videos zu „Vollständige Induktion“ (IN-V0 bis IN-V5): die Kette aus Satzkarten und Pfeilen,
// gebrochene Pfeile, Bögen der starken Induktion, Punktbilder und Balken. Alles auf der Canvas-Bühne, damit auch die
// Vorschaufenster im Intro vollständig sind. Karten und Punkte kommen aus src/ilg/kitLogic.ts, Text und Pfeile aus src/img/kitSet.ts.
import {Ctx, mixHex} from '../ds/canvas3d/draw';
import {FONT} from '../ds/fonts';
import {clamp} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {dotPx, frame, sentenceCard} from '../ilg/kitLogic';
import {arrowPx, label, XY} from '../img/kitSet';

export const SKY = MATH.sky.base;
export const LAV = MATH.lavender.base;
export const KOR = MATH.coral.base;
export const MINT = MATH.mint.base;
export const YEL = MATH.yellow.base;
export const MIST = MATH.mist.base;
export const CHALK = MATH.chalk.base;

/* ---------- Kette ---------- */
export type Slot = {c: XY; s: number; w: number};
// Karten nebeneinander, nach rechts kleiner werdend (Tiefe)
export const chainLayout = (n: number, o: {x0: number; y: number; w0: number; gap0: number; shrink?: number; rise?: number}): Slot[] => {
  const {x0, y, w0, gap0, shrink = 1, rise = 0} = o;
  const out: Slot[] = [];
  let x = x0;
  for (let i = 0; i < n; i++) {
    const s = shrink ** i;
    const w = w0 * s;
    if (i > 0) x += out[i - 1].w / 2 + gap0 * (out[i - 1].s + s) * 0.5 + w / 2;
    else x += w / 2;
    out.push({c: [x, y - rise * (1 - s)], s, w});
  }
  return out;
};

// Karte der Kette; state > 0 wahr, < 0 falsch, 0 offen; ring = gelbe Umrandung; dim = grau
export const chainCard = (ctx: Ctx, sl: Slot, text: string, o: {alpha: number; state?: number; size?: number; glow?: number; ring?: number; dim?: number}) => {
  const {alpha, state = 0, size = 30, glow = 0, ring = 0, dim = 0} = o;
  if (alpha <= 0.005) return;
  const a = alpha * (1 - 0.6 * dim);
  sentenceCard(ctx, sl.c, text, {alpha: a, state: state * (1 - dim), w: sl.w, size: size * sl.s, glow});
  if (ring > 0.005) {
    const h = size * sl.s * 2.1;
    frame(ctx, [sl.c[0] - sl.w / 2 - 8, sl.c[1] - h / 2 - 8, sl.c[0] + sl.w / 2 + 8, sl.c[1] + h / 2 + 8], YEL, alpha * ring, {width: 3.5, r: 22});
  }
};

// Pfeil zwischen zwei Karten: ok 0..1 (Kreide → Mint), broken 0..1 (Koralle, in der Mitte auseinander)
export const chainArrow = (ctx: Ctx, a: Slot, b: Slot, o: {alpha: number; ok?: number; broken?: number; draw?: number; glow?: number; color?: string; dy?: number}) => {
  const {alpha, ok = 0, broken = 0, draw = 1, glow = 0, dy = 0} = o;
  if (alpha <= 0.005 || draw <= 0.005) return;
  const s = (a.s + b.s) / 2;
  const p: XY = [a.c[0] + a.w / 2 + 8 * s, a.c[1] + dy];
  const q: XY = [b.c[0] - b.w / 2 - 8 * s, b.c[1] + dy];
  const base = o.color ?? mixHex(MIST, MINT, ok);
  const col = broken > 0.005 ? mixHex(base, KOR, clamp(broken * 2)) : base;
  const w = 4 * s;
  if (broken <= 0.005) {
    arrowPx(ctx, p, q, {color: col, alpha, width: w, head: 14 * s, glow, draw});
    return;
  }
  // gebrochen: zwei Hälften, die auseinanderrücken und leicht kippen
  const m: XY = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const g = 10 * s * broken;
  const tilt = 12 * s * broken;
  arrowPx(ctx, p, [m[0] - g, m[1] - tilt], {color: col, alpha, width: w, head: 0.01, draw});
  arrowPx(ctx, [m[0] + g, m[1] + tilt], q, {color: col, alpha, width: w, head: 14 * s, draw});
};

// Bogen über der Kette (starke Induktion): von Karte a zu Karte b
export const chainArc = (ctx: Ctx, a: Slot, b: Slot, o: {alpha: number; color?: string; draw?: number; lift?: number; h?: number; curve?: number; width?: number}) => {
  const {alpha, color = SKY, draw = 1, lift = 60, h = 64, curve = 0.22, width = 3} = o;
  const top = (sl: Slot): XY => [sl.c[0], sl.c[1] - (h * sl.s) / 2 - 8];
  const p = top(a);
  const q = top(b);
  const dist = Math.abs(q[0] - p[0]);
  arrowPx(ctx, p, q, {color, alpha, width, head: 12, bend: -(lift + dist * curve), draw});
};

/* ---------- Punktbilder ---------- */
// Punktfeld m × n mit Mittelpunkt c; color(i, j) für Spalte i, Zeile j (j = 0 oben)
export const dotGrid = (
  ctx: Ctx,
  c: XY,
  cols: number,
  rows: number,
  S: number,
  color: (i: number, j: number) => string | null,
  alpha: (i: number, j: number) => number,
  o: {r?: number; glow?: (i: number, j: number) => number; offset?: (i: number, j: number) => XY} = {},
) => {
  const {r = 11} = o;
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      const col = color(i, j);
      if (!col) continue;
      const off = o.offset ? o.offset(i, j) : [0, 0];
      const p: XY = [c[0] + (i - (cols - 1) / 2) * S + off[0], c[1] + (j - (rows - 1) / 2) * S + off[1]];
      dotPx(ctx, p, r, col, alpha(i, j), o.glow ? o.glow(i, j) : 0);
    }
};

/* ---------- Balken ---------- */
// senkrechter Balken mit Fuß bei (x, y0), Höhe h in Pixeln
export const bar = (ctx: Ctx, x: number, y0: number, w: number, h: number, color: string, alpha: number, o: {fill?: number; glow?: number} = {}) => {
  const {fill = 0.55} = o;
  if (alpha <= 0.005 || h <= 0.5) return;
  ctx.globalAlpha = alpha * fill;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y0 - h, w, h, Math.min(8, h / 2));
  ctx.fill();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.globalAlpha = 1;
};

/* ---------- Kleinteile ---------- */
// Pille mit Text (Chip auf der Bühne)
export const pill = (ctx: Ctx, p: XY, text: string, color: string, o: {alpha: number; active?: number; size?: number}) => {
  const {alpha, active = 1, size = 28} = o;
  if (alpha <= 0.005) return 0;
  ctx.font = `700 ${size}px "${FONT.body}"`;
  const w = ctx.measureText(text).width + size * 1.4;
  const h = size * 1.7;
  ctx.globalAlpha = alpha * (0.45 + 0.55 * active);
  ctx.fillStyle = color;
  ctx.globalAlpha *= 0.14 + 0.2 * active;
  ctx.beginPath();
  ctx.roundRect(p[0] - w / 2, p[1] - h / 2, w, h, h / 2);
  ctx.fill();
  ctx.globalAlpha = alpha * (0.45 + 0.55 * active);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5 + 1.5 * active;
  ctx.stroke();
  ctx.globalAlpha = 1;
  label(ctx, p, text, {size, color, alpha: alpha * (0.55 + 0.45 * active), weight: 700});
  return w;
};
