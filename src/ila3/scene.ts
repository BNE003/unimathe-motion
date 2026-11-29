// LA-V3: Punktwolke im Raum sinkt unter f auf den Boden (die Zielebene). Kern = Gerade, die im Nullpunkt verschwindet.
import {Cam, CamP, camPath, makeCam, V3} from '../ds/canvas3d/camera';
import {arrow3, Ctx, glowStroke, path3, seg3} from '../ds/canvas3d/draw';
import {bump, easeOut, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {dot} from '../ivr2/world';
import {fA, FIBER, KER, LAT} from './math';
import {T} from './timeline';

export const ZS = 1.5; // Höhe der Quellwolke
export const Z0 = -1.6; // Zielebene (Boden)
const CAM_A: CamP = {th: 26, ph: 244, tg: [0.6, 0.2, 0.0], D: 14, u: 104, cx: 1390, cy: 540};
const CAM_B: CamP = {th: 36, ph: 256, tg: [0.6, 0.0, -1.0], D: 14, u: 122, cx: 1390, cy: 580};
export const camAt = (t: number): Cam => makeCam(camPath(CAM_A, [{at: T.ankommt, dur: 2.6, cam: CAM_B}], t));

export const src = (p: V3): V3 => [0.9 * p[0], 0.9 * p[1], ZS + 0.9 * p[2]];
export const tgt = (p: V3): V3 => {
  const [u, v] = fA(p);
  return [u, v, Z0];
};
const L = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export const kAll = (t: number) => prog(t, T.sinkt, 3.0, easeOut) - prog(t, T.kern, 1.0) + prog(t, T.ankommt, 2.4, easeOut);
const kerPts = (n = 9): V3[] => Array.from({length: n}, (_, i) => {
  const s = -0.5 + i / (n - 1);
  return [s * KER[0], s * KER[1], s * KER[2]];
});

export const drawScene = (ctx: Ctx, t: number) => {
  const cam = camAt(t);
  const on = prog(t, T.reveal, 0.8);
  // Boden = Zielebene ℝ²
  const fl = on * prog(t, T.boden, 0.8);
  if (fl > 0) {
    ctx.strokeStyle = '#6C96FF';
    ctx.lineWidth = 1.4;
    for (let k = -4; k <= 4; k++) {
      ctx.globalAlpha = 0.28 * fl;
      seg3(ctx, cam, [k, -3.5, Z0], [k, 3.5, Z0]);
      if (Math.abs(k) <= 3) seg3(ctx, cam, [-4.5, k, Z0], [4.5, k, Z0]);
    }
    ctx.strokeStyle = MATH.mist.base;
    ctx.lineWidth = 2.6;
    ctx.globalAlpha = 0.9 * fl;
    seg3(ctx, cam, [-4.5, 0, Z0], [4.5, 0, Z0]);
    seg3(ctx, cam, [0, -3.5, Z0], [0, 3.5, Z0]);
    ctx.globalAlpha = 1;
    // Bild = ganze Ebene: Boden leuchtet
    const img = life(t, T.spannen, T.darum + 1, 0.8, 0.8) * fl;
    if (img > 0) {
      const c = [[-4.5, -3.5], [4.5, -3.5], [4.5, 3.5], [-4.5, 3.5]].map(([x, y]) => cam.p([x, y, Z0]));
      ctx.beginPath();
      c.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.globalAlpha = 0.16 * img;
      ctx.fillStyle = MATH.mint.base;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }
  // Achsen der Quelle (ℝ³), gedämpft
  const sa = on * (1 - kAll(t));
  ctx.strokeStyle = MATH.mist.base;
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.6 * sa;
  seg3(ctx, cam, src([-1.4, 0, 0]), src([1.4, 0, 0]));
  seg3(ctx, cam, src([0, -1.4, 0]), src([0, 1.4, 0]));
  seg3(ctx, cam, src([0, 0, -1.4]), src([0, 0, 1.4]));
  ctx.globalAlpha = 1;

  // Punktwolke
  const k = kAll(t);
  const cloud = on * prog(t, T.abb, 0.8);
  if (cloud > 0) LAT.forEach((p) => dot(ctx, cam, L(src(p), tgt(p), k), MATH.chalk.base, 0.85 * cloud * (1 - 0.6 * life(t, T.kern, T.ankommt, 0.6, 0.6)), 6));

  // Kern: Gerade durch (−2, 1, 1), schrumpft in den Nullpunkt
  const kA = life(t, T.kern, T.zaehlen + 6, 0.6, 0.8);
  if (kA > 0) {
    const kk = Math.max(prog(t, T.null, 2.2, easeOut) * (1 - prog(t, T.parallele - 0.4, 0.8)), k);
    const a = L(src([0.6 * KER[0], 0.6 * KER[1], 0.6 * KER[2]]), tgt([0, 0, 0]), kk);
    const b = L(src([-0.6 * KER[0], -0.6 * KER[1], -0.6 * KER[2]]), tgt([0, 0, 0]), kk);
    glowStroke(ctx, path3(cam, [a, b]), MATH.lavender.base, kA, 3.4);
    kerPts().forEach((p) => dot(ctx, cam, L(src(p), tgt(p), kk), MATH.lavender.base, kA, 7));
    dot(ctx, cam, [0, 0, Z0], '#FFFFFF', kA * prog(t, T.null + 1.8, 0.4), 9, 1.2 + bump(t, T.istKern, 1.6));
  }
  // Faser: Parallele zum Kern durch (1, 0, 0)
  const fA_ = life(t, T.parallele, T.ankommt + 0.5, 0.6, 0.6);
  if (fA_ > 0) {
    const kf = prog(t, T.parallele + 1.2, 2.0, easeOut);
    const pts = kerPts().map((q) => [FIBER[0] + q[0], FIBER[1] + q[1], FIBER[2] + q[2]] as V3);
    glowStroke(ctx, path3(cam, [L(src(pts[0]), tgt(pts[0]), kf), L(src(pts[pts.length - 1]), tgt(pts[pts.length - 1]), kf)]), MATH.chalk.base, 0.8 * fA_, 2.6);
    pts.forEach((p) => dot(ctx, cam, L(src(p), tgt(p), kf), MATH.chalk.base, fA_, 6.5));
  }
  // Bilder der Einheitsvektoren auf dem Boden
  const iA = life(t, T.bilder, T.darum + 1, 0.6, 0.8);
  if (iA > 0) {
    const cols = [MATH.sky.base, MATH.coral.base, MATH.chalk.base];
    [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((e, i) => {
      const g = prog(t, T.bilder + 1.2 + i * 1.6, 0.9);
      if (g > 0) arrow3(ctx, cam, [0, 0, Z0], L([0, 0, Z0], tgt(e as V3), g), {color: cols[i], alpha: iA * (i === 1 ? 1 - 0.5 * prog(t, T.schon, 0.6) : 1), width: 0.075, head: 0.3, glow: 0.4 + (i !== 1 ? bump(t, T.schon + 0.5, 1.6) : 0)});
    });
  }
};
