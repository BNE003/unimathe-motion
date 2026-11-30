// IN-V3: Zahlen des Videos mit Prüfungen. Winkel 16 + 9 = 25, Würfelpyramide 30 → 55, Quadratsumme, 7² − 1 = 7 · 6 + 6.
import {ok} from '../img/kitSet';

export const sq = (n: number) => Array.from({length: n}, (_, k) => (k + 1) ** 2).reduce((s, v) => s + v, 0);
export const pyrF = (n: number) => (n * (n + 1) * (2 * n + 1)) / 6;

ok(16 + 9 === 25 && 4 * 4 + (2 * 4 + 1) === 5 * 5, 'Winkel: 16 + 9 = 25');
ok([1, 2, 3, 4, 5, 6, 7, 8].every((n) => n * n + 2 * n + 1 === (n + 1) ** 2), 'n² + 2n + 1 = (n + 1)²');
ok(sq(4) === 30 && pyrF(4) === 30 && (4 * 5 * 9) / 6 === 30, 'Pyramide n = 4: 30 Würfel');
ok(sq(5) === 55 && pyrF(5) === 55 && 30 + 25 === 55 && (5 * 6 * 11) / 6 === 55, 'Pyramide n = 5: 55 Würfel');
ok([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].every((n) => sq(n) === pyrF(n)), 'Quadratsumme für n = 1 … 10');
ok([-3, 0, 1, 2, 5, 11].every((n) => (n + 1) * (n * (2 * n + 1) + 6 * (n + 1)) === (n + 1) * (2 * n * n + 7 * n + 6)), 'Ausklammern (n + 1)');
ok([-3, 0, 1, 2, 5, 11].every((n) => (n + 2) * (2 * n + 3) === 2 * n * n + 7 * n + 6), '(n + 2)(2n + 3) = 2n² + 7n + 6');
ok(7 * 6 + 6 === 48 && 7 ** 2 - 1 === 48 && 48 === 8 * 6, '7² − 1 = 7 · 6 + 6 = 8 · 6');
ok([0, 1, 2, 3, 4, 5, 6].every((n) => 7 * (7 ** n - 1) + 6 === 7 ** (n + 1) - 1 && (7 ** n - 1) % 6 === 0), '7^(n+1) − 1 = 7 (7^n − 1) + 6');
