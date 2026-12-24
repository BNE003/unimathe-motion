// Zeichenfläche: Koordinatengitter, Punkte, Fläche und Vektoren. Jeder Punkt wird in jedem Bild mit der aktuellen Matrix abgebildet.
import React, {useLayoutEffect, useRef} from 'react';
import {C, H, W} from '../theme';
import {bump, clamp, easeInOutCubic, lerp} from '../math';
import {useSec} from '../ui';
import {mix, rgba} from './kit';
import {ap, A, B, CC, CUTS, I, Mat, P, path, PT, QT} from './linear';
import {Cam, camAt, fO, ghostO, matAt, planeO, px, refO, round, sA, sB, sC, shapeO, square, vecO} from './state';
import {DUR, T} from './timeline';

export const BL = '#55ADFF';
export const YE = C.eig;
export const TQ = '#2FF3EE';
export const GN = '#7BEA9C';
export const OR = '#FF8438';
export const RD = '#FF4D5E';
export const PK = '#FF7AD9';
export const VI = '#A98BFF';
type Ctx = CanvasRenderingContext2D;

const e01 = (t: number, at: number, d = 0.5) => easeInOutCubic(clamp((t - at) / d));
const seg = (ctx: Ctx, p: P, q: P) => {
  ctx.beginPath();
  ctx.moveTo(p[0], p[1]);
  ctx.lineTo(q[0], q[1]);
  ctx.stroke();
};
const poly = (ctx: Ctx, pts: P[]) => {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
};

/* ---------- Gitter ---------- */
const grid = (ctx: Ctx, M: Mat, c: Cam, o: number, n = 16, dots = true) => {
  if (o <= 0.005) return;
  const k0 = clamp(Math.sqrt(c.u / 150), 0.6, 1.3);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  for (let k = -n; k <= n; k++) {
    const axis = k === 0;
    ctx.lineWidth = (axis ? 3.4 : 1.7) * k0;
    ctx.strokeStyle = rgba(BL, (axis ? 0.85 : 0.42) * o);
    seg(ctx, px(c, ap(M, [-n, k])), px(c, ap(M, [n, k])));
    ctx.strokeStyle = rgba(YE, (axis ? 0.72 : 0.33) * o);
    seg(ctx, px(c, ap(M, [k, -n])), px(c, ap(M, [k, n])));
    if (!dots) continue;
    // Zwischenlinien
    ctx.lineWidth = 1.2 * k0;
    ctx.strokeStyle = rgba(BL, 0.17 * o);
    seg(ctx, px(c, ap(M, [-n, k + 0.5])), px(c, ap(M, [n, k + 0.5])));
    ctx.strokeStyle = rgba(YE, 0.13 * o);
    seg(ctx, px(c, ap(M, [k + 0.5, -n])), px(c, ap(M, [k + 0.5, n])));
  }
  if (dots) {
    ctx.fillStyle = rgba(C.txt, 0.5 * o);
    for (let i = -9; i <= 9; i++)
      for (let j = -9; j <= 9; j++) {
        const [x, y] = px(c, ap(M, [i, j]));
        if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue;
        ctx.beginPath();
        ctx.arc(x, y, 3.2 * k0, 0, 7);
        ctx.fill();
      }
  }
  ctx.restore();
};

// festes Bezugssystem: feines Raster und Achsen
const reference = (ctx: Ctx, c: Cam, o: number) => {
  if (o <= 0.005) return;
  ctx.save();
  const fine = clamp((c.u - 230) / 120);
  const x0 = Math.floor(-c.ox / c.u) - 1;
  const x1 = Math.ceil((W - c.ox) / c.u) + 1;
  const y0 = Math.floor((c.oy - H) / c.u) - 1;
  const y1 = Math.ceil(c.oy / c.u) + 1;
  for (let k = x0 * 4; k <= x1 * 4; k++) {
    if (k % 4 && fine <= 0) continue;
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = rgba(C.vec, (k % 4 ? 0.2 * fine : 0.22) * o);
    seg(ctx, px(c, [k / 4, y0]), px(c, [k / 4, y1]));
  }
  for (let k = y0 * 4; k <= y1 * 4; k++) {
    if (k % 4 && fine <= 0) continue;
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = rgba(C.vec, (k % 4 ? 0.2 * fine : 0.22) * o);
    seg(ctx, px(c, [x0, k / 4]), px(c, [x1, k / 4]));
  }
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = rgba(C.vec, 0.5 * o);
  seg(ctx, px(c, [x0, 0]), px(c, [x1, 0]));
  seg(ctx, px(c, [0, y0]), px(c, [0, y1]));
  ctx.restore();
};

