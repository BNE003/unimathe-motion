// MG-V2: Teilmenge Element für Element prüfen, dann drei Schalter, dann der Würfel {0, 1}³.
// Gedreht, bis ∅ unten und {1, 2, 3} oben steht, ordnen sich die Ecken nach ihrer Größe (1, 3, 3, 1).
import {Cam, CamP, camPath, makeCam, V3} from '../ds/canvas3d/camera';
import {Ctx, glowStroke} from '../ds/canvas3d/draw';
import {bump, clamp, easeOut, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {check, cross, hull, label, linePx, token, XY} from '../img/kitSet';
import {Bits, CORNERS, EDGES, setLabel, size, turn} from './math';
import {T} from './timeline';

/* ---------- Teilmenge prüfen ---------- */
const CB: XY = [1500, 560];
const CA: XY = [1010, 560];
const BPOS: XY[] = [
  [1340, 470],
  [1490, 410],
  [1640, 480],
  [1400, 660],
  [1590, 670],
];
const APOS: XY[] = [
  [1010, 470],
  [1010, 650],
];
const phaseSub = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.wieviele, 0.7));
  if (a <= 0.005) return;
  hull(ctx, CB, [300, 230], {color: MATH.lavender.base, alpha: a, fill: 0.07});
  label(ctx, [CB[0] + 250, CB[1] - 190], 'B', {size: 42, color: MATH.lavender.base, alpha: a, weight: 700});
  BPOS.forEach((p, i) => token(ctx, p, String(i + 1), {alpha: a * prog(t, T.teil + 0.3 + i * 0.1, 0.4), color: MATH.lavender.base}));
  const empty = prog(t, T.leer, 0.6);
  hull(ctx, CA, [110, 190], {color: MATH.sky.base, alpha: a * prog(t, T.teil + 0.8, 0.6), fill: 0.07, glow: bump(t, T.deshalb + 0.4, 1.6)});
  label(ctx, [CA[0] - 70, CA[1] - 160], 'A', {size: 42, color: MATH.sky.base, alpha: a * prog(t, T.teil + 0.8, 0.6), weight: 700});
  const six = prog(t, T.sechs, 0.5);
  // Element 2 → Partner 2
  const l2 = life(t, T.gut, T.sechs, 0.6, 0.3) + life(t, T.sechs + 0.6, T.leer, 0.6, 0.3);
  linePx(ctx, [APOS[0][0] + 36, APOS[0][1]], [BPOS[1][0] - 36, BPOS[1][1]], {color: MATH.mint.base, alpha: a * 0.9 * clamp(l2), width: 3, dash: [10, 8]});
  // Element 4 → Partner 4, später 6 ohne Partner
  const l4 = life(t, T.gut + 1.0, T.sechs, 0.6, 0.3);
  linePx(ctx, [APOS[1][0] + 36, APOS[1][1]], [BPOS[3][0] - 36, BPOS[3][1]], {color: MATH.mint.base, alpha: a * 0.9 * l4, width: 3, dash: [10, 8]});
  const l6 = life(t, T.sechs + 1.4, T.leer, 0.8, 0.3);
  const reach = prog(t, T.sechs + 1.4, 0.9, easeOut);
  linePx(ctx, [APOS[1][0] + 36, APOS[1][1]], [APOS[1][0] + 36 + 170 * reach, APOS[1][1] + 20 * reach], {color: MATH.coral.base, alpha: a * 0.9 * l6, width: 3, dash: [10, 8]});
  cross(ctx, [APOS[1][0] + 226, APOS[1][1] + 22], 30, MATH.coral.base, a * l6 * prog(t, T.sechs + 2.2, 0.4));
  BPOS.forEach((p, i) => {
    const hit = i === 1 ? clamp(l2) : i === 3 ? l4 : 0;
    if (hit > 0.01) token(ctx, p, String(i + 1), {alpha: a * hit, color: MATH.mint.base, glow: 0.6 * hit});
  });
  token(ctx, APOS[0], '2', {alpha: a * prog(t, T.pruefen, 0.4) * (1 - empty), color: l2 > 0.5 ? MATH.mint.base : MATH.sky.base});
  token(ctx, APOS[1], '4', {alpha: a * prog(t, T.pruefen + 0.2, 0.4) * (1 - six), color: l4 > 0.5 ? MATH.mint.base : MATH.sky.base});
  token(ctx, APOS[1], '6', {alpha: a * six * (1 - empty), color: l6 > 0.5 ? MATH.coral.base : MATH.sky.base});
  check(ctx, [CA[0] + 90, CA[1] - 210], 40, MATH.mint.base, a * prog(t, T.deshalb + 0.3, 0.4), prog(t, T.deshalb + 0.3, 0.6));
};

