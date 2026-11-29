// Mathematik von DE-V4 „Flächenfaktoren multiplizieren sich“. Alle Zahlen im Bild kommen von hier.
import {det, M2, mulM} from '../ima/kit2d';

const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('DE-V4 Mathe: ' + msg);
};
export const B: M2 = [
  [1, 0],
  [1, 3],
];
export const A: M2 = [
  [2, 0],
  [0, 1],
];
export const AB = mulM(A, B);
export const AINV: M2 = [
  [0.5, 0],
  [0, 1],
];
export const TWO: M2 = [
  [2, 0],
  [0, 2],
];
check(det(B) === 3 && det(A) === 2 && det(AB) === 6 && AB.flat().join() === '2,0,1,3', 'det B = 3, det A = 2, AB = (2 0; 1 3), det AB = 6');
check(det(AINV) === 0.5 && mulM(A, AINV).flat().join() === '1,0,0,1', 'A⁻¹, det = 1/2');
check(det(TWO) === 4, 'det(2I) = 4');
const sum: M2 = [
  [A[0][0] + B[0][0], A[0][1] + B[0][1]],
  [A[1][0] + B[1][0], A[1][1] + B[1][1]],
];
check(det(sum) !== det(A) + det(B), 'det(A + B) ≠ det A + det B');
