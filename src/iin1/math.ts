// IN-V1: Zahlen des Videos mit Prüfungen. Ungerade Summen, n = n + 1 (Schritt gilt, keine Karte wahr), Euler n² + n + 41.
import {ok} from '../img/kitSet';

export const isPrime = (n: number) => {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
};
export const oddSum = (n: number) => Array.from({length: n}, (_, k) => 2 * k + 1).reduce((s, v) => s + v, 0);
export const euler = (n: number) => n * n + n + 41;
export const EULER = Array.from({length: 41}, (_, n) => euler(n));

ok([1, 2, 3, 4, 5].every((n) => oddSum(n) === n * n), '1 + 3 + … + (2n − 1) = n² für n = 1 … 5');
ok([1, 4, 9, 16, 25].join() === [1, 2, 3, 4, 5].map(oddSum).join(), 'Summen 1, 4, 9, 16, 25');
// n = n + 1: aus der Gleichheit folgt durch + 1 die nächste, aber keine ist wahr
ok([1, 2, 3, 4, 5, 6, 7, 8].every((n) => n !== n + 1), 'n = n + 1 für kein n wahr');
ok([1, 2, 3, 4, 5, 6, 7, 8].every((n) => (n === n + 1) === (n + 1 === n + 2)), 'Schritt: n = n + 1 ⇔ n + 1 = n + 2');
ok(EULER.slice(0, 40).every(isPrime), 'Euler prim für n = 0 … 39');
ok(EULER[40] === 1681 && 1681 === 41 * 41 && !isPrime(1681), '40² + 40 + 41 = 41²');
// Implikation: nur w ⇒ f ist falsch
const imp = (a: boolean, b: boolean) => !a || b;
ok(imp(false, false) && imp(false, true) && imp(true, true) && !imp(true, false), 'Tafel der Implikation');
