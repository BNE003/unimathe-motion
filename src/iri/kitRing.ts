// Bausteine der In-App-Videos zu „Ringe“ (RI-V0 bis RI-V5): die Zahlengerade mit Perlen, die unter „mal a“ gleiten,
// Mal-Pfeile auf der Uhr ℤ/n (mit Mehrfachtreffern und Kern), das zweimal herumgewickelte Band und kleine Rechenhilfen.
// Uhr, Tafel und Chips kommen aus dem Gruppen-Baukasten.
import {Ctx} from '../ds/canvas3d/draw';
import {clamp} from '../ds/motion';
import {dotPx} from '../ilg/kitLogic';
import {arrowPx, label, linePx, XY} from '../img/kitSet';
import {CHALK, clockPos, KOR, LAV, MINT, MIST, mod, SKY, YEL} from '../igr/kitGroup';

export {CHALK, KOR, LAV, MINT, MIST, SKY, YEL};
export const sm = (x: number) => {
  const k = clamp(x);
  return k * k * (3 - 2 * k);
};

/* ---------- Zahlengerade ---------- */
export type NL = {ox: number; y: number; u: number};
export const nx = (nl: NL, v: number) => nl.ox + v * nl.u;
export const axis = (
  ctx: Ctx,
  nl: NL,
  from: number,
  to: number,
  o: {alpha: number; size?: number; labelA?: (v: number) => number; col?: (v: number) => string},
) => {
  const {alpha, size = 24, labelA = () => 0.8, col = () => CHALK} = o;
  if (alpha <= 0.005) return;
  linePx(ctx, [nx(nl, from - 0.6), nl.y], [nx(nl, to + 0.6), nl.y], {color: MIST, alpha: alpha * 0.7, width: 2.5});
  for (let v = from; v <= to; v++) {
    linePx(ctx, [nx(nl, v), nl.y - 8], [nx(nl, v), nl.y + 8], {color: MIST, alpha: alpha * 0.6, width: 2});
    label(ctx, [nx(nl, v), nl.y + 34], v < 0 ? `−${-v}` : String(v), {size, color: col(v), alpha: alpha * labelA(v), weight: 600, mono: true});
  }
};
// Perle auf der Geraden an der (gebrochenen) Stelle v, Höhe dy über der Geraden, mit Namen darüber
export const bead = (ctx: Ctx, nl: NL, v: number, o: {alpha: number; color?: string; r?: number; glow?: number; name?: string; dy?: number; nameA?: number}) => {
  const {alpha, color = CHALK, r = 10, glow = 0, name, dy = 0, nameA = 1} = o;
  if (alpha <= 0.005) return;
  const p: XY = [nx(nl, v), nl.y - dy];
  dotPx(ctx, p, r, color, alpha, glow);
  if (name) label(ctx, [p[0], p[1] - 30], name, {size: 22, color, alpha: alpha * nameA, weight: 700, mono: true});
};
// Pfeil auf der Geraden von v0 nach v1, in der Höhe lift über der Geraden
export const lineArrow = (ctx: Ctx, nl: NL, v0: number, v1: number, o: {alpha: number; color: string; lift?: number; draw?: number; width?: number; dash?: [number, number]; text?: string}) => {
  const {alpha, color, lift = 30, draw = 1, width = 5, dash, text} = o;
  if (alpha <= 0.005) return;
  if (Math.abs(v1 - v0) * nl.u < 3) {
    dotPx(ctx, [nx(nl, v0), nl.y - lift], 7, color, alpha);
    return;
  }
  arrowPx(ctx, [nx(nl, v0), nl.y - lift], [nx(nl, v1), nl.y - lift], {color, alpha, width, head: 18, draw, dash});
  if (text) label(ctx, [(nx(nl, v0) + nx(nl, v1)) / 2, nl.y - lift - 26], text, {size: 24, color, alpha: alpha * clamp(draw * 2 - 1), weight: 700, mono: true});
};

