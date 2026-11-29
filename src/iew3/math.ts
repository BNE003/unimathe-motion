// Mathematik von EW-V3 „Doppelt heißt nicht immer zwei“. Alle Zahlen im Bild kommen von hier.
import {V3} from '../ds/canvas3d/camera';
import {M2, mul, P2} from '../ima/kit2d';

const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('EW-V3 Mathe: ' + msg);
};
export type M3 = [V3, V3, V3]; // Zeilen
export const B: M3 = [
  [4, 0, 1],
  [2, 3, 2],
  [1, 0, 4],
];
export const I3: M3 = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];
export const mul3 = (M: M3, v: V3): V3 => [0, 1, 2].map((i) => M[i][0] * v[0] + M[i][1] * v[1] + M[i][2] * v[2]) as V3;
export const lerp3 = (A: M3, C: M3, k: number): M3 => A.map((r, i) => r.map((x, j) => x + (C[i][j] - x) * k)) as M3;
const det3 = (M: M3) =>
  M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
export const V5: V3 = [1, 2, 1];
export const P1: V3 = [0, 1, 0];
export const P2v: V3 = [-1, 0, 1];
export const E1: V3 = [1, 0, 0];
const veq = (a: V3, b: V3) => a.every((x, i) => Math.abs(x - b[i]) < 1e-12);
check(veq(mul3(B, V5), [5, 10, 5]), 'B(1, 2, 1) = 5 (1, 2, 1)');
check(veq(mul3(B, P1), [0, 3, 0]), 'B(0, 1, 0) = 3 (0, 1, 0)');
check(veq(mul3(B, P2v), [-3, 0, 3]), 'B(−1, 0, 1) = 3 (−1, 0, 1)');
check(veq(mul3(B, E1), [4, 2, 1]), 'B e₁ = (4, 2, 1)');
check(4 + 1 !== 0, '(4, 2, 1) liegt nicht in x + z = 0');
const chiB = (l: number) => det3(lerp3(B, [[4 - l, 0, 1], [2, 3 - l, 2], [1, 0, 4 - l]], 1));
for (const l of [-1, 0, 2, 3, 4.5, 5, 7]) check(Math.abs(chiB(l) - (3 - l) ** 2 * (5 - l)) < 1e-9, `χ_B(${l}) = (3 − λ)²(5 − λ)`);
check(B[0][0] + B[1][1] + B[2][2] === 3 + 3 + 5 && det3(B) === 45, 'Spur 11, det 45');
// Scherung und Einheitsmatrix
export const C: M2 = [
  [1, 1],
  [0, 1],
];
const turn = (M: M2, p: P2) => {
  const w = mul(M, p);
  return p[0] * w[1] - p[1] * w[0];
};
check(Math.abs(turn(C, [1, 0])) < 1e-12, 'C lässt die x-Achse liegen');
for (const a of [30, 90, 135, 250]) {
  const r = (a * Math.PI) / 180;
  check(Math.abs(turn(C, [Math.cos(r), Math.sin(r)])) > 0.1, 'C kippt jede andere Richtung');
}
