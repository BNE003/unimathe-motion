// Zahlen der Aufgabe, beim Laden nachgerechnet.
import {V3} from '../ds/canvas3d/camera';
export const A = [[0, 2, 1], [1, 1, 1], [2, 4, 1]];
export const V1: V3 = [-2, 1, 0];
export const V2: V3 = [-1, 0, 1];
export const V3_: V3 = [1, 1, 2];
const mul = (m: number[][], v: number[]) => m.map((r) => r.reduce((s, a, i) => s + a * v[i], 0));
const det = (m: number[][]) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
const eq = (a: number[], b: number[], w: string) => {
  if (a.length !== b.length || a.some((v, i) => Math.abs(v - b[i]) > 1e-9)) throw new Error('ADG: ' + w);
};
const shift = (l: number) => A.map((r, i) => r.map((v, j) => v - (i === j ? l : 0)));
for (const l of [-3, 0, 1, 2.5, 7]) {
  const m = shift(l);
  const chi = (1 + l) ** 2 * (4 - l);
  eq([det(m)], [chi], 'Polynom');
  eq(m[2].map((v, i) => v - 2 * m[0][i]), [2 + 2 * l, 0, -1 - l], 'Zeile III − 2·I');
  eq([(1 + l) * det([m[0], m[1], [2, 0, -1]])], [chi], 'Faktor');
  eq([2 * (2 - (1 - l))], [2 + 2 * l], 'erster Teil');
  eq([-1 * (-l * (1 - l) - 2)], [l - l * l + 2], 'zweiter Teil');
  eq([2 + 2 * l + l - l * l + 2], [(1 + l) * (4 - l)], 'zerfällt');
}
eq(shift(-1).flat(), [1, 2, 1, 1, 2, 1, 2, 4, 2], 'A + E');
eq(shift(4).flat(), [-4, 2, 1, 1, -3, 1, 2, 4, -3], 'A − 4E');
eq(shift(4)[0].map((v, i) => v - shift(4)[1][i]), [-5, 5, 0], 'I − II');
eq(mul(A, V1), [2, -1, 0], 'A v1');
eq(mul(A, V2), [1, 0, -1], 'A v2');
eq(mul(A, V3_), [4, 4, 8], 'A v3');
eq(mul(A, V1), V1.map((v) => -v), 'λ1');
eq(mul(A, V2), V2.map((v) => -v), 'λ2');
eq(mul(A, V3_), V3_.map((v) => 4 * v), 'λ3');
if (det([V1, V2, V3_]) === 0) throw new Error('ADG: abhängig');
