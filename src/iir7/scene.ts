// IR-V7: Zerlegen, annähern, aufsummieren. Die vier Schritte als Leiste, dazu vier Beispiele: Kugel aus Scheiben,
// Fläche zwischen x und x² (auch verschoben), Arbeit an einer Feder, der fallende Stein mit v = 10t und s = 5t².
import {Ctx, rgba} from '../ds/canvas3d/draw';
import {bump, life, prog} from '../ds/motion';
import {chip} from '../igr/kitGroup';
import {arrowPx, label, linePx, XY} from '../img/kitSet';
import {area, axes, CHALK, fgraph, fmt, gfAt, gp, KOR, LAV, lerpN, meter, MINT, MIST, point, SKY, sqr, strips, YEL} from '../iir/kitIntegral';
import {D, S} from './math';
import {T} from './timeline';

export const C1: XY = [1380, 600];
const STEPS = ['Zerlegen', 'Annähern', 'Aufsummieren', 'Grenzwert'];

const bar = (ctx: Ctx, t: number) => {
  const a = prog(t, T.muster, 0.6);
  if (a <= 0.005) return;
  const at = [T.zerlege, T.naehere, T.summ, T.lass];
  const fin = [T.schluss + 0.4, T.schluss + 1.2, T.schluss + 2.2, T.schluss + 3.4];
  STEPS.forEach((s, i) => {
    const lit = Math.max(life(t, at[i], T.kugel, 0.3, 0.6), prog(t, fin[i], 0.4));
    const x = 990 + i * 262;
    chip(ctx, [x, 175], s, lit > 0.5 ? YEL : MIST, {alpha: a * (0.55 + 0.45 * lit), size: 24, fill: 0.08 + 0.2 * lit});
  });
};

/* ---------- Akt 0: das Muster an x² ---------- */
const G0 = gfAt([1380, 640], 1, 2, 330, 85);
const phasePattern = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.kugel - 0.3, 0.6));
  if (a <= 0.005) return;
  axes(ctx, G0, [0, 2.4], [0, 4.5], {alpha: a, xt: [1, 2], yt: [4], size: 20});
  const n = t < T.lass ? 6 : t < T.lass + 0.9 ? 12 : t < T.lass + 1.8 ? 24 : 48;
  const fill = prog(t, T.naehere, 0.6);
  strips(ctx, G0, sqr, 0, 2, n, {alpha: a * prog(t, T.zerlege, 0.5), mode: 'm', fill: 0.05 + 0.3 * fill, stroke: 0.9});
  fgraph(ctx, G0, sqr, 0, 2.1, {alpha: a, draw: prog(t, T.ein, 1.2)});
  meter(ctx, [1380, 300], `Summe · n = ${n}`, fmt(mid(n), 3), {alpha: a * prog(t, T.summ, 0.5), w: 280, size: 34});
};
// Mittelpunktsumme von x² auf [0, 2]
const mid = (n: number) => {
  let s = 0;
  for (let k = 0; k < n; k++) s += sqr(((k + 0.5) * 2) / n);
  return (s * 2) / n;
};

