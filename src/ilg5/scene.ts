// LG-V5: Gerade heißt „zwei gleiche Reihen“. n gerade ⇒ n² gerade (Quadrat in zwei Hälften), Kontraposition mit dem
// Punkt, der bei (2k + 1)² übrig bleibt, √2 irrational durch Widerspruch, Euler: 40 Primzahlen, dann 41 · 41.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {arrowPx, cross, label, linePx, token, XY} from '../img/kitSet';
import {dotPx, frame} from '../ilg/kitLogic';
import {EULER} from './math';
import {T} from './timeline';

export const C5: XY = [1380, 600];
const SKY = MATH.sky.base;
const LAV = MATH.lavender.base;
const KOR = MATH.coral.base;
const MINT = MATH.mint.base;
const YEL = MATH.yellow.base;

/* ---------- gerade / ungerade als Reihen ---------- */
const phaseRows = (ctx: Ctx, t: number) => {
  const a = prog(t, T.def, 0.6) * (1 - prog(t, T.satz, 0.6));
  if (a <= 0.005) return;
  const S = 56;
  for (const [n, cx] of [
    [6, 1150],
    [7, 1580],
  ] as [number, number][]) {
    const at = n === 6 ? T.gerade + 0.6 : T.ungerade;
    const k = prog(t, at + 0.4, 1.0);
    token(ctx, [cx, 330], String(n), {alpha: a * prog(t, at - 0.2, 0.5), color: n === 6 ? MINT : KOR, r: 40});
    for (let i = 0; i < n; i++) {
      const row = i < 3 ? 0 : i < 6 ? 1 : 2;
      const col = i % 3;
      const p: XY = n === 7 && i === 6 ? [cx + 2 * S, 600 + S * 1.3] : [cx + (col - 1) * S, 540 + row * S];
      const start: XY = [cx, 330];
      const q: XY = [start[0] + (p[0] - start[0]) * k, start[1] + (p[1] - start[1]) * k];
      const left = n === 7 && i === 6;
      dotPx(ctx, q, 15, left ? KOR : n === 6 ? MINT : SKY, a * prog(t, at + 0.3, 0.4), left ? bump(t, T.ungerade + 1.6, 1.6) : 0);
    }
    label(ctx, [cx, 760], n === 6 ? 'n = 2k' : 'n = 2k + 1', {size: 34, color: n === 6 ? MINT : KOR, alpha: a * prog(t, at + 1.2, 0.5), weight: 700, italic: true});
    if (n === 6) {
      frame(ctx, [cx - 1.5 * S - 4, 540 - S / 2 - 4, cx + 1.5 * S + 4, 540 + S / 2 + 4], MINT, a * life(t, T.punkte + 0.6, T.satz, 0.4, 0.4) * 0.8, {dash: [6, 6], width: 2});
      frame(ctx, [cx - 1.5 * S - 4, 540 + S / 2 - 4, cx + 1.5 * S + 4, 540 + 1.5 * S + 4], MINT, a * life(t, T.punkte + 1.0, T.satz, 0.4, 0.4) * 0.8, {dash: [6, 6], width: 2});
    }
    if (n === 7) label(ctx, [cx + 2 * S + 54, 600 + S * 1.3], 'übrig', {size: 28, color: KOR, alpha: a * prog(t, T.ungerade + 1.8, 0.5), weight: 600, align: 'left'});
  }
};

