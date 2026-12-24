// GR-V5: Abbildungen, die mitrechnen. Die Zahlengerade wird zur Wendel über der Uhr (3D); von oben ist das ℤ → ℤ/12.
// Das Quadrat „erst rechnen, dann abbilden“, Kern und Säulen als Nebenklassen, Injektivität, das Vorzeichen auf D₃
// und ℤ/2 ≅ {±1} als zwei Tafeln mit demselben Muster.
import {CamP, lerpCamP, makeCam, V3} from '../ds/canvas3d/camera';
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, glide, life, prog} from '../ds/motion';
import {frame} from '../ilg/kitLogic';
import {arrowPx, label, token, XY} from '../img/kitSet';
import {chip, CHALK, D3, KOR, LAV, MINT, MIST, mod, plateFlat, poseOf, SKY, table, YEL} from '../igr/kitGroup';
import {NMAX, NMIN} from './math';
import {T} from './timeline';

export const C5: XY = [1380, 540];

/* ---------- Wendel (3D) ---------- */
const RC = 3;
const PITCH = 1.2;
const zOf = (s: number) => 0.9 + ((s - NMIN) * PITCH) / 12;
const helix = (s: number): V3 => {
  const th = (2 * Math.PI * s) / 12;
  return [RC * Math.sin(th), RC * Math.cos(th), zOf(s)];
};
const lineP = (s: number): V3 => [(s - 7) * 0.16, -RC - 0.4, 2.4];
const floorP = (k: number): V3 => {
  const th = (2 * Math.PI * k) / 12;
  return [RC * Math.sin(th), RC * Math.cos(th), 0];
};
const P0: CamP = {th: 22, ph: 252, tg: [0, 0, 2.2], D: 20, u: 86, cx: 1390, cy: 600};
const PTOP: CamP = {th: 89.5, ph: 270, tg: [0, 0, 2.2], D: 220, u: 92, cx: 1390, cy: 540};
const camAt = (t: number): CamP => {
  if (t < T.diese) {
    const k = prog(t, T.vonoben, 1.8);
    return lerpCamP({...P0, ph: P0.ph + 0.6 * (t - T.wick)}, PTOP, k);
  }
  return {...P0, ph: P0.ph - 8 + 0.5 * (t - T.was)};
};
const phaseHelix = (ctx: Ctx, t: number) => {
  const a = (prog(t, T.wick, 0.8) * (1 - prog(t, T.diese - 0.2, 0.6)) + prog(t, T.was, 0.7)) * (1 - prog(t, T.zweitB - 0.3, 0.6));
  if (a <= 0.005) return;
  const cam = makeCam(camAt(t));
  const coil = t < T.diese ? prog(t, T.wick + 0.8, 3.2) : 1;
  const pos = (s: number): V3 => {
    const k = clamp(coil * 1.25 - ((s - NMIN) / (NMAX - NMIN)) * 0.25);
    const g = glide(k);
    const l = lineP(s);
    const h = helix(s);
    return [l[0] + (h[0] - l[0]) * g, l[1] + (h[1] - l[1]) * g, l[2] + (h[2] - l[2]) * g];
  };
  // Uhr am Boden
  const fl = a * prog(t, T.wick + 0.5, 0.8);
  ctx.globalAlpha = fl * 0.4;
  ctx.strokeStyle = MIST;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i <= 96; i++) {
    const p = cam.p(floorP((i / 96) * 12));
    if (i) ctx.lineTo(p[0], p[1]);
    else ctx.moveTo(p[0], p[1]);
  }
  ctx.stroke();
  ctx.globalAlpha = 1;
  // Hervorhebungen
  const top = prog(t, T.vonoben, 1.8) * (t < T.diese ? 1 : 0);
  const hiTop = (n: number) => (t < T.diese ? (mod(n, 12) === 2 && t > T.vierzehn ? YEL : mod(n, 12) === 9 && t > T.minus3 ? SKY : null) : null);
  const ker = t > T.was ? prog(t, T.schauen + 0.4, 0.6) : 0;
  const c2 = t > T.was ? prog(t, T.saeule2, 0.6) : 0;
  const hiC = (n: number) => (mod(n, 12) === 0 && ker > 0.5 ? YEL : mod(n, 12) === 2 && c2 > 0.5 ? SKY : null);
  const hi = (n: number) => hiTop(n) ?? hiC(n);
  for (let k = 0; k < 12; k++) {
    const p = cam.p(floorP(k));
    const c = (k === 0 && ker > 0.5) || (k === 2 && (c2 > 0.5 || (t < T.diese && t > T.vierzehn))) ? (k === 0 ? YEL : k === 2 && t < T.diese ? YEL : SKY) : k === 9 && t < T.diese && t > T.minus3 ? SKY : MIST;
    ctx.globalAlpha = fl;
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(p[0], p[1], 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    const q = cam.p([RC * 1.22 * Math.sin((2 * Math.PI * k) / 12), RC * 1.22 * Math.cos((2 * Math.PI * k) / 12), 0]);
    label(ctx, q, String(k), {size: 24, color: c === MIST ? CHALK : c, alpha: fl, weight: 800, mono: true});
  }
  // Lote
  const lot = a * prog(t, T.jede + 1.6, 0.8) * (1 - 0.6 * top);
  for (let n = NMIN; n <= NMAX; n++) {
    const h = hi(n);
    const la = lot * (h ? 0.9 : 0.22);
    if (la <= 0.005) continue;
    const p = cam.p(pos(n));
    const q = cam.p(floorP(mod(n, 12)));
    ctx.globalAlpha = la;
    ctx.strokeStyle = h ?? MIST;
    ctx.lineWidth = h ? 3 : 1.5;
    ctx.setLineDash(h ? [] : [4, 6]);
    ctx.beginPath();
    ctx.moveTo(p[0], p[1]);
    ctx.lineTo(q[0], q[1]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.globalAlpha = 1;
  // Band
  ctx.globalAlpha = a * 0.55;
  ctx.strokeStyle = SKY;
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i <= (NMAX - NMIN) * 6; i++) {
    const p = cam.p(pos(NMIN + i / 6));
    if (i) ctx.lineTo(p[0], p[1]);
    else ctx.moveTo(p[0], p[1]);
  }
  ctx.stroke();
  ctx.globalAlpha = 1;
  // Zahlen, hinten zuerst
  const ns = Array.from({length: NMAX - NMIN + 1}, (_, i) => NMIN + i).sort((x, y) => cam.depth(pos(y)) - cam.depth(pos(x)));
  for (const n of ns) {
    const p = cam.p(pos(n));
    const sc = cam.scale(pos(n)) / 86;
    const h = hi(n);
    const dimTop = h ? 1 : 1 - 0.75 * top;
    token(ctx, p, String(n), {alpha: a * dimTop, r: 20 * sc, size: 17 * sc, color: h ?? CHALK, ring: h ? 3 : 1.5, glow: h ? 0.5 : 0});
  }
  // Beschriftungen
  label(ctx, [1390, 960], '14 and 26 fall onto 2, −3 falls onto 9', {size: 30, color: YEL, alpha: a * life(t, T.vierzehn + 0.6, T.diese, 0.5, 0.3), weight: 700});
  label(ctx, [1390, 960], 'kernel: …, −12, 0, 12, 24, …', {size: 30, color: YEL, alpha: a * life(t, T.saeule, T.saeule2, 0.4, 0.3), weight: 700, mono: true});
  label(ctx, [1390, 960], '2 + kernel: …, −10, 2, 14, 26, …', {size: 30, color: SKY, alpha: a * life(t, T.saeule2 + 0.4, T.zweiZ, 0.4, 0.3), weight: 700, mono: true});
  label(ctx, [1390, 960], '14 − 2 = 12 lies in the kernel', {size: 30, color: YEL, alpha: a * life(t, T.diff, T.zweitB, 0.4, 0.3), weight: 700, mono: true});
  const dd = a * life(t, T.diff, T.zweitB, 0.4, 0.3);
  if (dd > 0.005) {
    const p2 = cam.p(pos(2));
    const p14 = cam.p(pos(14));
    arrowPx(ctx, [p2[0] + 30, p2[1]], [p14[0] + 30, p14[1]], {color: YEL, alpha: dd, width: 4, head: 14, bend: -30, draw: prog(t, T.diff + 0.2, 0.7)});
  }
  void SKY;
};

/* ---------- das Quadrat ---------- */
const TL: XY = [1080, 400];
const TR: XY = [1680, 400];
const BL: XY = [1080, 760];
const BR: XY = [1680, 760];
const phaseSquare = (ctx: Ctx, t: number) => {
  const a = prog(t, T.diese, 0.6) * (1 - prog(t, T.was - 0.3, 0.6));
  if (a <= 0.005) return;
  label(ctx, [880, 400], 'ℤ', {size: 40, color: MIST, alpha: a, weight: 800});
  label(ctx, [880, 760], 'ℤ/12', {size: 34, color: MIST, alpha: a, weight: 800});
  const top = prog(t, T.neun + 0.2, 0.8);
  const right = prog(t, T.neun + 2.2, 0.8);
  const left = prog(t, T.bildet + 0.4, 0.8);
  const bottom = prog(t, T.auf + 0.4, 0.8);
  const meet = bump(t, T.erst + 0.3, 1.8);
  chip(ctx, TL, '9 + 5', CHALK, {alpha: a * prog(t, T.neun, 0.4), size: 34});
  token(ctx, TR, '14', {alpha: a * top, r: 46, size: 34, color: CHALK});
  chip(ctx, BL, '9 + 5', SKY, {alpha: a * left, size: 34});
  token(ctx, BR, '2', {alpha: a * Math.max(right, bottom), r: 46, size: 38, color: YEL, glow: meet});
  arrowPx(ctx, [TL[0] + 110, TL[1]], [TR[0] - 60, TR[1]], {color: CHALK, alpha: a, width: 4, head: 18, draw: top});
  label(ctx, [1380, 360], 'calculate', {size: 28, color: CHALK, alpha: a * top, weight: 700});
  arrowPx(ctx, [TR[0], TR[1] + 60], [BR[0], BR[1] - 60], {color: YEL, alpha: a, width: 4, head: 18, draw: right});
  label(ctx, [TR[0] + 30, 580], 'map', {size: 28, color: YEL, alpha: a * right, weight: 700, align: 'left'});
  arrowPx(ctx, [TL[0], TL[1] + 40], [BL[0], BL[1] - 40], {color: SKY, alpha: a, width: 4, head: 18, draw: left});
  label(ctx, [TL[0] - 30, 580], 'map', {size: 28, color: SKY, alpha: a * left, weight: 700, align: 'right'});
  arrowPx(ctx, [BL[0] + 110, BL[1]], [BR[0] - 60, BR[1]], {color: SKY, alpha: a, width: 4, head: 18, draw: bottom});
  label(ctx, [1380, 800], 'calculate on the clock', {size: 28, color: SKY, alpha: a * bottom, weight: 700});
  label(ctx, [1380, 900], 'homomorphism', {size: 38, color: YEL, alpha: a * prog(t, T.so + 0.6, 0.5), weight: 800});
};

/* ---------- Vorzeichen ---------- */
const GX = [1000, 1160, 1320];
const GY = [420, 660];
const phaseSign = (ctx: Ctx, t: number) => {
  const a = prog(t, T.zweitB, 0.6) * (1 - prog(t, T.ist - 0.3, 0.6));
  if (a <= 0.005) return;
  D3.forEach((d, i) => {
    const c: XY = [GX[i % 3], GY[i < 3 ? 0 : 1]];
    plateFlat(ctx, c, 64, poseOf(d.p), {alpha: a * prog(t, T.zweitB + 0.2 + i * 0.1, 0.5), size: 20});
    const s = d.side > 0;
    chip(ctx, [c[0], c[1] + 92], s ? '+1' : '−1', s ? SKY : LAV, {alpha: a * prog(t, s ? T.plus : T.minus, 0.5), size: 24});
  });
  frame(ctx, [915, 335, 1405, 545], YEL, a * prog(t, T.kern2, 0.5), {width: 3, r: 20});
  label(ctx, [1160, 310], 'kernel: the rotations', {size: 28, color: YEL, alpha: a * prog(t, T.kern2 + 0.4, 0.5), weight: 700});
  const at = (i: number, j: number) => (i === 1 && j === 1 ? T.mm : T.regel + 0.6 + (i + j) * 0.4);
  table(ctx, 1480, 380, 120, '·', ['+1', '−1'], [['+1', '−1'], ['−1', '+1']], {
    alpha: a * prog(t, T.regel, 0.6),
    size: 34,
    fill: (i, j) => (i === j ? SKY : LAV),
    cellA: (i, j) => prog(t, at(i, j), 0.5) * (1 + 0.3 * (i === 1 && j === 1 ? bump(t, T.mm + 0.2, 1.4) : 0)),
  });
};

/* ---------- Isomorphismus ---------- */
const phaseIso = (ctx: Ctx, t: number) => {
  const a = prog(t, T.ist, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  const fill = (i: number, j: number) => (i === j ? MINT : LAV);
  const ka = a * prog(t, T.ist + 0.6, 0.6);
  label(ctx, [1130, 330], 'ℤ/2 with +', {size: 30, color: CHALK, alpha: ka, weight: 700});
  label(ctx, [1610, 330], '{+1, −1} with ·', {size: 30, color: CHALK, alpha: a * prog(t, T.dann + 0.6, 0.6), weight: 700});
  table(ctx, 1000, 380, 130, '+', ['0', '1'], [['0', '1'], ['1', '0']], {alpha: ka, size: 36, fill});
  table(ctx, 1480, 380, 130, '·', ['+1', '−1'], [['+1', '−1'], ['−1', '+1']], {alpha: a * prog(t, T.dann + 0.6, 0.6), size: 34, fill});
  const rn = a * prog(t, T.tafel + 2.0, 0.6);
  label(ctx, [1370, 820], '0 ↔ +1      1 ↔ −1', {size: 34, color: YEL, alpha: rn, weight: 800, mono: true});
  label(ctx, [1370, 890], 'the same pattern, different names', {size: 30, color: YEL, alpha: a * prog(t, T.tafel + 3.2, 0.5), weight: 700});
  void KOR;
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseHelix(ctx, t);
  phaseSquare(ctx, t);
  phaseSign(ctx, t);
  phaseIso(ctx, t);
};
