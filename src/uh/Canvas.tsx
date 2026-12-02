// Zelle und Dominosteine in Canvas 2D (Technik aus „Gabriels Horn“): Kamera mit Perspektive, Licht an der Kamera,
// tiefensortierte Quader, Lichtstrahl durchs Fenster, Türlicht mit Schatten der Steine, Staub.
import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {continueRender, delayRender} from 'remotion';
import {C, H, W} from '../theme';
import {F} from '../fonts';
import {V2, bump, clamp, lerp, prog} from '../math';
import {V3, dot3} from '../space';
import {DAYS, N, SLAB, pivotX} from './logic';
import {
  Cam,
  DOOR,
  FLOOR_Z,
  PLAT,
  WALL_Y,
  WINDOW,
  anglesAt,
  camAt,
  doorAngle,
  doorLight,
  doorSlit,
  excluded,
  ghost,
  moon,
  platCrack,
  platLabel,
  platSink,
  slabBaseZ,
  slabPoint,
  spot,
  stageVis,
  twistOf,
} from './world';
import {T} from './timeline';

type Ctx = CanvasRenderingContext2D;

export const COL = {amber: '#FFC247', cyan: C.cyan, coral: '#FF6B5C', moon: '#9DB6FF', day: '#FFE2B0'};

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mixRgb = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k);
const css = (c: number[], a = 1) => `rgba(${c.map((v) => Math.round(clamp(v, 0, 255))).join(',')},${a})`;
const norm = (v: V3): V3 => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

const line = (ctx: Ctx, a: V2, b: V2) => {
  ctx.beginPath();
  ctx.moveTo(a[0], a[1]);
  ctx.lineTo(b[0], b[1]);
  ctx.stroke();
};
const poly = (ctx: Ctx, pts: V2[]) => {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
};

const lightOf = (cam: Cam): V3 => norm([0, 1, 2].map((i) => cam.fw[i] * 0.5 + cam.up[i] * 0.72 - cam.r[i] * 0.48) as V3);

const glowStroke = (ctx: Ctx, pts: V2[], color: string, a: number, w: number, closed = false) => {
  if (a <= 0.005 || pts.length < 2) return;
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  for (const [k, al] of [
    [3.4, 0.12],
    [1.8, 0.26],
    [1, 0.9],
  ]) {
    ctx.globalAlpha = a * al;
    ctx.strokeStyle = color;
    ctx.lineWidth = w * k;
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    if (closed) ctx.closePath();
    ctx.stroke();
  }
  ctx.globalCompositeOperation = 'source-over';
};

// Schrift auf einer ebenen Fläche: Ursprung o, Richtung ex (rechts) und ez (oben) in Weltkoordinaten
const faceText = (ctx: Ctx, cam: Cam, o: V3, ex: V3, ez: V3, text: string, sizeW: number, font: string, fill: string, a: number, align: CanvasTextAlign = 'center') => {
  if (a <= 0.01) return;
  const k = 0.01; // 1 px im Textraum = 0,01 Welteinheiten
  const P0 = cam.p(o);
  const Px = cam.p([o[0] + ex[0] * k, o[1] + ex[1] * k, o[2] + ex[2] * k]);
  const Pz = cam.p([o[0] + ez[0] * k, o[1] + ez[1] * k, o[2] + ez[2] * k]);
  ctx.save();
  ctx.setTransform(Px[0] - P0[0], Px[1] - P0[1], -(Pz[0] - P0[0]), -(Pz[1] - P0[1]), P0[0], P0[1]);
  ctx.globalAlpha = a;
  ctx.fillStyle = fill;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.font = `${font} ${Math.round(sizeW / k)}px UHDisplay, "${F.display}", sans-serif`;
  ctx.fillText(text, 0, 0);
  ctx.restore();
};

/* ---------- Raum ---------- */

const wall = (ctx: Ctx, cam: Cam, t: number, st: number) => {
  const m = moon(t);
  // Rückwand: dunkel, nach oben ins Schwarz
  const q: V3[] = [
    [-11, WALL_Y, FLOOR_Z],
    [12, WALL_Y, FLOOR_Z],
    [12, WALL_Y, 8],
    [-11, WALL_Y, 8],
  ];
  const pts = q.map((p) => cam.p(p));
  const top = cam.p([0, WALL_Y, 6]);
  const bot = cam.p([0, WALL_Y, FLOOR_Z]);
  const g = ctx.createLinearGradient(0, top[1], 0, bot[1]);
  g.addColorStop(0, 'rgba(9,10,28,0)');
  g.addColorStop(1, css(mixRgb([22, 24, 58], [18, 24, 62], m), 1));
  ctx.globalAlpha = st;
  ctx.fillStyle = g;
  poly(ctx, pts);
  ctx.fill();
  // Steinfugen: Lagen und versetzte Stoßfugen, sehr dezent
  ctx.strokeStyle = 'rgba(140,150,220,1)';
  ctx.lineWidth = 1;
  for (let r = 0; r < 9; r++) {
    const z = FLOOR_Z + 0.62 * (r + 1);
    const fade = clamp(1 - (z - 1) / 5);
    ctx.globalAlpha = st * 0.06 * fade;
    line(ctx, cam.p([-9, WALL_Y, z]), cam.p([10, WALL_Y, z]));
    for (let x = -9 + (r % 2) * 0.6; x < 10; x += 1.2) {
      if (x > WINDOW.x0 - 0.1 && x < WINDOW.x1 + 0.1 && z > WINDOW.z0 && z - 0.62 < WINDOW.z1) continue;
      if (x > DOOR.x0 - 0.1 && x < DOOR.x1 + 0.1 && z - 0.62 < DOOR.z1) continue;
      line(ctx, cam.p([x, WALL_Y, z - 0.62]), cam.p([x, WALL_Y, z]));
    }
  }
};