/* ---------- Drei Schalter ---------- */
export const SW_X = [1000, 1160, 1320];
const SW_Y = 470;
const RES: XY = [1650, 480];
const RES_SLOT: XY[] = [
  [1565, 450],
  [1655, 545],
  [1745, 450],
];
const bitsAt = (t: number): Bits => {
  if (t < T.stellung) return [0, 0, 0];
  if (t < T.aus) {
    const i = Math.min(7, Math.floor((t - T.stellung) / 0.46));
    return [i & 1, (i >> 1) & 1, (i >> 2) & 1];
  }
  if (t < T.einsdrei + 0.4) return [0, 0, 0];
  return [1, 0, 1];
};
// weich: Mittel über die letzten 0,18 s
const softBit = (t: number, j: number) => {
  let s = 0;
  for (let k = 0; k < 6; k++) s += bitsAt(t - k * 0.036)[j];
  return s / 6;
};
const phaseSwitch = (ctx: Ctx, t: number) => {
  const a = prog(t, T.wieviele + 0.3, 0.7) * (1 - prog(t, T.raum, 0.7));
  if (a <= 0.005) return;
  const sw = prog(t, T.schalter, 0.8);
  SW_X.forEach((x, j) => {
    const on = softBit(t, j);
    const al = a * prog(t, T.schalter + j * 0.2, 0.6);
    ctx.globalAlpha = al;
    ctx.fillStyle = on > 0.5 ? 'rgba(46,211,183,0.22)' : 'rgba(127,139,179,0.14)';
    ctx.strokeStyle = on > 0.5 ? MATH.mint.base : MATH.mist.base;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(x - 38, SW_Y - 75, 76, 150, 38);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = on > 0.5 ? MATH.mint.base : MATH.chalk.base;
    ctx.beginPath();
    ctx.arc(x, SW_Y + 38 - 76 * on, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    token(ctx, [x, SW_Y + 140], String(j + 1), {alpha: al, color: MATH.sky.base, r: 30});
    label(ctx, [x, SW_Y - 110], on > 0.5 ? 'rein' : 'raus', {size: 26, mono: true, weight: 500, alpha: al * sw, color: on > 0.5 ? MATH.mint.base : MATH.mist.base});
  });
  const r = a * prog(t, T.schalter + 0.8, 0.6);
  hull(ctx, RES, [200, 160], {color: MATH.mint.base, alpha: r, fill: 0.07});
  const b = bitsAt(t);
  RES_SLOT.forEach((p, j) => token(ctx, p, String(j + 1), {alpha: r * softBit(t, j), color: MATH.mint.base}));
  label(ctx, [RES[0], RES[1] + 215], t >= T.stellung ? setLabel(b) : '', {size: 40, alpha: r, color: MATH.mint.base, weight: 600});
  label(ctx, [SW_X[1], SW_Y + 240], t >= T.stellung ? `(${b.join(', ')})` : '', {size: 36, alpha: r, color: MATH.chalk.base, weight: 600, mono: true});
};

/* ---------- Würfel ---------- */
const CAM_A: CamP = {th: 24, ph: 290, tg: [0.5, 0.5, 0.5], D: 14, u: 270, cx: 1380, cy: 600};
const CAM_B: CamP = {th: 0, ph: 285, tg: [0, 0, 0.866], D: 120, u: 370, cx: 1420, cy: 560};
export const camAt = (t: number): Cam => makeCam(camPath(CAM_A, [{at: T.drehen, dur: 3.4, cam: CAM_B}], t));
export const turnAt = (t: number) => prog(t, T.drehen, 3.4);
export const cornerPos = (i: number, t: number): V3 => turn(CORNERS[i] as V3, turnAt(t));
// Reihenfolge des Erscheinens: nach Größe
const ORDER = [0, 1, 2, 4, 3, 5, 6, 7];
const PATH = [0, 1, 5, 7]; // ∅ → {1} → {1, 3} → {1, 2, 3}
const idx = (c: Bits) => c[0] + 2 * c[1] + 4 * c[2];

const phaseCube = (ctx: Ctx, t: number) => {
  const a = prog(t, T.raum + 0.2, 0.8);
  if (a <= 0.005) return;
  const cam = camAt(t);
  const k = turnAt(t);
  // Achsen (vor dem Drehen), ihre Spitzen tragen 1, 2, 3
  const ax = a * (1 - prog(t, T.drehen, 1.0));
  const tips: V3[] = [
    [1.55, 0, 0],
    [0, 1.55, 0],
    [0, 0, 1.55],
  ];
  [T.rechts, T.hinten, T.oben].forEach((at, j) => {
    const g = ax * prog(t, at, 0.6);
    if (g <= 0.005) return;
    const p0 = cam.p([0, 0, 0]);
    const p1 = cam.p(tips[j]);
    linePx(ctx, p0, p1, {color: MATH.sky.base, alpha: 0.7 * g, width: 3});
    token(ctx, cam.p(tips[j].map((v) => v * 1.12) as V3), String(j + 1), {alpha: g, r: 26, color: MATH.sky.base});
  });
  // Ebenen nach dem Drehen
  const lv = a * prog(t, T.ordnen, 0.8);
  if (lv > 0.005) {
    for (let h = 0; h < 4; h++) {
      const q = cam.p([0, 0, h / Math.sqrt(3)]);
      const al = lv * prog(t, T.ordnen + 0.5 + h * 1.5, 0.6);
      linePx(ctx, [q[0] - 330, q[1]], [q[0] + 330, q[1]], {color: MATH.mist.base, alpha: 0.5 * al, width: 2, dash: [8, 10]});
      label(ctx, [q[0] - 350, q[1]], ['leer', '1 Element', '2 Elemente', '3 Elemente'][h], {size: 28, align: 'right', alpha: al, color: MATH.mist.base, weight: 500});
      token(ctx, [q[0] + 380, q[1]], String([1, 3, 3, 1][h]), {alpha: al, r: 26, color: MATH.yellow.base});
    }
  }
  // Kanten
  const eg = bump(t, T.kante + 0.2, 1.8);
  EDGES.forEach(([i, j]) => {
    const al = a * Math.min(prog(t, T.ecke + 0.4 + ORDER.indexOf(i) * 0.25, 0.5), prog(t, T.ecke + 0.4 + ORDER.indexOf(j) * 0.25, 0.5));
    if (al <= 0.005) return;
    const p = cam.p(cornerPos(i, t));
    const q = cam.p(cornerPos(j, t));
    linePx(ctx, p, q, {color: MATH.lavender.base, alpha: al * (0.45 + 0.4 * eg), width: 3});
  });
  // Weg ∅ → {1} → {1, 3} → {1, 2, 3}
  const path = a * life(t, T.kante + 1.6, T.vergleich, 0.6, 0.6);
  if (path > 0.005) {
    for (let s = 0; s < 3; s++) {
      const d = prog(t, T.kante + 1.6 + s * 0.6, 0.6);
      if (d <= 0.005) continue;
      const p = cam.p(cornerPos(PATH[s], t));
      const q = cam.p(cornerPos(PATH[s + 1], t));
      glowStroke(ctx, [p, [p[0] + (q[0] - p[0]) * d, p[1] + (q[1] - p[1]) * d]], MATH.yellow.base, path * (0.75 + 0.25 * bump(t, T.weg + 0.6, 1.8)), 4);
    }
  }
  // Ecken mit Beschriftung
  const ctr = cam.p(turn([0.5, 0.5, 0.5], k));
  const cmp = life(t, T.hoehe, Infinity, 0.6);
  ORDER.forEach((i, n) => {
    const al = a * prog(t, T.ecke + 0.4 + n * 0.25, 0.5);
    if (al <= 0.005) return;
    const c = CORNERS[i];
    const p = cam.p(cornerPos(i, t));
    let dx = p[0] - ctr[0];
    let dy = p[1] - ctr[1];
    const L = Math.hypot(dx, dy) || 1;
    dx /= L;
    dy /= L;
    // Nach dem Drehen: Beschriftung über bzw. unter den Ecken der Ebenen
    const lay = size(c);
    const mid = Math.abs(p[0] - ctr[0]) < 30 && (lay === 1 || lay === 2);
    const off: XY = k > 0.6 ? [mid ? 56 : 0, lay === 0 ? 46 : lay === 3 ? -46 : mid ? (lay === 1 ? 30 : -30) : lay === 1 ? 44 : -44] : [dx * 58, dy * 48];
    const odd = (i === idx([1, 0, 0]) || i === idx([0, 1, 0])) && cmp > 0.01;
    const onPath = PATH.includes(i) && path > 0.3;
    const col = odd ? MATH.coral.base : onPath ? MATH.yellow.base : MATH.chalk.base;
    ctx.globalAlpha = al;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(p[0], p[1], 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    if (odd) {
      ctx.globalAlpha = al * cmp;
      ctx.strokeStyle = MATH.coral.base;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(p[0], p[1], 24 + 10 * bump(t, T.hoehe, 1.4), 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    label(ctx, [p[0] + off[0], p[1] + off[1]], setLabel(c), {size: 30, alpha: al, color: col, weight: 600});
  });
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseSub(ctx, t);
  phaseSwitch(ctx, t);
  phaseCube(ctx, t);
};
