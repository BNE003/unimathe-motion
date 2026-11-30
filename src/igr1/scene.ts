// GR-V1: Drei Welten, vier Regeln. Dreieck (nur Drehungen), Uhr ℤ/12 und Zahlengerade nebeneinander: verknüpfen,
// Nichtstun, Rückgängig mit dem Quantorenspiel, Klammern auf zwei Uhren, Gegenbeispiele, die drei Regelkarten.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, life, prog} from '../ds/motion';
import {frame, roleChip, dotPx} from '../ilg/kitLogic';
import {arrowPx, cross, label, linePx, XY} from '../img/kitSet';
import {CHALK, chip, clockArc, clockFace, clockHand, clockPos, I3, KOR, LAV, MINT, MIST, plateFlat, pose, SKY, YEL} from '../igr/kitGroup';
import './math';
import {T} from './timeline';

export const C1: XY = [1370, 540];

/* ---------- Zahlengerade ---------- */
type NL = {x0: number; y: number; u: number; from: number; to: number};
const nx = (L: NL, v: number) => L.x0 + (v - L.from) * L.u;
const numLine = (ctx: Ctx, L: NL, alpha: number, size = 20, hi: (v: number) => string | null = () => null) => {
  if (alpha <= 0.005) return;
  linePx(ctx, [nx(L, L.from) - 14, L.y], [nx(L, L.to) + 14, L.y], {color: MIST, alpha: alpha * 0.7, width: 2.5});
  for (let v = L.from; v <= L.to; v++) {
    const c = hi(v);
    linePx(ctx, [nx(L, v), L.y - 8], [nx(L, v), L.y + 8], {color: c ?? MIST, alpha: alpha * 0.8, width: 2});
    label(ctx, [nx(L, v), L.y + 30], String(v), {size, color: c ?? CHALK, alpha: alpha * (c ? 1 : 0.75), weight: 600, mono: true});
  }
};
const hop = (ctx: Ctx, L: NL, a: number, b: number, o: {alpha: number; color: string; draw: number; up?: boolean; dash?: [number, number]; width?: number}) =>
  arrowPx(ctx, [nx(L, a), L.y - 6], [nx(L, b), L.y - 6], {color: o.color, alpha: o.alpha, width: o.width ?? 4, head: 14, bend: (o.up === false ? 1 : -1) * Math.min(60, 10 + Math.abs(b - a) * L.u * 0.28) * Math.sign(b - a || 1), draw: o.draw, dash: o.dash});

