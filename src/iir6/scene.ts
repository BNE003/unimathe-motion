// IR-V6: Unendlich lang, endlich groß. Oben 1/x² mit wandernder Grenze b (Zähler 1 − 1/b), unten 1/x (Zähler ln b),
// der Ausschnitt zoomt bis x = 100. Treppen der Reihen über 1/x und unter 1/x². An der Null: 1/√x ergibt 2,
// 1/x² unendlich. Die Falle ∫₋₁¹ 1/x² „= −2“ mit dem Pol bei 0.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {label, linePx, XY} from '../img/kitSet';
import {area, axes, fgraph, fmt, GF, gp, KOR, LAV, lerpN, meter, MINT, rectW, SKY, strike, withClip, YEL} from '../iir/kitIntegral';
import {inv, inv2, isq} from './math';
import {T} from './timeline';

export const C1: XY = [1380, 600];

/* ---------- Akt 1 bis 3: zwei Kurven, ein Zoom, Treppen ---------- */
const OX = 880;
const UY = 250;
const zoomK = (t: number) => prog(t, T.hundert - 0.5, 1.6) * (1 - prog(t, T.reihen, 1.4));
const panel = (base: number, t: number): GF => {
  const ux = Math.exp(lerpN(Math.log(88), Math.log(8.8), zoomK(t)));
  return {o: [OX, base], ux, uy: UY};
};
const bTop = (t: number) => (t < T.hundert - 0.5 ? lerpN(1, 10, prog(t, T.integ + 0.6, T.zehn - T.integ)) : lerpN(10, 100, prog(t, T.hundert - 0.5, 1.6)));
const bBot = (t: number) => lerpN(1, 100, prog(t, T.log + 0.4, T.h2 - T.log + 0.2, (x) => x * x));
const phaseTwo = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.null - 0.3, 0.6));
  if (a <= 0.005) return;
  const GA = panel(520, t);
  const GB = panel(920, t);
  const xr = 1000 / GA.ux;
  const ticks = zoomK(t) > 0.5 ? [10, 50, 100] : [1, 5, 10];
  const stairs = prog(t, T.reihen + 1.2, 0.6);
  // oben: 1/x²
  axes(ctx, GA, [0, xr * 0.98], [0, 1.25], {alpha: a, xt: ticks, yt: [1], size: 20});
  const bA = bTop(t);
  area(ctx, GA, inv2, 1, Math.min(bA, xr * 0.97), {alpha: a * prog(t, T.integ, 0.5) * (1 - stairs * 0.6), fill: 0.38, N: 400});
  fgraph(ctx, GA, inv2, 0.05, xr * 0.96, {alpha: a, yr: [0, 1.2], N: 600, draw: prog(t, T.flaeche, 1.4)});
  label(ctx, [1330, 300], '1/x²', {size: 30, color: SKY, alpha: a, weight: 800, mono: true});
  const aMA = a * prog(t, T.integ, 0.5) * (1 - stairs);
  const doneA = prog(t, T.grenz, 0.5);
  meter(ctx, [1640, 330], doneA > 0.5 ? 'b → ∞' : `b = ${Math.round(bA)}`, doneA > 0.5 ? '1' : fmt(1 - 1 / bA, 2), {alpha: aMA, w: 250, size: 36, glow: bump(t, T.grenz, 1.0)});
  // unten: 1/x
  const aB = a * prog(t, T.einsx, 0.7);
  axes(ctx, GB, [0, xr * 0.98], [0, 1.25], {alpha: aB, xt: ticks, yt: [1], size: 20});
  const bB = bBot(t);
  area(ctx, GB, inv, 1, Math.min(bB, xr * 0.97), {alpha: aB * (1 - stairs * 0.6), fill: 0.38, pos: MINT, N: 400});
  fgraph(ctx, GB, inv, 0.05, xr * 0.96, {alpha: aB, yr: [0, 1.2], N: 600});
  label(ctx, [1330, 700], '1/x', {size: 30, color: SKY, alpha: aB, weight: 800, mono: true});
  const mio = prog(t, T.mio, 0.4) > 0.5;
  const inf = prog(t, T.klein - 1.6, 0.4) > 0.5;
  meter(ctx, [1640, 730], inf ? 'b → ∞' : mio ? 'b = 1 000 000' : `b = ${Math.round(bB)}`, inf ? '∞' : mio ? '13.8' : fmt(Math.log(bB), 1), {alpha: aB * prog(t, T.log, 0.5) * (1 - stairs), color: inf ? KOR : YEL, w: 280, size: 36, glow: bump(t, T.mio, 1.0)});
  // Treppen
  const aS = a * stairs;
  for (let k = 1; k <= 11; k++) {
    if (k <= 10) rectW(ctx, GB, k, k + 1, 0, 1 / k, {alpha: aS * prog(t, T.rechteck + 0.25 * k, 0.4), color: LAV, fill: 0.28, stroke: 0.9, width: 2});
    if (k >= 2) rectW(ctx, GA, k - 1, k, 0, 1 / (k * k), {alpha: aS * prog(t, T.treppe2 + 0.25 * k, 0.4), color: LAV, fill: 0.28, stroke: 0.9, width: 2});
  }
  label(ctx, [1440, 610], 'Σ 1/k  ≥  ∫ 1/x dx = ∞', {size: 30, color: KOR, alpha: aS * prog(t, T.rechteck + 3.6, 0.6), weight: 800, mono: true});
  label(ctx, [1440, 220], 'Σ 1/k² (from k = 2)  ≤  ∫ 1/x² dx = 1', {size: 30, color: MINT, alpha: aS * prog(t, T.treppe2 + 3.4, 0.6), weight: 800, mono: true});
};

