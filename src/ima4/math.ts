// Mathematik von MA-V4 „Rückwärts durch die Abbildung“. Alle Zahlen im Bild kommen von hier.
import {det, I2, lerpM, M2, mul, mulM, P2} from '../ima/kit2d';

const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('MA-V4 Mathe: ' + msg);
};
const eq = (a: number, b: number) => Math.abs(a - b) < 1e-9;

export const A: M2 = [
  [2, 1],
  [1, 3],
];
export const AINV: M2 = [
  [3 / 5, -1 / 5],
  [-1 / 5, 2 / 5],
];
export const B: P2 = [5, 7];
export const SOL: P2 = [8 / 5, 9 / 5];
export const Q: M2 = [
  [1, 2],
  [2, 4],
];
export const BQ: P2 = [2, 4]; // auf der Bildgeraden
export const BOFF: P2 = [5, 7]; // neben der Bildgeraden
export const PRE: P2[] = [
  [2, 0],
  [0, 1],
];
// Lösungsgerade von Qx = (2, 4): (2, 0) + s·(−2, 1)
export const preLine = (s: number): P2 => [2 - 2 * s, s];

const prod = mulM(A, AINV);
check(eq(prod[0][0], 1) && eq(prod[1][1], 1) && eq(prod[0][1], 0) && eq(prod[1][0], 0), 'A·A⁻¹ = I');
const x = mul(AINV, B);
check(eq(x[0], SOL[0]) && eq(x[1], SOL[1]), 'A⁻¹b = (8/5, 9/5)');
check(eq(det(A), 5), 'det A = 5');
for (let s = 0; s <= 1.0001; s += 0.05) check(det(lerpM(I2, A, s)) > 0, 'Weg I → A ohne Durchschlagen');
for (let s = 0; s < 0.999; s += 0.05) check(det(lerpM(I2, Q, s)) > 0, 'Weg I → Q klappt erst am Ende zusammen');
check(det(Q) === 0, 'Q singulär');
for (const p of PRE) check(mul(Q, p).join() === BQ.join(), 'Q(2, 0) = Q(0, 1) = (2, 4)');
for (let s = -2; s <= 2; s += 0.5) check(mul(Q, preLine(s)).join() === BQ.join(), 'Lösungsgerade');
check(BOFF[1] !== 2 * BOFF[0], '(5, 7) liegt nicht auf span((1, 2))');
void I2;
