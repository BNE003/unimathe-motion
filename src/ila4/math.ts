// Mathematik von LA-V4 „Eine Abbildung, zwei Brillen“. Alle Zahlen im Bild kommen von hier.
import {M2, mul, mulM, P2} from '../ima/kit2d';

const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('LA-V4 Mathe: ' + msg);
};
export const A: M2 = [
  [2, 1],
  [1, 2],
];
export const Tm: M2 = [
  [1, 1],
  [1, -1],
];
export const Tinv: M2 = [
  [0.5, 0.5],
  [0.5, -0.5],
];
export const Dg: M2 = [
  [3, 0],
  [0, 1],
];
export const P: P2 = [3, 1]; // B-Koordinaten (2, 1)
export const AP: P2 = [7, 5]; // B-Koordinaten (6, 1)
const same = (X: M2, Y: M2) => X.flat().every((v, i) => Math.abs(v - Y.flat()[i]) < 1e-12);
check(same(mulM(Tinv, mulM(A, Tm)), Dg), 'T⁻¹AT = diag(3, 1)');
check(mul(A, [1, 1]).join() === '3,3' && mul(A, [1, -1]).join() === '1,-1', 'A b₁ = 3b₁, A b₂ = b₂');
check(mul(Tm, [2, 1]).join() === P.join() && mul(A, P).join() === AP.join() && mul(Tinv, AP).join() === '6,1', 'Beispiel (2, 1)_B → (6, 1)_B');
