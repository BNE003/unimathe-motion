// IN-V4: Zahlen des Videos mit Prüfungen. 2^n gegen n², Zuwächse, Hilfsungleichung ab 3, Bernoulli mit Gegenbeispiel.
import {ok} from '../img/kitSet';

export const PAIRS = [1, 2, 3, 4, 5, 6, 7].map((n) => ({n, l: 2 ** n, r: n * n}));
export const bern = (x: number, n: number) => (1 + x) ** n;

ok(PAIRS.map((p) => `${p.l}/${p.r}`).join() === '2/1,4/4,8/9,16/16,32/25,64/36,128/49', 'Balken 2^n / n² für n = 1 … 7');
ok(Array.from({length: 39}, (_, k) => k + 1).every((n) => (2 ** n > n * n) === (n === 1 || n >= 5)), '2^n > n² genau für n = 1 und n ≥ 5');
ok([1, 2, 3, 4, 5, 6].map((n) => n * n >= 2 * n + 1).join() === 'false,false,true,true,true,true', 'n² ≥ 2n + 1 ab n = 3');
ok(32 + 32 === 64 && 25 + 11 === 36 && 2 * 5 + 1 === 11, 'Schritt 5 → 6: +32 und +11');
ok(9 >= 7 && 4 < 5, 'Punktbild: 9 ≥ 7, bei n = 2 aber 4 < 5');
ok([3, 4, 5, 8, 12].every((n) => 2 * n * n >= (n + 1) ** 2), '2n² ≥ (n + 1)² ab n = 3');
ok([5, 6, 8, 12].every((n) => 2 * 2 ** n > 2 * n * n && 2 ** (n + 1) > (n + 1) ** 2), 'Kette 2·2^n > 2n² ≥ (n+1)² ab n = 5');
ok([-1, -0.5, 0, 0.3, 2].every((x) => [1, 2, 3, 4, 5].every((n) => bern(x, n) >= 1 + n * x - 1e-9)), 'Bernoulli für x ≥ −1 (Proben)');
ok([-4, -2, 0.5, 3].every((x) => Math.abs((1 + 3 * x) * (1 + x) - (1 + 4 * x + 3 * x * x)) < 1e-9), '(1 + nx)(1 + x) = 1 + (n+1)x + nx²');
ok(bern(-4, 3) === -27 && 1 + 3 * -4 === -11 && -27 < -11, 'Gegenbeispiel n = 3, x = −4');
ok([-6, -3.5, -1, 0, 1].every((x) => Math.abs(bern(x, 3) - (1 + 3 * x) - x * x * (x + 3)) < 1e-9), '(1+x)³ − (1+3x) = x²(x+3)');
ok(Math.abs(1.01 ** 100 - 2.7048) < 1e-3, '1,01^100 ≈ 2,7048');
