// GW-V6: Es muss eine Stelle geben. Die drei Prüfungen der Stetigkeit (Loch, Sprung, versetzter Punkt, stetig),
// 1/x ist stetig, das Wanderer-Rätsel als Zwischenwertsatz, Sprung und Lücke bei √2 als Gegenbeispiele, Halbieren.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, prog} from '../ds/motion';
import {chip} from '../igr/kitGroup';
import {dotPx} from '../ilg/kitLogic';
import {arrowPx, check, cross, label, linePx, XY} from '../img/kitSet';
import {axes, CHALK, deltaBand, fgraph, GF, gfAt, gp, hline, hole, KOR, lens, LAV, lerpN, MINT, MIST, point, pxPath, SKY, YEL} from '../igw/kitLimits';
import {BIS, CLOCK, D, DI, MO, p3, UX} from './math';
import {T} from './timeline';

export const C1: XY = [1380, 580];

/* ---------- Akt 1: drei Prüfungen ---------- */
const CELLS: XY[] = [
  [1140, 380],
  [1620, 380],
  [1140, 770],
  [1620, 770],
];
const GC = (i: number): GF => ({o: [CELLS[i][0] - 150, CELLS[i][1] + 130], ux: 150, uy: 62});
const lin = (x: number) => x + 1;
const phaseChecks = (ctx: Ctx, t: number) => {
  const a = prog(t, T.eine - 0.2, 0.6) * (1 - prog(t, T.oft - 0.3, 0.5));
  if (a <= 0.005) return;
  const at = [T.loch, T.sprung, T.versetzt, T.alle];
  const names = ['Loch', 'Sprung', 'versetzter Punkt', 'stetig'];
  // Ergebnis der drei Prüfungen je Bild: 1 bestanden, 0 nicht, −1 nicht mehr geprüft
  const res = [
    [0, -1, -1],
    [1, 0, -1],
    [1, 1, 0],
    [1, 1, 1],
  ];
  CELLS.forEach((c, i) => {
    const G = GC(i);
    const ai = a * prog(t, at[i] - 0.3, 0.5);
    if (ai <= 0.005) return;
    axes(ctx, G, [-0.25, 2.2], [-0.15, 4.4], {alpha: ai, xt: [{v: 1, s: 'a'}], yt: [], size: 20, xName: ''});
    if (i === 1) {
      fgraph(ctx, G, lin, -0.2, 0.995, {alpha: ai, width: 4});
      fgraph(ctx, G, (x) => x + 2, 1.0, 2.1, {alpha: ai, width: 4});
      hole(ctx, gp(G, 1, 2), {alpha: ai, r: 8, color: SKY});
      point(ctx, gp(G, 1, 3), {alpha: ai, r: 8, color: SKY});
    } else {
      fgraph(ctx, G, lin, -0.2, 2.1, {alpha: ai, width: 4, skip: (x) => Math.abs(x - 1) < 0.004});
      if (i === 3) point(ctx, gp(G, 1, 2), {alpha: ai, r: 9, color: YEL, glow: bump(t, T.alle + 0.6, 1.4)});
      else hole(ctx, gp(G, 1, 2), {alpha: ai, r: 8});
      if (i === 2) point(ctx, gp(G, 1, 3.8), {alpha: ai, r: 9, color: KOR});
    }
    label(ctx, [c[0], c[1] - 160], names[i], {size: 26, color: i === 3 ? MINT : CHALK, alpha: ai, weight: 800});
    // Prüfliste
    res[i].forEach((r, j) => {
      const p: XY = [c[0] - 85 + 85 * j, c[1] + 194];
      label(ctx, [p[0] - 6, p[1] - 2], String(j + 1), {size: 20, color: MIST, alpha: ai * 0.8, weight: 700, mono: true});
      const k = ai * prog(t, at[i] + 0.4 + 0.25 * j, 0.4);
      if (r === 1) check(ctx, [p[0] + 24, p[1]], 24, MINT, k);
      if (r === 0) cross(ctx, [p[0] + 24, p[1]], 20, KOR, k);
    });
  });
};

