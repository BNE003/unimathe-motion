// VR-V3: Kamera und Welt pro Zeitpunkt. 2D wird mit der 3D-Kamera in Draufsicht gezeichnet, damit S7 kippen kann.
import {CamP, camPath, makeCam, V3} from '../ds/canvas3d/camera';
import {arrow3, Ctx, dust, glowStroke, path3, seg3} from '../ds/canvas3d/draw';
import {bump, easeOut, lerp, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {dashed, dot, drawColumn, drawEdge, drawFloor, drawPlane, GLASS_E, planeFaces, ring} from '../ivr2/world';
import {b1, b2, cIn, cOut, footOf, h, METER, O, PATH1, PATH2, sc, TRIP, TRIP3, v1, v2, v3, W} from './math';
import {T} from './timeline';

/* ---------- Kamera ---------- */
export const ORIGIN: [number, number] = [1150, 780];
export const U_TOP = 80;
const CAM2: CamP = {th: 90, ph: 270, tg: [0, 0, 0], D: 40, u: U_TOP, cx: ORIGIN[0], cy: ORIGIN[1]};
const CAM3: CamP = {th: 24, ph: 236, tg: [0, 0, 0.2], D: 11, u: 104, cx: 1360, cy: 560};
const CAM3B: CamP = {th: 26, ph: 264, tg: [0, 0, 0.2], D: 11, u: 104, cx: 1360, cy: 560};

export const camAt = (t: number) =>
  makeCam(
    camPath(
      CAM2,
      [
        {at: T.raum, dur: 4.0, cam: CAM3},
        {at: T.zweiE + 1.2, dur: 3.4, cam: CAM3B},
        {at: T.zurueck - 0.4, dur: 3.2, cam: CAM2},
      ],
      t,
    ),
  );

const L3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

/* ---------- Zustände ---------- */
export const in2D = (t: number) => 1 - prog(t, T.raum, 1.2) + prog(t, T.zurueck + 1.6, 1.0);
// Rundreise in S2: Fortschritt der drei Wegstücke
export const tripK = (t: number) => [prog(t, T.geh1 + 0.2, 1.6), prog(t, T.geh2 + 0.1, 1.6), prog(t, T.geh3 + 0.3, 1.9)];
// Skalierung der Rundreise in S3
export const scaleK = (t: number) => {
  const a = prog(t, T.doppelt + 0.3, 1.5);
  const b = prog(t, T.halb, 1.6);
  const c = prog(t, T.unendlich + 0.4, 1.3);
  return lerp(lerp(lerp(1, 2, a), 0.5, b), 1, c);
};
// Regler a in S5
export const sliderA = (t: number) => {
  const keys: [number, number, number][] = [
    [T.amal, 1.0, 1.0],
    [T.vorbei, 2.0, 1.4],
    [T.vorbei + 1.8, -1.0, 2.4],
    [T.vorbei + 4.6, 0.5, 1.8],
    [T.nurA0, 0, 1.3],
  ];
  let a = 0;
  for (const [at, to, dur] of keys) a = lerp(a, to, prog(t, at, dur));
  return a;
};
export const s5A = (t: number) => life(t, T.allein, T.vorsicht, 0.6, 0.8);
export const walkMeter = (t: number): V3 => {
  const at = [T.jeder + 0.3, T.jeder + 2.0, T.nurNeu + 0.4, T.ursprung0 + 0.2, T.ursprung0 + 1.6];
  let p = METER[0];
  for (let i = 0; i < 5; i++) p = L3(p, METER[i + 1], prog(t, at[i], i === 2 ? 1.8 : 1.3));
  // L3 kumulativ: nach Abschluss eines Stücks steht p auf METER[i + 1]
  return p;
};
export const meterA = (t: number) => life(t, T.jeder, T.zurueck, 0.5, 0.8);

const trail = (ctx: Ctx, cam: ReturnType<typeof makeCam>, pts: V3[], ks: number[], cols: string[], alpha: number, k = 1) => {
  for (let i = 0; i < ks.length; i++) {
    if (ks[i] <= 0) continue;
    const a = sc(pts[i], k);
    const b = sc(pts[i + 1], k);
    arrow3(ctx, cam, a, L3(a, b, ks[i]), {color: cols[i], alpha, width: 0.06, head: 0.26, glow: 0.3});
  }
};
const closedGlow = (ctx: Ctx, cam: ReturnType<typeof makeCam>, pts: V3[], a: number, k = 1) => {
  if (a <= 0) return;
  glowStroke(ctx, path3(cam, pts.map((p) => sc(p, k))), MATH.yellow.base, a, 9, true);
};

export const drawScene = (ctx: Ctx, t: number) => {
  const cam = camAt(t);
  const d2 = in2D(t);
  const d3 = 1 - d2;
  const floorA = 0.34 * prog(t, T.reveal - 0.3, 0.5);

  drawFloor(ctx, cam, {alpha: floorA, n: 8, fadeR: lerp(7, 6, d3)});
  // Achsen
  ctx.strokeStyle = MATH.mist.base;
  ctx.lineWidth = 2.6;
  ctx.globalAlpha = 0.8 * prog(t, T.reveal, 0.8);
  seg3(ctx, cam, [-4, 0, 0], [7.5, 0, 0]);
  seg3(ctx, cam, [0, -3, 0], [0, 7.2, 0]);
  if (d3 > 0) {
    ctx.globalAlpha = 0.8 * d3;
    seg3(ctx, cam, [0, 0, -3.6], [0, 0, 4.2]);
  }
  ctx.globalAlpha = 1;

  /* ---------- 2D ---------- */
  if (d2 > 0.01) {
    // S1: drei Pfeile vom Ursprung; in S2 gedämpft
    const s1 = life(t, T.v3ist, T.immer + 0.4, 0.8, 0.8);
    const dim = 1 - prog(t, T.geh1, 0.8);
    const g = (i: number) => prog(t, T.v3ist + i * 0.45, 1.0, easeOut);
    const flip = prog(t, T.geh3 + 0.3, 1.9);
    if (s1 > 0) {
      arrow3(ctx, cam, O, sc(v1, g(0)), {color: MATH.sky.base, alpha: s1 * dim * d2, width: 0.06, head: 0.26});
      arrow3(ctx, cam, O, sc(v2, g(1)), {color: MATH.coral.base, alpha: s1 * dim * d2, width: 0.06, head: 0.26});
      arrow3(ctx, cam, O, sc(v3, g(2)), {color: MATH.lavender.base, alpha: s1 * dim * d2 * (1 - 0.6 * flip), width: 0.06, head: 0.26});
    }
    // S2/S3: Rundreise und Skalierung
    const tripA = life(t, T.geh1, T.immer + 0.6, 0.3, 0.9) * d2;
    if (tripA > 0) {
      const k = scaleK(t);
      const closed = prog(t, T.landest - 0.2, 0.4);
      closedGlow(ctx, cam, TRIP, tripA * closed * (0.55 + 0.5 * bump(t, T.landest - 0.1, 1.6)), k);
      trail(ctx, cam, TRIP, tripK(t), [MATH.sky.base, MATH.coral.base, MATH.lavender.base], tripA, k);
      // Wanderpunkt
      const ks = tripK(t);
      const seg = ks[2] > 0 ? 2 : ks[1] > 0 ? 1 : 0;
      const pos = L3(sc(TRIP[seg], k), sc(TRIP[seg + 1], k), ks[seg]);
      dot(ctx, cam, pos, MATH.chalk.base, tripA * (1 - prog(t, T.landest + 1.2, 0.6)), 9, 0.8);
    }
    // S4: nur der Ursprung bleibt
    const s4 = life(t, T.losgehen, T.allein, 0.6, 0.6);
    if (s4 > 0) dot(ctx, cam, O, MATH.mist.base, s4 * d2, 12, 0.8 + bump(t, T.alle0, 1.2));

    // S5: v₁, v₂, Regler a, gestrichelte Gerade
    const s5 = s5A(t) * d2;
    if (s5 > 0) {
      const a = sliderA(t);
      const pa = sc(v1, a);
      ctx.setLineDash([]);
      ctx.strokeStyle = MATH.sky.base;
      ctx.lineWidth = 1.6;
      ctx.globalAlpha = 0.35 * s5;
      seg3(ctx, cam, sc(v1, -3), sc(v1, 4));
      ctx.globalAlpha = 1;
      arrow3(ctx, cam, O, v2, {color: MATH.coral.base, alpha: s5 * 0.5, width: 0.05, head: 0.22});
      if (Math.abs(a) > 0.05) arrow3(ctx, cam, O, pa, {color: MATH.sky.base, alpha: s5, width: 0.06, head: 0.26, glow: 0.3});
      const lineA = prog(t, T.richtung, 0.8) * s5;
      if (lineA > 0) dashed(ctx, cam, add(pa, sc(v2, -4)), add(pa, sc(v2, 4)), MATH.coral.base, lineA, 3.2, [16, 12]);
      // Lücke: Lot vom Ursprung auf die Gerade
      const gapA = prog(t, T.vorbei - 0.4, 0.6) * s5 * Math.min(1, Math.abs(a) * 4);
      if (gapA > 0) {
        const f = footOf(a);
        dashed(ctx, cam, O, f, MATH.chalk.base, gapA * 0.9, 2.4, [6, 6]);
      }
      dot(ctx, cam, pa, MATH.sky.base, s5 * prog(t, T.amal, 0.6), 9, 0.6);
      dot(ctx, cam, O, MATH.chalk.base, s5, 8, 0.4 + bump(t, T.b0, 1.2) * 1.2);
    }

    // S6: v₃ kommt zurück, Paare leuchten, Rundreise noch einmal
    const s6 = life(t, T.vorsicht, T.raum + 0.4, 0.6, 0.8) * d2;
    if (s6 > 0) {
      const pairs: [number, number][] = [
        [0, 1],
        [1, 2],
        [0, 2],
      ];
      const cols = [MATH.sky.base, MATH.coral.base, MATH.lavender.base];
      const vs = [v1, v2, v3];
      const hi = [0, 1, 2].map((i) => {
        const p = pairs.findIndex((pp, j) => pp.includes(i) && life(t, T.keine2 + 0.6 + j * 1.0, T.keine2 + 1.55 + j * 1.0, 0.25, 0.25) > 0.5);
        return p >= 0 ? 1 : 0;
      });
      vs.forEach((v, i) => arrow3(ctx, cam, O, v, {color: cols[i], alpha: s6 * lerp(0.45, 1, hi[i]), width: 0.06, head: 0.26, glow: hi[i] * 0.6}));
      const k2 = prog(t, T.trotzdem, 1.6);
      if (k2 > 0) {
        closedGlow(ctx, cam, TRIP, s6 * prog(t, T.trotzdem + 1.5, 0.4) * (0.55 + 0.5 * bump(t, T.trotzdem + 1.5, 1.4)));
        trail(ctx, cam, TRIP, [prog(t, T.trotzdem, 0.6), prog(t, T.trotzdem + 0.5, 0.6), prog(t, T.trotzdem + 1.0, 0.6)], cols, s6);
      }
    }

    // S8: zwei Wege zu w
    const s8 = life(t, T.zurueck + 1.6, Infinity, 0.6) * d2;
    if (s8 > 0) {
      const w1 = [prog(t, T.weg1 + 0.2, 1.2), prog(t, T.weg1 + 1.4, 1.4)];
      const w2 = [prog(t, T.weg2 + 0.2, 1.2), prog(t, T.weg2 + 1.4, 1.4)];
      const loop = prog(t, T.unterschied + 0.6, 0.6);
      closedGlow(ctx, cam, [O, v1, W, v2, O], s8 * loop * (0.55 + 0.5 * bump(t, T.unterschied + 0.6, 1.8)));
      trail(ctx, cam, PATH1, w1, [MATH.sky.base, MATH.coral.base], s8);
      trail(ctx, cam, PATH2, w2, [MATH.coral.base, MATH.lavender.base], s8 * 0.92);
      dot(ctx, cam, W, MATH.mint.base, s8 * prog(t, T.w45, 0.6), 12, 0.9);
    }
  }

  /* ---------- 3D ---------- */
  if (d3 > 0.01) {
    const eA = d3 * prog(t, T.raum + 0.8, 1.6);
    // Säulen gedämpft unter der Ebene
    for (let x = -2; x <= 2; x++)
      for (let y = -2; y <= 2; y++) {
        const hh = x + y;
        if (hh > 0) drawColumn(ctx, cam, x, y, hh, {alpha: eA * 0.22, color: '#C8D1EE', width: 2, dot: 4});
      }
    const col11 = life(t, T.zweiE, T.jeder + 1, 0.6, 0.8) * d3;
    if (col11 > 0) drawColumn(ctx, cam, 1, 1, 2, {alpha: col11, color: MATH.chalk.base, width: 3.2, dot: 8, glow: 0.3});
    drawBelow(ctx, cam, t, d3);
    const faces = planeFaces(cam, (x, y) => x + y, 2);
    drawPlane(ctx, faces, GLASS_E, eA);
    drawEdge(ctx, cam, (x, y) => x + y, 2, {color: MATH.chalk.base, alpha: 0.7 * eA, width: 2});
    for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) if (x + y < 0) drawColumn(ctx, cam, x, y, x + y, {alpha: eA * 0.16, color: MATH.mist.base, width: 2, dot: 4});

    // b₁, b₂, dritter Vektor
    const g = (i: number) => prog(t, T.b112 + i * 0.7, 1.0, easeOut);
    const vA = d3 * (1 - 0.6 * prog(t, T.jeder, 0.8));
    arrow3(ctx, cam, O, sc(b1, g(0)), {color: MATH.sky.base, alpha: vA, width: 0.05, head: 0.2, glow: 0.3});
    arrow3(ctx, cam, O, sc(b2, g(1)), {color: MATH.coral.base, alpha: vA, width: 0.05, head: 0.2, glow: 0.3});
    const inA = life(t, T.b112 + 1.4, T.nimm + 0.6, 0.6, 0.6) * d3;
    if (inA > 0) arrow3(ctx, cam, O, sc(cIn, g(2)), {color: MATH.lavender.base, alpha: inA, width: 0.05, head: 0.2, glow: 0.3});
    // Rundreise in E
    const tr = life(t, T.mb1, T.nimm + 0.6, 0.3, 0.6) * d3;
    if (tr > 0) {
      const ks = [prog(t, T.mb1, 1.2), prog(t, T.mb1 + 1.3, 1.2), prog(t, T.plus112, 1.6)];
      closedGlow(ctx, cam, TRIP3, tr * prog(t, T.plus112 + 1.5, 0.4) * (0.55 + 0.5 * bump(t, T.plus112 + 1.5, 1.6)));
      trail(ctx, cam, TRIP3, ks, [MATH.sky.base, MATH.coral.base, MATH.lavender.base], tr);
    }
    drawAbove(ctx, cam, t, d3);
  }

  dust(ctx, cam, t, 0.3 * d3, -1.5);
  ctx.globalAlpha = 1;
};

