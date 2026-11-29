// Mathematik von VR-V3 „Rundreisen zum Ursprung“. Alle Zahlen im Bild kommen von hier.
import {V3} from '../ds/canvas3d/camera';

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sc = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const eq = (a: V3, b: V3) => a.every((v, i) => Math.abs(v - b[i]) < 1e-9);
const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('VR-V3 Mathe: ' + msg);
};
export const O: V3 = [0, 0, 0];

/* ---------- 2D (in der Ebene z = 0, Draufsicht) ---------- */
export const v1: V3 = [2, 1, 0];
export const v2: V3 = [1, 2, 0];
export const v3: V3 = [3, 3, 0];
export const W: V3 = [4, 5, 0];
export const TRIP: V3[] = [O, v1, add(v1, v2), O]; // 1·v₁ + 1·v₂ + (−1)·v₃ = 0
export const DET = v1[0] * v2[1] - v1[1] * v2[0]; // 3
export const gapOf = (a: number) => (Math.abs(a) * Math.abs(DET)) / Math.hypot(v2[0], v2[1]); // Abstand der Geraden a·v₁ + s·v₂ zu 0
// Fußpunkt des Lots vom Ursprung auf die Gerade a·v₁ + s·v₂
export const footOf = (a: number): V3 => {
  const p = sc(v1, a);
  const s = -(p[0] * v2[0] + p[1] * v2[1]) / (v2[0] ** 2 + v2[1] ** 2);
  return add(p, sc(v2, s));
};
// zwei Wege zu w
export const PATH1: V3[] = [O, v1, add(v1, sc(v2, 2))]; // v₁, dann 2·v₂
export const PATH2: V3[] = [O, v2, add(v2, v3)]; // v₂, dann v₃

/* ---------- 3D ---------- */
export const b1: V3 = [1, 0, 1];
export const b2: V3 = [0, 1, 1];
export const cIn: V3 = [1, 1, 2]; // = b₁ + b₂ ∈ E
export const cOut: V3 = [1, 1, 0]; // ∉ E
export const h = (p: V3) => p[2] - (p[0] + p[1]); // senkrechter Abstand zu E in z-Richtung
export const TRIP3: V3[] = [O, sc(b1, -1), add(sc(b1, -1), sc(b2, -1)), O]; // −b₁ − b₂ + (1, 1, 2) = 0
// Wanderweg mit Höhenmesser: b₁, b₂ (h bleibt 0), (1, 1, 0) (h → −2), −b₁, −b₂ (h bleibt −2)
export const METER: V3[] = (() => {
  const p0 = O;
  const p1 = add(p0, b1);
  const p2 = add(p1, b2);
  const p3 = add(p2, cOut);
  const p4 = add(p3, sc(b1, -1));
  const p5 = add(p4, sc(b2, -1));
  return [p0, p1, p2, p3, p4, p5];
})();

/* ---------- Prüfungen ---------- */
check(eq(add(v1, v2), v3), 'v₃ = v₁ + v₂');
check(eq(TRIP[2], [3, 3, 0]), 'Weg 0 → (2, 1) → (3, 3)');
check(eq(add(add(sc(v1, 2), sc(v2, 2)), sc(v3, -2)), O), '2v₁ + 2v₂ − 2v₃ = 0');
check(DET === 3, 'det(v₁, v₂) = 3');
for (const a of [-1, -0.5, 0.5, 1, 2]) check(gapOf(a) > 0 && Math.abs(Math.hypot(footOf(a)[0], footOf(a)[1]) - gapOf(a)) < 1e-9, `Abstand bei a = ${a}`);
check(gapOf(0) === 0, 'bei a = 0 durch den Ursprung');
check(v1[0] * v2[1] !== v1[1] * v2[0] && v2[0] * v3[1] !== v2[1] * v3[0] && v1[0] * v3[1] !== v1[1] * v3[0], 'paarweise nicht parallel');
check(eq(PATH1[2], W) && eq(PATH2[2], W), 'w = v₁ + 2v₂ = v₂ + v₃ = (4, 5)');
check(eq(add(b1, b2), cIn) && eq(add(add(sc(b1, -1), sc(b2, -1)), cIn), O), '−b₁ − b₂ + (1, 1, 2) = 0');
check(h(b1) === 0 && h(b2) === 0 && h(cIn) === 0 && h(cOut) === -2, 'h(b₁) = h(b₂) = h(1,1,2) = 0, h(1,1,0) = −2');
check(METER.map(h).join() === '0,0,0,-2,-2,-2', 'Höhenmesser 0, 0, 0, −2, −2, −2');
for (const [a, b, g] of [[1, 2, 1], [-1, 3, 2], [0.5, 0, -1]]) check(h(add(add(sc(b1, a), sc(b2, b)), sc(cOut, g))) === -2 * g, 'h(a b₁ + b b₂ + γ c) = −2γ');
