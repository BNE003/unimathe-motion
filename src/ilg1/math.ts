// LG-V1: Zahlen des Videos mit Prüfungen. Zwei Aussageformen auf 1 bis 12, vier Felder, Tafeln, De Morgan, Würfel.
import {ok} from '../img/kitSet';
import {colOf, ROWS2} from '../ilg/kitLogic';

export const U12 = Array.from({length: 12}, (_, i) => i + 1);
export const isA = (n: number) => n % 2 === 0; // n gerade
export const isB = (n: number) => n % 3 === 0; // n durch 3 teilbar
export const isC = (n: number) => n > 6;
export const TRUE_A = U12.filter(isA);
// Felder in der Reihenfolge der Tafel: w w, w f, f w, f f
export const FIELD_NUMS = ROWS2.map(([a, b]) => U12.filter((n) => isA(n) === a && isB(n) === b));
export const COL_NOT_A = colOf((a) => !a);
export const COL_AND = colOf((a, b) => a && b);
export const COL_OR = colOf((a, b) => a || b);
export const COL_NAND = colOf((a, b) => !(a && b));
export const COL_NOTOR = colOf((a, b) => !a || !b);
// Würfel: Ecke (x, y, z) ↔ (A, B, C), Formel A ∧ (B ∨ C)
export const formula3 = (a: number, b: number, c: number) => a === 1 && (b === 1 || c === 1);

ok(TRUE_A.join() === '2,4,6,8,10,12', 'Wahrheitsmenge von „n gerade“');
ok(FIELD_NUMS.map((f) => f.join(' ')).join('|') === '6 12|2 4 8 10|3 9|1 5 7 11', 'vier Felder');
ok(COL_NOT_A.join('') === 'ffww' && COL_AND.join('') === 'wfff' && COL_OR.join('') === 'wwwf', 'Tafeln ¬, ∧, ∨');
ok(COL_NAND.join('') === COL_NOTOR.join('') && COL_NAND.join('') === 'fwww', 'De Morgan');
ok(U12.filter((n) => isA(n) || isB(n)).length === 8, '|A ∪ B| = 8');
const corners: number[][] = [];
for (let i = 0; i < 8; i++) corners.push([i & 1, (i >> 1) & 1, (i >> 2) & 1]);
export const F3 = corners.filter(([a, b, c]) => formula3(a, b, c)).map((c) => c.join(''));
ok(F3.length === 3 && ['110', '101', '111'].every((s) => F3.includes(s)), 'A ∧ (B ∨ C) an drei Ecken');
ok(2 ** 3 === 8, '8 Zeilen');
