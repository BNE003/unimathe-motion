// Zahlen der Aufgabe, beim Laden nachgerechnet.
type Row = number[];
const eq = (a: number[], b: number[], w: string) => {
  if (a.length !== b.length || a.some((v, i) => Math.abs(v - b[i]) > 1e-9)) throw new Error('AGP: ' + w);
};
const comb = (r: Row, k: number, s: Row) => r.map((v, i) => v + k * s[i]);
const dot = (r: Row, v: number[]) => r[0] * v[0] + r[1] * v[1] + r[2] * v[2];
for (const [a, b] of [[4, 3], [4, 5], [5, 5], [-1, 3], [7.5, -2]]) {
  const M = [[1, -1, 2, 1], [2, -1, 7, 4], [-1, 3, a, b]];
  const II = comb(M[1], -2, M[0]);
  const III = comb(M[2], 1, M[0]);
  eq(II, [0, 1, 3, 2], 'II');
  eq(III, [0, 2, a + 2, b + 1], 'III');
  eq(comb(III, -2, II), [0, 0, a - 4, b - 3], 'III zweiter Schritt');
}
export const STUETZ = [3, 2, 0];
export const RICHT = [-5, -3, 1];
const G = [[1, -1, 2], [2, -1, 7], [-1, 3, 4]];
eq(G.map((r) => dot(r, STUETZ)), [1, 4, 3], 'Stützvektor');
eq(G.map((r) => dot(r, RICHT)), [0, 0, 0], 'Richtungsvektor');
// b = 3 allein ist kein Sonderfall
export const zOf = (a: number, b: number) => (b - 3) / (a - 4);
eq([zOf(5, 5), zOf(7, 3)], [2, 0], 'z');
