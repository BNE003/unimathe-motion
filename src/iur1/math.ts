// Mathematik von UR-V1 „Das Leck“. Alle Zahlen im Bild kommen von hier.
import {V3} from '../ds/canvas3d/camera';

const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('UR-V1 Mathe: ' + msg);
};
export const add = (a: V3, b: V3, k = 1): V3 => [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]];
const eq = (a: V3, b: V3) => a.every((v, i) => Math.abs(v - b[i]) < 1e-9);

// Bilanz mit Leck d: z = x + y − d
export const height = (d: number) => (x: number, y: number) => x + y - d;
export const aOf = (d: number): V3 => [2, 3, 5 - d];
export const bOf = (d: number): V3 => [4, 1, 5 - d];
export const sumOf = (d: number): V3 => add(aOf(d), bOf(d));
export const overSum = (d: number): V3 => [6, 4, 10 - d]; // Punkt der Ebene über (6, 4)
export const DIFF: V3 = [2, -2, 0];
// Pfeile aus der dichten Ebene E, die am Ende zur Messung dazukommen
export const US: V3[] = [[2, -2, 0], [2, 1, 3], [-2, 1, -1], [-1, -2, -3]];

for (let d = 0; d <= 1; d += 0.1) {
  const h = height(d);
  for (const p of [aOf(d), bOf(d), overSum(d)]) check(Math.abs(h(p[0], p[1]) - p[2]) < 1e-9, 'liegt auf der Leckebene');
  check(Math.abs(overSum(d)[2] - sumOf(d)[2] - d) < 1e-9, 'Summe liegt um d unter der Ebene');
  check(eq(add(bOf(d), aOf(d), -1), DIFF), 'Differenz hängt nicht von d ab');
  for (const u of US) {
    const q = add(aOf(d), u);
    check(Math.abs(h(q[0], q[1]) - q[2]) < 1e-9, 'Messung plus E liegt auf der Leckebene');
  }
}
for (const u of US) check(u[0] + u[1] === u[2], 'Pfeil liegt in E');
check(eq(sumOf(0), [6, 4, 10]) && eq(sumOf(1), [6, 4, 8]) && overSum(1)[2] === 9, 'Zahlen aus dem Plan');
