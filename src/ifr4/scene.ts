// FR-V4: Unendlich viele Summanden. Sprünge ½, ¼, ⅛ und die Treppe der Partialsummen, die geometrische Reihe als
// Balken aus 1 und einer verkleinerten Kopie (S = 1 + qS), die Falle q = 2, 0,999… gegen 1, der Klötzestapel über
// einer Tischkante in 3D (Überhang ½·H_n für 4, 31 und 227 Klötze) und Oresmes Gruppen.
import {Cam, makeCam, V3} from '../ds/canvas3d/camera';
import {Ctx, mixHex} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {label, linePx, XY} from '../img/kitSet';
import {chip} from '../igr/kitGroup';
import {axesN, barsN, CHALK, fmt, GF, gp, hline, hop, KOR, LAV, life2, lerpN, MINT, MIST, NL, nlp, numberLine, SKY, stairs, tube, withClip, YEL} from '../ifr/kitSeries';
import {GROUPS, H, HALF, NINES, POW2, rightEnd} from './math';
import {T} from './timeline';

export const C4: XY = [1330, 560];

/* ---------- Akt 1: Partialsummen ---------- */
const NL1: NL = {o: [1330, 300], u: 760, x0: 0.5};
const G1: GF = {o: [960, 930], ux: 110, uy: 420};
const phaseSums = (ctx: Ctx, t: number) => {
  const a = prog(t, T.was - 0.2, 0.6) * (1 - prog(t, T.geo - 0.4, 0.5));
  if (a <= 0.005) return;
  numberLine(ctx, NL1, 0, 1.08, {alpha: a, ticks: [{v: 0, s: '0'}, {v: 0.5, s: '½'}, {v: 0.75, s: '¾'}, {v: 1, s: '1'}]});
  const hops = prog(t, T.man + 0.4, 6.0) * 7;
  let x = 0;
  for (let k = 0; k < 7; k++) {
    const d = 2 ** -(k + 1);
    hop(ctx, NL1, x, x + d, {alpha: a, color: SKY, draw: Math.min(1, hops - k), up: 1, h: 70 * 0.7 ** k + 6});
    if (hops - k > 0.95) x += d;
  }
  linePx(ctx, nlp(NL1, x, -14), nlp(NL1, 1, -14), {color: MINT, alpha: a * prog(t, T.abst, 0.5), width: 6});
  label(ctx, nlp(NL1, 1, -60), 'the gap halves', {size: 24, color: MINT, alpha: a * prog(t, T.abst, 0.5), weight: 800});
  // unten: Summanden und Partialsummen
  const aP = a * prog(t, T.diese, 0.6);
  axesN(ctx, G1, 7.7, [0, 1.15], {alpha: aP, nt: [1, 2, 3, 4, 5, 6, 7], yt: [{v: 1, s: '1'}, {v: 0.5, s: '½'}]});
  barsN(ctx, G1, HALF.map((_, k) => 2 ** -(k + 1)), {alpha: aP, color: MIST, w: 0.36, show: prog(t, T.diese, 1.5) * 7});
  stairs(ctx, G1, HALF, {alpha: aP, color: SKY, width: 4, show: prog(t, T.diese + 0.6, 2.5) * 7});
  label(ctx, gp(G1, 5.4, 0.5), 'summands', {size: 24, color: MIST, alpha: aP, weight: 800});
  label(ctx, gp(G1, 2.4, 1.07), 'partial sums', {size: 24, color: SKY, alpha: aP, weight: 800});
  const aT = a * prog(t, T.part, 0.6);
  tube(ctx, G1, 1, 0.06, 0, 7.6, {alpha: aT});
  hline(ctx, G1, 1, 0, 7.6, {alpha: aT, color: YEL});
};

