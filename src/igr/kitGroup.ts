// Bausteine der In-App-Videos zu „Gruppen“ (GR-V0 bis GR-V5): die Uhr ℤ/n mit Wegen, Sternen und gedrehten Kopien,
// die Dreiecksplatte (flach und als 3D-Prisma mit Vorder- und Rückseite), Verknüpfungstafeln und die Gruppe D₃ selbst.
// Alles auf der Canvas-Bühne, damit auch die Vorschaufenster im Intro vollständig sind.
import {Cam, V3} from '../ds/canvas3d/camera';
import {Ctx, mixHex, rgba} from '../ds/canvas3d/draw';
import {FONT} from '../ds/fonts';
import {clamp} from '../ds/motion';
import {dotPx} from '../ilg/kitLogic';
import {arrowPx, label, XY} from '../img/kitSet';
import {CHALK, KOR, LAV, MINT, MIST, SKY, YEL} from '../iin/kitInduction';

export {CHALK, KOR, LAV, MINT, MIST, SKY, YEL};
export const INK = '#132452';

/* ---------- Uhr ---------- */
// Punkt k einer Uhr mit n Stellen, 0 oben, im Uhrzeigersinn; k darf gebrochen sein
export const clockPos = (c: XY, R: number, n: number, k: number): XY => {
  const a = (k / n) * Math.PI * 2 - Math.PI / 2;
  return [c[0] + R * Math.cos(a), c[1] + R * Math.sin(a)];
};

