// UR-V1: Rohrknoten (links), Raum der Zustände (rechts) und Kamera pro Zeitpunkt.
import {CamP, camPath, makeCam, V3} from '../ds/canvas3d/camera';
import {arrow3, Ctx, glowStroke, path3, seg3} from '../ds/canvas3d/draw';
import {bump, clamp, easeOut, lerp, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {dashed, dot, drawParamEdge, drawPlane, GLASS_E, GLASS_G, paramFaces, rectParam, ring} from '../ivr2/world';
import {add, aOf, bOf, DIFF, height, overSum, sumOf, US} from './math';
import {T} from './timeline';

export const ORIGIN: [number, number] = [1400, 560];
const CAM_A: CamP = {th: 16, ph: 232, tg: [2.4, 1.8, 3.2], D: 26, u: 78, cx: 1400, cy: 560}; // Pfeile und Ebene
const CAM_S: CamP = {th: 13, ph: 238, tg: [3.4, 2.4, 4.3], D: 28, u: 66, cx: 1400, cy: 560}; // Summe im Bild
const CAM_Q: CamP = {th: 7, ph: 300, tg: [5.2, 3.6, 8.2], D: 24, u: 150, cx: 1330, cy: 560}; // flacher Blick auf den Abstand
const CAM_D: CamP = {th: 14, ph: 236, tg: [2.2, 1.4, 2.7], D: 24, u: 84, cx: 1390, cy: 560}; // Differenz
export const camAt = (t: number) =>
  makeCam(
    camPath(
      CAM_A,
      [
        {at: T.addieren - 0.3, dur: 2.2, cam: CAM_S},
        {at: T.unter + 0.6, dur: 2.6, cam: CAM_Q},
        {at: T.istDamit - 0.2, dur: 2.6, cam: CAM_D},
      ],
      t,
    ),
  );

/* ---------- Leck d(t) ---------- */
export const leakAt = (t: number) => {
  let d = prog(t, T.langsam + 0.2, T.sinktEnd - T.langsam - 0.2, (x) => x); // langsam und gleichmäßig
  d -= 0.7 * prog(t, T.egal, 1.1) - 0.5 * prog(t, T.doppelt, 1.3);
  d -= 0.8 * prog(t, T.nurWenn, 1.7);
  d += prog(t, T.istDamit, 1.6);
  const wob = life(t, T.hebt, T.dicht + 0.4, 0.5, 0.8);
  d -= 0.9 * wob * 0.5 * (1 - Math.cos((2 * Math.PI * (t - T.hebt)) / 2.6));
  return clamp(d);
};

/* ---------- Rohrknoten ---------- */
// Durchflüsse: Zustand 1 (2, 3), Zustand 2 (4, 1), Summe (6, 4); hinaus x + y − d
export const flowAt = (t: number): {x: number; y: number; z: number} => {
  const k1 = prog(t, T.vier - 0.3, 0.6);
  const k2 = prog(t, T.zehn - 0.3, 0.6);
  const k3 = prog(t, T.leck - 0.4, 0.8);
  const x = lerp(lerp(lerp(2, 4, k1), 6, k2), 2, k3);
  const y = lerp(lerp(lerp(3, 1, k1), 4, k2), 3, k3);
  return {x, y, z: x + y - leakAt(t)};
};
export const KNOT: [number, number] = [470, 350];
export const ENDS: [number, number][] = [[134, 235], [134, 465], [820, 350]];
const drops = (d: number, i: number) => d > 0.02 && i < Math.ceil(5 * d);
export const drawPipes = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal + 0.4, 0.8) * (1 - prog(t, T.schau - 0.2, 0.6));
  if (a <= 0) return;
  const f = flowAt(t);
  const vals = [f.x, f.y, f.z];
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const pipe = (w: number, color: string, al: number) => {
    ctx.globalAlpha = al * a;
    ctx.strokeStyle = color;
    ctx.lineWidth = w;
    ctx.beginPath();
    for (const e of ENDS) {
      ctx.moveTo(e[0], e[1]);
      ctx.lineTo(KNOT[0], KNOT[1]);
    }
    ctx.stroke();
  };
  pipe(66, '#8FA6E8', 1);
  pipe(56, '#101D45', 1);
  // Wasser: Breite nach Durchfluss, wandernde Striche zeigen die Richtung
  ENDS.forEach((e, i) => {
    const from = i < 2 ? e : KNOT;
    const to = i < 2 ? KNOT : e;
    const grow = prog(t, [T.zweiL, T.dreiL, T.fuenf][i] - 0.2, 0.9);
    if (grow <= 0) return;
    const end: [number, number] = [lerp(from[0], to[0], grow), lerp(from[1], to[1], grow)];
    const w = 10 + 4.2 * vals[i];
    ctx.globalAlpha = 0.85 * a;
    ctx.strokeStyle = '#3F86E8';
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(from[0], from[1]);
    ctx.lineTo(end[0], end[1]);
    ctx.stroke();
    ctx.setLineDash([16, 40]);
    ctx.lineDashOffset = -t * 70;
    ctx.globalAlpha = 0.8 * a;
    ctx.strokeStyle = '#D6E8FF';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineDashOffset = 0;
  });
  // Leck: Tropfen unter dem Knoten
  const d = leakAt(t);
  if (d > 0.02) {
    ctx.fillStyle = MATH.coral.base;
    for (let i = 0; i < 5; i++) {
      if (!drops(d, i)) continue;
      const s = ((t * 0.9 + i / 5) % 1 + 1) % 1;
      ctx.globalAlpha = a * (1 - s * s) * clamp(d * 4);
      ctx.beginPath();
      ctx.arc(KNOT[0] + 4 * Math.sin(i * 2), KNOT[1] + 34 + 110 * s * s, 7, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = a * clamp(d * 4);
    ctx.beginPath();
    ctx.arc(KNOT[0], KNOT[1] + 30, 8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
};

/* ---------- Raum ---------- */
const L3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const O: V3 = [0, 0, 0];
export const abA = (t: number) => 1 - 0.55 * life(t, T.unter + 0.6, T.istDamit, 0.8, 0.8);
export const sumA = (t: number) => life(t, T.addieren, T.leck, 0.5, 0.6) + life(t, T.unter - 0.1, T.schau, 0.5, 0.6);
export const measA = (t: number) => life(t, T.unter + 0.8, T.istDamit, 0.6, 0.6);
export const copyK = (t: number) => prog(t, T.abziehen, 1.6);

export const drawScene = (ctx: Ctx, t: number) => {
  const cam = camAt(t);
  const d = leakAt(t);
  const h = height(d);
  const axA = prog(t, T.pfeil - 0.5, 0.8);

  /* Boden und Achsen */
  if (axA > 0) {
    ctx.strokeStyle = '#6C96FF';
    ctx.lineWidth = 1.3;
    for (let i = -2; i <= 8; i++) {
      ctx.globalAlpha = 0.2 * axA;
      seg3(ctx, cam, [i, -2, 0], [i, 6, 0]);
      if (i <= 6) seg3(ctx, cam, [-2, i, 0], [8, i, 0]);
    }
    ctx.strokeStyle = MATH.mist.base;
    ctx.lineWidth = 2.8;
    ctx.globalAlpha = 0.95 * axA;
    seg3(ctx, cam, [-2, 0, 0], [8, 0, 0]);
    seg3(ctx, cam, [0, -2, 0], [0, 6, 0]);
    seg3(ctx, cam, [0, 0, -2], [0, 0, 10.5]);
    ctx.globalAlpha = 1;
  }

  /* dichte Ebene E: blass, sobald das Leck sie verschoben hat */
  const x0 = -1;
  const big = prog(t, T.addieren - 0.3, 1.6) - prog(t, T.istDamit, 1.8); // für die Summe reicht das Stück weiter
  const y0 = lerp(-1, -2.4, prog(t, T.istDamit, 1.8)); // der Pfeil (2, −2, 0) muss im Stück liegen
  const X1 = lerp(5, 6.6, big);
  const Y1 = lerp(4.4, 4.6, big);
  const grow = prog(t, T.alle + 0.2, 1.9, easeOut);
  const x1 = lerp(-0.6, X1, grow);
  const y1 = lerp(-0.6, Y1, grow);
  const eGhost = life(t, T.dicht, T.voiceEnd + 9, 0.8, 0.5);
  const oldEdge = life(t, T.langsam + 0.6, T.egal, 0.8, 0.6) * 0.55;
  if (eGhost > 0) drawPlane(ctx, paramFaces(cam, rectParam(height(0), x0, X1, y0, Y1), 10), {...GLASS_G, glass: '#FFE58A', rimColor: MATH.yellow.base}, 0.75 * eGhost);
  if (eGhost > 0 || oldEdge > 0)
    drawParamEdge(ctx, cam, rectParam(height(0), x0, X1, y0, Y1), {color: eGhost > 0 ? MATH.yellow.base : MATH.mist.base, alpha: Math.max(0.8 * eGhost, oldEdge), width: 2.4, dashed: true});

  /* Ebene der möglichen Zustände */
  const pA = prog(t, T.alle + 0.2, 0.6);
  if (pA > 0) {
    const pos = rectParam(h, x0, x1, y0, y1);
    drawPlane(ctx, paramFaces(cam, pos, 12), GLASS_E, pA * (1 - 0.35 * eGhost));
    drawParamEdge(ctx, cam, pos, {color: MATH.chalk.base, alpha: 0.8 * pA, width: 2.4});
  }
  // Ursprung: liegt darauf oder nicht
  const oOn = life(t, T.ursprung, T.addieren + 0.4, 0.4, 0.6);
  if (oOn > 0) dot(ctx, cam, O, MATH.mint.base, oOn, 11, 1 + bump(t, T.ursprung, 1.4));
  const gap = life(t, T.sinkt, T.unter + 1, 0.5, 0.6);
  if (gap > 0 && d > 0.05) {
    glowStroke(ctx, path3(cam, [O, [0, 0, -d]]), MATH.coral.base, gap, 4);
    ring(ctx, cam, O, MATH.coral.base, gap, 11, 4);
  }

  /* Zustände a und b */
  const a = aOf(d);
  const b = bOf(d);
  const ka = prog(t, T.pfeil, 1.3);
  const kb = prog(t, T.vier + 0.5, 1.3);
  const dim = abA(t);
  const last = 1 - prog(t, T.dicht, 0.8);
  const bA = dim * lerp(0.0, 1, last);
  if (ka > 0) arrow3(ctx, cam, O, L3(O, a, ka), {color: MATH.sky.base, alpha: dim, width: 0.1, head: 0.42, glow: 0.35});
  if (kb > 0) arrow3(ctx, cam, O, L3(O, b, kb), {color: MATH.lavender.base, alpha: bA, width: 0.1, head: 0.42, glow: 0.35});
  const drop = bump(t, T.beide, 1.4);
  if (ka >= 1) dot(ctx, cam, a, MATH.sky.base, dim, 8, 0.4 + drop);
  if (kb >= 1) dot(ctx, cam, b, MATH.lavender.base, bA, 8, 0.4 + drop);

  /* Summe */
  const s = sumOf(d);
  const sA = sumA(t);
  if (sA > 0) {
    const first = t < T.leck + 1;
    const k1 = first ? prog(t, T.addieren + 0.1, 1.0) : prog(t, T.unter - 0.1, 0.5);
    const k2 = first ? prog(t, T.addieren + 0.8, 1.1) : prog(t, T.unter, 0.7);
    const on = d < 0.02;
    const col = on ? (first && k2 < 1 ? MATH.chalk.base : MATH.mint.base) : MATH.coral.base;
    // Pfeil b wandert an die Spitze von a
    if (k1 > 0) arrow3(ctx, cam, L3(O, a, k1), add(L3(O, a, k1), b), {color: MATH.lavender.base, alpha: 0.55 * sA, width: 0.06, head: 0.3});
    if (k2 > 0) arrow3(ctx, cam, O, L3(O, s, k2), {color: col, alpha: sA, width: 0.1, head: 0.42, glow: 0.4});
    if (k2 >= 1) dot(ctx, cam, s, col, sA, 12, 0.8 + bump(t, first ? T.landen + 0.4 : T.passt, 1.2));
  }

  /* zwei Maßbänder über (6, 4): alte Höhe 10, Ebene 10 − d, Summe 10 − 2d */
  const mA = measA(t);
  if (mA > 0) {
    const top: V3 = [6, 4, 10];
    const pl = overSum(d);
    dot(ctx, cam, top, MATH.mist.base, mA, 8);
    dot(ctx, cam, pl, MATH.chalk.base, mA, 10, 0.7);
    if (d > 0.02) dashed(ctx, cam, pl, s, MATH.coral.base, mA, 3.4, [9, 8]);
    // Bänder seitlich versetzt (Richtung quer zur Kamera)
    const off = (k: number): V3 => [cam.r[0] * k, cam.r[1] * k, 0];
    const band = (from: V3, to: V3, k: number, color: string, al: number) => {
      if (al <= 0 || Math.abs(from[2] - to[2]) < 0.03) return;
      const p = add(from, off(k));
      const q = add(to, off(k));
      dashed(ctx, cam, from, p, MATH.mist.base, al * 0.7, 1.8, [6, 7]);
      dashed(ctx, cam, to, q, MATH.mist.base, al * 0.7, 1.8, [6, 7]);
      glowStroke(ctx, path3(cam, [p, q]), color, al, 5);
      for (const e of [p, q]) glowStroke(ctx, path3(cam, [add(e, off(-0.12)), add(e, off(0.12))]), color, al, 4);
    };
    band(top, s, 1.75, MATH.coral.base, mA * prog(t, T.fehlen, 0.6));
    band(top, pl, 0.85, MATH.chalk.base, mA * prog(t, T.nurEins + 0.2, 0.6));
  }

  /* Differenz: Weg von a nach b, Kopie am Ursprung */
  const dA = life(t, T.schau + 0.2, T.darum - 0.1, 0.4, 0.6);
  if (dA > 0) {
    const kd = prog(t, T.schau + 0.4, 1.7);
    arrow3(ctx, cam, a, L3(a, b, kd), {color: MATH.yellow.base, alpha: dA, width: 0.1, head: 0.42, glow: 0.5});
    const kc = copyK(t);
    if (kc > 0) {
      const from = L3(a, O, kc);
      arrow3(ctx, cam, from, add(from, DIFF), {color: MATH.yellow.base, alpha: dA, width: 0.12, head: 0.46, glow: 0.6 + bump(t, T.unterschied, 1.6)});
    }
  }

  /* eine Messung plus E */
  if (t > T.darum) {
    dot(ctx, cam, a, MATH.sky.base, prog(t, T.darum, 0.5), 13, 0.8 + bump(t, T.messung, 1.4));
    US.forEach((u, i) => {
      const k = prog(t, T.dazu - 0.8 + i * 0.55, 0.9);
      if (k <= 0) return;
      const q = add(a, u);
      arrow3(ctx, cam, a, L3(a, q, k), {color: MATH.yellow.base, alpha: 1, width: 0.08, head: 0.36, glow: 0.35});
      if (k >= 1) dot(ctx, cam, q, MATH.chalk.base, 1, 9, 0.6);
    });
  }
  ctx.globalAlpha = 1;
};
