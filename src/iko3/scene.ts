// KO-V3: Die Spur der Eins. Immer wieder 1 addieren: in ℚ endlos (mit Brüchen), in 𝔽₅ nach fünf Schritten zurück.
// Sechs Einsen als Rechteck 2 × 3 wären Nullteiler. Pascal modulo 5, 7 und 4, (a + b)^p = a^p + b^p, Frobenius, a^p = a.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, prog} from '../ds/motion';
import {dotPx} from '../ilg/kitLogic';
import {label, XY} from '../img/kitSet';
import {chip, clockArc, clockPos} from '../igr/kitGroup';
import {axis, bead, lineArrow, NL} from '../iri/kitRing';
import {boxPx, CHALK, clockRing, KOR, lerp2, MINT, MIST, SKY, sm, YEL} from '../iko/kitField';
import {ROWS} from './math';
import {T} from './timeline';

export const C3: XY = [1330, 560];
const NL3: NL = {ox: 900, y: 430, u: 110};

/* ---------- Akt 1: Spur der Eins ---------- */
const phaseTrace = (ctx: Ctx, t: number) => {
  const a = prog(t, T.jeder - 0.2, 0.6) * (1 - prog(t, T.sechs - 0.4, 0.5));
  if (a <= 0.005) return;
  // Zahlengerade
  const aL = a * (1 - prog(t, T.fuenf - 0.4, 0.5));
  if (aL > 0.005) {
    axis(ctx, NL3, 0, 8, {alpha: aL, size: 26});
    const t0 = T.beginne + 0.6;
    const steps = Math.max(0, Math.min(8, Math.floor((t - t0) / 0.55)));
    const frac = (t - t0) / 0.55 - steps;
    for (let k = 0; k < steps; k++) lineArrow(ctx, NL3, k, k + 1, {alpha: aL * 0.8, color: SKY, lift: 34, width: 3.5});
    const pos = steps + (steps < 8 && t > t0 ? sm(frac) : 0);
    bead(ctx, NL3, t > t0 ? pos : 0, {alpha: aL, color: SKY, r: 13, glow: 0.6, dy: 34 * Math.sin(Math.PI * (steps < 8 ? frac : 0))});
    bead(ctx, NL3, 0, {alpha: aL, color: MINT, r: 11});
    // Brüche
    const fr: [number, string][] = [
      [0.5, '1/2'],
      [1 / 3, '1/3'],
      [2 / 3, '2/3'],
      [1.5, '3/2'],
      [2.5, '5/2'],
      [7 / 3, '7/3'],
    ];
    fr.forEach(([v, s], i) => {
      const k = aL * prog(t, T.weil + 0.6 + i * 0.25, 0.4);
      dotPx(ctx, [NL3.ox + v * NL3.u, NL3.y], 6, YEL, k);
      label(ctx, [NL3.ox + v * NL3.u, NL3.y - 40 - (i % 2) * 30], s, {size: 22, color: YEL, alpha: k, weight: 700, mono: true});
    });
    chip(ctx, [1330, 620], 'eine Kopie von ℚ', YEL, {alpha: aL * prog(t, T.kopie, 0.5), size: 30});
    label(ctx, [1330, 250], 'man kommt nie zurück', {size: 30, color: MIST, alpha: aL * prog(t, T.rat + 1.6, 0.5), weight: 700});
  }
  // Uhr mit fünf Stunden
  const aC = a * prog(t, T.fuenf - 0.2, 0.6);
  if (aC > 0.005) {
    const d = prog(t, T.fuenf + 1.4, 3.0, (x) => x);
    const n = Math.min(5, Math.floor(d * 5 + 0.001));
    clockRing(ctx, C3, 210, 5, {alpha: aC, dot: 13, size: 34, col: (k) => (k === 0 ? MINT : k <= n ? SKY : MIST), glow: (k) => (k === 0 && n === 5 ? bump(t, T.fuenf + 4.4, 1.4) : 0)});
    for (let k = 0; k < 5; k++) clockArc(ctx, C3, 210, 5, k, 1, {alpha: aC, color: SKY, draw: Math.min(1, Math.max(0, d * 5 - k)), off: 44, width: 4});
    label(ctx, C3, String(n), {size: 80, color: SKY, alpha: aC * (n > 0 ? 1 : 0), weight: 800, mono: true});
    label(ctx, [C3[0], C3[1] + 330], 'Charakteristik 5', {size: 34, color: YEL, alpha: aC * prog(t, T.heisst, 0.5), weight: 800});
    chip(ctx, [C3[0] + 410, C3[1] - 120], 'Ordnung der 1 in (K, +)', SKY, {alpha: aC * prog(t, T.gruppen + 0.6, 0.5), size: 24});
  }
};

