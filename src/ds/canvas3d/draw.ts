// Zeichenwerkzeuge für die Canvas-3D-Bühne (Technik aus „Gabriels Horn“):
// Licht an der Kamera, leuchtende Linien, Boden mit Lichtfleck und Schatten, Staub, Pfeile.
import {clamp} from '../motion';
import {Cam, V2, V3, cross3, dot3, norm3, scale3, sub3} from './camera';

export type Ctx = CanvasRenderingContext2D;

/* ---------- Farben ---------- */
// Hex (#RRGGBB) oder rgb()/rgba() → [r, g, b]
export const rgb = (h: string): number[] =>
  h.startsWith('#') ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : (h.match(/[\d.]+/g) ?? ['0', '0', '0']).slice(0, 3).map(Number);
export const rgba = (h: string, a: number) => `rgba(${rgb(h).join(',')},${a})`;
export const mixRgb = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k);
export const css = (c: number[], a = 1) => `rgba(${c.map((v) => Math.round(clamp(v, 0, 255))).join(',')},${a})`;
export const mixHex = (a: string, b: string, k: number) => css(mixRgb(rgb(a), rgb(b), clamp(k)));

/* ---------- Licht an der Kamera (oben links vor dem Objekt) ---------- */
export const lightOf = (cam: Cam): V3 => norm3([0, 1, 2].map((i) => cam.fw[i] * 0.5 + cam.up[i] * 0.72 - cam.r[i] * 0.48) as V3);

/* ---------- Grundformen ---------- */
export const line = (ctx: Ctx, a: V2, b: V2) => {
  ctx.beginPath();
  ctx.moveTo(a[0], a[1]);
  ctx.lineTo(b[0], b[1]);
  ctx.stroke();
};
export const poly = (ctx: Ctx, pts: V2[]) => {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
};

const NEAR = 0.3;
// Strecke im Raum, an der Nahebene abgeschnitten (nichts hinter der Kamera)
export const clipSeg = (cam: Cam, a: V3, b: V3): [V2, V2] | null => {
  const da = cam.depth(a) - NEAR;
  const db = cam.depth(b) - NEAR;
  if (da <= 0 && db <= 0) return null;
  let p = a;
  let q = b;
  if (da <= 0) p = [a[0] + (b[0] - a[0]) * (da / (da - db)), a[1] + (b[1] - a[1]) * (da / (da - db)), a[2] + (b[2] - a[2]) * (da / (da - db))];
  if (db <= 0) q = [b[0] + (a[0] - b[0]) * (db / (db - da)), b[1] + (a[1] - b[1]) * (db / (db - da)), b[2] + (a[2] - b[2]) * (db / (db - da))];
  return [cam.p(p), cam.p(q)];
};
export const seg3 = (ctx: Ctx, cam: Cam, a: V3, b: V3) => {
  const s = clipSeg(cam, a, b);
  if (s) line(ctx, s[0], s[1]);
};

