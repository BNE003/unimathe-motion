// IR-V6: Zahlen des Videos mit Prüfungen. ∫₁ᵇ 1/x² = 1 − 1/b → 1, ∫₁ᵇ 1/x = ln b → ∞, Treppen der Reihen,
// ∫₀¹ 1/√x = 2, ∫₀¹ 1/x² = ∞, die Falle ∫₋₁¹ 1/x² „= −2“.
import {ok} from '../img/kitSet';
import {integ} from '../iir/kitIntegral';

const near = (a: number, b: number, e = 1e-6) => Math.abs(a - b) < e;
export const inv2 = (x: number) => 1 / (x * x);
export const inv = (x: number) => 1 / x;
export const isq = (x: number) => 1 / Math.sqrt(x);
ok([10, 100].every((b) => near(integ(inv2, 1, b, 4000), 1 - 1 / b, 1e-5)), '1 − 1/b');
ok(1 - 1 / 10 === 0.9 && 1 - 1 / 100 === 0.99, '0,9 und 0,99');
ok(near(integ(inv, 1, 100, 4000), Math.log(100), 1e-5) && Math.log(100).toFixed(1) === '4.6' && Math.log(1e6).toFixed(1) === '13.8', 'ln 100 ≈ 4,6, ln 10⁶ ≈ 13,8');
let h = 0;
let s = 0;
for (let k = 1; k <= 50; k++) h += 1 / k;
for (let k = 2; k <= 100000; k++) s += 1 / (k * k);
ok(h > Math.log(51) && s < 1 && near(s, (Math.PI ** 2) / 6 - 1, 1e-4), 'Treppen: Σ1/k über ∫1/x, Σ1/k² (ab 2) < 1');
ok([0.01, 0.25].every((a) => near(integ(isq, a, 1, 4000), 2 - 2 * Math.sqrt(a), 1e-4)) && near(2 - 2 * Math.sqrt(0.0001), 1.98), '2 − 2√a → 2');
ok(near(integ(inv2, 0.01, 1, 4000), 1 / 0.01 - 1, 1e-3), '1/a − 1 → ∞');
ok(-1 / 1 - -1 / -1 === -2, 'Falle: [−1/x] von −1 bis 1 = −2');