/* ---------- Akt 2: 1/x ---------- */
const G2 = gfAt([1380, 590], 0, 0, 300, 75);
const phaseInv = (ctx: Ctx, t: number) => {
  const a = prog(t, T.oft - 0.1, 0.6) * (1 - prog(t, T.warum - 0.3, 0.5));
  if (a <= 0.005) return;
  const aN = a * prog(t, T.nullG, 0.6);
  deltaBand(ctx, G2, 0, 0.05, -5.6, 5.6, {alpha: aN, color: MIST, fill: 0.25});
  label(ctx, gp(G2, 0.08, -3.4), 'x = 0 gehört nicht dazu', {size: 24, color: MIST, alpha: aN, weight: 800, align: 'left'});
  axes(ctx, G2, [-1.6, 1.62], [-5.6, 5.7], {alpha: a, xt: [-1, 1], yt: [], size: 20});
  fgraph(ctx, G2, (x) => 1 / x, -1.6, -0.17, {alpha: a, draw: prog(t, T.einsx, 1.2)});
  fgraph(ctx, G2, (x) => 1 / x, 0.17, 1.6, {alpha: a, draw: prog(t, T.einsx + 0.6, 1.2)});
  // wandernder Punkt mit drei Häkchen
  const k = prog(t, T.jeder, 4.0);
  const aP = a * prog(t, T.jeder, 0.4);
  const x = k < 0.5 ? lerpN(1.5, 0.25, k * 2) : lerpN(-0.25, -1.5, (k - 0.5) * 2);
  const p = gp(G2, x, 1 / x);
  point(ctx, p, {alpha: aP, r: 10, color: YEL});
  [0, 1, 2].forEach((j) => check(ctx, [p[0] + (x > 0 ? 40 : -100) + 30 * j, p[1] - 30], 20, MINT, aP));
  const aC = a * prog(t, T.oft, 0.5);
  chip(ctx, [1640, 200], 'ohne Absetzen zeichnen', CHALK, {alpha: aC, size: 28});
  const st = prog(t, T.einsx + 2.4, 0.5);
  if (st > 0.01) linePx(ctx, [1640 - 175, 215], [1640 - 175 + 350 * st, 185], {color: KOR, alpha: aC, width: 5});
  chip(ctx, [1380, 960], 'stetig: Stelle für Stelle', MINT, {alpha: a * prog(t, T.stelle, 0.5), size: 28});
};

