// KZ-V5: Zahlen des Videos mit Prüfungen. Spirale (1 + i)^k, dritte und n-te Einheitswurzeln, z³ = 8i und die
// drei Kubikwurzeln von 2 + 11i mit ihren Paarsummen (Bombelli aus V1).
import {ok} from '../img/kitSet';
import {C, cabs, conj, cpow, DEG, near, polar} from '../ikz/kitComplex';
import {CUBE, ROOTS} from '../ikz1/math';

export const SPIRAL: C[] = Array.from({length: 9}, (_, k) => cpow([1, 1], k));
ok(
  [
    [1, 1],
    [0, 2],
    [-2, 2],
    [-4, 0],
    [-4, -4],
    [0, -8],
    [8, -8],
    [16, 0],
  ].every((z, k) => near(SPIRAL[k + 1], z as C)),
  '(1 + i)^k für k = 1 … 8',
);
export const unity = (n: number): C[] => Array.from({length: n}, (_, k) => polar(1, (2 * Math.PI * k) / n));
ok([3, 4, 5, 6].every((n) => unity(n).every((z) => near(cpow(z, n), [1, 0], 1e-9))), 'n-te Einheitswurzeln für n = 3 … 6');
ok(near(unity(3)[1], [-0.5, Math.sqrt(3) / 2], 1e-12), 'ζ = −1/2 + (√3/2) i');
export const R8I: C[] = [30, 150, 270].map((d) => polar(2, d * DEG));
ok(R8I.every((z) => near(cpow(z, 3), [0, 8], 1e-9)) && near(R8I[0], [Math.sqrt(3), 1], 1e-12) && near(R8I[1], [-Math.sqrt(3), 1], 1e-12) && near(R8I[2], [0, -2], 1e-12), 'z³ = 8i: √3 + i, −√3 + i, −2i');
export {CUBE, ROOTS};
export const CUBEBAR = CUBE.map(conj);
ok(CUBE.every((u) => Math.abs(cabs(u) - Math.sqrt(5)) < 1e-12), 'Kubikwurzeln haben die Länge √5');
ok(CUBEBAR.every((u) => near(cpow(u, 3), [2, -11], 1e-9)), 'Spiegelbilder sind Kubikwurzeln von 2 − 11i');
