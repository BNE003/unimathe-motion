// VR-V1: Pfeile und Raster auf der Canvas-3D-Bühne (Draufsicht, kurz gekippt in S4).
import {CamP, camPath, makeCam, V3} from '../ds/canvas3d/camera';
import {arrow3, Ctx, glowStroke, path3, seg3} from '../ds/canvas3d/draw';
import {bump, easeOut, lerp, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {dashed, dot, drawFloor} from '../ivr2/world';
import {R3} from './math';
import {T} from './timeline';

export const BASE_Y = 770; // Grundlinie: x-Achse der Pfeile = Fuß der Balken
export const UNIT = 90; // Pixel pro Einheit, für Pfeile und Balken gleich
export const ORIGIN0: [number, number] = [1240, BASE_Y];
export const ORIGIN1: [number, number] = [1000, BASE_Y];
const TOP0: CamP = {th: 90, ph: 270, tg: [0, 0, 0], D: 40, u: UNIT, cx: ORIGIN0[0], cy: BASE_Y};
const TOP1: CamP = {...TOP0, cx: ORIGIN1[0]};
const TILT: CamP = {th: 24, ph: 240, tg: [0.7, 0.6, 0.9], D: 9, u: 92, cx: 1010, cy: 600};

export const camAt = (t: number) =>
  makeCam(
    camPath(
      TOP0,
      [
        {at: T.diesmal, dur: 2.2, cam: TOP1},
        {at: T.raum - 0.2, dur: 3.0, cam: TILT},
        {at: T.ab4 + 0.2, dur: 2.6, cam: TOP1},
      ],
      t,
    ),
  );

const v = (a: number[]): V3 => [a[0], a[1], a[2] ?? 0];
const L = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

// v₂ hängt an der Spitze von v₁: in S1 kurz, in S3 bleibend
export const glide = (t: number) => prog(t, T.zusammen + 0.2, 1.4) * (1 - prog(t, T.diesmal + 0.4, 1.0)) + prog(t, T.links + 0.2, 1.4);
export const arrowsA = (t: number) => life(t, T.v1, T.raum, 0.6, 0.8);
export const stretch = (t: number) => prog(t, T.strecken + 0.3, 1.6);

export const drawScene = (ctx: Ctx, t: number) => {
  const cam = camAt(t);
  const gridA = 0.34 * prog(t, T.reveal - 0.3, 0.5) * lerp(1, 0.35, prog(t, T.rn, 1.4));
  drawFloor(ctx, cam, {alpha: gridA, n: 9, fadeR: 9});
  const axA = prog(t, T.reveal, 0.8) * (1 - prog(t, T.rn, 1.2));
  ctx.strokeStyle = MATH.mist.base;
  ctx.lineWidth = 2.6;
  ctx.globalAlpha = 0.85 * axA;
  seg3(ctx, cam, [-1.5, 0, 0], [5.2, 0, 0]);
  seg3(ctx, cam, [0, -1.2, 0], [0, 4.6, 0]);
  const zA = life(t, T.raum + 0.6, T.ab4 + 1.4, 0.8, 0.8);
  if (zA > 0) {
    ctx.globalAlpha = 0.85 * zA;
    seg3(ctx, cam, [0, 0, 0], [0, 0, 3.8]);
  }
  ctx.globalAlpha = 1;

  const aA = arrowsA(t);
  if (aA > 0) {
    const g1 = prog(t, T.v1, 1.0, easeOut);
    const g2 = prog(t, T.v2, 1.0, easeOut);
    const gl = glide(t);
    const k = lerp(1, 2, stretch(t));
    const other = 1 - prog(t, T.strecken, 0.8);
    const o2: V3 = L([0, 0, 0], [2, 1, 0], gl);
    // Summenpfeil
    const sumA = Math.max(life(t, T.zusammen + 1.2, T.diesmal + 0.6, 0.6, 0.6), prog(t, T.links + 1.4, 0.6)) * other;
    if (sumA > 0) arrow3(ctx, cam, [0, 0, 0], [3, 3, 0], {color: MATH.mint.base, alpha: aA * sumA, width: 0.07, head: 0.3, glow: 0.3 + bump(t, T.drei, 1.6)});
    if (g2 > 0) arrow3(ctx, cam, o2, [o2[0] + g2, o2[1] + 2 * g2, 0], {color: MATH.coral.base, alpha: aA * other, width: 0.07, head: 0.3, glow: 0.25});
    if (g1 > 0) arrow3(ctx, cam, [0, 0, 0], [2 * g1 * k, 1 * g1 * k, 0], {color: MATH.sky.base, alpha: aA, width: 0.07, head: 0.3, glow: 0.25});
    if (sumA > 0) dot(ctx, cam, [3, 3, 0], MATH.mint.base, aA * sumA * bump(t, T.drei, 1.8), 10, 1.2);
    // Komponenten von v₁ und v₂ (S2): hervorgehobene Strecken an den Achsen
    const c1 = life(t, T.rechts, T.balken + 0.2, 0.5, 0.2);
    const c1y = life(t, T.oben, T.balken + 0.2, 0.5, 0.2);
    if (c1 > 0) glowStroke(ctx, path3(cam, [[0, 0, 0], [2, 0, 0]]), MATH.sky.base, c1, 7);
    if (c1y > 0) glowStroke(ctx, path3(cam, [[2, 0, 0], [2, 1, 0]]), MATH.sky.base, c1y, 7);
  }

  // S4: Raumpfeil (2, 1, 3) in Kreide
  const rA = life(t, T.r213, T.ab4 + 0.3, 0.6, 0.9);
  if (rA > 0) {
    const g = prog(t, T.r213, 1.2, easeOut);
    const tip = v(R3);
    dashed(ctx, cam, [0, 0, 0], [2, 0, 0], MATH.mist.base, rA * 0.7, 2);
    dashed(ctx, cam, [2, 0, 0], [2, 1, 0], MATH.mist.base, rA * 0.7, 2);
    dashed(ctx, cam, [2, 1, 0], tip, MATH.mist.base, rA * 0.7, 2);
    arrow3(ctx, cam, [0, 0, 0], L([0, 0, 0], tip, g), {color: MATH.chalk.base, alpha: rA, width: 0.07, head: 0.3, glow: 0.3});
  }
  ctx.globalAlpha = 1;
};
