// GR-V4: Zahlen des Videos mit Prüfungen. Nebenklassen von {0, 4, 8} in ℤ/12, Nebenklassen in D₃, ℤ/7.
import {ok} from '../img/kitSet';
import {comp, D3, E, nameOf, RR, RR2, SS, walk} from '../igr/kitGroup';

const H = [0, 4, 8];
export const COSETS = [0, 1, 2, 3].map((g) => H.map((h) => (g + h) % 12));
ok(COSETS.map((c) => c.join()).join(' | ') === '0,4,8 | 1,5,9 | 2,6,10 | 3,7,11', 'Nebenklassen von {0, 4, 8}');
ok(new Set(COSETS.flat()).size === 12 && COSETS.flat().length === 12, 'vier Kopien, disjunkt, decken alles');
ok(H.map((h) => (5 + h) % 12).sort((a, b) => a - b).join() === '1,5,9', '5 + H = 1 + H');
// D₃: Nebenklassen der Drehungen und von {e, s}
const rot = [E, RR, RR2];
ok(rot.map((p) => nameOf(comp(SS, p))).join() === 's,sr,sr²', 'Kopie der Drehungen = Wendungen');
export const PAIRS = [E, RR, RR2].map((g) => [nameOf(g), nameOf(comp(g, SS))]);
ok(PAIRS.map((p) => p.join('+')).join(' ') === 'e+s r+sr² r²+sr', 'g ∘ {e, s}: {e, s}, {r, sr²}, {r², sr}');
ok(new Set(PAIRS.flat()).size === 6 && D3.length === 6, 'drei Paare zerlegen D₃');
ok(6 % 4 !== 0 && 12 % 5 !== 0, '4 ∤ 6, 5 ∤ 12');
ok([1, 2, 3, 4, 5, 6].every((a) => walk(7, a).length - 1 === 7), 'ℤ/7: jedes a ≠ 0 hat Ordnung 7');
