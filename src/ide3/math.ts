// Mathematik von DE-V3 „Ein Spat wird zum Quader“. Alle Zahlen im Bild kommen von hier.
import {V3} from '../ds/canvas3d/camera';

const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('DE-V3 Mathe: ' + msg);
};
export const det3 = (a: V3, b: V3, c: V3) => a[0] * (b[1] * c[2] - b[2] * c[1]) - b[0] * (a[1] * c[2] - a[2] * c[1]) + c[0] * (a[1] * b[2] - a[2] * b[1]);
const sub = (a: V3, b: V3, k: number): V3 => [a[0] - k * b[0], a[1] - k * b[1], a[2] - k * b[2]];
export const C1: V3 = [2, 1, 1];
export const C2: V3 = [1, 2, 1];
export const C3: V3 = [1, 1, 2];
export const C2a = sub(C2, C1, 0.5); // (0, 3/2, 1/2)
export const C3a = sub(C3, C1, 0.5); // (0, 1/2, 3/2)
export const C3b = sub(C3a, C2a, 1 / 3); // (0, 0, 4/3)
export const C2b = sub(C2a, C3b, 3 / 8); // (0, 3/2, 0)
export const C1a = sub(C1, C2b, 2 / 3); // (2, 0, 1)
export const C1b = sub(C1a, C3b, 3 / 4); // (2, 0, 0)
const eq = (x: number, y: number) => Math.abs(x - y) < 1e-12;
const veq = (a: V3, b: V3) => a.every((v, i) => eq(v, b[i]));
check(eq(det3(C1, C2, C3), 4), 'det = 4');
check(veq(C2a, [0, 1.5, 0.5]) && veq(C3a, [0, 0.5, 1.5]) && veq(C3b, [0, 0, 4 / 3]), 'erste Scherungen');
check(veq(C2b, [0, 1.5, 0]) && veq(C1a, [2, 0, 1]) && veq(C1b, [2, 0, 0]), 'auf die Achsen');
for (const [a, b, c] of [[C1, C2a, C3a], [C1, C2a, C3b], [C1, C2b, C3b], [C1a, C2b, C3b], [C1b, C2b, C3b]] as V3[][]) check(eq(det3(a, b, c), 4), 'Scherung erhält das Volumen');
check(eq(2 * 1.5 * (4 / 3), 4), '2 · 3/2 · 4/3 = 4');
