// RI-V2: Zahlen des Videos mit Prüfungen. Mal a auf ℤ/6 mit Kernen, Kürzen, Weg der 2 und der 8, ℤ/7 ohne Falten.
import {ok} from '../img/kitSet';
import {mod, walk} from '../igr/kitGroup';
import {kernel} from '../iri/kitRing';

export const ROW = (n: number, a: number) => Array.from({length: n}, (_, k) => mod(a * k, n));
ok(ROW(6, 2).join() === '0,2,4,0,2,4' && ROW(6, 3).join() === '0,3,0,3,0,3' && ROW(6, 4).join() === '0,4,2,0,4,2', 'Zeilen 2, 3, 4 von ℤ/6');
ok(ROW(6, 5).join() === ROW(6, 1).map((k) => mod(-k, 6)).join(), 'mal 5 = mal −1 (Spiegeln)');
ok(kernel(6, 2).join() === '0,3' && kernel(6, 3).join() === '0,2,4' && kernel(6, 4).join() === '0,3' && kernel(6, 5).join() === '0' && kernel(6, 1).join() === '0', 'Kerne in ℤ/6');
ok(mod(2 * 1, 6) === 2 && mod(2 * 4, 6) === 2 && kernel(6, 2).includes(4 - 1), '2·1 = 2·4, 4 − 1 = 3 im Kern');
ok(walk(6, 2).join() === '0,2,4,0' && mod(3 * 2, 6) === 0, 'Weg der 2: drei Schritte, 3·2 = 0');
ok(walk(12, 8).join() === '0,8,4,0' && mod(3 * 8, 12) === 0, 'Weg der 8 in ℤ/12, 3·8 = 0');
ok([1, 2, 3, 4, 5, 6].every((a) => new Set(ROW(7, a)).size === 7), 'ℤ/7: jede Multiplikation mit a ≠ 0 ist bijektiv');
ok(ROW(7, 2).join() === '0,2,4,6,1,3,5', 'mal 2 auf ℤ/7');
