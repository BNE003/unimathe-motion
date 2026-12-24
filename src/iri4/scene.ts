// RI-V4: Zahlen ohne Übertrag. 1331 = (x + 1)³ bei x = 10, Rechteckschema 12·13 und 17·18, schriftliche Division neben der
// Polynomdivision, Rest = Wert am Graphen von f = x³ − 6x² + 11x − 6, Nullstellen spalten Faktoren ab, Gegenbeispiel in ℤ/6.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, life, prog} from '../ds/motion';
import {dotPx} from '../ilg/kitLogic';
import {label, linePx, XY} from '../img/kitSet';
import {chip, clockFace, clockPos} from '../igr/kitGroup';
import {CHALK, KOR, LAV, MINT, MIST, pulse, SKY, YEL} from '../iri/kitRing';
import {ev, F, ROOTS6} from './math';
import {T} from './timeline';

export const C4: XY = [1360, 520];

/* ---------- Akt 1: 1331 als Polynom ---------- */
const DIG = ['1', '3', '3', '1'];
const PV = ['10³', '10²', '10', '1'];
const PX = ['x³', 'x²', 'x', '1'];
const phaseDigits = (ctx: Ctx, t: number) => {
  const a = prog(t, T.elf - 0.2, 0.6) * (1 - prog(t, T.mult - 0.3, 0.5));
  if (a <= 0.005) return;
  const spread = prog(t, T.schreib, 0.8);
  const gap = 90 + 90 * spread;
  const morph = prog(t, T.ersetze + 0.4, 0.8);
  label(ctx, [C4[0], 230], '11³ = 1331', {size: 44, color: MIST, alpha: a * (1 - spread), weight: 800, mono: true});
  DIG.forEach((d, i) => {
    const x = C4[0] + (i - 1.5) * gap;
    label(ctx, [x, 360], d, {size: 110, color: CHALK, alpha: a, weight: 800, mono: true});
    const pa = a * prog(t, T.schreib + 0.8 + i * 0.5, 0.5);
    label(ctx, [x, 470], '· ' + PV[i], {size: 40, color: SKY, alpha: pa * (1 - morph), weight: 700, mono: true});
    label(ctx, [x, 470], '· ' + PX[i], {size: 44, color: SKY, alpha: pa * morph, weight: 800, mono: true, italic: false});
    if (i < 3) label(ctx, [x + gap / 2, 420], '+', {size: 44, color: MIST, alpha: pa, weight: 700});
  });
  label(ctx, [C4[0], 610], 'x³ + 3x² + 3x + 1', {size: 50, color: CHALK, alpha: a * prog(t, T.heraus, 0.5), weight: 800, mono: true});
  label(ctx, [C4[0], 690], '= (x + 1)³', {size: 50, color: YEL, alpha: a * prog(t, T.genau + 0.6, 0.5), weight: 800, mono: true});
  chip(ctx, [C4[0], 800], 'x = 10:  x + 1 = 11', SKY, {alpha: a * prog(t, T.genau + 1.6, 0.5), size: 30});
  label(ctx, [C4[0], 900], 'number = digit polynomial at x = 10', {size: 36, color: YEL, alpha: a * prog(t, T.eine, 0.5), weight: 800});
};

/* ---------- Akt 2: Rechteckschema ---------- */
const GX = 1010;
const GY = 330;
const CW = [270, 170];
const RH = [190, 130];
const cellTxt = (mode: number) =>
  mode === 0
    ? [['100', '20'], ['30', '6']]
    : mode === 1
      ? [['x²', '2x'], ['3x', '6']]
      : [['x²', '7x'], ['8x', '56']];
