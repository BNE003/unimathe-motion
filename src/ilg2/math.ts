// LG-V2: Zahlen des Videos mit Prüfungen. „durch 4 teilbar ⇒ gerade“ auf 1 bis 12, Tafel der Implikation,
// Felder im Mengenbild, Gegenbeispiel „prim ⇒ ungerade“.
import {ok} from '../img/kitSet';
import {colOf, ROWS2} from '../ilg/kitLogic';

export const U12 = Array.from({length: 12}, (_, i) => i + 1);
export const A4 = (n: number) => n % 4 === 0;
export const EV = (n: number) => n % 2 === 0;
export const isPrime = (n: number) => n > 1 && Array.from({length: n - 2}, (_, i) => i + 2).every((d) => n % d !== 0);
export const ODD = (n: number) => n % 2 === 1;
// Zeilen der Tafel (w w, w f, f w, f f)
export const BINS = ROWS2.map(([a, b]) => U12.filter((n) => A4(n) === a && EV(n) === b));
export const COL_IMP = colOf((a, b) => !a || b);
export const PRIME_NOT_ODD = U12.filter((n) => isPrime(n) && !ODD(n));
export const EQUIV = colOf((a, b) => a === b);

ok(BINS.map((b) => b.join(' ')).join('|') === '4 8 12||2 6 10|1 3 5 7 9 11', 'vier Zeilen, w f leer');
ok(U12.every((n) => !A4(n) || EV(n)), 'durch 4 teilbar ⇒ gerade für 1 bis 12');
ok(COL_IMP.join('') === 'wfww', 'Tafel der Implikation');
ok(colOf((a, b) => b || !a).join('') === colOf((a, b) => !(!b) || !a).join(''), 'Kontraposition gleiche Tafel');
ok(EV(6) && !A4(6), '6 widerlegt die Umkehrung');
ok(PRIME_NOT_ODD.join() === '2', 'prim, aber gerade: nur 2');
ok(EQUIV.join('') === 'wffw', 'Tafel der Äquivalenz');
ok(U12.every((n) => EV(n) === EV(n * n)), 'n gerade ⇔ n² gerade auf 1 bis 12');