/* ---------- Akt 2 und 3: S = 1 + qS und die Falle ---------- */
const seg = (ctx: Ctx, x: number, y: number, w: number, h: number, color: string, alpha: number, fill = 0.45) => {
  if (alpha <= 0.005) return;
  ctx.globalAlpha = alpha * fill;
  ctx.fillStyle = color;
  ctx.fillRect(x, y - h / 2, w, h);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y - h / 2, w, h);
  ctx.globalAlpha = 1;
};
const phaseGeo = (ctx: Ctx, t: number) => {
  const a = prog(t, T.geo - 0.2, 0.6) * (1 - prog(t, T.mach - 0.4, 0.5));
  if (a <= 0.005) return;
  const U = 380;
  const X0 = 960;
  const aS = a * prog(t, T.sIst, 0.6);
  // S als Folge von Stücken 1, q, q², …
  for (let k = 0; k < 9; k++) {
    const x = X0 + U * (2 - 2 * 0.5 ** k);
    const w = U * 0.5 ** k;
    seg(ctx, x, 380, w, 70, k === 0 ? SKY : LAV, aS * prog(t, T.sIst + 0.5 * k, 0.4), k === 0 ? 0.5 : 0.25 + 0.2 * (k % 2));
  }
  label(ctx, [X0 + U / 2, 380], '1', {size: 32, color: CHALK, alpha: aS, weight: 800, mono: true});
  label(ctx, [X0 + U * 1.25, 380], 'q', {size: 30, color: CHALK, alpha: aS, weight: 800, mono: true});
  label(ctx, [X0 + U * 1.62, 380], 'q²', {size: 24, color: CHALK, alpha: aS, weight: 800, mono: true});
  label(ctx, [X0 - 30, 380], 'S', {size: 36, color: YEL, alpha: aS, weight: 800, mono: true});
  // ohne die Eins: eine verkleinerte Kopie
  const aR = a * prog(t, T.rest, 0.8);
  const k = prog(t, T.rest + 0.4, 1.2);
  const y = lerpN(380, 560, k);
  for (let j = 0; j < 9; j++) {
    const x = X0 + U + U * 0.5 * (2 - 2 * 0.5 ** j);
    seg(ctx, x, y, U * 0.5 * 0.5 ** j, 70 * lerpN(1, 0.5, k), j === 0 ? SKY : LAV, aR * k, j === 0 ? 0.5 : 0.25 + 0.2 * (j % 2));
  }
  label(ctx, [X0 + U * 1.5, 640], 'the same series, times q', {size: 26, color: LAV, alpha: aR * k, weight: 800});
  label(ctx, [1330, 760], 'S = 1 + q · S', {size: 44, color: CHALK, alpha: a * prog(t, T.aus, 0.6), weight: 800, mono: true});
  label(ctx, [1330, 840], 'S = 1/(1 − q)', {size: 44, color: YEL, alpha: a * prog(t, T.aus + 2.0, 0.6), weight: 800, mono: true});
  label(ctx, [1330, 930], 'q = ½:  S = 2', {size: 36, color: YEL, alpha: a * prog(t, T.fuerQ, 0.6), weight: 800, mono: true});
};
const G3: GF = {o: [980, 930], ux: 150, uy: 22};
const phaseTrap = (ctx: Ctx, t: number) => {
  const a = prog(t, T.mach - 0.2, 0.6) * (1 - prog(t, T.auch - 0.4, 0.5));
  if (a <= 0.005) return;
  label(ctx, [1330, 230], '1 + 2 + 4 + 8 + … = −1 ?', {size: 46, color: KOR, alpha: a * prog(t, T.mach + 1.4, 0.6), weight: 800, mono: true});
  const st = prog(t, T.unsinn, 0.5);
  linePx(ctx, [1060, 250], [1060 + 540 * st, 210], {color: KOR, alpha: a * (st > 0.01 ? 1 : 0), width: 6});
  withClip(ctx, [900, 290, 1880, 1000], () => {
    axesN(ctx, G3, 5.8, [0, 32], {alpha: a, nt: [1, 2, 3, 4, 5], yt: [{v: 7, s: '7'}, {v: 15, s: '15'}, {v: 31, s: '31'}]});
    stairs(ctx, G3, POW2, {alpha: a * prog(t, T.unsinn, 0.5), color: KOR, width: 4, show: prog(t, T.unsinn + 0.4, 2.4) * 5});
  });
  label(ctx, gp(G3, 3.2, 26), 'partial sums: 1, 3, 7, 15, 31, …', {size: 26, color: KOR, alpha: a * prog(t, T.unsinn + 1.0, 0.5), weight: 800});
  chip(ctx, [1220, 430], 'first convergence, then calculate', YEL, {alpha: a * prog(t, T.fehler, 0.5), size: 28});
  label(ctx, [1220, 500], 'as with the fixed-point equation', {size: 24, color: MIST, alpha: a * prog(t, T.fehler + 1.2, 0.5), weight: 700});
  label(ctx, [1220, 560], 'guaranteed for |q| < 1', {size: 28, color: MINT, alpha: a * prog(t, T.zwischen, 0.5), weight: 800});
};