/* ---------- Akt 1: Kugel aus Scheiben ---------- */
const KC: XY = [1360, 610];
const R = 250;
const ell = (ctx: Ctx, c: XY, rx: number, ry: number, o: {alpha: number; color: string; fill?: number; width?: number}) => {
  if (o.alpha <= 0.005 || ry <= 0.5) return;
  ctx.globalAlpha = o.alpha;
  ctx.beginPath();
  ctx.ellipse(c[0], c[1], Math.max(rx, 0.5), ry, 0, 0, Math.PI * 2);
  if (o.fill) {
    ctx.fillStyle = rgba(o.color, o.fill);
    ctx.fill();
  }
  ctx.strokeStyle = o.color;
  ctx.lineWidth = o.width ?? 2;
  ctx.stroke();
  ctx.globalAlpha = 1;
};
const phaseBall = (ctx: Ctx, t: number) => {
  const a = prog(t, T.kugel, 0.7) * (1 - prog(t, T.zwischen - 0.3, 0.6));
  if (a <= 0.005) return;
  // Umriss und Achse
  ctx.globalAlpha = a;
  ctx.strokeStyle = CHALK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(KC[0], KC[1], R, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
  ell(ctx, KC, R, R * 0.22, {alpha: a * 0.5, color: MIST, width: 1.5});
  arrowPx(ctx, [KC[0] - R - 60, KC[1]], [KC[0] + R + 80, KC[1]], {color: MIST, alpha: a * 0.8, width: 2.5, head: 14});
  label(ctx, [KC[0] + R + 100, KC[1] + 26], 'x', {size: 28, color: CHALK, alpha: a, italic: true});
  const aRr = a * prog(t, T.kugel + 0.6, 0.5) * (1 - prog(t, T.scheibe + 2.4, 0.5));
  linePx(ctx, KC, [KC[0], KC[1] - R], {color: YEL, alpha: aRr, width: 3});
  label(ctx, [KC[0] + 18, KC[1] - R / 2], 'r', {size: 28, color: YEL, alpha: aRr, italic: true, weight: 700, align: 'left'});
  // Scheiben
  const n = 14;
  const aS = a * prog(t, T.schneide, 0.6);
  for (let k = 0; k < n; k++) {
    const x = -R + ((k + 0.5) * 2 * R) / n;
    const rho = Math.sqrt(R * R - x * x);
    ell(ctx, [KC[0] + x, KC[1]], rho * 0.22, rho, {alpha: aS * prog(t, T.schneide + 0.08 * k, 0.4) * 0.7, color: LAV, fill: 0.08, width: 1.5});
  }
  // eine Scheibe wandert
  const aD = a * prog(t, T.scheibe, 0.6);
  const xs = lerpN(-0.55, 0.35, prog(t, T.scheibe + 0.4, 5.0)) * R;
  const rho = Math.sqrt(R * R - xs * xs);
  const w = 22;
  ell(ctx, [KC[0] + xs + w, KC[1]], rho * 0.22, rho, {alpha: aD, color: LAV, fill: 0.35, width: 3});
  linePx(ctx, [KC[0] + xs, KC[1] - rho], [KC[0] + xs + w, KC[1] - rho], {color: LAV, alpha: aD, width: 3});
  linePx(ctx, [KC[0] + xs, KC[1] + rho], [KC[0] + xs + w, KC[1] + rho], {color: LAV, alpha: aD, width: 3});
  ell(ctx, [KC[0] + xs, KC[1]], rho * 0.22, rho, {alpha: aD, color: LAV, fill: 0.5, width: 3});
  linePx(ctx, [KC[0] + xs, KC[1]], [KC[0] + xs, KC[1] - rho], {color: YEL, alpha: aD * prog(t, T.scheibe + 3.0, 0.5), width: 3});
  label(ctx, [KC[0] + xs - 16, KC[1] - rho / 2], '√(r² − x²)', {size: 24, color: YEL, alpha: aD * prog(t, T.scheibe + 3.0, 0.5), weight: 800, mono: true, align: 'right'});
  label(ctx, [KC[0] + xs + w / 2, KC[1] + rho + 30], 'dx', {size: 24, color: LAV, alpha: aD, weight: 800, mono: true});
  meter(ctx, [1360, 230], 'alle Scheiben', '4/3 · π r³', {alpha: a * prog(t, T.alle, 0.6), w: 300, size: 36, glow: bump(t, T.alle + 0.4, 1.2)});
};

/* ---------- Akt 2: Fläche zwischen zwei Kurven ---------- */
const G2 = gfAt([1380, 640], 0.5, 0.65, 620, 430);
const phaseBetween = (ctx: Ctx, t: number) => {
  const a = prog(t, T.zwischen, 0.7) * (1 - prog(t, T.feder - 0.3, 0.6));
  if (a <= 0.005) return;
  const off = 0.32 * prog(t, T.egal, 1.4);
  axes(ctx, G2, [0, 1.25], [0, 1.45], {alpha: a, xt: [1], yt: [1], size: 20});
  const up = (x: number) => x + off;
  const lo = (x: number) => x * x + off;
  area(ctx, G2, up, 0, 1, {alpha: a * prog(t, T.sechstel, 0.8), g: lo, fill: 0.4});
  const aS = a * prog(t, T.jeder, 0.6) * (1 - prog(t, T.sechstel, 0.8));
  for (let k = 0; k < 10; k++) {
    const x0 = k / 10;
    const xm = x0 + 0.05;
    const p = gp(G2, x0, up(xm));
    const q = gp(G2, x0 + 0.1, lo(xm));
    ctx.globalAlpha = aS;
    ctx.fillStyle = rgba(LAV, 0.35);
    ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]);
    ctx.strokeStyle = LAV;
    ctx.lineWidth = 2;
    ctx.strokeRect(p[0], p[1], q[0] - p[0], q[1] - p[1]);
    ctx.globalAlpha = 1;
  }
  fgraph(ctx, G2, up, 0, 1.1, {alpha: a, N: 4, draw: prog(t, T.zwischen, 1.0)});
  fgraph(ctx, G2, lo, 0, 1.1, {alpha: a, color: MINT, draw: prog(t, T.zwischen + 0.4, 1.0)});
  label(ctx, gp(G2, 0.33, up(0.33) + 0.1), 'oben: x', {size: 26, color: SKY, alpha: a, weight: 800, mono: true, align: 'right'});
  label(ctx, gp(G2, 0.72, lo(0.72) - 0.1), 'unten: x²', {size: 26, color: MINT, alpha: a, weight: 800, mono: true, align: 'left'});
  meter(ctx, [1100, 270], 'Fläche', '1/6', {alpha: a * prog(t, T.sechstel, 0.6), w: 220, size: 38});
};