/* ---------- Akt 4: an der Null ---------- */
const G4: GF = {o: [1000, 900], ux: 760, uy: 100};
const phaseZero = (ctx: Ctx, t: number) => {
  const a = prog(t, T.null, 0.7) * (1 - prog(t, T.falle - 0.3, 0.6));
  if (a <= 0.005) return;
  axes(ctx, G4, [0, 1.15], [0, 6.2], {alpha: a, xt: [1], yt: [1, 2, 5], size: 20});
  const aR = 0.0001 ** prog(t, T.wurzel + 0.8, T.trotz - T.wurzel + 0.6, (x) => x);
  const aK = 0.01 ** prog(t, T.bei2 + 0.3, 2.0, (x) => x);
  withClip(ctx, [990, 280, 1900, 905], () => {
    area(ctx, G4, isq, aR, 1, {alpha: a * prog(t, T.wurzel + 0.6, 0.5), fill: 0.38, N: 600});
    fgraph(ctx, G4, isq, 0.0005, 1.12, {alpha: a, yr: [0, 6], N: 800, draw: prog(t, T.wurzel, 1.2)});
    const aQ = a * prog(t, T.bei2, 0.6);
    area(ctx, G4, inv2, aK, 1, {alpha: aQ, pos: KOR, fill: 0.2, N: 600});
    fgraph(ctx, G4, inv2, 0.05, 1.12, {alpha: aQ, color: KOR, width: 3.5, yr: [0, 6], N: 600, dash: [10, 8]});
  });
  label(ctx, gp(G4, 0.32, 2.4), '1/√x', {size: 30, color: SKY, alpha: a * prog(t, T.wurzel, 0.6), weight: 800, mono: true});
  label(ctx, gp(G4, 0.6, 3.6), '1/x²', {size: 30, color: KOR, alpha: a * prog(t, T.bei2, 0.6), weight: 800, mono: true});
  meter(ctx, [1260, 240], `a = ${aR < 0.00011 ? '0.0001' : fmt(aR, aR < 0.01 ? 4 : 2)}`, fmt(2 - 2 * Math.sqrt(aR), 2), {alpha: a * prog(t, T.wurzel + 0.6, 0.5), color: YEL, w: 260, size: 34});
  meter(ctx, [1600, 240], `a = ${fmt(aK, 2)}`, prog(t, T.bei2 + 2.4, 0.3) > 0.5 ? '∞' : fmt(1 / aK - 1, 0), {alpha: a * prog(t, T.bei2, 0.5), color: KOR, w: 260, size: 34});
};

/* ---------- Akt 5: die Falle ---------- */
const G5: GF = {o: [1380, 880], ux: 330, uy: 62};
const phaseTrap = (ctx: Ctx, t: number) => {
  const a = prog(t, T.falle, 0.7) * (1 - prog(t, T.schluss - 0.2, 0.6) * 0.6);
  if (a <= 0.005) return;
  axes(ctx, G5, [-1.3, 1.35], [0, 9.2], {alpha: a, xt: [-1, 1], yt: [1, 5], size: 20});
  withClip(ctx, [960, 300, 1820, 885], () => {
    area(ctx, G5, inv2, -1, -0.02, {alpha: a * prog(t, T.falle + 1.0, 0.6), fill: 0.32, N: 400});
    area(ctx, G5, inv2, 0.02, 1, {alpha: a * prog(t, T.falle + 1.0, 0.6), fill: 0.32, N: 400});
    fgraph(ctx, G5, inv2, -1.25, -0.05, {alpha: a, yr: [0, 9], N: 400});
    fgraph(ctx, G5, inv2, 0.05, 1.25, {alpha: a, yr: [0, 9], N: 400});
  });
  const aP = a * prog(t, T.pol, 0.5);
  linePx(ctx, gp(G5, 0, 0), gp(G5, 0, 9.2), {color: KOR, alpha: aP * (0.6 + 0.4 * bump(t, T.pol + 0.3, 1.4)), width: 4, dash: [10, 8]});
  label(ctx, gp(G5, 0.18, 8.6), 'pole', {size: 28, color: KOR, alpha: aP, weight: 800, align: 'left'});
  strike(ctx, [1380, 230], '[−1/x] from −1 to 1 = −2', {alpha: a * prog(t, T.falle + 3.0, 0.6), size: 32, draw: prog(t, T.pol + 0.6, 0.8)});
  const aI = a * prog(t, T.beide, 0.6);
  label(ctx, gp(G5, -0.55, 4.5), '∞', {size: 64, color: YEL, alpha: aI, weight: 800});
  label(ctx, gp(G5, 0.55, 4.5), '∞', {size: 64, color: YEL, alpha: aI, weight: 800});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseTwo(ctx, t);
  phaseZero(ctx, t);
  phaseTrap(ctx, t);
};
