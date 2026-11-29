// Mathematik von DE-V2 „Drei Regeln für eine Fläche“. Alle Zahlen im Bild kommen von hier.
import {P2} from '../ima/kit2d';

const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('DE-V2 Mathe: ' + msg);
};
export const det2 = (a: P2, b: P2) => a[0] * b[1] - a[1] * b[0];
export const A0: P2 = [3, 1];
export const B0: P2 = [1, 2];
export const B1: P2 = [B0[0] - A0[0] / 3, B0[1] - A0[1] / 3]; // (0, 5/3)
export const A1: P2 = [A0[0] - (3 / 5) * B1[0], A0[1] - (3 / 5) * B1[1]]; // (3, 0)
const eq = (x: number, y: number) => Math.abs(x - y) < 1e-12;
check(det2(A0, B0) === 5, 'det = 5');
check(eq(B1[0], 0) && eq(B1[1], 5 / 3), 'b − a/3 = (0, 5/3)');
check(eq(A1[0], 3) && eq(A1[1], 0), 'a − (3/5) b′ = (3, 0)');
check(eq(det2(A0, B1), 5) && eq(det2(A1, B1), 5) && eq(3 * (5 / 3), 5), 'Scherungen ändern die Fläche nicht, 3 · 5/3 = 5');
check(det2([1, 0], [0, 1]) === 1 && det2([2, 0], [0, 1]) === 2 && det2([2, 0], [1.5, 1]) === 2 && det2([0, 1], [2, 0]) === -2, 'Regeln');