/* ---------- drei Welten ---------- */
const TRI: XY = [985, 450];
const CLK: XY = [1290, 450];
const LINE: NL = {x0: 1525, y: 450, u: 32, from: -2, to: 8};
const phaseWorlds = (ctx: Ctx, t: number) => {
  const a = prog(t, T.drei, 0.6) * (1 - prog(t, T.vierte - 0.3, 0.6));
  if (a <= 0.005) return;
  const aT = a * prog(t, T.dreieck, 0.6);
  const aC = a * prog(t, T.uhr, 0.6);
  const aL = a * prog(t, T.zahlen, 0.6);
  label(ctx, [TRI[0], 250], 'Dreieck', {size: 28, color: MIST, alpha: aT, weight: 700});
  label(ctx, [CLK[0], 250], 'Uhr', {size: 28, color: MIST, alpha: aC, weight: 700});
  label(ctx, [nx(LINE, 3), 250], 'ganze Zahlen', {size: 28, color: MIST, alpha: aL, weight: 700});
  // Abschnitte
  const s1 = life(t, T.ueberall, T.nichts - 0.2, 0.4, 0.4);
  const s2 = life(t, T.nichts, T.rueck - 0.2, 0.4, 0.4);
  const s3 = life(t, T.rueck, T.vierte, 0.4, 0.4);
  const yA = 620;
  const yB = 665;

  // Dreieck
  let M = I3;
  if (t < T.nichts) M = pose([{kind: 'r', at: T.zweimal + 0.3, dur: 0.9}, {kind: 'r', at: T.zweimal + 1.6, dur: 0.9}], t, (x) => x * x * (3 - 2 * x));
  else if (t >= T.rueck) M = pose([{kind: 'r', at: T.hundert + 0.2, dur: 0.9}, {kind: 'r', at: T.hundert + 1.4, dur: 0.9}, {kind: 'r', at: T.hundert + 2.4, dur: 0.9}], t, (x) => x * x * (3 - 2 * x));
  const ring = s2 * prog(t, T.nichts + 0.6, 0.5);
  plateFlat(ctx, TRI, 95, M, {alpha: aT, outline: 1, ring: MINT, ringA: ring, glow: s2 * bump(t, T.wichtig + 1.2, 1.4)});
  label(ctx, [TRI[0], yA], '120° + 120°', {size: 26, color: CHALK, alpha: aT * s1 * prog(t, T.zweimal + 0.4, 0.5), weight: 700});
  label(ctx, [TRI[0], yB], '= 240°', {size: 28, color: YEL, alpha: aT * s1 * prog(t, T.zweimal + 2.5, 0.5), weight: 800});
  label(ctx, [TRI[0], yA], '0°', {size: 30, color: MINT, alpha: aT * ring, weight: 800});
  label(ctx, [TRI[0], yA], '120°', {size: 26, color: SKY, alpha: aT * s3 * prog(t, T.hundert + 0.3, 0.5), weight: 700});
  label(ctx, [TRI[0], yB], 'zurück mit 240°', {size: 24, color: SKY, alpha: aT * s3 * prog(t, T.hundert + 1.4, 0.5), weight: 700});

  // Uhr
  const hi = (k: number) => {
    if (s1 > 0.5 && t > T.neun + 2.0 && k === 2) return YEL;
    if (s2 > 0.5 && k === 0) return MINT;
    return MIST;
  };
  clockFace(ctx, CLK, 105, 12, {alpha: aC, dot: 7, size: 20, col: hi, glow: (k) => (s2 > 0.5 ? [3, 7, 10].map((q, i) => (q === k ? bump(t, T.wichtig + 0.6 + i * 0.5, 0.9) : 0)).reduce((x, y) => x + y, 0) : 0)});
  if (s1 > 0.005) {
    const k = 9 + 5 * prog(t, T.neun + 0.9, 1.0);
    clockArc(ctx, CLK, 105, 12, 9, 5, {alpha: aC * s1, color: SKY, draw: prog(t, T.neun + 0.9, 1.0), off: 18, width: 4});
    clockHand(ctx, CLK, 105, 12, k, {alpha: aC * s1 * prog(t, T.neun, 0.4), color: k > 13.9 ? YEL : CHALK, width: 5});
    label(ctx, [CLK[0], yA], '9 + 5', {size: 26, color: CHALK, alpha: aC * s1 * prog(t, T.neun + 0.3, 0.5), weight: 700, mono: true});
    label(ctx, [CLK[0], yB], '= 2', {size: 28, color: YEL, alpha: aC * s1 * prog(t, T.neun + 2.0, 0.5), weight: 800, mono: true});
  }
  if (s2 > 0.005) {
    clockHand(ctx, CLK, 105, 12, 0, {alpha: aC * s2 * prog(t, T.nichts + 1.4, 0.4), color: MINT, width: 5});
    label(ctx, [CLK[0], yA], '+ 0 Stunden', {size: 26, color: MINT, alpha: aC * s2 * prog(t, T.nichts + 1.4, 0.5), weight: 800});
  }
  if (s3 > 0.005) {
    const d1 = prog(t, T.fuenfS, 0.9);
    const d2 = prog(t, T.fuenfS + 1.1, 1.0);
    clockArc(ctx, CLK, 105, 12, 0, 5, {alpha: aC * s3, color: SKY, draw: d1, off: 18, width: 4});
    clockArc(ctx, CLK, 105, 12, 5, 7, {alpha: aC * s3, color: SKY, draw: d2, off: 36, width: 3.5, dash: [10, 8]});
    clockHand(ctx, CLK, 105, 12, 5 * d1 + 7 * d2, {alpha: aC * s3 * prog(t, T.fuenfS - 0.3, 0.4), color: d2 > 0.98 ? MINT : CHALK, width: 5});
    label(ctx, [CLK[0], yA], '5 + 7 = 0', {size: 26, color: SKY, alpha: aC * s3 * prog(t, T.fuenfS + 1.6, 0.5), weight: 700, mono: true});
  }

  // Zahlengerade
  numLine(ctx, LINE, aL, 20, (v) => {
    if (s1 > 0.5 && t > T.dreiplus + 1.4 && v === 7) return YEL;
    if (s2 > 0.5 && v === 0) return MINT;
    return null;
  });
  if (s1 > 0.005) {
    dotPx(ctx, [nx(LINE, 3), LINE.y], 9, CHALK, aL * s1 * prog(t, T.dreiplus, 0.4));
    hop(ctx, LINE, 3, 7, {alpha: aL * s1, color: SKY, draw: prog(t, T.dreiplus + 0.5, 0.8)});
    label(ctx, [nx(LINE, 3), yA], '3 + 4', {size: 26, color: CHALK, alpha: aL * s1 * prog(t, T.dreiplus + 0.2, 0.5), weight: 700, mono: true});
    label(ctx, [nx(LINE, 3), yB], '= 7', {size: 28, color: YEL, alpha: aL * s1 * prog(t, T.dreiplus + 1.4, 0.5), weight: 800, mono: true});
  }
  if (s2 > 0.005) {
    dotPx(ctx, [nx(LINE, 0), LINE.y], 9, MINT, aL * s2 * prog(t, T.nichts + 2.2, 0.4), bump(t, T.nichts + 2.4, 1.2));
    label(ctx, [nx(LINE, 3), yA], '+ 0', {size: 28, color: MINT, alpha: aL * s2 * prog(t, T.nichts + 2.2, 0.5), weight: 800, mono: true});
    [-2, 2, 5].forEach((v, i) => dotPx(ctx, [nx(LINE, v), LINE.y], 8, MINT, aL * s2 * bump(t, T.wichtig + 0.6 + i * 0.5, 0.9), 1));
  }
  if (s3 > 0.005) {
    hop(ctx, LINE, 0, 3, {alpha: aL * s3, color: SKY, draw: prog(t, T.plusD, 0.7)});
    hop(ctx, LINE, 3, 0, {alpha: aL * s3, color: SKY, draw: prog(t, T.plusD + 0.9, 0.7), up: false, dash: [10, 8]});
    label(ctx, [nx(LINE, 3), yA], '3 + (−3) = 0', {size: 26, color: SKY, alpha: aL * s3 * prog(t, T.plusD + 1.4, 0.5), weight: 700, mono: true});
  }

  // in der Welt bleiben
  const st = a * life(t, T.bleibt, T.nichts - 0.3, 0.5, 0.4);
  frame(ctx, [TRI[0] - 130, 290, TRI[0] + 130, 700], YEL, st, {width: 3, r: 22});
  frame(ctx, [CLK[0] - 165, 290, CLK[0] + 165, 700], YEL, st * prog(t, T.bleibt + 1.3, 0.4), {width: 3, r: 22});
  frame(ctx, [LINE.x0 - 26, 290, nx(LINE, LINE.to) + 26, 700], YEL, st * prog(t, T.bleibt + 2.4, 0.4), {width: 3, r: 22});
  label(ctx, [1400, 760], 'Das Ergebnis bleibt in seiner Welt.', {size: 30, color: YEL, alpha: st * prog(t, T.bleibt + 0.4, 0.5), weight: 700});

  // Quantorenspiel
  const q2 = s2 * prog(t, T.quant, 0.6);
  if (q2 > 0.005) {
    roleChip(ctx, [1140, 820], 'du', {alpha: q2, active: life(t, T.erst, T.erst + 1.6, 0.3, 0.3), text: '1. du wählst e', size: 28});
    arrowPx(ctx, [1290, 820], [1420, 820], {color: MIST, alpha: q2, width: 3, head: 14});
    roleChip(ctx, [1600, 820], 'gegner', {alpha: q2, active: life(t, T.erst + 1.6, T.rueck, 0.3, 0.3), text: '2. Gegner wählt a', size: 28});
    label(ctx, [1370, 900], 'ein e für alle', {size: 28, color: MINT, alpha: q2 * prog(t, T.erst + 2.4, 0.5), weight: 700});
  }
  const q3 = s3 * prog(t, T.umgek, 0.6);
  if (q3 > 0.005) {
    roleChip(ctx, [1140, 820], 'gegner', {alpha: q3, active: life(t, T.erstk, T.erstk + 1.6, 0.3, 0.3), text: '1. Gegner wählt a', size: 28});
    arrowPx(ctx, [1310, 820], [1430, 820], {color: MIST, alpha: q3, width: 3, head: 14});
    roleChip(ctx, [1610, 820], 'du', {alpha: q3, active: life(t, T.erstk + 1.6, T.vierte, 0.3, 0.3), text: '2. du wählst a⁻¹', size: 28});
    label(ctx, [1370, 900], 'jedes a hat sein eigenes a⁻¹', {size: 28, color: SKY, alpha: q3 * prog(t, T.jedes, 0.5), weight: 700});
  }
};

