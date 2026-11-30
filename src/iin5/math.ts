// IN-V5: Zahlen des Videos mit Prüfungen. Pferde: Gruppen der Größe n, Schnitt n − 1. Primfaktorzerlegungen bis 12.
import {ok} from '../img/kitSet';

export const isPrime = (n: number) => {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
};
// Zusammengesetzte Zahl und die beiden Faktoren, von denen ihr Bogen kommt
export const SPLIT: Record<number, [number, number]> = {4: [2, 2], 6: [2, 3], 8: [2, 4], 9: [3, 3], 10: [2, 5], 12: [3, 4]};
export const PRIMES = [2, 3, 5, 7, 11];

// Pferde: Bei n + 1 Pferden sind die Gruppen {1..n} und {2..n+1}, ihr Schnitt hat n − 1 Pferde
const overlap = (n: number) => {
  const a = new Set(Array.from({length: n}, (_, k) => k + 1));
  return Array.from({length: n}, (_, k) => k + 2).filter((x) => a.has(x)).length;
};
ok([1, 2, 3, 4, 5, 9].every((n) => overlap(n) === n - 1), 'Schnitt der Gruppen hat n − 1 Pferde');
ok(overlap(1) === 0 && overlap(4) === 3, 'bei 2 Pferden leer, bei 5 Pferden drei in der Mitte');
ok(Array.from({length: 11}, (_, k) => k + 2).filter(isPrime).join() === PRIMES.join(), 'Primzahlen bis 12: 2, 3, 5, 7, 11');
ok(Object.entries(SPLIT).every(([n, [a, b]]) => a * b === Number(n) && a < Number(n) && b < Number(n) && a >= 2 && b >= 2), 'Zerlegungen mit kleineren Faktoren');
ok(Array.from({length: 11}, (_, k) => k + 2).every((n) => isPrime(n) || n in SPLIT), 'jede Zahl von 2 bis 12 ist prim oder zerlegt');
ok(3 * 2 * 2 === 12 && 3 * 4 === 12 && isPrime(11) && 12 % 11 !== 0, '12 = 3 · 4 = 3 · 2 · 2, die 11 hilft nicht');
