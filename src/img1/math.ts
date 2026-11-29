// MG-V1: Zahlen des Videos mit Prüfungen.
import {ok} from '../img/kitSet';

export const N20 = Array.from({length: 20}, (_, i) => i + 1);
export const passEven = (n: number) => n % 2 === 0;
export const passSmall = (n: number) => n < 10;
export const SIEVED = N20.filter((n) => passEven(n) && passSmall(n));
export const SQUARES = [1, 2, 3, 4].map((n) => n * n);
export const card = (xs: unknown[]) => new Set(xs).size;
// Probe für x² = −1: keine reelle Zahl besteht
export const REALS = [-2.5, -1, 0, 0.5, Math.SQRT2, Math.PI];
export const REAL_LABELS = ['−2,5', '−1', '0', '½', '√2', 'π'];

ok(SIEVED.join() === '2,4,6,8', 'Sieb ergibt 2, 4, 6, 8');
ok(SQUARES.join() === '1,4,9,16', 'Quadrate');
ok(card([1, 1, 2, 3, 3]) === 3, '|{1,1,2,3,3}| = 3');
ok(card([3, 1, 2]) === 3 && [3, 1, 2].every((x) => [1, 2, 3].includes(x)), '{3,1,2} = {1,2,3}');
ok(REALS.every((x) => x * x !== -1), 'kein x mit x² = −1');
ok(card([[]]) === 1, '{∅} hat ein Element');