const windowLight = (t: number) => mixRgb(rgb(COL.day), rgb(COL.moon), moon(t));

const windowOpening = (ctx: Ctx, cam: Cam, t: number, st: number) => {
  const c = windowLight(t);
  const {x0, x1, z0, z1} = WINDOW;
  const pts = ([[x0, z0], [x1, z0], [x1, z1], [x0, z1]] as V2[]).map(([x, z]) => cam.p([x, WALL_Y, z]));
  // Hof um das Fenster
  const ctr = cam.p([(x0 + x1) / 2, WALL_Y, (z0 + z1) / 2]);
  const R = cam.scale([(x0 + x1) / 2, WALL_Y, (z0 + z1) / 2]) * 2.6;
  ctx.globalCompositeOperation = 'lighter';
  const hg = ctx.createRadialGradient(ctr[0], ctr[1], 0, ctr[0], ctr[1], R);
  hg.addColorStop(0, css(c, 0.18 * st));
  hg.addColorStop(1, css(c, 0));
  ctx.fillStyle = hg;
  ctx.globalAlpha = 1;
  ctx.fillRect(ctr[0] - R, ctr[1] - R, 2 * R, 2 * R);
  ctx.globalCompositeOperation = 'source-over';
  // Himmel
  ctx.globalAlpha = st;
  ctx.fillStyle = css(mixRgb(c, [255, 255, 255], 0.35), 0.92);
  poly(ctx, pts);
  ctx.fill();
  // Gitterstäbe und Rahmen
  ctx.strokeStyle = '#090A1C';
  ctx.lineCap = 'butt';
  for (let k = 1; k < 5; k++) {
    const x = lerp(x0, x1, k / 5);
    ctx.lineWidth = Math.max(3, 0.1 * cam.scale([x, WALL_Y, z0]));
    line(ctx, cam.p([x, WALL_Y, z0]), cam.p([x, WALL_Y, z1]));
  }
  ctx.lineWidth = Math.max(3, 0.12 * cam.scale([x0, WALL_Y, z0]));
  ctx.strokeStyle = '#1B1E44';
  poly(ctx, pts);
  ctx.stroke();
};

