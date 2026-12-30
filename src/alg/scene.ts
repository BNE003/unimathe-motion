// Bild rechts: die Kurve E, Kreise als Höhenlinien von f, Gradienten in den Berührpunkten, Kandidaten.
import {makeCam, V3} from '../ds/canvas3d/camera';
import {arrow3, Ctx, glowStroke, path3, seg3} from '../ds/canvas3d/draw';
import {bump, easeInOut, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {dot, ring} from '../ivr2/world';
import {curve, FAR, gf, gg, NEAR, P2, RMAX, RMIN} from './math';
import {OUTRO, T} from './timeline';

export const ORIGIN: [number, number] = [1480, 590];
export const U = 128;
export const cam = makeCam({th: 90, ph: 270, tg: [0, 0, 0], D: 40, u: U, cx: ORIGIN[0], cy: ORIGIN[1]});
export const z0 = (p: P2, k = 1): V3 => [p[0] * k, p[1] * k, 0];
export const at = (p: P2, k = 1) => cam.p(z0(p, k));
const O: V3 = [0, 0, 0];
export const sA = (t: number) => life(t, T.reveal + 0.6, OUTRO + 0.3, 0.7, 0.4);
const circ = (r: number, n = 120): V3[] => Array.from({length: n + 1}, (_, i) => [r * Math.cos((i / n) * 2 * Math.PI), r * Math.sin((i / n) * 2 * Math.PI), 0]);
// wachsender Kreis: bis zur ersten und zur letzten Berührung
export const radius = (t: number) => 0.35 + (RMIN - 0.35) * prog(t, T.lass, T.erst + 0.5 - T.lass, easeInOut) + (RMAX - RMIN) * prog(t, T.erst + 0.9, T.letzt + 0.4 - T.erst - 0.9, easeInOut);
export const GK = 0.2;

export const drawScene = (ctx: Ctx, t: number) => {
  const a = sA(t);
  if (a <= 0) return;
  ctx.strokeStyle = '#6C96FF';
  ctx.lineWidth = 1.3;
  for (let k = -2; k <= 2; k++) {
    ctx.globalAlpha = 0.2 * a;
    seg3(ctx, cam, [k, -2.65, 0], [k, 2.65, 0]);
    seg3(ctx, cam, [-2.65, k, 0], [2.65, k, 0]);
  }
  ctx.strokeStyle = MATH.mist.base;
  ctx.lineWidth = 2.6;
  ctx.globalAlpha = 0.85 * a;
  seg3(ctx, cam, [-2.65, 0, 0], [2.65, 0, 0]);
  seg3(ctx, cam, [0, -2.65, 0], [0, 2.65, 0]);
  ctx.globalAlpha = 1;

  // a) Kreis mit x² + y² = 6
  const kr = life(t, T.kreis, T.b, 0.6, 0.5) * a;
  if (kr > 0) {
    const pts = path3(cam, circ(RMAX * (0.9 + 0.1 * prog(t, T.kreis, 0.9))));
    ctx.fillStyle = MATH.yellow.base;
    ctx.globalAlpha = 0.07 * kr;
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.fill();
    ctx.setLineDash([14, 12]);
    glowStroke(ctx, pts, MATH.yellow.base, 0.7 * kr, 3);
    ctx.setLineDash([]);
  }
  // b) Höhenlinien von f
  const hl = life(t, T.bild, T.vor, 0.6, 0.5) * a;
  if (hl > 0)
    [0.5, 1, 1.5, 2, 2.5].forEach((r, i) => {
      ctx.globalAlpha = 0.32 * hl * prog(t, T.bild + 0.2 * i, 0.5);
      ctx.strokeStyle = MATH.yellow.base;
      ctx.lineWidth = 2;
      ctx.beginPath();
      path3(cam, circ(r)).forEach(([x, y], j) => (j ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
    });
  const big = life(t, T.lass, T.vor, 0.4, 0.5) * a;
  if (big > 0) {
    glowStroke(ctx, path3(cam, circ(radius(t))), MATH.yellow.base, big, 5);
    if (t > T.erst + 0.5) glowStroke(ctx, path3(cam, circ(RMIN)), MATH.yellow.base, 0.7 * big, 3.5);
  }
  // Fälle y = x und y = −x
  const l1 = prog(t, T.yx, 0.9);
  const l2 = prog(t, T.ymx, 0.9);
  const la = 0.5 * a * (1 - 0.6 * prog(t, T.vgl, 0.6));
  if (l1 > 0) glowStroke(ctx, path3(cam, [[-2.5 * l1, -2.5 * l1, 0], [2.5 * l1, 2.5 * l1, 0]]), MATH.mint.base, la, 3);
  if (l2 > 0) glowStroke(ctx, path3(cam, [[2.5 * l2, -2.5 * l2, 0], [-2.5 * l2, 2.5 * l2, 0]]), MATH.coral.base, la, 3);

  // Kurve
  const g = prog(t, T.reveal + 1, 2);
  const n = Math.max(2, Math.round(240 * g));
  glowStroke(ctx, path3(cam, Array.from({length: n + 1}, (_, i) => z0(curve((i / 240) * 2 * Math.PI)))), MATH.sky.base, a * (0.9 + 0.1 * bump(t, T.drei, 1.2)), 6);

  // Punkt (1, 1): E ist nicht leer
  dot(ctx, cam, z0(NEAR[0]), MATH.chalk.base, a * life(t, T.leer, T.b, 0.4, 0.4), 11, 0.6);
  // Gradienten in den Berührpunkten
  const ga = life(t, T.grad, T.vor, 0.5, 0.4) * a;
  if (ga > 0)
    for (const p of [NEAR[0], FAR[0]]) {
      const l = Math.hypot(...p);
      const o: P2 = [-(p[1] / l) * 0.06, (p[0] / l) * 0.06];
      const k = prog(t, T.grad + 0.2, 0.9) * GK;
      const v = (grad: P2, s: number) => {
        const from: V3 = [p[0] + s * o[0], p[1] + s * o[1], 0];
        return [from, [from[0] + grad[0] * k, from[1] + grad[1] * k, 0] as V3] as const;
      };
      const F = v(gf(p), 1);
      const G = v(gg(p), -1);
      arrow3(ctx, cam, F[0], F[1], {color: MATH.yellow.base, alpha: ga, width: 6 / U, head: 24 / U, glow: 0.3});
      arrow3(ctx, cam, G[0], G[1], {color: MATH.sky.base, alpha: ga, width: 6 / U, head: 24 / U, glow: 0.3});
      dot(ctx, cam, z0(p), MATH.chalk.base, ga, 9);
    }
  // Voraussetzung: ∇g = 0 nur im Ursprung
  const vo = life(t, T.gu + 0.8, T.gl, 0.4, 0.5) * a;
  ring(ctx, cam, O, MATH.lavender.base, vo, 15 + 5 * bump(t, T.nichtE, 1.2), 5);

  // Abstände und Kandidaten
  const dn = prog(t, T.kl, 0.8);
  const df = prog(t, T.gr, 0.8);
  if (dn > 0) glowStroke(ctx, path3(cam, [O, z0(NEAR[0], dn)]), MATH.mint.base, a, 6);
  if (df > 0) glowStroke(ctx, path3(cam, [O, z0(FAR[0], df)]), MATH.coral.base, a, 6);
  const end = prog(t, T.vgl, 0.6) * a;
  if (end > 0) {
    ctx.setLineDash([10, 10]);
    glowStroke(ctx, path3(cam, circ(RMIN)), MATH.mint.base, 0.5 * end * prog(t, T.w2, 0.6), 2.5);
    glowStroke(ctx, path3(cam, circ(RMAX)), MATH.coral.base, 0.5 * end * prog(t, T.w6, 0.6), 2.5);
    ctx.setLineDash([]);
  }
  for (const p of NEAR) dot(ctx, cam, z0(p), MATH.mint.base, a * prog(t, T.f1e + 1, 0.4), 13, 0.7);
  for (const p of FAR) dot(ctx, cam, z0(p), MATH.coral.base, a * prog(t, T.f2e + 1.2, 0.4), 13, 0.7);
  ctx.globalAlpha = 1;
};
