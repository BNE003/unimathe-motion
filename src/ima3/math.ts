// Mathematik von MA-V3 „Was Gauß mit den Ebenen macht“. Alle Zahlen im Bild kommen von hier.
import {cross3, dot3, V3} from '../ds/canvas3d/camera';

const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('MA-V3 Mathe: ' + msg);
};
const eq = (a: number, b: number) => Math.abs(a - b) < 1e-9;

export type Plane = {n: V3; c: number}; // n·x = c
export const P: V3 = [1, 2, 3];
export const E1: Plane = {n: [1, 1, 1], c: 6};
export const E2: Plane = {n: [2, 1, -1], c: 1};
export const E3: Plane = {n: [1, -1, 2], c: 5};
export const comb = (a: Plane, b: Plane, s: number): Plane => ({n: [a.n[0] - s * b.n[0], a.n[1] - s * b.n[1], a.n[2] - s * b.n[2]], c: a.c - s * b.c});
export const E2b = comb(E2, E1, 2); // (0, −1, −3 | −11)
export const E3b = comb(E3, E1, 1); // (0, −2, 1 | −1)
export const E3c = comb(E3b, E2b, 2); // (0, 0, 7 | 21)
// Scharniere (Richtungen der Schnittgeraden)
export const H12 = cross3(E1.n, E2.n); // (−2, 3, −1)
export const H13 = cross3(E1.n, E3.n);
export const H23 = cross3(E2b.n, E3b.n); // parallel zur x-Achse
// Sonderfälle
export const EA: Plane = {n: [3, 2, 0], c: 7}; // = I + II, enthält die Gerade I ∩ II
export const EB: Plane = {n: [3, 2, 0], c: 8}; // parallel zur Geraden, ohne gemeinsamen Punkt

const on = (e: Plane, p: V3) => eq(dot3(e.n, p), e.c);
check([E1, E2, E3, E2b, E3b, E3c].every((e) => on(e, P)), 'Lösung (1, 2, 3) auf allen Ebenen');
check(E2b.n.join() === '0,-1,-3' && E2b.c === -11, 'II − 2·I = (0 −1 −3 | −11)');
check(E3b.n.join() === '0,-2,1' && E3b.c === -1, 'III − I = (0 −2 1 | −1)');
check(E3c.n.join() === '0,0,7' && E3c.c === 21, 'III′ − 2·II′ = (0 0 7 | 21)');
check(H12.join() === '-2,3,-1', 'Scharnier I ∩ II');
check(H23[1] === 0 && H23[2] === 0, 'Scharnier II′ ∩ III′ parallel zur x-Achse');
for (let s = 0; s <= 2.0001; s += 0.1) {
  const a = comb(E2, E1, s);
  const b = comb(E3b, E2b, s);
  check(Math.hypot(...a.n) > 0.5 && Math.hypot(...b.n) > 0.5 && on(a, P) && on(b, P), 'Scharen ohne Nullnormale, durch P');
}
for (let s = 0; s <= 1.0001; s += 0.1) check(on(comb(E3, E1, s), P), 'Schar III − s·I durch P');
check(on(EA, P) && eq(dot3(EA.n, H12), 0), 'III = I + II enthält die Gerade');
check(!on(EB, P) && eq(dot3(EB.n, H12), 0), 'Prisma: parallel, ohne gemeinsamen Punkt');
check(EA.n.join() === '3,2,0' && EA.c === E1.c + E2.c, 'I + II = (3 2 0 | 7)');
