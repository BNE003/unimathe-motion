// KO-V4: Eine Zahl dazuerfinden. x² = 2 ohne rationale Lösung, √2 dazu, a + b√2 als Gitterpunkte, Produkt, mal √2 als
// Bewegung, Teilen mit dem Konjugierten, a² − 2b² ≠ 0, dasselbe Rezept für ℂ und das Scheitern in 𝔽₅ (2² = −1), 𝔽₃ klappt.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {arrowPx, check, cross, label, linePx, XY} from '../img/kitSet';
import {chip, clockPos} from '../igr/kitGroup';
import {axis, NL} from '../iri/kitRing';
import {boxPx, CHALK, clockRing, KOR, LAV, MINT, MIST, plane, Plane, pp, ppDot, SKY, YEL} from '../iko/kitField';
import {SQ3, SQ5} from './math';
import {T} from './timeline';

export const C4: XY = [1330, 560];
const P: Plane = {o: [1250, 720], u: 130};

/* ---------- Akt 1: die Lücke ---------- */
const NL4: NL = {ox: 1000, y: 760, u: 260};
const phaseGap = (ctx: Ctx, t: number) => {
  const a = prog(t, T.gl - 0.2, 0.6) * (1 - prog(t, T.mit - 0.4, 0.5));
  if (a <= 0.005) return;
  axis(ctx, NL4, 0, 3, {alpha: a, size: 28});
  const s = Math.SQRT2 * NL4.u;
  const sq = a * prog(t, T.gl + 0.4, 0.8);
  boxPx(ctx, NL4.ox, NL4.y - s, NL4.ox + s, NL4.y, SKY, sq, 0.12, 4);
  label(ctx, [NL4.ox + s / 2, NL4.y - s / 2], 'Fläche 2', {size: 32, color: SKY, alpha: sq, weight: 800});
  linePx(ctx, [NL4.ox + s, NL4.y - 30], [NL4.ox + s, NL4.y + 30], {color: YEL, alpha: sq, width: 4});
  label(ctx, [NL4.ox + s, NL4.y + 80], 'zwischen 1,4 und 1,5', {size: 24, color: MIST, alpha: sq * prog(t, T.gl + 1.8, 0.5), weight: 700});
  label(ctx, [1560, 330], 'x² = 2', {size: 48, color: CHALK, alpha: a * prog(t, T.gl, 0.5), weight: 800, mono: true});
  chip(ctx, [1560, 410], 'in ℚ keine Lösung', KOR, {alpha: a * prog(t, T.logik, 0.5) * (1 - prog(t, T.nenne, 0.5)), size: 28});
  const inv = a * prog(t, T.nenne, 0.6);
  label(ctx, [NL4.ox + s / 2, NL4.y - s - 40], '√2', {size: 44, color: YEL, alpha: inv, weight: 800, mono: true});
  chip(ctx, [1560, 410], '√2 · √2 = 2', YEL, {alpha: a * prog(t, T.nenne + 1.4, 0.5), size: 30});
};

