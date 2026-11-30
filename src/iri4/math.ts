// RI-V4: Zahlen des Videos mit Prüfungen. Ziffernpolynom, Rechteckschema, schriftliche Division, Rest = Wert, Nullstellen.
import {ok} from '../img/kitSet';
import {mod} from '../igr/kitGroup';

// Polynome als Koeffizientenlisten, höchster Grad zuerst
const pmul = (f: number[], g: number[]) => {
  const r = Array(f.length + g.length - 1).fill(0);
  f.forEach((a, i) => g.forEach((b, j) => (r[i + j] += a * b)));
  return r;
};
export const ev = (f: number[], x: number) => f.reduce((v, c) => v * x + c, 0);
ok(11 ** 3 === 1331 && pmul(pmul([1, 1], [1, 1]), [1, 1]).join() === '1,3,3,1' && ev([1, 3, 3, 1], 10) === 1331, '1331 = (x + 1)³ bei x = 10');
ok(12 * 13 === 156 && 100 + 30 + 20 + 6 === 156 && pmul([1, 2], [1, 3]).join() === '1,5,6', '12·13 und (x + 2)(x + 3)');
ok(17 * 18 === 306 && pmul([1, 7], [1, 8]).join() === '1,15,56' && 100 + 150 + 56 === 306, '17·18 und (x + 7)(x + 8)');
ok(1331 === 11 * 121 && 1331 - 1100 === 231 && 231 - 220 === 11 && pmul([1, 1], [1, 2, 1]).join() === '1,3,3,1', '1331 : 11 = 121 Schritt für Schritt');
export const F = [1, -6, 11, -6];
ok(ev(F, 4) === 6 && ev(F, 0) === -6 && [1, 2, 3].every((x) => ev(F, x) === 0), 'f(4) = 6, Nullstellen 1, 2, 3');
const q = pmul([1, -4], [1, -2, 3]);
q[3] += 6;
ok(q.join() === F.join(), 'f = (x − 4)(x² − 2x + 3) + 6');
ok(pmul([1, -1], [1, -5, 6]).join() === F.join() && pmul(pmul([1, -1], [1, -2]), [1, -3]).join() === F.join(), 'f = (x − 1)(x − 2)(x − 3)');
export const ROOTS6 = [0, 1, 2, 3, 4, 5].filter((x) => mod(x * x - x, 6) === 0);
ok(ROOTS6.join() === '0,1,3,4' && mod(3 * 2, 6) === 0, 'x² − x hat in ℤ/6 die Nullstellen 0, 1, 3, 4');