/* ---------- Akt 3: die Feder ---------- */
const G3 = gfAt([1400, 900], 0.05, 0, 5500, 30);
const spring = (ctx: Ctx, x0: number, x1: number, y: number, alpha: number) => {
  const n = 14;
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = CHALK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x0, y);
  for (let i = 1; i < n; i++) ctx.lineTo(x0 + ((x1 - x0) * i) / n, y + (i % 2 ? -22 : 22));
  ctx.lineTo(x1, y);
  ctx.stroke();
  ctx.globalAlpha = 1;
};
const phaseSpring = (ctx: Ctx, t: number) => {
  const a = prog(t, T.feder, 0.7) * (1 - prog(t, T.stein - 0.3, 0.6));
  if (a <= 0.005) return;
  const s = S * prog(t, T.feder + 1.0, 3.2);
  const wall = 900;
  const L0 = gp(G3, 0, 0)[0];
  const xe = gp(G3, s, 0)[0];
  linePx(ctx, [wall, 300], [wall, 470], {color: CHALK, alpha: a, width: 6});
  spring(ctx, wall, xe, 385, a);
  ctx.globalAlpha = a;
  ctx.fillStyle = rgba('#081130', 0.95);
  ctx.strokeStyle = YEL;
  ctx.lineWidth = 3;
  ctx.fillRect(xe, 345, 60, 80);
  ctx.strokeRect(xe, 345, 60, 80);
  ctx.globalAlpha = 1;
  arrowPx(ctx, [xe + 60, 385], [xe + 70 + 900 * s, 385], {color: KOR, alpha: a * (s > 0.005 ? 1 : 0), width: 4, head: 14});
  label(ctx, [xe + 30, 310], `F = ${fmt(D * s, 1)} N`, {size: 24, color: KOR, alpha: a * (s > 0.005 ? 1 : 0), weight: 800, mono: true});
  linePx(ctx, [L0, 470], [L0, 900], {color: MIST, alpha: a * 0.4, width: 2, dash: [6, 6]});
  axes(ctx, G3, [0, 0.118], [0, 11.5], {alpha: a, xt: [{v: 0.1, s: '0,1 m'}], yt: [{v: 10, s: '10 N'}], size: 20, yName: 'F'});
  area(ctx, G3, (x) => D * x, 0, s, {alpha: a * prog(t, T.zus, 0.6), fill: 0.4});
  strips(ctx, G3, (x) => D * x, 0, S, 8, {alpha: a * life(t, T.stueck, T.zus + 0.6, 0.5, 0.6), mode: 'm'});
  fgraph(ctx, G3, (x) => D * x, 0, s + 0.0001, {alpha: a, N: 4});
  point(ctx, gp(G3, s, D * s), {alpha: a, r: 8});
  meter(ctx, [1310, 520], 'Arbeit', '0,5 J', {alpha: a * prog(t, T.newton, 0.6), w: 220, size: 38, glow: bump(t, T.newton + 2.0, 1.2)});
};

/* ---------- Akt 4: der Stein ---------- */
const G4 = gfAt([1200, 650], 1, 10, 280, 21);
const phaseStone = (ctx: Ctx, t: number) => {
  const a = prog(t, T.stein, 0.7) * (1 - prog(t, T.schluss - 0.2, 0.6) * 0.6);
  if (a <= 0.005) return;
  const tau = 2 * prog(t, T.geschw + 0.8, T.bestand - T.geschw - 1.4, (x) => x);
  axes(ctx, G4, [0, 2.35], [0, 22.5], {alpha: a, xt: [1, 2], yt: [10, 20], size: 20, xName: 't', yName: 'v'});
  area(ctx, G4, (x) => 10 * x, 0, tau, {alpha: a, fill: 0.4});
  fgraph(ctx, G4, (x) => 10 * x, 0, 2.1, {alpha: a * prog(t, T.geschw, 0.6), N: 4});
  label(ctx, gp(G4, 1.55, 19.5), 'v = 10t', {size: 28, color: SKY, alpha: a * prog(t, T.geschw, 0.6), weight: 800, mono: true});
  // Fallstrecke
  const X0 = 1730;
  const y = (m: number) => 330 + m * 27;
  linePx(ctx, [X0 - 30, y(0)], [X0 - 30, y(20)], {color: MIST, alpha: a * 0.7, width: 2.5});
  [0, 5, 10, 15, 20].forEach((m) => {
    linePx(ctx, [X0 - 38, y(m)], [X0 - 22, y(m)], {color: MIST, alpha: a * 0.7, width: 2});
    label(ctx, [X0 - 48, y(m)], `${m} m`, {size: 20, color: MIST, alpha: a, weight: 600, mono: true, align: 'right'});
  });
  point(ctx, [X0 + 10, y(5 * tau * tau)], {alpha: a, r: 16, color: CHALK});
  meter(ctx, [1220, 250], 's = 5t²', `${fmt(5 * tau * tau, 1)} m`, {alpha: a * prog(t, T.ort, 0.6), w: 240, size: 36});
  label(ctx, [1300, 960], 'Bestand = Anfangsbestand + ∫ Änderungsrate', {size: 30, color: YEL, alpha: a * prog(t, T.bestand, 0.6), weight: 800});
};

export const drawScene = (ctx: Ctx, t: number) => {
  bar(ctx, t);
  phasePattern(ctx, t);
  phaseBall(ctx, t);
  phaseBetween(ctx, t);
  phaseSpring(ctx, t);
  phaseStone(ctx, t);
};
