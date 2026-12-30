// Zahlen der Aufgabe, beim Laden nachgerechnet.
import {V3} from '../ds/canvas3d/camera';
export const A = [[3, -1, 1], [2, 0, 2], [-2, 2, 0]];
export const V1: V3 = [1, 1, 0];
export const V2: V3 = [-1, 0, 1];
export const V3_: V3 = [1, 2, -2];
export const mul = (m: number[][], v: V3) => m.map((r) => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]) as V3;
const det = (m: number[][]) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
const eq = (a: number[], b: number[], w: string) => {
  if (a.some((v, i) => Math.abs(v - b[i]) > 1e-9)) throw new Error('EW31: ' + w);
};
eq(mul(A, V3_), V3_.map((v) => -v), 'Av = -v');
eq(mul(A, V1), V1.map((v) => 2 * v), 'v1');
eq(mul(A, V2), V2.map((v) => 2 * v), 'v2');
for (const l of [-3, 0, 1, 2.5, 7]) {
  const m = A.map((r, i) => r.map((v, j) => v - (i === j ? l : 0)));
  const chi = -((l - 2) ** 2) * (l + 1);
  eq([det(m)], [chi], 'Polynom');
  eq([(2 - l) * det([m[0], m[1], [0, 1, 1]])], [chi], 'Faktor');
  eq([(3 - l) * (-l - 2) - 2 * (-1 - 1)], [l * l - l - 2], 'Entwicklung');
}
if (det([V1, V2, V3_]) === 0) throw new Error('EW31: abhängig');