/* ---------- Fläche, Vektoren, Zeichen ---------- */
const NP = 24;
// Einheitsquadrat mit Eckenradius r·½: r = 0 Quadrat, r = 1 Kreis
const shapePts = (r: number, h: number): P[] => {
  const R = Math.max(r * 0.5, 1e-6);
  const out: P[] = [];
  ([[1 - R, 1 - R, 0], [R, 1 - R, 1], [R, R, 2], [1 - R, R, 3]] as P3n[]).forEach(([cx, cy, q]) => {
    for (let i = 0; i <= NP; i++) {
      const w = ((q + i / NP) * Math.PI) / 2;
      out.push([cx + R * Math.cos(w), (cy + R * Math.sin(w)) * h]);
    }
  });
  return out;
};
type P3n = [number, number, number];

const arrow = (ctx: Ctx, p: P, q: P, col: string, o: number, w = 8, dash?: number[]) => {
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]);
  if (o <= 0.01 || L < 4) return;
  const d: P = [(q[0] - p[0]) / L, (q[1] - p[1]) / L];
  const h = Math.min(w * 3.2, L * 0.6);
  ctx.save();
  ctx.globalAlpha = o;
  ctx.strokeStyle = col;
  ctx.fillStyle = col;
  ctx.lineWidth = w;
  ctx.lineCap = dash ? 'butt' : 'round';
  if (!dash) {
    ctx.shadowColor = col;
    ctx.shadowBlur = 16;
  } else ctx.setLineDash(dash);
  seg(ctx, p, [q[0] - d[0] * h * 0.8, q[1] - d[1] * h * 0.8]);
  ctx.setLineDash([]);
  poly(ctx, [q, [q[0] - d[0] * h - d[1] * h * 0.55, q[1] - d[1] * h + d[0] * h * 0.55], [q[0] - d[0] * h + d[1] * h * 0.55, q[1] - d[1] * h - d[0] * h * 0.55]]);
  ctx.fill();
  ctx.restore();
};

const FP: P[] = [[0.44, 0.38], [0.54, 0.38], [0.54, 0.58], [0.72, 0.58], [0.72, 0.68], [0.54, 0.68], [0.54, 0.78], [0.8, 0.78], [0.8, 0.88], [0.44, 0.88]];
const letterF = (ctx: Ctx, M: Mat, c: Cam, o: number, ghost = false) => {
  if (o <= 0.01) return;
  ctx.save();
  poly(ctx, FP.map((p) => px(c, ap(M, p))));
  if (ghost) {
    ctx.setLineDash([7, 7]);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = rgba(C.txt, 0.6 * o);
    ctx.stroke();
  } else {
    ctx.fillStyle = rgba(C.txt, 0.95 * o);
    ctx.strokeStyle = rgba(C.txt, 0.95 * o);
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
};
// Drehpfeil von e₁ nach e₂, mit der Matrix abgebildet: die Umkehr des Drehsinns entsteht von selbst
const orient = (ctx: Ctx, M: Mat, c: Cam, k: number, col: string, o: number) => {
  if (k <= 0.02 || o <= 0.01) return;
  const r = 0.33;
  const f = (w: number): P => px(c, ap(M, [r * Math.cos(w), r * Math.sin(w)]));
  const end = 0.1 + (Math.PI / 2 - 0.2) * k;
  ctx.save();
  ctx.globalAlpha = o;
  ctx.strokeStyle = col;
  ctx.fillStyle = col;
  ctx.shadowColor = col;
  ctx.shadowBlur = 14;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i <= 30; i++) {
    const p = f(0.1 + (Math.max(0.1, end - 0.22) - 0.1) * (i / 30));
    if (i) ctx.lineTo(p[0], p[1]);
    else ctx.moveTo(p[0], p[1]);
  }
  ctx.stroke();
  const q = f(end + 0.04);
  const p = f(Math.max(0.1, end - 0.26));
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
  const d: P = [(q[0] - p[0]) / L, (q[1] - p[1]) / L];
  const h = 26 * clamp(k * 2);
  poly(ctx, [q, [q[0] - d[0] * h - d[1] * h * 0.6, q[1] - d[1] * h + d[0] * h * 0.6], [q[0] - d[0] * h + d[1] * h * 0.6, q[1] - d[1] * h - d[0] * h * 0.6]]);
  ctx.fill();
  ctx.restore();
};

