// KO-V4: Zahlen des Videos mit Prüfungen. Rechnen in ℚ(√2) als Paare (a, b) = a + b√2, Quadrate in 𝔽₅ und 𝔽₃.
import {ok} from '../img/kitSet';
import {mod} from '../igr/kitGroup';

export type Q2 = [number, number];
export const mulQ2 = (x: Q2, y: Q2): Q2 => [x[0] * y[0] + 2 * x[1] * y[1], x[0] * y[1] + x[1] * y[0]];
ok(mulQ2([1, 1], [1, 1]).join() === '3,2', '(1 + √2)² = 3 + 2√2');
ok(mulQ2([1, 1], [1, -1]).join() === '-1,0', '(1 + √2)(1 − √2) = −1');
ok(mulQ2([1, 1], [-1, 1]).join() === '1,0', '1/(1 + √2) = √2 − 1');
ok(mulQ2([0, 1], [5, 3]).join() === '6,5' && mulQ2([0, 1], [1, 0]).join() === '0,1' && mulQ2([0, 1], [0, 1]).join() === '2,0', 'mal √2: (a, b) ↦ (2b, a)');
ok(Math.abs(2.414 * 0.414 - 1) < 0.002, 'Probe 2,414 · 0,414 ≈ 1');
export const SQ5 = [0, 1, 2, 3, 4].map((x) => mod(x * x, 5));
export const SQ3 = [0, 1, 2].map((x) => mod(x * x, 3));
ok(SQ5.join() === '0,1,4,4,1' && mod(-1, 5) === 4, 'Quadrate in 𝔽₅, −1 = 4 = 2²');
ok(mod(-1 - 4, 5) === 0, '(i − 2)(i + 2) = i² − 4 = −5 = 0');
ok(SQ3.join() === '0,1,1' && !SQ3.includes(mod(-1, 3)), '−1 ist in 𝔽₃ kein Quadrat');