/* ---------- Punktquadrate ---------- */
const square = (ctx: Ctx, c: XY, m: number, S: number, color: (i: number, j: number) => string, alpha: number, glow?: (i: number, j: number) => number, r = 12) => {
  for (let i = 0; i < m; i++)
    for (let j = 0; j < m; j++) {
      const p: XY = [c[0] + (i - (m - 1) / 2) * S, c[1] + (j - (m - 1) / 2) * S];
      dotPx(ctx, p, r, color(i, j), alpha, glow ? glow(i, j) : 0);
    }
};
const phaseEven = (ctx: Ctx, t: number) => {
  const a = prog(t, T.quadrat, 0.7) * (1 - prog(t, T.umkehr, 0.6));
  if (a <= 0.005) return;
  const c: XY = [1380, 610];
  // für jedes k: kurz 4 × 4 und 8 × 8
  const ms = [
    {m: 6, w: 1 - life(t, T.jedes, T.jedes + 2.6, 0.3, 0.3)},
    {m: 4, w: life(t, T.jedes, T.jedes + 1.2, 0.3, 0.3)},
    {m: 8, w: life(t, T.jedes + 1.3, T.jedes + 2.6, 0.3, 0.3)},
  ];
  const split = prog(t, T.zerfaellt + 0.3, 0.8);
  ms.forEach(({m, w}) => {
    if (w <= 0.005) return;
    const S = Math.min(64, 440 / m);
    const half = (i: number) => (i < m / 2 ? SKY : LAV);
    const gl = (i: number) => (i < m / 2 ? bump(t, T.zerfaellt + 1.2, 1.2) : bump(t, T.zerfaellt + 2.2, 1.2));
    const c2: XY = [c[0], c[1]];
    square(ctx, c2, m, S, (i) => (split > 0.5 ? half(i) : MINT), a * w * prog(t, T.quadrat + 0.2, 0.8), (i) => gl(i), m > 6 ? 9 : 12);
    const L = (m * S) / 2 + 26;
    linePx(ctx, [c[0], c[1] - L], [c[0], c[1] - L + 2 * L * split], {color: YEL, alpha: a * w, width: 4, dash: [12, 8]});
    label(ctx, [c[0], c[1] - L - 24], '2k', {size: 32, color: MINT, alpha: a * w * prog(t, T.quadrat + 0.6, 0.5), weight: 700, italic: true});
    label(ctx, [c[0] - L - 34, c[1]], '2k', {size: 32, color: MINT, alpha: a * w * prog(t, T.quadrat + 0.6, 0.5), weight: 700, italic: true});
    label(ctx, [c[0] - L / 2 - 4, c[1] + L + 26], 'k · 2k', {size: 28, color: SKY, alpha: a * w * split, weight: 700, italic: true});
    label(ctx, [c[0] + L / 2 + 4, c[1] + L + 26], 'k · 2k', {size: 28, color: LAV, alpha: a * w * split, weight: 700, italic: true});
  });
};

// Karte mit Vorder- und Rückseite (Münzwurf)
const flipCard = (ctx: Ctx, c: XY, front: string, back: string, k: number, alpha: number) => {
  if (alpha <= 0.005) return;
  const s = Math.cos(Math.PI * clamp(k));
  const txt = s >= 0 ? front : back;
  ctx.save();
  ctx.translate(c[0], c[1]);
  ctx.scale(Math.max(0.02, Math.abs(s)), 1);
  const w = 620;
  const h = 76;
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#14275A';
  ctx.strokeStyle = s >= 0 ? 'rgba(169,190,255,0.5)' : MINT;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, 18);
  ctx.fill();
  ctx.stroke();
  ctx.globalAlpha = 1;
  label(ctx, [0, 0], txt, {size: 34, alpha, color: s >= 0 ? MATH.chalk.base : MINT});
  ctx.restore();
};
const phaseOdd = (ctx: Ctx, t: number) => {
  const a = prog(t, T.umkehr, 0.7) * (1 - prog(t, T.damit, 0.6));
  if (a <= 0.005) return;
  flipCard(ctx, [1380, 250], 'n² gerade  ⇒  n gerade', 'n ungerade  ⇒  n² ungerade', prog(t, T.kontra + 0.6, 1.0), a);
  label(ctx, [1380, 315], 'Kontraposition', {size: 28, color: MINT, alpha: a * prog(t, T.kontra + 1.4, 0.5), weight: 700});
  const c: XY = [1380, 650];
  const m = 7;
  const S = 56;
  const at = (i: number, j: number) => {
    if (i < 6 && j < 6) return 0; // Block
    if (i === 6 && j < 6) return 1; // Streifen rechts
    if (j === 6 && i < 6) return 2; // Streifen unten
    return 3; // Ecke
  };
  const sh = prog(t, T.besteht + 0.3, 1.0);
  const colOf = (i: number, j: number) => {
    const g = at(i, j);
    if (sh < 0.5) return SKY;
    return [SKY, LAV, LAV, KOR][g];
  };
  const pairing = prog(t, T.paart, 1.2);
  // Block und Streifen auseinanderziehen
  const gap = 18 * sh;
  for (let i = 0; i < m; i++)
    for (let j = 0; j < m; j++) {
      const p: XY = [c[0] + (i - 3) * S + (i === 6 ? gap : 0), c[1] + (j - 3) * S + (j === 6 ? gap : 0)];
      const g = at(i, j);
      const glow = g === 3 ? bump(t, T.paart + 1.6, 1.8) + 0.6 * prog(t, T.paart + 2.0, 0.6) : g === 0 ? 0.3 * bump(t, T.besteht + 0.8, 1.2) : 0.3 * bump(t, T.besteht + 1.8, 1.2);
      dotPx(ctx, p, 12, colOf(i, j), a * prog(t, T.zweikp + (i + j) * 0.03, 0.4), glow);
    }
  // Paare: Streifen rechts mit Streifen unten verbinden, Block paarweise (Reihen 0+1, 2+3, 4+5)
  for (let k = 0; k < 6; k++) {
    const pR: XY = [c[0] + 3 * S + gap, c[1] + (k - 3) * S];
    const pB: XY = [c[0] + (k - 3) * S, c[1] + 3 * S + gap];
    const d = prog(t, T.paart + 0.3 + k * 0.08, 0.6);
    if (d > 0.005) arrowPx(ctx, pR, pB, {color: LAV, alpha: a * 0.35 * pairing, width: 2, head: 1, draw: d, bend: 30});
  }
  for (let j = 0; j < 6; j += 2)
    for (let i = 0; i < 6; i++) {
      const p: XY = [c[0] + (i - 3) * S, c[1] + (j - 3) * S];
      linePx(ctx, p, [p[0], p[1] + S], {color: SKY, alpha: a * 0.5 * pairing, width: 3});
    }
  label(ctx, [c[0] + 3 * S + gap + 60, c[1] + 3 * S + gap + 6], 'übrig', {size: 30, color: KOR, alpha: a * prog(t, T.paart + 2.0, 0.5), weight: 700, align: 'left'});
  label(ctx, [c[0] - 3 * S - 50, c[1] - 0.5 * S], '2k', {size: 30, color: SKY, alpha: a * sh, weight: 700, italic: true});
  label(ctx, [c[0] + 3 * S + gap, c[1] - 3 * S - 44], '1', {size: 30, color: LAV, alpha: a * sh, weight: 700});
};

