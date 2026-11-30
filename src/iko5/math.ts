// KO-V5: Zahlen des Videos mit Prüfungen. 𝔽₄ = {0, 1, α, α + 1} als Bitpaare (a, b) = a + bα mit α² = α + 1.
import {ok} from '../img/kitSet';
import {mod} from '../igr/kitGroup';

export type F4 = [number, number];
export const mulF4 = (x: F4, y: F4): F4 => [mod(x[0] * y[0] + x[1] * y[1], 2), mod(x[0] * y[1] + x[1] * y[0] + x[1] * y[1], 2)];
export const addF4 = (x: F4, y: F4): F4 => [mod(x[0] + y[0], 2), mod(x[1] + y[1], 2)];
export const EL: F4[] = [[0, 0], [1, 0], [0, 1], [1, 1]];
export const NAME = ['0', '1', 'α', 'α+1'];
const idx = (x: F4) => EL.findIndex((e) => e[0] === x[0] && e[1] === x[1]);
ok([0, 1].every((x) => mod(x * x + x + 1, 2) === 1), 'x² + x + 1 hat in 𝔽₂ keine Nullstelle');
ok(idx(mulF4([0, 1], [1, 0])) === 2 && idx(mulF4([0, 1], [0, 1])) === 3 && idx(mulF4([0, 1], [1, 1])) === 1, 'mal α: 1 → α → α+1 → 1');
ok(idx(addF4([0, 1], [0, 1])) === 0 && idx(addF4([1, 1], [1, 0])) === 2, 'α + α = 0, (α+1) + 1 = α');
ok(EL.slice(1).every((x) => EL.some((y) => idx(mulF4(x, y)) === 1)), 'jedes Element ≠ 0 hat ein Inverses');
ok(mod(2 * 2, 4) === 0, 'ℤ/4: 2 · 2 = 0');
ok(6 % 4 !== 0 && 9 > 6, '4 teilt nicht 6, 9 > 6');
export const SIZES = [2, 3, 4, 5, 7, 8, 9, 11, 13, 16];
export const NOT = [6, 10, 12, 14, 15];
const pp = (n: number) => [2, 3, 5, 7, 11, 13].some((p) => {
  let m = n;
  while (m % p === 0) m /= p;
  return m === 1;
});
ok(SIZES.every(pp) && NOT.every((n) => !pp(n)), 'Primzahlpotenzen');
