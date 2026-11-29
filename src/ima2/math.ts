// Mathematik von MA-V2 „Zwei Abbildungen, eine Matrix“. Alle Zahlen im Bild kommen von hier.
import {M2, mul, mulM, P2} from '../ima/kit2d';

const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('MA-V2 Mathe: ' + msg);
};
const same = (A: M2, B: M2) => A.flat().every((v, i) => Math.abs(v - B.flat()[i]) < 1e-12);

export const D: M2 = [
  [2, 0],
  [0, 1],
];
export const R: M2 = [
  [0, -1],
  [1, 0],
];
export const N: M2 = [
  [0, 1],
  [0, 0],
];
export const Z: M2 = [
  [0, 0],
  [0, 0],
];
export const RD = mulM(R, D);
export const DR = mulM(D, R);
export const P0: P2 = [1, 1];
export const P1 = mul(D, P0); // (2, 1)
export const P2_ = mul(R, P1); // (−1, 2)

check(same(RD, [[0, -1], [2, 0]]), 'RD = (0 −1; 2 0)');
check(same(DR, [[0, -2], [1, 0]]), 'DR = (0 −2; 1 0)');
check(P1.join() === '2,1' && P2_.join() === '-1,2' && mul(RD, P0).join() === '-1,2', 'Probe (1, 1) → (2, 1) → (−1, 2)');
check(R[1][0] * D[0][0] + R[1][1] * D[1][0] === 2 && RD[1][0] === 2, '(RD)₂₁ = 1·2 + 0·0 = 2');
check(same(mulM(N, N), Z), 'N² = 0');
check(mul(N, [1, 0]).join() === '0,0' && mul(N, [0, 1]).join() === '1,0', 'N: e₁ → 0, e₂ → e₁');
