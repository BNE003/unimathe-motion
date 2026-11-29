// Mathematik von EW-V2 „Wo A − λI zusammenklappt“. Alle Zahlen im Bild kommen von hier.
import {det, M2, mul, P2} from '../ima/kit2d';

const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('EW-V2 Mathe: ' + msg);
};
export const A: M2 = [
  [2, 1],
  [1, 2],
];
export const shifted = (l: number): M2 => [
  [A[0][0] - l, A[0][1]],
  [A[1][0], A[1][1] - l],
];
export const chi = (l: number) => l * l - 4 * l + 3;
const eq = (x: number, y: number) => Math.abs(x - y) < 1e-12;
for (const l of [0, 0.5, 1, 1.7, 2, 3, 4]) check(eq(det(shifted(l)), chi(l)), `det(A − ${l}I) = χ(${l})`);
check([0, 1, 2, 3, 4].map(chi).join() === '3,0,-1,0,3', 'Werte 3, 0, −1, 0, 3');
const z = (p: P2) => eq(p[0], 0) && eq(p[1], 0);
check(z(mul(shifted(1), [-1, 1])), '(A − I)(−1, 1) = 0');
check(z(mul(shifted(3), [1, 1])), '(A − 3I)(1, 1) = 0');
const S = shifted(2);
check(S[0][0] === 0 && S[0][1] === 1 && S[1][0] === 1 && S[1][1] === 0, 'A − 2I ist die Spiegelung an y = x');
// Bild der Eigenrichtungen: (A − λI)(1, 1) = (3 − λ)(1, 1), (A − λI)(−1, 1) = (1 − λ)(−1, 1)
for (const l of [0, 0.7, 2.5]) {
  const a = mul(shifted(l), [1, 1]);
  const b = mul(shifted(l), [-1, 1]);
  check(eq(a[0], 3 - l) && eq(a[1], 3 - l) && eq(b[0], l - 1) && eq(b[1], 1 - l), 'Bilder der Eigenrichtungen');
}