/* ---------- Akt 4: 0,999… ---------- */
const G4: GF = {o: [980, 930 + 0.85 * 3800], ux: 170, uy: 3800};
const phaseNines = (ctx: Ctx, t: number) => {
  const a = prog(t, T.auch - 0.2, 0.6) * (1 - prog(t, T.reicht - 0.4, 0.5));
  if (a <= 0.005) return;
  axesN(ctx, G4, 4.9, [0.85, 1.015], {alpha: a, base: 0.85, nt: [1, 2, 3, 4], yt: [{v: 1, s: '1'}, {v: 0.9, s: '0.9'}]});
  const show = prog(t, T.auch + 1.0, 3.0) * 4;
  stairs(ctx, G4, NINES, {alpha: a, color: SKY, width: 4, show, start: 0.85});
  hline(ctx, G4, 1, 0, 4.8, {alpha: a * prog(t, T.nachN, 0.5), color: YEL});
  ['0.1', '0.01', '0.001', '0.0001'].forEach((s, i) => {
    const k = prog(t, T.nachN + 0.6 * i, 0.4);
    const p = gp(G4, i + 1.5, NINES[i]);
    linePx(ctx, p, gp(G4, i + 1.5, 1), {color: MINT, alpha: a * k, width: 4});
    label(ctx, [p[0] + (i ? 40 : 0), p[1] + (i ? -10 : 34)], s, {size: 26, color: MINT, alpha: a * k, weight: 800, mono: true});
  });
  label(ctx, gp(G4, 1.5, 0.875), '0.9   0.99   0.999   0.9999', {size: 26, color: SKY, alpha: a * prog(t, T.auch + 1.0, 0.6), weight: 800, mono: true, align: 'left'});
  const eps = lerpN(0.03, 0.0015, prog(t, T.dieser, 2.5));
  tube(ctx, G4, 1, eps, 0, 4.8, {alpha: a * prog(t, T.dieser, 0.5)});
  chip(ctx, [1330, 260], '0.999… = 1', YEL, {alpha: a * prog(t, T.also, 0.5), size: 34});
};

