// 3D-Kamera wie in „Gabriels Horn“ (Canvas 2D, eigene Perspektive). Welt: z zeigt nach oben.
// th = Elevation (90 = senkrecht von oben), ph = Azimut (270 = Kamera im Süden, blickt nach Norden),
// tg = Ziel, D = Abstand (klein = starke Perspektive), u = Pixel je Einheit am Ziel, (cx, cy) = Ziel auf dem Bildschirm.
import {clamp, glide, lerp} from '../motion';

export type V2 = [number, number];
export type V3 = [number, number, number];
export const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const add3 = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const scale3 = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
export const norm3 = (v: V3): V3 => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
export const cross3 = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

export type CamP = {th: number; ph: number; tg: V3; D: number; u: number; cx: number; cy: number};

export type Cam = {
  p: (q: V3) => V2;
  depth: (q: V3) => number;
  scale: (q: V3) => number; // Pixel je Welteinheit an diesem Punkt
  pos: V3;
  fw: V3; // vom Ziel zur Kamera
  r: V3;
  up: V3;
};

export const makeCam = ({th: thD, ph: phD, tg, D, u, cx, cy}: CamP): Cam => {
  const th = (thD * Math.PI) / 180;
  const ph = (phD * Math.PI) / 180;
  const r: V3 = [-Math.sin(ph), Math.cos(ph), 0];
  const up: V3 = [-Math.sin(th) * Math.cos(ph), -Math.sin(th) * Math.sin(ph), Math.cos(th)];
  const fw: V3 = [Math.cos(th) * Math.cos(ph), Math.cos(th) * Math.sin(ph), Math.sin(th)];
  const pos: V3 = [tg[0] + fw[0] * D, tg[1] + fw[1] * D, tg[2] + fw[2] * D];
  const rel = (q: V3): V3 => [q[0] - tg[0], q[1] - tg[1], q[2] - tg[2]];
  const depth = (q: V3) => D - dot3(rel(q), fw);
  return {
    p: (q) => {
      const d = rel(q);
      const f = (u * D) / Math.max(0.05, D - dot3(d, fw));
      return [cx + f * dot3(d, r), cy - f * dot3(d, up)];
    },
    depth,
    scale: (q) => (u * D) / Math.max(0.05, depth(q)),
    pos,
    fw,
    r,
    up,
  };
};

// Zwischen zwei Kameras: D und u logarithmisch (gleichmäßiges Zoomgefühl)
export const lerpCamP = (a: CamP, b: CamP, k: number): CamP => ({
  th: lerp(a.th, b.th, k),
  ph: lerp(a.ph, b.ph, k),
  tg: [lerp(a.tg[0], b.tg[0], k), lerp(a.tg[1], b.tg[1], k), lerp(a.tg[2], b.tg[2], k)],
  D: Math.exp(lerp(Math.log(a.D), Math.log(b.D), k)),
  u: Math.exp(lerp(Math.log(a.u), Math.log(b.u), k)),
  cx: lerp(a.cx, b.cx, k),
  cy: lerp(a.cy, b.cy, k),
});

// Kamerafahrt aus Schlüsselstellungen; zwischen den Fenstern steht die Kamera still.
export type CamKey = {at: number; dur: number; cam: CamP; ease?: (x: number) => number};
export const camPath = (start: CamP, keys: CamKey[], t: number): CamP => {
  let cur = start;
  for (const k of keys) {
    if (t <= k.at) return cur;
    const p = clamp((t - k.at) / k.dur);
    if (p < 1) return lerpCamP(cur, k.cam, (k.ease ?? glide)(p));
    cur = k.cam;
  }
  return cur;
};
