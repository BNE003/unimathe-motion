// Mathematik der Demo, mit Prüfungen beim Laden.
import {M3, mulM3} from '../ds/canvas3d/mesh';
import {V3} from '../ds/canvas3d/camera';

// 2D: A = (2 1; 1 2), als 3×3 in die Ebene z = 0 eingebettet (z bleibt fest)
export const A3: M3 = [
  [2, 1, 0],
  [1, 2, 0],
  [0, 0, 1],
];
// 3D: B = (2 1 0; 1 2 0; 0 0 2) – symmetrisch, positiv definit, Eigenwerte 3, 1, 2
export const B: M3 = [
  [2, 1, 0],
  [1, 2, 0],
  [0, 0, 2],
];

const s = Math.SQRT1_2;
export const N1: V3 = [s, s, 0]; // λ = 3
export const N2: V3 = [s, -s, 0]; // λ = 1
export const N3: V3 = [0, 0, 1]; // λ = 2
export const EIG = [
  {n: N1, lam: 3},
  {n: N2, lam: 1},
  {n: N3, lam: 2},
] as const;

// Fächer in 2D: 16 Einheitsvektoren im Abstand 22,5°; Eigenrichtungen bei 45°, 135°, 225°, 315°
// 1 = Richtung (1,1) (Gelb, λ = 3), 2 = Richtung (1,−1) (Mint, λ = 1)
export const FAN2: {d: V3; eig: 0 | 1 | 2}[] = Array.from({length: 16}, (_, i) => {
  const a = (i * Math.PI) / 8;
  const eig = i === 2 || i === 10 ? 1 : i === 6 || i === 14 ? 2 : 0;
  return {d: [Math.cos(a), Math.sin(a), 0] as V3, eig: eig as 0 | 1 | 2};
});

// Fächer in 3D: 6 Eigenrichtungen + 8 allgemeine Richtungen
const nrm = (p: V3): V3 => {
  const l = Math.hypot(...p);
  return [p[0] / l, p[1] / l, p[2] / l];
};
export const FAN3: {d: V3; eig: 0 | 1 | 2 | 3}[] = [
  {d: N1, eig: 1},
  {d: [-s, -s, 0], eig: 1},
  {d: N2, eig: 2},
  {d: [-s, s, 0], eig: 2},
  {d: N3, eig: 3},
  {d: [0, 0, -1], eig: 3},
  ...([
    [1, 0, 0.9],
    [-1, 0.35, 0.75],
    [0.25, -1, 0.6],
    [-0.6, -0.75, -0.45],
    [0.75, 0.15, -0.7],
    [-0.9, 0.55, -0.25],
    [0.05, 0.95, 0.5],
    [0.95, -0.35, 0.3],
  ] as V3[]).map((p) => ({d: nrm(p), eig: 0 as const})),
];

/* ---------- Prüfungen ---------- */
const near = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 1e-9;
for (const {n, lam} of EIG) {
  if (!near(mulM3(B, n), [lam * n[0], lam * n[1], lam * n[2]])) throw new Error(`B·v ≠ ${lam}·v`);
}
// A eingebettet: (1,1) → 3·(1,1), (1,−1) → 1·(1,−1)
if (!near(mulM3(A3, [1, 1, 0]), [3, 3, 0]) || !near(mulM3(A3, [1, -1, 0]), [1, -1, 0])) throw new Error('A-Eigenvektoren falsch');
// B ist symmetrisch → Bild der Einheitskugel hat Halbachsen λᵢ entlang nᵢ (Eigenvektoren orthonormal)
for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (B[i][j] !== B[j][i]) throw new Error('B nicht symmetrisch');
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
if (Math.abs(dot(N1, N2)) > 1e-12 || Math.abs(dot(N1, N3)) > 1e-12 || Math.abs(dot(N2, N3)) > 1e-12) throw new Error('nicht orthogonal');
// Allgemeine Richtungen im Fächer dürfen keine Eigenrichtung sein (sonst „bleiben“ sie)
for (const f of FAN3.filter((f) => f.eig === 0)) {
  const b = nrm(mulM3(B, f.d));
  if (dot(b, f.d) > 0.995) throw new Error('Fächer-Richtung zu nah an Eigenrichtung');
}
