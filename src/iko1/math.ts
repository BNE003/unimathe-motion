// KO-V1: Zahlen des Videos mit Prüfungen. ISBN 3-8274-4764-X, Tippfehler 8 → 3, Uhr mit zehn Stunden, Fleck an Stelle 4.
import {ok} from '../img/kitSet';
import {mod} from '../igr/kitGroup';
import {invMod} from '../iko/kitField';

export const DIG = [3, 8, 2, 7, 4, 4, 7, 6, 4];
export const PROD = DIG.map((d, i) => (i + 1) * d);
export const SUM = PROD.reduce((s, x) => s + x, 0);
export const ERR = DIG.map((d, i) => (i === 1 ? 3 : d));
export const SUM_ERR = ERR.reduce((s, d, i) => s + (i + 1) * d, 0);
export const REST4 = SUM - 4 * DIG[3];
ok(PROD.join() === '3,16,6,28,20,24,49,48,36' && SUM === 230 && mod(SUM, 11) === 10, 'Prüfsumme 230 ≡ 10 (X)');
ok(SUM + 10 * 10 === 330 && 330 % 11 === 0, 'mit Prüfziffer X durch 11 teilbar');
ok(SUM_ERR === 220 && mod(SUM_ERR, 11) === 0 && 2 * (3 - 8) === -10, 'Tippfehler: 220 ≡ 0 statt 10');
ok(mod(SUM, 10) === mod(SUM_ERR, 10), 'modulo 10 übersehen');
ok(mod(2 * 3, 10) === 6 && mod(2 * 8, 10) === 6, 'mal 2 faltet ℤ/10: 3, 8 → 6');
ok(new Set(Array.from({length: 11}, (_, k) => mod(2 * k, 11))).size === 11, 'mal 2 auf ℤ/11 bijektiv');
ok(REST4 === 202 && mod(REST4, 11) === 4 && mod(10 - 4, 11) === 6, 'Fleck: Rest 202 ≡ 4, 4x ≡ 6');
ok(invMod(4, 11) === 3 && mod(3 * 6, 11) === 7 && DIG[3] === 7, 'x = 3 · 6 = 18 ≡ 7');
for (let i = 1; i <= 9; i++) for (let e = 1; e <= 9; e++) ok(mod(i * e, 11) !== 0, 'jeder Einzelfehler fällt auf');