/* ---------- Akt 2: warum nie 6 ---------- */
const C6: XY = [1080, 560];
const grid = (i: number): XY => [1560 + (i % 3) * 90, 470 + Math.floor(i / 3) * 90];
const phaseSix = (ctx: Ctx, t: number) => {
  const a = prog(t, T.sechs - 0.2, 0.6) * (1 - prog(t, T.seltsam - 0.4, 0.5));
  if (a <= 0.005) return;
  const d = prog(t, T.ergaeben, 2.4, (x) => x);
  clockRing(ctx, C6, 180, 6, {alpha: a, dot: 11, size: 30, rim: KOR, col: (k) => (k === 0 ? MINT : MIST)});
  for (let k = 0; k < 6; k++) clockArc(ctx, C6, 180, 6, k, 1, {alpha: a * 0.8, color: SKY, draw: Math.min(1, Math.max(0, d * 6 - k)), off: 40, width: 4});
  label(ctx, [C6[0], C6[1] - 290], 'gedacht: sechs Einsen ergeben 0', {size: 28, color: KOR, alpha: a, weight: 700});
  // die sechs Einsen wandern ins Rechteck
  const m = sm(prog(t, T.lege, 1.4, (x) => x));
  for (let i = 0; i < 6; i++) {
    const p = lerp2(clockPos(C6, 180 + 40, 6, i + 0.5), grid(i), m);
    dotPx(ctx, p, 14, SKY, a * prog(t, T.lege - 0.2, 0.4), 0.5);
    label(ctx, p, '1', {size: 18, color: '#0A1430', alpha: a * prog(t, T.lege - 0.2, 0.4), weight: 800, mono: true});
  }
  const r = a * prog(t, T.dasist, 0.5);
  boxPx(ctx, 1515, 425, 1785, 605, SKY, r * 0.8, 0.05, 14);
  label(ctx, [1650, 380], '1 + 1 + 1', {size: 28, color: SKY, alpha: r, weight: 800, mono: true});
  label(ctx, [1440, 515], '1 + 1', {size: 28, color: SKY, alpha: r, weight: 800, mono: true});
  label(ctx, [1650, 680], 'keiner der Faktoren ist 0', {size: 26, color: CHALK, alpha: a * prog(t, T.keiner, 0.5), weight: 700});
  label(ctx, [1650, 740], '(1 + 1)(1 + 1 + 1) = 0', {size: 32, color: KOR, alpha: a * prog(t, T.produkt, 0.5), weight: 800, mono: true});
  chip(ctx, [1650, 810], 'Nullteiler', KOR, {alpha: a * prog(t, T.waeren, 0.5), size: 28});
  label(ctx, [1330, 920], 'Charakteristik: 0 oder eine Primzahl', {size: 34, color: YEL, alpha: a * prog(t, T.deshalb, 0.5), weight: 800});
};