/* ---------- Akt 2 und 3: die Ebene, Rechnen, Teilen ---------- */
const phasePlane = (ctx: Ctx, t: number) => {
  const a = prog(t, T.mit - 0.2, 0.6) * (1 - prog(t, T.vorsicht - 0.4, 0.5));
  if (a <= 0.005) return;
  const toC = prog(t, T.rezept, 0.6);
  plane(ctx, P, [-1, 3], [-1, 2], {alpha: a * prog(t, T.ebene, 0.6), yName: toC > 0.5 ? 'i' : '√2', yNameA: Math.abs(toC * 2 - 1)});
  // Addition und Quadrat
  const aAdd = a * life2(t, T.addiert, T.beim, 0.4, 0.4);
  ppDot(ctx, P, 2, 1, '2 + √2', {alpha: aAdd, color: CHALK});
  ppDot(ctx, P, 1, 1, '', {alpha: aAdd, color: CHALK});
  arrowPx(ctx, pp(P, 2, 1), pp(P, 3, 2), {color: SKY, alpha: aAdd, width: 4, draw: prog(t, T.addiert + 0.6, 0.6)});
  ppDot(ctx, P, 3, 2, '+ (1 + √2)', {alpha: aAdd * prog(t, T.addiert + 1.0, 0.4), color: SKY});
  const aQ = a * life2(t, T.quadrat - 0.2, T.bewegung, 0.4, 0.4);
  ppDot(ctx, P, 1, 1, '1 + √2', {alpha: aQ, color: CHALK});
  arrowPx(ctx, pp(P, 1, 1), pp(P, 3, 2), {color: LAV, alpha: aQ, width: 4, bend: 40, draw: prog(t, T.quadrat + 0.6, 0.8)});
  ppDot(ctx, P, 3, 2, '3 + 2√2', {alpha: aQ * prog(t, T.quadrat + 1.2, 0.4), color: YEL, glow: 0.6});
  label(ctx, [1330, 240], '(1 + √2)² = 1 + 2√2 + 2 = 3 + 2√2', {size: 32, color: CHALK, alpha: aQ, weight: 800, mono: true});
  // mal √2 als Bewegung
  const aM = a * life2(t, T.bewegung - 0.2, T.teilen, 0.4, 0.4);
  const chain: [number, number, string][] = [
    [1, 0, '1'],
    [0, 1, '√2'],
    [2, 0, '2'],
    [0, 2, '2√2'],
  ];
  chain.forEach(([x, y, s], i) => {
    ppDot(ctx, P, x, y, s, {alpha: aM * prog(t, T.bewegung + i * 0.9, 0.4), color: LAV, dx: 30, dy: -26});
    if (i) arrowPx(ctx, pp(P, chain[i - 1][0], chain[i - 1][1]), pp(P, x, y), {color: LAV, alpha: aM, width: 4, bend: 30, draw: prog(t, T.bewegung + i * 0.9 - 0.4, 0.6)});
  });
  label(ctx, [1330, 240], 'mal √2:  (a, b) ↦ (2b, a)', {size: 34, color: LAV, alpha: aM * prog(t, T.bewegung + 1.0, 0.5), weight: 800, mono: true});
  // Teilen
  const aD = a * life2(t, T.was - 0.2, T.allg, 0.4, 0.4);
  ppDot(ctx, P, 1, 1, '1 + √2', {alpha: aD, color: CHALK});
  ppDot(ctx, P, 1, -1, '1 − √2', {alpha: aD * prog(t, T.mult, 0.5), color: SKY, dy: 34});
  ppDot(ctx, P, -1, 0, '−1', {alpha: aD * prog(t, T.ergibt + 0.4, 0.5), color: MINT, dy: 34});
  arrowPx(ctx, pp(P, 1, 1), pp(P, -1, 0), {color: MINT, alpha: aD * prog(t, T.ergibt, 0.4), width: 4, bend: -40, draw: prog(t, T.ergibt, 0.8)});
  label(ctx, [1330, 240], '(1 + √2)(1 − √2) = 1 − 2 = −1', {size: 32, color: MINT, alpha: aD * prog(t, T.ergibt, 0.5), weight: 800, mono: true});
  ppDot(ctx, P, -1, 1, '√2 − 1', {alpha: aD * prog(t, T.also + 0.8, 0.5), color: YEL, glow: 0.8, dx: -10});
  label(ctx, [1330, 300], '1 / (1 + √2) = √2 − 1', {size: 34, color: YEL, alpha: aD * prog(t, T.also + 0.8, 0.5), weight: 800, mono: true});
  label(ctx, [1330, 940], '2,414 · 0,414 ≈ 1', {size: 30, color: MIST, alpha: aD * prog(t, T.probe, 0.5), weight: 700, mono: true});
  // allgemein
  const aG = a * life2(t, T.allg - 0.2, T.rezept, 0.4, 0.4);
  label(ctx, [1330, 240], '(a + b√2)(a − b√2) = a² − 2b²', {size: 34, color: CHALK, alpha: aG, weight: 800, mono: true});
  label(ctx, [1330, 310], '= 0  ⇒  (a/b)² = 2', {size: 32, color: KOR, alpha: aG * prog(t, T.nur, 0.5), weight: 800, mono: true});
  cross(ctx, [1600, 310], 36, KOR, aG * prog(t, T.genau, 0.5));
  chip(ctx, [1330, 940], 'ℚ(√2) ist ein Körper', YEL, {alpha: aG * prog(t, T.bilden, 0.5), size: 30});
  // ℂ
  const aC = a * toC;
  label(ctx, [1330, 240], 'i² = −1', {size: 40, color: YEL, alpha: aC * prog(t, T.erfindetI, 0.5), weight: 800, mono: true});
  label(ctx, [1330, 310], '(a + bi)(a − bi) = a² + b² > 0', {size: 32, color: CHALK, alpha: aC * prog(t, T.erfindetI + 1.2, 0.5), weight: 800, mono: true});
  chip(ctx, [1330, 940], 'ℂ: nächste Lektion', SKY, {alpha: aC * prog(t, T.naechste, 0.5), size: 30});
};
const life2 = (t: number, at: number, out: number, i: number, o: number) => prog(t, at, i) * (1 - prog(t, out - o, o));