// Leuchtende Linie: drei Lagen (Hof, Saum, Kern)
export const glowStroke = (ctx: Ctx, pts: V2[], color: string, a: number, w: number, closed = false) => {
  if (a <= 0 || pts.length < 2) return;
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  for (const [k, al] of [
    [3.2, 0.14],
    [1.8, 0.28],
    [1, 0.95],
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

// Kurve im Raum als Linienzug (Punkte hinter der Kamera fallen weg)
export const path3 = (cam: Cam, pts: V3[]): V2[] => pts.filter((q) => cam.depth(q) > NEAR).map((q) => cam.p(q));

/* ---------- Pfeil ---------- */
// Schaft als Linie, Spitze als Dreieck in Bildschirmebene; Breiten in Welteinheiten (perspektivisch korrekt).
export type ArrowOpts = {color: string; alpha?: number; width?: number; head?: number; glow?: number; shade?: number};
export const arrow3 = (ctx: Ctx, cam: Cam, from: V3, to: V3, o: ArrowOpts) => {
  const {color, alpha = 1, width = 0.05, head = 0.2, glow = 0, shade = 1} = o;
  if (alpha <= 0) return;
  const d = sub3(to, from);
  const L = Math.hypot(d[0], d[1], d[2]);
  if (L < 1e-4) return;
  const hl = Math.min(head, L * 0.55);
  const base: V3 = [to[0] - (d[0] / L) * hl, to[1] - (d[1] / L) * hl, to[2] - (d[2] / L) * hl];
  if (cam.depth(to) < NEAR || cam.depth(from) < NEAR) return;
  const A = cam.p(from);
  const Bs = cam.p(base);
  const Ts = cam.p(to);
  const sw = Math.max(1.2, width * cam.scale(base));
  const hw = Math.max(5, head * 0.5 * cam.scale(base));
  let dx = Ts[0] - Bs[0];
  let dy = Ts[1] - Bs[1];
  const dl = Math.hypot(dx, dy);
  const col = css(rgb(color).map((v) => v * shade));
  if (glow > 0) glowStroke(ctx, [A, Ts], color, glow * alpha * 0.6, sw * 1.4);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = col;
  ctx.fillStyle = col;
  ctx.lineCap = 'round';
  ctx.lineWidth = sw;
  line(ctx, A, Bs);
  if (dl < 1.5) {
    // Pfeil zeigt auf die Kamera: Spitze als Punkt
    ctx.beginPath();
    ctx.arc(Ts[0], Ts[1], hw * 0.8, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  dx /= dl;
  dy /= dl;
  // Spitze nicht kürzer als ihre halbe Breite (sonst wirkt sie stumpf, wenn der Pfeil schräg zur Kamera steht)
  const tl = Math.max(dl, hw * 1.1);
  const tip: V2 = [Bs[0] + dx * tl, Bs[1] + dy * tl];
  poly(ctx, [tip, [Bs[0] - dy * hw, Bs[1] + dx * hw], [Bs[0] + dy * hw, Bs[1] - dx * hw]]);
  ctx.fill();
};

/* ---------- Boden ---------- */
// Raster in der Ebene z = fz, blendet radial aus (fadeR = Radius in Einheiten)
export const floorGrid = (
  ctx: Ctx,
  cam: Cam,
  o: {z: number; color: string; alpha: number; n?: number; fadeR?: number; width?: number; center?: [number, number]},
) => {
  const {z, color, alpha, n = 14, fadeR = 9, width = 1.2, center = [0, 0]} = o;
  if (alpha <= 0.005) return;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  const fade = (x: number, y: number) => clamp(1.25 - Math.hypot(x - center[0], y - center[1]) / fadeR);
  for (let x = -n; x <= n; x++) {
    for (let y = -n; y < n; y++) {
      if (x === 0) continue;
      const f = fade(x, y + 0.5);
      if (f <= 0) continue;
      ctx.globalAlpha = alpha * f;
      seg3(ctx, cam, [x, y, z], [x, y + 1, z]);
    }
  }
  for (let y = -n; y <= n; y++) {
    for (let x = -n; x < n; x++) {
      if (y === 0) continue;
      const f = fade(x + 0.5, y);
      if (f <= 0) continue;
      ctx.globalAlpha = alpha * f;
      seg3(ctx, cam, [x, y, z], [x + 1, y, z]);
    }
  }
};

// Ellipse in der Bodenebene (für Lichtfleck und Schatten): affine Abbildung des Einheitskreises
const onFloor = (ctx: Ctx, cam: Cam, c: V3, ax1: V3, ax2: V3, draw: () => void) => {
  if (cam.depth(c) < 1) return;
  const C = cam.p(c);
  const P = cam.p([c[0] + ax1[0], c[1] + ax1[1], c[2] + ax1[2]]);
  const Q = cam.p([c[0] + ax2[0], c[1] + ax2[1], c[2] + ax2[2]]);
  ctx.save();
  ctx.transform(P[0] - C[0], P[1] - C[1], Q[0] - C[0], Q[1] - C[1], C[0], C[1]);
  draw();
  ctx.restore();
};

export const floorSpot = (ctx: Ctx, cam: Cam, c: V3, r: number, a: number) => {
  if (a <= 0.01) return;
  ctx.globalCompositeOperation = 'lighter';
  onFloor(ctx, cam, c, [r, 0, 0], [0, r, 0], () => {
    ctx.globalAlpha = a;
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, 'rgba(190,214,255,.22)');
    g.addColorStop(0.55, 'rgba(120,150,235,.08)');
    g.addColorStop(1, 'rgba(90,110,220,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalCompositeOperation = 'source-over';
};

// weicher Schatten: Ellipse mit Halbachsen r1 (Richtung d1) und r2 (senkrecht dazu), beides in der Bodenebene
export const floorShadow = (ctx: Ctx, cam: Cam, c: V3, d1: [number, number], r1: number, r2: number, a: number) => {
  if (a <= 0.01) return;
  const l = Math.hypot(d1[0], d1[1]) || 1;
  const e1: V3 = [(d1[0] / l) * r1, (d1[1] / l) * r1, 0];
  const e2: V3 = [(-d1[1] / l) * r2, (d1[0] / l) * r2, 0];
  ctx.globalCompositeOperation = 'source-over';
  onFloor(ctx, cam, c, e1, e2, () => {
    ctx.globalAlpha = a;
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, 'rgba(2,4,16,.75)');
    g.addColorStop(0.5, 'rgba(2,4,16,.4)');
    g.addColorStop(1, 'rgba(2,4,16,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
  });
};

/* ---------- Staub: schwebende Lichtpunkte geben dem Raum Tiefe ---------- */
const DUST: V3[] = Array.from({length: 90}, (_, i) => [-8 + ((i * 0.3819) % 1) * 16, -8 + ((i * 0.6823) % 1) * 16, ((i * 0.2451) % 1) * 7]);
export const dust = (ctx: Ctx, cam: Cam, t: number, a: number, z0 = -2.4) => {
  if (a <= 0) return;
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = 'rgb(200,215,255)';
  DUST.forEach((d, i) => {
    const q: V3 = [d[0] + 0.25 * Math.sin(t * 0.3 + i), d[1], z0 + ((d[2] + t * 0.1) % 7)];
    if (cam.depth(q) < 0.5) return;
    const s = cam.p(q);
    const r = Math.min(5, 0.02 * cam.scale(q));
    ctx.globalAlpha = a * (0.1 + 0.18 * (0.5 + 0.5 * Math.sin(t * 0.9 + i * 2.1)));
    ctx.beginPath();
    ctx.arc(s[0], s[1], r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalCompositeOperation = 'source-over';
};

export {cross3, dot3, norm3, scale3, sub3};