/* ---------- Mal-Pfeile auf der Uhr ---------- */
export const preimages = (n: number, a: number, j: number) => Array.from({length: n}, (_, k) => k).filter((k) => mod(a * k, n) === j);
export const kernel = (n: number, a: number) => preimages(n, a, 0);
// Pfeil von Stunde k zu a·k; Fixpunkte bekommen eine kleine Schleife außen
export const mulArrow = (ctx: Ctx, c: XY, R: number, n: number, k: number, a: number, o: {alpha: number; color?: string; draw?: number; width?: number; dash?: [number, number]; rev?: boolean}) => {
  const {alpha, color = LAV, draw = 1, width = 3.5, dash, rev = false} = o;
  if (alpha <= 0.005 || draw <= 0.005) return;
  const j = mod(a * k, n);
  if (j === k) {
    const q = clockPos(c, R - 34, n, k);
    const ang = Math.atan2(c[1] - q[1], c[0] - q[0]);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.arc(q[0], q[1], 16, ang + Math.PI * 0.75, ang + Math.PI * 0.75 + Math.PI * 1.7 * clamp(draw));
    ctx.stroke();
    ctx.globalAlpha = 1;
    return;
  }
  let p = clockPos(c, R * 0.93, n, k);
  let q = clockPos(c, R * 0.93, n, j);
  if (rev) [p, q] = [q, p];
  // gegenläufige Pfeile (k → j und j → k) biegen zu verschiedenen Seiten
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]);
  arrowPx(ctx, p, q, {color, alpha, width, head: 18, bend: L * 0.12, draw, dash});
};

/* ---------- Gewickeltes Band ---------- */
// Der Kreis als Band: Strecken um den Faktor 1 + (a − 1)·k legt es a-mal herum (Spirale nach innen, Abstand gap je Runde);
// collapse = 1 legt alle Runden wieder auf den Kreis. Die Stunden werden als Marken mitgeführt.
export const bandPos = (c: XY, R: number, n: number, a: number, k: number, gap: number, collapse: number, th: number): XY => {
  const s = 1 + (a - 1) * k;
  const turns = (th * s) / (Math.PI * 2);
  const r = R - gap * turns * (1 - collapse);
  const ang = th * s - Math.PI / 2;
  return [c[0] + r * Math.cos(ang), c[1] + r * Math.sin(ang)];
};
export const windBand = (ctx: Ctx, c: XY, R: number, n: number, a: number, k: number, o: {alpha: number; gap?: number; collapse?: number; color?: string; marks?: boolean; markCol?: (h: number) => string}) => {
  const {alpha, gap = 26, collapse = 0, color = LAV, marks = true, markCol = () => CHALK} = o;
  if (alpha <= 0.005) return;
  const N = 360;
  ctx.globalAlpha = alpha * 0.85;
  ctx.strokeStyle = color;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let i = 0; i <= N; i++) {
    const p = bandPos(c, R, n, a, k, gap, collapse, (i / N) * Math.PI * 2 * 0.995);
    if (i) ctx.lineTo(p[0], p[1]);
    else ctx.moveTo(p[0], p[1]);
  }
  ctx.stroke();
  ctx.globalAlpha = 1;
  if (!marks) return;
  for (let h = 0; h < n; h++) {
    const p = bandPos(c, R, n, a, k, gap, collapse, (h / n) * Math.PI * 2);
    dotPx(ctx, p, 10, markCol(h), alpha);
    const q = bandPos(c, R + 44, n, a, k, gap, collapse, (h / n) * Math.PI * 2);
    label(ctx, q, String(h), {size: 26, color: markCol(h), alpha: alpha * (1 - 0.5 * clamp(k * 3 - 2) * collapse), weight: 700, mono: true});
  }
};

/* ---------- Kleinkram ---------- */
// Pulsierender Ring um einen Punkt (Mehrfachtreffer, Kern)
export const pulse = (ctx: Ctx, p: XY, color: string, alpha: number, r = 22, width = 4) => {
  if (alpha <= 0.005) return;
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(p[0], p[1], r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
};
// Ziffernfolge einer Zahl mit Tausenderlücken als Text
export const fmt = (x: number) => (x < 0 ? '−' : '') + String(Math.abs(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
export const qs = (x: number) => String(Math.abs(x)).split('').reduce((s, d) => s + Number(d), 0);
export const altqs = (x: number) =>
  String(Math.abs(x))
    .split('')
    .reverse()
    .reduce((s, d, i) => s + (i % 2 ? -1 : 1) * Number(d), 0);