const phaseGrid = (ctx: Ctx, t: number) => {
  const a = prog(t, T.mult - 0.2, 0.6) * (1 - prog(t, T.div - 0.3, 0.5));
  if (a <= 0.005) return;
  const m1 = prog(t, T.mitX, 0.5);
  const m2 = prog(t, T.sieb, 0.5);
  const modeA = [1 - m1, m1 * (1 - m2), m2];
  const heads = [
    [['10', '2'], ['10', '3']],
    [['x', '2'], ['x', '3']],
    [['x', '7'], ['x', '8']],
  ];
  // Rahmen und Zellen
  let y = GY;
  for (let r = 0; r < 2; r++) {
    let x = GX;
    for (let c = 0; c < 2; c++) {
      const k = a * prog(t, T.zwoelf + 0.6 + (r * 2 + c) * 0.5, 0.4);
      ctx.globalAlpha = k * 0.1;
      ctx.fillStyle = r === 0 && c === 0 ? SKY : r === 1 && c === 1 ? YEL : LAV;
      ctx.fillRect(x + 3, y + 3, CW[c] - 6, RH[r] - 6);
      ctx.globalAlpha = k * 0.7;
      ctx.strokeStyle = MIST;
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, CW[c], RH[r]);
      ctx.globalAlpha = 1;
      modeA.forEach((ma, mi) => label(ctx, [x + CW[c] / 2, y + RH[r] / 2], cellTxt(mi)[r][c], {size: 46, color: CHALK, alpha: k * ma, weight: 800, mono: true}));
      x += CW[c];
    }
    y += RH[r];
  }
  modeA.forEach((ma, mi) => {
    const k = a * prog(t, T.zwoelf, 0.5) * ma;
    label(ctx, [GX + CW[0] / 2, GY - 40], heads[mi][0][0], {size: 38, color: SKY, alpha: k, weight: 800, mono: true});
    label(ctx, [GX + CW[0] + CW[1] / 2, GY - 40], '+ ' + heads[mi][0][1], {size: 38, color: SKY, alpha: k, weight: 800, mono: true});
    label(ctx, [GX - 50, GY + RH[0] / 2], heads[mi][1][0], {size: 38, color: SKY, alpha: k, weight: 800, mono: true});
    label(ctx, [GX - 50, GY + RH[0] + RH[1] / 2], '+ ' + heads[mi][1][1], {size: 38, color: SKY, alpha: k, weight: 800, mono: true});
  });
  // Ergebnisse rechts
  const RX = 1520;
  label(ctx, [RX, 380], '12 · 13 = 156', {size: 40, color: CHALK, alpha: a * prog(t, T.zus, 0.5) * (1 - m2), weight: 800, mono: true, align: 'left'});
  label(ctx, [RX, 450], 'x² + 5x + 6', {size: 40, color: YEL, alpha: a * prog(t, T.mitX + 2.0, 0.5) * (1 - m2), weight: 800, mono: true, align: 'left'});
  label(ctx, [RX, 510], '1 5 6  =  1 5 6', {size: 30, color: MIST, alpha: a * prog(t, T.gleich, 0.5) * (1 - m2), weight: 700, mono: true, align: 'left'});
  label(ctx, [RX, 380], '17 · 18', {size: 40, color: CHALK, alpha: a * m2, weight: 800, mono: true, align: 'left'});
  label(ctx, [RX, 450], 'x² + 15x + 56', {size: 40, color: YEL, alpha: a * prog(t, T.sieb + 1.6, 0.5), weight: 800, mono: true, align: 'left'});
  label(ctx, [RX, 530], 'x = 10:', {size: 30, color: SKY, alpha: a * prog(t, T.erst, 0.5), weight: 700, align: 'left'});
  label(ctx, [RX, 590], '100 + 150 + 56', {size: 36, color: CHALK, alpha: a * prog(t, T.erst + 0.6, 0.5), weight: 700, mono: true, align: 'left'});
  label(ctx, [RX, 650], '= 306  (carry)', {size: 36, color: KOR, alpha: a * prog(t, T.erst + 1.6, 0.5), weight: 800, mono: true, align: 'left'});
  chip(ctx, [1360, 800], 'polynomials: never a carry', YEL, {alpha: a * prog(t, T.ohne, 0.5), size: 32});
  chip(ctx, [1360, 890], 'degrees add up:  x · x = x²', LAV, {alpha: a * prog(t, T.grad + 1.0, 0.5), size: 30});
};

