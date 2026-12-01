// KZ-V6: Zahlen des Videos mit Prüfungen. Nullstellen von x² + 2x + 5, p(z) = z³ + z² + 3z − 5 = (z − 1)(z² + 2z + 5),
// Umlaufzahlen des Bildkreises, Eigenwerte der Drehung um 90°.
import {ok} from '../img/kitSet';
import {C, cabs, circleImage, near, polyEval, polar, winding} from '../ikz/kitComplex';

export const PQ = [1, 2, 5];
export const PC = [1, 1, 3, -5];
export const ZEROS: C[] = [
  [1, 0],
  [-1, 2],
  [-1, -2],
];
ok(near(polyEval(PQ, [-1, 2]), [0, 0], 1e-12) && near(polyEval(PQ, [-1, -2]), [0, 0], 1e-12), 'x² + 2x + 5 hat die Nullstellen −1 ± 2i');
ok(ZEROS.every((z) => near(polyEval(PC, z), [0, 0], 1e-12)), 'z³ + z² + 3z − 5 = (z − 1)(z² + 2z + 5)');
ok(near(polyEval(PC, [0, 0]), [-5, 0]), 'p(0) = −5');
export const windAt = (R: number) => winding(circleImage(PC, R, 720));
ok([0.3, 0.9].every((R) => windAt(R) === 0) && [1.1, 2.0].every((R) => windAt(R) === 1) && [2.4, 3].every((R) => windAt(R) === 3), 'Umlaufzahlen 0, 1, 3');
ok(Math.max(...circleImage(PC, 0.3, 720).map((w) => cabs([w[0] + 5, w[1]]))) < 1.02, 'R = 0,3: Bild in der Scheibe um −5 mit Radius 1,02');
ok(Math.abs(cabs([-1, 2]) - Math.sqrt(5)) < 1e-12, 'die beiden anderen Nullstellen liegen auf dem Kreis mit Radius √5');
// Drehung um 90°: R v = i v, Eigenwerte ±i (λ² + 1 = 0)
ok(near(polar(1, Math.PI / 2), [0, 1], 1e-12), 'Vierteldrehung = mal i');