/* ---------- Akt 3: Pascal ---------- */
const PX = 1330;
const PY = 200;
const PDY = 78;
const PDX = 100;
const ppos = (n: number, k: number): XY => [PX + (k - n / 2) * PDX, PY + n * PDY];
const phasePascal = (ctx: Ctx, t: number) => {
  const a = prog(t, T.seltsam - 0.2, 0.6) * (1 - prog(t, T.hochp - 0.4, 0.5));
  if (a <= 0.005) return;
  const hl5 = prog(t, T.zeile, 0.5);
  const m5 = prog(t, T.char5, 0.6);
  const m7 = prog(t, T.char5 + 1.6, 0.6);
  const m4 = prog(t, T.vier, 0.6);
  boxPx(ctx, ppos(5, 0)[0] - 60, ppos(5, 0)[1] - 34, ppos(5, 5)[0] + 60, ppos(5, 0)[1] + 34, YEL, a * hl5 * (1 - m4 * 0.6), 0.06, 30);
  ROWS.forEach((row, n) =>
    row.forEach((v, k) => {
      const p = ppos(n, k);
      const ra = a * prog(t, T.seltsam + 0.4 + n * 0.3, 0.4);
      const inner = k > 0 && k < n;
      const mm = n === 5 ? m5 : n === 7 ? m7 : n === 4 ? m4 : 0;
      const mv = n === 4 ? v % 4 : v % n;
      const dim = hl5 > 0.5 && n !== 5 && n !== 7 && n !== 4 ? 0.45 : 1;
      label(ctx, p, String(v), {size: v > 9 ? 30 : 34, color: n === 5 && hl5 > 0.5 ? YEL : CHALK, alpha: ra * dim * (inner ? 1 - mm : 1), weight: 700, mono: true});
      if (inner && mm > 0.01) label(ctx, p, String(mv), {size: 34, color: mv === 0 ? MINT : KOR, alpha: ra * mm, weight: 800, mono: true});
    }),
  );
  label(ctx, [ppos(5, 5)[0] + 120, ppos(5, 0)[1]], 'mod 5', {size: 26, color: MINT, alpha: a * m5, weight: 700, align: 'left'});
  label(ctx, [ppos(7, 7)[0] + 70, ppos(7, 0)[1]], 'mod 7', {size: 26, color: MINT, alpha: a * m7, weight: 700, align: 'left'});
  label(ctx, [ppos(4, 4)[0] + 120, ppos(4, 0)[1]], 'mod 4', {size: 26, color: KOR, alpha: a * m4, weight: 700, align: 'left'});
  // Bruch über der 10
  const fa = a * prog(t, T.innen, 0.5) * (1 - m5);
  label(ctx, [PX, 870], '10 = (5 · 4) / (1 · 2)', {size: 28, color: YEL, alpha: fa, weight: 800, mono: true});
  label(ctx, [PX, 930], 'oben 5, unten nicht', {size: 24, color: MIST, alpha: fa * prog(t, T.innen + 1.6, 0.5), weight: 700});
  label(ctx, [PX, 870], '(a + b)⁵ = a⁵ + b⁵', {size: 44, color: YEL, alpha: a * prog(t, T.rechnet + 1.0, 0.5), weight: 800, mono: true});
  label(ctx, [PX, 930], 'in Charakteristik 5', {size: 26, color: MIST, alpha: a * prog(t, T.rechnet + 1.6, 0.5), weight: 700});
};

/* ---------- Akt 4: Frobenius und Fermat ---------- */
const phaseFrob = (ctx: Ctx, t: number) => {
  const a = prog(t, T.hochp - 0.2, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  const L = (y: number, s: string, at: number, col: string, size = 38) => label(ctx, [PX, y], s, {size, color: col, alpha: a * prog(t, at, 0.5), weight: 800, mono: true});
  L(230, '(a + b)ᵖ = aᵖ + bᵖ', T.hochp + 0.2, CHALK);
  L(300, '(ab)ᵖ = aᵖ · bᵖ', T.hochp + 1.6, CHALK);
  L(370, '1ᵖ = 1', T.hochp + 3.0, CHALK);
  chip(ctx, [PX, 460], 'hoch p ist ein Ringhomomorphismus', YEL, {alpha: a * prog(t, T.homo + 0.8, 0.5), size: 30});
  L(590, '2 = 1 + 1', T.summe, SKY, 36);
  L(660, '2⁵ = 1⁵ + 1⁵ = 2', T.jedeEins + 0.6, SKY, 36);
  L(730, '32 = 6 · 5 + 2', T.zweih5 + 0.8, MIST, 30);
  L(820, 'aᵖ = a  ⇒  aᵖ⁻¹ = 1', T.teilt, YEL, 40);
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseTrace(ctx, t);
  phaseSix(ctx, t);
  phasePascal(ctx, t);
  phaseFrob(ctx, t);
};