/* ---------- Akt 3: der Wanderer ---------- */
const path = (s: number): XY => [960 + 860 * s, 410 - 200 * s + 22 * Math.sin(2.6 * Math.PI * s) * (1 - s)];
const GW: GF = {o: [990, 960], ux: 70, uy: 390}; // x = Stunden seit 6 Uhr, y = Ort 0 … 1
const GDf: GF = {o: [990, 765], ux: 70, uy: 190}; // Differenz −1 … 1
const phaseHiker = (ctx: Ctx, t: number) => {
  const a = prog(t, T.warum - 0.1, 0.6) * (1 - prog(t, T.beide - 0.3, 0.5));
  if (a <= 0.005) return;
  // Berg
  const mt: XY[] = Array.from({length: 81}, (_, i) => path(i / 80));
  ctx.globalAlpha = a * 0.16;
  ctx.fillStyle = MIST;
  ctx.beginPath();
  ctx.moveTo(930, 440);
  mt.forEach((p) => ctx.lineTo(p[0], p[1]));
  ctx.lineTo(1860, 440);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
  pxPath(ctx, mt, {alpha: a * 0.9, color: CHALK, width: 3});
  label(ctx, [950, 465], 'Tal', {size: 22, color: MIST, alpha: a, weight: 700});
  label(ctx, [1820, 175], 'Gipfel', {size: 22, color: MIST, alpha: a, weight: 700});
  // Uhr und Wanderer
  const uMo = prog(t, T.wand + 0.6, 5.0);
  const uDi = prog(t, T.dienstag + 0.4, 4.0);
  const uBo = prog(t, T.zeichne + 0.3, 8.5);
  const both = prog(t, T.zeichne, 0.4);
  const u = both > 0.5 ? uBo : t < T.dienstag ? uMo : uDi;
  const h = 6 + 12 * u;
  label(ctx, [1100, 200], `${Math.floor(h)}:${String(Math.floor((h % 1) * 60)).padStart(2, '0')} Uhr`, {size: 30, color: CHALK, alpha: a * prog(t, T.wand, 0.5), weight: 800, mono: true});
  const aMo = a * prog(t, T.wand + 0.3, 0.4) * (both > 0.5 ? 1 : 1 - prog(t, T.dienstag, 0.4));
  const aDi = a * prog(t, T.dienstag, 0.4);
  dotPx(ctx, path(MO(both > 0.5 ? uBo : uMo)), 12, SKY, aMo);
  dotPx(ctx, path(DI(both > 0.5 ? uBo : uDi)), 12, LAV, aDi);
  label(ctx, [1100, 250], 'Montag', {size: 24, color: SKY, alpha: aMo, weight: 800, align: 'right'});
  label(ctx, [1120, 250], 'Dienstag', {size: 24, color: LAV, alpha: aDi, weight: 800, align: 'left'});
  // Diagramm: Ort über Uhrzeit
  const aG = a * prog(t, T.zeichne, 0.5);
  const dq = prog(t, T.hier, 0.8);
  axes(ctx, GW, [0, 12.6], [0, 1.1], {alpha: aG * (1 - dq), xt: [{v: 0, s: '6'}, {v: 6, s: '12'}, {v: 12, s: '18'}], yt: [{v: 0, s: 'Tal'}, {v: 1, s: 'Gipfel'}], xName: 'Uhr', size: 20});
  fgraph(ctx, GW, (x) => MO(x / 12), 0, 12, {alpha: aG * (1 - dq), color: SKY, width: 4, draw: uBo, N: 300});
  fgraph(ctx, GW, (x) => DI(x / 12), 0, 12, {alpha: aG * (1 - dq), color: LAV, width: 4, draw: uBo, N: 300});
  const hit = uBo >= UX ? 1 : 0;
  const aX = a * hit * prog(t, T.zeichne + 0.3 + 8.5 * UX, 0.4);
  const fl = bump(t, T.zeichne + 0.3 + 8.5 * UX, 1.8);
  point(ctx, gp(GW, 12 * UX, MO(UX)), {alpha: aX * (1 - dq), r: 11, color: YEL, glow: fl});
  point(ctx, path(MO(UX)), {alpha: aX, r: 13, color: YEL, glow: fl});
  linePx(ctx, gp(GW, 12 * UX, 0), gp(GW, 12 * UX, MO(UX)), {color: YEL, alpha: aX * 0.7 * (1 - dq), width: 2, dash: [6, 6]});
  label(ctx, [gp(GW, 12 * UX, 0)[0], gp(GW, 0, 0)[1] + 52], CLOCK, {size: 26, color: YEL, alpha: aX * (1 - dq), weight: 800, mono: true});
  label(ctx, [path(MO(UX))[0], path(MO(UX))[1] - 36], `${CLOCK} Uhr`, {size: 24, color: YEL, alpha: aX, weight: 800, mono: true});
  // Differenz
  const aD = a * dq;
  axes(ctx, GDf, [0, 12.6], [-1.1, 1.15], {alpha: aD, xt: [{v: 6, s: '12'}, {v: 12, s: '18'}], yt: [1, -1], xName: 'Uhr', size: 20});
  fgraph(ctx, GDf, (x) => D(x / 12), 0, 12, {alpha: aD, color: MINT, width: 4.5, N: 300, draw: prog(t, T.hier + 0.2, 1.4)});
  point(ctx, gp(GDf, 12 * UX, 0), {alpha: aD * prog(t, T.hier + 1.2, 0.4), r: 11, color: YEL, glow: bump(t, T.hier + 1.4, 1.6)});
  label(ctx, gp(GDf, 3.6, 0.72), 'Montag − Dienstag', {size: 24, color: MINT, alpha: aD, weight: 800, mono: true});
};

