// Mathematik von MA-V1 „Zwei Bilder einer Gleichung“. Alle Zahlen im Bild kommen von hier.
import {M2, mul, P2} from '../ima/kit2d';

const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('MA-V1 Mathe: ' + msg);
};
const eq = (a: number, b: number) => Math.abs(a - b) < 1e-9;

export const A: M2 = [
  [2, 1],
  [1, 3],
];
export const A1: P2 = [2, 1]; // erste Spalte
export const A2: P2 = [1, 3]; // zweite Spalte
export const B: P2 = [5, 7];
export const X0: P2 = [1, 1]; // Probierpunkt
export const X1: P2 = [2, 1]; // Zwischenpunkt (auf Gerade I)
export const SOL: P2 = [8 / 5, 9 / 5]; // Lösung (1,6; 1,8)
// Gerade I: 2x₁ + x₂ = 5, Gerade II: x₁ + 3x₂ = 7 (je zwei Punkte weit außerhalb des Fensters)
export const LINE1: [P2, P2] = [
  [-1, 7],
  [4, -3],
];
export const LINE2: [P2, P2] = [
  [-5, 4],
  [10, -1],
];

const ax0 = mul(A, X0);
const ax1 = mul(A, X1);
const axS = mul(A, SOL);
check(ax0[0] === 3 && ax0[1] === 4, 'A(1, 1) = (3, 4)');
check(ax1[0] === 5 && ax1[1] === 5 && 2 * X1[0] + X1[1] === 5, 'A(2, 1) = (5, 5), (2, 1) auf Gerade I');
check(eq(axS[0], 5) && eq(axS[1], 7), 'A·(8/5, 9/5) = (5, 7)');
check(eq(2 * SOL[0] + SOL[1], 5) && eq(SOL[0] + 3 * SOL[1], 7), 'Schnittpunkt der Geraden');
for (const p of LINE1) check(2 * p[0] + p[1] === 5, 'Gerade I');
for (const p of LINE2) check(p[0] + 3 * p[1] === 7, 'Gerade II');
check(A1[0] * A2[1] - A1[1] * A2[0] !== 0, 'Spalten nicht parallel');
