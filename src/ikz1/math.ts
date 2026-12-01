// KZ-V1: Zahlen des Videos mit Prüfungen. Bombellis Gleichung x³ = 15x + 4, Formel von Cardano, (2 ± i)³ = 2 ± 11i.
import {ok} from '../img/kitSet';
import {C, cpow, mul, near, polar} from '../ikz/kitComplex';

export const f3 = (x: number) => x ** 3;
export const line = (x: number) => 15 * x + 4;
export const ROOTS = [4, -2 - Math.sqrt(3), -2 + Math.sqrt(3)]; // Reihenfolge wie die Kubikwurzeln (2 + i)·ω^k
ok(ROOTS.every((x) => Math.abs(f3(x) - line(x)) < 1e-9), 'x³ = 15x + 4 hat die Lösungen 4 und −2 ± √3');
ok(4 ** 3 === 64 && 15 * 4 + 4 === 64, '4³ = 64 = 15 · 4 + 4');
const D = (p: number, q: number) => (q / 2) ** 2 - (p / 3) ** 3;
ok(D(6, 9) === 12.25 && Math.abs(Math.cbrt(4.5 + 3.5) + Math.cbrt(4.5 - 3.5) - 3) < 1e-12 && 27 === 6 * 3 + 9, 'Probelauf x³ = 6x + 9: D = 12,25, x = 2 + 1 = 3');
ok(D(15, 4) === -121, 'Bombelli: D = 4 − 125 = −121');
ok(near(mul([2, 1], [2, 1]), [3, 4]) && near(mul([3, 4], [2, 1]), [2, 11]), '(2 + i)² = 3 + 4i, (2 + i)³ = 2 + 11i');
ok(near(cpow([2, -1], 3), [2, -11]), '(2 − i)³ = 2 − 11i');
// die drei Kubikwurzeln von 2 + 11i (für V5) und ihre Paarsummen
export const CUBE: C[] = [0, 1, 2].map((k) => mul([2, 1], polar(1, (2 * Math.PI * k) / 3)));
ok(CUBE.every((u) => near(cpow(u, 3), [2, 11], 1e-9)), 'drei Kubikwurzeln von 2 + 11i');
ok(CUBE.map((u) => 2 * u[0]).every((x, k) => Math.abs(x - ROOTS[k]) < 1e-9), 'u + ū ergibt 4, −2 + √3, −2 − √3');