/* ---------- Akt 5: der Klötzestapel (3D) ---------- */
type Box3 = {p: V3; s: V3; col: string; a: number; glow?: number};
const FACES: {n: V3; v: V3[]}[] = [
  {n: [0, 0, 1], v: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]},
  {n: [1, 0, 0], v: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]]},
  {n: [-1, 0, 0], v: [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]]},
  {n: [0, -1, 0], v: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]]},
  {n: [0, 1, 0], v: [[0, 1, 0], [0, 1, 1], [1, 1, 1], [1, 1, 0]]},
];
const SHADE: Record<string, number> = {'0,0,1': 1.0, '1,0,0': 0.72, '-1,0,0': 0.6, '0,-1,0': 0.82, '0,1,0': 0.5};
const drawBoxes = (ctx: Ctx, cam: Cam, boxes: Box3[], edge = true) => {
  const ctr = (b: Box3): V3 => [b.p[0] + b.s[0] / 2, b.p[1] + b.s[1] / 2, b.p[2] + b.s[2] / 2];
  const sorted = boxes.filter((b) => b.a > 0.005).sort((x, y) => cam.depth(ctr(y)) - cam.depth(ctr(x)));
  for (const b of sorted) {
    for (const f of FACES) {
      const c: V3 = [b.p[0] + b.s[0] * (0.5 + f.n[0] * 0.5), b.p[1] + b.s[1] * (0.5 + f.n[1] * 0.5), b.p[2] + b.s[2] * (0.5 + f.n[2] * 0.5)];
      const toCam: V3 = [cam.pos[0] - c[0], cam.pos[1] - c[1], cam.pos[2] - c[2]];
      if (toCam[0] * f.n[0] + toCam[1] * f.n[1] + toCam[2] * f.n[2] <= 0) continue;
      const pts = f.v.map((v) => cam.p([b.p[0] + v[0] * b.s[0], b.p[1] + v[1] * b.s[1], b.p[2] + v[2] * b.s[2]]));
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      const sh = SHADE[f.n.join(',')] ?? 0.6;
      ctx.globalAlpha = b.a;
      ctx.fillStyle = mixHex('#0E1C46', b.col, 0.25 + 0.55 * sh + 0.25 * (b.glow ?? 0));
      ctx.fill();
      if (edge) {
        ctx.strokeStyle = mixHex('#0A1430', b.col, 0.4);
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
    }
  }
  ctx.globalAlpha = 1;
};
// Zustand: Anzahl n und Fortschritt der Verschiebungen (für n = 4 Schritt für Schritt)
const stackBoxes = (n: number, h: number, shift: (j: number) => number, col: string, a: number, glowTop = 0): Box3[] => {
  const out: Box3[] = [];
  for (let k = 1; k <= n; k++) {
    let R = 0;
    for (let j = k; j <= n; j++) R += shift(j) / (2 * j);
    out.push({p: [R - 1, -0.35, (n - k) * h], s: [1, 0.7, h * 0.96], col, a, glow: k === 1 ? glowTop : 0});
  }
  return out;
};
const camAt = (t: number): Cam => {
  const z1 = prog(t, T.mit31 - 0.3, 1.6);
  const z2 = prog(t, T.mit227 - 0.3, 1.6);
  const u = lerpN(lerpN(260, 150, z1), 112, z2);
  const tgx = lerpN(lerpN(0.1, 0.6, z1), 1.0, z2);
  const tgz = lerpN(lerpN(0.55, 1.8, z1), 2.3, z2);
  const ph = -72 - 0.9 * (t - T.stapel);
  return makeCam({th: 16, ph, tg: [tgx, 0, tgz], D: 18, u, cx: 1360, cy: 600});
};
const phaseStack = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reicht - 0.2, 0.6) * (1 - prog(t, T.warum - 0.4, 0.5));
  if (a <= 0.005) return;
  const cam = camAt(t);
  const aS = a * prog(t, T.stapel, 0.6);
  // Tisch
  drawBoxes(ctx, cam, [{p: [-5, -0.9, -0.5], s: [5, 1.8, 0.5], col: MIST, a: aS * 0.9}]);
  const z1 = prog(t, T.mit31 - 0.3, 1.0);
  const z2 = prog(t, T.mit227 - 0.3, 1.0);
  const sh = [T.oberste + 0.6, T.viertel + 0.5, T.sechstel + 0.5, T.ganze + 1.0];
  const s4 = (j: number) => prog(t, sh[j - 1], 1.0);
  const boxes: Box3[] = [
    ...stackBoxes(4, 0.25, s4, SKY, aS * (1 - z1), bump(t, T.schon + 0.4, 2.2)),
    ...stackBoxes(31, 0.12, () => 1, SKY, aS * z1 * (1 - z2)),
    ...stackBoxes(227, 0.02, () => 1, SKY, aS * z2),
  ];
  drawBoxes(ctx, cam, boxes, z2 < 0.5);
  // Tischkante und Überhang
  const n = z2 > 0.5 ? 227 : z1 > 0.5 ? 31 : 4;
  const hgt = n === 4 ? 1.0 : n === 31 ? 3.72 : 4.54;
  const edgeA = aS * prog(t, T.ganze, 0.6);
  const e0 = cam.p([0, -0.36, 0]);
  const e1 = cam.p([0, -0.36, hgt + 0.3]);
  linePx(ctx, e0, e1, {color: YEL, alpha: edgeA, width: 3, dash: [10, 8]});
  label(ctx, [e1[0], e1[1] - 24], 'table edge', {size: 24, color: YEL, alpha: edgeA, weight: 800});
  const R = n === 4 ? (() => {
    let r = 0;
    for (let j = 1; j <= 4; j++) r += s4(j) / (2 * j);
    return r;
  })() : rightEnd(n, 1);
  const top = (n - 1) * (n === 4 ? 0.25 : n === 31 ? 0.12 : 0.02) + 0.05;
  const m0 = cam.p([0, -0.36, top]);
  const m1 = cam.p([R, -0.36, top]);
  linePx(ctx, m0, m1, {color: MINT, alpha: aS * prog(t, T.oberste, 0.5), width: 5});
  label(ctx, [m1[0] + 16, m1[1] - 4], `overhang ${fmt(R, 3)}`, {size: 28, color: MINT, alpha: aS * prog(t, T.oberste, 0.5), weight: 800, mono: true, align: 'left'});
  // Teilüberhänge bei 4 Klötzen
  const aParts = aS * (1 - z1);
  ['½', '¼', '⅙', '⅛'].forEach((s, i) => {
    const k = s4(i + 1);
    if (k < 0.3) return;
    const z = (3 - i) * 0.25 + 0.12;
    const p = cam.p([rightEnd(4, i + 1) - 0.05, -0.36, z]);
    label(ctx, [p[0] - 14, p[1]], s, {size: 26, color: CHALK, alpha: aParts * k, weight: 800, align: 'right'});
  });
  label(ctx, [1360, 930], n === 4 ? '4 blocks: 25/24 > 1' : n === 31 ? '31 blocks: overhang over 2' : '227 blocks: overhang over 3', {size: 34, color: YEL, alpha: aS * prog(t, T.schon, 0.6), weight: 800});
  label(ctx, [1360, 990], 'overhang = ½ (1 + ½ + ⅓ + … + 1/n)', {size: 26, color: MINT, alpha: aS * prog(t, T.ganze, 0.6), weight: 700, mono: true});
  chip(ctx, [1360, 200], 'as far as you like', YEL, {alpha: aS * prog(t, T.genug, 0.5), size: 32});
};

