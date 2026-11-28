// Welt der Demo, gezeichnet mit der Canvas-3D-Technik aus „Gabriels Horn“.
// Dieselbe Szene für 2D (Kamera senkrecht von oben, flach) und 3D (Kamera gekippt).
import {CamP, camPath, makeCam, V3} from '../ds/canvas3d/camera';
import {arrow3, Ctx, dust, floorGrid, floorShadow, floorSpot, glowStroke, lightOf, mixHex, path3, seg3} from '../ds/canvas3d/draw';
import {drawGlass, ellipsoidFaces, lerpM3, M3, mulM3} from '../ds/canvas3d/mesh';
import {bump, clamp, easeOut, lerp, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {A3, B, FAN2, FAN3} from './math';
import {T} from './timeline';

/* ---------- Kamera ---------- */
export const PPU2 = 150; // Pixel pro Einheit in 2D (= Rastermaß nach dem Zoom)
export const ORIGIN2: [number, number] = [1210, 590]; // Ursprung auf dem Bildschirm in 2D
const CAM2: CamP = {th: 90, ph: 270, tg: [0, 0, 0], D: 40, u: PPU2, cx: ORIGIN2[0], cy: ORIGIN2[1]};
// Blickrichtungen so, dass keine Halbachse auf die Kamera zeigt: ph 270° bzw. 360° sehen beide
// Eigenachsen der Ebene unter 45°. Starke Perspektive (D ≈ 8–12), die Kamera fährt zurück, während das Ellipsoid wächst.
const CAM3A: CamP = {th: 20, ph: 270, tg: [0, 0, 0.1], D: 8, u: 205, cx: 1260, cy: 585};
const CAM3M: CamP = {th: 23, ph: 288, tg: [0, 0, 0.1], D: 11, u: 150, cx: 1290, cy: 585};
const CAM3B: CamP = {th: 28, ph: 360, tg: [0, 0, 0], D: 12.5, u: 128, cx: 1330, cy: 600};
export const camAt = (t: number) =>
  makeCam(
    camPath(
      CAM2,
      [
        {at: T.tilt, dur: 5.5, cam: CAM3A},
        {at: T.applyB, dur: 5.5, cam: CAM3M},
        {at: T.orbit, dur: 8.5, cam: CAM3B},
      ],
      t,
    ),
  );

/* ---------- Zustände ---------- */
export const tA = (t: number) => prog(t, T.apply, 5) - prog(t, T.back, 2.2);
export const tB = (t: number) => prog(t, T.applyB, 5.5);
export const Mat = (t: number): M3 => (t < T.tilt ? lerpM3(A3, tA(t)) : lerpM3(B, tB(t)));
export const floorZ = (t: number) => -2.4 * prog(t, T.sink, 2.6);

const EIG_COL = [MATH.chalk.base, MATH.yellow.base, MATH.mint.base, MATH.lavender.base];
const sc = (p: V3, k: number): V3 => [p[0] * k, p[1] * k, p[2] * k];
const GLASS = {glass: '#C9D4FF', dark: '#1E2A5C', rimColor: MATH.sky.base, front: 0.26, back: 0.8};

export const drawWorld = (ctx: Ctx, t: number) => {
  const cam = camAt(t);
  const L = lightOf(cam);
  const M = Mat(t);
  const a = tA(t);
  const zf = floorZ(t);
  const gridOn = prog(t, T.zoom, 0.3);
  const tilt = prog(t, T.tilt, 5.5);
  const hi = prog(t, T.hi, 0.7);
  const back = prog(t, T.back + 0.2, 1.2);
  const sphere = prog(t, T.sphere, 1.4);
  const b = tB(t);
  const e3 = prog(t, T.eig3, 0.8);
  const in3D = t >= T.fan3;

  /* Boden: Lichtfleck und Schatten (nur im Raum) */
  if (tilt > 0) floorSpot(ctx, cam, [0, 0, zf], 6, prog(t, T.sink, 2));
  if (sphere > 0) floorShadow(ctx, cam, [0, 0, zf], [1, 1], 1.15 * (1 + 2 * b), 1.15, 0.8 * sphere);

  /* Koordinatengitter: in 2D bildschirmfüllend, im Raum zum Horizont ausblendend */
  const morphGrid = clamp(a * 3);
  floorGrid(ctx, cam, {
    z: zf,
    color: '#6C96FF',
    alpha: 0.36 * gridOn * (1 - 0.55 * morphGrid) * lerp(1, 0.75, prog(t, T.sink, 2)),
    n: t < T.tilt ? 9 : 14,
    fadeR: lerp(40, 9, tilt),
    width: 1.5,
  });
  if (morphGrid > 0 && t < T.tilt) {
    ctx.strokeStyle = MATH.sky.base;
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.32 * morphGrid;
    for (let k = -9; k <= 9; k++) {
      if (k === 0) continue;
      seg3(ctx, cam, mulM3(M, [k, -9, 0]), mulM3(M, [k, 9, 0]));
      seg3(ctx, cam, mulM3(M, [-9, k, 0]), mulM3(M, [9, k, 0]));
    }
  }

  /* Achsen */
  ctx.strokeStyle = MATH.mist.base;
  ctx.lineWidth = 2.5;
  ctx.globalAlpha = 0.75 * gridOn * lerp(1, 0.55, tilt);
  seg3(ctx, cam, [-13, 0, 0], [13, 0, 0]);
  seg3(ctx, cam, [0, -13, 0], [0, 13, 0]);
  const zax = prog(t, T.zax, 1.2, easeOut);
  if (zax > 0) {
    ctx.globalAlpha = 0.6;
    seg3(ctx, cam, [0, 0, zf], [0, 0, lerp(zf, 3.6, zax)]);
  }

  /* Ellipsoid: Rückseiten zuerst (Pfeile liegen innen) */
  const faces = sphere > 0 ? ellipsoidFaces(cam, L, M) : [];
  drawGlass(ctx, faces, 'back', GLASS, sphere);

  /* Ursprungsgeraden des 2D-Fächers: gestrichelt; Eigengeraden durchgezogen */
  if (t < T.tilt + 2) {
    FAN2.slice(0, 8).forEach((f, i) => {
      const op = prog(t, T.rays + i * 0.05, 0.6) * (1 - back);
      const d = f.d;
      ctx.setLineDash([12, 12]);
      ctx.strokeStyle = MATH.mist.base;
      ctx.lineWidth = 1.5;
      ctx.globalAlpha = op * (f.eig ? 0.4 * (1 - hi) : lerp(0.4, 0.2, hi));
      seg3(ctx, cam, sc(d, -13), sc(d, 13));
      ctx.setLineDash([]);
      if (f.eig) {
        const solid = hi * (1 - prog(t, T.tilt, 1.2));
        ctx.strokeStyle = EIG_COL[f.eig];
        ctx.lineWidth = 2.5;
        ctx.globalAlpha = 0.6 * solid;
        seg3(ctx, cam, sc(d, -13), sc(d, 13));
      }
    });
  }

  /* Einheitskreis → Ellipse (im Raum der Äquator) */
  const circ: V3[] = Array.from({length: 161}, (_, i) => {
    const w = (i / 160) * Math.PI * 2;
    return mulM3(M, [Math.cos(w), Math.sin(w), 0]);
  });
  glowStroke(ctx, path3(cam, circ), MATH.chalk.base, 0.55 * prog(t, T.fan, 0.8) * lerp(1, 0.6, sphere), 2);

  /* Fächer in 2D (die vier Eigenpfeile gehen nahtlos in den Raum-Fächer über) */
  const w2 = lerp(0.044, 0.06, tilt);
  const h2 = lerp(0.15, 0.24, tilt);
  if (!in3D) {
    FAN2.forEach((f, i) => {
      const g = prog(t, T.fan + i * 0.05, 0.7, easeOut);
      if (g <= 0) return;
      const eig = f.eig > 0;
      const op = eig ? 1 : lerp(1, 0.3, hi) * (1 - back);
      const col = eig ? mixHex(MATH.chalk.base, EIG_COL[f.eig], hi) : MATH.chalk.base;
      arrow3(ctx, cam, [0, 0, 0], mulM3(M, sc(f.d, g)), {color: col, alpha: op, width: w2, head: h2, glow: eig ? 0.4 * hi + bump(t, T.hi, 1.2) : 0});
    });
  }

  /* Fächer im Raum: allgemeine Pfeile unter dem Glas, Eigenpfeile obenauf */
  const fan3 = (onTop: boolean) =>
    FAN3.forEach((f, i) => {
      const isE = f.eig > 0;
      if (isE !== onTop) return;
      const g = f.eig === 1 || f.eig === 2 ? 1 : prog(t, T.fan3 + i * 0.06, 0.8, easeOut);
      if (g <= 0) return;
      const tip = mulM3(M, sc(f.d, g));
      const col = f.eig === 1 || f.eig === 2 ? EIG_COL[f.eig] : f.eig === 3 ? mixHex(MATH.chalk.base, MATH.lavender.base, e3) : MATH.chalk.base;
      // gestrichelte Ursprungsgerade, bei Eigenrichtungen später durchgezogen in Farbe
      const ray = prog(t, T.fan3 + 0.4, 0.8) * (isE ? 1 - e3 : lerp(1, 0.4, e3));
      ctx.setLineDash([10, 10]);
      ctx.strokeStyle = MATH.mist.base;
      ctx.lineWidth = 1.5;
      ctx.globalAlpha = 0.4 * ray;
      seg3(ctx, cam, [0, 0, 0], sc(f.d, 3.4));
      ctx.setLineDash([]);
      if (isE && e3 > 0) {
        ctx.strokeStyle = EIG_COL[f.eig];
        ctx.lineWidth = 2.5;
        ctx.globalAlpha = 0.55 * e3;
        seg3(ctx, cam, [0, 0, 0], sc(f.d, 3.6));
      }
      arrow3(ctx, cam, [0, 0, 0], tip, {
        color: col,
        alpha: isE ? 1 : lerp(1, 0.28, e3),
        width: 0.06,
        head: 0.24,
        glow: isE ? 0.35 * e3 + bump(t, T.eig3, 1.4) + (f.eig <= 2 ? 0.35 : 0) : 0,
      });
    });
  if (in3D) fan3(false);

  /* Ellipsoid: Vorderseiten (Glas) */
  drawGlass(ctx, faces, 'front', GLASS, sphere);
  if (in3D) fan3(true);

  /* Staub nur im Raum */
  dust(ctx, cam, t, 0.8 * prog(t, T.sink, 2.5), zf);
  ctx.globalAlpha = 1;
};
