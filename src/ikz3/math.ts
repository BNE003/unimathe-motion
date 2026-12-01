// KZ-V3: Zahlen des Videos mit Prüfungen. Spiegelbild von 1 + 2i, z z̄ = 5, z² = −3 + 4i, Division (5 + i)/(1 − i).
import {ok} from '../img/kitSet';
import {add, C, cabs, conj, div, mul, near} from '../ikz/kitComplex';

export const Z: C = [1, 2];
export const ZB = conj(Z);
ok(near(ZB, [1, -2]) && near(add(Z, ZB), [2, 0]) && near(mul(Z, ZB), [5, 0]), 'z̄ = 1 − 2i, z + z̄ = 2, z z̄ = 5');
export const Z2 = mul(Z, Z);
ok(near(Z2, [-3, 4]) && Math.abs(cabs(Z2) - 5) < 1e-12, 'z² = −3 + 4i mit Länge 5');
ok(cabs([3, 4]) === 5, '|3 + 4i| = 5');
ok(near(mul([1, -1], [1, 1]), [2, 0]) && near(mul([5, 1], [1, 1]), [4, 6]) && near(div([5, 1], [1, -1]), [2, 3]), '(5 + i)/(1 − i) = (4 + 6i)/2 = 2 + 3i');
ok(near(mul([2, 3], [1, -1]), [5, 1]), 'Rückblick: (2 + 3i)(1 − i) = 5 + i');
ok(near(div([1, 0], [0, 1]), [0, -1]), '1/i = −i');
// Abstandsbeispiel und Kreis |z − 1| = 2
export const ZA: C = [4, 3];
export const WA: C = [1, -1];
ok(cabs([ZA[0] - WA[0], ZA[1] - WA[1]]) === 5, '|(4 + 3i) − (1 − i)| = |3 + 4i| = 5');