const dot = (ctx: Ctx, p: P, r: number, col: string, o: number, hollow = false) => {
  if (o <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = o;
  ctx.shadowColor = col;
  ctx.shadowBlur = hollow ? 0 : 24;
  ctx.beginPath();
  ctx.arc(p[0], p[1], r, 0, 7);
  if (hollow) {
    ctx.setLineDash([6, 6]);
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = col;
    ctx.stroke();
  } else {
    ctx.fillStyle = col;
    ctx.fill();
  }
  ctx.restore();
};

const area = (ctx: Ctx, M: Mat, c: Cam, o: {r?: number; h?: number; col: string; a: number; glow?: number; o: number; edge?: number}) => {
  if (o.o <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = o.o;
  poly(ctx, shapePts(o.r ?? 0, o.h ?? 1).map((p) => px(c, ap(M, p))));
  ctx.fillStyle = rgba(o.col, o.a);
  ctx.fill();
  ctx.strokeStyle = o.col;
  ctx.lineWidth = o.edge ?? 4.5;
  ctx.lineJoin = 'round';
  ctx.shadowColor = o.col;
  ctx.shadowBlur = 12 + 34 * (o.glow ?? 0);
  ctx.stroke();
  ctx.restore();
};
const ghost = (ctx: Ctx, c: Cam, o: number, r = 0) => {
  if (o <= 0.01) return;
  ctx.save();
  ctx.setLineDash([11, 9]);
  ctx.lineWidth = 3;
  ctx.strokeStyle = rgba(BL, 0.85 * o);
  poly(ctx, shapePts(r, 1).map((p) => px(c, p)));
  ctx.stroke();
  ctx.restore();
};

/* ---------- Rechteck 4 × 3 und Teilflächen ---------- */
export const WEG = [T.weg1, T.weg2, T.weg3];
export const cutState = (t: number, i: number) => {
  const inn = e01(t, T.recht + 0.55 + 0.12 * i, 0.4);
  const go = easeInOutCubic(clamp((t - WEG[i]) / 0.6));
  return {o: inn * (1 - go), go};
};
const enclosing = (ctx: Ctx, c: Cam, t: number) => {
  const g = e01(t, T.recht, 0.7);
  const out = 1 - e01(t, T.det5 - 0.1, 0.4);
  if (g <= 0 || out <= 0) return;
  CUTS.forEach((grp, i) => {
    const {o, go} = cutState(t, i);
    if (o <= 0.01) return;
    grp.forEach(({pts, dir}) => {
      ctx.save();
      ctx.globalAlpha = o * out;
      poly(ctx, pts.map(([x, y]) => px(c, [x + dir[0] * go * 0.55, y + dir[1] * go * 0.55])));
      ctx.fillStyle = rgba(C.txt, 0.17);
      ctx.fill();
      ctx.strokeStyle = rgba(C.txt, 0.55);
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    });
  });
  // Umriss wächst von links unten
  const p: P[] = [[0, 0], [4, 0], [4, 3], [0, 3], [0, 0]];
  const len = [4, 3, 4, 3];
  let rest = 14 * g;
  ctx.save();
  ctx.globalAlpha = out;
  ctx.strokeStyle = C.txt;
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 4 && rest > 0; i++) {
    const k = Math.min(1, rest / len[i]);
    seg(ctx, px(c, p[i]), px(c, [lerp(p[i][0], p[i + 1][0], k), lerp(p[i][1], p[i + 1][1], k)]));
    rest -= len[i];
  }
  ctx.restore();
};

/* ---------- Bühne ---------- */
const stage = (ctx: Ctx, t: number) => {
  const po = planeO(t);
  if (po <= 0.005) return;
  const M = matAt(t);
  const c = camAt(t);
  const s = Math.max(sA(t), sB(t), sC(t));
  const inC = t >= T.zurueckC;
  const back = e01(t, T.rueck, 0.5);
  reference(ctx, c, refO(t) * clamp(po * 1.4));
  grid(ctx, M, c, po * (1 - 0.45 * back), inC ? 30 : 16);

  // Leuchten der Geraden beim Zusammenfallen
  const flat = t < T.ebene ? bump(t, T.platt + 0.55, 1.2) : inC ? clamp((sC(t) - 0.93) / 0.07) : 0;
  if (flat > 0.01) {
    const d: P = [M.a[0], M.a[1]];
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    ctx.strokeStyle = rgba(inC ? RD : C.txt, 0.32 * flat);
    ctx.shadowColor = inC ? RD : C.txt;
    ctx.shadowBlur = 50;
    ctx.lineWidth = 13;
    seg(ctx, px(c, [-20 * d[0], -20 * d[1]]), px(c, [20 * d[0], 20 * d[1]]));
    ctx.restore();
  }

  // Gerade durch beide Zielpunkte (vor dem Zusammenfallen)
  const ge = e01(t, T.gerade, 0.6) * (1 - e01(t, T.kollaps + 2.6, 0.5));
  if (ge > 0.01) {
    ctx.save();
    ctx.setLineDash([14, 12]);
    ctx.lineWidth = 3;
    ctx.strokeStyle = rgba(RD, 0.9);
    ctx.globalAlpha = clamp(ge * 2);
    const k = 7 * ge;
    seg(ctx, px(c, [-1, -0.5]), px(c, [k, k / 2]));
    ctx.restore();
  }

  ghost(ctx, c, ghostO(t), round(t));
  letterF(ctx, I, c, fO(t) * e01(t, T.transB + 0.2, 0.6), true);
  enclosing(ctx, c, t);

  const h = square(t);
  if (h > 0.001) {
    const pulse = Math.max(bump(t, T.flaeche, 0.8), bump(t, T.trans + DUR.trans - 0.25, 0.9), bump(t, T.gleich5, 1), bump(t, T.flug5 + 0.7, 0.9), bump(t, T.mal2, 0.8));
    const col = mix(mix(BL, TQ, clamp(s * 1.6)), RD, inC ? clamp((sC(t) - 0.8) / 0.2) : 0);
    area(ctx, M, c, {r: round(t), h, col, a: 0.26 + 0.12 * clamp(s) + 0.2 * pulse, glow: Math.max(pulse, inC ? sC(t) : 0), o: shapeO(t) * po ** 0.4 * clamp(h * 3), edge: 4.5 + 5 * (inC ? sC(t) : 0)});
  }
  letterF(ctx, M, c, fO(t));

  // Orientierung
  const oo = 1 - e01(t, T.zurueckC - 0.1, 0.35);
  orient(ctx, I, c, e01(t, T.arc1, 0.8), GN, oo);
  orient(ctx, B, c, e01(t, T.arc2, 0.8), OR, oo);

  // gestrichelte Vorschau der Zielvektoren
  const pre = (at: number, out: number, to: P, col: string) => arrow(ctx, px(c, [0, 0]), px(c, [to[0] * e01(t, at, 0.6), to[1] * e01(t, at, 0.6)]), col, 0.75 * (1 - e01(t, out, 0.4)), 5, [13, 10]);
  pre(T.ziel1, T.trans + DUR.trans - 0.5, A.a, BL);
  pre(T.ziel2, T.trans + DUR.trans - 0.5, A.b, YE);
  pre(T.zielC2, T.kollaps + 2.9, CC.b, YE);
  pre(T.zielC1, T.kollaps + 2.9, CC.a, BL);

  // Basisvektoren
  const vo = vecO(t);
  const g1 = e01(t, T.e1, 0.6);
  const g2 = e01(t, T.e2, 0.6);
  const o0 = px(c, [0, 0]);
  const v2: P = [M.b[0] * g2, M.b[1] * g2];
  const v1: P = [M.a[0] * g1, M.a[1] * g1];
  if (t > T.e1 - 0.1) {
    arrow(ctx, o0, px(c, v2), YE, vo * clamp(g2 * 4), 9);
    arrow(ctx, o0, px(c, v1), BL, vo * clamp(g1 * 4), 9);
    dot(ctx, o0, 8, C.txt, po);
  }

  // Zielpunkte
  const tgt = (at: number, out: number, p: P, col: string) => {
    const q = px(c, p);
    dot(ctx, q, 11 + 16 * bump(t, at, 0.6), col, e01(t, at, 0.25) * (1 - e01(t, out, 0.4)));
  };
  tgt(T.ziel1, T.recht, A.a, BL);
  tgt(T.ziel2, T.recht, A.b, YE);
  tgt(T.zielC1, T.zurueckP - 0.1, CC.a, BL);
  tgt(T.zielC2, T.zurueckP - 0.1, CC.b, YE);

  // P und Q landen auf demselben Punkt
  const pin = [e01(t, T.punkte, 0.3), e01(t, T.punkte + 0.35, 0.3)];
  if (pin[0] > 0) {
    const end = T.transP + DUR.transP;
    const m = e01(t, end - 0.12, 0.35);
    const moved = e01(t, T.transP, 0.4);
    ([[PT, PK, 0], [QT, VI, 1]] as [P, string, number][]).forEach(([p, col, i]) => {
      if (t > T.transP) {
        // Spur: Bahn des Punktes unter den Zwischenmatrizen
        ctx.save();
        ctx.lineWidth = 5;
        ctx.strokeStyle = rgba(col, 0.55 * (1 - back));
        ctx.beginPath();
        const S = sC(t);
        for (let k = 0; k <= 40; k++) {
          const q = px(c, ap(path('C', (S * k) / 40), p));
          if (k) ctx.lineTo(q[0], q[1]);
          else ctx.moveTo(q[0], q[1]);
        }
        ctx.stroke();
        ctx.restore();
      }
      dot(ctx, px(c, p), 15, col, moved * pin[i], true);
      dot(ctx, px(c, ap(M, p)), 16 + 8 * bump(t, T.punkte + 0.35 * i, 0.5), col, pin[i] * (1 - m));
    });
    const z = px(c, [4, 2]);
    // halb rosa, halb violett: beide Punkte stecken in diesem einen
    if (m > 0.01) {
      ctx.save();
      ctx.globalAlpha = m;
      [PK, VI].forEach((col, i) => {
        ctx.beginPath();
        ctx.moveTo(z[0], z[1]);
        ctx.arc(z[0], z[1], 20 + 14 * bump(t, end - 0.05, 0.7), i * Math.PI + 0.4, (i + 1) * Math.PI + 0.4);
        ctx.closePath();
        ctx.fillStyle = col;
        ctx.shadowColor = col;
        ctx.shadowBlur = 30;
        ctx.fill();
      });
      ctx.restore();
    }
    const ring = bump(t, end, 0.9);
    if (ring > 0) {
      ctx.save();
      ctx.strokeStyle = rgba(C.txt, ring * 0.8);
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(z[0], z[1], 24 + 90 * clamp((t - end) / 0.9), 0, 7);
      ctx.stroke();
      ctx.restore();
    }
    // zurück? zwei gestrichelte Pfeile
    ([[PT, PK, 0], [QT, VI, 0.45]] as [P, string, number][]).forEach(([p, col, dl]) => {
      const k = e01(t, T.rueck + dl, 0.8);
      const f = px(c, p);
      const L = Math.hypot(f[0] - z[0], f[1] - z[1]);
      const u: P = [(f[0] - z[0]) / L, (f[1] - z[1]) / L];
      const from: P = [z[0] + u[0] * 34, z[1] + u[1] * 34];
      const len = (L - 62) * k;
      arrow(ctx, from, [from[0] + u[0] * len, from[1] + u[1] * len], col, clamp(k * 3), 6, [15, 11]);
    });
  }
};

/* ---------- Kleine Bilder der Übersicht ---------- */
export type Mini = {x: number; y: number; w: number; h: number; c: Cam; n: 'A' | 'B' | 'C'; at: number};
export const MINIS: Mini[] = [
  {x: 112, y: 372, w: 330, h: 256, c: {ox: 152, oy: 595, u: 63}, n: 'A', at: T.k1},
  {x: 112, y: 667, w: 330, h: 256, c: {ox: 325, oy: 842, u: 86}, n: 'B', at: T.k2},
  {x: 112, y: 962, w: 330, h: 256, c: {ox: 136, oy: 1160, u: 47}, n: 'C', at: T.k3},
];
export const MCOL = {A: GN, B: OR, C: RD};
export const kartenO = (t: number) => e01(t, T.karten + 0.2, 0.4) * (1 - e01(t, T.raum - 0.05, 0.35));
const minis = (ctx: Ctx, t: number) => {
  const o = kartenO(t);
  if (o <= 0.005) return;
  MINIS.forEach((m) => {
    const inn = o * e01(t, m.at - 0.15, 0.4);
    if (inn <= 0.01) return;
    const s = e01(t, m.at + 0.25, 1.25);
    const M = path(m.n, s);
    ctx.save();
    ctx.globalAlpha = inn;
    ctx.fillStyle = 'rgba(14,17,48,.55)';
    ctx.beginPath();
    ctx.roundRect(100, m.y - 12 + (1 - inn) * 18, 836, m.h + 24, 30);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(m.x, m.y, m.w, m.h, 20);
    ctx.clip();
    ctx.fillStyle = 'rgba(4,6,22,.55)';
    ctx.fillRect(m.x, m.y, m.w, m.h);
    grid(ctx, M, m.c, 0.8 * inn, 12, false);
    ghost(ctx, m.c, 0.8 * inn);
    const col = m.n === 'C' ? mix(TQ, RD, clamp((s - 0.7) / 0.3)) : TQ;
    area(ctx, M, m.c, {col, a: 0.42, o: inn, edge: 3.5 + (m.n === 'C' ? 4 * s : 0)});
    if (m.n === 'B') letterF(ctx, M, m.c, inn);
    arrow(ctx, px(m.c, [0, 0]), px(m.c, M.b), YE, inn, 6);
    arrow(ctx, px(m.c, [0, 0]), px(m.c, M.a), BL, inn, 6);
    ctx.restore();
  });
};

const shade = (ctx: Ctx, t: number) => {
  const o = clamp(planeO(t) * 1.4) * kv01(t);
  if (o <= 0.01) return;
  const g = ctx.createLinearGradient(0, 0, 0, 680);
  g.addColorStop(0, rgba(C.bg, 0.9 * o));
  g.addColorStop(0.72, rgba(C.bg, 0.74 * o));
  g.addColorStop(1, rgba(C.bg, 0));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 680);
  const b = ctx.createLinearGradient(0, 1180, 0, H);
  b.addColorStop(0, rgba(C.bg, 0));
  b.addColorStop(0.3, rgba(C.bg, 0.66 * o));
  b.addColorStop(1, rgba(C.bg, 0.85 * o));
  ctx.fillStyle = b;
  ctx.fillRect(0, 1180, W, H - 1180);
};
const kv01 = (t: number) => lerp(0.75, 1, e01(t, T.ebene, 0.8));

export const Plane: React.FC = () => {
  const t = useSec();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);
    stage(ctx, t);
    shade(ctx, t);
    minis(ctx, t);
  }, [t]);
  return <canvas ref={ref} width={W} height={H} style={{position: 'absolute', left: 0, top: 0}} />;
};
