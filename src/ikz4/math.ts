// KZ-V4: Zahlen des Videos mit Prüfungen. Polarform von 1 + i, Quadrantenfalle, (1 + i)(1 + √3 i), (1 + iπ/n)^n → −1.
import {ok} from '../img/kitSet';
import {C, cabs, carg, cpow, DEG, mul, near} from '../ikz/kitComplex';

export const Z: C = [1, 1];
export const W: C = [1, Math.sqrt(3)];
export const ZW = mul(Z, W);
ok(Math.abs(cabs(Z) - Math.SQRT2) < 1e-12 && Math.abs(carg(Z) - 45 * DEG) < 1e-12, '1 + i: Länge √2, Winkel 45°');
ok(Math.abs(Math.atan(1) - 45 * DEG) < 1e-12 && Math.abs(carg([-1, -1]) + 135 * DEG) < 1e-12, 'arctan 1 = 45°, −1 − i liegt bei 225° (= −135°)');
ok(Math.abs(cabs(W) - 2) < 1e-12 && Math.abs(carg(W) - 60 * DEG) < 1e-12, '1 + √3 i: Länge 2, Winkel 60°');
ok(Math.abs(cabs(ZW) - 2 * Math.SQRT2) < 1e-12 && Math.abs(carg(ZW) - 105 * DEG) < 1e-12, 'Produkt: Länge 2√2, Winkel 105°');
ok(near(ZW, [1 - Math.sqrt(3), 1 + Math.sqrt(3)], 1e-12), '(1 + i)(1 + √3 i) = (1 − √3) + (1 + √3) i');
ok(near(mul([0, 1], Z), [-1, 1]), 'i · (1 + i) = −1 + i (Ecke des Bildquadrats)');
// Euler: Polygonzüge (1 + iπ/n)^k
export const eulerPath = (n: number): C[] => Array.from({length: n + 1}, (_, k) => cpow([1, Math.PI / n], k));
export const NS = [2, 4, 8, 50];
const ends = NS.map((n) => eulerPath(n)[n]);
ok(near(ends[0], [-1.467, 3.142], 2e-3) && near(ends[1], [-2.321, 1.204], 2e-3) && near(ends[2], [-1.755, 0.262], 2e-3) && near(ends[3], [-1.104, 0.005], 2e-3), 'Endpunkte für n = 2, 4, 8, 50');
ok(near(cpow([1, Math.PI / 1000], 1000), [-1, 0], 0.006), '(1 + iπ/1000)^1000 ≈ −1');