type CamT = ReturnType<typeof makeCam>;
const METER_AT = (t: number) =>
  [T.jeder + 0.3, T.jeder + 2.0, T.nurNeu + 0.4, T.ursprung0 + 0.2, T.ursprung0 + 1.6].map((at, i) => prog(t, at, i === 2 ? 1.8 : 1.3));
const METER_COLS = [MATH.sky.base, MATH.coral.base, MATH.lavender.base, MATH.sky.base, MATH.coral.base];

// Unter der Ebene E: (1, 1, 0), die Lücke, die Wegstücke mit h = −2 (durch das Glas gesehen)
const drawBelow = (ctx: Ctx, cam: CamT, t: number, d3: number) => {
  const outA = life(t, T.nimm + 0.3, T.zurueck, 0.6, 0.8) * d3;
  if (outA > 0) {
    arrow3(ctx, cam, O, sc(cOut, prog(t, T.nimm + 0.3, 1.0, easeOut)), {color: MATH.lavender.base, alpha: outA * lerp(1, 0.5, prog(t, T.jeder, 0.8)), width: 0.05, head: 0.2, glow: 0.3});
    const gap = prog(t, T.zeigt + 0.3, 1.0);
    if (gap > 0) dashed(ctx, cam, cOut, L3(cOut, cIn, gap), MATH.chalk.base, outA * 0.9 * (1 - prog(t, T.jeder, 0.8)), 3);
  }
  const mA = meterA(t) * d3;
  if (mA <= 0) return;
  const ks = METER_AT(t);
  for (let i = 2; i < 5; i++) {
    if (ks[i] <= 0) continue;
    arrow3(ctx, cam, METER[i], L3(METER[i], METER[i + 1], ks[i]), {color: METER_COLS[i], alpha: mA, width: 0.045, head: 0.18, glow: 0.25});
  }
  const p = walkMeter(t);
  if (h(p) < -0.02) {
    dashed(ctx, cam, p, [p[0], p[1], p[0] + p[1]], MATH.chalk.base, mA * 0.8, 2.4, [7, 6]);
    dot(ctx, cam, p, MATH.chalk.base, mA, 10, 0.8);
  }
};

// In bzw. auf der Ebene: Wegstücke mit h = 0, Wanderpunkt, Ring am Ursprung
const drawAbove = (ctx: Ctx, cam: CamT, t: number, d3: number) => {
  const mA = meterA(t) * d3;
  if (mA <= 0) return;
  const ks = METER_AT(t);
  for (let i = 0; i < 2; i++) {
    if (ks[i] <= 0) continue;
    arrow3(ctx, cam, METER[i], L3(METER[i], METER[i + 1], ks[i]), {color: METER_COLS[i], alpha: mA, width: 0.045, head: 0.18, glow: 0.25});
  }
  const p = walkMeter(t);
  if (h(p) >= -0.02) dot(ctx, cam, p, MATH.chalk.base, mA, 10, 0.8);
  ring(ctx, cam, O, MATH.chalk.base, life(t, T.ursprung0, T.bleiben, 0.5, 0.6) * d3, 16 + 4 * bump(t, T.ursprung0, 1.2), 3);
};