/* ---------- Klammern ---------- */
const CL: XY = [1110, 430];
const CR: XY = [1630, 430];
const phaseAssoc = (ctx: Ctx, t: number) => {
  const a = prog(t, T.vierte, 0.6) * (1 - prog(t, T.selbst - 0.3, 0.6));
  if (a <= 0.005) return;
  const R = 110;
  const done = prog(t, T.klam, 0.4);
  const col = (k: number) => (done > 0.5 && k === 9 ? YEL : MIST);
  clockFace(ctx, CL, R, 12, {alpha: a, dot: 7, size: 20, col});
  clockFace(ctx, CR, R, 12, {alpha: a * prog(t, T.fs - 0.4, 0.6), dot: 7, size: 20, col});
  // links: erst 9 + 5, dann + 7
  const d1 = prog(t, T.nf + 0.3, 0.9);
  const d2 = prog(t, T.nf + 1.5, 1.0);
  clockArc(ctx, CL, R, 12, 9, 5, {alpha: a, color: SKY, draw: d1, off: 18, width: 4});
  clockArc(ctx, CL, R, 12, 2, 7, {alpha: a, color: LAV, draw: d2, off: 36, width: 4});
  clockHand(ctx, CL, R, 12, 9 + 5 * d1 + 7 * d2, {alpha: a * prog(t, T.nf, 0.4), color: done > 0.5 ? YEL : CHALK, width: 5});
  label(ctx, [CL[0], 620], '(9 + 5) + 7', {size: 30, color: CHALK, alpha: a * prog(t, T.nf, 0.5), weight: 700, mono: true});
  label(ctx, [CL[0], 668], '= 2 + 7 = 9', {size: 30, color: YEL, alpha: a * prog(t, T.nf + 2.4, 0.5), weight: 800, mono: true});
  // rechts: erst 5 + 7 = 0, dann 9 + 0
  const r1 = prog(t, T.fs + 0.4, 1.4);
  clockArc(ctx, CR, R, 12, 9, 12, {alpha: a * (1 - prog(t, T.fs + 2.0, 0.5)) * 0.7, color: LAV, draw: r1, off: 18, width: 3.5, dash: [8, 8]});
  clockHand(ctx, CR, R, 12, 9, {alpha: a * prog(t, T.fs, 0.4), color: done > 0.5 ? YEL : CHALK, width: 5});
  label(ctx, [CR[0], 620], '9 + (5 + 7)', {size: 30, color: CHALK, alpha: a * prog(t, T.fs, 0.5), weight: 700, mono: true});
  label(ctx, [CR[0], 668], '= 9 + 0 = 9', {size: 30, color: YEL, alpha: a * prog(t, T.fs + 2.2, 0.5), weight: 800, mono: true});
  label(ctx, [(CL[0] + CR[0]) / 2, 430], '=', {size: 64, color: YEL, alpha: a * done, weight: 800});
  // Bewegungen: dieselbe Folge, nur anders geklammert
  const b = a * prog(t, T.bew, 0.6);
  if (b > 0.005) {
    const xs = [1120, 1370, 1620];
    xs.forEach((x, i) => chip(ctx, [x, 850], `Bewegung ${i + 1}`, CHALK, {alpha: b * prog(t, T.bew + i * 0.25, 0.4), size: 26}));
    arrowPx(ctx, [1215, 850], [1272, 850], {color: MIST, alpha: b, width: 3, head: 12});
    arrowPx(ctx, [1465, 850], [1522, 850], {color: MIST, alpha: b, width: 3, head: 12});
    const k1 = prog(t, T.bew + 1.6, 0.5);
    const k2 = prog(t, T.bew + 3.0, 0.5);
    linePx(ctx, [1030, 910], [1460, 910], {color: SKY, alpha: b * k1, width: 4});
    linePx(ctx, [1280, 790], [1710, 790], {color: LAV, alpha: b * k2, width: 4});
    label(ctx, [1370, 960], 'dieselbe Folge, nur anders geklammert', {size: 26, color: YEL, alpha: b * prog(t, T.bew + 4.2, 0.5), weight: 700});
  }
};

