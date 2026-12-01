// KZ-V2: Zahlen des Videos mit Prüfungen. mal i als Vierteldrehung, Potenzen von i, (2 + 3i)(1 − i) = z − iz.
import {ok} from '../img/kitSet';
import {add, C, cabs, cpow, mul, near, scl} from '../ikz/kitComplex';

export const I: C = [0, 1];
export const Z1: C = [2, 1];
export const W1: C = [1, 2];
ok(near(add(Z1, W1), [3, 3]), '(2 + i) + (1 + 2i) = 3 + 3i');
ok(near(mul(I, Z1), [-1, 2]), 'i(2 + i) = −1 + 2i');
ok(near(mul(I, I), [-1, 0]), 'i · i = −1');
ok(2026 % 4 === 2 && 2026 === 4 * 506 + 2 && near(cpow(I, 2026 % 4), [-1, 0]), 'i^2026 = i² = −1');
ok(near(mul(I, [0, -1]), [1, 0]), '1/i = −i');
export const Z: C = [2, 3];
export const IZ = mul(I, Z);
export const MIZ = scl(IZ, -1);
ok(near(IZ, [-3, 2]) && near(MIZ, [3, -2]), 'iz = −3 + 2i, −iz = 3 − 2i');
ok(near(mul(Z, [1, -1]), [5, 1]) && near(add(Z, MIZ), [5, 1]), '(2 + 3i)(1 − i) = z − iz = 5 + i');
ok(Math.abs(cabs([5, 1]) - cabs(Z) * Math.SQRT2) < 1e-12, '|5 + i| = √13 · √2');
