// Mathematik von EW-V4 „Übersetzen, strecken, zurück“. Alle Zahlen im Bild kommen von hier.
import {M2, mul, mulM, P2} from '../ima/kit2d';

const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('EW-V4 Mathe: ' + msg);
};
export const A: M2 = [
  [2, 1],
  [1, 2],
];
export const P: M2 = [
  [1, -1],
  [1, 1],
];
export const Pinv: M2 = [
  [0.5, 0.5],
  [-0.5, 0.5],
];
// A^s (1, 0) über die Eigenanteile: ½·3^s (1, 1) und −½ (−1, 1)
export const c1 = (s: number): P2 => [0.5 * 3 ** s, 0.5 * 3 ** s];
export const c2: P2 = [0.5, -0.5];
export const res = (s: number): P2 => [c1(s)[0] + c2[0], c1(s)[1] + c2[1]];
const eq = (a: P2, b: P2) => Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9;
const I = mulM(P, Pinv);
check(I[0][0] === 1 && I[0][1] === 0 && I[1][0] === 0 && I[1][1] === 1, 'P · P⁻¹ = I');
check(eq(mul(Pinv, [1, 0]), [0.5, -0.5]), 'Eigenkoordinaten von (1, 0) sind (½, −½)');
let v: P2 = [1, 0];
for (let k = 1; k <= 10; k++) {
  v = mul(A, v);
  check(eq(v, res(k)), `A^${k}(1, 0) über die Eigenanteile`);
  check(eq(v, [(3 ** k + 1) / 2, (3 ** k - 1) / 2]), `A^${k}(1, 0) = ½(3^k + 1, 3^k − 1)`);
}
check(eq(res(1), [2, 1]) && eq(res(2), [5, 4]) && eq(res(3), [14, 13]) && eq(res(10), [29525, 29524]), '(2, 1), (5, 4), (14, 13), (29525, 29524)');
check(eq(mul(A, [1, 1]), [3, 3]) && eq(mul(A, [-1, 1]), [-1, 1]), 'Eigenvektoren');