/* ---------- Akt 3: schriftliche Division ---------- */
const NUM = ['1331 ÷ 11 = 121', '−11', ' 23', '−22', '  11', ' −11', '   0'];
const POL = ['(x³+3x²+3x+1) ÷ (x+1) = x²+2x+1', '−(x³+x²)', '   2x²+3x', ' −(2x²+2x)', '        x+1', '      −(x+1)', '           0'];
const ROWC = [CHALK, SKY, SKY, LAV, LAV, YEL, YEL];
const phaseDiv = (ctx: Ctx, t: number) => {
  const a = prog(t, T.div - 0.2, 0.6) * (1 - prog(t, T.teilt - 0.3, 0.5));
  if (a <= 0.005) return;
  NUM.forEach((s, i) => {
    const k = a * prog(t, T.e1331 + 0.2 + i * 0.75, 0.4);
    label(ctx, [720, 300 + i * 62], s, {size: 34, color: ROWC[i], alpha: k, weight: 700, mono: true, align: 'left'});
    const k2 = a * prog(t, (i === 0 ? T.pdiv : T.pdiv + 0.6) + i * 0.55, 0.4);
    label(ctx, [1110, 300 + i * 62], POL[i], {size: 28, color: ROWC[i], alpha: k2, weight: 700, mono: true, align: 'left'});
  });
  linePx(ctx, [1075, 270], [1075, 720], {color: MIST, alpha: a * 0.4, width: 2});
  label(ctx, [860, 800], 'remainder < divisor', {size: 32, color: MINT, alpha: a * prog(t, T.rest, 0.5), weight: 700});
  label(ctx, [1380, 800], 'degree of remainder < degree of divisor', {size: 32, color: MINT, alpha: a * prog(t, T.rest + 1.6, 0.5), weight: 700});
};

/* ---------- Akt 4 und 5: Rest = Wert, Nullstellen ---------- */
const GXo = 1000;
const GYo = 650;
const ux = 175;
const uy = 33;
const P = (x: number, y: number): XY => [GXo + x * ux, GYo - y * uy];
const phaseGraph = (ctx: Ctx, t: number) => {
  const a = prog(t, T.teilt - 0.2, 0.6) * (1 - prog(t, T.nur - 0.3, 0.5));
  if (a <= 0.005) return;
  // Achsen
  linePx(ctx, P(-0.2, 0), P(4.5, 0), {color: MIST, alpha: a * 0.7, width: 2.5});
  linePx(ctx, P(0, -6.5), [GXo, 300], {color: MIST, alpha: a * 0.7, width: 2.5});
  for (let x = 1; x <= 4; x++) label(ctx, [P(x, 0)[0] + 16, GYo + 26], String(x), {size: 24, color: CHALK, alpha: a * 0.8, weight: 600, mono: true});
  [-6, 6].forEach((y) => {
    linePx(ctx, [GXo - 8, P(0, y)[1]], [GXo + 8, P(0, y)[1]], {color: MIST, alpha: a * 0.7, width: 2});
    label(ctx, [GXo - 20, P(0, y)[1]], String(y).replace('-', '−'), {size: 24, color: CHALK, alpha: a * 0.8, weight: 600, mono: true, align: 'right'});
  });
  // Graph
  const d = prog(t, T.teilt + 0.4, 1.6);
  ctx.save();
  ctx.beginPath();
  ctx.rect(900, 300, 900, 600);
  ctx.clip();
  ctx.globalAlpha = a;
  ctx.strokeStyle = CHALK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  const N = 200;
  for (let i = 0; i <= N * d; i++) {
    const x = -0.1 + (4.4 * i) / N;
    const p = P(x, ev(F, x));
    if (i) ctx.lineTo(p[0], p[1]);
    else ctx.moveTo(p[0], p[1]);
  }
  ctx.stroke();
  ctx.restore();
  ctx.globalAlpha = 1;
  const g1 = life(t, T.teilt, T.null, 0.5, 0.4);
  const g2 = prog(t, T.null, 0.5);
  label(ctx, [1360, 190], 'f = x³ − 6x² + 11x − 6', {size: 36, color: CHALK, alpha: a * prog(t, T.teilt + 0.4, 0.5), weight: 800, mono: true});
  label(ctx, [1360, 250], 'f = (x − 4)(x² − 2x + 3) + 6', {size: 34, color: YEL, alpha: a * g1 * life(t, T.dieses, T.beim, 0.5, 0.3), weight: 800, mono: true});
  label(ctx, [1360, 250], 'f(4) = (4 − 4) · q(4) + 6 = 6', {size: 34, color: YEL, alpha: a * g1 * prog(t, T.beim, 0.5), weight: 800, mono: true});
  // Balken bei 4
  const bh = prog(t, T.setzt + 0.3, 0.9);
  const bA = a * g1 * prog(t, T.setzt, 0.4);
  if (bA > 0.005) {
    ctx.globalAlpha = bA * 0.8;
    ctx.fillStyle = YEL;
    const top = P(4, 6 * bh);
    ctx.fillRect(top[0] - 10, top[1], 20, GYo - top[1]);
    ctx.globalAlpha = 1;
    dotPx(ctx, P(4, 6), 11, YEL, bA * bh, bump(t, T.setzt + 1.3, 1.6) + bump(t, T.wert + 0.2, 1.6));
    label(ctx, [P(4, 6)[0] - 30, P(4, 6)[1] - 30], 'f(4) = 6 = remainder', {size: 30, color: YEL, alpha: bA * prog(t, T.setzt + 1.0, 0.5), weight: 800, align: 'right'});
  }
  // Nullstellen
  [1, 2, 3].forEach((r, i) => {
    const k = a * g2 * prog(t, T.unser + 0.6 + i * 0.5, 0.4);
    dotPx(ctx, P(r, 0), 12, MINT, k, bump(t, T.unser + 0.8 + i * 0.5, 1.2));
    label(ctx, [P(r, 0)[0], GYo + 64], 'remainder 0', {size: 22, color: MINT, alpha: k, weight: 700});
  });
  const f1 = prog(t, T.jede, 0.5);
  const f2 = prog(t, T.jede + 2.2, 0.5);
  label(ctx, [1360, 250], 'f = (x − 1)(x² − 5x + 6)', {size: 34, color: MINT, alpha: a * g2 * f1 * (1 - f2), weight: 800, mono: true});
  label(ctx, [1360, 250], 'f = (x − 1)(x − 2)(x − 3)', {size: 34, color: MINT, alpha: a * g2 * f2, weight: 800, mono: true});
  const deg = 3 - Math.floor(clamp((t - T.jede - 0.4) / 0.9) * 3 + 0.001);
  label(ctx, [1200, 380], `degree ${t < T.jede ? 3 : Math.max(0, deg)}`, {size: 36, color: LAV, alpha: a * g2 * prog(t, T.jede, 0.5), weight: 800, mono: true});
  label(ctx, [1200, 440], 'at most 3', {size: 28, color: YEL, alpha: a * g2 * prog(t, T.deshalb, 0.5), weight: 700});
  label(ctx, [1200, 480], 'roots', {size: 28, color: YEL, alpha: a * g2 * prog(t, T.deshalb, 0.5), weight: 700});
};