/* ---------- Akt 6: Oresmes Gruppen ---------- */
const G6: GF = {o: [960, 900], ux: 52, uy: 520};
const phaseOresme = (ctx: Ctx, t: number) => {
  const a = prog(t, T.warum - 0.2, 0.6) * (1 - prog(t, T.schluss + 0.6, 0.6) * 0.55);
  if (a <= 0.005) return;
  axesN(ctx, G6, 16.8, [0, 1.1], {alpha: a, nt: [1, 2, 4, 8, 16], yt: [{v: 1, s: '1'}, {v: 0.5, s: '½'}]});
  const vals = Array.from({length: 16}, (_, i) => 1 / (i + 1));
  barsN(ctx, G6, vals, {alpha: a, color: SKY, w: 0.7, show: prog(t, T.warum, 1.6) * 16});
  const ats = [T.drittel, T.fuenftel, T.fuenftel + 2.0];
  GROUPS.forEach(([lo, hi], i) => {
    const k = prog(t, ats[i], 0.6);
    if (k <= 0.01) return;
    const p0 = gp(G6, lo - 0.45, [0.42, 0.28, 0.18][i]);
    const p1 = gp(G6, hi + 0.45, -0.02);
    ctx.globalAlpha = a * k;
    ctx.strokeStyle = LAV;
    ctx.lineWidth = 3;
    ctx.setLineDash([9, 7]);
    ctx.beginPath();
    ctx.roundRect(p0[0], p0[1], p1[0] - p0[0], p1[1] - p0[1], 10);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    label(ctx, [(p0[0] + p1[0]) / 2, p0[1] - 26], `≥ ½  (${fmt(H(hi) - H(lo - 1), 3)})`, {size: 24, color: LAV, alpha: a * k, weight: 800, mono: true});
  });
  label(ctx, gp(G6, 12, 0.95), 'and so on: infinitely many halves', {size: 28, color: YEL, alpha: a * prog(t, T.unendl, 0.6), weight: 800});
  chip(ctx, [1330, 230], 'summands → 0, and yet divergent', KOR, {alpha: a * prog(t, T.harm, 0.5), size: 30});
  void life2;
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseSums(ctx, t);
  phaseGeo(ctx, t);
  phaseTrap(ctx, t);
  phaseNines(ctx, t);
  phaseStack(ctx, t);
  phaseOresme(ctx, t);
};
