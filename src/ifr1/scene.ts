// FR-V1: Irgendwann für immer. Rückblick auf das ε-Spiel, „immer näher“ an −1 ohne Konvergenz, die Folge
// 0, 1, 0, ½, 0, ⅓, … konvergiert und trifft die 0, das Endstück entscheidet (wilde erste Glieder, Schranke), N finden
// über die Abstandsfolge 5/(n + 3) und die großzügige Abschätzung 5/n.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {check, label, linePx, XY} from '../img/kitSet';
import {chip} from '../igr/kitGroup';
import {roleChip} from '../ilg/kitLogic';
import {axesN, CHALK, dots, GF, gp, hline, KOR, LAV, lerpN, life2, MINT, MIST, SKY, tube, vline, withClip, YEL} from '../ifr/kitSeries';
import {graph} from '../ikz/kitComplex';
import {a4, CV, d4, DIST, inv, K, NC1, NC2, NEST, NEXACT, range, WILD} from './math';
import {T} from './timeline';

export const C1: XY = [1330, 560];
const CLIP: [number, number, number, number] = [880, 150, 1870, 1010];

/* ---------- Akt 0 und 1: Rückblick, „immer näher“ an −1 ---------- */
const G1: GF = {o: [930, 560], ux: 42, uy: 300};
const phaseOne = (ctx: Ctx, t: number) => {
  const a = prog(t, T.aus - 0.2, 0.7) * (1 - prog(t, T.zweite - 0.4, 0.5));
  if (a <= 0.005) return;
  axesN(ctx, G1, 21, [-1.4, 1.2], {alpha: a, nt: [5, 10, 15, 20], yt: [{v: 1, s: '1'}, {v: 0, s: '0'}, {v: -1, s: '−1'}]});
  const vals = inv.slice(0, 20);
  // Rückblick: Schlauch um 0, ε 0,3 → 0,1, N 4 → 11
  const aR = a * life2(t, T.aus + 0.6, T.erste, 0.5, 0.5);
  const eps = lerpN(0.3, 0.1, prog(t, T.gewinnst, 1.2));
  const N = lerpN(4, 11, prog(t, T.gewinnst + 0.3, 1.2));
  tube(ctx, G1, 0, eps, 0, 20.6, {alpha: aR});
  vline(ctx, G1, N - 0.5, -0.5, 1.1, {alpha: aR, color: YEL, width: 3});
  label(ctx, gp(G1, N - 0.5, 1.17), `N = ${Math.round(N)}`, {size: 26, color: YEL, alpha: aR, weight: 800, mono: true});
  label(ctx, [gp(G1, 20.6, 0)[0], gp(G1, 0, eps)[1] - 22], `ε = ${eps > 0.2 ? '0,3' : '0,1'}`, {size: 26, color: MINT, alpha: aR * (Math.abs(eps - 0.2) > 0.08 ? 1 : 0), weight: 800, align: 'right'});
  roleChip(ctx, [1180, 980], 'gegner', {alpha: aR, active: 1, text: 'Gegner: ε'});
  roleChip(ctx, [1480, 980], 'du', {alpha: aR, active: 1, text: 'du: N'});
  // Punkte
  dots(ctx, G1, vals, {alpha: a, color: (n) => (aR > 0.3 && n >= N - 0.5 ? MINT : SKY)});
  // Grenzwertlinie 0 (gelb), dann −1 (koralle)
  hline(ctx, G1, 0, 0, 20.8, {alpha: a * prog(t, T.einsN, 0.6) * (1 - 0.6 * prog(t, T.aberAuch, 0.6)), color: YEL});
  const aM = a * prog(t, T.aberAuch, 0.6);
  hline(ctx, G1, -1, 0, 20.8, {alpha: aM, color: KOR, width: 3});
  label(ctx, gp(G1, 17.5, -1.22), 'Grenzwert −1?', {size: 28, color: KOR, alpha: aM, weight: 800});
  // Abstände zur −1
  const aD = a * prog(t, T.abstand, 0.5);
  vals.forEach((v, i) => {
    const k = prog(t, T.abstand + 0.25 * i, 0.4);
    if (k <= 0.01) return;
    const n = i + 1;
    linePx(ctx, gp(G1, n, v), gp(G1, n, v - (v + 1) * k), {color: MINT, alpha: aD * 0.9, width: 3});
  });
  label(ctx, gp(G1, 14, 0.62), `Abstand zu −1: ${DIST.map((d) => d.toFixed(2).replace('.', ',').replace(/0+$/, '').replace(/,$/, '')).join('; ')}; …`, {size: 26, color: MINT, alpha: aD * prog(t, T.abstand + 1.0, 0.6), weight: 800});
  // nie unter 1: lavendelfarbene Linie bei 0 (Abstand 1 zur −1)
  const aL = a * prog(t, T.schrumpft + 1.6, 0.6);
  hline(ctx, G1, 0, 0, 20.8, {alpha: aL, color: LAV, width: 3});
  label(ctx, gp(G1, 17.2, 0.18), 'Abstand 1', {size: 26, color: LAV, alpha: aL, weight: 800});
  // Schlauch ½ um −1: leer
  const aT = a * prog(t, T.inEinen, 0.8);
  tube(ctx, G1, -1, 0.5 * prog(t, T.inEinen, 1.0), 0, 20.6, {alpha: aT, color: MINT});
  label(ctx, gp(G1, 5, -1.3), 'kein Glied im Schlauch', {size: 26, color: MINT, alpha: aT * prog(t, T.inEinen + 1.4, 0.5), weight: 800});
  chip(ctx, [1370, 220], 'immer näher ≠ beliebig nah', YEL, {alpha: a * prog(t, T.immerN, 0.5), size: 30});
};

