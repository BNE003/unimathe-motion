// LG-V5: Zahlen des Videos mit Prüfungen. Punktbilder für n = 6 und n = 7, √2 durch Widerspruch, Euler n² + n + 41.
import {ok} from '../img/kitSet';

export const isPrime = (n: number) => {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
};
export const euler = (n: number) => n * n + n + 41;
export const EULER = Array.from({length: 40}, (_, n) => euler(n));

ok(36 === 2 * 18, '6² = 2 · 18');
ok(49 === 36 + 2 * 6 + 1, '7² = 6² + 2 · 6 + 1');
ok([1, 2, 3, 4, 5, 10].every((k) => (2 * k) ** 2 % 2 === 0 && (2 * k + 1) ** 2 % 2 === 1), '(2k)² gerade, (2k+1)² ungerade');
ok(EULER.every(isPrime), 'n² + n + 41 prim für n = 0 … 39');
ok(EULER[39] === 1601 && EULER[0] === 41, 'Werte 41 … 1601');
ok(euler(40) === 1681 && 1681 === 41 * 41 && 40 * 41 + 41 === 1681 && !isPrime(1681), '1681 = 41²');
// √2: p² = 2q² hat keine Lösung mit teilerfremden p, q (Probe bis 200)
let found = false;
for (let q = 1; q < 200; q++) for (let p = 1; p < 300; p++) if (p * p === 2 * q * q) found = true;
ok(!found, 'keine ganzzahlige Lösung von p² = 2q²');