export type ClockO = {
  alpha: number;
  dot?: number;
  col?: (k: number) => string;
  dotA?: (k: number) => number;
  glow?: (k: number) => number;
  labels?: boolean;
  labelA?: (k: number) => number;
  size?: number;
  ring?: number;
};
export const clockFace = (ctx: Ctx, c: XY, R: number, n: number, o: ClockO) => {
  const {alpha, dot = 11, col = () => MIST, dotA = () => 1, glow = () => 0, labels = true, labelA = () => 1, size = 30, ring = 1} = o;
  if (alpha <= 0.005) return;
  ctx.globalAlpha = alpha * 0.35 * ring;
  ctx.strokeStyle = MIST;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(c[0], c[1], R, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
  for (let k = 0; k < n; k++) {
    const p = clockPos(c, R, n, k);
    dotPx(ctx, p, dot, col(k), alpha * dotA(k), glow(k));
    if (labels) label(ctx, clockPos(c, R + size * 1.35, n, k), String(k), {size, color: col(k) === MIST ? CHALK : col(k), alpha: alpha * labelA(k), weight: 700, mono: true});
  }
};

// Weg über die Punkte pts (Indizes), draw 0..1 entlang der Sehnen; fill füllt das geschlossene Vieleck
export const clockPath = (
  ctx: Ctx,
  c: XY,
  R: number,
  n: number,
  pts: number[],
  o: {alpha: number; color: string; draw?: number; width?: number; fill?: number; glow?: number; dash?: [number, number]},
) => {
  const {alpha, color, draw = 1, width = 4, fill = 0, glow = 0, dash} = o;
  if (alpha <= 0.005 || draw <= 0.001 || pts.length < 2) return;
  const P = pts.map((k) => clockPos(c, R, n, k));
  const segs = P.length - 1;
  const d = clamp(draw) * segs;
  const out: XY[] = [P[0]];
  for (let i = 0; i < segs; i++) {
    if (d <= i) break;
    const k = Math.min(1, d - i);
    out.push([P[i][0] + (P[i + 1][0] - P[i][0]) * k, P[i][1] + (P[i + 1][1] - P[i][1]) * k]);
  }
  if (fill > 0 && draw >= 0.999) {
    ctx.globalAlpha = alpha * fill;
    ctx.fillStyle = color;
    ctx.beginPath();
    P.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fill();
  }
  if (glow > 0) {
    ctx.globalAlpha = alpha * glow * 0.35;
    ctx.strokeStyle = color;
    ctx.lineWidth = width * 3.2;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    out.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
  }
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath();
  out.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
};

// Weg einer Schrittweite a von 0 aus bis zurück zu 0 (inklusive Start und Ziel)
export const walk = (n: number, a: number): number[] => {
  const out = [0];
  let x = 0;
  do {
    x = (x + a) % n;
    out.push(x);
  } while (x !== 0);
  return out;
};

// Bogen außen an der Uhr von from aus steps Stellen weiter (negativ = gegen den Uhrzeigersinn), mit Spitze
export const clockArc = (ctx: Ctx, c: XY, R: number, n: number, from: number, steps: number, o: {alpha: number; color: string; draw?: number; width?: number; dash?: [number, number]; off?: number}) => {
  const {alpha, color, draw = 1, width = 5, dash, off = 0} = o;
  if (alpha <= 0.005 || draw <= 0.005) return;
  const N = Math.max(8, Math.abs(steps) * 10);
  const pts: XY[] = [];
  for (let i = 0; i <= N; i++) pts.push(clockPos(c, R + off, n, from + (steps * draw * i) / N));
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath();
  pts.slice(0, -2).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
  arrowPx(ctx, pts[Math.max(0, pts.length - 4)], pts[pts.length - 1], {color, alpha, width: 0.01, head: 18});
};

// Zeiger von der Mitte zur (gebrochenen) Stelle k
export const clockHand = (ctx: Ctx, c: XY, R: number, n: number, k: number, o: {alpha: number; color?: string; width?: number}) => {
  const {alpha, color = CHALK, width = 6} = o;
  if (alpha <= 0.005) return;
  const p = clockPos(c, R * 0.78, n, k);
  arrowPx(ctx, c, p, {color, alpha, width, head: 22});
  dotPx(ctx, c, 9, color, alpha);
};

/* ---------- Die Gruppe D₃ ---------- */
// Elemente als Permutationen der Plätze (1 oben, 2 links unten, 3 rechts unten): p[i-1] = Platz, an den die Ecke von Platz i wandert
export type Perm = [number, number, number];
export const comp = (a: Perm, b: Perm): Perm => [a[b[0] - 1], a[b[1] - 1], a[b[2] - 1]] as Perm; // a ∘ b: erst b, dann a
export const E: Perm = [1, 2, 3];
export const RR: Perm = [2, 3, 1];
export const SS: Perm = [1, 3, 2];
export const RR2 = comp(RR, RR);
export const D3: {name: string; tex: string; p: Perm; side: 1 | -1}[] = [
  {name: 'e', tex: 'e', p: E, side: 1},
  {name: 'r', tex: 'r', p: RR, side: 1},
  {name: 'r²', tex: 'r^2', p: RR2, side: 1},
  {name: 's', tex: 's', p: SS, side: -1},
  {name: 'sr', tex: 's \\circ r', p: comp(SS, RR), side: -1},
  {name: 'sr²', tex: 's \\circ r^2', p: comp(SS, RR2), side: -1},
];
export const nameOf = (p: Perm) => D3.find((d) => d.p.join() === p.join())!.name;
// welche Ecke liegt nach der Bewegung auf Platz oben / links / rechts
export const layoutOf = (p: Perm): Perm => {
  const out: number[] = [0, 0, 0];
  for (let i = 0; i < 3; i++) out[p[i] - 1] = i + 1;
  return out as Perm;
};

/* ---------- Platte: Lage als Drehmatrix ---------- */
// Plattenkoordinaten: (x, z) in der Ebene der Platte, y = Normale (−y zeigt zur Kamera = Vorderseite).
export type M3 = [number, number, number, number, number, number, number, number, number];
export const I3: M3 = [1, 0, 0, 0, 1, 0, 0, 0, 1];
export const mul3 = (A: M3, B: M3): M3 => {
  const o: number[] = [];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o.push(A[i * 3] * B[j] + A[i * 3 + 1] * B[3 + j] + A[i * 3 + 2] * B[6 + j]);
  return o as M3;
};
export const app3 = (M: M3, v: V3): V3 => [M[0] * v[0] + M[1] * v[1] + M[2] * v[2], M[3] * v[0] + M[4] * v[1] + M[5] * v[2], M[6] * v[0] + M[7] * v[1] + M[8] * v[2]];
// Drehung in der Plattenebene (gegen den Uhrzeigersinn von vorn gesehen) um den Winkel th
export const rotN = (th: number): M3 => [Math.cos(th), 0, -Math.sin(th), 0, 1, 0, Math.sin(th), 0, Math.cos(th)];
// Wenden: Drehung um die senkrechte Achse (z) um den Winkel ph (π = halbe Umdrehung)
export const flipV = (ph: number): M3 => [Math.cos(ph), -Math.sin(ph), 0, Math.sin(ph), Math.cos(ph), 0, 0, 0, 1];
export const TAU3 = (Math.PI * 2) / 3;
export type Move = {kind: 'r' | 's'; dir?: number; at: number; dur: number};
// Lage nach einer Folge von Bewegungen um feste Achsen (jede neue wirkt von links)
export const pose = (moves: Move[], t: number, ease: (x: number) => number = (x) => x, start: M3 = I3): M3 => {
  let M = start;
  for (const m of moves) {
    const k = ease(clamp((t - m.at) / m.dur));
    if (k <= 0) continue;
    const S = m.kind === 'r' ? rotN((m.dir ?? 1) * TAU3 * k) : flipV((m.dir ?? 1) * Math.PI * k);
    M = mul3(S, M);
  }
  return M;
};
export const poseOf = (p: Perm): M3 => {
  // aus der Permutation die Matrix: erst ggf. wenden, dann drehen (d = r^k ∘ s^j)
  for (let j = 0; j < 2; j++)
    for (let k = 0; k < 3; k++) {
      let q: Perm = j ? SS : E;
      for (let i = 0; i < k; i++) q = comp(RR, q);
      if (q.join() === p.join()) return mul3(rotN(TAU3 * k), j ? flipV(Math.PI) : I3);
    }
  return I3;
};
const VERT: V3[] = [
  [0, 0, 1],
  [-Math.sqrt(3) / 2, 0, -0.5],
  [Math.sqrt(3) / 2, 0, -0.5],
];

// flache Platte (orthografisch von vorn): Farbe nach der Seite, die zur Kamera zeigt
export const plateFlat = (
  ctx: Ctx,
  c: XY,
  R: number,
  M: M3,
  o: {alpha: number; outline?: number; nums?: number; glow?: number; ring?: string; ringA?: number; dim?: number; size?: number},
) => {
  const {alpha, outline = 0, nums = 1, glow = 0, ring, ringA = 0, dim = 0, size} = o;
  if (alpha <= 0.005) return;
  if (outline > 0.005) {
    ctx.globalAlpha = alpha * outline * 0.6;
    ctx.strokeStyle = MIST;
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    VERT.forEach((v, i) => {
      const p: XY = [c[0] + v[0] * R * 1.08, c[1] - v[2] * R * 1.08 + R * 0.04];
      if (i) ctx.lineTo(p[0], p[1]);
      else ctx.moveTo(p[0], p[1]);
    });
    ctx.closePath();
    ctx.stroke();
    ctx.setLineDash([]);
  }
  const W = VERT.map((v) => app3(M, v));
  const ny = app3(M, [0, -1, 0])[1]; // < 0: Vorderseite zur Kamera
  const front = ny < 0;
  const facing = Math.abs(ny);
  const col = front ? SKY : LAV;
  const pts: XY[] = W.map((w) => [c[0] + w[0] * R, c[1] - w[2] * R]);
  if (glow > 0.005) {
    ctx.globalAlpha = alpha * glow * 0.4;
    ctx.strokeStyle = col;
    ctx.lineWidth = 14;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.stroke();
  }
  ctx.globalAlpha = alpha * (1 - 0.55 * dim);
  ctx.fillStyle = mixHex(INK, col, 0.28 + 0.42 * facing);
  ctx.strokeStyle = mixHex(INK, col, 0.6 + 0.4 * facing);
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  if (ring && ringA > 0.005) {
    ctx.globalAlpha = alpha * ringA;
    ctx.strokeStyle = ring;
    ctx.lineWidth = 5;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  if (nums > 0.005 && facing > 0.15) {
    const cx = (pts[0][0] + pts[1][0] + pts[2][0]) / 3;
    const cy = (pts[0][1] + pts[1][1] + pts[2][1]) / 3;
    pts.forEach((p, i) =>
      label(ctx, [cx + (p[0] - cx) * 0.62, cy + (p[1] - cy) * 0.62], String(i + 1), {size: size ?? R * 0.3, color: CHALK, alpha: alpha * nums * clamp((facing - 0.15) * 3) * (1 - 0.5 * dim), weight: 800}),
    );
  }
};

// Platte als 3D-Prisma (Dicke 2·th), Mittelpunkt ctr in der Welt, Lage M, Größe R (Welteinheiten)
export const plate3D = (ctx: Ctx, cam: Cam, ctr: V3, R: number, M: M3, o: {alpha: number; th?: number; nums?: number; glow?: number}) => {
  const {alpha, th = 0.07, nums = 1, glow = 0} = o;
  if (alpha <= 0.005) return;
  const W = (v: V3): V3 => {
    const w = app3(M, [v[0] * R, v[1], v[2] * R]);
    return [ctr[0] + w[0], ctr[1] + w[1], ctr[2] + w[2]];
  };
  const F = VERT.map((v) => W([v[0], -th, v[2]])); // Vorderseite
  const B = VERT.map((v) => W([v[0], th, v[2]])); // Rückseite
  const nf = app3(M, [0, -1, 0]);
  const cen = W([0, 0, 0]);
  const toCam: V3 = [cam.pos[0] - cen[0], cam.pos[1] - cen[1], cam.pos[2] - cen[2]];
  const L = Math.hypot(...toCam);
  const df = (nf[0] * toCam[0] + nf[1] * toCam[1] + nf[2] * toCam[2]) / L;
  const poly = (pts: V3[], fill: string, stroke: string, a: number) => {
    const P = pts.map((q) => cam.p(q));
    ctx.globalAlpha = a;
    ctx.fillStyle = fill;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    P.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };
  // Seitenflächen, die zur Kamera zeigen
  for (let i = 0; i < 3; i++) {
    const j = (i + 1) % 3;
    const mid: V3 = [(F[i][0] + F[j][0]) / 2 - cen[0], (F[i][1] + F[j][1]) / 2 - cen[1], (F[i][2] + F[j][2]) / 2 - cen[2]];
    const tc: V3 = [cam.pos[0] - cen[0] - mid[0], cam.pos[1] - cen[1] - mid[1], cam.pos[2] - cen[2] - mid[2]];
    if (mid[0] * tc[0] + mid[1] * tc[1] + mid[2] * tc[2] <= 0) continue;
    poly([F[i], F[j], B[j], B[i]], mixHex(INK, MIST, 0.35), mixHex(INK, MIST, 0.6), alpha);
  }
  const front = df > 0;
  const face = front ? F : B;
  const col = front ? SKY : LAV;
  const facing = Math.abs(df);
  poly(face, mixHex(INK, col, 0.3 + 0.45 * facing + 0.2 * glow), mixHex(INK, col, 0.75 + 0.25 * glow), alpha);
  ctx.globalAlpha = 1;
  if (nums > 0.005 && facing > 0.12) {
    const P = face.map((q) => cam.p(q));
    const cp = cam.p(front ? W([0, -th, 0]) : W([0, th, 0]));
    const sc = cam.scale(cen);
    P.forEach((p, i) =>
      label(ctx, [cp[0] + (p[0] - cp[0]) * 0.6, cp[1] + (p[1] - cp[1]) * 0.6], String(i + 1), {size: R * sc * 0.3, color: CHALK, alpha: alpha * nums * clamp((facing - 0.12) * 3), weight: 800}),
    );
  }
};

/* ---------- Verknüpfungstafel ---------- */
export const table = (
  ctx: Ctx,
  x0: number,
  y0: number,
  cell: number,
  op: string,
  heads: string[],
  cells: string[][],
  o: {alpha: number; fill?: (i: number, j: number) => string | null; cellA?: (i: number, j: number) => number; size?: number; headCol?: string},
) => {
  const {alpha, fill = () => null, cellA = () => 1, size = cell * 0.42, headCol = YEL} = o;
  if (alpha <= 0.005) return;
  const n = heads.length;
  label(ctx, [x0 + cell / 2, y0 + cell / 2], op, {size, color: MIST, alpha, weight: 700});
  heads.forEach((h, k) => {
    label(ctx, [x0 + (k + 1.5) * cell, y0 + cell / 2], h, {size, color: headCol, alpha, weight: 700});
    label(ctx, [x0 + cell / 2, y0 + (k + 1.5) * cell], h, {size, color: headCol, alpha, weight: 700});
  });
  ctx.globalAlpha = alpha * 0.5;
  ctx.strokeStyle = MIST;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x0 + cell, y0 + 8);
  ctx.lineTo(x0 + cell, y0 + (n + 1) * cell - 8);
  ctx.moveTo(x0 + 8, y0 + cell);
  ctx.lineTo(x0 + (n + 1) * cell - 8, y0 + cell);
  ctx.stroke();
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const a = alpha * cellA(i, j);
      if (a <= 0.005) continue;
      const f = fill(i, j);
      const x = x0 + (j + 1) * cell;
      const y = y0 + (i + 1) * cell;
      if (f) {
        ctx.globalAlpha = a * 0.22;
        ctx.fillStyle = f;
        ctx.beginPath();
        ctx.roundRect(x + 4, y + 4, cell - 8, cell - 8, 8);
        ctx.fill();
      }
      label(ctx, [x + cell / 2, y + cell / 2], cells[i][j], {size, color: f ?? CHALK, alpha: a, weight: 600});
    }
  ctx.globalAlpha = 1;
};

/* ---------- Kleinkram ---------- */
// Chip mit Text (abgerundetes Rechteck), Mittelpunkt p
export const chip = (ctx: Ctx, p: XY, text: string, color: string, o: {alpha: number; size?: number; fill?: number}) => {
  const {alpha, size = 28, fill = 0.14} = o;
  if (alpha <= 0.005) return;
  ctx.font = `700 ${size}px "${FONT.body}"`;
  const w = ctx.measureText(text).width + size * 1.3;
  const h = size * 1.75;
  ctx.globalAlpha = alpha;
  ctx.fillStyle = rgba(color, fill);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(p[0] - w / 2, p[1] - h / 2, w, h, h / 2);
  ctx.fill();
  ctx.stroke();
  ctx.globalAlpha = 1;
  label(ctx, p, text, {size, color, alpha, weight: 700});
};
export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
export const mod = (a: number, n: number) => ((a % n) + n) % n;
export {KOR as CORAL};