/* ---------- √2: Kette mit Widerspruch ---------- */
const CHAIN: {at: () => number; text: string; color: string}[] = [
  {at: () => T.angen, text: 'Annahme: √2 = p / q, gekürzt', color: MATH.chalk.base},
  {at: () => T.pq, text: 'p² = 2 q²  ⇒  p² gerade', color: MATH.chalk.base},
  {at: () => T.pger, text: 'nach dem Satz: p gerade, p = 2r', color: MINT},
  {at: () => T.setzt, text: '4r² = 2q²  ⇒  q² = 2r²', color: MATH.chalk.base},
  {at: () => T.setzt + 1.4, text: 'nach dem Satz: q gerade', color: MINT},
];
const phaseRoot = (ctx: Ctx, t: number) => {
  const a = prog(t, T.damit + 0.4, 0.7) * (1 - prog(t, T.warum, 0.6));
  if (a <= 0.005) return;
  const x = 1380;
  CHAIN.forEach((ch, i) => {
    const y = 270 + i * 108;
    const al = a * prog(t, ch.at(), 0.5);
    frame(ctx, [x - 330, y - 38, x + 330, y + 38], i === 0 ? SKY : 'rgba(169,190,255,0.45)', al, {fill: 0.08, width: 2.5});
    label(ctx, [x, y], ch.text, {size: 32, color: ch.color, alpha: al, weight: 600});
    if (i > 0) arrowPx(ctx, [x, y - 68], [x, y - 42], {color: MATH.mist.base, alpha: al, width: 3, head: 12});
  });
  // Zusammenstoß: „gekürzt“ gegen „p, q gerade“
  const hit = prog(t, T.bruch + 0.4, 0.9);
  const yb = 270 + 5 * 108 + 10;
  const l: XY = [x - 330 + 230 * hit, yb];
  const r: XY = [x + 330 - 230 * hit, yb];
  const ca = a * prog(t, T.bruch, 0.4);
  frame(ctx, [l[0] - 110, yb - 32, l[0] + 110, yb + 32], SKY, ca, {fill: 0.12});
  label(ctx, l, 'gekürzt', {size: 30, color: SKY, alpha: ca, weight: 700});
  frame(ctx, [r[0] - 110, yb - 32, r[0] + 110, yb + 32], MINT, ca, {fill: 0.12});
  label(ctx, r, 'p, q gerade', {size: 30, color: MINT, alpha: ca, weight: 700});
  const boom = bump(t, T.bruch + 1.3, 1.8);
  if (boom > 0.01) dotPx(ctx, [x, yb], 30, KOR, a * boom, 2);
  label(ctx, [x, yb + 62], 'Widerspruch', {size: 34, color: KOR, alpha: a * prog(t, T.bruch + 1.4, 0.5), weight: 700});
  cross(ctx, [x - 360, 270], 34, KOR, a * prog(t, T.annahme + 0.3, 0.5));
};

