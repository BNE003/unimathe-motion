// GR-V3: Zahlen des Videos mit Prüfungen. Alle Wege auf der Uhr ℤ/12, Ordnung = 12 / ggT, Erzeuger, Ordnungen in D₃.
import {ok} from '../img/kitSet';
import {comp, D3, E, gcd, Perm, walk} from '../igr/kitGroup';

export const ORD12 = Array.from({length: 12}, (_, a) => walk(12, a).length - 1);
ok(ORD12.join() === '1,12,6,4,3,12,2,12,3,4,6,12', 'Ordnungen 0 … 11 in ℤ/12');
ok(ORD12.every((o, a) => o === 12 / gcd(a, 12)), 'ord(a) = 12 / ggT(a, 12)');
ok(walk(12, 4).join() === '0,4,8,0' && walk(12, 8).join() === '0,8,4,0' && walk(12, 9).join() === '0,9,6,3,0', 'Wege 4, 8, 9');
ok(walk(12, 5).join() === '0,5,10,3,8,1,6,11,4,9,2,7,0', 'Stern der Fünf');
ok([1, 5, 7, 11].join() === ORD12.map((o, a) => (o === 12 ? a : -1)).filter((a) => a >= 0).join(), 'Erzeuger 1, 5, 7, 11');
// jeder Weg ist abgeschlossen: Untergruppe
ok([0, 1, 2, 3, 4, 6].every((a) => {
  const H = new Set(walk(12, a));
  return [...H].every((x) => [...H].every((y) => H.has((x + y) % 12)) && H.has((12 - x) % 12));
}), 'Wege sind Untergruppen');
ok([...new Set(ORD12)].sort((x, y) => x - y).join() === '1,2,3,4,6,12', 'Größen 1, 2, 3, 4, 6, 12');
const ordP = (p: Perm) => {
  let q = p;
  let k = 1;
  while (q.join() !== E.join()) {
    q = comp(p, q);
    k++;
  }
  return k;
};
export const ORD_D3 = D3.map((d) => ordP(d.p));
ok(ORD_D3.join() === '1,3,3,2,2,2', 'Ordnungen in D₃: 1, 3, 3, 2, 2, 2');
