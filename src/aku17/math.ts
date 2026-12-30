// Zahlen der Aufgabe, beim Laden nachgerechnet.
export const A = [[1, 0, 2, 1, -1], [0, 1, -1, 1, 1], [2, 1, 3, 0, 2], [-1, 1, -3, 2, 0]];
const ok = (c: boolean, w: string) => {
  if (!c) throw new Error('AKU17: ' + w);
};
const same = (a: number[], b: number[]) => a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) < 1e-9);
const lin = (a: number[], k: number, b: number[]) => a.map((v, i) => v + k * b[i] + 0);
// Gauß-Schritte genau in der Reihenfolge des Videos
export const M0 = A;
export const M1 = [A[0], A[1], lin(A[2], -2, A[0]), lin(A[3], 1, A[0])];
export const M2 = [A[0], A[1], lin(M1[2], -1, M1[1]), lin(M1[3], -1, M1[1])];
const III = M2[2].map((v) => v / -3 + 0);
export const M3 = [A[0], A[1], III, lin(M2[3], -2, III)];
export const M4 = [lin(A[0], -1, III), lin(A[1], -1, III), III, M3[3]];
ok(same(M2[2], [0, 0, 0, -3, 3]) && same(M2[3], [0, 0, 0, 2, -2]), 'Stufe 2');
ok(same(M4[0], [1, 0, 2, 0, 0]) && same(M4[1], [0, 1, -1, 0, 2]) && same(M4[2], [0, 0, 0, 1, -1]) && same(M4[3], [0, 0, 0, 0, 0]), 'reduziert');
export const K1 = [-2, 1, 1, 0, 0];
export const K2 = [0, -2, 0, 1, 1];
for (const k of [K1, K2]) ok(A.every((r) => Math.abs(r.reduce((s, v, i) => s + v * k[i], 0)) < 1e-9), 'Kern');
export const col = (j: number) => A.map((r) => r[j - 1]);
ok(same(col(3), lin(col(1).map((v) => 2 * v), -1, col(2))), 'a3 = 2a1 - a2');
ok(same(col(5), lin(col(2).map((v) => 2 * v), -1, col(4))), 'a5 = 2a2 - a4');
