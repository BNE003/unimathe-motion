// VA-V1: Foto, Farbwürfel, Wolke und Kamera pro Zeitpunkt.
import {CamP, camPath, makeCam, V3} from '../ds/canvas3d/camera';
import {arrow3, Ctx, floorShadow, glowStroke, path3, poly, seg3} from '../ds/canvas3d/draw';
import {bump, clamp, easeOut, lerp, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {dashed, dot, ring} from '../ivr2/world';
import {A0, add, B0, COLS, cut, PA, PB, PIXELS, Px, ROWS, V} from './math';
import {T} from './timeline';

/* ---------- Welt: 255 Farbstufen = 4 Einheiten, x = Rot, y = Grün, z = Blau ---------- */
export const K = 4 / 255;
export const P3 = (c: V3): V3 => [c[0] * K, c[1] * K, c[2] * K];

export const ORIGIN: [number, number] = [1390, 540];
const CAM_A: CamP = {th: 20, ph: 304, tg: [2, 2, 2], D: 13, u: 126, cx: 1390, cy: 550};
const CAM_F: CamP = {th: 24, ph: 316, tg: P3([244, 180, 22]), D: 9, u: 330, cx: 1390, cy: 560}; // Kante Rot 255 / Blau 0
const CAM_O: CamP = {th: 20, ph: 300, tg: [2.9, 2.5, 1.7], D: 13, u: 140, cx: 1400, cy: 560}; // Wände offen
const CAM_G: CamP = {th: 22, ph: 312, tg: [2, 2, 2], D: 22, u: 52, cx: 1390, cy: 560}; // kleiner Würfel im großen Raum

export const camAt = (t: number) =>
  makeCam(
    camPath(
      CAM_A,
      [
        {at: T.stoesst - 0.2, dur: 2.6, cam: CAM_F},
        {at: T.nun, dur: 2.4, cam: CAM_A},
        {at: T.bleibt - 0.2, dur: 2.2, cam: CAM_F},
        {at: T.weg - 0.1, dur: 2.2, cam: CAM_O},
        {at: T.klein, dur: 4.2, cam: CAM_G},
      ],
      t,
    ),
  );

/* ---------- Zustand der Farben ---------- */
// Hinweg in zwei Etappen: erst gleiten alle frei, dann stößt die Blume an
const fwd = (t: number) => 0.35 * prog(t, T.schiebt, 2.6) + 0.65 * prog(t, T.stoesst + 0.3, T.strichDa - T.stoesst - 0.3);
const back = (t: number) => prog(t, T.wandert - 0.1, 2.0);
export const rewind = (t: number) => prog(t, T.weg + 0.1, 1.5);
const out = (t: number) => prog(t, T.hinaus, 2.4) - prog(t, T.zurueck + 0.1, 2.0);

export const colorAt = (c: V3, t: number): V3 => {
  const r = rewind(t);
  if (r >= 1) return add(c, V, out(t));
  const f = cut(add(c, V, fwd(t)));
  const b = back(t);
  const cur = b > 0 ? cut(add(f, V, -b)) : f;
  return r > 0 ? [lerp(cur[0], c[0], r), lerp(cur[1], c[1], r), lerp(cur[2], c[2], r)] : cur;
};
// an der Wand? (nur solange abgeschnitten wird)
const hitAt = (c: V3, t: number) => {
  if (t >= T.weg) return 0;
  const f = add(c, V, fwd(t));
  const over = Math.max(f[0] - 255, -f[2]);
  return clamp(over / 6) * (1 - prog(t, T.wandert, 0.8));
};
// Links stehen Foto und Text: In Nahaufnahme und offenem Raum läuft das 3D-Bild dort weich aus.
export const nearAt = (t: number) => life(t, T.stoesst - 0.2, T.nun + 1.6, 0.8, 0.6) + life(t, T.bleibt - 0.2, T.weg + 1.4, 0.8, 0.6);
export const maskAt = (t: number) => Math.max(nearAt(t), prog(t, T.weg, 0.8));
export const wallsAt = (t: number) => prog(t, T.wuerfel - 0.6, 1.2) * (1 - prog(t, T.waende - 0.1, 1.4));

/* ---------- Foto ---------- */
export const TILE = 13;
export const PHOTO: [number, number] = [96, 190];
export const PHOTO_W = COLS * TILE;
export const PHOTO_H = ROWS * TILE;
const css = (c: V3) => {
  const [r, g, b] = cut(c).map(Math.round);
  return `rgb(${r},${g},${b})`;
};
export const cssColor = css;

export const drawPhoto = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8);
  if (a <= 0) return;
  const [x0, y0] = PHOTO;
  ctx.save();
  ctx.globalAlpha = a;
  ctx.beginPath();
  ctx.roundRect(x0, y0, PHOTO_W, PHOTO_H, 14);
  ctx.clip();
  for (const p of PIXELS) {
    ctx.fillStyle = css(colorAt(p.c, t));
    ctx.fillRect(x0 + p.col * TILE, y0 + p.row * TILE, TILE + 0.6, TILE + 0.6);
  }
  ctx.restore();
  // die beiden Gelbtöne im Foto markieren
  const mark = (p: Px, al: number) => {
    if (al <= 0) return;
    ctx.globalAlpha = al;
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#0B1530';
    ctx.strokeRect(x0 + p.col * TILE - 5, y0 + p.row * TILE - 5, TILE + 10, TILE + 10);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#FFFFFF';
    ctx.strokeRect(x0 + p.col * TILE - 8, y0 + p.row * TILE - 8, TILE + 16, TILE + 16);
  };
  mark(PA, life(t, T.drei - 0.6, T.foto + 0.6, 0.4, 0.5) + life(t, T.schau, T.plus, 0.4, 0.5) + life(t, T.hinaus, T.klein, 0.4, 0.5));
  mark(PB, life(t, T.schau + 0.3, T.plus, 0.4, 0.5));
  ctx.globalAlpha = 1;
};

