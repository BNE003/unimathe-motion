// FR-V5: Zahlen des Videos mit Prüfungen. Teleskop-Decke für 1/k², Quotienten von k/2^k, blinder Fleck bei 1,
// Σ 2^k/k! = e² = lim (1 + 2/n)^n.
import {ok} from '../img/kitSet';

export const K12 = Array.from({length: 12}, (_, i) => i + 1);
export const BASEL = K12.map((n) => K12.slice(0, n).reduce((s, k) => s + 1 / (k * k), 0));
ok(K12.slice(1).every((k) => 1 / (k * k) < 1 / (k * (k - 1))), '1/k² < 1/(k(k − 1))');
ok(K12.slice(1).every((n) => Math.abs(K12.slice(1, n).reduce((s, k) => s + 1 / (k - 1) - 1 / k, 0) - (1 - 1 / n)) < 1e-12), 'Teleskop = 1 − 1/n');
ok(BASEL.every((s) => s < 2) && BASEL[1] === 1.25 && BASEL[2].toFixed(2) === '1.36', 'Partialsummen 1; 1,25; 1,36 < 2');
export const Q = K12.map((k) => (k + 1) / (2 * k));
ok(Q[0] === 1 && Q[1] === 0.75 && Math.abs(Q[2] - 2 / 3) < 1e-15 && Q.slice(2).every((q) => q <= 2 / 3 + 1e-15), 'Quotienten 1, ¾, ⅔, dann ≤ ⅔');
export const KH = K12.map((k) => k / 2 ** k);
ok(KH.slice(2).every((v, i) => v <= KH[2] * (2 / 3) ** i + 1e-15), 'k/2^k unter der geometrischen Hüllkurve ab k = 3');
let s = 0;
for (let k = 1; k < 200; k++) s += k / 2 ** k;
ok(Math.abs(s - 2) < 1e-12, 'Σ k/2^k = 2');
export const fact = (k: number): number => (k <= 1 ? 1 : k * fact(k - 1));
export const EXP = Array.from({length: 11}, (_, k) => 2 ** k / fact(k));
export const EXPS = EXP.map((_, n) => EXP.slice(0, n + 1).reduce((a, b) => a + b, 0));
ok(EXPS.slice(0, 5).map((v) => +v.toFixed(2)).join() === '1,3,5,6.33,7' && Math.abs(EXPS[10] - Math.E ** 2) < 1e-3, 'Partialsummen 1, 3, 5, 6,33, 7 → e²');
export const EN = [10, 100, 1000].map((n) => (1 + 2 / n) ** n);
ok(EN.map((v) => v.toFixed(2)).join() === '6.19,7.24,7.37', '(1 + 2/n)^n: 6,19; 7,24; 7,37');