/* ---------- Akt 2: 0, 1, 0, ½, 0, ⅓, … ---------- */
const G2: GF = {o: [930, 700], ux: 28, uy: 420};
const phaseTwo = (ctx: Ctx, t: number) => {
  const a = prog(t, T.zweite - 0.2, 0.6) * (1 - prog(t, T.ende - 0.4, 0.5));
  if (a <= 0.005) return;
  axesN(ctx, G2, 31, [-0.3, 1.15], {alpha: a, nt: [NC1, 10, NC2, 30], yt: [{v: 1, s: '1'}, {v: 0, s: '0'}]});
  hline(ctx, G2, 0, 0, 31, {alpha: a * 0.7, color: YEL});
  const show = prog(t, T.schau, 2.6) * 30;
  const hit = bump(t, T.springt + 1.4, 2.0);
  // Schläuche: ε = 0,3 (N = 7), dann ε = 0,1 (N = 21)
  const k1 = life2(t, T.trotz, T.trotz + 3.4, 0.6, 0.5);
  const k2 = prog(t, T.trotz + 3.0, 0.8);
  tube(ctx, G2, 0, 0.3, 0, 30.6, {alpha: a * k1});
  tube(ctx, G2, 0, 0.1, 0, 30.6, {alpha: a * k2});
  const N = k2 > 0.5 ? NC2 : NC1;
  const aN = a * Math.max(k1, k2);
  vline(ctx, G2, N - 0.5, -0.2, 1.05, {alpha: aN, color: YEL});
  label(ctx, gp(G2, N - 0.5, 1.1), `N = ${N}`, {size: 26, color: YEL, alpha: aN, weight: 800, mono: true});
  check(ctx, gp(G2, 29, 0.75), 26, MINT, aN * prog(t, (k2 > 0.5 ? T.trotz + 3.6 : T.trotz + 0.8), 0.5));
  label(ctx, gp(G2, 25.6, 0.75), `ε = ${k2 > 0.5 ? '0,1' : '0,3'}`, {size: 26, color: MINT, alpha: aN, weight: 800});
  dots(ctx, G2, CV, {alpha: a, show, color: (n, v) => (v === 0 ? YEL : aN > 0.3 && n >= N ? MINT : SKY), glow: (n) => (CV[n - 1] === 0 ? hit : 0), r: 7.5});
  // zwei durchgestrichene Vorstellungen
  const aC = a * prog(t, T.konv, 0.5);
  const st = prog(t, T.konv + 0.9, 0.5);
  [['kommt immer näher', 1170], ['erreicht ihn nie', 1580]].forEach(([s, x], i) => {
    chip(ctx, [x as number, 230], s as string, CHALK, {alpha: aC, size: 28});
    const k = prog(t, T.konv + 0.9 + 0.4 * i, 0.5);
    linePx(ctx, [(x as number) - 140, 246], [(x as number) - 140 + 280 * k, 214], {color: KOR, alpha: aC * (k > 0.01 ? 1 : 0), width: 5});
  });
  void st;
};