/* ---------- Würfel ---------- */
type Q = [V3, V3, V3, V3];
const FACES: {q: Q; n: V3; key: string}[] = [
  {key: 'r0', n: [-1, 0, 0], q: [[0, 0, 0], [0, 4, 0], [0, 4, 4], [0, 0, 4]]},
  {key: 'r1', n: [1, 0, 0], q: [[4, 0, 0], [4, 4, 0], [4, 4, 4], [4, 0, 4]]},
  {key: 'g0', n: [0, -1, 0], q: [[0, 0, 0], [4, 0, 0], [4, 0, 4], [0, 0, 4]]},
  {key: 'g1', n: [0, 1, 0], q: [[0, 4, 0], [4, 4, 0], [4, 4, 4], [0, 4, 4]]},
  {key: 'b0', n: [0, 0, -1], q: [[0, 0, 0], [4, 0, 0], [4, 4, 0], [0, 4, 0]]},
  {key: 'b1', n: [0, 0, 1], q: [[0, 0, 4], [4, 0, 4], [4, 4, 4], [0, 4, 4]]},
];

export const drawScene = (ctx: Ctx, t: number) => {
  const cam = camAt(t);
  const walls = wallsAt(t);
  const press = life(t, T.stoesst + 0.4, T.nun, 0.8, 0.8);
  const finale = prog(t, T.klein, 1.6);
  const cubeLine = Math.max(walls, 0.85 * finale, 0.5 * prog(t, T.waende, 1.4));

  /* großer Raum: Achsen wachsen über den Würfel hinaus */
  const open = prog(t, T.waende, 2.2, easeOut);
  const axis = prog(t, T.rot - 0.4, 0.6);
  if (open > 0) {
    ctx.strokeStyle = MATH.mist.base;
    ctx.lineWidth = 1.3;
    const R = 5;
    for (let i = -R; i <= R + 2; i++) {
      ctx.globalAlpha = 0.24 * open;
      seg3(ctx, cam, [i * 2, -R * 2, 0], [i * 2, R * 2 + 4, 0]);
      seg3(ctx, cam, [-R * 2, i * 2, 0], [R * 2 + 4, i * 2, 0]);
    }
  }
  const lenA = (k: number) => lerp(4 * k, 7.4, open);
  const neg = -3.4 * open;
  ([
    [[1, 0, 0], T.rot, MATH.coral.base],
    [[0, 1, 0], T.gruen, MATH.mint.base],
    [[0, 0, 1], T.blau, MATH.sky.base],
  ] as [V3, number, string][]).forEach(([d, at, color]) => {
    const k = prog(t, at, 0.7, easeOut);
    if (k <= 0 || axis <= 0) return;
    const L = lenA(k);
    glowStroke(ctx, path3(cam, [d.map((v) => v * neg) as V3, d.map((v) => v * L) as V3]), color, 0.9, 3.4);
  });

  if (walls > 0) floorShadow(ctx, cam, [2, 2, -0.02], [1, 0], 3.4, 3.4, 0.5 * walls);

  /* Wände: Rückseiten zuerst */
  const face = (f: (typeof FACES)[number], front: boolean) => {
    const c: V3 = [2 + 2 * f.n[0], 2 + 2 * f.n[1], 2 + 2 * f.n[2]];
    const toCam = [cam.pos[0] - c[0], cam.pos[1] - c[1], cam.pos[2] - c[2]];
    const isFront = toCam[0] * f.n[0] + toCam[1] * f.n[1] + toCam[2] * f.n[2] > 0;
    if (isFront !== front) return;
    const hot = (f.key === 'r1' || f.key === 'b0') ? press : 0;
    ctx.globalAlpha = walls * (front ? 0.05 : 0.1) + 0.05 * finale * (1 - walls);
    ctx.fillStyle = '#9DB8FF';
    poly(ctx, f.q.map((p) => cam.p(p)));
    ctx.fill();
    if (hot > 0) {
      ctx.globalAlpha = 0.13 * hot;
      ctx.fillStyle = MATH.coral.base;
      poly(ctx, f.q.map((p) => cam.p(p)));
      ctx.fill();
    }
  };
  FACES.forEach((f) => face(f, false));
  const edges = (alpha: number) => {
    ctx.strokeStyle = '#C4D2FF';
    ctx.lineWidth = 2.2;
    for (const [i, j] of [[0, 0], [0, 4], [4, 0], [4, 4]]) {
      ctx.globalAlpha = 0.6 * alpha;
      seg3(ctx, cam, [0, i, j], [4, i, j]);
      seg3(ctx, cam, [i, 0, j], [i, 4, j]);
      seg3(ctx, cam, [i, j, 0], [i, j, 4]);
    }
  };
  if (cubeLine > 0) edges(cubeLine);
  if (press > 0) glowStroke(ctx, path3(cam, [[4, 0, 0], [4, 4, 0]]), MATH.coral.base, press * 0.9, 4);

  /* blasse alte Plätze der Blume */
  const ghost = life(t, T.wandert + 0.6, T.weg, 1.0, 0.5) * 0.4;
  if (ghost > 0)
    for (const p of PIXELS) {
      if (p.kind !== 'flower') continue;
      const s = cam.p(P3(p.c));
      ctx.globalAlpha = ghost;
      ctx.strokeStyle = css(p.c);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(s[0], s[1], 0.032 * cam.scale(P3(p.c)), 0, Math.PI * 2);
      ctx.stroke();
    }

  /* Wolke */
  const showPair = life(t, T.schau, T.weg, 0.5, 0.5);
  const ok = life(t, T.sitzt + 0.2, T.klein + 0.6, 0.5, 1.2);
  const pts = PIXELS.map((p) => {
    const special = p === PA;
    const at = special ? T.punkt + 0.1 : T.foto + 0.2 + 1.7 * p.r;
    const f = prog(t, at, special ? 1.4 : 1.6);
    const c = colorAt(p.c, t);
    const w = P3(c);
    return {p, f, c, w, d: cam.depth(w)};
  })
    .filter((q) => q.f > 0)
    .sort((a, b) => b.d - a.d);
  for (const {p, f, c, w} of pts) {
    const s = cam.p(w);
    const x0 = PHOTO[0] + (p.col + 0.5) * TILE;
    const y0 = PHOTO[1] + (p.row + 0.5) * TILE;
    const x = lerp(x0, s[0], f);
    const y = lerp(y0, s[1], f) - 60 * Math.sin(Math.PI * f);
    const rad = lerp(TILE / 2, 0.036 * cam.scale(w), f);
    ctx.globalAlpha = 1;
    ctx.fillStyle = css(c);
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.35;
    ctx.strokeStyle = '#0B1530';
    ctx.lineWidth = 1;
    ctx.stroke();
    const h = hitAt(p.c, t);
    if (h > 0) {
      ctx.globalAlpha = 0.75 * h * (1 - 0.7 * showPair);
      ctx.strokeStyle = MATH.coral.base;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, rad + 1.5, 0, Math.PI * 2);
      ctx.stroke();
    }
    if (ok > 0 && p.r < 0.4) {
      ctx.globalAlpha = 0.8 * ok;
      ctx.strokeStyle = MATH.mint.base;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(x, y, rad + 1.5, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  FACES.forEach((f) => face(f, true));

  /* erster Punkt: Weg entlang der drei Achsen */
  const box = life(t, T.punkt + 0.9, T.foto + 1.2, 0.6, 0.6);
  if (box > 0) {
    const [x, y, z] = P3(A0);
    dashed(ctx, cam, [x, 0, 0], [x, y, 0], MATH.mint.base, box, 3);
    dashed(ctx, cam, [x, y, 0], [x, y, z], MATH.sky.base, box, 3);
    dashed(ctx, cam, [0, 0, 0], [x, 0, 0], MATH.coral.base, box, 3);
    dot(ctx, cam, [x, y, z], css(A0), box, 11, 0.9);
  }

  /* der Filter als Pfeil neben der Wolke */
  const arrA = life(t, T.vektor - 0.3, T.schau, 0.5, 0.6);
  const turn = prog(t, T.nun + 0.2, 1.0);
  const arrB = life(t, T.nun, T.bleibt, 0.5, 0.6);
  const arrC = life(t, T.hinaus - 0.4, T.klein, 0.5, 0.6);
  const base: V3 = [2.1, 0, 4.7];
  const v3 = P3(V);
  const L = 1.5; // zur Lesbarkeit verlängert gezeichnet, Richtung stimmt
  const draw = (al: number, sgn: number) => {
    if (al <= 0) return;
    const m: V3 = [base[0] + (v3[0] * L) / 2, base[1] + (v3[1] * L) / 2, base[2] + (v3[2] * L) / 2];
    const h = (sgn * L) / 2;
    arrow3(ctx, cam, add(m, v3, -h), add(m, v3, h), {color: MATH.yellow.base, alpha: al, width: 0.07, head: 0.26, glow: 0.4});
  };
  draw(arrA, 1);
  draw(arrB, turn < 0.5 ? 1 - 2 * turn + 0.001 : -(2 * turn - 1));
  const tC = prog(t, T.zurueck - 0.3, 0.8);
  draw(arrC, tC < 0.5 ? 1 - 2 * tC + 0.001 : -(2 * tC - 1));

  /* zwei Gelbtöne: alte Plätze, Weg und gemeinsamer Punkt */
  const merge = life(t, T.schau, T.nun, 0.5, 0.6);
  if (merge > 0) {
    for (const [c, at] of [[A0, T.schau], [B0, T.schau + 0.4]] as [V3, number][]) {
      const a = merge * prog(t, at, 0.5);
      dashed(ctx, cam, P3(c), P3([255, 210, 0]), '#FFFFFF', a * 0.8, 2.6);
      dot(ctx, cam, P3(c), css(c), a, 13, 0.4);
      ring(ctx, cam, P3(c), '#FFFFFF', a, 16, 3);
    }
    ring(ctx, cam, P3([255, 210, 0]), MATH.coral.base, merge * prog(t, T.jetztLiegen, 0.4), 18 + 26 * (1 - prog(t, T.jetztLiegen, 0.6)), 5);
    dot(ctx, cam, P3([255, 210, 0]), css([255, 210, 0]), merge, 11, 0.4 + bump(t, T.jetztLiegen, 1));
  }
  const after = life(t, T.bleibt, T.weg, 0.6, 0.4);
  if (after > 0) {
    for (const c of [A0, B0]) ring(ctx, cam, P3(c), '#FFFFFF', after * 0.9, 14, 3);
    dot(ctx, cam, P3([215, 200, 40]), css([215, 200, 40]), after, 12, 0.4);
    ring(ctx, cam, P3([215, 200, 40]), MATH.coral.base, after, 18, 5);
  }
  const pOut = life(t, T.rot280 - 0.4, T.zurueck + 0.3, 0.5, 0.5);
  if (pOut > 0) ring(ctx, cam, P3(colorAt(A0, t)), '#FFFFFF', pOut, 15, 4);
  ctx.globalAlpha = 1;
};
