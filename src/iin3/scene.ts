// IN-V3: Der alte Fall im neuen. Rezept-Chips, das Quadrat im größeren Quadrat (Winkel), die Würfelpyramide in 3D
// (alte Pyramide auf neuer Schicht) und das Punktfeld 7 × 7 (sieben Reihen ohne letzten Punkt, Rest sechs).
import {Cam, CamP, makeCam, V3} from '../ds/canvas3d/camera';
import {Ctx, mixHex} from '../ds/canvas3d/draw';
import {bump, clamp, life, prog} from '../ds/motion';
import {frame} from '../ilg/kitLogic';
import {label, XY} from '../img/kitSet';
import {CHALK, dotGrid, KOR, LAV, MINT, MIST, pill, SKY, YEL} from '../iin/kitInduction';
import {T} from './timeline';

export const C3: XY = [1400, 580];

/* ---------- Rezept ---------- */
const recipe = (ctx: Ctx, t: number) => {
  const a = prog(t, T.frage + 0.6, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  const act = [
    bump(t, T.steckt + 0.4, 3.0) + bump(t, T.alte, 3.0) + bump(t, T.jede, 3.0) + life(t, T.rezept, Infinity, 0.4),
    bump(t, T.nachV, 2.6) + bump(t, T.rechnung, 3.0) + bump(t, T.jede + 2.6, 2.4) + life(t, T.rezept + 0.8, Infinity, 0.4),
    bump(t, T.winkel, 3.0) + bump(t, T.alte + 1.6, 2.6) + bump(t, T.spalte, 4.0) + life(t, T.rezept + 1.6, Infinity, 0.4),
  ];
  const items: [string, string, number][] = [
    ['alten Fall finden', SKY, 1105],
    ['IV einsetzen', MINT, 1405],
    ['Rest erledigen', LAV, 1680],
  ];
  items.forEach(([s, c, x], i) => {
    const ap = prog(t, [T.frage + 0.6, T.findest, T.rest][i], 0.5);
    pill(ctx, [x, 200], s, c, {alpha: a * ap, active: 0.25 + 0.75 * clamp(act[i] + (t < T.ungerade ? 1 : 0)), size: 26});
  });
};

/* ---------- Akt 1: Quadrat im Quadrat ---------- */
const phaseSquare = (ctx: Ctx, t: number) => {
  const a = prog(t, T.ungerade, 0.6) * (1 - prog(t, T.pyr - 0.2, 0.6));
  if (a <= 0.005) return;
  const S = 64;
  const c: XY = [1400, 530];
  const old = prog(t, T.steckt + 0.8, 0.6);
  const ell = prog(t, T.winkel, 0.6);
  const isL = (i: number, j: number) => i === 4 || j === 0;
  dotGrid(
    ctx,
    c,
    5,
    5,
    S,
    (i, j) => (isL(i, j) ? mixHex(CHALK, LAV, ell) : mixHex(CHALK, SKY, old)),
    (i, j) => a * prog(t, T.ungerade + 0.3 + (i + j) * 0.05, 0.4),
    {r: 15, glow: (i, j) => (i === 4 && j === 0 ? bump(t, T.winkel + 2.4, 1.4) : isL(i, j) ? bump(t, T.winkel + 0.4, 1.2) * 0.6 : bump(t, T.nachV + 0.4, 1.4) * 0.6)},
  );
  // Rahmen um das alte Quadrat 4 × 4 (unten links)
  const x0 = c[0] - 2 * S - S / 2 + 4;
  const y0 = c[1] - S - S / 2 + 4;
  frame(ctx, [x0, y0, x0 + 4 * S - 8, y0 + 4 * S - 8], SKY, a * old, {width: 3, dash: [10, 8], r: 18});
  label(ctx, [x0 + 2 * S - 4, y0 + 2 * S - 4], 'n²', {size: 40, color: SKY, alpha: a * prog(t, T.nachV, 0.5) * 0.9, weight: 800, italic: true});
  label(ctx, [c[0] + 2 * S + 56, c[1] + S / 2], 'n', {size: 32, color: LAV, alpha: a * prog(t, T.winkel + 0.8, 0.5), weight: 700, italic: true});
  label(ctx, [c[0] - S / 2, c[1] - 2 * S - 52], 'n', {size: 32, color: LAV, alpha: a * prog(t, T.winkel + 1.4, 0.5), weight: 700, italic: true});
  label(ctx, [c[0] + 2 * S + 56, c[1] - 2 * S], '1', {size: 32, color: LAV, alpha: a * prog(t, T.winkel + 2.2, 0.5), weight: 700});
  label(ctx, [c[0], c[1] + 2 * S + 70], '16 + 9 = 25', {size: 38, color: CHALK, alpha: a * prog(t, T.binom, 0.6), weight: 700, mono: true});
};

/* ---------- Akt 2: Würfelpyramide (3D) ---------- */
const camAt = (t: number): Cam => {
  const k = t - T.pyr;
  const P: CamP = {th: 26, ph: 228 + 0.6 * k, tg: [0, 0, 1.9], D: 16, u: 64, cx: 1400, cy: 600};
  return makeCam(P);
};
type Cube = {p: V3; col: string; a: number; glow: number};
const FACES: {n: V3; v: V3[]}[] = [
  {n: [0, 0, 1], v: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]},
  {n: [0, 0, -1], v: [[0, 0, 0], [0, 1, 0], [1, 1, 0], [1, 0, 0]]},
  {n: [1, 0, 0], v: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]]},
  {n: [-1, 0, 0], v: [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]]},
  {n: [0, 1, 0], v: [[0, 1, 0], [0, 1, 1], [1, 1, 1], [1, 1, 0]]},
  {n: [0, -1, 0], v: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]]},
];
const SHADE: Record<string, number> = {'0,0,1': 1.0, '1,0,0': 0.72, '-1,0,0': 0.72, '0,1,0': 0.55, '0,-1,0': 0.55, '0,0,-1': 0.4};
const drawCubes = (ctx: Ctx, cam: Cam, cubes: Cube[]) => {
  const c3 = (q: V3): V3 => [q[0] + 0.5, q[1] + 0.5, q[2] + 0.5];
  const sorted = cubes.filter((c) => c.a > 0.005).sort((x, y) => cam.depth(c3(y.p)) - cam.depth(c3(x.p)));
  for (const cb of sorted) {
    for (const f of FACES) {
      // nur Seiten, die zur Kamera zeigen
      const ctr: V3 = [cb.p[0] + 0.5 + f.n[0] * 0.5, cb.p[1] + 0.5 + f.n[1] * 0.5, cb.p[2] + 0.5 + f.n[2] * 0.5];
      const toCam: V3 = [cam.pos[0] - ctr[0], cam.pos[1] - ctr[1], cam.pos[2] - ctr[2]];
      if (toCam[0] * f.n[0] + toCam[1] * f.n[1] + toCam[2] * f.n[2] <= 0) continue;
      const pts = f.v.map((v) => cam.p([cb.p[0] + v[0], cb.p[1] + v[1], cb.p[2] + v[2]]));
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      const sh = SHADE[f.n.join(',')] ?? 0.6;
      ctx.globalAlpha = cb.a;
      ctx.fillStyle = mixHex('#0E1C46', cb.col, 0.25 + 0.55 * sh + 0.2 * cb.glow);
      ctx.fill();
      ctx.strokeStyle = mixHex('#0A1430', cb.col, 0.35 + 0.4 * cb.glow);
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
};
const phasePyramid = (ctx: Ctx, t: number) => {
  const a = prog(t, T.pyr + 0.2, 0.6) * (1 - prog(t, T.teil - 0.2, 0.6));
  if (a <= 0.005) return;
  const cam = camAt(t);
  const layerAt = [T.oben + 0.2, T.l2 + 0.1, T.l3 + 0.1, T.l4 + 0.1];
  const lift = 1.7 * prog(t, T.naechste + 0.6, 1.0) - 0.7 * prog(t, T.schicht + 1.2, 0.9);
  const slide = 1 - prog(t, T.schicht - 0.2, 1.3);
  const oldCol = mixHex(SKY, SKY, 1);
  const tint = prog(t, T.naechste, 0.6);
  const cubes: Cube[] = [];
  // alte Pyramide: Schicht k (k × k) auf Höhe 4 − k
  for (let k = 1; k <= 4; k++) {
    const ap = prog(t, layerAt[k - 1], 0.6);
    const drop = 1.2 * (1 - ap);
    for (let i = 0; i < k; i++)
      for (let j = 0; j < k; j++)
        cubes.push({p: [i - k / 2, j - k / 2, 4 - k + drop + lift], col: mixHex(MIST, oldCol, 0.5 + 0.5 * tint), a: a * ap, glow: bump(t, T.alte + 0.2, 1.6) * 0.8});
  }
  // neue Schicht 5 × 5 auf Höhe 0
  const na = prog(t, T.schicht - 0.2, 0.6);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) cubes.push({p: [i - 2.5 - 5 * slide, j - 2.5, 0], col: LAV, a: a * na, glow: bump(t, T.alte + 1.8, 1.6) * 0.8});
  drawCubes(ctx, cam, cubes);
  const n4 = a * life(t, T.dreissig, T.schicht + 1.6, 0.5, 0.4);
  label(ctx, [1400, 930], '1 + 4 + 9 + 16 = 30 Würfel', {size: 36, color: SKY, alpha: n4, weight: 700});
  label(ctx, [1400, 930], '30 + 25 = 55 Würfel', {size: 36, color: CHALK, alpha: a * prog(t, T.schicht + 1.8, 0.6), weight: 700});
  label(ctx, [1650, 420], 'alter Fall', {size: 28, color: SKY, alpha: a * life(t, T.alte, T.teil, 0.5, 0.4), weight: 700});
  label(ctx, [1660, 790], 'Rest: 5 × 5', {size: 28, color: LAV, alpha: a * life(t, T.alte + 1.6, T.teil, 0.5, 0.4), weight: 700});
};

/* ---------- Akt 3: Punktfeld 7 × 7 ---------- */
const phaseSeven = (ctx: Ctx, t: number) => {
  const a = prog(t, T.teil + 0.2, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  const S = 60;
  const c: XY = [1400, 560];
  const rows = prog(t, T.jede + 0.4, 0.6);
  const col = prog(t, T.spalte, 0.6);
  const away = prog(t, T.weg + 0.4, 0.9);
  const grp = prog(t, T.sechs + 0.2, 0.6);
  dotGrid(
    ctx,
    c,
    7,
    7,
    S,
    (i, j) => (i === 6 && j === 6 && away > 0.02 ? KOR : i === 6 ? mixHex(CHALK, LAV, col) : mixHex(CHALK, SKY, rows)),
    (i, j) => a * prog(t, T.reihen + (i + j) * 0.04, 0.4) * (i === 6 && j === 6 ? 1 - prog(t, T.sechs + 0.8, 0.6) : 1),
    {
      r: 13,
      glow: (i, j) => (i < 6 ? bump(t, T.jede + 0.5 + j * 0.18, 0.8) * 0.7 : i === 6 && j === 6 ? bump(t, T.weg + 0.4, 1.0) : bump(t, T.spalte + 0.4, 1.2) * 0.7),
      offset: (i, j) => (i === 6 && j === 6 ? [100 * away, 50 * away] : [0, 0]),
    },
  );
  // ein Punkt fliegt heraus: koralle
  const pOut: XY = [c[0] + 3 * S + 100 * away, c[1] + 3 * S + 50 * away];
  if (away > 0.05) {
    ctx.globalAlpha = a * (1 - prog(t, T.sechs + 0.8, 0.6));
    ctx.strokeStyle = KOR;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(pOut[0], pOut[1], 20, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
    label(ctx, [pOut[0] + 52, pOut[1]], '− 1', {size: 30, color: KOR, alpha: a * away * (1 - prog(t, T.sechs + 1.0, 0.6)), weight: 700});
  }
  // Sechsergruppen: jede Reihe ohne letzten Punkt
  for (let j = 0; j < 7; j++) {
    const y = c[1] + (j - 3) * S;
    frame(ctx, [c[0] - 3 * S - 26, y - 24, c[0] + 2 * S + 26, y + 24], SKY, a * rows * 0.75, {width: 2, r: 22});
  }
  // die sechs übrigen Punkte der letzten Spalte als achte Gruppe
  frame(ctx, [c[0] + 3 * S - 26, c[1] - 3 * S - 26, c[0] + 3 * S + 26, c[1] + 2 * S + 26], LAV, a * grp, {width: 3, r: 22});
  label(ctx, [c[0] - S / 2, c[1] + 4 * S + 10], '7 · (7 − 1)', {size: 32, color: SKY, alpha: a * prog(t, T.jede + 1.6, 0.5), weight: 700, mono: true});
  label(ctx, [c[0] + 3 * S, c[1] - 4 * S], '6', {size: 32, color: LAV, alpha: a * grp, weight: 700, mono: true});
  label(ctx, [c[0], c[1] + 4 * S + 70], '48 = 8 · 6', {size: 38, color: YEL, alpha: a * prog(t, T.sechs + 1.2, 0.6), weight: 800, mono: true});
};

export const drawScene = (ctx: Ctx, t: number) => {
  recipe(ctx, t);
  phaseSquare(ctx, t);
  phasePyramid(ctx, t);
  phaseSeven(ctx, t);
};
