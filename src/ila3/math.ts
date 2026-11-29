// Mathematik von LA-V3 „Was verschwindet, was ankommt“. Alle Zahlen im Bild kommen von hier.
import {V3} from '../ds/canvas3d/camera';

const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('LA-V3 Mathe: ' + msg);
};
export const fA = (p: V3): [number, number] => [p[0] + 2 * p[1], p[1] - p[2]];
export const KER: V3 = [-2, 1, 1];
export const IMG: [number, number][] = [fA([1, 0, 0]), fA([0, 1, 0]), fA([0, 0, 1])];
export const LAT: V3[] = [];
for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) LAT.push([x, y, z]);
export const FIBER: V3 = [1, 0, 0]; // Parallele zum Kern durch diesen Punkt

check(fA(KER).join() === '0,0', 'f(−2, 1, 1) = (0, 0)');
check(IMG.map((p) => p.join()).join(' ') === '1,0 2,1 0,-1', 'Bilder der Einheitsvektoren');
check(IMG[0][0] * IMG[2][1] - IMG[0][1] * IMG[2][0] !== 0, 'f(e₁), f(e₃) unabhängig → Bild = ℝ²');
for (const s of [-1, -0.5, 0.5, 1]) {
  const q: V3 = [FIBER[0] + s * KER[0], FIBER[1] + s * KER[1], FIBER[2] + s * KER[2]];
  check(fA(q).join() === fA(FIBER).join(), 'Faser landet in einem Punkt');
}
