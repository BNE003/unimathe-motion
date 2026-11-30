// GR-V1: Zahlen des Videos mit Prüfungen. Uhr ℤ/12, Klammerungen, Gegenbeispiele (ℤ, −) und (ℤ, ·).
import {ok} from '../img/kitSet';
import {mod} from '../igr/kitGroup';

ok((120 + 120) % 360 === 240 && (120 + 240) % 360 === 0, 'Drehungen 120 + 120 = 240, 120 + 240 = 360 ≙ 0');
ok(mod(9 + 5, 12) === 2 && mod(5 + 7, 12) === 0 && 3 + 4 === 7 && 3 - 3 === 0, 'Uhr 9 + 5 = 2, 5 + 7 = 0; 3 + 4 = 7');
ok(mod(mod(9 + 5, 12) + 7, 12) === 9 && mod(9 + mod(5 + 7, 12), 12) === 9, '(9 + 5) + 7 = 9 = 9 + (5 + 7)');
ok(5 - 3 - 1 === 1 && 5 - (3 - 1) === 3, '(5 − 3) − 1 = 1, 5 − (3 − 1) = 3');
ok(!Number.isInteger(1 / 2) && 3 * 2 === 6 && 3 / 2 === 1.5, '· 2 lässt sich in ℤ nicht rückgängig machen');