/* ---------- Akt 4: Voraussetzungen ---------- */
const GL = gfAt([1130, 640], 0, 0, 190, 150);
const GR = gfAt([1650, 640], 1.5, 0, 380, 150);
const phaseNeed = (ctx: Ctx, t: number) => {
  const a = prog(t, T.beide - 0.1, 0.6) * (1 - prog(t, T.nur - 0.3, 0.5));
  if (a <= 0.005) return;
  // links: Sprung über die 0
  const aL = a * prog(t, T.mitSprung, 0.5);
  axes(ctx, GL, [-1.15, 1.2], [-1.5, 1.6], {alpha: aL, xt: [], yt: [1, -1], size: 20});
  fgraph(ctx, GL, () => -1, -1.1, -0.004, {alpha: aL});
  fgraph(ctx, GL, () => 1, 0, 1.1, {alpha: aL});
  hole(ctx, gp(GL, 0, -1), {alpha: aL, r: 8, color: SKY});
  point(ctx, gp(GL, 0, 1), {alpha: aL, r: 8, color: SKY});
  arrowPx(ctx, gp(GL, -0.12, -0.85), gp(GL, -0.12, 0.85), {color: KOR, alpha: aL * prog(t, T.mitSprung + 1.0, 0.5), width: 4, head: 16, bend: -40, draw: prog(t, T.mitSprung + 1.0, 0.8)});
  label(ctx, gp(GL, 0.55, -0.35), 'überspringt 0', {size: 24, color: KOR, alpha: aL * prog(t, T.mitSprung + 1.4, 0.5), weight: 800});
  label(ctx, [GL.o[0], 230], 'ohne Stetigkeit', {size: 26, color: CHALK, alpha: aL, weight: 800});
  // rechts: x² − 2 auf ℚ
  const aR = a * prog(t, T.rat, 0.5);
  axes(ctx, GR, [0.95, 2.05], [-1.3, 2.3], {alpha: aR, xAt: 1, xt: [{v: 1, s: '1'}, {v: 2, s: '2'}], yt: [], size: 20});
  const fill = prog(t, T.voll + 0.4, 1.0);
  const pts = Array.from({length: 65}, (_, i) => 1 + i / 64);
  pts.forEach((x) => dotPx(ctx, gp(GR, x, x * x - 2), 4.2, SKY, aR * (1 - fill) * prog(t, T.rat + 0.4, 0.6)));
  fgraph(ctx, GR, (x) => x * x - 2, 1, 2, {alpha: aR * fill});
  const s2: XY = gp(GR, Math.SQRT2, 0);
  const aH = aR * prog(t, T.faellt, 0.5);
  ctx.globalAlpha = aH * (1 - fill);
  ctx.strokeStyle = KOR;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(s2[0], s2[1], 18, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
  label(ctx, [s2[0], s2[1] + 46], '√2 ∉ ℚ', {size: 26, color: KOR, alpha: aH * (1 - fill), weight: 800, mono: true});
  point(ctx, s2, {alpha: aR * fill, r: 10, color: YEL, glow: bump(t, T.voll + 1.0, 1.6)});
  label(ctx, [s2[0], s2[1] + 46], '√2', {size: 26, color: YEL, alpha: aR * fill, weight: 800, mono: true});
  label(ctx, [GR.o[0] + 1.5 * 380, 230], 'ohne die reellen Zahlen', {size: 26, color: CHALK, alpha: aR, weight: 800});
  label(ctx, gp(GR, 1.75, 1.6), 'x² − 2', {size: 26, color: SKY, alpha: aR, weight: 800, mono: true});
};

/* ---------- Akt 5: Halbieren ---------- */
const G5 = gfAt([1380, 600], 0.5, 0, 800, 230);
const phaseBisect = (ctx: Ctx, t: number) => {
  const a = prog(t, T.nur - 0.1, 0.6) * (1 - prog(t, T.schluss + 0.4, 0.6) * 0.6);
  if (a <= 0.005) return;
  axes(ctx, G5, [-0.05, 1.08], [-1.15, 1.3], {alpha: a, xt: [{v: 0.5, s: '0,5'}, {v: 1, s: '1'}], yt: [1, -1]});
  fgraph(ctx, G5, p3, 0, 1.05, {alpha: a, draw: prog(t, T.poly, 1.2)});
  label(ctx, gp(G5, 0.93, 1.12), 'x³ + x − 1', {size: 28, color: SKY, alpha: a * prog(t, T.poly, 0.5), weight: 800, mono: true});
  // Schrittzeiten: 1 und 2 mit der Stimme, dann zügig
  const when = (k: number) => (k === 0 ? T.mitte + 0.6 : k === 1 ? T.b075 + 0.6 : T.jedS + 0.5 + 0.45 * (k - 2));
  let k = -1;
  for (let j = 0; j < 10; j++) if (t >= when(j)) k = j;
  const aI = a * prog(t, T.poly + 1.0, 0.5);
  const cur = k < 0 ? {a: 0, b: 1} : {a: BIS[k + 1].a, b: BIS[k + 1].b};
  const kk = k < 0 ? 0 : clamp((t - when(k)) / 0.35);
  const prev = k < 0 ? {a: 0, b: 1} : {a: BIS[k].a, b: BIS[k].b};
  const ia = lerpN(prev.a, cur.a, kk);
  const ib = lerpN(prev.b, cur.b, kk);
  deltaBand(ctx, G5, (ia + ib) / 2, (ib - ia) / 2, -1.1, 1.1, {alpha: aI, color: MINT, fill: 0.14});
  hline(ctx, G5, 0, ia, ib, {alpha: aI, color: MINT, width: 6, dash: [1, 0]});
  point(ctx, gp(G5, 0, -1), {alpha: aI, r: 9, color: KOR});
  point(ctx, gp(G5, 1, 1), {alpha: aI, r: 9, color: MINT});
  // Mittelpunkte mit Vorzeichen (die ersten vier)
  for (let j = 0; j <= Math.min(k, 3); j++) {
    const {m, v} = BIS[j];
    const c = v < 0 ? KOR : MINT;
    const aj = a * prog(t, when(j) - 0.4, 0.4);
    point(ctx, gp(G5, m, v), {alpha: aj, r: 8, color: c});
    linePx(ctx, gp(G5, m, 0), gp(G5, m, v), {color: c, alpha: aj * 0.6, width: 2, dash: [5, 5]});
    if (j < 2) label(ctx, [gp(G5, m, 0)[0], gp(G5, m, 0)[1] + (v < 0 ? -30 : 34)], v < 0 ? '−' : '+', {size: 34, color: c, alpha: aj, weight: 800, mono: true});
  }
  const nS = Math.max(0, k + 1);
  label(ctx, [1380, 990], `Schritt ${nS}: Breite 1/${2 ** nS}`, {size: 28, color: MINT, alpha: aI * prog(t, T.mitte, 0.5), weight: 800, mono: true});
  // Lupe auf die Nullstelle
  const aL = a * prog(t, T.jedS + 1.0, 0.6);
  const zc: XY = [1650, 330];
  const GZ = gfAt(zc, 0.6823, 0, 800 * 24, 230 * 24);
  lens(ctx, zc, 140, {alpha: aL, from: gp(G5, 0.6823, 0)}, () => {
    deltaBand(ctx, GZ, (ia + ib) / 2, (ib - ia) / 2, -0.2, 0.2, {alpha: 1, color: MINT, fill: 0.18});
    linePx(ctx, gp(GZ, 0.67, 0), gp(GZ, 0.7, 0), {color: MIST, alpha: 0.8, width: 2});
    fgraph(ctx, GZ, p3, 0.67, 0.695, {alpha: 1, width: 4, N: 60});
  });
  label(ctx, [zc[0], zc[1] + 175], '×24', {size: 24, color: CHALK, alpha: aL, weight: 800, mono: true});
  const aE = a * prog(t, T.zehn + 1.8, 0.5);
  point(ctx, gp(G5, 0.6823, 0), {alpha: aE, r: 10, color: YEL, glow: bump(t, T.zehn + 2.0, 1.6)});
  label(ctx, [gp(G5, 0.6823, 0)[0] + 20, gp(G5, 0.6823, 0)[1] + 48], 'ξ ≈ 0,682', {size: 30, color: YEL, alpha: aE, weight: 800, mono: true, align: 'left'});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseChecks(ctx, t);
  phaseInv(ctx, t);
  phaseHiker(ctx, t);
  phaseNeed(ctx, t);
  phaseBisect(ctx, t);
};
