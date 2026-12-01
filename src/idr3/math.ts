// DR-V3: Zahlen des Videos mit Prüfungen. f = x³ − 3x, f′ = 3x² − 3, f″ = 6x, x³ ohne Extremum, x⁴ ohne Wendepunkt.
import {ok} from '../img/kitSet';

export const f = (x: number) => x ** 3 - 3 * x;
export const f1 = (x: number) => 3 * x * x - 3;
export const f2 = (x: number) => 6 * x;
const d = (g: (x: number) => number, x: number) => (g(x + 1e-6) - g(x - 1e-6)) / 2e-6;
ok([-2, -0.5, 0.7, 1.8].every((x) => Math.abs(d(f, x) - f1(x)) < 1e-5 && Math.abs(d(f1, x) - f2(x)) < 1e-5), 'f′ und f″');
ok(f(-1) === 2 && f(1) === -2 && f1(-1) === 0 && f1(1) === 0, 'H(−1 | 2), T(1 | −2)');
ok(f1(-1.5) > 0 && f1(0) < 0 && f1(1.5) > 0, 'Vorzeichen + − +');
ok([-0.5, 0.5].every((x) => 3 * x * x > 0), 'x³: f′ = 3x² ohne Vorzeichenwechsel');
ok([-0.3, 0.3].every((x) => 12 * x * x > 0), 'x⁴: f″ = 12x² ohne Vorzeichenwechsel');