/* ---------- Euler ---------- */
const phaseEuler = (ctx: Ctx, t: number) => {
  const a = prog(t, T.warum + 0.4, 0.7);
  if (a <= 0.005) return;
  const tiles = a * (1 - prog(t, T.doch + 0.6, 0.8));
  const TW = 96;
  const TH = 54;
  EULER.forEach((v, n) => {
    const col = n % 8;
    const row = Math.floor(n / 8);
    const p: XY = [1000 + col * (TW + 8) + TW / 2, 300 + row * (TH + 10) + TH / 2];
    const at = T.ausdruck + 1.6 + n * 0.16;
    const al = tiles * prog(t, at, 0.3);
    frame(ctx, [p[0] - TW / 2, p[1] - TH / 2, p[0] + TW / 2, p[1] + TH / 2], MINT, al, {fill: 0.16, width: 2, r: 10});
    label(ctx, [p[0], p[1] - 9], `n = ${n}`, {size: 16, color: MATH.mist.base, alpha: al, weight: 500});
    label(ctx, [p[0], p[1] + 11], String(v), {size: 22, color: MINT, alpha: al, weight: 700, mono: true});
  });
  const cnt = Math.min(40, Math.max(0, Math.floor((t - T.ausdruck - 1.6) / 0.16) + 1));
  label(ctx, [1440, 660], `${cnt} Treffer`, {size: 40, color: MINT, alpha: tiles * prog(t, T.ausdruck + 1.6, 0.5), weight: 700});
  // n = 40: Rechteck 40 × 41 plus eine Reihe 41 ergibt 41 × 41
  const q = a * prog(t, T.doch + 0.8, 0.8);
  if (q <= 0.005) return;
  const cell = 9.4;
  const x0 = 1440 - (41 * cell) / 2;
  const y0 = 330;
  const grow = prog(t, T.istq, 1.4);
  for (let r = 0; r < 41; r++) {
    const isNew = r === 40;
    if (isNew && grow <= 0.005) continue;
    const yy = isNew ? y0 + r * cell + 60 * (1 - grow) : y0 + r * cell;
    ctx.globalAlpha = q * (isNew ? grow : 1) * 0.85;
    ctx.fillStyle = isNew ? LAV : SKY;
    for (let c = 0; c < 41; c++) ctx.fillRect(x0 + c * cell + 1, yy + 1, cell - 2, cell - 2);
  }
  ctx.globalAlpha = 1;
  const sqA = q * prog(t, T.keineP, 0.6);
  frame(ctx, [x0 - 6, y0 - 6, x0 + 41 * cell + 6, y0 + 41 * cell + 6], KOR, sqA, {width: 4, r: 6});
  label(ctx, [x0 - 20, y0 + 20 * cell], '40', {size: 30, color: SKY, alpha: q, align: 'right', weight: 700});
  label(ctx, [x0 + 20.5 * cell, y0 - 30], '41', {size: 30, color: SKY, alpha: q, weight: 700});
  label(ctx, [x0 + 41 * cell + 20, y0 + 40.5 * cell + 30 * (1 - grow)], '+ 41', {size: 30, color: LAV, alpha: q * grow, align: 'left', weight: 700});
  label(ctx, [1440, y0 + 41 * cell + 60], '40² + 40 + 41 = 40 · 41 + 41 = 41 · 41', {size: 32, color: MATH.chalk.base, alpha: q * prog(t, T.doch + 1.6, 0.6), weight: 600});
  label(ctx, [1440, y0 + 41 * cell + 110], '1681 = 41², keine Primzahl', {size: 34, color: KOR, alpha: sqA, weight: 700});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseRows(ctx, t);
  phaseEven(ctx, t);
  phaseOdd(ctx, t);
  phaseRoot(ctx, t);
  phaseEuler(ctx, t);
};
