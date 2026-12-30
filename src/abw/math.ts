// Zahlen der Aufgabe, beim Laden nachgerechnet.
import {V3} from '../ds/canvas3d/camera';
export type P2 = [number, number];
export const f = ([x, y, z]: V3): P2 => [x + 2 * y - z, 2 * x + y + z];
export const B: V3[] = [[1, 1, 0], [0, 1, 1], [1, 0, 1]];
export const C: P2[] = [[1, 1], [1, 2]];
export const M = [[3, 0, -3], [0, 1, 3]];
export const KV: V3 = [1, -1, -1];
export const LAM: V3 = [1, -3, 1];
export const comb3 = (l: number[], b: V3[]): V3 => [0, 1, 2].map((i) => l.reduce((s, v, j) => s + v * b[j][i], 0)) as V3;
export const comb2 = (l: number[], c: P2[]): P2 => [0, 1].map((i) => l.reduce((s, v, j) => s + v * c[j][i], 0)) as P2;
export const mulM = (l: number[]): P2 => M.map((r) => r.reduce((s, v, j) => s + v * l[j], 0)) as P2;
const eq = (a: number[], b: number[], w: string) => {
  if (a.length !== b.length || a.some((v, i) => Math.abs(v - b[i]) > 1e-9)) throw new Error('ABW: ' + w);
};
eq(f(B[0]), [3, 3], 'f(b1)');
eq(f(B[1]), [1, 2], 'f(b2)');
eq(f(B[2]), [0, 3], 'f(b3)');
const SI = [[2, -1], [-1, 1]];
B.forEach((b, j) => {
  const w = f(b);
  eq(SI.map((r) => r[0] * w[0] + r[1] * w[1]), [M[0][j], M[1][j]], 'Spalte ' + (j + 1));
  eq(comb2([M[0][j], M[1][j]], C), w, 'Probe ' + (j + 1));
});
eq(mulM([1, 3, 1]), [0, 6], 'b) Koordinaten');
eq(comb2([0, 6], C), [6, 12], 'b) Vektor');
eq(f(comb3([1, 3, 1], B)), [6, 12], 'b) Probe');
eq(mulM(LAM), [0, 0], 'c) Koordinaten');
eq(comb3(LAM, B), [2, -2, -2], 'c) Vektor');
eq(f(KV), [0, 0], 'c) Kern');
export const C1: P2 = f([1, 0, 0]);
export const C2: P2 = f([0, 1, 0]);
eq(C1, [1, 2], 'c1 Strich');
eq(C2, [2, 1], 'c2 Strich');
if (C1[0] * C2[1] - C1[1] * C2[0] === 0) throw new Error('ABW: C abhängig');