/* ---------- Akt 3: das Endstück ---------- */
const phaseTail = (ctx: Ctx, t: number) => {
  const a = prog(t, T.ende - 0.2, 0.6) * (1 - prog(t, T.wie - 0.4, 0.5));
  if (a <= 0.005) return;
  const z = prog(t, T.ersetze + 0.2, 1.4);
  const G: GF = {o: [930, 590], ux: 21, uy: lerpN(300, 52, z)};
  withClip(ctx, CLIP, () => {
    axesN(ctx, G, 41, [-7.4, 8], {alpha: a, nt: [10, 20, 30, 40], yt: z > 0.5 ? [{v: 5, s: '5'}, {v: -5, s: '−5'}] : [{v: 1, s: '1'}]});
    const vals = inv.map((v, i) => (i < WILD.length ? lerpN(v, WILD[i], z) : v));
    const N = 10;
    const aN = a * prog(t, T.amGw + 0.3, 0.6);
    tube(ctx, G, 0, 0.9, N - 0.5, 40.6, {alpha: aN});
    vline(ctx, G, N - 0.5, -2, 2.4, {alpha: aN, color: YEL});
    label(ctx, gp(G, N - 0.5, 2.9), 'N', {size: 30, color: YEL, alpha: aN, weight: 800, italic: true});
    dots(ctx, G, vals, {alpha: a, color: (n) => (n <= WILD.length ? (z > 0.3 ? KOR : SKY) : aN > 0.3 ? MINT : SKY)});
    label(ctx, gp(G, 9, 8.2), 'die ersten tausend Glieder', {size: 26, color: KOR, alpha: a * prog(t, T.ersetze + 1.0, 0.5), weight: 800});
    // Schranke
    const aB = a * prog(t, T.abEinem + 1.2, 0.6);
    hline(ctx, G, K, 0, 40.8, {alpha: aB, color: LAV, width: 3});
    hline(ctx, G, -K, 0, 40.8, {alpha: aB, color: LAV, width: 3});
    label(ctx, gp(G, 33, K + 0.55), 'Schranke 7,5', {size: 26, color: LAV, alpha: aB, weight: 800});
    label(ctx, gp(G, 33, -K + 0.55), '−7,5', {size: 26, color: LAV, alpha: aB, weight: 800});
  });
  chip(ctx, [1560, 470], 'nur das Endstück zählt', YEL, {alpha: a * prog(t, T.eig, 0.5), size: 30});
};

/* ---------- Akt 4: N finden ---------- */
const GA: GF = {o: [930, 470], ux: 14, uy: 150};
const GB: GF = {o: [930, 960], ux: 14, uy: 700};
const phaseFind = (ctx: Ctx, t: number) => {
  const a = prog(t, T.wie - 0.2, 0.6) * (1 - prog(t, T.schluss + 0.6, 0.6) * 0.55);
  if (a <= 0.005) return;
  const ns = range(1, 60);
  // oben: die Folge
  axesN(ctx, GA, 62, [0, 2.3], {alpha: a, nt: [20, 40, 60], yt: [{v: 2, s: '2'}, {v: 1, s: '1'}]});
  const aF = a * prog(t, T.nimm, 0.6);
  hline(ctx, GA, 2, 0, 62, {alpha: aF, color: YEL});
  dots(ctx, GA, ns.map(a4), {alpha: aF, r: 5.5, show: prog(t, T.nimm, 2.0) * 60});
  label(ctx, gp(GA, 40, 1.25), 'aₙ = (2n + 1)/(n + 3)', {size: 28, color: SKY, alpha: aF, weight: 800, mono: true});
  // unten: Abstandsfolge
  const aD = a * prog(t, T.ihr, 0.6);
  withClip(ctx, [880, 540, 1870, 1010], () => {
    axesN(ctx, GB, 62, [0, 0.55], {alpha: aD, nt: [20, 40, 60], yt: [{v: 0.1, s: 'ε'}, {v: 0.5, s: '0,5'}]});
    const k5 = prog(t, T.fuenf, 1.0);
    graph(ctx, GB, (n) => 5 / n, 8, 62, {alpha: aD * k5, color: LAV, width: 3.5, draw: k5});
    dots(ctx, GB, ns.map(d4), {alpha: aD, r: 5, color: (n) => (n >= NEXACT && prog(t, T.dasIst + 1.4, 0.5) > 0.5 ? MINT : MINT), show: prog(t, T.ihr, 2.0) * 60});
    const aE = aD * prog(t, T.dasIst + 0.8, 0.6);
    hline(ctx, GB, 0.1, 0, 62, {alpha: aE, color: CHALK, width: 3, dash: [10, 7]});
  });
  label(ctx, gp(GB, 40, 0.42), '|aₙ − 2| = 5/(n + 3)', {size: 28, color: MINT, alpha: aD, weight: 800, mono: true});
  label(ctx, gp(GB, 19, 0.36), '5/n', {size: 28, color: LAV, alpha: aD * prog(t, T.fuenf, 0.8), weight: 800, mono: true});
  // Marken 48 und 51
  const aX = aD * prog(t, T.kleinste, 0.5);
  vline(ctx, GB, NEXACT, 0, 0.27, {alpha: aX, color: MIST, width: 2.5, dash: [6, 6]});
  label(ctx, gp(GB, NEXACT - 0.6, 0.31), String(NEXACT), {size: 24, color: MIST, alpha: aX, weight: 800, mono: true, align: 'right'});
  const aY = aD * prog(t, T.fuerEps + 0.6, 0.5);
  vline(ctx, GB, NEST, 0, 0.27, {alpha: aY, color: YEL, width: 3.5});
  label(ctx, gp(GB, NEST + 0.6, 0.31), `N = ${NEST}`, {size: 26, color: YEL, alpha: aY, weight: 800, mono: true, align: 'left'});
  chip(ctx, [1390, 540], 'nicht das kleinste N, eines, das funktioniert', YEL, {alpha: a * prog(t, T.aber, 0.5), size: 24});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseOne(ctx, t);
  phaseTwo(ctx, t);
  phaseTail(ctx, t);
  phaseFind(ctx, t);
};