/* ---------- Gegenbeispiele ---------- */
const NL2: NL = {x0: 1010, y: 520, u: 110, from: -1, to: 6};
const phaseCounter = (ctx: Ctx, t: number) => {
  const a = prog(t, T.selbst, 0.6) * (1 - prog(t, T.def - 0.3, 0.6));
  if (a <= 0.005) return;
  const sub = 1 - prog(t, T.mult - 0.2, 0.5);
  numLine(ctx, NL2, a, 24, (v) => {
    if (sub > 0.5 && ((v === 1 && t > T.minus2 - 0.4) || (v === 3 && t > T.minus2 + 2.6))) return KOR;
    if (sub < 0.5 && (v === 2 || v === 1)) return v === 2 ? SKY : MINT;
    return null;
  });
  label(ctx, [1370, 300], '(ℤ, −)', {size: 34, color: CHALK, alpha: a * sub, weight: 700});
  if (sub > 0.005) {
    const s = a * sub;
    dotPx(ctx, [nx(NL2, 5), NL2.y], 10, CHALK, s * prog(t, T.selbst + 1.2, 0.4));
    hop(ctx, NL2, 5, 2, {alpha: s, color: SKY, draw: prog(t, T.selbst + 1.6, 0.8)});
    hop(ctx, NL2, 2, 1, {alpha: s, color: SKY, draw: prog(t, T.selbst + 2.8, 0.6)});
    label(ctx, [nx(NL2, 3.5), 380], '(5 − 3) − 1 = 1', {size: 30, color: KOR, alpha: s * prog(t, T.minus2 - 0.4, 0.5), weight: 700, mono: true});
    label(ctx, [nx(NL2, 4), 660], '3 − 1 = 2', {size: 26, color: LAV, alpha: s * prog(t, T.minus2 + 0.3, 0.5), weight: 600, mono: true});
    hop(ctx, NL2, 5, 3, {alpha: s, color: LAV, draw: prog(t, T.minus2 + 1.4, 0.8), up: false});
    label(ctx, [nx(NL2, 3.5), 720], '5 − (3 − 1) = 3', {size: 30, color: KOR, alpha: s * prog(t, T.minus2 + 2.6, 0.5), weight: 700, mono: true});
  }
  const m = a * prog(t, T.mult, 0.6);
  if (m > 0.005) {
    label(ctx, [1370, 300], '(ℤ, ·)', {size: 34, color: CHALK, alpha: m, weight: 700});
    dotPx(ctx, [nx(NL2, 1), NL2.y], 11, MINT, m * prog(t, T.mult + 0.8, 0.4), bump(t, T.mult + 1.0, 1.2));
    label(ctx, [nx(NL2, 1), 440], 'neutral: 1', {size: 26, color: MINT, alpha: m * prog(t, T.mult + 0.8, 0.5), weight: 700});
    dotPx(ctx, [nx(NL2, 2), NL2.y], 11, SKY, m * prog(t, T.mult + 2.2, 0.4));
    label(ctx, [nx(NL2, 2.6), 380], '2 · x = 1 ?', {size: 30, color: SKY, alpha: m * prog(t, T.mult + 2.4, 0.5), weight: 700, mono: true});
    const h = prog(t, T.halb, 0.6);
    ctx.globalAlpha = m * h;
    ctx.strokeStyle = KOR;
    ctx.lineWidth = 3;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.arc(nx(NL2, 0.5), NL2.y, 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    label(ctx, [nx(NL2, 0.5), 470], '½', {size: 34, color: KOR, alpha: m * h, weight: 800});
    cross(ctx, [nx(NL2, 0.5), 650], 20, KOR, m * prog(t, T.halb + 0.8, 0.4));
    label(ctx, [nx(NL2, 0.5), 710], '½ ist keine ganze Zahl', {size: 28, color: KOR, alpha: m * prog(t, T.halb + 0.8, 0.5), weight: 700});
  }
};

/* ---------- Definition ---------- */
const CARDS = [
  {k: '(G1)', t: 'Klammern egal', c: CHALK, at: () => T.gruppe + 2.6},
  {k: '(G2)', t: 'Nichtstun e', c: MINT, at: () => T.gruppe + 4.0},
  {k: '(G3)', t: 'Rückgängig a⁻¹', c: SKY, at: () => T.gruppe + 5.4},
];
const phaseDef = (ctx: Ctx, t: number) => {
  const a = prog(t, T.def, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  const f = a * prog(t, T.gruppe + 0.6, 0.6);
  frame(ctx, [930, 640, 1810, 720], YEL, f, {width: 3, r: 16, fill: 0.08});
  label(ctx, [1370, 680], 'Verknüpfung auf G', {size: 30, color: YEL, alpha: f, weight: 700});
  CARDS.forEach((c, i) => {
    const x = 1080 + i * 290;
    const k = a * prog(t, c.at(), 0.5);
    frame(ctx, [x - 130, 420, x + 130, 610], c.c, k, {width: 3, r: 18, fill: 0.08});
    label(ctx, [x, 475], c.k, {size: 30, color: c.c, alpha: k, weight: 800});
    label(ctx, [x, 550], c.t, {size: 27, color: CHALK, alpha: k, weight: 700});
  });
  const kc = a * prog(t, T.komm, 0.5);
  label(ctx, [1260, 890], 'wird nicht verlangt', {size: 26, color: MIST, alpha: kc * prog(t, T.komm + 1.2, 0.5), weight: 700});
  const fl = a * prog(t, T.sobald, 0.5);
  plateFlat(ctx, [1610, 840], 62, pose([{kind: 's', at: T.sobald + 0.6, dur: 1.2}], t, (x) => x * x * (3 - 2 * x)), {alpha: fl, size: 20});
  label(ctx, [1610, 930], 'beim Wenden nicht', {size: 24, color: KOR, alpha: fl * prog(t, T.sobald + 1.6, 0.5), weight: 700});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseWorlds(ctx, t);
  phaseAssoc(ctx, t);
  phaseCounter(ctx, t);
  phaseDef(ctx, t);
  void clamp;
  void clockPos;
};
