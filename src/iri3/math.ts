// RI-V3: Zahlen des Videos mit Prüfungen. Umkehrbarkeit in ℤ/6, Bild von mal a = Vielfache des ggT, Einheiten von ℤ/12,
// der Stern der 7 bis zur 1, die Tafel der Einheiten, Inverse in ℤ/7.
import {ok} from '../img/kitSet';
import {gcd, mod, walk} from '../igr/kitGroup';

ok(mod(5 * 5, 6) === 1 && 25 === 4 * 6 + 1, '5·5 = 25 = 1 in ℤ/6');
ok([0, 1, 2, 3, 4, 5].every((x) => mod(2 * x, 6) !== 1), 'mal 2 trifft die 1 nie');
ok(Array.from({length: 12}, (_, a) => a).every((a) => {
  const img = [...new Set(Array.from({length: 12}, (_, x) => mod(a * x, 12)))].sort((x, y) => x - y).join();
  const d = gcd(a, 12);
  return img === Array.from({length: 12 / d}, (_, i) => i * d).join();
}), 'Bild von mal a = Vielfache von ggT(a, 12)');
export const UNITS = [1, 5, 7, 11];
ok(UNITS.join() === Array.from({length: 12}, (_, a) => a).filter((a) => gcd(a, 12) === 1).join(), 'Einheiten von ℤ/12');
export const STAR7 = walk(12, 7).slice(0, 8);
ok(STAR7.join() === '0,7,2,9,4,11,6,1' && 7 * 7 === 4 * 12 + 1, 'Stern der 7: nach 7 Schritten auf der 1, 49 = 4·12 + 1');
export const UTAB = UNITS.map((a) => UNITS.map((b) => mod(a * b, 12)));
ok(UTAB.map((r) => r.join()).join('|') === '1,5,7,11|5,1,11,7|7,11,1,5|11,7,5,1', 'Tafel von (ℤ/12)^×');
export const PAIRS7: [number, number][] = [[1, 1], [2, 4], [3, 5], [6, 6]];
ok(PAIRS7.every(([a, b]) => mod(a * b, 7) === 1), 'Inverse in ℤ/7');
