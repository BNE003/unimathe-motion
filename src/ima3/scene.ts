// MA-V3: drei Ebenen als Glasscheiben um den Lösungspunkt. Eine Zeilenumformung dreht eine Scheibe
// um ihre Schnittgerade mit einer anderen (Ebenenschar), der Punkt bleibt stehen.
import {Cam, CamP, camPath, cross3, makeCam, norm3, V3} from '../ds/canvas3d/camera';
import {Ctx, glowStroke, path3} from '../ds/canvas3d/draw';
import {GlassStyle} from '../ds/canvas3d/mesh';
import {bump, easeOut, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {dashed, dot, drawFloor, drawPlane, GLASS_E, GLASS_G, paramFaces, ring} from '../ivr2/world';
import {comb, E1, E2, E2b, E3, E3b, EA, EB, H12, H13, H23, P, Plane} from './math';
import {T} from './timeline';

/* ---------- Kamera ---------- */
const CAM_A: CamP = {th: 24, ph: 236, tg: [1, 1.8, 2.3], D: 15, u: 84, cx: 1370, cy: 580};
const CAM_B: CamP = {th: 22, ph: 256, tg: [1, 1.9, 2.5], D: 15, u: 86, cx: 1370, cy: 570};
const CAM_C: CamP = {th: 21, ph: 266, tg: [1, 2, 2.7], D: 15, u: 88, cx: 1370, cy: 560};
const CAM_S: CamP = {th: 22, ph: 248, tg: [1, 2, 2.6], D: 15, u: 86, cx: 1370, cy: 570};
const CAM_P: CamP = {th: 24, ph: 288, tg: [1, 2, 3], D: 12, u: 150, cx: 1370, cy: 580}; // schräg entlang des Prismas
export const camAt = (t: number): Cam =>
  makeCam(
    camPath(
      CAM_A,
      [
        {at: T.dreht - 0.5, dur: 9, cam: CAM_B},
        {at: T.zweiter, dur: 3.0, cam: CAM_C},
        {at: T.nichtImmer, dur: 2.6, cam: CAM_S},
        {at: T.prisma - 0.4, dur: 2.6, cam: CAM_P},
        {at: T.regel, dur: 2.6, cam: CAM_A},
      ],
      t,
    ),
  );

/* ---------- Glas ---------- */
export const GLASS_I: GlassStyle = GLASS_E;
export const GLASS_II: GlassStyle = {glass: '#C4B9FF', dark: '#221C58', rimColor: MATH.lavender.base, front: 0.17, back: 0.46};
export const GLASS_III: GlassStyle = {glass: '#FFBFAD', dark: '#4A2422', rimColor: MATH.coral.base, front: 0.15, back: 0.42};
const RAD = 2.6;

// Scheibe der Ebene n·x = c um den Punkt, der center am nächsten liegt
const center = (e: Plane, near: V3): V3 => {
  const nn = e.n[0] ** 2 + e.n[1] ** 2 + e.n[2] ** 2;
  const k = (e.n[0] * near[0] + e.n[1] * near[1] + e.n[2] * near[2] - e.c) / nn;
  return [near[0] - k * e.n[0], near[1] - k * e.n[1], near[2] - k * e.n[2]];
};
const basis = (n: V3): [V3, V3] => {
  const nn = norm3(n);
  const ref: V3 = Math.abs(nn[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
  const a = norm3(cross3(nn, ref));
  const b = norm3(cross3(nn, a));
  return [a, b];
};
export const disc = (e: Plane, near: V3 = P, r = RAD) => {
  const c = center(e, near);
  const [a, b] = basis(e.n);
  const at = (rr: number, phi: number): V3 => [c[0] + rr * (Math.cos(phi) * a[0] + Math.sin(phi) * b[0]), c[1] + rr * (Math.cos(phi) * a[1] + Math.sin(phi) * b[1]), c[2] + rr * (Math.cos(phi) * a[2] + Math.sin(phi) * b[2])];
  return {pos: (u: number, v: number) => at(v * r, u * 2 * Math.PI), rim: Array.from({length: 73}, (_, i) => at(r, (i / 72) * 2 * Math.PI)), at};
};
const drawDisc = (ctx: Ctx, cam: Cam, e: Plane, style: GlassStyle, alpha: number, rimColor: string, near: V3 = P) => {
  if (alpha <= 0.005) return;
  const d = disc(e, near);
  drawPlane(ctx, paramFaces(cam, d.pos, 14), style, alpha);
  glowStroke(ctx, path3(cam, d.rim), rimColor, 0.75 * alpha, 2.2);
};
const hinge = (ctx: Ctx, cam: Cam, dir: V3, alpha: number, color: string = MATH.chalk.base, through: V3 = P, L = 3.2) => {
  if (alpha <= 0.005) return;
  const d = norm3(dir);
  dashed(ctx, cam, [through[0] - L * d[0], through[1] - L * d[1], through[2] - L * d[2]], [through[0] + L * d[0], through[1] + L * d[1], through[2] + L * d[2]], color, alpha, 3.2, [14, 10]);
};

/* ---------- Zustände ---------- */
export const plane2 = (t: number): Plane => comb(E2, E1, 2 * prog(t, T.dreht, 3.2));
export const plane3 = (t: number): Plane => {
  const a = prog(t, T.auch, 2.8);
  if (t < T.nochmal) return comb(E3, E1, a);
  return comb(E3b, E2b, 2 * prog(t, T.nochmal, 3.2));
};
export const main = (t: number) => Math.max(life(t, T.reveal, T.nichtImmer + 0.3, 0.8, 0.8), life(t, T.regel + 0.6, Infinity, 1.0));
export const special = (t: number) => life(t, T.nichtImmer, T.regel + 0.4, 0.8, 0.8);

export const drawScene = (ctx: Ctx, t: number) => {
  const cam = camAt(t);
  const on = prog(t, T.reveal, 0.8);
  drawFloor(ctx, cam, {alpha: 0.3 * on, n: 7, fadeR: 7});
  // Achsen; x-Achse leuchtet bei „parallel zur X-Achse“
  ctx.strokeStyle = MATH.mist.base;
  ctx.lineWidth = 2.6;
  ctx.globalAlpha = 0.85 * on;
  const ax = (a: V3, b: V3) => {
    const s = path3(cam, [a, b]);
    if (s.length === 2) {
      ctx.beginPath();
      ctx.moveTo(s[0][0], s[0][1]);
      ctx.lineTo(s[1][0], s[1][1]);
      ctx.stroke();
    }
  };
  ax([-1.5, 0, 0], [4.2, 0, 0]);
  ax([0, -1.5, 0], [0, 4.6, 0]);
  ax([0, 0, 0], [0, 0, 5.6]);
  ctx.globalAlpha = 1;
  const xGlow = bump(t, T.parallel + 0.4, 2.2) + bump(t, T.dritte + 4.0, 2.0);
  if (xGlow > 0) glowStroke(ctx, path3(cam, [[-1.5, 0, 0], [4.2, 0, 0]]), MATH.chalk.base, 0.8 * xGlow, 3);

  const m = main(t);
  if (m > 0) {
    // S6: Geister der Ausgangsebenen
    const ghost = life(t, T.veraendert, T.nichtImmer, 0.8, 0.6) * m;
    if (ghost > 0) {
      drawDisc(ctx, cam, E2, GLASS_G, 0.55 * ghost, MATH.mist.base);
      drawDisc(ctx, cam, E3, GLASS_G, 0.55 * ghost, MATH.mist.base);
    }
    const a1 = m * prog(t, T.g1, 0.8);
    const a2 = m * prog(t, T.g2, 0.8);
    const a3 = m * prog(t, T.g3, 0.8);
    drawDisc(ctx, cam, plane3(t), GLASS_III, a3, MATH.coral.base);
    drawDisc(ctx, cam, plane2(t), GLASS_II, a2, MATH.lavender.base);
    drawDisc(ctx, cam, E1, GLASS_I, a1, MATH.chalk.base);
    // Scharniere
    hinge(ctx, cam, H12, life(t, T.zuerst + 0.6, T.dritte, 0.6, 0.6) * m);
    hinge(ctx, cam, H13, life(t, T.dritte + 0.4, T.zweiter, 0.6, 0.6) * m);
    const both = life(t, T.jedeDrehung, T.zweiter, 0.5, 0.6) * m;
    hinge(ctx, cam, H12, both);
    hinge(ctx, cam, H23, life(t, T.zweiter + 0.6, T.ablesen, 0.6, 0.6) * m);
    // S5: Gerade y = 2 in Höhe 3
    const lineY = life(t, T.y2 + 0.4, T.veraendert, 0.6, 0.6) * m;
    if (lineY > 0) glowStroke(ctx, path3(cam, [[-1.6, 2, 3], [3.6, 2, 3]]), MATH.mint.base, lineY, 3);
    // Lösungspunkt
    const pA = m * prog(t, T.punkt, 0.6);
    dot(ctx, cam, P, '#FFFFFF', pA, 10, 1.2 + 1.5 * bump(t, T.punkt, 1.6) + 1.5 * bump(t, T.x1 + 1.2, 1.6));
    const rA = life(t, T.nichtBewegt, T.zweiter, 0.5, 0.6) * m;
    ring(ctx, cam, P, MATH.yellow.base, rA, 22 + 4 * bump(t, T.nichtBewegt, 1.4), 4);
  }

  const sp = special(t);
  if (sp > 0) {
    // (a) III = I + II: Buchseite durch die Gerade, fällt dann weg
    const inA = prog(t, T.summe + 0.4, 2.2, easeOut);
    const aA = sp * life(t, T.summe + 0.2, T.wegfallen + 0.2, 0.6, 1.0);
    const swing = (1 - inA) * 0.9; // Drehwinkel um das Scharnier (rad)
    const d = norm3(H12);
    const n0 = norm3(EA.n);
    const m0 = cross3(d, n0);
    const nA: V3 = [n0[0] * Math.cos(swing) + m0[0] * Math.sin(swing), n0[1] * Math.cos(swing) + m0[1] * Math.sin(swing), n0[2] * Math.cos(swing) + m0[2] * Math.sin(swing)];
    const ePage: Plane = {n: nA, c: nA[0] * P[0] + nA[1] * P[1] + nA[2] * P[2]};
    // (b) Prisma
    const bA = sp * life(t, T.groesser + 0.3, T.regel, 0.6, 0.8);
    const shift = prog(t, T.groesser + 0.6, 1.6);
    const eB: Plane = {n: EB.n, c: 7 + shift};
    drawDisc(ctx, cam, eB, GLASS_III, bA, MATH.coral.base);
    drawDisc(ctx, cam, ePage, GLASS_III, aA, MATH.coral.base);
    drawDisc(ctx, cam, E2, GLASS_II, sp, MATH.lavender.base);
    drawDisc(ctx, cam, E1, GLASS_I, sp, MATH.chalk.base);
    // Gerade I ∩ II: Lösungsmenge in (a)
    const lineA = life(t, T.wegfallen, T.groesser + 0.4, 0.6, 0.6) * sp;
    hinge(ctx, cam, H12, sp * life(t, T.summe, T.wegfallen, 0.6, 0.4));
    if (lineA > 0) glowStroke(ctx, path3(cam, [[P[0] - 3 * d[0], P[1] - 3 * d[1], P[2] - 3 * d[2]], [P[0] + 3 * d[0], P[1] + 3 * d[1], P[2] + 3 * d[2]]]), MATH.mint.base, lineA, 3.4);
    // Prisma: drei parallele Schnittgeraden
    const pr = bA * prog(t, T.prisma, 1.0);
    if (pr > 0) {
      const q13 = center({n: cross3(EB.n, E1.n), c: 0}, P); // Hilfspunkt (nicht verwendet für Zahlen)
      void q13;
      const lp = (e1: Plane, e2: Plane): V3 => {
        // Punkt auf e1 ∩ e2 nahe P (kleines lineares Gleichungssystem mit der Zusatzbedingung d·x = d·P)
        const A = [e1.n, e2.n, d];
        const b = [e1.c, e2.c, d[0] * P[0] + d[1] * P[1] + d[2] * P[2]];
        const det3 = (m: number[][]) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
        const D0 = det3(A);
        const col = (j: number) => A.map((row, i) => row.map((v, k) => (k === j ? b[i] : v)));
        return [det3(col(0)) / D0, det3(col(1)) / D0, det3(col(2)) / D0];
      };
      for (const q of [P, lp(E1, eB), lp(E2, eB)]) glowStroke(ctx, path3(cam, [[q[0] - 3 * d[0], q[1] - 3 * d[1], q[2] - 3 * d[2]], [q[0] + 3 * d[0], q[1] + 3 * d[1], q[2] + 3 * d[2]]]), MATH.chalk.base, 0.8 * pr, 2.4);
    }
  }
};