/* ---------- Akt 6: ℤ/6 ---------- */
const C6: XY = [1180, 540];
const phaseZ6 = (ctx: Ctx, t: number) => {
  const a = prog(t, T.nur - 0.2, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  const isR = (k: number) => ROOTS6.includes(k);
  clockFace(ctx, C6, 210, 6, {alpha: a, dot: 12, size: 32, col: (k) => (isR(k) && t > T.uhr + 1.2 + ROOTS6.indexOf(k) * 0.5 ? KOR : MIST)});
  ROOTS6.forEach((k, i) => pulse(ctx, clockPos(C6, 210, 6, k), KOR, a * prog(t, T.uhr + 1.2 + i * 0.5, 0.3) * (0.5 + 0.5 * bump(t, T.uhr + 1.4 + i * 0.5, 1.0)), 24));
  label(ctx, [C6[0], 200], 'x² − x = x(x − 1)  in ℤ/6', {size: 34, color: CHALK, alpha: a * prog(t, T.uhr, 0.5), weight: 800, mono: true});
  label(ctx, [1500, 420], 'degree 2', {size: 34, color: LAV, alpha: a * prog(t, T.uhr + 3.0, 0.5), weight: 800, align: 'left'});
  label(ctx, [1500, 480], '4 roots', {size: 34, color: KOR, alpha: a * prog(t, T.uhr + 3.0, 0.5), weight: 800, align: 'left'});
  label(ctx, [1500, 600], 'x = 3:  3 · 2 = 0', {size: 30, color: KOR, alpha: a * prog(t, T.dort, 0.5), weight: 700, mono: true, align: 'left'});
  label(ctx, [1500, 650], 'zero divisors', {size: 30, color: KOR, alpha: a * prog(t, T.dort + 0.6, 0.5), weight: 700, align: 'left'});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseDigits(ctx, t);
  phaseGrid(ctx, t);
  phaseDiv(ctx, t);
  phaseGraph(ctx, t);
  phaseZ6(ctx, t);
};
