// Zahlen der Aufgabe, beim Laden nachgerechnet. Das Bild benutzt die Koordinaten bezüglich der Basis (u1, u2, w2) von U + W.
import {V3} from '../ds/canvas3d/camera';
type V4 = [number, number, number, number];
export const U1: V4 = [1, 0, 1, 0];
export const U2: V4 = [0, 1, 0, 1];
export const W1: V4 = [1, 1, 1, 1];
export const W2: V4 = [0, 0, 1, 1];
export const V: V4 = [1, 2, 3, 4];
const comb = (cs: number[], vs: V4[]) => [0, 1, 2, 3].map((i) => cs.reduce((s, c, k) => s + c * vs[k][i], 0));
const eq = (a: number[], b: number[], w: string) => {
  if (a.some((v, i) => Math.abs(v - b[i]) > 1e-9)) throw new Error('ABS: ' + w);
};
const rank = (rows: number[][]) => {
  const m = rows.map((r) => [...r]);
  let r = 0;
  for (let c = 0; c < 4 && r < m.length; c++) {
    const p = m.findIndex((row, i) => i >= r && Math.abs(row[c]) > 1e-9);
    if (p < 0) continue;
    [m[r], m[p]] = [m[p], m[r]];
    for (let i = r + 1; i < m.length; i++) {
      const f = m[i][c] / m[r][c];
      m[i] = m[i].map((v, j) => v - f * m[r][j]);
    }
    r++;
  }
  return r;
};
eq([rank([U1, U2]), rank([W1, W2]), rank([U1, U2, W1, W2]), rank([U1, U2, W2])], [2, 2, 3, 3], 'Dimensionen');
eq(comb([1, 1], [U1, U2]), W1, 'w1 = u1 + u2');
eq(comb([1, 2, 2], [U1, U2, W2]), V, 'v');
eq(comb([1, 2], [U1, U2]), [1, 2, 1, 2], 'Anteil U');
eq(comb([2], [W2]), [0, 0, 2, 2], 'Anteil W');
eq(comb([0, 1], [U1, U2]), [0, 1, 0, 1], 'zweiter Anteil U');
eq(comb([1, 2], [W1, W2]), [1, 1, 3, 3], 'zweiter Anteil W');
eq([0 + 1, 1 + 1, 0 + 3, 1 + 3], V, 'zweite Zerlegung');
// Koordinaten bezüglich (u1, u2, w2)
export const K: Record<'u1' | 'u2' | 'w1' | 'w2' | 'v' | 'vu' | 'vu2', V3> = {u1: [1, 0, 0], u2: [0, 1, 0], w1: [1, 1, 0], w2: [0, 0, 1], v: [1, 2, 2], vu: [1, 2, 0], vu2: [0, 1, 0]};