// Lichtstrahl vom Fenster auf die Plattform (volumetrisch angedeutet)
const BEAM_FLOOR: [number, number][] = [
  [-2.3, -0.7],
  [-0.6, -0.7],
  [-0.3, 0.9],
  [-2.0, 0.9],
];
const beam = (ctx: Ctx, cam: Cam, t: number, a: number) => {
  if (a <= 0.01) return;
  const c = windowLight(t);
  const {x0, x1, z0, z1} = WINDOW;
  const win: V3[] = [
    [x0, WALL_Y, z0],
    [x1, WALL_Y, z0],
    [x1, WALL_Y, z1],
    [x0, WALL_Y, z1],
  ];
  const fl: V3[] = BEAM_FLOOR.map(([x, y]) => [x, y, 0]);
  const W0 = win.map((p) => cam.p(p));
  const F0 = fl.map((p) => cam.p(p));
  ctx.globalCompositeOperation = 'lighter';
  // zwei Schichten: breiter Hof, Kern
  const wc = cam.p([(x0 + x1) / 2, WALL_Y, (z0 + z1) / 2]);
  const fc = cam.p([-1.3, 0.1, 0]);
  const g = ctx.createLinearGradient(wc[0], wc[1], fc[0], fc[1]);
  g.addColorStop(0, css(c, 0.16 * a));
  g.addColorStop(0.7, css(c, 0.06 * a));
  g.addColorStop(1, css(c, 0.02 * a));
  ctx.fillStyle = g;
  ctx.globalAlpha = 1;
  for (const [i, j] of [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
  ]) {
    poly(ctx, [W0[i], W0[j], F0[j], F0[i]]);
    ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';
};

// Lichtfleck des Fensters auf der Plattform, mit Gitterschatten
const beamPatch = (ctx: Ctx, cam: Cam, t: number, a: number) => {
  if (a <= 0.01) return;
  const c = windowLight(t);
  const P = (u: number, v: number): V3 => {
    const [a0, a1, a2, a3] = BEAM_FLOOR;
    const x = lerp(lerp(a0[0], a1[0], u), lerp(a3[0], a2[0], u), v);
    const y = lerp(lerp(a0[1], a1[1], u), lerp(a3[1], a2[1], u), v);
    return [x, y, 0.002];
  };
  ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 5; k++) {
    const u0 = k / 5 + 0.025;
    const u1 = (k + 1) / 5 - 0.025;
    ctx.globalAlpha = a * 0.22;
    ctx.fillStyle = css(c, 1);
    poly(ctx, [P(u0, 0), P(u1, 0), P(u1, 1), P(u0, 1)].map((q) => cam.p(q)));
    ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';
};

const floor = (ctx: Ctx, cam: Cam, t: number, st: number) => {
  // dunkler Boden mit feinem UniMathe-Raster, nach außen ausblendend
  ctx.strokeStyle = '#7E8BDD';
  ctx.lineWidth = 1.1;
  const fade = (x: number, y: number) => clamp(1 - Math.hypot(x / 9, (y - 0.8) / 4.2));
  for (let x = -10; x <= 10; x++) {
    for (let y = -6; y < 4; y++) {
      const f = fade(x, y + 0.5);
      if (f <= 0) continue;
      ctx.globalAlpha = st * 0.13 * f;
      line(ctx, cam.p([x, y, FLOOR_Z]), cam.p([x, y + 1, FLOOR_Z]));
    }
  }
  for (let y = -6; y <= 4; y++) {
    for (let x = -10; x < 10; x++) {
      const f = fade(x + 0.5, y);
      if (f <= 0) continue;
      ctx.globalAlpha = st * 0.13 * f;
      line(ctx, cam.p([x, y, FLOOR_Z]), cam.p([x + 1, y, FLOOR_Z]));
    }
  }
  // Lichtfleck in der Mitte der Zelle
  const c = cam.p([0, 0.3, FLOOR_Z]);
  const p0 = cam.p([1, 0.3, FLOOR_Z]);
  const p1 = cam.p([0, 1.3, FLOOR_Z]);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = st * (1 - 0.4 * moon(t));
  ctx.transform(p0[0] - c[0], p0[1] - c[1], p1[0] - c[0], p1[1] - c[1], c[0], c[1]);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 6.5);
  g.addColorStop(0, 'rgba(150,160,255,.16)');
  g.addColorStop(0.6, 'rgba(90,100,220,.05)');
  g.addColorStop(1, 'rgba(60,70,200,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.globalCompositeOperation = 'source-over';
};

/* ---------- Tür ---------- */

const DOOR_LIGHT_SRC: V3 = [4.3, WALL_Y + 3.2, 4.6];
const doorWidth = DOOR.x1 - DOOR.x0;

const door = (ctx: Ctx, cam: Cam, t: number, st: number) => {
  const a = doorAngle(t);
  const L = doorLight(t);
  const {x0, x1, z0, z1} = DOOR;
  const hole = ([[x0, z0], [x1, z0], [x1, z1], [x0, z1]] as V2[]).map(([x, z]) => cam.p([x, WALL_Y, z]));
  // Öffnung: draußen gleißendes Licht
  ctx.globalAlpha = st;
  ctx.fillStyle = '#05060F';
  poly(ctx, hole);
  ctx.fill();
  if (L > 0.01) {
    const top = cam.p([(x0 + x1) / 2, WALL_Y, z1]);
    const bot = cam.p([(x0 + x1) / 2, WALL_Y, z0]);
    const g = ctx.createLinearGradient(0, top[1], 0, bot[1]);
    g.addColorStop(0, '#FFE7B8');
    g.addColorStop(1, '#FFF7E6');
    ctx.globalAlpha = st * L;
    ctx.fillStyle = g;
    poly(ctx, hole);
    ctx.fill();
    // Hof
    const ctr = cam.p([(x0 + x1) / 2, WALL_Y, (z0 + z1) / 2]);
    const R = cam.scale([(x0 + x1) / 2, WALL_Y, 1]) * 4.2;
    ctx.globalCompositeOperation = 'lighter';
    const hg = ctx.createRadialGradient(ctr[0], ctr[1], 0, ctr[0], ctr[1], R);
    hg.addColorStop(0, `rgba(255,200,120,${0.4 * L * st})`);
    hg.addColorStop(1, 'rgba(255,200,120,0)');
    ctx.fillStyle = hg;
    ctx.globalAlpha = 1;
    ctx.fillRect(ctr[0] - R, ctr[1] - R, 2 * R, 2 * R);
    ctx.globalCompositeOperation = 'source-over';
  }
  // Türblatt: dreht um die linke Kante in den Raum
  const hx = x0;
  const ex = hx + doorWidth * Math.cos(a);
  const ey = WALL_Y - doorWidth * Math.sin(a);
  const leaf: V3[] = [
    [hx, WALL_Y - 0.02, z0],
    [ex, ey - 0.02, z0],
    [ex, ey - 0.02, z1],
    [hx, WALL_Y - 0.02, z1],
  ];
  const lp = leaf.map((p) => cam.p(p));
  const n = norm(cross(sub(leaf[1], leaf[0]), sub(leaf[3], leaf[0])));
  const facing = Math.abs(dot3(n, norm(sub(cam.pos, leaf[0]))));
  const base = mixRgb([24, 27, 62], [40, 44, 92], facing);
  ctx.globalAlpha = st;
  ctx.fillStyle = css(base, 1);
  poly(ctx, lp);
  ctx.fill();
  // Beschläge und Sichtklappe
  ctx.strokeStyle = 'rgba(150,160,230,.35)';
  ctx.lineWidth = 1.5;
  poly(ctx, lp);
  ctx.stroke();
  for (const zz of [0.25, 0.75]) {
    const z = lerp(z0, z1, zz);
    line(ctx, cam.p([hx, WALL_Y - 0.03, z]), cam.p([lerp(hx, ex, 0.85), lerp(WALL_Y, ey, 0.85) - 0.03, z]));
  }
  const s0 = 0.3;
  const s1 = 0.7;
  const hz0 = lerp(z0, z1, 0.68);
  const hz1 = lerp(z0, z1, 0.76);
  poly(
    ctx,
    ([[s0, hz0], [s1, hz0], [s1, hz1], [s0, hz1]] as V2[]).map(([u, z]) => cam.p([lerp(hx, ex, u), lerp(WALL_Y, ey, u) - 0.03, z])),
  );
  ctx.stroke();
  // Lichtspalt unter der geschlossenen Tür
  const slit = doorSlit(t) * (1 - L) * st;
  if (slit > 0.01) {
    glowStroke(ctx, [cam.p([x0 + 0.05, WALL_Y - 0.01, z0 + 0.02]), cam.p([x1 - 0.05, WALL_Y - 0.01, z0 + 0.02])], '#FFD9A0', slit, 2.4);
  }
};

// Türlicht auf Boden und Plattform mit Schatten der Steine (Offscreen: Licht füllen, Schatten ausstanzen)
let off: HTMLCanvasElement | null = null;
const projFrom = (src: V3, p: V3, z: number): V3 => {
  const s = (z - src[2]) / (p[2] - src[2]);
  return [src[0] + (p[0] - src[0]) * s, src[1] + (p[1] - src[1]) * s, z];
};
const hull = (pts: V2[]): V2[] => {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o: V2, a: V2, b: V2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: V2[] = [];
  for (const q of p) {
    while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop();
    lo.push(q);
  }
  const up: V2[] = [];
  for (const q of p.reverse()) {
    while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop();
    up.push(q);
  }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
};

const doorFloorLight = (ctx: Ctx, cam: Cam, t: number, st: number, corners: V3[][]) => {
  const L = doorLight(t) * st;
  if (L <= 0.01) return;
  if (!off) {
    off = document.createElement('canvas');
    off.width = W;
    off.height = H;
  }
  const o = off.getContext('2d')!;
  o.setTransform(1, 0, 0, 1, 0, 0);
  o.globalCompositeOperation = 'source-over';
  o.globalAlpha = 1;
  o.clearRect(0, 0, W, H);
  const src = DOOR_LIGHT_SRC;
  const {x0, x1, z0, z1} = DOOR;
  for (const [z, al] of [
    [FLOOR_Z, 1],
    [slabBaseZ(t), 1],
  ] as [number, number][]) {
    // Lichtfläche: Öffnung von der Quelle auf die Ebene z projiziert, unten an der Schwelle abgeschnitten
    const far = (x: number) => projFrom(src, [x, WALL_Y, z1], z);
    const poly3: V3[] = [
      [x0, WALL_Y, z],
      [x1, WALL_Y, z],
      far(x1),
      far(x0),
    ];
    const pts = poly3.map((p) => cam.p(p));
    const g = o.createLinearGradient(pts[0][0], pts[0][1], (pts[2][0] + pts[3][0]) / 2, (pts[2][1] + pts[3][1]) / 2);
    g.addColorStop(0, `rgba(255,214,150,${0.55 * al})`);
    g.addColorStop(0.55, `rgba(255,190,120,${0.25 * al})`);
    g.addColorStop(1, 'rgba(255,170,100,0)');
    o.fillStyle = g;
    o.beginPath();
    pts.forEach(([x, y], i) => (i ? o.lineTo(x, y) : o.moveTo(x, y)));
    o.closePath();
    if (z === FLOOR_Z) {
      o.fill();
    } else {
      // nur auf der Plattformoberseite
      o.save();
      const pl = ([[PLAT.x0, PLAT.y0], [PLAT.x1, PLAT.y0], [PLAT.x1, PLAT.y1], [PLAT.x0, PLAT.y1]] as V2[]).map(([x, y]) => cam.p([x, y, z]));
      o.beginPath();
      pl.forEach(([x, y], i) => (i ? o.lineTo(x, y) : o.moveTo(x, y)));
      o.closePath();
      o.clip();
      o.beginPath();
      pts.forEach(([x, y], i) => (i ? o.lineTo(x, y) : o.moveTo(x, y)));
      o.closePath();
      o.fill();
      o.restore();
    }
  }
  // Schatten der Steine ausstanzen (auf der Ebene ihrer Standfläche)
  o.globalCompositeOperation = 'destination-out';
  const zb = slabBaseZ(t);
  for (const cs of corners) {
    const sh = hull(cs.map((p) => projFrom(src, p, zb)).map((p) => cam.p(p)));
    o.globalAlpha = 0.85;
    o.fillStyle = '#000';
    o.beginPath();
    sh.forEach(([x, y], i) => (i ? o.lineTo(x, y) : o.moveTo(x, y)));
    o.closePath();
    o.fill();
  }
  o.globalCompositeOperation = 'source-over';
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = L;
  ctx.drawImage(off, 0, 0);
  ctx.globalCompositeOperation = 'source-over';
};

/* ---------- Plattform ---------- */

const PLAT_SPLIT = [PLAT.x0, -2.15, 0.75, PLAT.x1];

type Face = {pts: V2[]; depth: number; col: number[]; alpha: number; edge: string; edgeA: number; text?: () => void};

const boxFaces = (cam: Cam, L: V3, c: V3[], base: number[], alpha: number, edge: string, edgeA: number, out: Face[]) => {
  // c: 8 Ecken, Index = x + 2y + 4z (je 0/1)
  const idx = (x: number, y: number, z: number) => x + 2 * y + 4 * z;
  const faces = [
    [idx(0, 0, 0), idx(1, 0, 0), idx(1, 0, 1), idx(0, 0, 1)], // y−
    [idx(1, 1, 0), idx(0, 1, 0), idx(0, 1, 1), idx(1, 1, 1)], // y+
    [idx(0, 1, 0), idx(0, 0, 0), idx(0, 0, 1), idx(0, 1, 1)], // x−
    [idx(1, 0, 0), idx(1, 1, 0), idx(1, 1, 1), idx(1, 0, 1)], // x+
    [idx(0, 0, 1), idx(1, 0, 1), idx(1, 1, 1), idx(0, 1, 1)], // z+
    [idx(0, 1, 0), idx(1, 1, 0), idx(1, 0, 0), idx(0, 0, 0)], // z−
  ];
  for (const f of faces) {
    const q = f.map((k) => c[k]);
    const n = norm(cross(sub(q[1], q[0]), sub(q[3], q[0])));
    const ctr: V3 = [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2, (q[0][2] + q[2][2]) / 2];
    const v = norm(sub(cam.pos, ctr));
    if (dot3(n, v) <= 0) continue;
    const diff = Math.max(0, dot3(n, L));
    const h = norm([L[0] + v[0], L[1] + v[1], L[2] + v[2]]);
    const spec = Math.pow(Math.max(0, dot3(n, h)), 24);
    let col = mixRgb(base.map((x) => x * 0.28), base, 0.2 + 0.8 * diff);
    col = mixRgb(col, [235, 240, 255], spec * 0.35);
    out.push({pts: q.map((p) => cam.p(p)), depth: cam.depth(ctr), col, alpha, edge, edgeA});
  }
};

const drawFaces = (ctx: Ctx, faces: Face[]) => {
  for (const f of faces) {
    ctx.globalAlpha = f.alpha;
    ctx.fillStyle = css(f.col, 1);
    ctx.strokeStyle = css(f.col, 1);
    ctx.lineWidth = 0.8;
    poly(ctx, f.pts);
    ctx.fill();
    ctx.stroke();
    if (f.edgeA > 0.01) {
      ctx.globalAlpha = f.alpha * f.edgeA;
      ctx.strokeStyle = f.edge;
      ctx.lineWidth = 1.6;
      poly(ctx, f.pts);
      ctx.stroke();
    }
    f.text?.();
  }
};

const platform = (ctx: Ctx, cam: Cam, L: V3, t: number, st: number) => {
  const sink = platSink(t);
  const crack = platCrack(t);
  if (sink >= 1) return;
  const pieces = crack > 0 ? 3 : 1;
  const faces: Face[] = [];
  for (let k = 0; k < pieces; k++) {
    const xa = pieces === 1 ? PLAT.x0 : PLAT_SPLIT[k] + (k > 0 ? 0.04 * crack : 0);
    const xb = pieces === 1 ? PLAT.x1 : PLAT_SPLIT[k + 1] - (k < 2 ? 0.04 * crack : 0);
    const dz = -sink * (1.6 + 0.5 * k) - 0.15 * sink * sink;
    const tilt = (k - 1) * 0.12 * sink;
    const c: V3[] = [];
    for (let z = 0; z < 2; z++)
      for (let y = 0; y < 2; y++)
        for (let x = 0; x < 2; x++) {
          const xx = x ? xb : xa;
          const zz = (z ? PLAT.z1 : PLAT.z0) + dz + tilt * (xx - (xa + xb) / 2);
          c.push([xx, y ? PLAT.y1 : PLAT.y0, zz]);
        }
    boxFaces(cam, L, c, [52, 58, 120], st * (1 - sink), COL.cyan, 0.25 + 0.35 * platLabel(t), faces);
  }
  faces.sort((p, q) => q.depth - p.depth);
  drawFaces(ctx, faces);
  // Schrift auf der Vorderkante: das Urteil, ab der Auflösung mit der versteckten Annahme
  const a = 0; // v2: Plattform ohne Schrift
  if (a > 0.01 && crack < 0.05) {
    const y = PLAT.y0 - 0.005;
    const zc = (PLAT.z0 + PLAT.z1) / 2;
    const reveal = prog(t, T.weiss - 0.1, 0.6);
    const lab = platLabel(t);
    // Teil 1 („ER WEISS SICHER:“) erscheint erst in der Auflösung, Teil 2 steht von Anfang an
    faceText(ctx, cam, [-0.35, y, zc], [1, 0, 0], [0, 0, 1], 'DAS URTEIL STIMMT.', 0.24, '800', css(rgb(COL.amber), 1), a * lab, 'left');
    if (reveal > 0.01) {
      // gelber Marker hinter „ER WEISS SICHER“
      const m0: V3 = [-2.78, y - 0.002, zc - 0.17];
      const mw = 2.3 * prog(t, T.weiss + 0.05, 0.5);
      const mp = ([[0, 0], [mw, 0], [mw, 0.34], [0, 0.34]] as V2[]).map(([dx, dz]) => cam.p([m0[0] + dx, y - 0.002, m0[2] + dz]));
      ctx.globalAlpha = a * reveal;
      ctx.fillStyle = '#FFD43B';
      poly(ctx, mp);
      ctx.fill();
      faceText(ctx, cam, [-2.66, y - 0.004, zc], [1, 0, 0], [0, 0, 1], 'ER WEISS SICHER:', 0.24, '800', mw > 2.1 ? '#0B0C22' : css(rgb(COL.cyan), 1), a * reveal, 'left');
    }
  }
  // Risslinien
  if (crack > 0 && sink < 0.6) {
    for (const x of [PLAT_SPLIT[1], PLAT_SPLIT[2]]) {
      const zig: V2[] = Array.from({length: 7}, (_, k) => {
        const z = lerp(PLAT.z1, PLAT.z0, k / 6);
        return cam.p([x + (k % 2 ? 0.08 : -0.06), PLAT.y0 - 0.01, z]);
      });
      glowStroke(ctx, zig, COL.coral, (1 - sink * 1.6) * bump(t, T.widerlegt + 0.5, 0.9) * 1.5, 2.5);
    }
  }
};

/* ---------- Dominosteine ---------- */

const STONE = [58, 66, 146];
const slabCorners3 = (i: number, th: number, zb: number): V3[] => {
  const c: V3[] = [];
  for (let z = 0; z < 2; z++)
    for (let y = 0; y < 2; y++)
      for (let x = 0; x < 2; x++) c.push(slabPoint(i, th, x ? SLAB.d : 0, z ? SLAB.h : 0, y ? SLAB.w / 2 : -SLAB.w / 2, zb));
  return c;
};

const slabs = (ctx: Ctx, cam: Cam, L: V3, t: number, st: number, ang: number[], zb: number) => {
  const order = Array.from({length: N}, (_, i) => i)
    .map((i) => {
      const ctr = slabPoint(i, ang[i], SLAB.d / 2, SLAB.h / 2, 0, zb);
      return {i, d: cam.depth(ctr)};
    })
    .sort((a, b) => b.d - a.d);
  for (const {i} of order) {
    const th = ang[i];
    const ex = excluded(i, t);
    const gh = ghost(i, t);
    const sp = spot(i, t);
    const twist = i === 2 ? twistOf(t) : 0;
    let base = mixRgb(STONE, [92, 38, 52], ex * 0.85);
    base = mixRgb(base, [150, 112, 60], twist * 0.8);
    base = mixRgb(base, [80, 90, 170], sp * 0.4);
    const alpha = st * (1 - 0.82 * gh);
    const faces: Face[] = [];
    boxFaces(cam, L, slabCorners3(i, th, zb), base, alpha, ex > 0.5 ? COL.coral : twist > 0.3 ? COL.amber : '#AEB6FF', 0.28 + 0.4 * sp + 0.5 * twist + 0.6 * gh, faces);
    faces.sort((p, q) => q.depth - p.depth);
    // Etikett auf der Seitenfläche zur Kamera (y−)
    const y = -SLAB.w / 2 - 0.004;
    const o = slabPoint(i, th, SLAB.d / 2, SLAB.h * 0.6, y, zb);
    const exv: V3 = [Math.cos(th), 0, Math.sin(th)];
    const ezv: V3 = [-Math.sin(th), 0, Math.cos(th)];
    const labCol = ex > 0.5 ? COL.coral : twist > 0.3 ? '#FFE3A1' : COL.amber;
    const n: V3 = [0, -1, 0];
    const vis = dot3(n, norm(sub(cam.pos, o))) > 0;
    drawFaces(ctx, faces);
    if (vis) {
      // Etikett leuchtet leicht
      ctx.save();
      ctx.shadowColor = labCol;
      ctx.shadowBlur = 18 + 30 * (sp + twist);
      faceText(ctx, cam, o, exv, ezv, DAYS[i].toUpperCase(), 0.36, '800', labCol, alpha * (1 - 0.3 * ex), 'center');
      ctx.restore();
    }
    // Geister: leuchtender Umriss
    if (gh > 0.01) {
      const c = slabCorners3(i, th, zb).map((p) => cam.p(p));
      const edges = [
        [0, 1], [1, 3], [3, 2], [2, 0], [4, 5], [5, 7], [7, 6], [6, 4], [0, 4], [1, 5], [2, 6], [3, 7],
      ];
      for (const [a, b] of edges) glowStroke(ctx, [c[a], c[b]], COL.moon, gh * 0.5, 1.4);
    }
  }
};

/* ---------- Lichtkegel, Staub, Pfeil ---------- */

const spotCone = (ctx: Ctx, cam: Cam, i: number, a: number, zb: number, color: string) => {
  if (a <= 0.01) return;
  const x = pivotX(i) + SLAB.d / 2;
  const topP = cam.p([x, 0, 7]);
  const r = 1.05;
  const ring: V2[] = Array.from({length: 24}, (_, k) => {
    const w = (k / 24) * Math.PI * 2;
    return cam.p([x + r * Math.cos(w), r * Math.sin(w), zb + 0.003]);
  });
  const left = ring.reduce((m, p) => (p[0] < m[0] ? p : m));
  const right = ring.reduce((m, p) => (p[0] > m[0] ? p : m));
  ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(topP[0], topP[1], topP[0], left[1]);
  g.addColorStop(0, css(rgb(color), 0));
  g.addColorStop(1, css(rgb(color), 0.16 * a));
  ctx.fillStyle = g;
  ctx.globalAlpha = 1;
  poly(ctx, [topP, right, left]);
  ctx.fill();
  ctx.globalAlpha = a * 0.5;
  ctx.fillStyle = css(rgb(color), 0.45);
  poly(ctx, ring);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
};

const DUST: V3[] = Array.from({length: 110}, (_, i) => [-4 + ((i * 0.3819) % 1) * 4, -1 + ((i * 0.6823) % 1) * 5, ((i * 0.2451) % 1) * 3.5]);
const dust = (ctx: Ctx, cam: Cam, t: number, a: number) => {
  if (a <= 0.01) return;
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = css(windowLight(t), 1);
  DUST.forEach((d, i) => {
    const q: V3 = [d[0] + 0.2 * Math.sin(t * 0.3 + i), d[1] + 0.15 * Math.cos(t * 0.21 + i), ((d[2] + t * 0.08) % 3.5)];
    // nur im Strahl leuchten: Nähe zur Achse Fenster → Fleck
    const s0: V3 = [(WINDOW.x0 + WINDOW.x1) / 2, WALL_Y, (WINDOW.z0 + WINDOW.z1) / 2];
    const s1: V3 = [-1.3, 0.1, 0];
    const ax = sub(s1, s0);
    const k = clamp(dot3(sub(q, s0), ax) / dot3(ax, ax));
    const near: V3 = [s0[0] + ax[0] * k, s0[1] + ax[1] * k, s0[2] + ax[2] * k];
    const dist = Math.hypot(q[0] - near[0], q[1] - near[1], q[2] - near[2]);
    const inBeam = clamp(1.4 - dist);
    if (inBeam <= 0 || cam.depth(q) < 0.5) return;
    const s = cam.p(q);
    const r = Math.min(4.5, 0.018 * cam.scale(q));
    ctx.globalAlpha = a * inBeam * (0.12 + 0.3 * (0.5 + 0.5 * Math.sin(t * 0.9 + i * 2.1)));
    ctx.beginPath();
    ctx.arc(s[0], s[1], r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalCompositeOperation = 'source-over';
};

// Pfeil der Rückwärtsinduktion über der liegenden Kette: von Fr nach Mo
const inductionArrow = (ctx: Ctx, cam: Cam, t: number, st: number) => {
  const a = prog(t, T.rueck - 0.5, 0.3) * (1 - prog(t, T.leer + 0.3, 0.5)) * st;
  if (a <= 0.01) return;
  const d = prog(t, T.rueck - 0.4, 1.3);
  const xs = 4.2;
  const xe = lerp(xs, -4.6, d);
  const z = 1.75;
  const y = -0.2;
  const pts: V2[] = [];
  for (let k = 0; k <= 40; k++) {
    const x = lerp(xs, xe, k / 40);
    pts.push(cam.p([x, y, z + 0.12 * Math.sin(((x - xs) / (xe - xs || 1)) * Math.PI)]));
  }
  glowStroke(ctx, pts, COL.cyan, a, 4);
  // Spitze
  const tip = cam.p([xe, y, z]);
  const back = cam.p([xe + 0.35, y, z]);
  const dx = tip[0] - back[0];
  const dy = tip[1] - back[1];
  const l = Math.hypot(dx, dy) || 1;
  const ux = dx / l;
  const uy = dy / l;
  const hw = 14;
  ctx.globalAlpha = a;
  ctx.fillStyle = COL.cyan;
  poly(ctx, [
    [tip[0] + ux * 10, tip[1] + uy * 10],
    [tip[0] - ux * 18 - uy * hw, tip[1] - uy * 18 + ux * hw],
    [tip[0] - ux * 18 + uy * hw, tip[1] - uy * 18 - ux * hw],
  ]);
  ctx.fill();
};

/* ---------- Szene ---------- */

// Schrift für die Etiketten laden, bevor gezeichnet wird
const INTER_TIGHT = 'https://fonts.gstatic.com/s/intertight/v9/NGSwv5HMAFg6IuGlBNMjxLsH8ag.woff2';
const useCanvasFont = () => {
  const [handle] = useState(() => delayRender('Canvas-Schrift'));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    // Inter Tight (variabel) direkt als FontFace: die Google-Schrift aus fonts.ts steht dem Canvas nicht zur Verfügung
    const face = new FontFace('UHDisplay', `url(${INTER_TIGHT})`, {weight: '100 900'});
    face.load().then((f) => {
      document.fonts.add(f);
      setReady(true);
    });
  }, [handle]);
  // erst nach dem ersten Zeichnen mit Schrift freigeben
  const done = useRef(false);
  const release = () => {
    if (!done.current) {
      done.current = true;
      continueRender(handle);
    }
  };
  return {ready, release};
};

export const Scene: React.FC<{t: number}> = ({t}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const {ready, release} = useCanvasFont();

  useLayoutEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx || !ready) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    const cam = camAt(t);
    const L = lightOf(cam);
    const st = stageVis(t);
    if (st <= 0.01) {
      release();
      return;
    }
    const ang = anglesAt(t);
    const zb = slabBaseZ(t);

    wall(ctx, cam, t, st);
    windowOpening(ctx, cam, t, st);
    door(ctx, cam, t, st);
    floor(ctx, cam, t, st);
    const corners = Array.from({length: N}, (_, i) => slabCorners3(i, ang[i], zb));
    doorFloorLight(ctx, cam, t, st, corners);
    platform(ctx, cam, L, t, st);
    beamPatch(ctx, cam, t, st * (1 - platSink(t)) * (1 - 0.5 * doorLight(t)));

    // weiche Schatten unter den Steinen
    for (let i = 0; i < N; i++) {
      const c = slabPoint(i, ang[i], SLAB.d / 2, SLAB.h / 2, 0, zb);
      const cx = c[0];
      const p = cam.p([cx, 0, zb + 0.003]);
      const px = cam.p([cx + 1, 0, zb + 0.003]);
      const py = cam.p([cx, 1, zb + 0.003]);
      ctx.save();
      ctx.globalAlpha = st * 0.55;
      ctx.transform(px[0] - p[0], px[1] - p[1], py[0] - p[0], py[1] - p[1], p[0], p[1]);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      g.addColorStop(0, 'rgba(2,3,14,.8)');
      g.addColorStop(1, 'rgba(2,3,14,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(0, 0, 0.75 + 0.6 * Math.sin(ang[i]), 0.75, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (let i = 0; i < N; i++) spotCone(ctx, cam, i, spot(i, t) * st, zb, i === 2 ? COL.amber : '#E8EEFF');
    slabs(ctx, cam, L, t, st, ang, zb);
    beam(ctx, cam, t, st * (1 - 0.6 * doorLight(t)));
    inductionArrow(ctx, cam, t, st);
    dust(ctx, cam, t, st);
    ctx.globalAlpha = 1;
    release();
  }, [t, ready]);

  return <canvas ref={ref} width={W} height={H} style={{position: 'absolute', inset: 0}} />;
};
