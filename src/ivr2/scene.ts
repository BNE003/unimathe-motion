// VR-V2: Kamera und Welt pro Zeitpunkt.
import {CamP, camPath, makeCam, V3} from '../ds/canvas3d/camera';
import {arrow3, Ctx, dust} from '../ds/canvas3d/draw';
import {bump, easeOut, lerp, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {B1, B2, COLUMNS, comb, heightE, OFF, OFF_HEIGHT_E, WALK} from './math';
import {T} from './timeline';
import {dashed, dot, drawAxes, drawColumn, drawEdge, drawFloor, drawPlane, drawShadow, drawWeave, GLASS_E, GLASS_G, planeFaces, ring} from './world';


/* ---------- Kamera ---------- */
export const ORIGIN: [number, number] = [1290, 560]; // Ursprung auf dem Bildschirm in der Draufsicht
export const U_TOP = 105; // Pixel pro Einheit in der Draufsicht (= Rastermaß der Markenfläche)
const CAM_TOP: CamP = {th: 90, ph: 270, tg: [0, 0, 0], D: 40, u: U_TOP, cx: ORIGIN[0], cy: ORIGIN[1]};
// Schrägsicht von vorn oben: x nach rechts vorn, y nach links hinten, E steigt nach hinten an
const CAM_A: CamP = {th: 29, ph: 236, tg: [0, 0, 0], D: 12, u: 70, cx: 1400, cy: 545};
const CAM_B: CamP = {th: 31, ph: 256, tg: [0, 0, 0], D: 12, u: 70, cx: 1400, cy: 545};
const CAM_C: CamP = {th: 36, ph: 250, tg: [0.6, 1.0, 1.0], D: 10, u: 108, cx: 1400, cy: 600};
const CAM_D: CamP = {th: 30, ph: 246, tg: [0.6, 0.6, 0.6], D: 11, u: 98, cx: 1390, cy: 560};

export const camAt = (t: number) =>
  makeCam(
    camPath(
      CAM_TOP,
      [
        {at: T.tilt, dur: 3.4, cam: CAM_A},
        {at: T.orbit, dur: 3.0, cam: CAM_B},
        {at: T.warum, dur: 2.4, cam: CAM_C},
        {at: T.p111 - 0.4, dur: 2.0, cam: CAM_D},
        {at: T.s7, dur: 2.6, cam: CAM_B},
      ],
      t,
    ),
  );

/* ---------- Zustände ---------- */
const R = 2; // Ebene über [−2, 2]²
const isHi = (x: number, y: number) => x === 1 && y === 2;

// Säulen: (1, 2) zuerst, dann die negativen, dann alle übrigen
export const columnGrow = (t: number, x: number, y: number, h: number) => {
  if (isHi(x, y)) return prog(t, T.c12, 1.3, easeOut);
  if (h < 0) return prog(t, T.neg + 0.3 + (-h - 1) * 0.18 + (x + 2) * 0.04, 0.9, easeOut);
  const i = (x + 2) * 5 + (y + 2);
  return prog(t, T.neg + 1.6 + i * 0.045, 0.8, easeOut);
};
export const columnsAlpha = (t: number) => 1 - 0.85 * prog(t, T.zweite, 1.2) - 0.15 * prog(t, T.gitter, 1);
export const planeE = (t: number) => {
  const close = prog(t, T.spitzen, 2.0);
  const ghost = lerp(1, 0.22, prog(t, T.zweite, 1.2));
  const back = prog(t, T.deckungJetzt, 0.9);
  const g6 = lerp(1, 0.4, prog(t, T.senken, 1.2)) * lerp(1, 1 / 0.4, prog(t, T.s7, 1.2));
  return close * lerp(ghost, 1, back) * Math.min(1, g6);
};
export const sinkG = (t: number) => prog(t, T.senken + 0.4, 2.4);
export const alphaG = (t: number) => prog(t, T.senken + 0.2, 0.8) * (1 - prog(t, T.s7, 1.4));

// Wanderpunkt in S4
export const walkPos = (t: number): V3 => {
  const s1 = prog(t, T.step1 + 0.4, 2.0);
  const s2 = prog(t, T.step2 + 0.4, 2.0);
  const s3 = prog(t, T.zweimal, 1.8);
  const L = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  if (s2 <= 0) return L(WALK[0], WALK[1], s1);
  if (s3 <= 0) return L(WALK[1], WALK[2], s2);
  return L(WALK[2], WALK[3], s3);
};
export const walkAlpha = (t: number) => life(t, T.schatten + 0.3, T.p111 - 0.2, 0.6, 0.6);

export const drawScene = (ctx: Ctx, t: number) => {
  const cam = camAt(t);
  const floorA = 0.34 * prog(t, T.reveal - 0.3, 0.5);
  const axesA = prog(t, T.reveal, 0.8);
  const zAx = prog(t, T.zAxis, 1.4, easeOut);
  const colA = columnsAlpha(t);
  const eA = planeE(t);
  const gA = alphaG(t);
  const gz = -sinkG(t);
  const weaveA = prog(t, T.gitter, 0.4) * (1 - 0.7 * prog(t, T.warum, 1.2)) * (1 - prog(t, T.p111, 1));
  const fill = prog(t, T.flaeche, 1.4) * (1 - prog(t, T.warum, 1.2));
  const deck = bump(t, T.deckungJetzt + 0.4, 1.8);

  /* 1. Boden, Achsen */
  drawFloor(ctx, cam, {alpha: floorA});
  drawAxes(ctx, cam, {alpha: axesA, z: zAx});

  /* 2. Schatten am Boden */
  const wa = walkAlpha(t);
  const wp = walkPos(t);
  if (wa > 0) drawShadow(ctx, cam, wp, wa);
  const offA = life(t, T.p111, T.s7, 0.6, 0.8);
  const off11 = prog(t, T.sch11, 0.8);
  if (offA > 0 && off11 > 0) drawShadow(ctx, cam, OFF, offA * off11);

  /* 3. Säulen unter der Ebene (positive Höhen) */
  const hiAgain = prog(t, T.hoehe3, 0.8) * (1 - prog(t, T.p111, 0.8));
  for (const c of COLUMNS) {
    if (c.h <= 0) continue;
    const g = columnGrow(t, c.x, c.y, c.h);
    const hi = isHi(c.x, c.y);
    drawColumn(ctx, cam, c.x, c.y, c.h, {
      alpha: colA * (hi ? 1 : 0.62),
      grow: g,
      color: hi ? MATH.chalk.base : '#C8D1EE',
      width: hi ? 4 : 2.6,
      dot: hi ? 9 : 6,
      glow: hi ? 0.5 * life(t, T.c12, T.neg, 0.4, 0.6) : 0,
    });
  }
  // Säule über (1, 2) leuchtet in S4 wieder auf, Säule über (1, 1) in S5
  if (hiAgain > 0) drawColumn(ctx, cam, 1, 2, 3, {alpha: hiAgain, color: MATH.mint.base, width: 4, dot: 0, glow: 0.6});
  const c11 = prog(t, T.hoehe2, 1.1, easeOut) * offA;
  if (c11 > 0) drawColumn(ctx, cam, 1, 1, OFF_HEIGHT_E, {alpha: offA, grow: c11, color: MATH.chalk.base, width: 3.4, dot: 8});

  /* 4. Ebenen */
  if (gA > 0) {
    const gf = planeFaces(cam, heightE, R, gz);
    drawPlane(ctx, gf, GLASS_G, gA * 0.9);
  }
  if (eA > 0) {
    const ef = planeFaces(cam, heightE, R);
    drawPlane(ctx, ef, GLASS_E, eA);
  }
  if (fill > 0) {
    const wf = planeFaces(cam, heightE, R);
    drawPlane(ctx, wf, {...GLASS_E, glass: '#B8CCFF', front: 0.16, rimColor: MATH.coral.base}, fill);
  }

  /* 5. Boden über der Ebene (wo E unter dem Boden liegt) */
  if (eA > 0.05) drawFloor(ctx, cam, {alpha: floorA * 0.75 * Math.min(1, eA * 2), keep: (x, y) => heightE(x, y) < 0});

  /* 6. Säulen über der Ebene (negative Höhen), gedämpft */
  for (const c of COLUMNS) {
    if (c.h > 0) continue;
    const g = c.h === 0 ? columnGrow(t, c.x, c.y, 1) : columnGrow(t, c.x, c.y, c.h);
    if (c.h === 0) {
      const pulse = c.x === 1 && c.y === -1 ? life(t, T.c1m, T.neg, 0.4, 0.6) : 0;
      const a = Math.max(pulse, g * 0.62) * colA;
      dot(ctx, cam, [c.x, c.y, 0], pulse > 0.01 ? MATH.chalk.base : '#C8D1EE', a, pulse > 0.01 ? 9 : 6, pulse ? 0.8 + bump(t, T.beruehrt, 1) : 0);
      continue;
    }
    drawColumn(ctx, cam, c.x, c.y, c.h, {alpha: colA * 0.42, grow: g, color: MATH.mist.base, width: 2.4, dot: 6});
  }

  /* 7. Ränder */
  if (eA > 0) drawEdge(ctx, cam, heightE, R, {color: MATH.chalk.base, alpha: lerp(0.5, 0.75, eA) * Math.min(1, eA * 3) + deck * 0.8, width: 2});
  if (gA > 0) drawEdge(ctx, cam, heightE, R, {color: MATH.mist.base, alpha: gA * 0.9, width: 2.4, dz: gz, dashed: true});

  /* 8. Gewebe: ganzzahlige Knoten, dann Verdichtung */
  if (weaveA > 0) {
    const ringDelay = 0.42;
    const at = (a: number, b: number) => prog(t, T.gitter + 0.2 + Math.max(Math.abs(a), Math.abs(b)) * ringDelay, 0.7, easeOut);
    const dense = 1 - 0.55 * fill;
    drawWeave(ctx, cam, comb, {R, step: 1, alpha: weaveA * dense, at, nodes: fill < 0.5});
    const half = prog(t, T.reell + 0.2, 0.9);
    if (half > 0) drawWeave(ctx, cam, comb, {R, step: 0.5, alpha: weaveA * half * 0.7 * dense, nodes: false, width: 1.6});
    const quarter = prog(t, T.reell + 1.3, 0.9);
    if (quarter > 0) drawWeave(ctx, cam, comb, {R, step: 0.25, alpha: weaveA * quarter * 0.5 * dense, nodes: false, width: 1.2});
  }

  /* 9. Erzeuger b₁, b₂ */
  const bA = (1 - prog(t, T.schatten, 1)) * 1;
  const g1 = prog(t, T.b1, 1.1, easeOut) * bA;
  const g2 = prog(t, T.b2, 1.1, easeOut) * bA;
  if (g1 > 0) arrow3(ctx, cam, [0, 0, 0], [B1[0] * g1, B1[1] * g1, B1[2] * g1], {color: MATH.sky.base, width: 0.06, head: 0.24, glow: 0.4});
  if (g2 > 0) arrow3(ctx, cam, [0, 0, 0], [B2[0] * g2, B2[1] * g2, B2[2] * g2], {color: MATH.coral.base, width: 0.06, head: 0.24, glow: 0.4});

  /* 10. Weg 0 → b₁ → b₁+b₂ → b₁+2b₂ */
  if (wa > 0) {
    const s1 = prog(t, T.step1 + 0.4, 2.0);
    const s2 = prog(t, T.step2 + 0.4, 2.0);
    const s3 = prog(t, T.zweimal, 1.8);
    const seg = (a: V3, b: V3, k: number, col: string) =>
      k > 0 && arrow3(ctx, cam, a, [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)], {color: col, alpha: wa, width: 0.055, head: 0.22, glow: 0.3});
    seg(WALK[0], WALK[1], s1, MATH.sky.base);
    seg(WALK[1], WALK[2], s2, MATH.coral.base);
    seg(WALK[2], WALK[3], s3, MATH.coral.base);
    const done = prog(t, T.hoehe3, 0.6);
    dot(ctx, cam, wp, done > 0 ? MATH.mint.base : MATH.chalk.base, wa, 11, 0.6 + done * 0.6 + bump(t, T.also3, 1.2));
  }

  /* 11. Nicht erreichbarer Punkt (1, 1, 1) und die Lücke zu E */
  if (offA > 0) {
    const gap = prog(t, T.einheit, 1.0);
    if (gap > 0) dashed(ctx, cam, OFF, [OFF[0], OFF[1], lerp(OFF[2], OFF_HEIGHT_E, gap)], MATH.chalk.base, offA * 0.9, 3);
    const touch = bump(t, T.liegt + 0.3, 1.2);
    ring(ctx, cam, OFF, touch > 0.05 ? MATH.chalk.base : MATH.mist.base, offA, 14 + 6 * touch, 4);
    if (prog(t, T.hoehe2 + 0.8, 0.5) > 0) dot(ctx, cam, [1, 1, OFF_HEIGHT_E], MATH.chalk.base, offA * prog(t, T.hoehe2 + 0.8, 0.5), 8);
  }

  /* 12. Ursprung: leuchtet in S2, bleibt in S6 über G stehen */
  const o2 = life(t, T.null0, T.orbit + 1.5, 0.4, 0.8);
  const o6 = life(t, T.ursprungNicht, T.s7, 0.5, 0.8);
  const oA = Math.max(o2, o6);
  if (oA > 0) {
    if (o6 > 0) dashed(ctx, cam, [0, 0, 0], [0, 0, gz], MATH.mist.base, o6 * 0.9, 2.5);
    dot(ctx, cam, [0, 0, 0], MATH.chalk.base, oA, 9, 0.8 + bump(t, T.null0, 1.2) + bump(t, T.ursprungNicht, 1.2));
  }

  /* 13. Staub für Tiefe (sehr dezent) */
  dust(ctx, cam, t, 0.35 * prog(t, T.tilt, 2), -1.5);
  ctx.globalAlpha = 1;
};
