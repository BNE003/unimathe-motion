// Fläche z = (x² + y²)·e^(−x), oben in der Höhe z = 2 abgeschnitten, mit Höhenlinien.
import {camPath, CamP, makeCam, V3} from '../ds/canvas3d/camera';
import {Ctx, glowStroke, path3, seg3} from '../ds/canvas3d/draw';
import {drawGlass} from '../ds/canvas3d/mesh';
import {bump, easeOut, lerp, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {dot, GLASS_E, paramFaces} from '../ivr2/world';
import {f, SADDLE} from './math';
import {OUTRO, T} from './timeline';

export const ORIGIN: [number, number] = [1480, 600];
const KZ = 1.15;
const TOP = 2;
const YM = 1.45;
const X0 = -0.9;
const X1 = 3.7;
const C: CamP = {th: 30, ph: 300, tg: [1.35, 0, 0.75], D: 15, u: 122, cx: ORIGIN[0], cy: ORIGIN[1]};
export const camAt = (t: number) =>
  makeCam(camPath(C, [
    {at: T.p2, dur: 4, cam: {...C, ph: 314, th: 26}},
    {at: T.c, dur: 4, cam: {...C, ph: 326, th: 20, u: 104, cy: ORIGIN[1] + 60}},
  ], t));
// halbe Breite des Gebiets {f ≤ c} über x
const half = (x: number, c: number) => Math.sqrt(Math.max(0, c * Math.exp(x) - x * x));
export const at = (x: number, y: number): V3 => [x, y, f(x, y) * KZ];
// letztes Stück einer Höhenlinie von x = a (innen) bis zur x-Achse; b liegt außerhalb
const arc = (run: V3[], a: number, b: number, c: number, s: number, end: boolean) => {
  let lo = a;
  let hi = b;
  for (let i = 0; i < 30; i++) {
    const m = (lo + hi) / 2;
    if (c * Math.exp(m) - m * m >= 0) lo = m;
    else hi = m;
  }
  const pts = [0, 0.02, 0.08, 0.2, 0.4, 0.7].map((k) => at(lerp(lo, a, k), s * half(lerp(lo, a, k), c)));
  run.push(...(end ? pts.reverse() : pts));
};
export const PMIN = at(0, 0);
export const PSAD = at(2, 0);
export const sceneA = (t: number) => life(t, T.a + 0.4, OUTRO + 0.3, 1, 0.4);
export const YOUT = 1.9;

export const drawScene = (ctx: Ctx, t: number) => {
  const a = sceneA(t);
  if (a <= 0) return;
  const cam = camAt(t);
  const axis = (p: V3, q: V3, c: string) => {
    ctx.strokeStyle = c;
    ctx.lineWidth = 3;
    ctx.globalAlpha = 0.75 * a;
    seg3(ctx, cam, p, q);
  };
  axis([X0 - 0.2, 0, 0], [X1 + 0.45, 0, 0], MATH.coral.base);
  axis([0, -YM - 0.5, 0], [0, YM + 0.7, 0], MATH.sky.base);
  const g = prog(t, T.a + 0.5, 1.8, easeOut);
  const xe = lerp(X0, X1, g);
  const pos = (u: number, v: number): V3 => {
    const x = X0 + (xe - X0) * u;
    return at(x, Math.min(YM, half(x, TOP)) * (2 * v - 1));
  };
  for (const q of paramFaces(cam, pos, 44)) drawGlass(ctx, [q], q.back ? 'back' : 'front', {...GLASS_E, front: 0.34, back: 0.6}, a);
  // Höhenlinien
  for (const c of [0.08, 0.25, SADDLE, 0.9, 1.4, TOP]) {
    for (const s of [1, -1]) {
      let run: V3[] = [];
      let was = false;
      const flush = () => {
        if (run.length > 1) glowStroke(ctx, path3(cam, run), MATH.chalk.base, a * (c === SADDLE ? 0.75 : 0.42), c === SADDLE ? 2.6 : 1.8);
        run = [];
      };
      const step = (xe - X0) / 400;
      for (let i = 0; i <= 400; i++) {
        const x = X0 + ((xe - X0) * i) / 400;
        const y = half(x, c);
        const inside = c * Math.exp(x) - x * x >= 0;
        // am Rand des Gebiets bis zur x-Achse durchziehen, damit sich die Linie schließt
        if (inside && y <= YM) {
          if (!was) arc(run, x, x - step, c, s, false);
          run.push(at(x, s * y));
        } else {
          if (!inside && run.length) arc(run, x - step, x, c, s, true);
          flush();
        }
        was = inside;
      }
      flush();
    }
  }
  // Schnitte durch den Sattel
  const line = (fn: (s: number) => V3, k: number, color: string, al: number) => {
    if (k <= 0 || al <= 0) return;
    const pts = (d: number) => path3(cam, Array.from({length: 41}, (_, i) => fn((d * k * i) / 40)));
    glowStroke(ctx, pts(1), color, a * al, 6);
    glowStroke(ctx, pts(-1), color, a * al, 6);
    // deckender Kern, damit die Farbe auf der hellen Fläche erhalten bleibt
    ctx.globalAlpha = a * al;
    ctx.strokeStyle = color;
    ctx.lineWidth = 6.5;
    for (const d of [1, -1]) {
      ctx.beginPath();
      pts(d).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
    }
  };
  const cut = 1 - prog(t, T.c, 0.5);
  line((s) => at(2 + 1.35 * s, 0), prog(t, T.rx, 1.2), MATH.coral.base, cut);
  line((s) => at(2, YM * s), prog(t, T.ry, 1.2), MATH.sky.base, cut);
  // Kurve über der y-Achse wächst über die Fläche hinaus
  line((s) => at(0, YOUT * s), prog(t, T.yq, 2.4), MATH.sky.base, 1 - prog(t, OUTRO, 0.4));
  const p1 = prog(t, T.krit, 0.5);
  const p2 = prog(t, T.krit2, 0.5);
  dot(ctx, cam, PMIN, MATH.yellow.base, a * p1, 13 + 7 * (bump(t, T.min, 1.4) + bump(t, T.gmin, 1.4)), 0.8);
  dot(ctx, cam, PSAD, MATH.yellow.base, a * p2, 13 + 7 * bump(t, T.sat, 1.4), 0.8);
  ctx.globalAlpha = 1;
};