/* ---------- Akt 4: wo es scheitert ---------- */
const CF5: XY = [1130, 560];
const CF3: XY = [1650, 560];
const phaseFail = (ctx: Ctx, t: number) => {
  const a = prog(t, T.vorsicht - 0.2, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  const sq = (k: number) => prog(t, T.f5 + 0.4 + k * 0.5, 0.4);
  clockRing(ctx, CF5, 180, 5, {alpha: a, dot: 12, size: 32, rim: t > T.zwei ? KOR : undefined, col: (k) => (k === 4 && t > T.f5 + 1.6 ? YEL : k === 2 && t > T.f5 + 1 ? SKY : CHALK), glow: (k) => (k === 4 ? bump(t, T.f5 + 2.0, 1.4) : 0)});
  label(ctx, [CF5[0], CF5[1] - 290], 'Uhr mit 5 Stunden', {size: 28, color: CHALK, alpha: a, weight: 700});
  label(ctx, ((q) => [q[0], q[1] + 36] as XY)(clockPos(CF5, 180 + 42, 5, 4)), '= −1', {size: 26, color: YEL, alpha: a * prog(t, T.f5 + 1.6, 0.5), weight: 800});
  label(ctx, CF5, 'Quadrate', {size: 24, color: MIST, alpha: a * sq(0), weight: 700});
  label(ctx, [CF5[0], CF5[1] + 36], SQ5.map((v, k) => `${k}²=${v}`).slice(1).join('  '), {size: 20, color: CHALK, alpha: a * sq(1), weight: 700, mono: true});
  label(ctx, [CF5[0], CF5[1] + 300], '(i − 2)(i + 2) = i² − 4 = −5 = 0', {size: 30, color: KOR, alpha: a * prog(t, T.trotzdem + 1.0, 0.5), weight: 800, mono: true});
  chip(ctx, [CF5[0], CF5[1] + 370], 'Nullteiler: kein Körper', KOR, {alpha: a * prog(t, T.kein, 0.5), size: 28});
  // 𝔽₃
  const a3 = a * prog(t, T.drei, 0.6);
  clockRing(ctx, CF3, 130, 3, {alpha: a3, dot: 12, size: 30, col: (k) => (k === 2 ? MIST : CHALK)});
  label(ctx, [CF3[0], CF3[1] - 240], 'Uhr mit 3 Stunden', {size: 28, color: CHALK, alpha: a3, weight: 700});
  label(ctx, CF3, `Quadrate ${[...new Set(SQ3)].join(', ')}`, {size: 22, color: CHALK, alpha: a3, weight: 700, mono: true});
  label(ctx, ((q) => [q[0], q[1] + 34] as XY)(clockPos(CF3, 130 + 40, 3, 2)), '= −1', {size: 24, color: MIST, alpha: a3, weight: 700});
  check(ctx, [CF3[0], CF3[1] + 240], 48, YEL, a3 * prog(t, T.drei + 1.6, 0.5), prog(t, T.drei + 1.6, 0.6));
  label(ctx, [CF3[0], CF3[1] + 300], 'Körper mit 9 Elementen', {size: 26, color: YEL, alpha: a3 * prog(t, T.drei + 2.0, 0.5), weight: 700});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseGap(ctx, t);
  phasePlane(ctx, t);
  phaseFail(ctx, t);
};
