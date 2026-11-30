// RI-V1: Zahlen des Videos mit Prüfungen. Strecken, Distributivgesetz, Spiegeln, die falsche Annahme.
import {ok} from '../img/kitSet';

ok(2 * (2 + 3) === 2 * 2 + 2 * 3 && 2 * 5 === 10, '2·(2 + 3) = 4 + 6 = 10');
ok([1, 3, -2].map((v) => 2 * v).join() === '2,6,-4', 'mal 2: 1 → 2, 3 → 6, −2 → −4');
ok([1, 2, 3].map((v) => -1 * v).join() === '-1,-2,-3' && -1 * -1 === 1, 'mal −1 spiegelt, (−1)(−1) = 1');
ok(-2 * -3 === 6 && -(-3) * 2 === 6, '(−2)(−3) = 6: spiegeln, dann strecken');
// falsche Annahme (−1)(−1) = −1: einzeln gerechnet ergibt (−1)·1 + (−1)(−1) = −2, aber (−1)·0 = 0
const wrong: number = -1 * 1 + -1;
const right: number = -1 * (1 + -1);
ok(wrong === -2 && right === 0, 'Gegenbeispiel: −2 ≠ 0');
ok(3 * 2 + -3 * 2 === 0, 'Pfeil und Gegenpfeil heben sich nach dem Strecken auf');
