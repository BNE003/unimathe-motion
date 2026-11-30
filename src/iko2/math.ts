// KO-V2: Zahlen des Videos mit Prüfungen. Mal 3 mischt 1..6 in 𝔽₇, 6! und 3⁶, das Inverse 3⁵, Potenzwege, 2¹⁴ mod 15.
import {ok} from '../img/kitSet';
import {mod} from '../igr/kitGroup';
import {powMod, powWalk} from '../iko/kitField';

export const CARDS = [1, 2, 3, 4, 5, 6];
export const MUL3 = CARDS.map((k) => mod(3 * k, 7));
ok(MUL3.join() === '3,6,2,5,1,4' && [...MUL3].sort().join() === CARDS.join(), 'mal 3 mischt nur');
ok(720 === CARDS.reduce((s, x) => s * x, 1) && mod(720, 7) === 6, '6! = 720 ≡ 6');
ok(3 ** 6 === 729 && 729 === 104 * 7 + 1 && powMod(3, 6, 7) === 1, '3⁶ = 729 = 104 · 7 + 1');
ok(3 ** 5 === 243 && powMod(3, 5, 7) === 5 && mod(3 * 5, 7) === 1, '3⁻¹ = 3⁵ = 5');
ok(powWalk(3, 7).join() === '3,2,6,4,5,1' && powWalk(2, 7).join() === '2,4,1' && powWalk(6, 7).join() === '6,1', 'Potenzwege');
ok([1, 2, 3, 4, 5, 6].every((a) => 6 % powWalk(a, 7).length === 0), 'Weglängen teilen 6');
ok(2 ** 14 === 16384 && 16384 === 1092 * 15 + 4 && powMod(2, 14, 15) === 4, '2¹⁴ ≡ 4 mod 15');
