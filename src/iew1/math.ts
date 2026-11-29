// Mathematik von EW-V1 „Die Suche nach der Richtung“. Alle Zahlen im Bild kommen von hier.
import {M2, mul, P2} from '../ima/kit2d';

const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('EW-V1 Mathe: ' + msg);
};
export const A: M2 = [
  [2, 1],
  [1, 2],
];
export const R90: M2 = [
  [0, -1],
  [1, 0],
];
export const dirOf = (th: number): P2 => [Math.cos(th), Math.sin(th)];
// Winkel von v nach Mv (vorzeichenbehaftet, Bogenmaß)
export const turn = (M: M2, th: number) => {
  const v = dirOf(th);
  const w = mul(M, v);
  return Math.atan2(v[0] * w[1] - v[1] * w[0], v[0] * w[0] + v[1] * w[1]);
};
const eq = (x: number, y: number) => Math.abs(x - y) < 1e-9;
const D = Math.PI / 180;
for (const a of [45, 135, 225, 315]) check(eq(turn(A, a * D), 0), `bei ${a}° zeigt Av wie v`);
check(eq(Math.hypot(...mul(A, dirOf(45 * D))), 3), '|A v| = 3 auf (1, 1)');
check(eq(Math.hypot(...mul(A, dirOf(135 * D))), 1), '|A v| = 1 auf (−1, 1)');
check(eq((Math.atan2(1, 2) * 180) / Math.PI, 26.56505117707799), 'A e₁ liegt bei 26,6°');
for (const a of [0, 30, 77, 200]) check(eq(turn(R90, a * D), Math.PI / 2), 'Drehung: immer 90°');
