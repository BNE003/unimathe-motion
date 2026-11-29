// DE-V3: Spat aus drei Spalten im Raum; Scherungen machen ihn zum achsenparallelen Quader, das Volumen bleibt 4.
import {Cam, CamP, camPath, makeCam, V3} from '../ds/canvas3d/camera';
import {arrow3, Ctx, glowStroke, path3} from '../ds/canvas3d/draw';
import {bump, lerp, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {drawFloor} from '../ivr2/world';
import {C1, C1a, C1b, C2, C2a, C2b, C3, C3a, C3b} from './math';
import {T} from './timeline';

const CAM_A: CamP = {th: 22, ph: 232, tg: [1.1, 1.0, 1.1], D: 12, u: 128, cx: 1390, cy: 600};
const CAM_B: CamP = {th: 26, ph: 238, tg: [1.0, 0.8, 0.7], D: 12, u: 140, cx: 1390, cy: 620};
export const camAt = (t: number): Cam => makeCam(camPath(CAM_A, [{at: T.regel, dur: 50, cam: CAM_B}], t));
const L = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

export const colsAt = (t: number): [V3, V3, V3] => {
  const k1 = prog(t, T.zuerst + 0.4, 2.2);
  const k2 = prog(t, T.dann + 0.4, 2.0);
  const w = T.weitere + 0.4;
  const k3 = prog(t, w, 1.6);
  const k4 = prog(t, w + 1.8, 1.6);
  const k5 = prog(t, w + 3.6, 1.6);
  let c1 = C1;
  let c2 = L(C2, C2a, k1);
  let c3 = L(C3, C3a, k1);
  c3 = L(c3, C3b, k2);
  c2 = L(c2, C2b, k3);
  c1 = L(c1, C1a, k4);
  c1 = L(c1, C1b, k5);
  return [c1, c2, c3];
};

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const drawSpat = (ctx: Ctx, cam: Cam, c: [V3, V3, V3], alpha: number, tint: string) => {
  const [a, b, d] = c;
  const o: V3 = [0, 0, 0];
  const v = [o, a, b, d, add(a, b), add(a, d), add(b, d), add(add(a, b), d)];
  const faces = [
    [0, 1, 4, 2],
    [0, 1, 5, 3],
    [0, 2, 6, 3],
    [7, 4, 1, 5],
    [7, 4, 2, 6],
    [7, 5, 3, 6],
  ].map((f) => ({f, depth: f.reduce((s, i) => s + cam.depth(v[i]), 0) / 4}));
  faces.sort((x, y) => y.depth - x.depth);
  for (const {f} of faces) {
    const s = f.map((i) => cam.p(v[i]));
    ctx.beginPath();
    s.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.globalAlpha = 0.12 * alpha;
    ctx.fillStyle = tint;
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  const edges = [
    [0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [2, 4], [2, 6], [3, 5], [3, 6], [4, 7], [5, 7], [6, 7],
  ];
  for (const [i, j] of edges) glowStroke(ctx, path3(cam, [v[i], v[j]]), MATH.chalk.base, 0.55 * alpha, 1.8);
};

export const drawScene = (ctx: Ctx, t: number) => {
  const cam = camAt(t);
  const on = prog(t, T.reveal, 0.8);
  drawFloor(ctx, cam, {alpha: 0.28 * on, n: 6, fadeR: 6});
  ctx.strokeStyle = MATH.mist.base;
  ctx.lineWidth = 2.4;
  for (const [a, b] of [
    [[-0.6, 0, 0], [3.4, 0, 0]],
    [[0, -0.6, 0], [0, 3.2, 0]],
    [[0, 0, -0.4], [0, 0, 3.4]],
  ] as [V3, V3][]) {
    const s = path3(cam, [a, b]);
    if (s.length === 2) {
      ctx.globalAlpha = 0.8 * on;
      ctx.beginPath();
      ctx.moveTo(s[0][0], s[0][1]);
      ctx.lineTo(s[1][0], s[1][1]);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
  const c = colsAt(t);
  const sp = on * prog(t, T.raum + 0.6, 1.0);
  const boxGlow = bump(t, T.quader + 0.4, 2.0) + bump(t, T.vol, 2.0);
  drawSpat(ctx, cam, c, sp * (1 + 0.6 * boxGlow), boxGlow > 0.1 ? MATH.mint.base : MATH.sky.base);
  const cols = [MATH.sky.base, MATH.coral.base, MATH.lavender.base];
  c.forEach((v, i) => arrow3(ctx, cam, [0, 0, 0], v, {color: cols[i], alpha: on * prog(t, T.matrix + 0.6 * i, 0.8), width: 0.05, head: 0.2, glow: 0.4}));
  // Ebene x = 0 (Hinweis in S3)
  const pl = Math.max(0, prog(t, T.ebene, 0.6) - prog(t, T.dann, 0.8));
  if (pl > 0) {
    const q = [[0, -0.3, -0.2], [0, 2.4, -0.2], [0, 2.4, 2.4], [0, -0.3, 2.4]].map((p) => cam.p(p as V3));
    ctx.beginPath();
    q.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.globalAlpha = 0.12 * pl;
    ctx.fillStyle = MATH.chalk.base;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
};
