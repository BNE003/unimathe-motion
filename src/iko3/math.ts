// KO-V3: Zahlen des Videos mit Prüfungen. Spur der 1 in 𝔽₅, Pascal-Zeilen modulo p und modulo 4, a⁵ = a in 𝔽₅.
import {ok} from '../img/kitSet';
import {binom, powMod} from '../iko/kitField';

export const ROWS = Array.from({length: 8}, (_, n) => Array.from({length: n + 1}, (_, k) => binom(n, k)));
ok(ROWS[5].join() === '1,5,10,10,5,1' && ROWS[7].join() === '1,7,21,35,35,21,7,1', 'Zeilen 5 und 7');
ok([2, 3, 5, 7].every((p) => ROWS[p].slice(1, -1).every((x) => x % p === 0)), 'Zeile p innen durch p teilbar');
ok(ROWS[4].map((x) => x % 4).join() === '1,0,2,0,1', 'Zeile 4 modulo 4');
ok(binom(5, 2) === (5 * 4) / (1 * 2), 'Bruch für 10');
ok([0, 1, 2, 3, 4].every((a) => powMod(a, 5, 5) === a) && 2 ** 5 === 32 && 32 === 6 * 5 + 2, 'a⁵ = a in 𝔽₅');
ok(2 * 3 === 6, '(1 + 1)(1 + 1 + 1) = sechs Einsen');
